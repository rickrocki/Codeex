'use strict';

// Read only the approved local rollout. A single tool result can be larger
// than the Windows bridge's entire frame budget. Discard it as bytes, before
// UTF-8 decoding, JSON parsing, or retaining it in a replay cache.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { Transcript, receiptOf } = require('./history.js');
const { CodexError } = require('./client.js');
const { imageKeys, generatedKey } = require('./images.js');

const historyError = () => new CodexError('codex-history', '此 Codex 会话的本地历史暂不可读。');
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const BLOCK = 2 * 1024 * 1024;
const PREFIX = 2048;
const SMALL = 64 * 1024;
const MAX_VISIBLE = 24 * 1024 * 1024;
const stages = new Map([
  ['mcp_tool_call_end', 'mcpToolCall'], ['dynamic_tool_call_response', 'dynamicToolCall'],
  ['exec_command_end', 'commandExecution'], ['patch_apply_end', 'fileChange'],
  ['web_search_end', 'webSearch'], ['view_image_tool_call', 'imageView'],
]);

// Only use the outer, anchored envelope for skipping a long record. Text
// resembling a message in a tool result must never become a chat message.
function classify(head, length) {
  const match = /^\s*\{\s*(?:"timestamp"\s*:\s*"([^"\\]*)"\s*,\s*)?(?:"ordinal"\s*:\s*(\d+)\s*,\s*)?"type"\s*:\s*"(\w+)"\s*,\s*"payload"\s*:\s*\{(?:\s*"type"\s*:\s*"(\w+)")?/.exec(head);
  if (!match) return null;
  const [, timestamp, ordinal, kind, type] = match;
  if (kind === 'compacted') return { timestamp };
  if (!type) return null;
  if (kind === 'response_item') return type === 'message' ? null : { timestamp };
  if (kind !== 'event_msg') return null;
  // Preserve failure details, call IDs and deduplication for ordinal records
  // that previously went through project(). Only summarize oversized ones.
  const limit = ordinal === undefined ? SMALL : MAX_VISIBLE;
  if (stages.has(type)) return length > limit ? { timestamp, type: stages.get(type) } : null;
  if (type === 'item_completed' && length > limit) {
    const item = /"item"\s*:\s*\{\s*"type"\s*:\s*"(\w+)"/.exec(head)?.[1];
    if (item && !/^(?:AgentMessage|UserMessage|Extension|ImageGeneration)$/i.test(item)) {
      return { timestamp, type: item, turn: /"turn_id"\s*:\s*"([\w-]+)"/.exec(head)?.[1] };
    }
  }
  return ['task_started', 'task_complete', 'turn_aborted', 'thread_rolled_back', 'item_completed'].includes(type)
    ? null : { timestamp };
}

// Keep at most a short prefix of an unwanted line spanning multiple blocks.
// An unfinished final record is retried from its starting byte on the next poll.
async function scan(handle, start, end, visit) {
  const block = Buffer.allocUnsafe(Math.min(BLOCK, end - start));
  let offset = start, lineStart = start, pieces = [], skip = null;
  while (offset < end) {
    const { bytesRead } = await handle.read(block, 0, Math.min(block.length, end - offset), offset);
    if (!bytesRead) throw historyError();
    const bytes = block.subarray(0, bytesRead);
    let pos = 0;
    while (pos < bytesRead) {
      const lf = bytes.indexOf(10, pos);
      const stop = lf < 0 ? bytesRead : lf;
      const length = offset + stop - lineStart;
      const chunk = bytes.subarray(pos, stop);
      if (skip === null && length && (length > SMALL || lf >= 0)) {
        const prefix = pieces.length
          ? Buffer.concat([...pieces, chunk], Math.min(length, PREFIX)) : chunk.subarray(0, PREFIX);
        skip = classify(prefix.toString('utf8'), length);
        if (skip !== null) pieces = [];
      }
      if (skip === null && length > MAX_VISIBLE) throw historyError();
      if (lf < 0 && offset + bytesRead < end) {
        if (skip === null) pieces.push(Buffer.from(chunk));
        break;
      }
      if (skip !== null) {
        if (lf < 0) return lineStart;
        visit(null, null, skip);
      } else if (length) {
        const raw = pieces.length ? Buffer.concat([...pieces, chunk], length) : chunk;
        const text = raw.toString('utf8');
        if (text.trim()) {
          let record;
          try { record = JSON.parse(text); }
          catch {
            if (lf < 0) return lineStart;
            throw historyError();
          }
          visit(record, { offset: lineStart, length });
        }
      }
      pos = stop + (lf < 0 ? 0 : 1);
      lineStart = offset + pos;
      pieces = [];
      skip = null;
    }
    offset += bytesRead;
  }
  return lineStart;
}

async function readAt(handle, offset, length) {
  const bytes = Buffer.allocUnsafe(length);
  for (let n = 0; n < length;) {
    const { bytesRead } = await handle.read(bytes, n, length - n, offset + n);
    if (!bytesRead) throw historyError();
    n += bytesRead;
  }
  return bytes;
}

async function fingerprint(handle, end) {
  if (end <= 1024) return digest(await readAt(handle, 0, end));
  const first = await readAt(handle, 0, 512);
  const last = await readAt(handle, end - 512, 512);
  return digest(Buffer.concat([first, last]));
}

async function rolloutFile(thread, home) {
  if (!thread.path || !path.isAbsolute(thread.path)) return null;
  const root = await fs.promises.realpath(path.join(home || process.env.CODEX_HOME
    || path.join(os.homedir(), '.codex'), 'sessions'));
  const file = await fs.promises.realpath(thread.path);
  const relative = path.relative(root, file);
  if (relative.startsWith('..') || path.isAbsolute(relative)
    || !/^rollout-[^/\\]+\.jsonl$/i.test(path.basename(file))) return null;
  return file;
}

function fileMessage(payload) {
  if (payload.type !== 'message' || !Array.isArray(payload.content)) return null;
  if (payload.role === 'assistant') {
    if (payload.channel && !['commentary', 'final'].includes(payload.channel)) return null;
    if (payload.phase && !['commentary', 'final_answer'].includes(payload.phase)) return null;
    const text = payload.content.filter(b => b.type === 'output_text').map(b => b.text).join('\n');
    return text ? { type: 'agentMessage', text,
      ...(payload.phase === 'final_answer' || payload.channel === 'final' ? { phase: 'final_answer' } : {}) } : null;
  }
  if (payload.role !== 'user') return null;
  const content = [];
  for (const part of payload.content) {
    if (part.type === 'input_image') content.push({ type: 'image', url: part.image_url });
    if (part.type !== 'input_text' || typeof part.text !== 'string') continue;
    if (/^\s*(?:# AGENTS\.md instructions|<(?:environment_context|permissions instructions|turn_aborted|subagent_notification|skill|app-context|collaboration_mode|user_instructions|image|\/image)\b)/i.test(part.text)) continue;
    content.push({ type: 'text', text: part.text });
  }
  return content.length ? { type: 'userMessage', content } : null;
}

// Locations only live in the private attachment table. A change to the
// underlying record must not let an old attachment id resolve to new bytes.
async function savedImageAt(file, entry) {
  const { offset, length, index, fingerprint } = entry.location;
  if (!file || length > MAX_VISIBLE) throw historyError();
  const handle = await fs.promises.open(file, 'r');
  try {
    const raw = await readAt(handle, offset, length);
    const record = JSON.parse(raw.toString('utf8'));
    const p = record.payload;
    let value;
    if (index === undefined && record.type === 'event_msg' && p.type === 'item_completed' && p.turn_id === entry.turnId) {
      value = p.item?.result;
    } else if (record.type === 'response_item' && p.role === 'user') {
      value = fileMessage(p)?.content[index]?.url;
    }
    if (typeof value === 'string' && digest(value) === fingerprint) return value;
  } finally { await handle.close(); }
}

async function readSavedImages(file, threadId, accept) {
  if (!file) return;
  const handle = await fs.promises.open(file, 'r');
  const counts = new Map();
  let verified = false, turnId;
  try {
    await scan(handle, 0, (await handle.stat()).size, record => {
      const p = record?.payload;
      if (!p) return;
      if (record.type === 'session_meta') {
        if (p.id !== threadId) throw historyError();
        verified = true;
      }
      if (!verified) return;
      if (record.type === 'event_msg') {
        if (p.type === 'task_started') { turnId = p.turn_id; counts.clear(); }
        if (p.type === 'task_complete' || p.type === 'turn_aborted') turnId = null;
        if (p.type === 'thread_rolled_back') throw historyError();
        if (turnId && p.type === 'item_completed' && p.turn_id === turnId) {
          const key = generatedKey(threadId, turnId, p.item);
          if (key) accept(key, p.item.result, true);
        }
      }
      if (!turnId || record.type !== 'response_item' || p.role !== 'user') return;
      const item = fileMessage(p);
      if (!item) return;
      const keys = imageKeys(threadId, turnId, item.content, counts);
      keys.forEach((id, i) => { if (id) accept(id, item.content[i].url); });
    });
  } finally { await handle.close(); }
}

// UserMessage follows the persisted input. It carries the authoritative
// client id, including when the desktop and phone steered at the same time.
function confirmUser(state, item) {
  const index = state.userEvent;
  state.userEvent = undefined;
  if (index === undefined) return;
  const events = state.result.events, event = events[index];
  const rpcId = item.client_id ?? item.clientId;
  if (!event || event.type !== 'user/message' || typeof rpcId !== 'string') return;
  const clientMessageId = receiptOf(rpcId);
  const data = { ...event.data, source: { kind: 'user' } };
  delete data.clientMessageId;
  if (clientMessageId) {
    data.clientMessageId = clientMessageId;
    data.source.rpcId = rpcId;
  }
  events[index] = { ...event, data };
}

function rollback(state, count) {
  const tr = state.result;
  if (!Number.isSafeInteger(count) || count < 1 || count > state.turnIds.length) throw historyError();
  const removed = new Set(state.turnIds.splice(-count));
  tr.turn = state.turnIds.length;
  tr.turnId = null;
  tr.lastTurnId = state.turnIds.at(-1);
  while (tr.events.length && tr.events.at(-1).data.turn > tr.turn) tr.events.pop();
  for (const [id, entry] of tr.imageRefs) if (removed.has(entry.turnId)) tr.imageRefs.delete(id);
  for (const seq of tr.activity.groups.keys()) if (seq > tr.events.length) tr.activity.groups.delete(seq);
  for (const seq of tr.activity.tools.keys()) if (seq > tr.events.length) tr.activity.tools.delete(seq);
  tr.activity.sequences = [];
  tr.activity.pending.clear();
  tr.activity.anchor(0);
  tr.items.clear();
  tr.prompts.clear();
  tr.answered.clear();
  state.userEvent = undefined;
  state.delivered = 0;
  state.rewound = true;
}

function project(state, record, location, skipped, receiptFor, metadataOnly) {
  const result = state.result;
  if (skipped) {
    if (!state.verified) return;
    // Delivery uses the last complete record's time even when its body is discarded.
    state.lastTime = Date.parse(skipped.timestamp) || state.lastTime;
    if (skipped.type && result.turnId && !metadataOnly && (!skipped.turn || skipped.turn === result.turnId)) {
      result.activity.complete({ type: skipped.type, status: 'completed' });
    }
    return;
  }
  const p = record.payload;
  if (record.type === 'session_meta') {
    if (p?.id !== result.threadId) throw historyError();
    state.verified = true;
    state.native = !!(p.timestamp || p.cwd || p.originator || p.cli_version);
    return;
  }
  if (!state.verified || !p) return;
  const time = Date.parse(record.timestamp) || state.lastTime;
  state.lastTime = time;
  if (record.type === 'turn_context') {
    state.model = p.model;
    state.effort = p.effort;
  }
  if (record.type === 'event_msg') {
    if (p.type === 'task_started' && p.turn_id) {
      if (result.turnId === p.turn_id) return;
      if (result.turnId) result.finish({ id: result.turnId, completedAt: time / 1000, status: 'interrupted' });
      result.start({ id: p.turn_id, startedAt: p.started_at ?? time / 1000 });
      // A previous record's time is a display fallback, never a start time.
      if (p.started_at == null && !Date.parse(record.timestamp)) result.started = undefined;
      state.turnIds.push(p.turn_id);
      state.userIndex = 0;
      state.userEvent = undefined;
    }
    if (p.type === 'task_complete' || p.type === 'turn_aborted') {
      result.finish({ id: p.turn_id || result.turnId, completedAt: p.completed_at ?? time / 1000,
        status: p.type === 'task_complete' ? 'completed' : 'interrupted' });
    }
    if (p.type === 'thread_rolled_back') return rollback(state, p.num_turns);
    if (metadataOnly || !result.turnId || (p.turn_id && p.turn_id !== result.turnId)) return;
    if (p.type === 'item_completed' && p.turn_id === result.turnId && p.item) {
      if (p.item.type === 'AgentMessage') result.questions(p.item);
      else if (p.item.type === 'UserMessage') confirmUser(state, p.item);
      else result.item(p.item, time, undefined, location);
    } else if (stages.has(p.type)) {
      result.item({ type: stages.get(p.type), id: p.call_id, status: p.status || 'completed',
        success: p.result?.Err ? false : p.success, exit_code: p.exit_code, parsed_cmd: p.parsed_cmd }, time);
    }
  }
  if (!metadataOnly && result.turnId && record.type === 'response_item') {
    const item = fileMessage(p);
    if (!item) return;
    const user = item.type === 'userMessage';
    const index = result.events.length;
    result.item(item, time, user ? receiptFor?.(result.turnId, state.userIndex++) : '', location);
    if (user && result.events.length > index) state.userEvent = index;
  }
}

async function readRollout(file, thread, receiptFor, metadataOnly = false, images, previous) {
  if (!file) throw historyError();
  const handle = await fs.promises.open(file, 'r');
  try {
    const stat = await handle.stat();
    if (!stat.isFile()) throw historyError();
    const identity = [stat.dev, stat.ino, stat.birthtimeMs].join(':');
    let prior = previous?.file === file && previous.identity === identity &&
      previous.result.threadId === thread.id && previous.size <= stat.size ? previous : null;
    if (prior && prior.size === stat.size) {
      if (prior.mtime === stat.mtimeMs && prior.ctime === stat.ctimeMs) return prior;
      prior = null;
    }
    if (prior && (await fingerprint(handle, prior.offset)) !== prior.tail) prior = null;
    const state = prior ? { ...prior, result: prior.result.fork(), turnIds: prior.turnIds.slice(), bytes: undefined, rewound: false } :
      { result: new Transcript(undefined, images, thread.id), turnIds: [], lastTime: 0, verified: false, file, identity };
    const start = prior?.offset || 0;
    const offset = await scan(handle, start, stat.size, (record, location, skipped) =>
      project(state, record, location, skipped, receiptFor, metadataOnly));
    if (!state.verified || (!metadataOnly && !state.result.events.some(e => e.type === 'user/message'))) throw historyError();
    const final = await handle.stat();
    if (final.size < stat.size || (final.size === stat.size && final.mtimeMs !== stat.mtimeMs)) throw historyError();
    return Object.assign(state, { offset, size: stat.size, mtime: stat.mtimeMs, ctime: stat.ctimeMs,
      tail: await fingerprint(handle, offset), active: Boolean(state.result.turnId) });
  } finally { await handle.close(); }
}

module.exports = { rolloutFile, readRollout, readSavedImages, savedImageAt };
