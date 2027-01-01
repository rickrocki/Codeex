'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createRequire } = require('node:module');
const { join } = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '../android');
const entry = join(root, 'index.js');
const load = createRequire(entry);
const { modules } = load('./src/graph.json');
const pilot = load('./src/pilot.js');
// Exercise a different version from the checkout to catch stale literals.
const build = Object.freeze({ version: 'v9.8', code: 708 });
const runtime = load('./runtime/hermes.js');

// Use the app's factories, their dependency slots and the real Pilot exports.
// Only native facilities and React's render-time hooks need substitutes here.
function metro(stubs = {}) {
  const H = {
    ...runtime, pilot, build,
    globalValue: key => key === 'HermesInternal' ? { concat: String.prototype.concat } : runtime.globalValue(key),
  };
  const cache = new Map();
  return function resolve(id) {
    const info = modules.find(m => m.id === id);
    if (Object.hasOwn(stubs, info.label)) return stubs[info.label];
    if (!cache.has(id)) {
      const record = { exports: {} };
      cache.set(id, record);
      load('./' + info.path)(H)(globalThis, resolve, null, null, record, record.exports, info.deps);
    }
    return cache.get(id).exports;
  };
}

test('Pilot entry supplies the callbacks and the build identity before module registration', () => {
  const started = [];
  const H = { ...runtime };
  vm.runInNewContext(readFileSync(entry, 'utf8'), {
    require(name) {
      if (name === './runtime/hermes.js') return H;
      if (name === './src/build-info.json') return build;
      if (name === './src/texts.js') return [];
      if (name === './src/bootstrap.js') return () => () => {};
      if (name === './src/register.js') return runtime => {
        assert.equal(runtime.pilot, pilot);
        assert.equal(runtime.build, build);
        started.push('registered');
      };
      return load(name);
    },
    __r(id) { started.push(id); },
  }, { filename: entry });
  assert.deepEqual(started, ['registered', 66, 0]);
  const version = metro()(608);
  assert.equal(version.PACKAGE_ID, 'app.codeex.mobile');
  assert.equal(version.APP_VERSION, build.version);
  assert.equal(version.APP_BUILD_NUMBER, String(build.code));
});

test('all Pilot UI references resolve to the JS exports that Metro loads', () => {
  const referenced = new Set();
  for (const { path } of modules) {
    const source = readFileSync(join(root, path), 'utf8');
    for (const [, name] of source.matchAll(/\bH\.pilot\.(codeex\w+)/g)) {
      assert.equal(typeof pilot[name], 'function', path + ' requires ' + name);
      referenced.add(name);
    }
  }
  assert.deepEqual(referenced, new Set(Object.keys(pilot)));
  for (const name of ['codeexChatLifecycle', 'codeexControlRequest',
    'codeexAnswerFrame', 'codeexDrawerPage', 'codeexUseSendGuard']) {
    assert.ok(referenced.has(name), name);
  }
});

test('the real drawer shell tags just the sliding chat and preserves its siblings', () => {
  const jsx = (type, props) => ({ type, props });
  const requireModule = metro({
    React: { useContext: () => null },
    ReactNative: { View: 'View' },
    Reanimated: {
      View: 'Animated.View', useAnimatedStyle: make => make(), Extrapolation: { CLAMP: 1 },
      interpolate: (value, _input, [left, right]) => left + (right - left) * value,
    },
    DrawerDimLayerMemo: 'DrawerDimLayer', jsxRuntime: { jsx, jsxs: jsx },
    compilerRuntime: { c: size => Array(size).fill(Symbol('empty')) },
    useTheme: { useTheme: () => ({ colors: { background: '#FFF' } }) },
    useShellCompact: { useShellCompact: () => true },
    DrawerSwipeGestureContext: { DrawerSwipeGestureContext: { Provider: 'Provider' } },
    safeAreaContext: { useSafeAreaInsets: () => ({ right: 7 }) },
    useDrawerSwipeEnabled: { useDrawerSwipeEnabled: () => true },
    shellRadius: { shellRadius: () => 12 }, styles: { styles: {} },
    useFontScale: { ZoneFontScale: 'Scale' }, PanelOverlay: { PanelOverlay: 'Overlay' },
    GestureHandler: { GestureDetector: 'GestureDetector' },
  });
  const { HomeDrawerShell } = requireModule(2970);
  const shell = HomeDrawerShell({
    drawer: { progress: { value: 0.5 }, rightProgress: { value: 0 }, surfaceGesture: 'swipe' },
    showMenu: true, panelWidth: 300, leftPanel: () => 'left', rightPanel: () => 'right',
    children: 'chat', after: 'notifications',
  });
  const [left, page, after] = shell.props.children.props.children;
  assert.deepEqual([left, after], ['left', 'notifications']);
  assert.equal(page.type, 'Animated.View');
  assert.equal(page.props.style.find(s => s?.transform).transform[0].translateX, 150);
  assert.equal(page.props.style.find(s => s?.backgroundColor).backgroundColor, '#EDF4FD');
  assert.equal(page.props.testID, 'codeex.drawer.page');
  assert.equal(page.props.children.props.testID, 'codeex.drawer.content');
  assert.equal(page.props.children.props.collapsable, false);
  const tags = [];
  JSON.stringify(shell, (name, value) => {
    if (name === 'testID' && value.startsWith('codeex.drawer.')) tags.push(value);
    return value;
  });
  assert.deepEqual(tags.sort(), ['codeex.drawer.content', 'codeex.drawer.page']);
});

