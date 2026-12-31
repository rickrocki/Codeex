const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const {WebSocket} = require('ws');
const {createMuxService} = require('../lib/mobile/mux.js');
const {permissionsForTier} = require('../lib/mobile/permissions.js');
const H = require('../android/runtime/hermes');
const {modules} = require('../android/src/graph.json');
const {createLink} = require('../android/src/network/pairedLink');
const {connectionState} = require('../android/src/drawer/connectionState');
global.HermesInternal = {concat:String.prototype.concat};

test('Android green state, desktop mux acknowledgement and streamed reply over the same WebSocket', {timeout:7000}, async t=>{
  const listen = server => new Promise(resolve=>server.listen(0,'127.0.0.1',()=>resolve(server.address().port)));
  let sends=0, upgrades=0;
  const upstream = http.createServer((req,res)=>{
    if (req.url === '/api/mobile/v1/session/send' && req.method === 'POST') {
      sends++;
      res.writeHead(200, {'content-type':'application/json'});
      res.end(JSON.stringify({accepted:true}));
    } else if (req.url === '/api/mobile/v1/session/stream') {
      res.writeHead(200, {'content-type':'text/event-stream'});
      res.end('data: received\n\n');
    } else res.writeHead(404).end();
  });
  const port=await listen(upstream);
  const service=createMuxService({upstream:{host:'127.0.0.1',port}, authorize(req){
    upgrades++;
    req.__dshRecord={deviceId:'test',permissions:permissionsForTier('full')};
    return true;
  }});
  const server=http.createServer();
  server.on('upgrade',(req,socket,head)=>service.handleUpgrade(req,socket,head));
  const url='http://127.0.0.1:'+await listen(server);
  t.after(()=>{server.close();upstream.close();});
  const subscribe=()=>()=>{};
  const cache=new Map([
    [1194,{holdStreamPermit:subscribe}],
    [1755,{currentNetPolicy:()=>({foreground:true}), subscribeNetPolicy:subscribe, ensureNetPolicy:async()=>{}}],
    [2,{AppState:{currentState:'active',addEventListener:()=>({remove(){}})}}],
    [1219,{isNetworkOnline:()=>true,subscribeNetworkChange:subscribe}],
    [2156,{getSessionStore:()=>({isSuspended:()=>false,subscribeSuspend:subscribe})}],
  ]);
  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const m=modules.find(m=>m.id===id);
    const mod={exports:{}};
    cache.set(id,mod.exports);
    require('../android/'+m.path)(H)(globalThis,load,null,null,mod,mod.exports,m.deps);
    cache.set(id,mod.exports);
    return mod.exports;
  }
  const mux=new (load(1754).MuxManager)({
    urlsProvider:()=>[load(1756).muxUrlFromBase(url)],headersProvider:()=>({}),
    connectTimeoutMs:2000,cooldownMs:1000,wsFactory:url=>new WebSocket(url),
  });
  const api={muxManager:mux,session:{instanceId:'desk',connectionChannel:'lan'},
    routeCandidates:()=>[{channel:'lan',url}],autoRoute:{prepare(){}},muxRetain:()=>mux.retain(),
    muxWarm:()=>mux.ensureConnected(),watchRoutes:subscribe};
  const link=createLink(api,load);
  const ready=Promise.withResolvers();
  const stop=link.subscribe(()=>{if(link.snapshot().phase==='ready') ready.resolve();});
  t.after(()=>{stop();mux.close();});
  await ready.promise;
  assert.deepEqual(connectionState({},true,true,link.snapshot()),{relay:true,computer:true,mode:'局域网模式'});
  const result=await mux.request('POST','/api/mobile/v1/session/send',{},'{}',2000);
  assert.equal(JSON.parse(result.body).accepted,true);
  let text='';
  await new Promise((resolve,reject)=>mux.connection.openStream('GET','/api/mobile/v1/session/stream',{},
    {onHead(){},onChunk(chunk){text+=chunk;},onEnd:resolve,onError:reject},2000));
  assert.match(text,/received/);
  assert.equal(upgrades,1);
  assert.equal(sends,1);
});
