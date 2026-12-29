const {test} = require('node:test');
const assert = require('node:assert/strict');
const {modules} = require('../src/graph.json');
const {libraries, modules: native} = require('../android/native-api.json');
const routes = require('../src/network/routes/pilotRoutes');
const H = require('../runtime/hermes');
global.HermesInternal = {concat:String.prototype.concat};

const lan = 'http://192.168.1.42:51888';
const relay = 'https://relay.invalid';
function load(id, lookup) {
  const info = modules.find(m => m.id === id);
  const exports = {};
  require('../' + info.path)(H)(globalThis,lookup,null,null,{exports},exports,info.deps);
  return exports;
}

test('LAN, relay and mixed QR invitations retain the pairing ticket and discard obsolete transports', () => {
  const pair = load(1250, () => ({translate: key => key}));
  for (const addresses of [{lanUrls:[lan]}, {relayUrl:relay}, {lanUrls:[lan],relayUrl:relay}]) {
    const invite = {type:'dsh-pair',version:1,instanceId:'0123456789abcdefabcd',name:'Phone',code:'123456',
      proto:2, ticket:'A'.repeat(43), ...addresses, tcpUrl:'tcp://host.invalid:443',
      ipv6Candidates:['http://[2001:db8::1]'], customRoutes:[{url:'https://other.invalid'}]};
    const data = pair.parsePairingInvite('dshpair://v1?data='+encodeURIComponent(JSON.stringify(invite)), key=>key);
    assert.equal(data.ticket,invite.ticket);
    assert.equal(data.proto,2);
    assert.equal(data.code,invite.code);
    assert.equal(data.instanceId,invite.instanceId);
    assert.deepEqual(data.lanUrls,addresses.lanUrls || []);
    assert.equal(data.relayUrl,addresses.relayUrl || '');
    assert(!data.tcpUrl && !data.customRoutes && !data.tailcat && !data.p2p);
  }
});

test('only LAN and remote relay survive restored sessions, manual choices and network changes', () => {
  const previous='http://127.0.0.1:45555';
  for (const mode of ['p2p','tunnel','tcp','ipv6','direct','custom','cloudflare']) {
    const s = {channelMode:mode,baseUrl:previous,connectionChannel:mode,instanceId:'paired',
      p2pBaseUrl:previous, lanBaseUrl:lan,relayBaseUrl:relay,relayUrls:[relay,relay+'/'],
      customRoutes:[{url:'https://other.invalid'}], token:'unchanged'};
    routes.normalize(s);
    assert.equal(s.channelMode,'auto');
    assert.equal(s.token,'unchanged');
    assert.equal(s.baseUrl,lan);
    assert(!s.p2pBaseUrl && !s.customRoutes);
    assert.deepEqual(routes.candidates(s),[{channel:'lan',url:lan},{channel:'relay',url:relay}]);
    assert.deepEqual(routes.candidates({...s,channelMode:'wan'}),[{channel:'relay',url:relay}]);
    assert.deepEqual(routes.candidates({...s,channelMode:'lan'}),[{channel:'lan',url:lan}]);
    assert.deepEqual(routes.candidates(s,undefined,{isSuspended: c=>c==='lan'}),[{channel:'relay',url:relay}]);
  }
  assert.deepEqual(routes.candidates({lanBaseUrl:'https://public.invalid'}),[]);
  assert.deepEqual(routes.pairTargets({lanUrls:[lan],relayBaseUrl:relay,tcpUrl:'tcp://other.invalid',mode:'relay'}),
     [{mode:'relay',base:relay},{mode:'lan',base:lan}]);
});

test('a relay health response alone cannot mark a paired computer online', async () => {
  let identity = 'different';
  const host = {session:{relayBaseUrl:relay,instanceId:'current'}};
  const {testDeviceRoutes} = load(1541,id => id === 1451 ?
    {probeRoundTripDetail: async () => ({ok:1,verified:true,minMs:2})} :
    {fetchConnectionInfo: async () => ({instanceId:identity,identity:'ok'})});
  assert.equal((await testDeviceRoutes(host)).deviceReachable,false);
  identity = 'current';
  assert.equal((await testDeviceRoutes(host)).deviceReachable,true);
});

test('native and JavaScript inventories exclude retired features and preserve viewers and reminders', () => {
  for (const key of ['DSHVoiceOnDevice','DSHExtension','DSHP2P','DSHTailcat','DSHMQTT']) assert(!native[key]);
  assert(!Object.keys(libraries).some(name => /onnx|gojni/.test(name)));
  for(const key of ['DSHBrowser','DSHKeepAlive','DSHSpeak','DSHLanDiscovery','DSHFilePicker']) assert(native[key]);
  for(const label of ['erudaSource','echartsSource','threeSource','GENUI_SCHEMA_SOURCE','OFFICE_ASSETS','GitScreen'])
    assert(modules.some(m => m.label === label),label);
  assert(!modules.some(m => /\/(?:extensions|local-agent)\//.test(m.path)));
});
