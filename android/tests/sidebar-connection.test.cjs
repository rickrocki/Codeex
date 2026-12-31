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

test('only recent paired communication can show two green lights', () => {
  for (const phase of ['connecting','recovering','network','offline','revoked']) {
    assert.notEqual(connectionState(remote, true, true, {phase}).computer, true);
  }
  const ready = {phase:'ready', channel:'relay'};
  assert.deepEqual(connectionState(remote, false, undefined, ready),
    {mode:'中继模式', relay:true, computer:true});
  assert.equal(connectionState({...remote, credentialState:'revoked'}, true, true, ready).computer, undefined);
  assert.deepEqual(connectionState(lan, false, false, {...ready, channel:'lan'}),
    {mode:'局域网模式', relay:false, computer:true});
  assert.equal(connectionState(remote, true, false, {phase:'offline'}).computer, false);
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
    {mode:'连接中', relay:true, computer:undefined});
  assert.deepEqual(await readHealth(url, 'other'), {relay:true, computer:false});
  assert.deepEqual(calls, ['pc', 'other']);
  assert.equal(connectionState(device, true, false).computer, undefined);
  assert.equal(connectionState({...device, credentialState:'revoked'}, true, true).computer, undefined);
  assert.equal(connectionState(lan, true, false).mode, '连接中');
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
