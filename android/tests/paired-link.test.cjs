const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../runtime/hermes');
const {modules} = require('../src/graph.json');
const {createLink} = require('../src/network/pairedLink');
const {connectionState} = require('../src/drawer/connectionState');
global.HermesInternal = {concat:String.prototype.concat};
const flush = () => new Promise(resolve => setImmediate(resolve));
const lan = {channel:'lan', url:'http://192.168.1.2:5000'};
const relay = {channel:'relay', url:'https://example.invalid'};
const unsubscribe = () => () => {};

function fixture(t) {
  const sockets = [];
  const state = {online:true, suspended:false, routes:[relay,lan], reconnects:0, resumes:0};
  const listen = key => fn => { state[key] = fn; return () => delete state[key]; };
  const cache = new Map([
    [1194,{holdStreamPermit:unsubscribe}],
    [1755,{currentNetPolicy:()=>({foreground:true}), subscribeNetPolicy:unsubscribe, ensureNetPolicy:async()=>{}}],
    [2,{AppState:{currentState:'active',addEventListener:(_,cb)=>{state.app=cb;return {remove(){}};}}}],
    [1219,{isNetworkOnline:()=>state.online, subscribeNetworkChange:listen('network')}],
    [1457,{sessionDeviceId:s=>s.instanceId}],
    [1535,{requestStreamReconnect:()=>state.reconnects++}],
    [2156,{getSessionStore:()=>({subscribeSuspend:listen('suspend'), isSuspended:()=>state.suspended,
      resume(){state.suspended=false;state.resumes++;state.suspend();}})}],
  ]);
  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const m = modules.find(m=>m.id===id);
    const mod = {exports:{}};
    cache.set(id,mod.exports);
    require('../'+m.path)(H)(globalThis,load,null,null,mod,mod.exports,m.deps);
    cache.set(id,mod.exports);
    return mod.exports;
  }
  const {muxUrlFromBase} = load(1756);
  const mux = new (load(1754).MuxManager)({
    urlsProvider:()=>state.routes.map(r=>muxUrlFromBase(r.url)), headersProvider:()=>({}),
    wsFactory(url) {
      const ws = new EventTarget();
      ws.url = url;
      ws.close = () => {ws.closed=true;};
      ws.send = data => { ws.frame=JSON.parse(data); };
      ws.pong = (at=ws.frame?.at) => ws.dispatchEvent(new MessageEvent('message',{data:JSON.stringify({t:'pong',at})}));
      sockets.push(ws);
      queueMicrotask(()=>ws.dispatchEvent(new Event('open')));
      return ws;
    },
    connectTimeoutMs:2000, cooldownMs:1000,
  });
  const api = {muxManager:mux,session:{instanceId:'desk',connectionChannel:'relay'},
    routeCandidates:()=>state.routes,autoRoute:{prepare(){}},muxRetain:()=>mux.retain(),
    muxWarm:()=>mux.ensureConnected(),watchRoutes:listen('route'),status:async()=>({instanceId:'desk'})};
  const link = createLink(api,load);
  const stop = link.subscribe(()=>{});
  t.after(()=>{stop();mux.close();});
  const ui = () => connectionState({online:true},true,true,link.snapshot());
  return {link, state, sockets, mux, api, ui};
}

test('real mux requires a matching pong and a receiving chat, and resumes suspended stores',async t=>{
  const {link, state, sockets, mux, ui} = fixture(t);
  await flush();
  assert.equal(mux.isOpen,true);
  assert.equal(sockets[0].frame.t,'ping');
  assert.equal(ui().computer,undefined);
  sockets[0].pong(-1);
  assert.equal(ui().computer,undefined);
  sockets[0].pong();
  assert.equal(ui().computer,true);
  link.chat('chat','offline',true);
  assert.equal(ui().mode,'正在重连');
  state.suspended=true;
  state.suspend();
  sockets[0].pong();
  assert.equal(state.resumes,1);
  assert.equal(state.reconnects,1);
  assert.equal(ui().computer,undefined);
  link.chat('chat','connected',false);
  assert.equal(ui().computer,true);
  state.online=false;
  state.network('lost');
  assert.equal(ui().mode,'手机无网络');
  state.online=true;
  state.network('restored');
  assert.equal(ui().computer,undefined);
  sockets[0].pong();
  assert.equal(ui().computer,true);
  state.app('background');
  assert.equal(ui().computer,undefined);
  state.app('active');
  assert.equal(ui().computer,undefined);
  sockets[0].pong();
  assert.equal(ui().computer,true);
  link.sent(false);
  assert.notEqual(ui().computer,true);
});

test('LAN takeover waits for a verified replacement and preserves pending writes',async t=>{
  const {sockets,state,mux,ui}=fixture(t);
  await flush();
  sockets[0].pong();
  state.routes=[lan,relay];
  mux.requests=1;
  mux.switchRoute();
  assert.equal(sockets.length,1);
  mux.requests=0;
  mux.switchRoute();
  await flush();
  assert.equal(sockets[0].closed,undefined);
  assert.equal(ui().mode,'中继模式');
  sockets[1].pong();
  assert.equal(sockets[0].closed,true);
  assert.equal(ui().mode,'局域网模式');
  assert.equal(mux.base,lan.url);
  sockets[0].pong();
  assert.equal(ui().mode,'局域网模式');
});

test('a read-only phone and a late acknowledgement after network change cannot light both indicators',async t=>{
  const {sockets,link,state,api,ui}=fixture(t);
  await flush();
  api.session.permissions=['view'];
  sockets[0].pong();
  assert.equal(ui().mode,'仅可查看');
  api.session.permissions=['view','input'];
  const round=link.generation();
  state.network('changed');
  link.sent(true,round);
  assert.equal(ui().computer,undefined);
  sockets[0].pong();
  assert.equal(ui().computer,true);
  api.session.credentialRevokedAt=Date.now();
  state.network('changed');
  assert.equal(ui().mode,'需要配对');
});

test('a stale or mismatched status cannot stand in for a lost heartbeat',async t=>{
  t.mock.timers.enable({apis:['Date','setTimeout','setInterval'],now:Date.now()});
  const {sockets,api,ui}=fixture(t);
  await flush();
  sockets[0].pong();
  assert.equal(ui().computer,true);
  api.status=async()=>({instanceId:'desk',stale:true});
  t.mock.timers.tick(15500);
  await flush();
  assert.equal(ui().computer,undefined);
  api.status=async()=>({instanceId:'other'});
  t.mock.timers.tick(4000);
  await flush();
  assert.equal(ui().computer,undefined);
  api.status=async()=>({instanceId:'desk',ok:true});
  t.mock.timers.tick(4000);
  await flush();
  assert.equal(ui().computer,true);
});
