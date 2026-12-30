'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {begin, cancel, firstPage, takeWindow} = require('../src/chat/openHistory');
const {nativeFile} = require('../src/pilotThumbnails');
const sync = require('../src/pilotSync');

function fixture() {
  const entries=new Map(), requests=[], version=new Map();
  const pending=Promise.withResolvers();
  const cache={
    conversationCacheGeneration: (_,id)=>version.get(id)||0,
    isConversationCacheGenerationCurrent: (_,id,n)=>(version.get(id)||0)===n,
    loadConversationSnapshot: (_,id)=>entries.get(id),
    loadConversationWindow: async ()=>null,
    saveConversationSnapshot: (_,id,page)=>entries.set(id,page),
  };
  const api={session:{instanceId:'computer',deviceId:'phone'},messages:(...args)=>{
    requests.push(args);
    return pending.promise;
  }};
  return {cache,api,pending,entries,requests,version,owner:{}};
}
const text={ok:true,items:[{id:'1',role:'assistant',text:'Ready',seq:9}],hasMore:true};

test('foreground open starts one network read, shares hydration and cancels on leave',async()=>{
  const {owner,api,cache,entries,pending,requests}=fixture();
  const job=begin(owner,api,'a',cache);
  const page=firstPage(api,['a',undefined,40]);
  await Promise.resolve();
  assert.equal(requests.length,1);
  assert.equal(await takeWindow(api,'a',cache,40),null);
  pending.resolve(text);
  assert.equal(await page,text);
  await job.ready;
  assert.deepEqual(entries.get('a').items,text.items);
  assert.equal(requests.length,1);
  cancel(owner);
  assert.equal(requests[0][9].aborted,true);
});

test('switching devices or deleting the chat invalidates late responses',async()=>{
  const a=fixture(),b=fixture();
  const left=begin(a.owner,a.api,'same',a.cache);
  await Promise.resolve();
  const right=begin(a.owner,b.api,'same',b.cache);
  await Promise.resolve();
  b.version.set('same',1);
  a.pending.resolve(text);
  b.pending.resolve(text);
  assert.deepEqual(await Promise.all([left.network,right.network]),[null,null]);
  assert.equal(a.entries.size+b.entries.size,0);
  cancel(a.owner);
});

test('warm chats skip redundant reads and older history still uses its cursor',async()=>{
  const {owner,api,cache,entries,pending,requests}=fixture();
  entries.set('warm',text);
  assert.equal(begin(owner,api,'warm',cache),undefined);
  assert.equal(requests.length,0);
  pending.resolve(text);
  await firstPage(api,['warm',8,20]);
  assert.equal(requests[0][1],8);
});

test('standalone image streaming negotiates capabilities and separates preview from original',async()=>{
  const {api}=fixture();
  api.base=x=>x;
  api.unwrap=x=>x;
  api.request=async()=>({ok:true,items:[{sessionId:'a'}],pilot:{reset:true,cursor:'1',imageStream:true,thumbnails:true}});
  api.sessionAttachmentTarget=(sessionId,attachmentId)=>({body:JSON.stringify({raw:true,sessionId,attachmentId})});
  const calls=[];
  const load=()=>({canFetchAttachmentFile:()=>true,fetchAttachmentToFile:async(client,session,id,dir,file)=>{
    calls.push(JSON.parse(client.sessionAttachmentTarget(session,id).body));
    return {path:file('image/jpeg')};
  }});
  const fetch=thumbnail=>nativeFile(api,null,{id:'1234567890abcdef'},'/tmp','/tmp/file',undefined,thumbnail,load);
  assert.equal(await fetch(true),undefined);
  await sync.request(api,'/sessions',{},'sessions',()=>({default:{getItem:async()=>null,setItem:async()=>{}}}));
  assert.equal((await fetch(true)).uri,'file:///tmp/file');
  assert.equal((await fetch(false)).uri,'file:///tmp/file');
  assert.deepEqual(calls.map(x=>[x.attachmentId,x.raw,!!x.thumbnail]),[
    ['pilot:1234567890abcdef',true,true],['pilot:1234567890abcdef',true,false]]);
});
test('a cold selection shares only the selected text and never presents pending drafts or attachment data',async t=>{
  const {codeexUseSessionSwitch} = require('../src/chat/sessionSwitch');
  const callbacks = [];
  const request = global.requestAnimationFrame, cancelFrame = global.cancelAnimationFrame;
  global.requestAnimationFrame = callback => callbacks.push(callback);
  global.cancelAnimationFrame = () => {};
  t.after(()=>{global.requestAnimationFrame=request;global.cancelAnimationFrame=cancelFrame;});
  const store=codeexUseSessionSwitch({useMemo:f=>f(),useLayoutEffect:()=>{}},null);
  const a=fixture();
  const job=begin(a.owner,a.api,'codex-target',a.cache);
  a.pending.resolve({ok:true,items:[
    {role:'user',pending:true,text:'pending'},
    {role:'user',text:'request'},
    {role:'assistant',text:'![photo](dsh-local-image:aa)'},
    {role:'assistant',text:'result',attachments:[{data:'hidden'}]},
  ]});
  let opened = 0;
  store.select({sessionId:'codex-target'},()=>{opened++;},job.ready);
  callbacks.shift()();
  await job.ready;
  assert.deepEqual(store.read().rows,[{user:true,text:'request'},{user:false,text:'result'}]);
  callbacks.shift()();
  assert.equal(opened,1);
  assert.equal(store.read(),null);
  assert.equal(a.requests[0][2],12);
  cancel(a.owner);
});

test('production React, Fabric and scheduler adapters match the pinned Android host',()=>{
  require('../runtime/production/verify.cjs')();
  const resolve = require('../runtime/production/resolve.cjs');
  const source = {originModulePath:'/example/src/register.js'};
  assert.match(resolve(source,'./vendor/react-native/ReactFabricProduction.0065.js'),/fabric\.js$/);
  assert.match(resolve(source,'./vendor/react/ReactProduction.0053.js'),/react\.js$/);
  assert.equal(resolve(source,'./other.js'),undefined);
});
