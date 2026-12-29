const assert = require('node:assert/strict');
const {test} = require('node:test');
const H = require('../runtime/hermes');
const {modules} = require('../src/graph.json');
global.HermesInternal = {concat: String.prototype.concat};

const lan = 'http://192.168.1.10:52000';
const relay = 'https://relay.invalid';
const host = {identity: 'ok', instanceId: 'paired'};
const tick = () => new Promise(resolve => setImmediate(resolve));

// Load the actual candidate builder, route ledger, publishing and write checks.
// Keep native/network I/O out of the tests and control the arrival order.
function fixture() {
  const session = {
    instanceId: host.instanceId, channelMode: 'auto', lanBaseUrl: lan,
    relayBaseUrl: relay, relayUrls: [relay], baseUrl: relay, connectionChannel: 'relay',
  };
  const calls = [];
  const events = [];
  let type = 'wifi';
  const pair = {
    acceptsIpv6Candidates: () => false,
    probePairedLan: async (s, url) => { calls.push(['lan', url]); return true; },
    fetchConnectionInfo: async (s, url) => { calls.push(['info', url]); return host; },
  };
  const cache = new Map([
    [2, {NativeModules: {}, Platform: {OS: 'android'}}],
    [1457, {sessionDeviceId: s => s.instanceId, channelOfAddress: (s, url) => url === lan ? 'lan' : 'relay'}],
    [1219, {isCellularNetwork: () => type === 'cellular', isRecentFlapRestore: () => false}],
    [1448, {localNetworkAccessEvidence: () => ({}), localNetworkPermissionReady: async () => true}],
    [1447, pair],
    [1754, {MuxManager: class {
      wake(force) { if (force) { events.push('disconnect'); this.isOpen = false; } }
      close() {}
      ensureConnected() { events.push('connect'); }
    }}],
    [1752, {createTimebase: () => ({backoff: () => 3000, reset() {}, budget: () => 100})}],
  ]);
  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const info = modules.find(m => m.id === id);
    const module = {exports: {}};
    cache.set(id, module.exports);
    const factory = require('../' + info.path)(H);
    factory(globalThis, load, null, null, module, module.exports, info.deps);
    cache.set(id, module.exports);
    return module.exports;
  }
  const {ApiTransport} = load(1751);
  const api = new ApiTransport(session);
  api.watchRoutes(force => events.push(force ? 'restart' : session.connectionChannel));
  return {api, session, pair, calls, events, load, network: value => { type = value; }};
}

test('parallel startup shares one race and lets confirmed LAN win without waiting for relay', async () => {
  const {api, pair, calls, events} = fixture();
  const slow = Promise.withResolvers();
  pair.fetchConnectionInfo = (s, url) => { calls.push(['info', url]); return slow.promise; };
  const ready = api.autoRoute.prepare();
  assert.equal(api.autoRoute.prepare(), ready);
  await ready;
  assert.deepEqual(calls, [['info', relay], ['lan', lan]]);
  assert.equal(api.connectionBases()[0], lan);
  slow.resolve(host);
  await tick();
  assert.deepEqual(events, ['lan']);
  assert.equal(await api.discoverLan(true), true);
  assert.equal(calls.length, 2);
});

test('relay serves first, then authenticated LAN takes over without restarting a live stream', async () => {
  const {api, pair, events} = fixture();
  const health = Promise.withResolvers();
  const confirmation = Promise.withResolvers();
  pair.probePairedLan = () => health.promise;
  pair.fetchConnectionInfo = (s, url) => url === relay ? host : confirmation.promise;
  await api.autoRoute.prepare();
  assert.equal(api.connectionBases()[0], relay);
  const streams = new Map([[1, {}]]);
  Object.assign(api.muxManager, {base: relay, isOpen: true, retained: true, connection: {client: {streams}}});
  health.resolve(true);
  await tick();
  assert.equal(api.connectionBases()[0], relay);
  confirmation.resolve(host);
  await tick();
  assert.equal(api.connectionBases()[0], lan);
  await api.tryMuxRequest();
  assert.deepEqual(events, ['relay', 'lan']);
  streams.clear();
  await api.tryMuxRequest();
  assert.deepEqual(events, ['relay', 'lan', 'disconnect', 'connect']);
});

