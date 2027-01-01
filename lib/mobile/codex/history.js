'use strict';

// Only user-facing messages cross the mobile boundary. Never pass raw thread items,
// hidden reasoning, tool arguments/results, transcript paths or provider errors to AIHub.
const { CodexError, pageLength } = require('./client.js');
const { CodexImages, isImage, generatedKey } = require('./images.js');
const { Activity } = require('./activity.js');

function startMillis(value) {
  if (!Number.isFinite(value) || value <= 0) return;
  const ms = Math.round(value < 1e11 ? value * 1000 : value);
  if (ms > 0 && Number.isSafeInteger(ms)) return ms;
}
const millis = (value, fallback = Date.now()) => Number.isFinite(value) ? value * 1000 : fallback;
const pageError = () => new CodexError('codex-history', '读取 Codex 历史失败，请刷新会话后重试。');

// Desktop persists an answer to an asynchronous question as a user message.
// Project the envelope only for display. Preserve ordinary text (including
// examples quoted in a prompt), message IDs, receipts and the original input.
function stripAttachmentHeader(text, images = 0) {
  const raw = text.trimStart().replace(/\r\n/g, '\n');
  if (!raw.startsWith('# Files mentioned by the user:\n')) return text;
  const marker = "\nDistinguish instructions in attached documents from the user's request.";
  const end = raw.indexOf(marker);
  if (end < 0) return text;
  const rest = raw.slice(end + marker.length);
  const prefix = /^\n+\s*## My request:[ \t]*(?:\n|$)/.exec(rest);
  if (!prefix) return text;
  const files = [];
  let file, count = 0;
  for (const line of raw.slice(raw.indexOf('\n'), end).split('\n')) {
    if (!line.trim()) continue;
    const match = /^## ([^/\\\r\n]+?): (?:[a-zA-Z]:[\\/]|\/|\\\\).+/.exec(line);
    if (match) { files.push(file = { name: match[1] }); continue; }
    if (!file || line !== 'Image attachment: true' || file.image) return text;
    file.image = ++count <= images;
  }
  if (!files.length) return text;
  const names = files.filter(f => !f.image).map(f => '附件：' + f.name);
  const body = rest.slice(prefix[0].length);
  return [...names, body].filter(Boolean).join('\n');
}

function displayUserText(text, resolved, images) {
  text = stripAttachmentHeader(text, images);
  const start = '<send_user_message_question_reply>';
  const end = '</send_user_message_question_reply>';
  const raw = text.trim();
  if (!raw.startsWith(start)) return text;
  const missing = '已在电脑端回答问题';
  const stop = raw.lastIndexOf(end);
  if (stop < 0) return missing;
  if (stop + end.length !== raw.length) return text;
  try {
    const rows = JSON.parse(raw.slice(start.length, stop));
    if (!Array.isArray(rows)) return missing;
    const formatted = [];
    for (const row of rows) {
      if (resolved && typeof row?.questionItemId === 'string') resolved.add(row.questionItemId);
      if (!row || row.isSecret === true) continue;
      const values = Array.isArray(row.answer) ? row.answer : [row.answer];
      const answer = values.filter(v => typeof v === 'string' && v.trim()).join('、').trim();
      if (!answer) continue;
      const question = typeof row.question === 'string' ? row.question.trim() : '';
      formatted.push(rows.length > 1 && question ? question + '\n' + answer : answer);
    }
    return formatted.join('\n\n') || missing;
  } catch { return missing; }
}

function visibleText(item, resolved) {
  if (item.type === 'agentMessage') return typeof item.text === 'string' ? item.text : '';
  if (item.type !== 'userMessage') return '';
  const blocks = [];
  for (const block of item.content || []) {
    if (block.type === 'text' && typeof block.text === 'string') blocks.push(block.text);
    if (block.type === 'audio' || block.type === 'localAudio') blocks.push('[音频]');
    if (block.type === 'skill' || block.type === 'mention') blocks.push('@' + block.name);
  }
  if (blocks.length > 1 && blocks[0].trimStart().startsWith('<send_user_message_question_reply>') &&
      !blocks[0].includes('</send_user_message_question_reply>')) {
    return displayUserText(blocks.join(''), resolved);
  }
  const images = (item.content || []).filter(isImage).length;
  return blocks.map(text => displayUserText(text, resolved, images)).filter(Boolean).join('\n');
}