test('a timed-out stop cannot retarget a new Codex turn, DSH keeps its write retry', async t => {
  const key = Symbol.for('app.codeex.currentChat');
  const stopKey = Symbol.for('app.codeex.stopTurn');
  t.after(() => { delete globalThis[key]; delete globalThis[stopKey]; });
  const attempts = [], control = { version: 1, turnId: 'first' };
  const api = {
    ...metro()(1740).sessionDomain,
    base: path => path, headers: () => ({}), unwrap: response => response,
    async request(_url, request) {
      attempts.push(JSON.parse(request.body));
      if (attempts.length === 1) {
        control.turnId = 'second';
        throw Object.assign(new Error('timeout'), { code: 'timeout' });
      }
      return { accepted: true };
    },
  };
  globalThis[key] = [api, 'codex-123', 13, true, null, control];
  pilot.codeexPinStop('codex-123', () => {})();
  await assert.rejects(api.stop('codex-123'), /timeout/);
  assert.deepEqual(attempts, [{ sessionId: 'codex-123', control: 1, expectedTurnId: 'first' }]);
  attempts.length = 0;
  await api.stop('dsh-123');
  assert.deepEqual(attempts, [{ sessionId: 'dsh-123' }, { sessionId: 'dsh-123' }]);
});

test('send, sendContent and stop bind to one Codex turn and leave DSH payloads intact', async t => {
  const requireModule = metro();
  const calls = [];
  const api = {
    ...requireModule(1791).messagingDomain, ...requireModule(1740).sessionDomain,
    base: path => path, headers: () => ({}), unwrap: response => response,
    async request(url, request) {
      assert.equal(this, api);
      assert.equal(request.method, 'POST');
      calls.push([url, JSON.parse(request.body)]);
      return { accepted: true };
    },
  };
  const key = Symbol.for('app.codeex.currentChat');
  const stopKey = Symbol.for('app.codeex.stopTurn');
  t.after(() => { delete globalThis[key]; delete globalThis[stopKey]; });
  const sessionId = 'codex-123', control = { version: 1, turnId: 'turn-a' };
  globalThis[key] = [api, sessionId, 13, true, null, control];
  const content = [{ type: 'text', text: '继续' }];
  const modelSelection = { model: 'test-model' };
  await api.send(sessionId, '继续');
  await api.sendContent(sessionId, content, 'message-a', 'queue', modelSelection);
  await api.stop(sessionId);
  const guarded = { sessionId, control: 1, expectedTurnId: 'turn-a' };
  const send = '/api/mobile/v1/session/send', stop = '/api/mobile/v1/session/stop';
  assert.deepEqual(calls, [
    [send, { ...guarded, content, mode: 'steer' }],
    [send, { ...guarded, content, mode: 'steer', clientMessageId: 'message-a', modelSelection }],
    [stop, guarded],
  ]);
  pilot.codeexPinStop(sessionId, () => {})();
  control.turnId = 'turn-b';
  await assert.rejects(api.stop(sessionId), /任务已切换/);
  assert.equal(calls.length, 3);
  await api.sendContent('dsh-123', content, 'other', 'queue');
  await api.stop('dsh-123');
  assert.deepEqual(calls.slice(3), [
    [send, { sessionId: 'dsh-123', content, clientMessageId: 'other', mode: 'queue' }],
    [stop, { sessionId: 'dsh-123' }],
  ]);
});

test('an existing receipt completes immediately and cancels further checks', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 10000 });
  const { confirmInterruptedSend } = load('./src/chat/send/confirmInterruptedSend');
  const entry = { sessionId: 'codex-123', clientMessageId: 'mobile-1' };
  const checks = [];
  const api = { async sessionDelivery(...args) { checks.push(args); return { delivered: true }; } };
  assert.equal(await confirmInterruptedSend(api, entry, assert.fail), 'delivered');
  t.mock.timers.tick(3000);
  assert.deepEqual(checks, [[entry.sessionId, entry.clientMessageId]]);
});

