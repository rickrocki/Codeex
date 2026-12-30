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

test('returning to a sent picture uses its verified attachment file even after the preview cache is lost',async t=>{
  const {api,seen,fs,disk}=await fixture();
  const viewer=Symbol.for('app.codeex.images'),old=globalThis[viewer];
  t.after(()=>{globalThis[viewer]=old;});
  globalThis[viewer]={check:async uri=>disk.get(uri.slice(7))==='good',request:fn=>fn(new AbortController().signal)};
  const path=(session,id,image,type)=>[session.deviceId,session.instanceId,id,image,type].join('/');
  const scope={session:api.session,sessionId:'a'};
  const photo={attachmentId:'codeex:sent',mediaType:'image/jpeg'};
  const key=path(scope.session,'a',photo.attachmentId,photo.mediaType);
  const fetch=codeexImageFetch(async (s,image)=>{
    assert.equal(image.seedData,'good');
    disk.set(key,image.seedData);
    return {uri:'file://'+key};
  },fs,path);
  await fetch(scope,{...photo,seedData:'good'},api);
  const small=previewFor(register(x=>x,{fetch},fs),api,photo);
  assert.equal((await small.fetch(scope,photo,api)).uri,'file://'+key);
  assert.equal(seen.length,0);
  await small.fetch({...scope,sessionId:'b'},photo,api);
  disk.set(key,'corrupt');
  await small.fetch(scope,photo,api);
  assert.deepEqual(seen.map(r=>r.body.sessionId),['b','a']);
});

test('a missing preview can recover from the original attachment without bypassing cancellation or access failures',async()=>{
  const {api,fs}=await fixture();
  const scope={session:api.session,sessionId:'a'};
  const photo={attachmentId:'codeex:sent',mediaType:'image/jpeg'};
  const control=new AbortController();
  let reads=0;
  const full=register(x=>x,{fetch:async (s,image,client,signal)=>{
    assert.equal(s,scope);
    assert.equal(image,photo);
    assert.equal(client,api);
    assert.equal(signal,control.signal);
    reads++;
    return {uri:'file:///original.jpg'};
  }},fs);
  const small=previewFor(full,api,photo);
  const read=()=>small.fetch(scope,photo,api,control.signal);
  api.request=async()=>({status:422});
  api.unwrap=async response=>{throw Object.assign(new Error('preview failed'),{status:response.status});};
  assert.equal((await read()).uri,'file:///original.jpg');
  for(const status of [401,403,404]){
    api.request=async()=>({status});
    await assert.rejects(read(),{status});
  }
  api.request=async()=>{control.abort();return {status:422};};
  await assert.rejects(read());
  assert.equal(reads,1);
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
