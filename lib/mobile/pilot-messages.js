'use strict';

const { createHash } = require('node:crypto');
const { destinationEnd } = require('./codex/reply-files.js');
const messageLimit = 2000;
const fingerprint = value => createHash('sha256').update(value).digest('hex');

// The native conversations own the bytes. An inline image with no file name
// receives the same content ID as the local-image registry.
function reference(block) {
  const ref = block.attachment || block;
  const file = ref.path || ref.filePath || ref.attachmentId || block.attachmentId;
  if (typeof file === 'string' && !file.startsWith('data:')) return file;
  if (block.type === 'image' && typeof block.data === 'string') {
    return 'dsh-local-image:' + createHash('sha1').update(Buffer.from(block.data,'base64')).digest('hex').slice(0,16);
  }
}

function textAndFiles(value, files) {
  const text = String(value || '').replace(/data:[\w.+/-]+;base64,[a-zA-Z0-9+/=_-]+/g,
    data => 'inline:' + fingerprint(data));
  const links = /!?\[[^\]\n]*\]\(\s*/g;
  let match;
  while ((match = links.exec(text))) {
    const end = destinationEnd(text, links.lastIndex);
    if (end < 0) continue;
    const target = text.slice(links.lastIndex,end).trim().replace(/^<|>$/g,'');
    if (target && !target.startsWith('#')) files.add(target);
    links.lastIndex = end + 1;
  }
  return text;
}

// Harness also records injected context (plugins, reminders, etc.) as
// user/message. Old hosts do not necessarily include source information.
function userAuthored(data) {
  const kind = data?.message?.source?.kind ?? data?.source?.kind;
  return kind === undefined || kind === 'user';
}

function project(events, counts, onTool) {
  const seen = new Set();
  const rows = [];
  let turnStart;
  for (const item of events) {
    const e = item.event || item, data = e.data || {};
    if (e.type === 'turn/start') {
      seen.clear();
      turnStart = e.seq;
    }
    const role = e.type === 'user/message' ? 'user' : e.type === 'assistant/message' ? 'assistant' : '';
    if (role === 'user' && !userAuthored(data)) continue;
    const result = e.type === 'tool/result';
    const delivered = e.type === 'deliverables/presented';
    if (!role && !result && !delivered && e.type !== 'tool/call') continue;
    const message = data.message || data;
    const files = new Set(), tools = Object.create(null), text = [];
    const tool = (name, key, count = 1) => {
      if (typeof name !== 'string' || !name || (key && seen.has(key))) return;
      if (key) seen.add(key);
      const label = name.slice(0,128);
      tools[label] = (tools[label] || 0) + count;
      onTool?.(e.seq, label, key, turnStart);
    };
    for (const [name,count] of counts?.get(e.seq) || [])
      if (Number.isSafeInteger(count) && count > 0) tool(name, null, count);
    if (e.type === 'tool/call') tool(data.name || data.toolName, data.callId || data.id);
    if (delivered) for (const file of data.files || data.items || []) {
      const path = typeof file === 'string' ? file : file?.path;
      if (typeof path === 'string' && !path.startsWith('data:')) files.add(path);
    }
    const blocks = Array.isArray(message.content) ? message.content :
      [{ type:'text', text: message.text || message.content }];
    for (const block of blocks.concat(data.codeexFiles || [], message.attachments || [])) {
      if (!block || typeof block !== 'object') continue;
      if (block.type === 'text' && role && typeof block.text === 'string') text.push(textAndFiles(block.text,files));
      else if (block.type === 'tool-call') tool(block.name || block.toolName, block.callId || block.id);
      else {
        const path = reference(block);
        if (path) files.add(path);
      }
    }
    if (!text.length && !files.size && !Object.keys(tools).length) continue;
    rows.push({seq:e.seq, time:Number(e.time)||0, role:(text.length || files.size) && role || 'tool', text:text.join('\n'),
      tools:JSON.stringify(tools), files:JSON.stringify([...files])});
  }
  return rows;
}

// Keep the wire lifecycle, stable IDs and image references. Never forward
// tool input, stdout or result text as part of the mobile transcript.
function withoutToolBodies(event) {
  const data = event?.data;
  if (!data) return event;
  const message = data.message || data;
  if (event.type === 'tool/result' && data.message) {
    const images = (Array.isArray(message.content) ? message.content : [])
      .flatMap(block => Array.isArray(block?.content) ? block.content : [block])
      .filter(block => block?.type === 'image');
    return { ...event, data: { ...data, message: { role:'tool', id:message.id, source:message.source,
      isError:message.isError || message.content?.[0]?.isError, content:images } } };
  }
  if (!Array.isArray(message.content) || !message.content.some(b => b?.type === 'tool-call')) return event;
  const content = message.content.map(b => b?.type !== 'tool-call' ? b :
    {type:'tool-call', id:b.id, callId:b.callId, name:b.name});
  return { ...event, data:data.message ? {...data,message:{...message,content}} : {...data,content} };
}

module.exports = { project, withoutToolBodies, messageLimit, userAuthored };