test('a delayed receipt confirms the original Codex message using only GET requests', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 10000 });
  const { confirmInterruptedSend } = load('./src/chat/send/confirmInterruptedSend');
  const { messagingDomain } = metro()(1791);
  const entry = { sessionId: 'codex-123', clientMessageId: 'mobile-1' };
  const requests = [];
  const api = {
    ...messagingDomain, base: path => path, headers: () => ({}), unwrap: response => response,
    async request(url, options) {
      requests.push([url, options.method || 'GET']);
      return { delivered: Date.now() >= 11000 };
    },
  };
  const settled = [];
  const result = confirmInterruptedSend(api, entry, (...args) => settled.push(args));
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(settled, []);
  t.mock.timers.tick(1500);
  assert.equal(await result, 'delivered');
  assert.deepEqual(settled, []);
  const path = '/api/mobile/v1/session/delivery?sessionId=codex-123&clientMessageId=mobile-1';
  assert.deepEqual(requests, [[path, 'GET'], [path, 'GET']]);
});

test('failed receipt checks keep the original outbox retry deadline', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 10000 });
  const { confirmInterruptedSend } = load('./src/chat/send/confirmInterruptedSend');
  const resolve = metro({
    AsyncStorageError: { getItem: async () => null, setItem: async () => {} },
    NativeOutboxUnavailable: { syncNativeOutbox() {}, settleNativeOutboxLease() {} },
  });
  const outbox = resolve(507);
  const entry = { sessionId: 'codex-123', clientMessageId: 'mobile-1', deviceId: 'pc', text: 'hello', attachments: [] };
  await outbox.beginInflightOutboxEntry(entry);
  const api = { async sessionDelivery() { throw new Error('offline'); } };
  const result = confirmInterruptedSend(api, entry, outbox.settleInflightOutboxEntry);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(outbox.listOutbox()[0].inflightSince, 10000);
  t.mock.timers.tick(1500);
  assert.equal(await result, undefined);
  const [waiting] = outbox.listOutbox();
  assert.equal(waiting.clientMessageId, entry.clientMessageId);
  assert.equal(waiting.inflightSince, undefined);
  assert.equal(waiting.state, 'waiting');
  assert.equal(waiting.nextAt, 10000 + resolve(508).outboxBackoffMs(0));
});

test('a hanging receipt query cannot stall the outbox or settle a later attempt', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 10000 });
  const { confirmInterruptedSend } = load('./src/chat/send/confirmInterruptedSend');
  const entry = { sessionId: 'codex-123', clientMessageId: 'mobile-2' };
  const late = Promise.withResolvers();
  const settled = [];
  const result = confirmInterruptedSend({ sessionDelivery: () => late.promise }, entry, (...args) => settled.push(args));
  t.mock.timers.tick(2500);
  assert.equal(await result, undefined);
  late.resolve({ delivered: true });
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(settled, [['mobile-2', 'unknown', 10000]]);
});

test('chat lifecycle retains verified Codex and Harness streams and closes an untracked stream', t => {
  const key = Symbol.for('app.codeex.currentChat');
  const check = Symbol.for('app.codeex.resumeCheck');
  t.after(() => { delete globalThis[key]; delete globalThis[check]; });
  const api = {}, log = [];
  let leave, resume;
  const requireModule = metro({
    armRecoveryRetry: {
      onAppLeave(fn) { leave = fn; return () => { leave = null; }; },
      onAppResume(fn) { resume = fn; return () => { resume = null; }; },
    },
  });
  const { subscribeChatStreamLifecycle } = requireModule(2567);
  const ref = current => ({ current });
  for (const sessionId of ['codex-one', 'dsh-two', 'untracked']) {
    globalThis[key] = [api, sessionId, 9, true, null, null, sessionId === 'untracked' ? null : {}];
    const stream = ref(true);
    const dispose = subscribeChatStreamLifecycle({
      sessionId, streamConnectedRef: stream, foregroundRecoveryAtRef: ref(20),
      resyncGate: { inFlight: ref(false), owner: ref(null), pending: ref(null) },
      stopPolling: () => log.push('poll'), closeStream: () => log.push('stream'),
    });
    leave();
    if (sessionId !== 'untracked') {
      globalThis[check](true, api, sessionId);
      resume({ manual: false });
      assert.deepEqual(log, []);
      assert.equal(stream.current, true);
    } else {
      assert.deepEqual(log, ['poll', 'stream']);
      assert.equal(stream.current, false);
    }
    dispose();
    assert.equal(leave, null);
    assert.equal(resume, null);
    assert.equal(globalThis[check], null);
  }
});
