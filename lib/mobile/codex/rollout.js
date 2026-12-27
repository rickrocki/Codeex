'use strict';

// Codex Desktop can be newer than the installed CLI. Its JSONL transcript is a
// read-only fallback when app-server cannot decode a newer kind of tool item.
// Only open a file returned by the local catalog in this user's sessions folder.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createInterface } = require('node:readline');
const { Transcript } = require('./history.js');
const { CodexError } = require('./client.js');
const { imageKeys, generatedKey } = require('./images.js');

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
    const text = payload.content.filter(b => b.type === 'output_text').map(b => b.text).join('\n');
    return text ? { type: 'agentMessage', text } : null;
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

async function readSavedImages(file, threadId, accept) {
  if (!file) return;
  const stream = fs.createReadStream(file);
  const lines = createInterface({ input: stream, crlfDelay: Infinity });
  const counts = new Map();
  let verified = false, turnId;
  try {
    for await (const line of lines) {
      const head = line.slice(0, 320);
      if (!/"type"\s*:\s*"(?:session_meta|task_started|task_complete|turn_aborted|thread_rolled_back)"/.test(head)
        && !(head.includes('"item_completed"') && /"(?:[iI]mageGeneration|image_gen\.generation)"/.test(head))
        && !(/"type"\s*:\s*"response_item".*"role"\s*:\s*"user"/.test(head) && line.includes('"input_image"'))) continue;
      let record;
      try { record = JSON.parse(line); } catch { continue; }
      const p = record.payload;
      if (record.type === 'session_meta') {
        if (p?.id !== threadId) return;
        verified = true;
      }
      if (!verified || !p) continue;
      if (record.type === 'event_msg') {
        if (p.type === 'task_started') { turnId = p.turn_id; counts.clear(); }
        if (p.type === 'task_complete' || p.type === 'turn_aborted') turnId = null;
        if (turnId && p.type === 'item_completed' && p.turn_id === turnId) {
          const key = generatedKey(threadId, turnId, p.item);
          if (key) accept(key, p.item.result, true);
        }
      }
      if (!turnId || record.type !== 'response_item' || p.role !== 'user') continue;
      const item = fileMessage(p);
      if (!item) continue;
      const keys = imageKeys(threadId, turnId, item.content, counts);
      keys.forEach((id, i) => { if (id) accept(id, item.content[i].url); });
    }
  } finally { lines.close(); stream.destroy(); }
}

async function readRollout(file, thread, receiptFor, metadataOnly = false, images) {
  const error = () => new CodexError('codex-history', '此 Codex 会话的本地历史暂不可读。');
  if (!file) throw error();
  const result = new Transcript(undefined, images, thread.id);
  const stream = fs.createReadStream(file);
  const lines = createInterface({ input: stream, crlfDelay: Infinity });
  let verified = false;
  let userIndex = 0;
  let lastTime = 0;
  let model;
  let effort;
  try {
    for await (const line of lines) {
      const head = line.slice(0, 240);
      if (!/"type"\s*:\s*"(?:event_msg|session_meta|turn_context)"/.test(head)
        && (metadataOnly || !/"type"\s*:\s*"response_item".*"type"\s*:\s*"message"/.test(head))) continue;
      let record;
      try { record = JSON.parse(line); } catch { continue; }
      const p = record.payload;
      if (record.type === 'session_meta') {
        if (!verified && p?.id !== thread.id) throw error();
        verified = true;
        continue;
      }
      if (!verified || !p) continue;
      const time = Date.parse(record.timestamp) || lastTime;
      lastTime = time;
      if (record.type === 'turn_context') {
        model = p.model;
        effort = p.effort;
      }
      if (record.type === 'event_msg') {
        if (!metadataOnly && p.type === 'item_completed' && p.item?.type === 'AgentMessage' &&
            p.turn_id === result.turnId) result.questions(p.item);
        if (!metadataOnly && p.type === 'item_completed' && p.item && p.turn_id === result.turnId &&
            p.item.type !== 'AgentMessage' && p.item.type !== 'UserMessage') result.item(p.item, time);
        if (p.type === 'task_started' && p.turn_id) {
          if (result.turnId) result.finish({ id: result.turnId, completedAt: time / 1000, status: 'interrupted' });
          result.start({ id: p.turn_id, startedAt: time / 1000 });
          userIndex = 0;
        }
        if (p.type === 'task_complete' || p.type === 'turn_aborted') {
          result.finish({ id: p.turn_id || result.turnId, completedAt: time / 1000,
            status: p.type === 'task_complete' ? 'completed' : 'interrupted' });
        }
        if (!metadataOnly && p.type === 'thread_rolled_back') {
          // Avoid displaying messages removed by a rollback in an unknown format.
          throw error();
        }
      }
      if (!metadataOnly && result.turnId && record.type === 'response_item') {
        const item = fileMessage(p);
        if (item) result.item(item, time, item.type === 'userMessage' ? receiptFor(result.turnId, userIndex++) : '');
      }
    }
  } finally {
    lines.close();
    stream.destroy();
  }
  if (!verified || (!metadataOnly && !result.events.some(e => e.type === 'user/message'))) throw error();
  return { result, model, effort, active: Boolean(result.turnId), lastTime };
}

module.exports = { rolloutFile, readRollout, readSavedImages };
