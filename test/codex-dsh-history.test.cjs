'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { zstdCompressSync } = require('node:zlib');
const { localHistory } = require('../lib/mobile/dsh-history.js');
const { sessionListProjectionOf, deletedSessionIdsOf } = require('../lib/mobile/session-cache.js');
const { sessionMessageHead } = require('../lib/mobile/session-head.js');
const { handleMessages } = require('../lib/mobile/session-snapshot.js');
const { EventEmitter } = require('node:events');

const id = 'session-123';
const payload = { sessionId: id, maxMessages: 200 };
const header = { type: 'session', version: 4, id };
const start = { type: 'turn/start', data: { turn: 1 }, seq: 0, time: 10 };
const user = { type: 'user/message', seq: 1, time: 11, data: {
  role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: 'question' }],
} };
const answer = { type: 'assistant/message', seq: 2, time: 12, data: {
  turn: 1, step: 1, message: { role: 'assistant', content: [{ type: 'text', text: '本地回复' }] },
} };
const end = { type: 'turn/end', seq: 3, time: 13, data: { turn: 1, reason: { kind: 'completed' } } };
const frame = (...items) => zstdCompressSync(Buffer.from(items.map(row => JSON.stringify(row) + '\n').join('')));

function fixture(t) {
  const previous = process.env.DSH_HOME;
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'pilot-history-')));
  process.env.DSH_HOME = home;
  t.after(() => {
    if (previous === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previous;
    fs.rmSync(home, { recursive: true, force: true });
  });
  const dir = path.join(home, 'sessions', 'project', id);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'session.v4.jsonl.zstd');
  const ctx = { calls: 0, apiProxy: { sessions: { history: async () => {
    ctx.calls++;
    return { result: { ok: true, value: { events: [start, user] } } };
  } } } };
  const summary = { sessionId: id };
  sessionListProjectionOf(ctx).rawSummaries = [summary];
  return { ctx, file, summary };
}

async function read(ctx, query = '') {
  const response = Object.assign(new EventEmitter(), {
    writeHead(status) { this.status = status; }, setHeader() {},
    end(chunk) { this.data = JSON.parse(chunk); this.emit('finish'); },
  });
  await handleMessages(ctx, { url: '/session/messages?sessionId=' + id + query, headers: {} }, response);
  assert.equal(response.status, 200);
  return response.data;
}

test('DSH uses all v4 frames before RPC and notices appended replies on both chat reads', async t => {
  const { ctx, file } = fixture(t);
  fs.writeFileSync(file, Buffer.concat([frame(header), frame(start, user)]));
  assert.equal((await read(ctx)).lastSeq, 1);
  fs.appendFileSync(file, Buffer.concat([frame(answer), frame(end)]));
  const head = await sessionMessageHead(ctx, id, undefined, { url: '/session/head?resume=1' });
  assert.equal(head.seq, 2);
  assert.equal(head.running, false);
  const page = await read(ctx, '&afterSeq=1&fresh=1');
  assert.equal(page.lastSeq, 3);
  assert.equal(page.items.at(-1).text, '本地回复');
  assert.equal(page.items.at(-1).turnLifecycle.state, 'completed');
  const catchup = await require('../lib/mobile/stream.js').readBodyCatchUpPage(ctx, id, 1);
  assert.equal(catchup.newestSeq, 3);
  assert.equal(catchup.gapBefore, false);
  assert.ok(catchup.frames.some(f => f.seq === 2));
  assert.equal(ctx.calls, 0);
  const early = await localHistory(ctx, { ...payload, beforeSeq: 2, maxMessages: 1 });
  assert.deepEqual(early.events, [user]);
  assert.equal(early.hasMore, true);
});

test('the first sync page keeps the start of a Harness turn beyond the visible window', async t => {
  const { ctx, file } = fixture(t);
  fs.writeFileSync(file, frame(header, start, user, answer, end));
  const sync = require('../lib/mobile/pilot-sync.js').install(ctx,'test');
  try {
    const page = await read(ctx, '&pilotSync=1&limit=2&fresh=1');
    assert.deepEqual(page.items.map(row => row.seq), [2]);
    assert.equal(page.items[0].turnLifecycle.startedAt, start.time);
    assert.equal(page.items[0].turnLifecycle.endedAt, end.time);
    assert.equal(page.hasMore, true);
  } finally { sync.close(); }
});

