'use strict';

// The phone may fetch exactly the files the assistant explicitly linked in
// this thread. Never use a prompt, tool result, file name alone, list of
// projects or the client's idea of a working directory for authorization.
const path = require('node:path');
const fs = require('node:fs/promises');
const { fileURLToPath } = require('node:url');
const { literalRanges, inRanges } = require('../local-images.js');
const { runtimeOf } = require('./registry.js');
const indexes = new WeakMap();
const windows = process.platform === 'win32';
const fileKey = name => windows ? name.toLowerCase() : name;
const blocked = /(?:^|[\\/])(?:\.git|\.ssh|\.gnupg|\.aws|\.azure|\.kube|\.codex|\.env(?:\..*)?|\.npmrc|\.netrc|id_rsa|id_ed25519|Codeex[\\/](?:private|data|signing|backups)|host\.json|relay\.json|relay-device-credentials\.json|codex-local\.json|auth\.json|credentials\.json|[^\\/]*\.(?:keystore|jks|pfx|p12|pem|key|dpapi))(?:[\\/]|$)/i;

function localTarget(input, cwd) {
  if (typeof input !== 'string' || input.length > 8192) return null;
  let name = input.trim().replace(/^<(.+)>$/, '$1');
  if (/^file:/i.test(name)) {
    try {
      const u = new URL(name);
      if (u.host || u.search || u.hash) return null;
      name = fileURLToPath(u);
    } catch { return null; }
  } else {
    if (/%[0-9a-f]{2}/i.test(name)) {
      try { name = decodeURIComponent(name); } catch { return null; }
    }
    if (windows && /^\/[a-z]:[\\/]/i.test(name)) name = name.slice(1);
  }
  if (!name || /^[\\/]{2}/.test(name) || /[\x00-\x1f]/.test(name) ||
      /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(name) || blocked.test(name)) return null;
  const drive = windows && /^[a-z]:[\\/]/i.test(name);
  if (name.slice(drive ? 2 : 0).includes(':')) return null;
  if (!path.isAbsolute(name)) {
    if (!cwd || !path.isAbsolute(cwd) || /^[\\/]{2}/.test(cwd)) return null;
    name = path.resolve(cwd, name);
  }
  if (windows && (!/^[a-z]:[\\/]/i.test(name) || /[ .](?:[\\/]|$)/.test(name) ||
      /(?:^|[\\/])(?:con|nul|prn|aux|com\d|lpt\d)(?:[.\\/]|$)/i.test(name))) return null;
  name = path.normalize(name);
  if (blocked.test(name) || !path.extname(name)) return null;
  return name;
}

// Windows filenames can include spaces and nested parentheses. Stop at a
// newline so malformed Markdown never consumes the following paragraph.
function destinationEnd(text, start) {
  let depth = 0;
  for (let i = start; i < text.length && i < start + 8192; i++) {
    if (text[i] === '\n' || text[i] === '\r') break;
    if (text[i] === '(') depth++;
    if (text[i] === ')' && depth-- === 0) return i;
  }
  return -1;
}