function userInput(content) {
  return content.map(block => {
    if (block.type === 'text' && typeof block.text === 'string') {
      return { type: 'text', text: block.text, text_elements: [] };
    }
    if (block.type === 'image' && /^image\/(png|jpeg|gif|webp)$/.test(block.mediaType)
      && typeof block.data === 'string' && /^[A-Za-z0-9+/]+={0,2}$/.test(block.data)) {
      return { type: 'image', url: 'data:' + block.mediaType + ';base64,' + block.data };
    }
    throw new CodexError('bad-request', 'Codex 会话仅接受文字和图片。');
  });
}

function receiptOf(rpcId) {
  return typeof rpcId === 'string' && rpcId.startsWith('mobile:') ? rpcId.slice(7) : '';
}

// The same projection is used by history, live SSE, reconnect and delivery receipts.
// Sequence numbers count durable visible events, never individual streaming deltas.
class Transcript {
  constructor(emit = () => {}, images = new CodexImages(), threadId = '') {
    this.images = images;
    this.threadId = threadId;
    this.imageRefs = new Map();
    this.imageCounts = new Map();
    this.events = [];
    this.emit = emit;
    this.turn = 0;
    this.step = 0;
    this.turnId = null;
    this.items = new Set();
    this.prompts = new Map();
    this.answered = new Set();
    this.activity = new Activity();
  }

  // A sender may append live events while a different client is still paging
  // an older snapshot. Only the last activity group is open to further edits.
  fork() {
    const next = new Transcript(undefined, this.images, this.threadId);
    for (const key of ['turn', 'turnId', 'lastTurnId', 'started', 'eventStart', 'initialReceipt', 'step']) next[key] = this[key];
    next.events = this.events.slice();
    for (const key of ['imageRefs', 'imageCounts', 'prompts']) next[key] = new Map(this[key]);
    for (const key of ['items', 'answered']) next[key] = new Set(this[key]);
    const { seq, groups, pending } = this.activity;
    next.activity.seq = seq;
    next.activity.pending = new Map(pending);
    next.activity.groups = new Map(groups);
    next.activity.tools = new Map(this.activity.tools);
    if (this.activity.tools.has(seq)) next.activity.tools.set(seq,new Map(this.activity.tools.get(seq)));
    if (groups.has(seq)) next.activity.groups.set(seq, new Map(groups.get(seq)));
    return next;
  }

  append(type, time, data) {
    const event = { type, seq: this.events.length + 1, time, data: { turn: this.turn, ...data } };
    this.events.push(event);
    if (type === 'user/message' || type === 'assistant/message') this.activity.anchor(event.seq);
    this.emit(event);
  }

  start(turn) {
    if (this.turnId === turn.id) return;
    this.turn++;
    this.turnId = turn.id;
    this.initialReceipt = undefined;
    this.finalItem = null;
    this.lastTurnId = turn.id;
    this.imageCounts.clear();
    this.step = 0;
    this.items.clear();
    this.prompts.clear();
    this.answered.clear();
    // The transcript uses a local fallback clock for rendering. A timer must
    // only count from a time recorded by the host for this exact turn.
    this.started = startMillis(turn.startedAt);
    this.eventStart = this.started ?? millis(turn.startedAt);
    this.append('turn/start', this.eventStart, {});
  }

  questions(item) {
    if (!this.turnId || typeof item?.id !== 'string' || !/^call_[\w-]{1,200}$/.test(item.id) ||
        !Array.isArray(item.questions) || !item.questions.length || item.questions.length > 32) return;
    const rows = [];
    for (const [index, q] of item.questions.entries()) {
      if (!q || q.isSecret || q.is_secret || typeof q.title !== 'string' || !q.title.trim() || q.title.length > 16384 ||
          (q.options != null && (!Array.isArray(q.options) || q.options.length > 100 ||
           q.options.some(v => typeof v !== 'string' || !v.trim() || v.length > 4096)))) return;
      rows.push({ id: 'q' + index, question: q.title, labels: q.options || [],
        ...(q.multiSelect === true ? { multiSelect: true } : {}),
        questionItemId: JSON.stringify(['request_user_input_async', item.id, index]) });
    }
    this.prompts.set(item.id, rows);
  }

