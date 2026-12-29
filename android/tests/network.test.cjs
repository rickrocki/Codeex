// Fixed inputs from the original 603 network and session state transitions.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(file, 'utf8');


const candidate = path.resolve(__dirname, '..');
const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);
const ids = [
  ...range(9310, 9318), 9321, 9322, ...range(9336, 9340), 10224, 10840,
  ...range(10848, 10854), ...range(12137, 12142), ...range(17470, 17475),
  ...range(17479, 17483), 17524,
];

function referenceFiles(root) {
  const graph = JSON.parse(read(path.join(root, 'src/graph.json')));
  const files = new Map();
  for (const m of graph.modules) {
    for (const id of m.functions) files.set(id, path.join(root, m.path));
  }
  return files;
}
const projects = new Map();

function harness() {
  const root = candidate;
  let now = 100000, random = 0.25, next = 1;
  const pending = new Map();
  const fakeMath = Object.create(Math, { random: { value: () => random } });
  const ctx = vm.createContext({
    Date: { now: () => now }, Math: fakeMath,
    setTimeout(fn, delay) {
      const key = next++;
      pending.set(key, { fn, delay });
      return key;
    },
    clearTimeout(key) { pending.delete(key); },
  });
  const run = (script, filename) => vm.runInContext(script, ctx, { filename });
  const factories = new Map();
  if (root) {
    if (!projects.has(root)) projects.set(root, referenceFiles(root));
    const files = projects.get(root);
    const runtime = path.join(root, 'runtime/hermes.js');
    const H = run('(function(module) {\n' + read(runtime) + '\nreturn module.exports; })', runtime)({});
    for (const file of new Set(ids.map(id => files.get(id)))) {
      const matches = ids.filter(id => files.get(id) === file);
      const entries = matches.map(id => id + ': make' + id);
      const text = read(file);
      const probe = text.replace(/return\s+make\d+\(void 0\);?\s*}\s*;?\s*$/, 'return {' + entries.join(',') + '}; };');
      assert.notEqual(probe, text, 'Missing factory export in ' + file);
      const exports = run('(function(module) {\n' + probe + '\nreturn module.exports; })', file)({})(H);
      for (const id of matches) factories.set(id, exports[id]);
    }
  }
  function make(id, env = []) { return factories.get(id)(env); }
  const poll = [15000, 3000, 8000, 20000, 1500, 3000, 2, 60000, 30000, 5000];
  poll[10] = make(17470, poll);
  const device = [null, null, key => key, 2, [2000, 5000, 10000, 20000, 30000], 500, null, null, 2000, 3];
  const stream = [15000, 35000, 10000, 5000, 10000, 3000, 15000, 5000, 30000, 2000, 60000];
  const reconnect = [() => ({ STREAM_STABLE_MS: stream[4] }), [0], 2, 2, 3000, 400, 150, 15000, 120000, 0.5, 16, 20000];
  const net = [make(9336), 5000];
  const delay = () => {
    assert.ok(pending.size <= 1, 'two timers for one observer');
    return pending.values().next().value?.delay;
  };
  async function tick(ms = delay()) {
    assert.equal(pending.size, 1, 'expected a pending timer');
    const [id, item] = pending.entries().next().value;
    pending.delete(id);
    now += ms;
    item.fn();
    await new Promise(resolve => setImmediate(resolve));
  }
  return { make, poll, device, stream, reconnect, net, delay, tick, pending,
    random: n => { random = n; }, now: () => now };
}

function timings(h) {
  const { make, stream, device, poll, reconnect } = h;
  const calls = [];
  const run = (id, env, args) => calls.push([id, make(id, env)(...args)]);
  for (const rtt of [undefined, null, '1', false, NaN, -1, 0, 0.75, 3, 250, 500, 501, 5000, 31000, Infinity]) {
    for (const id of [12137, 12138, 12139, 12140]) run(id, stream, [rtt]);
    for (const id of [10224, 10840, 10849, 10850]) run(id, device, [rtt]);
    for (const id of [17471, 17473]) run(id, poll, [rtt]);
    for (const connected of [true, false]) {
      run(17470, poll, [rtt, connected]);
      for (const count of [0, 1, 2, 3, 4, 6, 30]) run(17472, poll, [count, connected, rtt]);
    }
    for (const jitter of [0, 0.123, 0.5, 0.999]) {
      h.random(jitter);
      for (const attempt of [NaN, -1, 0, 0.5, 1, 2, 17]) {
        for (const lastAttemptMs of [0, 401.7, 70000]) {
          run(17483, reconnect, [{ rttMs: rtt, lastAttemptMs, attempt, capacityLimited: attempt === 1 }]);
        }
      }
    }
  }
  for (const started of [undefined, -1, 0, 100]) {
    for (const age of [0, 1999, 2000, 9999, 10000, 35000, 35001]) {
      const now = started + age;
      for (const force of [false, true]) {
        run(10851, device, [started, now, undefined, force]);
        run(12141, stream, [force, started, now]);
      }
      run(12142, stream, [started, now]);
      run(17481, reconnect, [started, now]);
      run(17482, reconnect, [{ count: 2.7, openedAt: started, now }]);
    }
  }
  for (const count of [0, 1, 2, 3, NaN]) {
    for (const previous of [true, false, undefined]) run(10848, device, [previous, count]);
    run(10853, device, ['syncing', count]);
    run(17479, reconnect, [count]);
  }
  for (const credentialState of ['unpaired', 'expired', 'revoked', undefined]) {
    for (const online of [false, true, undefined]) {
      for (const degraded of [false, true]) run(10854, device, [{ credentialState, online, degraded }]);
    }
  }
  for (const rows of [[], [{}], [{ drawerSyncState: 'waiting' }], [{ dataReady: true }, { drawerSyncState: 'waiting' }]]) {
    run(10852, device, [rows]);
  }
  return calls;
}

