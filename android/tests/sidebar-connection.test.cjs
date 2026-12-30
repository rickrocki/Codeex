const {test} = require('node:test');
const assert = require('node:assert/strict');
const {relayHealthUrl, checkRelay, connectionState} = require('../src/drawer/connectionState');

const lan = {connectionChannel: 'lan', online: true};
const remote = {connectionChannel: 'relay', online: true};
const primary = 'https://relay.invalid';
const other = 'https://another.invalid';
const path = '/api/mobile/v1/health';

test('use the selected pairing, prefer its current relay and respect LAN-only mode', () => {
  const session = {...lan, baseUrl: 'http://192.168.1.2', relayBaseUrl: primary + '/', relayUrls: [other]};
  assert.equal(relayHealthUrl(session), primary + path);
  assert.equal(relayHealthUrl({...session, ...remote, baseUrl: other}), other + path);
  assert.equal(relayHealthUrl({...session, channelMode: 'lan'}), '');
  assert.equal(relayHealthUrl({...lan, baseUrl: session.baseUrl}), '');
  assert.equal(relayHealthUrl({...remote, baseUrl: 'http://127.0.0.1:1000'}), '');
  assert.equal(relayHealthUrl({relayBaseUrl: 'https://user:pass@relay.invalid'}), '');
});

test('LAN keeps the computer online even if the relay is missing or down', () => {
  for (const relay of [true, false, undefined]) {
    assert.deepEqual(connectionState(lan, relay), {mode: '局域网模式', relay, computer: true});
  }
});

test('a failed relay leaves its host unknown, and a live relay does not imply a live host', () => {
  assert.deepEqual(connectionState(remote, true), {mode: '中继模式', relay: true, computer: true});
  const lost = {...remote, online: false};
  assert.deepEqual(connectionState(lost, true), {mode: '未连接', relay: true, computer: false});
  for (const device of [remote, lost]) {
    assert.deepEqual(connectionState(device, false), {mode: '未连接', relay: false, computer: undefined});
  }
  assert.equal(connectionState(lost, undefined).computer, undefined);
  assert.equal(connectionState({...remote, credentialState: 'revoked'}, true).computer, undefined);
  assert.equal(connectionState({connectionChannel: 'lan'}, undefined).mode, '连接中');
});

test('only a matching relay health response is healthy', async t => {
  const url = primary + path;
  const signal = new AbortController().signal;
  let reply;
  t.mock.method(globalThis, 'fetch', async (address, init) => {
    assert.equal(address, url);
    assert.equal(init.signal, signal);
    assert.equal(init.credentials, 'omit');
    if (reply instanceof Error) throw reply;
    return {ok: true, url, json: async () => reply, ...reply};
  });
  reply = {ok: true, service: 'dsh-mobile-relay'};
  assert.deepEqual(await checkRelay(url, signal), {relay:true});
  for (reply of [{ok: true, service: 'dsh-mobile-plugin'}, {ok: false, service: 'dsh-mobile-relay'},
    {ok: true, service: 'dsh-mobile-relay', redirected: true}, new Error('offline')]) {
    assert.deepEqual(await checkRelay(url, signal), {relay:false});
  }
});

test('startup and drawer share a single health request before any sessions arrive', async t => {
  const {useStartupHealth, readHealth} = require('../src/drawer/connectionState');
  const url = primary + path;
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (address, init) => {
    assert.equal(address, url);
    const id = init.headers['X-Dsh-Instance'];
    calls.push(id);
    assert.deepEqual(init.headers, {'Cache-Control':'no-cache', 'X-Dsh-Instance':id});
    return {ok:true, url, json:async () => ({ok:true, service:'dsh-mobile-relay',
      instanceId:id, hostConnected:id === 'pc'})};
  });
  const device = {connectionChannel:'relay', relayHealthUrl:url, relayInstance:'pc'};
  useStartupHealth({useEffect:effect => effect()}, device);
  assert.deepEqual(calls, ['pc']);
  const report = await readHealth(url, 'pc');
  assert.deepEqual(connectionState(device, report.relay, report.computer),
    {mode:'中继模式', relay:true, computer:true});
  assert.deepEqual(await readHealth(url, 'other'), {relay:true, computer:false});
  assert.deepEqual(calls, ['pc', 'other']);
  assert.equal(connectionState(device, true, false).computer, false);
  assert.equal(connectionState({...device, credentialState:'revoked'}, true, true).computer, undefined);
  assert.equal(connectionState(lan, true, false).mode, '局域网模式');
});

test('legacy, unscoped and mismatched health results never report another computer', async t => {
  let body;
  t.mock.method(globalThis, 'fetch', async () => ({ok:true, json:async () =>
    ({ok:true, service:'dsh-mobile-relay', ...body})}));
  for (body of [{}, {hostConnected:true}, {instanceId:'another', hostConnected:true},
    {instanceId:'pc', hostConnected:'false'}]) {
    assert.deepEqual(await checkRelay(primary + path, undefined, 'pc'), {relay:true});
  }
});
