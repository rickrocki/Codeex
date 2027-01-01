'use strict';
// Only in-process mock host calls and temporary SQLite stores.
const {test,after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {randomUUID} = require('node:crypto');
const parent = fs.realpathSync.native(os.tmpdir());
const base = fs.mkdtempSync(path.join(parent,'pilot-poll-test-'));
process.env.CODEEX_HOME = process.env.CODEX_HOME = base;
process.env.DSH_HOME = path.join(base,'data');
fs.mkdirSync(process.env.DSH_HOME);
process.env.DEVICE_CREDENTIALS_FILE = path.join(process.env.DSH_HOME,'relay-device-credentials.json');
after(async () => {
  assert.equal(path.dirname(base),parent);
  assert.match(path.basename(base),/^pilot-poll-test-[\w-]+$/);
  await fs.promises.rm(base,{recursive:true,maxRetries:5,retryDelay:100});
});

const {EventEmitter}=require('node:events');
const {dispatch}=require('../desktop/workbench.cjs');
const {dispatchHarness}=require('../lib/mobile/desktop-harness.js');
const {installCodex}=require('../lib/mobile/codex/runtime.js');
const {runtimeOf}=require('../lib/mobile/codex/registry.js');
const {install}=require('../lib/mobile/pilot-sync.js');
const {performance}=require('node:perf_hooks');

const sample=async(t,label,n,run)=>{
  let bytes=0;
  const times=[];
  for(let i=0;i<n;i++){
    const start=performance.now();
    bytes=Buffer.byteLength(JSON.stringify(await run(i)));
    times.push(performance.now()-start);
  }
  const median=times.sort((a,b)=>a-b)[n>>1].toFixed(3);
  t.diagnostic(label+' median including serialization: '+median+' ms, '+bytes+' bytes');
  return bytes;
};
test('conditional workbench lists and parallel history polling on a synthetic directory',async t=>{
  const items=Array.from({length:10000},(_,i)=>({sessionId:randomUUID(),title:'示例任务 '+i,
    running:i<6,updatedAt:1700000000+i*31%10000}));
  const client=new EventEmitter();
  client.dispose=()=>{};
  client.call=async(method,p)=>{
    if (method==='project/list') return {data:[]};
    if (method==='thread/list') {
      const i=Number(p.cursor)||0;
      return {data:items.slice(i,i+100).map(s=>({id:s.sessionId,cwd:base,name:s.title,source:'cli',updatedAt:s.updatedAt})),
        nextCursor:i+100<items.length?String(i+100):null};
    }
    throw Error(method);
  };
  let reads=0;
  const result=value=>({result:{ok:true,value}});
  const events=Array.from({length:200},(_,i)=>({type:'assistant/message',seq:i+1,data:{turn:1,text:'m'.repeat(1024)},time:i}));
  const ctx={apiProxy:{workspace:{list:()=>result({items:[]})},sessions:{
    list:()=>result({items}),history:async()=>{reads++;return result({events})}
  }}};
  const c={},sync=install(ctx,randomUUID());
  const dispose=installCodex(c,{client,home:base,newCwd:base,settingsFile:null,desktop:{status:async()=>({owners:new Map()})}});
  t.after(()=>{dispose();sync.close()});
  const codex=p=>dispatch(c,p);
  const harness=p=>dispatchHarness(ctx,{engine:'deepseek',...p});
  const sizes=[];
  for (const [name,call] of [['Codex',codex],['Harness',harness]]) {
    const first=await call({op:'list'});
    assert.equal(first.rows.length,items.length);
    const probe=()=>call({op:'list',ifList:first.listKey});
    sizes.push(await sample(t,name+' warm list',15,probe));
    const refresh=()=>{
      if (call===codex) runtimeOf(c).catalog.readAt=0;
      return call({op:'list',ifList:first.listKey,refresh:call===harness});
    };
    sizes.push(await sample(t,name+' revalidated list',7,refresh));
  }
  const panes=items.slice(0,6).map(s=>'dsh:'+s.sessionId);
  const shared=await Promise.all(panes.flatMap(id=>Array.from({length:3},()=>harness({op:'history',id}))));
  t.diagnostic('Simultaneous history requests to host: '+reads);
  await sample(t,'6 unchanged panes',15,()=>Promise.all(panes.map((id,i)=>harness({op:'history',id,ifPage:shared[i*3].pageKey}))));
  // Acceptance checks use byte sizes and host call counts, never machine speed.
  for (const bytes of sizes) assert.ok(bytes<120);
  assert.equal(reads,6);
});