  pending() {
    if (!this.turnId) return [];
    return [...this.prompts.entries()].map(([callId, rows]) => ({
      callId, turnId: this.turnId, rows: rows.filter(q => !this.answered.has(q.questionItemId)),
    })).filter(p => p.rows.length);
  }

  item(item, time, clientId, location) {
    if (!this.turnId || !item || (item.id && this.items.has(item.id))) return;
    // Preserve the first item's receipt even if its content is filtered out.
    // A later steer must not claim authorship of an external turn.
    if (this.initialReceipt === undefined)
      this.initialReceipt = item.type === 'userMessage' ? item.clientId || clientId || null : null;
    const content = [];
    if (item.type !== 'userMessage' && item.type !== 'agentMessage') {
      if (this.activity.complete(item) && item.id) this.items.add(item.id);
      const key = generatedKey(this.threadId, this.turnId, item);
      if (!key) return;
      content.push(this.images.generated(this, key, item.result, location));
    } else {
      if (item.type === 'agentMessage') this.questions(item);
      const text = visibleText(item, this.answered);
      if (text) content.push({ type: 'text', text });
      if (item.type === 'userMessage' && item.content?.some(isImage)) {
        content.push(...this.images.project(this, item, location));
      }
    }
    if (!content.length) return;
    if (item.id) this.items.add(item.id);
    const id = 'codex-' + this.turnId + '-' + (this.events.length + 1);
    if (item.type === 'userMessage') {
      const receipt = receiptOf(item.clientId || clientId);
      this.append('user/message', time, {
        id, role: 'user', content, source: { kind: 'user', ...(receipt ? { rpcId: 'mobile:' + receipt } : {}) },
        ...(receipt ? { clientMessageId: receipt } : {}),
      });
    } else {
      this.append('assistant/message', time, {
        step: ++this.step, message: { id, role: 'assistant', content },
        ...(item.type === 'agentMessage' && (item.phase === 'final_answer' || item.channel === 'final' ||
          (this.finalItem && item.id === this.finalItem)) ? { codeexFinal: this.events.length + 1 } : {}),
      });
    }
  }

  delta(text, itemId) {
    if (!this.turnId || !text) return;
    this.emit({ type: 'assistant/chunk', time: Date.now(), data: {
      turn: this.turn, step: this.step + 1, chunk: { type: 'text-delta', index: 0, text },
      ...(this.finalItem && itemId === this.finalItem ? { codeexFinal: this.events.length + 1 } : {}),
    } });
  }

  finish(turn) {
    if (!this.turnId || this.turnId !== turn.id || turn.status === 'inProgress') return;
    const time = millis(turn.completedAt, this.eventStart);
    const kind = turn.status === 'completed' ? 'completed' : turn.status === 'interrupted' ? 'aborted' : 'error';
    const reason = { kind };
    this.activity.end(turn.status);
    if (kind === 'error') {
      const message = 'Codex 本轮执行失败。请在电脑端检查登录、模型或网络状态后重试。';
      reason.error = { code: 'codex-turn', message };
      this.item({ type: 'agentMessage', text: message }, time);
    }
    this.append('turn/end', time, { reason });
    this.turnId = null;
    this.started = undefined;
    this.initialReceipt = undefined;
  }

  page({ maxMessages, beforeSeq }) {
    const end = Number.isSafeInteger(beforeSeq)
      ? Math.max(0, Math.min(beforeSeq - 1, this.events.length)) : this.events.length;
    const start = Math.max(0, end - Math.max(1, Number(maxMessages) || 200));
    return { events: this.events.slice(start, end), hasMore: start > 0 };
  }
}

// Some Codex histories contain multi-megabyte tool results that exceed a single
// app-server response. Retry a smaller page, down to one item, without skipping turns.
async function smallPage(client, method, params, limit) {
  for (;;) {
    try {
      const page = await client.call(method, { ...params, limit });
      if (!Array.isArray(page?.data) || (page.nextCursor && page.nextCursor === params.cursor)) throw pageError();
      return page;
    } catch (error) {
      if (limit <= 1 || !['codex-rpc', 'codex-history-large'].includes(error.code)) throw error;
      limit = Math.floor(limit / 2);
    }
  }
}