test('packed v0 drafts preserve the final reply, sequence numbers and previous page without RPC', async t => {
  const { ctx, file } = fixture(t);
  const legacy = file.replace('.v4.', '.');
  const deltas = ['text-chunks', 'reasoning-chunks', 'tool-call-chunks'].map((type, i) => ({
    type, seq0: 3 + 500 * i, data: {
      dt: Array(499).fill(1), [i === 2 ? 'args' : 'texts']: Array(500).fill('draft'),
    },
  }));
  fs.writeFileSync(legacy, Buffer.concat([
    frame({ ...header, version: 0 }, start, user, { type: 'assistant/chunk', seq: 2 }),
    frame(...deltas), frame({ ...answer, seq: 1503 }, { ...end, seq: 1504 }),
  ]));
  const page = await localHistory(ctx, payload);
  assert.deepEqual(page.events.map(e => e.seq), [0, 1, 1503, 1504]);
  assert.equal(page.cursor, 1504);
  const earlier = await localHistory(ctx, { ...payload, beforeSeq: 1503 });
  assert.deepEqual(earlier.events, [start, user]);
  const result = await read(ctx);
  assert.equal(result.lastSeq, 1504);
  assert.equal(result.items.at(-1).text, '本地回复');
  assert.equal(ctx.calls, 0);
});

test('migrating a cached v3 session selects v4 and never falls back to an obsolete file', async t => {
  const { ctx, file } = fixture(t);
  const older = file.replace('.v4.', '.v3.');
  fs.writeFileSync(older, frame({ ...header, version: 3 }, start, user));
  assert.equal((await localHistory(ctx, payload)).cursor, 1);
  fs.writeFileSync(file, frame(header, start, user, answer, end));
  assert.equal((await localHistory(ctx, payload)).cursor, 3);
  fs.truncateSync(file, 10);
  assert.equal(await localHistory(ctx, payload), undefined);
});

test('legacy reader rejects gaps, malformed chunks and mismatched headers', async t => {
  const { ctx, file } = fixture(t);
  const legacy = file.replace('.v4.', '.');
  const packed = { type: 'text-chunks', seq0: 1, data: { texts: ['part'], dt: [] } };
  for (const bad of [{ ...packed, seq0: 2 }, { ...packed, data: { texts: [], dt: [] } },
    { ...packed, data: { texts: ['a','b'], dt: [] } }, { ...packed, type: 'unknown-chunks' }]) {
    fs.writeFileSync(legacy, frame({ ...header, version: 0 }, start, bad, answer));
    assert.equal(await localHistory(ctx, payload), undefined);
  }
  fs.writeFileSync(legacy, frame(header, start, user));
  assert.equal(await localHistory(ctx, payload), undefined);
  fs.writeFileSync(file, frame(header, start, packed, answer));
  assert.equal(await localHistory(ctx, payload), undefined);
});

test('partial, malformed or regressing logs fall back instead of committing a partial window', async t => {
  const { ctx, file } = fixture(t);
  for (const bytes of [frame(header, start, answer), frame({ ...header, id: 'other' }, start),
    frame({ ...header, delegationDepth: 1 }, start), frame(header, start, user, answer, end).subarray(0, -4),
    Buffer.concat([frame(header, start), Buffer.from('corrupt')])]) {
    fs.writeFileSync(file, bytes);
    assert.equal((await read(ctx)).lastSeq, 1);
  }
  fs.writeFileSync(file, frame(header, start, user));
  assert.equal(await localHistory(ctx, payload, undefined, 7), undefined);
  assert.equal(ctx.calls, 5);
});

test('only ordinary visible sessions at their current storage location are eligible', async t => {
  const { ctx, file, summary } = fixture(t);
  fs.writeFileSync(file, frame(header, start, user));
  const entry = { header, location: { kind: 'jsonl', path: file } };
  ctx.sessionPersistence = { stat: async () => entry };
  assert.equal((await localHistory(ctx, payload)).cursor, 1);
  assert.equal(await localHistory(ctx, { ...payload, parentSessionId: 'parent' }), undefined);
  entry.location.kind = 'sqlite';
  assert.equal(await localHistory(ctx, payload), undefined);
  entry.location.kind = 'jsonl';
  const external = path.join(process.env.DSH_HOME, 'outside', id);
  fs.mkdirSync(external, { recursive: true });
  entry.location.path = path.join(external, path.basename(file));
  fs.copyFileSync(file, entry.location.path);
  assert.equal(await localHistory(ctx, payload), undefined);
  entry.location.path = file;
  if (process.platform === 'win32') {
    process.env.DSH_HOME = process.env.DSH_HOME.toUpperCase();
    assert.equal((await localHistory(ctx, payload)).cursor, 1);
  }
  summary.origin = 'subagent';
  assert.equal(await localHistory(ctx, payload), undefined);
  delete summary.origin;
  await assert.rejects(localHistory(ctx, payload, AbortSignal.abort()), { name: 'AbortError' });
  deletedSessionIdsOf(ctx).add(id);
  assert.equal(await localHistory(ctx, payload), undefined);
});
