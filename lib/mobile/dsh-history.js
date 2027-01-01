'use strict';
const { harnessOf } = require('./agent-registry.js');

// Only authenticated chat reads use this path. Background scans,
// export, attachments and subagents still use their respective host APIs.
const fs = require('node:fs/promises');
const path = require('node:path');
const { promisify } = require('node:util');
const { zstdDecompress } = require('node:zlib');
const { dshHome } = require('../shared/paths.js');
const { sqliteRoutedSessionIds } = require('../shared/session-storage.cjs');
const { sessionListProjectionOf, deletedSessionIdsOf } = require('./session-cache.js');
const { callSessions } = require('./rpc.js');
const unpack = zstdDecompress && promisify(zstdDecompress);
const caches = new WeakMap();
const MB = 1024 * 1024;
const logName = /^session(?:\.v([1-9]\d*))?\.jsonl(?:\.zstd)?$/;
function logVersion(name) {
  const match = logName.exec(name);
  return match ? Number(match[1] ?? 0) : NaN;
}
const packedDeltas = new Set(['text-chunks', 'reasoning-chunks', 'tool-call-chunks']);

function visible(ctx, id) {
  const driver=harnessOf(ctx);
  if (driver) return driver.visible(id);
  const row = sessionListProjectionOf(ctx).rawSummaries?.find(s => s?.sessionId === id);
  return row && row.origin !== 'subagent' && !row.parentSessionId && !deletedSessionIdsOf(ctx).has(id);
}

