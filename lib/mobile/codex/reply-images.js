'use strict';

// Turn ONLY images emitted by the assistant into the same authenticated,
// position-preserving image links as the Android Markdown renderer uses.
// No path is accepted by the image endpoint. It only serves registered IDs.
const path = require('node:path');
const { fileURLToPath } = require('node:url');
const { registerLocalImage, localImagePathOf, literalRanges, inRanges } = require('../local-images.js');
const { runtimeOf } = require('./registry.js');
const { destinationEnd } = require('./reply-files.js');

function localPath(raw, cwd) {
  let value = raw.trim().replace(/\s+(?:"[^"]*"|'[^']*'|\([^()]*\))$/, '').trim();
  if (value.startsWith('<') && value.endsWith('>')) value = value.slice(1, -1);
  // Leave web links, including loopback URLs, alone. Never fetch them on
  // behalf of the paired device, or use another chat's pre-existing ID.
  if (/^dsh-local-image:/i.test(value)) return null;
  if (/^[a-z][\w+.-]*:/i.test(value) && !/^(?:file:|[a-z]:[\\/])/i.test(value)) return undefined;
  try {
    if (/^file:/i.test(value)) {
      const url = new URL(value);
      if (url.hostname) return null;
      value = fileURLToPath(url);
    } else if (/%[a-f0-9]{2}/i.test(value)) {
      value = decodeURIComponent(value);
    }
  } catch { return null; }
  if (process.platform === 'win32') value = value.replace(/^\/([a-z]:[\\/])/i, '$1');
  if (!/\.(png|jpe?g|gif|webp)$/i.test(value)) return undefined;
  if (/^[\\/]{2}|[\x00-\x1f]/.test(value)) return null;
  if (!path.isAbsolute(value) && !value.startsWith('~/')) {
    if (!cwd || !path.isAbsolute(cwd) || /^[\\/]{2}/.test(cwd)) return null;
    const rel = path.relative(cwd, path.resolve(cwd, value));
    if (rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel)) return null;
  }
  return localImagePathOf(value, cwd);
}

async function replyImages(ctx, sessionId, text, budget) {
  if (!text.includes('![')) return text;
  const ranges = literalRanges(text);
  const cwd = runtimeOf(ctx)?.catalog.rows.get(sessionId.slice(6))?.cwd;
  const prefix = /!\[((?:[^\[\]\r\n]|\[[^\]\r\n]*\])*)\]\([ \t]*/g;
  let out = '', cursor = 0, match;
  while ((match = prefix.exec(text))) {
    if (inRanges(match.index, ranges) || text[match.index - 1] === '\\') continue;
    const end = destinationEnd(text, prefix.lastIndex);
    if (end < 0) continue;
    const file = localPath(text.slice(prefix.lastIndex, end), cwd);
    prefix.lastIndex = end + 1;
    if (file === undefined) continue;
    out += text.slice(cursor, match.index);
    let entry;
    if (file && budget.remaining > 0) {
      budget.remaining--;
      // Reserve before waiting, since all messages on a page share a budget.
      try { entry = await registerLocalImage(file, '', budget.pilot); } catch { /* Keep the rest of the message. */ }
    }
    const dims = entry?.width && entry.height && entry.width * entry.height <= 100000000;
    if (entry && !entry.tooLarge && dims) {
      budget.signature?.push('reply:' + entry.id);
      out += '![' + match[1] + '](dsh-local-image:' + entry.id + '?w=' + entry.width + '&h=' + entry.height + ')';
    } else {
      const large = entry && (entry.tooLarge || entry.width * entry.height > 100000000);
      budget.signature?.push(large ? 'reply:large' : 'reply:unavailable');
      out += large ? '［图片过大，请在电脑上查看］' : '［图片暂不可用］';
    }
    cursor = end + 1;
  }
  return cursor ? out + text.slice(cursor) : text;
}

// A token may split any part of an image or a file citation. Only hold
// the unfinished marker. Committed messages replace the placeholder.
function replyDelta(run, delta) {
  if (!delta) return '';
  const text = (run.markupTail || '') + delta;
  run.markupTail = '';
  const citation = ':codex-file-citation{';
  let cursor = 0, out = '';
  while (cursor < text.length) {
    const image = text.indexOf('![', cursor);
    const file = text.indexOf(citation, cursor);
    const start = image === -1 ? file : file === -1 ? image : Math.min(file, image);
    if (start < 0) {
      const colon = text.lastIndexOf(':');
      if (text.endsWith('!')) run.markupTail = '!';
      else if (colon >= cursor && citation.startsWith(text.slice(colon))) run.markupTail = text.slice(colon);
      return out + text.slice(cursor, text.length - run.markupTail.length);
    }
    out += text.slice(cursor, start);
    const split = text.indexOf('](', start + 2);
    const line = text.indexOf('\n', start + 2);
    const end = start === file ? text.indexOf('}', start + citation.length) :
      split < 0 || (line >= 0 && split > line) ? -1 : destinationEnd(text, split + 2);
    if (end < 0 || (line >= 0 && end > line)) {
      if (line < 0) {
        run.markupTail = text.length - start <= 8192 ? text.slice(start) : (start === file ? citation : '![');
        break;
      }
      out += text.slice(start, line + 1);
      cursor = line + 1;
      continue;
    }
    out += start === file ? '［文件加载中］' : '［图片加载中］';
    cursor = end + 1;
  }
  return out;
}

module.exports = { replyImages, replyDelta };