async function observe(h) {
  const { make, poll, net, delay, tick } = h;
  const log = [];
  const policy = {
    NETWORK_SETTLE_MS: 800, NETWORK_FLAP_MS: 5000, networkSnapshotOf: make(9337, net),
    networkAction: make(9338), isSameNetworkFlap: make(9339, net)
  };
  const wifi = { type: 'wifi', isConnected: true, details: { ipAddress: 'test', ssid: 'desk' } };
  const cellular = { type: 'cellular', isConnected: true, isConnectionExpensive: true,
    details: { carrier: 'mobile', cellularGeneration: '4g', ssid: '' } };
  for (const state of [wifi, cellular, null, { type: '', details: false }, { isConnected: 1, details: { ipAddress: 0 } }]) {
    const snapshot = policy.networkSnapshotOf(state);
    log.push(snapshot, make(9340)(snapshot));
  }
  let handler;
  const netInfo = { addEventListener(fn) { handler = fn; return () => { handler = null; }; } };
  const transfer = { noteTransferEnv({ networkType }) { log.push('transfer', networkType); } };
  const deps = [null, null, { default: netInfo }, transfer, policy];
  const env = [id => deps[id], [0, 1, 2, 3, 4], null, null, new Set(), null, null, null, null, 0, '', 0, null];
  env[3] = make(9310, env)();
  env[13] = make(9311, env);
  env[14] = make(9312, env);
  const subscribe = make(9321, env);
  const removeBad = subscribe(() => { throw new Error('test observer'); });
  const remove = subscribe((action, snapshot) => log.push(action, snapshot.type));
  const network = { isNetworkOnline: make(9313, env) };
  const store = { getSessionStore: api => ({ isSuspended: () => api.suspended }) };
  const reason = make(17524, [id => [network, store][id], [0, 1]]);
  const parked = make(17480);
  function record() {
    log.push(...[9313, 9314, 9315, 9316, 9317, 9318, 9322].map(id => make(id, env)()));
    for (const api of [null, { suspended: false }, { suspended: true }]) {
      log.push(reason(api), parked(reason(api)));
    }
  }
  record();
  handler(wifi);
  await tick();
  record();
  handler({ isConnected: false });
  handler(wifi);
  await tick();
  record();
  handler({ isConnected: false });
  await tick();
  record();
  handler(wifi);
  await tick();
  record();
  handler(cellular);
  await tick();
  record();
  removeBad();
  handler(wifi);
  remove();
  log.push(handler, delay());

  let fail = true, offline = false, externalPause = false, active = true;
  const poller = make(17474, poll)({
    isDeviceOffline: () => offline, shouldPause: () => externalPause, isActive: () => active,
    rtt: () => 10, isConnected: () => true,
    poll() { log.push('poll'); if (fail) throw new Error('offline'); },
    onPauseChange: paused => log.push('pause', paused),
    onError: error => log.push('failure', error.message)
  });
  poller.start();
  poller.start();
  for (const ms of [8000, 29999, 1]) {
    await tick(ms);
    log.push(delay());
  }
  fail = false;
  await tick();
  log.push(delay());
  offline = true;
  await tick();
  log.push(delay());
  offline = false;
  externalPause = true;
  await tick();
  log.push(delay());
  externalPause = false;
  poller.start();
  log.push(delay());
  poller.reschedule();
  active = false;
  await tick();
  log.push(delay());
  poller.stop();
  poller.reschedule();
  log.push(delay());

  const gate = make(17475)({ isLive: () => active, onStable: () => log.push('stable') });
  gate.arm(20);
  gate.arm(30);
  await tick();
  active = true;
  gate.arm(10);
  await tick();
  gate.arm(40);
  gate.disarm();
  log.push(delay());
  return structuredClone(log);
}

test('the original device threshold and the fallback pause are independent', async () => {
  const h = harness();
  assert.equal(h.make(10848, h.device)(true, 1), true);
  assert.equal(h.make(10848, h.device)(true, 2), false);
  assert.equal(h.make(17473, h.poll)(10), 30000);
  assert.equal(h.make(17473, h.poll)(300), 36000);
  assert.equal(h.make(17472, h.poll)(2, false, 10), 3000);
  assert.equal(h.make(17472, h.poll)(4, true, 10), 8000);
  assert.equal(h.make(12141, h.stream)(false, 300, 10300), true);
  assert.equal(h.make(12142, h.stream)(300, 35300), false);
  const trace = await observe(h);
  assert.deepEqual(trace.slice(trace.indexOf('poll')), [
    'poll', 'failure', 'offline', 8000,
    'poll', 'failure', 'offline', 8000,
    'poll', 'failure', 'offline', 'pause', true, 30000,
    'poll', 'pause', false, 8000, 'pause', true, 5000, 5000,
    'pause', false, 8000, undefined, undefined, 'stable', undefined
  ]);
  assert.equal(h.pending.size, 0);
});

test('network signatures, debounce and timing edges reproduce the lifted project', async () => {
  const values = timings(harness());
  assert.equal(values.length, 1899);
  const sha = require('node:crypto').createHash('sha256').update(JSON.stringify(values)).digest('hex');
  assert.equal(sha, '95adfebec49c411b24aee8bfe03a38b94dae4c548c0e0eaf7670233e57750c95');
});