function encodedTarget(target) {
  // The Markdown viewer uses the basename as its title. Preserve CJK
  // characters and escape only the delimiters that can break a link.
  return target.replaceAll('\\', '/').replace(/[\s%?#()[\]<>]/g, c =>
    c === '(' ? '%28' : c === ')' ? '%29' : encodeURIComponent(c));
}

function replyFiles(text, cwd, previewImages = false, onReference) {
  const files = new Map();
  if (typeof text !== 'string' || (!text.includes('](') && !text.includes(':codex-file-citation{'))) return { text, files };
  const ranges = literalRanges(text);
  const marker = /:{1,2}codex-file-citation\{([^{}\r\n]{1,8192})\}|(!?)\[([^\[\]\r\n]{0,1024})\]\([ \t]*/g;
  let match, cursor = 0, out = '';
  while ((match = marker.exec(text))) {
    if (inRanges(match.index, ranges) || text[match.index-1] === '\\') continue;
    const citation = match[1] !== undefined;
    let target, original, normalize = false;
    if (citation) {
      const attrs = match[1];
      const found = /(?:^|\s)path\s*=\s*(?:"([^"]*)"|'([^']*)')/.exec(attrs);
      if (!found) continue;
      target = localTarget((found[1] || found[2] || '').replaceAll('\\\\','\\'), cwd);
    } else {
      const end = destinationEnd(text, marker.lastIndex);
      if (end < 0) continue;
      original = text.slice(marker.lastIndex, end).trim().replace(/^<|>$/g,'');
      const dest = text.slice(marker.lastIndex, end).trim().replace(/\s+(?:"[^"]*"|'[^']*'|\([^()]*\))$/, '');
      marker.lastIndex = end + 1;
      target = localTarget(dest, cwd);
      if (match[2] && !/\.(png|webp|gif|jpe?g)$/i.test(target || '')) continue;
      normalize = target && !match[2] && /[\s()\\]|^file:/i.test(dest);
    }
    if (target) {
      files.set(fileKey(target),target);
      if (onReference) {
        onReference(target, original, encodedTarget(target));
        normalize = !match[2];
      }
    }
    const preview = previewImages && target && !match[2] && /\.(png|webp|gif|jpe?g)$/i.test(target);
    if (!citation && !normalize && !preview) continue;
    out += text.slice(cursor, match.index);
    if (target) {
      const label = match[3] || path.basename(target).replaceAll('[','［').replaceAll(']','］');
      out += (preview ? '![' : '[') + label + '](' + encodedTarget(target) + ')';
    } else out += '［文件暂不可用］';
    cursor = marker.lastIndex;
  }
  return { files, text: cursor ? out + text.slice(cursor) : text };
}

function filesOf(tr, cwd) {
  let state = indexes.get(tr);
  if (!state || state.cwd !== cwd || state.end > tr.events.length) {
    state = { cwd, end: 0, files: new Map() };
    indexes.set(tr, state);
  }
  // Transcript events are append-only. Build the index on the first tap,
  // not on startup, and do not impose a 600-message age limit on Codex.
  for (; state.end < tr.events.length; state.end++) {
    const event = tr.events[state.end];
    if (event.type !== 'assistant/message') continue;
    for (const block of event.data.message.content) {
      if (block.type !== 'text') continue;
      for (const [key, target] of replyFiles(block.text, cwd).files) state.files.set(key, target);
    }
  }
  return state.files;
}

const denied = () => ({ok:false, status:403, code:'outside-workspace', message:'这条会话中没有可供下载的这个文件。'});
async function codexFileScope(ctx, sessionId) {
  const runtime = runtimeOf(ctx);
  if (!runtime) return null;
  const row = await runtime.catalog.require(sessionId).catch(err => {
    if (err.code === 'session-not-found') return null;
    throw err;
  });
  if (!row) return null;
  const tr = await runtime.transcript(row);
  return { cwd: row.cwd, files: filesOf(tr, row.cwd) };
}

async function resolveCodexFile(scope, requested) {
  if (!scope) return denied();
  const key = localTarget(requested, scope.cwd);
  const target = key && scope.files.get(fileKey(key));
  if (!target) return denied();
  // A replaced link (including a junction in an ancestor) must not turn
  // yesterday's output into a different file. Only the declared path wins.
  let real;
  try { real = await fs.realpath(target); } catch (error) {
    if (['ENOENT','ENOTDIR'].includes(error.code)) {
      return {ok:false,status:404,code:'missing',message:'文件已经被移动或删除，电脑上找不到原文件。'};
    }
    return denied();
  }
  if (fileKey(real) !== fileKey(target)) return denied();
  return { ok:true, target };
}

module.exports = { replyFiles, codexFileScope, resolveCodexFile, destinationEnd };