test('fast relay samples and a lone failed read cannot displace a healthy LAN', async () => {
  const {api, load, session} = fixture();
  api.publishRoute({url: lan, channel: 'lan'}, Date.now(), true);
  const ranks = load(1499);
  for (let i = 0; i < 5; i++) {
    ranks.noteRouteLatency(lan, 150, undefined, session.instanceId);
    ranks.noteRouteLatency(relay, 10, undefined, session.instanceId);
  }
  const local = {url: lan, channel: 'lan'};
  const remote = {url: relay, channel: 'relay'};
  assert.equal(ranks.orderRouteCandidates([local, remote], lan, [], session.instanceId)[0].url, relay);
  assert.equal(api.connectionBases()[0], lan);
  api.noteChannelFailure(local);
  api.publishRoute(remote, Date.now(), true);
  assert.equal(api.connectionChannel(), 'lan');
  api.publishRoute(local, Date.now(), true);
  api.noteChannelFailure(local);
  assert.equal(api.connectionBases()[0], lan);
  api.noteChannelFailure(local);
  api.publishRoute(remote, Date.now(), true);
  assert.equal(api.connectionChannel(), 'relay');
  assert.equal(api.connectionBases()[0], relay);
});

test('cellular skips LAN and a stale Wi-Fi probe cannot change the network choice', async () => {
  const {api, network, events, pair} = fixture();
  const slow = Promise.withResolvers();
  pair.probePairedLan = () => slow.promise;
  pair.fetchConnectionInfo = () => slow.promise;
  const pending = api.autoRoute.prepare();
  await tick();
  network('cellular');
  api.noteNetworkChanged(false);
  await pending;
  events.length = 0;
  slow.resolve(host);
  await tick();
  assert.equal(await api.discoverLan(true), false);
  assert.deepEqual(api.connectionBases(), [relay]);
  assert.deepEqual(api.connectionBasesForWrite(), [relay]);
  assert.deepEqual(events, []);
  network('wifi');
  api.noteNetworkChanged(true);
  await tick();
  assert.equal(api.connectionBases()[0], lan);
});

test('cellular preserves explicit choices and excludes public direct addresses', () => {
  const {api, network, session, calls} = fixture();
  network('cellular');
  assert.equal(api.autoRoute.prepare(), undefined);
  assert.deepEqual(calls, []);
  session.channelMode = 'lan';
  assert.deepEqual(api.connectionBases(), [lan]);
  session.channelMode = 'wan';
  assert.deepEqual(api.connectionBases(), [relay]);
  session.channelMode = 'auto';
  session.lanBaseUrl = 'https://public.invalid';
  assert.deepEqual(api.connectionBases(), [relay]);
});

test('relay edge or wrong computer cannot win, and a late probe respects manual mode', async () => {
  const {api, session, pair, events} = fixture();
  const slow = Promise.withResolvers();
  pair.probePairedLan = () => slow.promise;
  pair.fetchConnectionInfo = async () => ({identity: 'ok', instanceId: 'other'});
  const pending = api.autoRoute.prepare();
  await tick();
  assert.deepEqual(events, []);
  session.channelMode = 'wan';
  api.notifyChannelPreferenceChanged();
  await pending;
  slow.resolve(true);
  await tick();
  assert.deepEqual(api.connectionBases(), [relay]);
  assert.ok(!events.includes('lan'));
});

