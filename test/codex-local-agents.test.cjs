'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {zstdCompressSync} = require('node:zlib');
const {installHarness} = require('../lib/mobile/local-agents.js');
const {handler} = require('../lib/mobile/harness-control.js');
const {CodexRuntime} = require('../lib/mobile/codex/runtime.js');
const {chatHistory} = require('../lib/mobile/dsh-history.js');
const registry = require('../lib/mobile/agent-registry.js');

test('periodic usage scans read old DSH turns without publishing completion facts', async t => {
  const home=fs.mkdtempSync(path.join(os.tmpdir(),'pilot-usage-'));
  const previous=process.env.DSH_HOME;
  const ledger=require('../lib/mobile/stats-ledger.cjs');
  const {lastTurnOf}=require('../lib/mobile/session-last-turn.js');
  process.env.DSH_HOME=home;
  ledger.forgetLedger();
  t.after(()=>{
    ledger.forgetLedger();
    if (previous===undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME=previous;
    fs.rmSync(home,{recursive:true,force:true});
  });
  const id='session-historical', dir=path.join(home,'sessions','demo',id);
  fs.mkdirSync(dir,{recursive:true});
  const time=Date.now()-86400000;
  const events=[{id,type:'session',version:4,createdAt:time},
    {type:'turn/start',seq:0,time,data:{turn:1}},
    {type:'assistant/message',seq:1,time:time+1,data:{turn:1,role:'assistant',text:'done'}},
    {type:'turn/end',seq:2,time:time+2,data:{turn:1,reason:{kind:'completed'}}}];
  fs.writeFileSync(path.join(dir,'session.v4.jsonl.zstd'),
    zstdCompressSync(Buffer.from(events.map(e=>JSON.stringify(e)).join('\n')+'\n')));
  const base={events:{},sessions:{}}, ctx={apiProxy:base};
  const driver=installHarness(ctx,base,{home,request:async({domain,method})=>({result:{ok:true,
    value:{items:domain==='sessions' && method==='list' ? [{sessionId:id,updatedAt:time+2,running:false}] : []}}})});
  t.after(()=>driver.close());
  const stats=await require('../lib/mobile/stats-collect.cjs').collectStats(ctx,{periodic:true,force:true});
  assert.equal(stats.sessions[id]?.lastSeq,2);
  assert.equal(lastTurnOf(ctx,id),undefined);
  assert.equal(fs.existsSync(path.join(home,'read-receipts.json')),false);
  await driver.history({sessionId:id,maxMessages:200});
  assert.equal(lastTurnOf(ctx,id)?.endedAt,time+2);
});

test('Codex and Harness share registration without probing the plugin context', () => {
  const ctx=new Proxy({}, {get(){throw Error('cannot get property without inject');}});
  const first=registry.attach(ctx,'codex',1);
  const second=registry.attach(ctx,'codex',2);
  const dsh=registry.attach(ctx,'deepseek',3);
  first();
  assert.equal(registry.get(ctx,'codex'),2);
  assert.equal(registry.harnessOf(ctx),3);
  second();dsh();
  assert.equal(registry.get(ctx,'codex'),undefined);
  assert.equal(registry.harnessOf(ctx),undefined);
});

test('desktop task indicator reads the same registered agent as the mobile monitor',async t=>{
  const ctx={};
  t.after(registry.attach(ctx,'deepseek',{workbench:async request=>{
    assert.equal(request.engine,'deepseek');
    assert.equal(request.op,'list');
    return {listKey:'test',rows:[{id:'dsh:session-active',running:true,waiting:false}]};
  }}));
  const snapshot=await require('../desktop/workbench.cjs').island(ctx,'deepseek');
  assert.equal(snapshot.ok,true);
  assert.deepEqual(snapshot.tasks.map(t=>t.id),['dsh:session-active']);
});

test('installed Codex history never fetches conversation pages from the app server',async()=>{
  let calls=0;
  const rt={localOnly:true,client:{call(){calls++;throw Error('unexpected remote history');}}};
  await assert.rejects(CodexRuntime.prototype.loadHistory.call(rt,{id:'missing'}));
  const blank=await CodexRuntime.prototype.loadHistory.call(rt,{id:'blank',blank:true});
  assert.equal(blank.events.length,0);
  assert.equal(calls,0);
});

test('control supports steering once and stops the same session, never exposes a generic history operation',async()=>{
  const id='session-one', calls=[];
  const ctx={};
  const control=handler(ctx,{sessions:{
    prompt:async({payload})=>{ calls.push(payload);return {result:{ok:true,value:{accepted:true}}}; },
    cancel:async({payload})=>{ calls.push(payload);return {result:{ok:true}}; }
  }});
  const send=(method,payload)=>control(ctx,{op:'control',engine:'deepseek',domain:'sessions',method,payload});
  const steering={sessionId:id,mode:'steer',requestId:'mobile:unique',content:[{type:'text',text:'follow up'}]};
  await Promise.all([send('prompt',steering),send('prompt',steering)]);
  await send('cancel',{sessionId:id});
  await assert.rejects(send('history',{sessionId:id}));
  await assert.rejects(send('prompt',{...steering,sessionId:'codex-foreign'}));
  assert.deepEqual(calls,[steering,{sessionId:id}]);
});

test('DSH replays only local frames and honors torn writes and out-of-scope IDs',async t=>{
  const home=fs.mkdtempSync(path.join(os.tmpdir(),'local-agent-'));
  t.after(()=>fs.rmSync(home,{recursive:true,force:true}));
  const id='session-read', dir=path.join(home,'sessions','demo',id);
  fs.mkdirSync(dir,{recursive:true});
  const file=path.join(dir,'session.v4.jsonl.zstd');
  const frame=x=>zstdCompressSync(Buffer.from(JSON.stringify(x)+'\n'));
  fs.writeFileSync(file,Buffer.concat([frame({id,version:4,type:'session'}),
    frame({seq:0,type:'turn/start',data:{turn:1},time:10000})]));
  const ctx={}, base={events:{},sessions:{}};
  const calls=[];
  const agent=installHarness(ctx,base,{home,request:async({method})=>{
    calls.push(method);
    return {result:{ok:true,value:{items:[{sessionId:id},{sessionId:'session-child',origin:'subagent'}]}}};
  }});
  t.after(()=>agent.close());
  const read=async sessionId=>(await chatHistory(ctx,{sessionId,maxMessages:200})).result;
  assert.equal((await read(id)).value.cursor,0);
  const part=frame({seq:1,time:10002,type:'user/message',data:{role:'user',source:{kind:'user'},text:'hi'}});
  fs.appendFileSync(file,part.subarray(0,8));
  // A decoder may still yield the preceding complete frame. It cannot
  // advance the cursor to the incomplete row or confirm its receipt.
  const partial=await read(id);
  if (partial.ok) assert.equal(partial.value.cursor,0);
  assert.equal((await chatHistory(ctx,{sessionId:id,maxMessages:200},undefined,{afterSeq:1})).result.ok,false);
  fs.appendFileSync(file,part.subarray(8));
  assert.equal((await read(id)).value.cursor,1);
  for (const bad of ['session-child','session-unknown','session-../escape'])
    assert.equal((await read(bad)).ok,false);
  assert.ok(calls.every(x=>x==='list'));
});
