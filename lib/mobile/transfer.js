'use strict';

// The standalone host has one process per data home. Each synchronous operation
// touches at most one 256 KiB block, so concurrent requests cannot race offsets.
const fs = require('node:fs');
const path = require('node:path');
const { createHash, randomBytes } = require('node:crypto');
const { readJsonBody, sendJson } = require('../shared/http-util.js');
const { headerOf } = require('../shared/e2ee-request.js');
const { PERMISSIONS, hasPermission } = require('./permissions.js');
const { runtimeOf } = require('./codex/registry.js');

const maxSize = 128 * 1024 * 1024, chunkSize = 256 * 1024;
const hour = 3600 * 1000;
const messages = {
  invalid: '文件名或请求格式不正确，请重试。',
  size: '单个文件不能超过 128 MB。',
  full: '电脑互传暂存区已满，请先移除不需要的文件。',
  missing: '文件已移除或过期，请重新发送。',
  permission: '请检查配对设备和文件传输权限。',
  offset: '文件传输中断，请重新发送。',
  checksum: '文件校验失败，请重新发送。',
  storage: '电脑无法读写暂存文件，请检查可用空间。',
  unsupported: '请连接支持文件互传的 Codeex 电脑端。',
};
const fail = key => ({ ok: false, error: { code: 'transfer-' + key, message: messages[key] } });
const allowed = d => d && !!d.deviceId && d.kind !== 'computer' &&
  [PERMISSIONS.TRANSFER, PERMISSIONS.FILES_READ, PERMISSIONS.FILES_WRITE].every(p => hasPermission(d, p));
