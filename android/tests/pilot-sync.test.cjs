'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const H = require('../runtime/hermes');
const { modules } = require('../src/graph.json');
const { PilotStore } = require('../../lib/mobile/pilot-sync.js');
const sync = require('../src/pilotSync');
global.HermesInternal = { concat: String.prototype.concat };

function android(request) {
  const values = new Map(), removed = [];
  const storage = {
    getItem: async k => values.get(k) || null,
    setItem: async (k,v) => values.set(k,v),
    removeItem: async k => values.delete(k),
  };
  const cache = new Map([[500,{default:storage}], [1466,{clearConversationCache:async (_,id) => removed.push(id)}],
    [1742,{mirrorEnvelopeOf:()=>''}]]);
  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const info = modules.find(m => m.id === id);
    const mod = {exports:{}};
    cache.set(id, mod.exports);
    require('../'+info.path)(H)(globalThis, load, null, null, mod, mod.exports, info.deps);
    cache.set(id, mod.exports);
    return mod.exports;
  }
  const api = {...load(1740).sessionDomain, request: async (...args)=>({status:200,body:await request(...args)}), base: p => p, headers:()=>({}),
    unwrap: r=>r.body, session:{ deviceId:'phone', instanceId:'host' }};
  return { api, values, removed, load };
}

test('real Android sessionsPage merges SQLite deltas, restores order and purges deleted chats', async t => {
  const db = new PilotStore(':memory:');
  t.after(() => db.close());
  let items = [{sessionId:'a',title:'A'}, {sessionId:'b',title:'B'}];
  const calls = [];
  const {api,removed} = android(async path => {
    const url = new URL(path, 'http://local');
    assert.equal(url.searchParams.get('pilotSync'),'1');
    const result = db.catalog('phone', {ok:true,items,revision:'v',emptyConfirmed:!items.length},
      url.searchParams.get('pilotSince'));
    calls.push(result);
    return result;
  });
  assert.deepEqual((await api.sessionsPage()).items,items);
  assert.ok(sync.enabled(api.session));
  items = [{sessionId:'b',title:'New'},items[0]];
  assert.deepEqual((await api.sessionsPage()).items,items);
  assert.equal(calls.at(-1).items.length,1);
  items = items.slice(1);
  assert.deepEqual((await api.sessionsPage()).items,items);
  assert.deepEqual(removed,['b']);
  assert.equal(calls.at(-1).items.length,0);
  items = [];
  assert.deepEqual((await api.sessionsPage()).items,[]);
  assert.deepEqual(removed,['b','a']);
});

test('actual Android message requests negotiate a generation and preserve paging',async () => {
  const calls=[];
  const {api}=android(async path=>{
    calls.push(new URL(path,'http://local').searchParams);
    return {ok:true,items:[],lastSeq:4,pilotGeneration:'g'};
  });
  await api.messages('chat');
  assert.equal(calls[0].get('pilotSync'),'1');
  await api.messages('chat',undefined,50,4);
  assert.equal(calls[1].get('pilotGeneration'),'g');
  await api.messages('chat',4);
  assert.equal(calls[2].has('pilotSync'),false);
  await api.sessionHead('chat');
  assert.equal(calls[3].get('pilotGeneration'),'g');
});

test('relay reconnect gets a freshly verified page without committing the failed response', async () => {
  const paths = [];
  const {api, values} = android(async path => {
    paths.push(path);
    return {ok:true,items:[{sessionId:'a'}],pilot:{cursor:'v'+paths.length,reset:true}};
  });
  let resets=0;
  api.autoRoute={reset:()=>resets++};
  const verified = new Set();
  api.unwrap=async r=>{
    if (paths.length===2) throw Object.assign(new Error('missing metadata'), {code:'e2ee-bad-envelope'});
    verified.add(r);
    return r.body;
  };
  await api.sessionsPage();
  const page=await api.sessionsPage();
  assert.equal(page.items[0].sessionId,'a');
  assert.equal(verified.size,2);
  assert.equal(resets,1);
  assert.match(paths[1], /pilotSince=v1/);
  assert.match(paths[2], /fresh=1/);
  assert.doesNotMatch(paths[2],/pilotSince|[?&]rev=/);
  assert.equal(JSON.parse([...values.values()][0]).cursor,'v3');
});

test('disconnected tunnel keeps verified rows stale and does not acknowledge removals', async () => {
  let requests=0;
  const {api,values,removed}=android(async ()=>{
    if (++requests>1) throw Object.assign(new Error('host offline'),{code:'http-503'});
    return {ok:true,items:[{sessionId:'kept'}],pilot:{cursor:'v1',reset:true}};
  });
  await api.sessionsPage();
  const before=[...values];
  const cached=await api.sessionsPage();
  assert.equal(cached.items[0].sessionId,'kept');
  assert.equal(cached.stale,true);
  assert.deepEqual([...values],before);
  assert.deepEqual(removed,[]);
  assert.equal(requests,4);
});

test('authentication failure and cancellation stop reads without touching the stored cursor',async()=>{
  const {api,values}=android(async()=>({ok:true,items:[{sessionId:'x'}],pilot:{cursor:'v',reset:true}}));
  const controller=new AbortController();
  let n=0;
  api.unwrap=async()=>{ n++; throw Object.assign(new Error('rejected'), {code:'e2ee-decrypt-failed'}); };
  await assert.rejects(api.sessionsPage(), {code:'e2ee-decrypt-failed'});
  api.unwrap=async()=>{n++; controller.abort();throw Object.assign(new Error(),{code:'http-503'});};
  await assert.rejects(sync.request(api,'/sessions',{signal:controller.signal},'sessions',()=>({default:{getItem:async()=>null}})),{name:'AbortError'});
  assert.equal(n,2);
  assert.equal(values.size,0);
});

test('Codex retries only an explicit relay no-host response with the original message id',async()=>{
  const {codeexControlRequest}=require('../src/activity');
  const offline={ok:false,error:'that host is not connected to this relay'};
  const options={method:'POST',body:JSON.stringify({sessionId:'codex-test',clientMessageId:'retry-me',content:[{type:'text',text:'ping'}]})};
  const sent=[];
  const api={session:{deviceId:'phone',instanceId:'pc'},request:async (url,init)=>{
    sent.push(init.body);
    return sent.length===1 ? {status:503,clone:()=>({json:async()=>offline})} : {status:200};
  }};
  const send=()=>codeexControlRequest.call(api,'/api/mobile/v1/session/send',options);
  assert.equal((await send()).status,200);
  assert.equal(sent.length,2);
  assert.equal(sent[0],sent[1]);
  assert.equal(JSON.parse(sent[1]).clientMessageId,'retry-me');
  let attempts=0;
  api.request=async()=>{ attempts++;throw new Error('timeout'); };
  await assert.rejects(send(),/timeout/);
  api.request=async()=>{ attempts++;return {status:503,clone:()=>({json:async()=>({error:'busy'})})}; };
  assert.equal((await send()).status,503);
  assert.equal(attempts,2);
});
