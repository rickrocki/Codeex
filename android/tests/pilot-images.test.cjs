'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {request}=require('../src/pilotSync');
const {register,previewFor,openOriginal}=require('../src/pilotThumbnails');
const {codeexImageFetch}=require('../src/images');

async function fixture() {
  const seen=[], disk=new Map();
  const fs={ dirs:{CacheDir:'/cache'},exists:async key=>disk.has(key),
    mkdir:async()=>{}, writeFile:async(k,v)=>disk.set(k,v) };
  const api={ session:{deviceId:'phone',instanceId:'one'}, headers:()=>({}),base:url=>url,unwrap:r=>r,
    request:async(url,init)=>{
      if(url.startsWith('/sessions'))return {ok:true,items:[{sessionId:'c'}],
        pilot:{reset:true,cursor:'c1',thumbnails:true}};
      const body=JSON.parse(init.body);
      seen.push({url,body});
      return {ok:true,thumbnail:true,mediaType:'image/jpeg',data:'YWJj'};
    }};
  const storage={getItem:async()=>null,setItem:async()=>{}};
  await request(api,'/sessions',{},'sessions',()=>({default:storage}));
  return {api,seen,fs,disk};
}

test('only preview resources run during display and prefetch, opening uses the full resource',async()=>{
  const {api,seen,fs,disk}=await fixture();
  let original=0,shown;
  const full=register(x=>x,{peek:()=>original?{phase:'ready',uri:'file:///original.png'}:null,
    ensure:async()=>{original++;}},fs);
  const small=previewFor(full,api);
  assert.notEqual(small,full);
  assert.equal(previewFor(full,api),small);
  const source={id:'abcdef0123456789'};
  const result=await small.fetch(null,source,api);
  assert.equal(result.uri,(await small.fetch(null,source,api)).uri);
  assert.equal(original,0);
  assert.equal(disk.size,1);
  assert.deepEqual(seen,[{url:'/api/mobile/v1/session/local-image',body:{id:source.id,thumbnail:true}}]);
  await openOriginal(full,null,source,api,uri=>shown=uri);
  assert.equal(shown,'file:///original.png');
  assert.equal(original,1);
  const legacy={session:{deviceId:'phone',instanceId:'old'}};
  assert.equal(previewFor(full,legacy),full);
});

test('attachments request previews by reference and keep caches isolated by chat',async()=>{
  const {api,seen,fs,disk}=await fixture();
  const full=register(x=>x,{},fs);
  const src={attachmentId:'codeex:picture'};
  const small=previewFor(full,api,src);
  for(const sessionId of ['a','b'])await small.fetch({sessionId},src,api);
  assert.equal(disk.size,2);
  assert.deepEqual(seen.map(v=>v.body.sessionId),['a','b']);
  assert(seen.every(v=>v.body.thumbnail && v.body.attachmentId===src.attachmentId));
  assert.equal(previewFor(full,api,{seedData:'local'}),full);
});

test('the on-demand Markdown reader reconstructs original bytes across encrypted response boundaries',async t=>{
  const {api}=await fixture();
  const slot=Symbol.for('app.codeex.images'),previous=globalThis[slot];
  globalThis[slot]={request:fn=>fn(new AbortController().signal)};
  t.after(()=>{globalThis[slot]=previous;});
  const data=Buffer.alloc(768*1024+31,100);
  const get=codeexImageFetch((_,source,client)=>client.sessionLocalImage(source.id));
  const calls=[];
  api.request=async(_,options)=>{
    const {offset}=JSON.parse(options.body);
    calls.push(offset);
    const end=Math.min(offset+768*1024,data.length);
    return {data:data.subarray(offset,end).toString('base64'),next:end<data.length?end:undefined};
  };
  const result=await get(null,{id:'local'},api);
  assert.deepEqual(calls,[0,768*1024]);
  assert.deepEqual(Buffer.from(result.data,'base64'),data);
});