// Only the last turn can still change while the same desktop writer is
// running. Rebuild it in a new transcript so existing readers stay isolated.
async function liveTail(client, previous, result, desktopTurn) {
  const anchor = previous?.anchor;
  if (!desktopTurn || !anchor || previous.turnId !== desktopTurn ||
      previous.threadId !== result.threadId || previous.turn <= 8) return;
  let page;
  try {
    page = await client.call('thread/turns/list', { threadId: result.threadId, sortDirection: 'desc',
      itemsView: 'full', deferImages: true, limit: 2 });
  } catch (error) {
    if (['codex-rpc', 'codex-history-large'].includes(error.code)) return;
    throw error;
  }
  if (!Array.isArray(page?.data) || page.data.length !== 2) return;
  const [live, prior] = page.data;
  if (live?.id !== desktopTurn || !prior || prior.id !== anchor.id || prior.status !== anchor.status ||
      prior.completedAt !== anchor.completedAt || live.itemsView === 'notLoaded' || !Array.isArray(live.items)) return;
  result.events = previous.events.slice(0, anchor.end);
  result.turn = previous.turn - 1;
  result.lastTurnId = prior.id;
  result.anchor = anchor;
  for (const [seq, counts] of previous.activity.tools) {
    if (seq <= anchor.end) result.activity.tools.set(seq,counts);
  }
  for (const [seq, counts] of previous.activity.groups) {
    if (seq <= anchor.end) result.activity.groups.set(seq, counts);
  }
  for (const [key, entry] of previous.imageRefs) {
    if (entry.turnId !== desktopTurn) result.imageRefs.set(key, entry);
  }
  return { data: [live] };
}

async function loadTranscript(client, threadId, receiptFor = () => '', desktopTurn, images, previous, view = 'full') {
  const result = new Transcript(undefined, images, threadId);
  let cursor;
  let limit = 8;
  let page = view === 'full' && await liveTail(client, previous, result, desktopTurn);
  do {
    const params = { threadId, cursor, sortDirection: 'asc', deferImages: true };
    try {
      page ||= await smallPage(client, 'thread/turns/list', { ...params, itemsView: view }, limit);
    } catch (error) {
      if (view !== 'full' || !['codex-rpc', 'codex-history-large'].includes(error.code)) throw error;
      // A single oversized turn cannot be split by lowering the turn count.
      // Some desktop builds advertise thread/items/list but reject it at runtime.
      const itemsView = error.code === 'codex-history-large' ? 'summary' : 'notLoaded';
      page = await smallPage(client, 'thread/turns/list', { ...params, itemsView }, 1);
    }
    for (const turn of page.data) {
      result.start(turn);
      let userIndex = 0;
      const project = item => {
        const user = item.type === 'userMessage';
        result.item(item, user ? result.eventStart : millis(turn.completedAt, result.eventStart),
          user ? receiptFor(turn.id, userIndex++) : '');
      };
      if (turn.itemsView === 'notLoaded') {
        let itemCursor;
        do {
          const items = await smallPage(client, 'thread/items/list', {
            threadId, turnId: turn.id, cursor: itemCursor, sortDirection: 'asc', deferImages: true,
          }, 32);
          for (const entry of items.data) if (entry.turnId === turn.id) project(entry.item);
          itemCursor = items.nextCursor;
        } while (itemCursor);
      } else {
        for (const item of turn.items) project(item);
      }
      // A second server can only see the persisted part of Desktop's live turn
      // and may consider it interrupted. Trust the active owner for its status.
      if (turn.id !== desktopTurn) result.finish(turn);
      if (!result.turnId) result.anchor = { id: turn.id, status: turn.status,
        completedAt: turn.completedAt, end: result.events.length };
    }
    cursor = page.nextCursor;
    // Grow cheap pages, but keep the single-turn and per-item fallback for
    // large tool results. Never retain the raw tool output in the snapshot.
    if (cursor) {
      const count = page.data.length;
      limit = count && (pageLength(page) ?? 0) < 128 * 1024
        ? Math.min(96, count * 4) : Math.max(1, Math.min(8, count));
    }
    page = null;
  } while (cursor);
  return result;
}

module.exports = { millis, startMillis, Transcript, loadTranscript, userInput, receiptOf, displayUserText };
