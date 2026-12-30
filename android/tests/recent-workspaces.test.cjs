'use strict';

const {test} = require('node:test');
const assert = require('node:assert/strict');
const {modules} = require('../src/graph.json');
const H = {...require('../runtime/hermes'), pilot: {
  codeexControlRequest(url, init) { return this.request(url, init); },
}};
global.HermesInternal = {concat: String.prototype.concat};
const flush = () => new Promise(resolve => setImmediate(resolve));

// Run the shipped composer and messaging domain against an isolated catalog.
function phone(deviceId, storage = new Map()) {
  const targets = ['default', 'a', 'b', 'c', 'd'].map(workspaceId => ({
    deviceId, workspaceId, name: workspaceId, cwd: '/' + workspaceId,
  }));
  const snapshot = {
    workspaces: targets.map(({workspaceId, cwd}) => ({
      workspaceId, path: cwd, sessionIds: ['chat-' + workspaceId],
    })),
    items: [],
  };
  const React = {
    useState: value => [value, () => {}],
    useRef: current => ({current}),
    useEffect() {},
    useMemo: make => make(),
    useSyncExternalStore(subscribe, read) {
      const unsubscribe = subscribe(() => {});
      unsubscribe();
      return read();
    },
  };
  const cache = new Map([
    [2, {}], [52, React], [496, {c: n => Array(n).fill(Symbol.for('react.memo_cache_sentinel'))}],
    [498, {useT: () => key => key}],
    [500, {default: {getItem: async k => storage.get(k) ?? null, setItem: async (k, v) => storage.set(k, v)}}],
    [1457, {sessionDeviceId: session => session.instanceId}],
    [1813, {normalizePath: path => path, isDefaultWorkspace: ({path}) => path === '/default'}],
    [2156, {getSessionStore: () => ({getSnapshot: () => snapshot})}],
    [2416, {draftKeyOf: () => 'draft'}], [2478, {useProjectedRows: rows => rows}],
    [2954, {newSessionTargets: () => targets}],
    [2955, {defaultHomeTarget: rows => rows[0], homeDeviceName: () => deviceId, homeProjectName: row => row.name}],
  ]);
  function load(id) {
    if (!cache.has(id)) {
      const info = modules.find(m => m.id === id);
      const mod = {exports: {}};
      require('../' + info.path)(H)(globalThis, load, null, null, mod, mod.exports, info.deps);
      cache.set(id, mod.exports);
    }
    return cache.get(id);
  }
  const api = {...load(1791).messagingDomain, session: {instanceId: deviceId, deviceId: 'phone'},
    base: path => path, headers: () => ({}), unwrap: body => body, request: async () => ({accepted: true})};
  const menu = () => load(2953).useHomeComposer({
    currentDeviceId: deviceId, devices: [{deviceId, groups: []}], apiFor: () => api,
  }).workspaceRows;
  const order = () => menu().map(row => row.label);
  const send = (id, msg) => api.sendContent('chat-' + id, [{type: 'text', text: 'task'}], msg);
  return {api, menu, order, send, snapshot, targets};
}

test('workspace menu follows accepted tasks across new and existing chats, including after restart', async () => {
  const disk = new Map();
  const pc = phone('pc', disk);
  const original = ['default', 'a', 'b', 'c', 'd'];
  assert.deepEqual(pc.order(), original);
  pc.snapshot.workspaces[2].sessionIds = [];
  pc.snapshot.items.push({sessionId: 'chat-b', workspaceId: 'b', cwd: '/a'});
  await pc.send('b', '1');
  await pc.send('d', '2');
  await pc.send('a', '3');
  await pc.send('b', '4');
  await flush();
  assert.deepEqual(pc.order(), ['default', 'b', 'a', 'd', 'c']);
  assert.deepEqual(pc.targets.map(t => t.name), original);
  assert.equal(pc.menu()[1].target, pc.targets[2]);
  assert.deepEqual(pc.menu().filter(row => row.selected).map(row => row.label), ['default']);
  const other = phone('other', disk);
  other.order();
  await flush();
  assert.deepEqual(other.order(), original);
  delete require.cache[require.resolve('../src/app/home/recentWorkspaces')];
  const restarted = phone('pc', disk);
  restarted.order();
  await flush();
  assert.deepEqual(restarted.order(), ['default', 'b', 'a', 'd', 'c']);
  assert.equal(restarted.menu().find(row => row.selected).label, 'b');
  restarted.targets.splice(2, 1);
  assert.equal(restarted.menu().find(row => row.selected).label, 'default');
  restarted.targets.splice(2, 0, pc.targets[2]);
  await restarted.send('default', '5');
  await flush();
  assert.deepEqual(restarted.order(), ['default', 'b', 'a', 'd', 'c']);
});

