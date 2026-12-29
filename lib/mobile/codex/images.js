'use strict';

// Only typed user input and completed image generations in the selected thread
// are eligible. Never open a savedPath, localImage path, tool output or URL.
const { createHash } = require('node:crypto');
const { imageSizeOf, sniffMediaType } = require('../local-images.js');
const { CodexError } = require('./client.js');

const MAX_BYTES = 12 * 1024 * 1024;
const MAX_CACHE = 40 * 1024 * 1024;
const HEADER_CHARS = 64 * 1024;
const unavailable = () => new CodexError('not-found', '这张图片在本次会话中已不可读。');
const hash = text => createHash('sha256').update(text).digest('hex');
const isImage = b => b.type === 'image' || b.type === 'localImage';

function dimensions(size) {
  const { width, height } = size || {};
  return Number.isInteger(width) && Number.isInteger(height) && width > 0 && height > 0 &&
    width <= 30000 && height <= 30000 && width * height <= 100000000 ? { width, height } : null;
}

function decodeImage(url, generated = false, metadataOnly = false) {
  if (typeof url !== 'string' || url.length > MAX_BYTES * 4 / 3 + 40) return null;
  const prefix = /^data:image\/(png|jpeg|gif|webp);base64,/i.exec(url);
  if (!prefix && !generated) return null;
  const data = prefix ? url.slice(prefix[0].length) : url;
  if (!data || data.length % 4 === 1) return null;
  const length = Math.floor((data.length - (data.endsWith('==') ? 2 : data.endsWith('=') ? 1 : 0)) * 3 / 4);
  if (length > MAX_BYTES) return null;
  // Buffer accepts invalid characters. An exact round trip validates large
  // canonical inputs in native code. Keep the original rules for other forms.
  const full = data.length >= HEADER_CHARS && data.length % 4 === 0 ? Buffer.from(data, 'base64') : null;
  if (full?.toString('base64') !== data && !/^[a-zA-Z0-9+/]+={0,2}$/.test(data)) return null;
  const bytes = full || Buffer.from(metadataOnly ? data.slice(0, HEADER_CHARS) : data, 'base64');
  const mediaType = sniffMediaType(bytes);
  const size = dimensions(imageSizeOf(bytes)) || (metadataOnly && bytes.length < length &&
    dimensions(imageSizeOf(Buffer.from(data, 'base64'))));
  if (!size || !mediaType || (prefix && mediaType !== 'image/' + prefix[1].toLowerCase())) return null;
  return { mediaType, bytes: length, ...size, ...(metadataOnly ? {} : { data }) };
}

// The same creation is an imageGeneration in app-server and a typed
// Extension in Desktop's JSONL. Its duplicate tool output is never needed.
function generatedKey(threadId, turnId, item) {
  if (!item || item.status !== 'completed' || item.failure || typeof item.id !== 'string' || !item.id) return;
  if (item.type !== 'imageGeneration' && item.type !== 'ImageGeneration' &&
      !((item.type === 'Extension' || item.type === 'extension') && item.kind === 'image_gen.generation')) return;
  return 'codeex:' + hash(JSON.stringify(['generated', threadId, turnId, item.id]));
}

// Matching uses the unmodified message, its occurrence in this turn and the
// image position. App-server item ids and persisted response ids can differ.
function imageKeys(threadId, turnId, content, counts) {
  const text = content.filter(b => b.type === 'text').map(b => b.text).join('\n').replace(/\r\n/g, '\n');
  const key = hash(JSON.stringify([threadId, turnId, text, content.filter(isImage).length]));
  const occurrence = counts.get(key) || 0;
  counts.set(key, occurrence + 1);
  let n = 0;
  return content.map(b => isImage(b) ? 'codeex:' + hash(key + '/' + occurrence + '/' + n++) : null);
}

function deferred(block, item, turnId, index) {
  const ref = block.imageRef;
  if (!ref || ref.turnId !== turnId || !item.id || ref.itemId !== item.id || ref.index !== index) return;
  return { turnId, itemId: item.id, index,
    ...(typeof ref.sourceKey === 'string' && ref.sourceKey ? { sourceKey: ref.sourceKey } : {}) };
}

class CodexImages {
  constructor() {
    this.bytes = new Map();
    this.size = 0;
    this.reads = new Map();
    this.scans = new Map();
  }