async function locate(ctx, id, root, previous) {
  const service = typeof ctx.get === 'function' ? ctx.get('sessionPersistence') : ctx.sessionPersistence;
  if (service) {
    const entry = typeof service.stat === 'function' ? await service.stat(id)
      : (await service.list()).find(s => s.header?.id === id);
    if (entry?.header?.id !== id || entry.location?.kind !== 'jsonl') return;
    return entry.location.path;
  }
  const driver=harnessOf(ctx);
  if (driver ? driver.sqlite(id) : sqliteRoutedSessionIds().has(id)) return;
  // Harness may keep the source log after converting an old session to v4.
  // Do not pin a cached legacy file across that transition.
  if (previous && previous.file.startsWith(root + path.sep) && logVersion(path.basename(previous.file)) === 4 &&
      await fs.stat(previous.file).catch(() => null))
    return previous.file;
  // Legacy Harness stores logs under sessions/<workspace>/<sessionId>.
  for (const dir of await fs.readdir(root, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const folder = path.join(root, dir.name, id);
    const names = await fs.readdir(folder).catch(() => []);
    const logs = names.filter(name => logName.test(name));
    if (!logs.length) continue;
    const version = Math.max(...logs.map(logVersion));
    const latest = logs.filter(name => logVersion(name) === version);
    if (latest.length === 1) return path.join(folder, latest[0]);
    return;
  }
}

// A log appends independent Zstandard frames. Node can stop at the end
// of the first one (often just the header). Consume exactly the bytes read.
async function decode(input, compressed, version, id, before, limit, signal) {
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let carry = '', total = 0, cursor = -1, header = false;
  const events = [];
  while (input.length) {
    signal?.throwIfAborted();
    const { buffer, engine } = compressed
      ? await unpack(input, { info: true, maxOutputLength: 16 * MB })
      : { buffer: input, engine: { bytesWritten: input.length } };
    const used = engine.bytesWritten;
    total += buffer.length;
    if (!used || used > input.length || total > 64 * MB) return;
    input = input.subarray(used);
    const lines = (carry + decoder.decode(buffer, { stream: input.length > 0 })).split('\n');
    carry = lines.pop();
    if (carry.length > 16 * MB) return;
    for (const line of lines) {
      if (!line.trim()) continue;
      const row = JSON.parse(line);
      if (!header) {
        if (row.type !== 'session' || row.version !== version || row.id !== id ||
            row.origin === 'subagent' || row.parentSessionId || row.delegationDepth > 0) return;
        header = true;
        continue;
      }
      const event = row.event || row;
      // v0 packs consecutive assistant deltas into one line. Validate their
      // span, but never replay old drafts, reasoning or tool arguments as a
      // reply. Keep the original sequence numbers of durable events.
      if (version === 0 && packedDeltas.has(event.type)) {
        const parts = event.type === 'tool-call-chunks' ? event.data?.args : event.data?.texts;
        const dt = event.data?.dt;
        if (event.seq0 !== cursor + 1 || !Array.isArray(parts) || !parts.length ||
            !Array.isArray(dt) || dt.length !== parts.length - 1 ||
            !dt.every(Number.isSafeInteger) || !parts.every(text => typeof text === 'string')) return;
        cursor += parts.length;
        continue;
      }
      if (event.seq !== cursor + 1 || typeof event.type !== 'string') return;
      cursor = event.seq;
      if (version === 0 && event.type === 'assistant/chunk') continue;
      if (before == null || cursor < before) {
        events.push(event);
        if (events.length > limit) events.shift();
      }
    }
  }
  if (carry.trim() || !events.length) return;
  return { events, cursor, hasMore: events[0].seq > 0 };
}

async function localHistory(ctx, payload, signal, afterSeq) {
  const { sessionId: id, maxMessages, beforeSeq } = payload;
  if (!/^session-[a-zA-Z0-9_-]{1,128}$/.test(id) || payload.parentSessionId || payload.mode ||
      !Number.isSafeInteger(maxMessages) || maxMessages < 1 ||
      payload.turnWindow || !visible(ctx, id)) return;
  try {
    signal?.throwIfAborted();
    // Windows TEMP and DSH_HOME can use an 8.3 alias. Compare the resolved
    // locations on both sides, including the target of any junction.
    const root = await fs.realpath(path.resolve(harnessOf(ctx)?.home || dshHome(), 'sessions'));
    const cache = caches.get(ctx) || new Map();
    caches.set(ctx, cache);
    const previous = cache.get(id);
    const location = await locate(ctx, id, root, previous);
    if (!location) return;
    const file = await fs.realpath(location);
    const version = logVersion(path.basename(file));
    if (!file.startsWith(root + path.sep) || ![0, 3, 4].includes(version) ||
        path.basename(path.dirname(file)) !== id) return;
    const stat = await fs.stat(file);
    if (!stat.isFile() || stat.size > 16 * MB) return;
    const stamp = [file, stat.ino, stat.size, stat.mtimeMs, stat.ctimeMs].join('|');
    // Replay only needs the most recent gap (at most 200 events); larger
    // gaps trigger the existing full resync. Include extra tool context.
    const count = Math.min(400, maxMessages);
    let page = beforeSeq == null && previous?.stamp === stamp && previous.page;
    if (page?.hasMore && page.events.length < count) page = null;
    if (!page) {
      const bytes = await fs.readFile(file, { signal });
      page = await decode(bytes, file.endsWith('.zstd'), version, id, beforeSeq, Math.max(200, count), signal);
      if (!page || bytes.length !== stat.size) return;
      const end = await fs.stat(file);
      if (end.size !== stat.size || end.mtimeMs !== stat.mtimeMs || end.ino !== stat.ino) return;
      if (beforeSeq == null && Buffer.byteLength(JSON.stringify(page.events)) <= 2 * MB) {
        if (cache.size >= 8) cache.delete(cache.keys().next().value);
        cache.set(id, { stamp, file, page });
      }
    }
    if (signal?.aborted || !visible(ctx, id) || page.cursor < (afterSeq ?? 0)) return;
    return { events: page.events.slice(-count), cursor: page.cursor,
      hasMore: page.hasMore || page.events.length > count };
  } catch {
    // A log can be mid-append, migrated to SQLite or unsupported by this Node.
    if (signal?.aborted) signal.throwIfAborted();
  }
}

async function chatHistory(ctx, payload, signal, { afterSeq, rpcId = 'mobile', snapshot } = {}) {
  if (harnessOf(ctx) && !require('./codex/registry.js').isCodex(payload.sessionId))
    return harnessOf(ctx).history(payload,signal,afterSeq);
  const local = await localHistory(ctx, payload, signal, afterSeq);
  signal?.throwIfAborted();
  const value = local || snapshot?.();
  if (value) return { result: { ok: true, value } };
  return callSessions(ctx, 'history', payload, rpcId, signal);
}

module.exports = { localHistory, chatHistory };