test('real transport sends one POST while startup races two read-only probes', async t => {
  const {api, calls} = fixture();
  t.mock.timers.enable({apis: ['setTimeout', 'setInterval']});
  const sent = [];
  t.mock.method(global, 'fetch', async (url, options) => {
    sent.push([options.method, url]);
    return Response.json({ok: true});
  });
  const path = '/api/mobile/v1/sessions/send';
  const response = await api.request(path, {method: 'POST', body: '{}'});
  assert.equal(response.ok, true);
  assert.deepEqual(sent, [['POST', lan + path]]);
  assert.deepEqual(calls, [['info', relay], ['lan', lan]]);
});

test('cached LAN probe runs the paired-host verifier with the current generation', async () => {
  const {load, session} = fixture();
  const info = modules.find(m => m.id === 1447);
  const pair = {};
  const observed = [];
  const probeRoundTripDetail = async (url, options) => {
    observed.push([url, options.channel, options.instanceId]);
    return {verified: true, minMs: 10, attempts: 1, ok: 1};
  };
  const factory = require('../' + info.path)(H);
  const resolve = id => id === 1451 ? {probeRoundTripDetail} : load(id);
  factory(globalThis, resolve, null, null, {}, pair, info.deps);
  assert.equal(await pair.probePairedLan(session, lan), true);
  assert.deepEqual(observed, [[lan, 'lan', session.instanceId]]);
});

test('recovery checks are coalesced and run without blocking a healthy relay', async t => {
  const {api, pair, calls} = fixture();
  t.mock.timers.enable({apis: ['Date'], now: 100000});
  let reachable = false;
  pair.probePairedLan = async () => { calls.push('probe'); return reachable; };
  await api.autoRoute.prepare();
  await tick();
  assert.equal(api.connectionChannel(), 'relay');
  reachable = true;
  t.mock.timers.tick(14999);
  api.autoRoute.prepare();
  assert.equal(calls.filter(c => c === 'probe').length, 1);
  t.mock.timers.tick(1);
  assert.equal(api.autoRoute.prepare(), undefined);
  assert.equal(api.autoRoute.prepare(), undefined);
  await tick();
  assert.equal(calls.filter(c => c === 'probe').length, 2);
  assert.deepEqual(calls.at(-1), ['info', lan]);
  assert.equal(api.connectionChannel(), 'lan');
});

test('a stalled discovery cannot extend the existing 600 ms startup budget', async t => {
  const {api, pair} = fixture();
  t.mock.timers.enable({apis: ['setTimeout']});
  const stalled = Promise.withResolvers();
  pair.probePairedLan = pair.fetchConnectionInfo = () => stalled.promise;
  let released = false;
  const pending = api.autoRoute.prepare().then(() => { released = true; });
  t.mock.timers.tick(599);
  await tick();
  assert.equal(released, false);
  t.mock.timers.tick(1);
  await pending;
  assert.equal(released, true);
  api.muxClose();
  stalled.resolve(false);
});

test('a computer that moves to a new LAN address ignores the old address response', async () => {
  const {api, session, pair, events} = fixture();
  const stale = Promise.withResolvers();
  const next = 'http://192.168.1.20:52000';
  pair.probePairedLan = (s, url) => url === lan ? stale.promise : Promise.resolve(true);
  await api.autoRoute.prepare();
  session.lanBaseUrl = next;
  await api.autoRoute.prepare();
  await tick();
  assert.equal(api.connectionBases()[0], next);
  const count = events.length;
  stale.resolve(true);
  await tick();
  assert.equal(events.length, count);
  assert.equal(session.baseUrl, next);
});

test('a failed cached address leaves the scheduled full LAN discovery available', async t => {
  const {api, pair} = fixture();
  t.mock.timers.enable({apis: ['Date'], now: 200000});
  pair.probePairedLan = async () => false;
  let discoveries = 0;
  api.runLanDiscovery = async () => { discoveries++; return false; };
  await api.discoverLan(true);
  await tick();
  await api.discoverLan(true);
  assert.equal(discoveries, 0);
  t.mock.timers.tick(15000);
  await api.discoverLan(true);
  assert.equal(discoveries, 1);
});
