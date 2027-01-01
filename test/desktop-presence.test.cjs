'use strict';
const {test,after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {once,EventEmitter} = require('node:events');
const http = require('node:http');
const WebSocket = require('ws');
const root = fs.realpathSync.native(require('node:os').tmpdir());
const base = fs.mkdtempSync(path.join(root,'pilot-presence-test-'));
process.env.CODEEX_HOME = process.env.CODEX_HOME = base;
process.env.DSH_HOME = path.join(base,'data');
fs.mkdirSync(process.env.DSH_HOME);
process.env.DEVICE_CREDENTIALS_FILE = path.join(process.env.DSH_HOME,'relay-device-credentials.json');
after(async()=>{
  assert.equal(path.dirname(base),root);
  assert.match(path.basename(base),/^pilot-presence-test-[\w-]+$/);
  await fs.promises.rm(base,{recursive:true,maxRetries:5,retryDelay:100});
});
const saved={name:'示例电脑',relayUrls:[],pairingPolicy:'code',registerSecret:'not-for-panel'};
const records=[
  {deviceId:'alpha',name:'A',lastSeenAt:Date.now()-1000},
  {deviceId:'beta',name:'B',lastSeenAt:0}
];
const status={tunnel:{state:'connected'},lan:{state:'listening'},interactions:{alpha:Date.now()-12000}};
async function snapshot(read,health=status) {
  const {panel}=await import('../desktop/panel.mjs');
  return panel(async key=>key==='status'?health:{devices:records},saved,read);
}

test('paired devices and channel status never imply a live phone connection',async()=>{
  const empty=await snapshot(()=>[]);
  assert.equal(empty.connected,0);
  assert.deepEqual(empty.devices.map(d=>d.connected),[false,false]);
  assert.equal(empty.devices[0].lastSeenAt,records[0].lastSeenAt);
  assert.equal(empty.devices[0].lastInteractionAt,status.interactions.alpha);
  assert.equal(empty.devices[1].lastInteractionAt,0);
  assert.equal(empty.relay,'connected');
  assert.equal(empty.lan,'listening');
  assert.equal(JSON.stringify(empty).includes(saved.registerSecret),false);
  const stale=await snapshot(()=>{throw Error('fixture')},{...status,sidecar:{state:'unhealthy'}});
  assert.equal(stale.relay,'unknown');
  assert.equal(stale.lan,'unknown');
  assert.equal(stale.connected,null);
  assert.equal(stale.devices[0].connected,null);
  assert.equal((await snapshot()).connected,null);
  const active=await snapshot(()=>['beta','beta','not-paired']);
  assert.equal(active.connected,1);
  assert.deepEqual(active.devices.map(d=>d.connected),[false,true]);
});

test('local phone mux opens, deduplicates and drops live device presence',async t=>{
  const {createMuxService}=require('../lib/mobile/mux.js');
  const {ALL_PERMISSIONS}=require('../lib/mobile/permissions.js');
  const service=createMuxService({authorize(req){
    req.__dshRecord={deviceId:'alpha',instanceId:'test',permissions:[...ALL_PERMISSIONS]};
    return true;
  }});
  const server=http.createServer();
  server.on('upgrade',service.handleUpgrade);
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const open=()=>new WebSocket('ws://127.0.0.1:'+server.address().port+'/api/mobile/v1/mux');
  const a=open(),b=open();
  t.after(async()=>{
    a.terminate(); b.terminate();
    await new Promise(resolve=>server.close(resolve));
  });
  await Promise.all([once(a,'open'),once(b,'open')]);
  const active=await snapshot(service.connectedDeviceIds);
  assert.equal(active.connected,1);
  assert.equal(active.devices[0].connected,true);
  const closed=once(a,'close');
  a.close();
  await closed;
  assert.equal((await snapshot(service.connectedDeviceIds)).connected,1);
  service.dropDevice('alpha','test');
  assert.equal((await snapshot(service.connectedDeviceIds)).connected,0);
});

test('isolated Codeex service exposes the mux count only in the private panel',async t=>{
  const host=await import('../desktop/host.mjs');
  host.initialize({name:'Test PC',lan:false,discovery:false});
  const client=new EventEmitter();
  client.call=async method=>{
    if (['thread/list','project/list','thread/turns/list'].includes(method)) return {data:[]};
    if (method==='config/read') return {config:{model:'fixture'}};
    throw Error('Unexpected fixture operation');
  };
  client.dispose=()=>{};
  const desktop={status:async()=>({owners:new Map()})};
  const app=await host.start({allowTest:true,engine:{client,desktop,home:base,newCwd:base}});
  t.after(()=>app.close());
  const panel=await host.query(app.endpoint,'/codeex/panel');
  const islandRoute='/codeex/island?engine=codex';
  const islandUrl='http://127.0.0.1:'+app.endpoint.port+islandRoute;
  const auth={'x-codeex-control':app.endpoint.key};
  assert.deepEqual(await host.query(app.endpoint,islandRoute),{ok:true,tasks:[],ended:[]});
  assert.deepEqual(await host.query(app.endpoint,'/codeex/island?engine=other'),{ok:false});
  assert.equal((await fetch(islandUrl)).status,404);
  assert.equal((await fetch(islandUrl,{headers:{...auth,origin:'https://example.invalid'}})).status,404);
  assert.equal((await fetch(islandUrl,{method:'POST',headers:auth})).status,404);
  assert.equal(panel.name,'Test PC');
  assert.equal(panel.connected,0);
  assert.deepEqual(panel.devices,[]);
  assert.equal(host.data,path.join(base,'data'));
  const {instanceId}=JSON.parse(fs.readFileSync(path.join(host.data,'relay.json'),'utf8'));
  const store=require('../lib/shared/credentials-entry.js').credentialsEntry();
  const {TIERS}=require('../lib/mobile/permissions.js');
  const mock=store.issue(instanceId,{deviceId:'test-phone',name:'Mock phone'},'',60000,{permissions:TIERS.readonly});
  const read=()=>host.query(app.endpoint,'/codeex/panel');
  assert.equal((await read()).devices[0].connected,false);
  const phone=new WebSocket('ws://127.0.0.1:'+app.endpoint.port+'/api/mobile/v1/mux',{
    headers:{'x-dsh-device-credential':mock.credential}
  });
  try {
    await once(phone,'open');
    const live=await read();
    assert.equal(live.connected,1);
    assert.equal(live.devices[0].connected,true);
    assert.equal(JSON.stringify(live).includes(mock.credential),false);
    const close=once(phone,'close');
    phone.close();
    await close;
    let current=await read();
    for (let n=0;n<10 && current.connected;++n) {
      await new Promise(resolve=>setTimeout(resolve,25));
      current=await read();
    }
    assert.equal(current.connected,0);
    assert.equal(current.devices.length,1);
  } finally { phone.terminate(); }
  const response=await fetch('http://127.0.0.1:'+app.endpoint.port+'/codeex/panel');
  assert.equal(response.status,404);
});

// #63 verifies the phone's active route and carries the turn on that very
// socket. Exercise the Windows endpoint without requiring an Android build.
test('phone probe, one send and a streamed reply share one desktop connection',{timeout:7000},async t=>{
  const {createMuxService}=require('../lib/mobile/mux.js');
  const {permissionsForTier}=require('../lib/mobile/permissions.js');
  const listen=async server=>{
    server.listen(0,'127.0.0.1');
    await once(server,'listening');
    t.after(()=>server.close());
    return server.address().port;
  };
  let upgrades=0,sends=0;
  const port=await listen(http.createServer((req,res)=>{
    if (req.method==='POST' && req.url==='/api/mobile/v1/session/send') {
      sends++;
      res.writeHead(200,{'content-type':'application/json'});
      res.end('{"accepted":true}');
    } else if (req.method==='GET' && req.url==='/api/mobile/v1/session/stream') {
      res.writeHead(200,{'content-type':'text/event-stream'});
      res.end('data: received\n\n');
    } else res.writeHead(404).end();
  }));
  const service=createMuxService({upstream:{host:'127.0.0.1',port},authorize(req){
    upgrades++;
    req.__dshRecord={deviceId:'alpha',permissions:permissionsForTier('full')};
    return true;
  }});
  const server=http.createServer();
  server.on('upgrade',service.handleUpgrade);
  const phone=new WebSocket('ws://127.0.0.1:'+await listen(server)+'/api/mobile/v1/mux');
  t.after(()=>phone.terminate());
  const frames=require('node:events').on(phone,'message',{close:['close']});
  t.after(()=>frames.return());
  const send=frame=>phone.send(JSON.stringify(frame));
  const read=async()=>JSON.parse((await frames.next()).value[0].toString());
  await once(phone,'open');
  const at=Date.now();
  send({t:'ping',at});
  assert.deepEqual(await read(),{t:'pong',at});
  assert.equal((await snapshot(service.connectedDeviceIds)).connected,1);
  send({t:'req',id:1,method:'POST',path:'/api/mobile/v1/session/send',headers:{},body:'{}',end:true});
  const reply=await read();
  assert.equal(reply.id,1);
  assert.equal(reply.status,200);
  assert.equal(JSON.parse(reply.text).accepted,true);
  send({t:'req',id:2,method:'GET',path:'/api/mobile/v1/session/stream',headers:{}});
  send({t:'bodyEnd',id:2});
  assert.equal((await read()).status,200);
  let body='';
  for (;;) {
    const frame=await read();
    assert.equal(frame.id,2);
    if (frame.t==='end') break;
    assert.equal(frame.t,'chunk');
    body+=frame.text;
  }
  assert.equal(body,'data: received\n\n');
  assert.deepEqual([upgrades,sends],[1,1]);
});