const validSize = size => Number.isSafeInteger(size) && size >= 0 && size <= maxSize;
const validName = name => typeof name === 'string' && name.length > 0 && name.length <= 200 &&
  name === name.trim() && Buffer.byteLength(name) <= 255 && !/[. ]$/.test(name) &&
  !/[<>:"/\\|?*\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(name) &&
  !/^(?:con|aux|prn|nul|conin\$|conout\$|(?:com|lpt)[0-9¹²³]) *(?:\.|$)/i.test(name);
const validDigest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const publicItem = ({ id, name, size, deviceId, direction, createdAt, expiresAt, savedAt, sha256 }, mobile) =>
  ({ id, name, size, ...(!mobile && { deviceId }), direction, createdAt, expiresAt, savedAt, sha256 });

class TransferStore {
  constructor(dir, devices, clock = Date.now) {
    this.dir = dir;
    this.devices = devices;
    this.clock = clock;
    this.rows = new Map();
    this.restore();
    this.timer = setInterval(() => {
      try { this.prune(this.peers()); } catch { /* retry next sweep */ }
    }, 60000).unref();
  }
  close() { clearInterval(this.timer); }
  busy() { return this.clock() - (this.lastActivity || 0) < 120000; }
  file(id, suffix = '.bin') { return path.join(this.dir, id + suffix); }
  peers() {
    return new Map(this.devices().filter(d => allowed(d) && d.boundAt > 0).map(d => [d.deviceId, d.boundAt]));
  }
  // Only completed files have committed metadata. Reclaim orphaned chunks
  // on restart. Never use metadata or user-visible names to construct paths.
  restore() {
    fs.mkdirSync(this.dir, { recursive: true, mode: 0o700 });
    const files = fs.readdirSync(this.dir);
    for (const file of files) {
      if (!/^[a-f0-9]{32}\.json$/.test(file)) continue;
      const id = file.slice(0, 32);
      try {
        const row = JSON.parse(fs.readFileSync(this.file(id, '.json'), 'utf8'));
        const stat = fs.lstatSync(this.file(id));
        if (row.id === id && validName(row.name) && validSize(row.size) && validDigest(row.sha256) &&
            ['toDesktop', 'toPhone'].includes(row.direction) && row.expiresAt > this.clock() &&
            stat.isFile() && stat.size === row.size) this.rows.set(id, row);
      } catch (err) {
        if (!(err instanceof SyntaxError) && err.code !== 'ENOENT') throw err;
      }
    }
    for (const file of files) {
      if (/^[a-f0-9]{32}\.(bin|json|tmp)$/.test(file) &&
          (file.endsWith('.tmp') || !this.rows.has(file.slice(0, 32)))) {
        fs.unlinkSync(path.join(this.dir, file));
      }
    }
  }
  commit(row) {
    const tmp = this.file(row.id, '.tmp');
    fs.writeFileSync(tmp, JSON.stringify(row), { mode: 0o600 });
    fs.renameSync(tmp, this.file(row.id, '.json'));
    this.rows.set(row.id, row);
  }
  drop(row) {
    for (const suffix of ['.json', '.bin', '.tmp']) {
      try { fs.unlinkSync(this.file(row.id, suffix)); }
      catch (err) { if (err.code !== 'ENOENT') throw err; }
    }
    this.rows.delete(row.id);
  }
  prune(peers) {
    const now = this.clock();
    for (const row of this.rows.values()) {
      if (now >= row.expiresAt || peers.get(row.deviceId) !== row.boundAt) this.drop(row);
    }
  }
  run(body, record) {
    if (body && body.op !== 'list') this.lastActivity = this.clock();
    try { return this.apply(body, record); } catch { return fail('storage'); }
  }
  apply(body, record) {
    if (!body || typeof body.op !== 'string') return fail('invalid');
    const { op, id, offset, name, size, sha256 } = body;
    const mobile = record !== undefined;
    const peers = this.peers();
    if (mobile && (!allowed(record) || !peers.has(record.deviceId))) return fail('permission');
    this.prune(peers);
    const now = this.clock();
    const visible = row => !mobile || (row.deviceId === record.deviceId && !(record.createdAt > row.createdAt));
    if (op === 'list') {
      const items = [...this.rows.values()].filter(row => row.sha256 && visible(row))
        .sort((a, b) => b.createdAt - a.createdAt).map(row => publicItem(row, mobile));
      return { ok: true, items, maxSize, chunkSize };
    }
    if (op === 'begin') {
      if (!validName(name)) return fail('invalid');
      if (!validSize(size)) return fail('size');
      const deviceId = mobile ? record.deviceId : body.deviceId;
      if (!peers.has(deviceId)) return fail('permission');
      let total = size;
      for (const row of this.rows.values()) total += row.size;
      if (this.rows.size >= 64 || total > 4 * maxSize) return fail('full');
      const key = randomBytes(16).toString('hex');
      fs.writeFileSync(this.file(key), '', { flag: 'wx', mode: 0o600 });
      this.rows.set(key, { id: key, name, size, deviceId, boundAt: peers.get(deviceId),
        createdAt: now, expiresAt: now + hour, savedAt: 0, direction: mobile ? 'toDesktop' : 'toPhone',
        cursor: 0, hash: createHash('sha256') });
      return { ok: true, id: key, chunkSize };
    }
    const row = this.rows.get(id);
    if (!row || !visible(row)) return fail('missing');
    const sender = mobile === (row.direction === 'toDesktop');
    if (op === 'remove') {
      if (!sender && !row.sha256) return fail('missing');
      this.drop(row);
      return { ok: true };
    }
    if (op === 'write') {
      if (!sender || row.sha256) return fail('permission');
      if (typeof body.data !== 'string' || !body.data.length || body.data.length > Math.ceil(chunkSize / 3) * 4)
        return fail('invalid');
      const bytes = Buffer.from(body.data, 'base64');
      if (bytes.length > chunkSize || bytes.toString('base64') !== body.data) return fail('invalid');
      if (!Number.isSafeInteger(offset) || offset < 0 || offset + bytes.length > row.size) return fail('offset');
      if (offset !== row.cursor) {
        if (offset === row.previous && offset + bytes.length === row.cursor &&
            this.read(row, offset, bytes.length).equals(bytes)) return { ok: true, offset: row.cursor };
        return fail('offset');
      }
      const fd = fs.openSync(this.file(id), 'r+');
      try {
        if (fs.writeSync(fd, bytes, 0, bytes.length, offset) !== bytes.length) return fail('storage');
      } finally { fs.closeSync(fd); }
      row.hash.update(bytes);
      row.previous = offset;
      row.cursor += bytes.length;
      row.expiresAt = now + hour;
      return { ok: true, offset: row.cursor };
    }
    if (op === 'finish') {
      if (!sender) return fail('permission');
      if (row.sha256) return row.sha256 === sha256 ? { ok: true, item: publicItem(row, mobile) } : fail('checksum');
      if (row.cursor !== row.size) return fail('offset');
      if (!validDigest(sha256) || row.hash.copy().digest('hex') !== sha256) {
        this.drop(row);
        return fail('checksum');
      }
      const done = { ...publicItem(row, false), boundAt: row.boundAt, sha256, expiresAt: now + 24 * hour };
      this.commit(done);
      return { ok: true, item: publicItem(done, mobile) };
    }
    if (sender || !row.sha256) return fail('permission');
    if (op === 'saved') {
      if (!row.savedAt) this.commit({ ...row, savedAt: now });
      return { ok: true };
    }
    if (op !== 'read') return fail('invalid');
    if (!Number.isSafeInteger(offset) || offset < 0 || offset > row.size) return fail('offset');
    const bytes = this.read(row, offset, Math.min(chunkSize, row.size - offset));
    return { ok: true, data: bytes.toString('base64'), offset: offset + bytes.length };
  }
  read(row, offset, length) {
    const bytes = Buffer.alloc(length);
    const fd = fs.openSync(this.file(row.id), 'r');
    try {
      if (fs.readSync(fd, bytes, 0, length, offset) !== length) throw Error('Short read');
      return bytes;
    } finally { fs.closeSync(fd); }
  }
}

async function handleTransfer(ctx, req, res) {
  const store = runtimeOf(ctx)?.transfers;
  const record = req.__dshRecord;
  if (!store) return sendJson(res, 200, fail('unsupported'));
  if (req.method !== 'POST' || !req.__dshE2ee || !record?.keyId ||
      record.keyId !== headerOf(req, 'x-dsh-key-id').trim()) return sendJson(res, 200, fail('permission'));
  return sendJson(res, 200, store.run(await readJsonBody(req, 360 * 1024), record));
}

module.exports = { TransferStore, handleTransfer };
