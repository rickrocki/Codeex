'use strict';
const {test,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {EventEmitter}=require('node:events');
const base=fs.mkdtempSync(path.join(os.tmpdir(),'pilot-tray-tests-'));
process.env.CODEEX_HOME=process.env.CODEX_HOME=base;
process.env.DSH_HOME=path.join(base,'data');
fs.mkdirSync(process.env.DSH_HOME);
process.env.DEVICE_CREDENTIALS_FILE=path.join(base,'data','relay-device-credentials.json');
after(()=>fs.promises.rm(base,{recursive:true,maxRetries:4,retryDelay:300}));

test('tray exit only when the local work is finished',async()=>{
  const {trayExitStatus}=await import('../desktop/host.mjs');
  const rt={active:new Map(),locks:new Set(),cards:new Map(),creating:new Set(),
    sidebarWrites:new Set(),pendingInputs:new Map(),asyncQuestions:{sessions:new Map()},
    control:{waiting:new Map()},transfers:{busy:()=>false}};
  assert.equal(trayExitStatus(rt).idle,true);
  for(const collection of [rt.active,rt.locks,rt.cards,rt.creating,rt.sidebarWrites,rt.pendingInputs,rt.asyncQuestions.sessions]){
    if(collection.add)collection.add('test');else collection.set('test',{});
    assert.equal(trayExitStatus(rt).idle,false);
    collection.clear();
  }
  rt.control.waiting.set('test',[{}]);
  assert.equal(trayExitStatus(rt).idle,false);
  rt.control.waiting.clear();
  assert.equal(trayExitStatus(rt,1).idle,false);
  rt.transfers.busy=()=>true;
  assert.equal(trayExitStatus(rt).idle,false);
});

test('a phone cannot probe exit or force it, and a new task blocks stop even after an idle probe',async t=>{
  const host=await import('../desktop/host.mjs');
  host.initialize({lan:false,discovery:false});
  const client=new EventEmitter();
  client.dispose=()=>{};
  client.call=async()=>({data:[]});
  const desktop={status:async()=>({owners:new Map()})};
  let stops=0;
  const app=await host.start({allowTest:true,engine:{client,desktop,home:base,newCwd:base},onStop:()=>{stops++}});
  t.after(()=>app.close());
  const rt=require('../lib/mobile/codex/registry.js').runtimeOf(app.ctx);
  const probe='/codeex/exit-status',stop='/codeex/stop';
  for(const route of [probe,stop]){
    const res=await fetch('http://127.0.0.1:'+app.endpoint.port+route,{
      method:route===probe?'GET':'POST',
      headers:{'x-codeex-control':app.endpoint.key,'x-dsh-via':'relay'}});
    assert.equal(res.status,404);
  }
  assert.equal((await host.query(app.endpoint,probe)).idle,true);
  rt.locks.add('test');
  try {
    await assert.rejects(host.query(app.endpoint,stop,{tray:true,force:true}),/HTTP_409/);
    assert.equal((await host.query(app.endpoint,probe)).idle,false);
    assert.equal(stops,0);
  } finally {rt.locks.delete('test')}
  assert.equal((await host.query(app.endpoint,stop,{tray:true})).ok,true);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(stops,1);
});
