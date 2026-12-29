'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { Activity } = require('../lib/mobile/codex/activity.js');
const { Catalog } = require('../lib/mobile/codex/catalog.js');
const { register } = require('../lib/mobile/codex/registry.js');
const { buildMirrorWarmSnapshots } = require('../lib/mobile/session-mirror.js');
const { mirrorHistoryStateOf } = require('../lib/mobile/session-cache.js');
const { codeexActivityScope } = require('../android/src/activity.js');
const tick = () => new Promise(resolve => setImmediate(resolve));
const id = i => 'aaaaaaaa-bbbb-4ccc-8ddd-' + String(i).padStart(12, '0');

test('active chat retains confirmed progress and pages only the missing range', async t => {
  const activity = new Activity();
  const messages = [];
  function append() {
    const seq = messages.length + 1;
    activity.anchor(seq);
    activity.add('运行了命令');
    messages.push({ seq, id: 'codex-turn-' + seq });
  }
  for (let i = 0; i < 300; i++) append();
  const calls = [];
  const api = {
    headers: () => ({}), base: q => q, unwrap: r => r,
    async request(url) {
      const q = new URL(url, 'http://localhost').searchParams;
      const from = Number(q.get('from')), before = Number(q.get('before'));
      const page = activity.page(from, before, true);
      calls.push([from, before, page.items.length]);
      return page;
    },
  };
  let watch, stop, entries;
  const refs = [];
  let index;
  const react = {
    createContext: () => ({ Provider: 'provider' }),
    createElement: (type, props) => ({ type, props }),
    useState: value => [value, state => { if (state?.[2] instanceof Map) entries = state[2]; }],
    useRef: current => refs[index++] ??= { current },
    useContext: () => null, useMemo: fn => fn(), useLayoutEffect() {},
    useEffect(fn) { if (fn.name === 'codeexActivityWatch') watch = fn; },
  };
  const ui = { AppState: { currentState: 'active' } };
  const key = Symbol.for('app.codeex.activity');
  t.after(() => { stop?.(); delete globalThis[key]; });
  async function render(rows, client = api) {
    stop?.();
    index = 0;
    calls.length = 0;
    const screen = codeexActivityScope([react, ui, client, 'codex-a', rows, true, true, {}, []], null);
    screen.type(screen.props);
    stop = watch();
    await tick();
  }
  await render(messages.slice(150));
  assert.equal(entries.size, 150);
  for (let i = 0; i < 20; i++) {
    activity.add('运行了命令');
    append();
    await render(messages.slice(150));
    assert.deepEqual(calls, [[300 + i, 0, 2]]);
    assert.equal(entries.get(300 + i).text, '运行了命令 ×2');
    assert.equal(entries.size, 151 + i);
  }
  await render(messages.slice());
  assert.deepEqual(calls, [[320, 0, 1], [1, 151, 128], [1, 23, 22]]);
  assert.equal(entries.size, 320);
  messages[319] = { seq: 320, id: 'new-turn' };
  await render(messages.slice());
  assert.equal(calls[0][0], 1);
  await render(messages.slice(), { ...api });
  assert.equal(calls[0][0], 1);
});

test('a page does not format older summaries outside the requested 128 groups', () => {
  const activity = new Activity();
  for (let i = 1; i <= 2000; i++) {
    activity.anchor(i);
    activity.add('done');
  }
  activity.groups.set(1, { [Symbol.iterator]() { throw Error('outside page'); } });
  const page = activity.page(1, 500, false);
  assert.equal(page.items[0].seq, 372);
  assert.equal(page.items.at(-1).seq, 499);
  assert.equal(page.hasMore, true);
  assert.equal(activity.page(372, 500, false).hasMore, false);
});

test('fresh sends validate one known thread and never trust a removed or child thread', async t => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'pilot-target-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const row = { id: id(1), source: 'appServer', cwd: home, updatedAt: 1 };
  let rows = [row], calls = [];
  const catalog = new Catalog({ async call(method, params) {
    calls.push([method, params]);
    return { data: method === 'project/list' ? [] : rows };
  } }, () => {}, new Map(), home);
  const session = 'codex-' + row.id;
  await catalog.require(session);
  calls = [];
  row.canAcceptDirectInput = false;
  assert.equal((await catalog.require(session, true)).canSend, false);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0][1].includedThreadIds, [row.id]);
  assert.equal(calls[0][1].archived, false);
  rows = [{ ...row, parentThreadId: id(2) }];
  await assert.rejects(catalog.require(session, true), { code: 'session-not-found' });
  rows = [{ ...row, archived: true }];
  await assert.rejects(catalog.require(session, true), { code: 'session-not-found' });
});

test('cold rotation keeps small snapshots beyond 256 and only rereads changed versions', async t => {
  const ctx = {};
  let reads = 0;
  t.after(register(ctx, { catalog: { rows: new Map() }, dispose() {},
    async invoke(method) {
      assert.equal(method, 'history');
      reads++;
      return { result: { ok: true, value: { events: [], hasMore: false } } };
    },
  }));
  const rows = Array.from({length: 500}, (_, i) => ({ sessionId: 'codex-' + id(i), updatedAt: 1000 + i }));
  async function rotate(n) {
    reads = 0;
    for (const row of rows.slice(0, n)) {
      const result = await buildMirrorWarmSnapshots(ctx, [row], row.sessionId, { maxSessions: 1, ignoreAge: true });
      assert.ok(result[row.sessionId]?.ok);
    }
    return reads;
  }
  assert.equal(await rotate(257), 257);
  assert.equal(await rotate(257), 0);
  assert.equal(await rotate(500), 243);
  assert.equal(await rotate(500), 0);
  rows[100].updatedAt++;
  assert.equal(await rotate(500), 1);
  const cache = mirrorHistoryStateOf(ctx);
  assert.equal(cache.bytes, [...cache.values()].reduce((n, item) => n + item.bytes, 0));
});