test('rejected tasks do not move a workspace and late replies respect send order', async () => {
  const pc = phone('slow');
  const slow = Promise.withResolvers();
  pc.api.request = () => slow.promise;
  const first = pc.send('c', 'first');
  pc.api.request = async () => ({accepted: true});
  await pc.send('b', 'second');
  slow.resolve({accepted: true});
  await first;
  pc.api.request = async () => { throw new Error('offline'); };
  await assert.rejects(pc.send('d', 'third'), /offline/);
  await flush();
  assert.deepEqual(pc.order(), ['default', 'b', 'c', 'a', 'd']);
});

test('a delivery lookup only promotes a matching unconfirmed send once', async () => {
  const pc = phone('delayed');
  pc.api.request = async () => { throw Object.assign(new Error('timeout'), {code: 'response-unknown'}); };
  await assert.rejects(pc.send('d', 'lost'), /timeout/);
  pc.api.request = async () => ({delivered: true});
  await pc.api.sessionDelivery('chat-d', 'unrelated');
  await flush();
  assert.equal(pc.order()[0], 'default');
  await pc.api.sessionDelivery('chat-d', 'lost');
  await flush();
  assert.equal(pc.order()[1], 'd');
  pc.api.request = async () => ({accepted: true});
  await pc.send('a', 'new');
  pc.api.request = async () => ({delivered: true});
  await pc.api.sessionDelivery('chat-d', 'lost');
  await flush();
  assert.deepEqual(pc.order().slice(1, 3), ['a', 'd']);
});

test('slow storage restore merges with the first send, and a write failure cannot reject it', async () => {
  const saved = Promise.withResolvers();
  const pc = phone('restore', {
    get: () => saved.promise,
    set() { throw new Error('disk full'); },
  });
  pc.order();
  const result = await pc.send('c', 'first');
  assert.equal(result.accepted, true);
  saved.resolve(JSON.stringify(['id:b', 'id:c', 'id:d']));
  await flush();
  assert.deepEqual(pc.order(), ['default', 'c', 'b', 'd', 'a']);
});

test('a chat with only a directory uses an unambiguous workspace and ignores activity timestamps', async () => {
  const pc = phone('folders');
  pc.snapshot.items.push({sessionId: 'chat-new', cwd: '/b/'}, {sessionId: 'chat-shared', cwd: '/d'});
  pc.snapshot.workspaces[3].path = '/d';
  await pc.send('new', '1');
  await pc.send('shared', '2');
  pc.snapshot.items[1].updatedAt = Date.now();
  await flush();
  assert.deepEqual(pc.order(), ['default', 'b', 'a', 'c', 'd']);
});

test('Codex default stays first and a new board task restores before catalog sync', async () => {
  const disk = new Map();
  const pc = phone('codex', disk);
  pc.targets[3].workspaceId = 'aihub-local-codex';
  assert.equal(pc.order()[0], 'c');
  await pc.api.sendContent('new-session', [], 'msg', undefined, undefined, pc.targets[4]);
  await flush();
  assert.deepEqual(pc.order(), ['c', 'd', 'default', 'a', 'b']);
  delete require.cache[require.resolve('../src/app/home/recentWorkspaces')];
  const next = phone('codex', disk);
  next.targets[3].workspaceId = 'aihub-local-codex';
  next.order();
  await flush();
  assert.equal(next.menu().find(row => row.selected).label, 'd');
  assert.equal(next.order()[0], 'c');
  next.targets.pop();
  assert.equal(next.menu().find(row => row.selected).label, 'c');
});