  remember(id, image) {
    if (!image) return;
    this.size -= this.bytes.get(id)?.data.length || 0;
    this.bytes.delete(id);
    this.bytes.set(id, image);
    this.size += image.data.length;
    while (this.size > MAX_CACHE || this.bytes.size > 512) {
      const oldest = this.bytes.keys().next().value;
      this.size -= this.bytes.get(oldest).data.length;
      this.bytes.delete(oldest);
    }
  }

  generated(tr, id, result, location) {
    const image = decodeImage(result, true, !!location);
    if (!image) return { type: 'text', text: '［生成的图片暂不可用，请在电脑上查看］' };
    if (!location) this.remember(id, image);
    const { mediaType, width, height, bytes } = image;
    const attachment = { attachmentId: id, mediaType, width, height, bytes };
    tr.imageRefs.set(id, { attachment, turnId: tr.turnId,
      ...(location && { location: { ...location, fingerprint: hash(result) } }) });
    return { type: 'image', attachment };
  }

  project(tr, item, location) {
    const keys = imageKeys(tr.threadId, tr.turnId, item.content, tr.imageCounts);
    const blocks = [];
    for (const [index, block] of item.content.entries()) {
      const id = keys[index];
      if (!id) continue;
      const ref = deferred(block, item, tr.turnId, index);
      const image = block.url ? decodeImage(block.url, false, !!location) : this.bytes.get(id);
      if (!image && !ref && block.type !== 'localImage') {
        blocks.push({ type: 'text', text: '［图片不可用］' });
        continue;
      }
      if (!location) this.remember(id, image);
      const fallback = /\.(png|gif|webp)$/i.exec(block.path || '')?.[1]?.toLowerCase() || 'jpeg';
      const attachment = { attachmentId: id, mediaType: image?.mediaType || 'image/' + fallback,
        ...(image ? { bytes: image.bytes, width: image.width, height: image.height } : dimensions(block.imageRef)) };
      tr.imageRefs.set(id, { ref, attachment, turnId: tr.turnId,
        ...(location && block.url && { location: { ...location, index, fingerprint: hash(block.url) } }) });
      blocks.push({ type: 'image', attachment });
    }
    return blocks;
  }

  async read(runtime, row, id) {
    if (typeof id !== 'string' || !/^codeex:[0-9a-f]{64}$/.test(id)) throw unavailable();
    const tr = await runtime.transcript(row);
    const entry = tr.imageRefs.get(id);
    if (!entry) throw unavailable();
    const key = entry.location ? id + ':' + entry.location.fingerprint : id;
    if (!this.reads.has(key)) {
      const promise = this.resolve(runtime, row, tr, id, entry, key).finally(() => this.reads.delete(key));
      this.reads.set(key, promise);
    }
    return this.reads.get(key);
  }

  async resolve(runtime, row, tr, id, entry, key) {
    let image = this.bytes.get(key);
    if (!image && entry.location) {
      const { rolloutFile, savedImageAt } = require('./rollout.js');
      const value = await rolloutFile(row, runtime.home).then(file => savedImageAt(file, entry)).catch(() => null);
      image = decodeImage(value, entry.location.index === undefined);
      if (!image) throw unavailable();
    }
    if (!image && entry.ref) {
      const value = await runtime.client.call('thread/images/read', { threadId: row.id, ...entry.ref })
        .catch(() => null);
      image = decodeImage(value?.url);
    }
    if (!image) {
      // Coalesce one screen's simultaneous thumbnail/dimension requests.
      if (!this.scans.has(row.id)) {
        const { readSavedImages, rolloutFile } = require('./rollout.js');
        const requested = new Map();
        const scan = rolloutFile(row, runtime.home)
          .then(file => readSavedImages(file, row.id, (key, url, generated) => {
            if (tr.imageRefs.has(key) && this.reads.has(key)) requested.set(key, decodeImage(url, generated));
          })).then(() => requested).catch(() => new Map()).finally(() => this.scans.delete(row.id));
        this.scans.set(row.id, scan);
      }
      image = (await this.scans.get(row.id)).get(id) || this.bytes.get(id);
    }
    if (!image) throw unavailable();
    this.remember(key, image);
    const { data, ...meta } = image;
    Object.assign(entry.attachment, meta);
    return { attachment: { attachmentId: id, ...meta }, data };
  }
}

module.exports = { CodexImages, imageKeys, generatedKey, isImage, decodeImage };
