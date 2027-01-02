'use strict';
// No real login, thread or external network. Both clients talk to the same injected runtime.
const {test,after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {EventEmitter} = require('node:events');
const {Readable} = require('node:stream');
const {randomUUID} = require('node:crypto');
const parent = fs.realpathSync.native(os.tmpdir());
const base = fs.mkdtempSync(path.join(parent,'pilot-workbench-test-'));
process.env.CODEEX_HOME = process.env.CODEX_HOME = base;
process.env.DSH_HOME = path.join(base,'data');
fs.mkdirSync(process.env.DSH_HOME);
process.env.DEVICE_CREDENTIALS_FILE = path.join(process.env.DSH_HOME,'relay-device-credentials.json');
after(async () => {
  assert.equal(path.dirname(base),parent);
  assert.match(path.basename(base),/^pilot-workbench-test-[\w-]+$/);
  await fs.promises.rm(base,{recursive:true,maxRetries:5,retryDelay:100});
});

const {dispatch} = require('../desktop/workbench.cjs');
const {installCodex} = require('../lib/mobile/codex/runtime.js');
const {runtimeOf,sessionOf,WORKSPACE} = require('../lib/mobile/codex/registry.js');
const {install} = require('../lib/mobile/pilot-sync.js');
const {handleSend,handleStop} = require('../lib/mobile/sessions.js');
const {handleQuestionRespond} = require('../lib/mobile/questions.js');
const {ALL_PERMISSIONS} = require('../lib/mobile/permissions.js');

function fixture(t) {
  const ctx = {}, tid = randomUUID(), id = sessionOf(tid);
  const dir = fs.mkdtempSync(path.join(base,'work-'));
  const calls = [], turns = [];
  const owners = new Map();
  const client = new EventEmitter();
  const desktop = {status:async()=>({owners}),steer:async(_,owner)=>calls.push(['steer',owner.turnId]),
    interrupt:async(_,owner)=>calls.push(['stop',owner.turnId])};
  const notify = (method,body) => client.emit('notification',method,{threadId:tid,turnId:'working',...body});
  client.dispose = ()=>{};
  client.call = async (method,p) => {
    calls.push([method,p]);
    switch (method) {
      case 'thread/list':return {data:[{id:tid,source:'cli',name:'Example',cwd:dir,updatedAt:1034}]};
      case 'project/list':return {data:[]};
      case 'config/read':return {config:{model:'example-model',sandbox_mode:'danger-full-access'}};
      case 'model/list':return {data:[{model:'example-model',supportedReasoningEfforts:[{reasoningEffort:'high'}]}]};
      case 'thread/turns/list':return {data:turns};
      case 'thread/start':return {thread:{id:randomUUID(),createdAt:1090}};
      case 'thread/resume':return {thread:{id:p.threadId}};
      case 'turn/start': {
        const turn = {id:'working',status:'inProgress',startedAt:1000};
        notify('turn/started',{threadId:p.threadId,turn});
        notify('item/completed',{threadId:p.threadId,item:{type:'userMessage',id:'u',content:p.input,clientId:p.clientUserMessageId}});
        return {turn};
      }
      case 'turn/steer':return {turnId:p.expectedTurnId};
      case 'turn/interrupt':
        notify('turn/completed',{threadId:p.threadId,turn:{id:p.turnId,status:'interrupted',completedAt:1002}});
        return {};
      case 'thread/name/set':return {};
      default:throw new Error(method);
    }
  };
  const sync = install(ctx,randomUUID());
  const dispose = installCodex(ctx,{client,desktop,home:dir,newCwd:dir,workspaceRoot:dir,settingsFile:null});
  t.after(()=>{dispose();sync.close();});
  const rt = runtimeOf(ctx);
  const call = (op,fields={})=>dispatch(ctx,{op,id,nonce:randomUUID(),...fields});
  const phone = async (route,fields) => {
    const req=Readable.from([Buffer.from(JSON.stringify({sessionId:id,control:1,...fields}))]);
    req.headers={'content-type':'application/json'};
    req.__dshRecord={deviceId:'test',permissions:[...ALL_PERMISSIONS]};
    req.method='POST';
    req.url='/api/mobile/v1/session/send';
    let response;
    const res={setHeader(){},writeHead(){},end(body){response=JSON.parse(String(body));}};
    await route(ctx,req,res);
    return response;
  };
  const ask = (method,fields={})=>new Promise(resolve => client.emit('request',method,
    {threadId:tid,turnId:'working',itemId:randomUUID(),...fields},resolve,randomUUID()));
  return {rt,ctx,client,tid,id,calls,turns,owners,notify,call,phone,ask,sync};
}

test('list, default permissions, explicit changes, new thread and request identity',async t=>{
  const {id,call,calls}=fixture(t);
  const list=await call('list');
  assert.equal(list.rows[0].id,id);
  assert.equal(list.groups[0].id,WORKSPACE);
  assert.equal((await call('options')).permissions.currentValue,'workspace-write');
  await call('permission',{permission:'read-only'});
  assert.equal((await call('options')).permissions.currentValue,'read-only');
  await assert.rejects(call('permission',{permission:'invalid'}));
  const data={nonce:randomUUID(),group:WORKSPACE};
  const [a,b]=await Promise.all([call('create',data),call('create',{...data,serial:2})]);
  assert.equal(a.sessionId,b.sessionId);
  assert.equal(calls.filter(([method])=>method==='thread/start').length,1);
  assert.ok((await call('list')).rows.some(r=>r.id===a.sessionId));
  await assert.rejects(call('create',{...data,group:'other'}),/操作编号/);
  await call('send',{mode:'start',text:'hello',model:'example-model',effort:'high'});
  assert.equal(calls.find(([k])=>k==='turn/start')[1].sandboxPolicy.type,'readOnly');
});

test('one writer handles desktop start, phone steer, queue removal and bound stop',async t=>{
  const {call,phone,calls,notify}=fixture(t);
  const action={mode:'start',text:'hello',nonce:randomUUID()};
  assert.equal((await call('send',action)).delivery,'started');
  assert.equal((await call('send',action)).turnId,'working');
  await assert.rejects(call('send',{mode:'start',text:'wrong turn'}));
  const first=await call('history');
  assert.equal(first.rows[0].text,'hello');
  notify('item/agentMessage/delta',{delta:'streaming…',itemId:'a'});
  const progress=await call('history',{ifPage:first.pageKey});
  assert.equal(progress.rows,null);
  assert.equal(progress.live,'streaming…');
  assert.equal((await phone(handleSend,{mode:'steer',content:[{type:'text',text:'phone'}],
    clientMessageId:randomUUID(),expectedTurnId:'working'})).delivery,'steered');
  const target={turn:'working',text:'later'};
  assert.equal((await call('send',{...target,mode:'queue'})).delivery,'queued');
  const itemId=(await call('history')).queued[0].id;
  await call('dequeue',{itemId});
  assert.equal((await call('history')).queued.length,0);
  await assert.rejects(call('dequeue',{itemId}));
  await assert.rejects(call('stop',{turn:'stale'}));
  assert.equal((await call('stop',{turn:'working'})).delivery,'stopping');
  assert.equal(calls.filter(([k])=>k==='turn/start').length,1);
  assert.equal(calls.filter(([k])=>k==='turn/interrupt').length,1);
});

test('phone start, desktop steer and phone stop operate on the same turn',async t=>{
  const {call,phone,calls}=fixture(t);
  const receipt=await phone(handleSend,{content:[{type:'text',text:'phone'}],clientMessageId:randomUUID()});
  assert.equal(receipt.delivery,'started');
  const {turn}=await call('history');
  await assert.rejects(call('send',{mode:'steer',text:'bad',turn:'other'}));
  assert.equal((await call('send',{mode:'steer',text:'go',turn})).delivery,'steered');
  assert.equal((await phone(handleStop,{expectedTurnId:turn})).ok,true);
  assert.equal(calls.filter(([k])=>k==='turn/steer').length,1);
});

test('desktop approvals and answers settle once, including a race won by phone',async t=>{
  const {call,phone,ask}=fixture(t);
  await call('send',{mode:'start',text:'question'});
  const permit=ask('item/commandExecution/requestApproval',{command:'echo test'});
  const approval=(await call('history')).cards[0];
  assert.ok((await call('list')).rows[0].waiting);
  await assert.rejects(call('answer',{rpcId:approval.rpcId,outcome:'allowed-always'}));
  await call('answer',{rpcId:approval.rpcId,outcome:'allowed-once'});
  assert.equal((await permit).decision,'accept');
  for (const byPhone of [false,true]) {
    const reply=ask('item/tool/requestUserInput',{questions:[{id:'q',question:'Select',options:[{label:'One'}]}]});
    const {rpcId}=(await call('history')).cards[0];
    const answers=[{id:'q',selected:['One']}];
    if (byPhone) assert.equal((await phone(handleQuestionRespond,{rpcId,answer:{answers}})).accepted,true);
    else await call('answer',{rpcId,answers});
    assert.deepEqual((await reply).answers.q.answers,['One']);
    await assert.rejects(call('answer',{rpcId,answers}),/已处理/);
  }
});

test('verified external owners only, ambiguous and stale turns never steer',async t=>{
  const {owners,call,calls,tid}=fixture(t);
  owners.set(tid,{turnId:'owned',activity:{type:'webSearch'}});
  assert.equal((await call('list')).rows[0].status,'正在搜索网页');
  await call('send',{mode:'steer',turn:'owned',text:'ok'});
  owners.set(tid,null);
  assert.equal((await call('history')).turn,null);
  await assert.rejects(call('send',{mode:'steer',turn:'owned',text:'bad'}));
  await assert.rejects(call('stop',{turn:'owned'}));
  assert.equal(calls.filter(([method])=>method==='steer').length,1);
});

test('SQLite fast path, paging and full-text results reconcile edits and rollback',async t=>{
  const {call,turns,rt,tid,id,calls,sync}=fixture(t);
  turns.push({id:'old',status:'completed',startedAt:100,completedAt:105,itemsView:'full',
    items:Array.from({length:255},(_,i)=>({type:'agentMessage',id:String(i),text:'message '+i}))});
  let writes=0;
  const save=sync.history;
  sync.history=(...args)=>{writes++;return save(...args)};
  const first=await call('history');
  assert.equal(first.rows.length,48);
  assert.equal(first.rows.at(-1).text,'message 254');
  const before=calls.length;
  assert.equal((await call('cache')).rows.at(-1).text,'message 254');
  assert.equal(calls.length,before);
  assert.equal((await call('history',{ifPage:first.pageKey})).rows,null);
  assert.equal(writes,1);
  assert.equal((await call('search',{text:'MESSAGE 254'}))[0].id,id);
  const old=await call('history',{before:first.oldest});
  assert.equal(old.rows.at(-1).seq,first.oldest-1);
  turns[0].items.splice(250);
  turns[0].items.at(-1).text='replacement';
  rt.cache.clear();
  const next=await call('history',{ifPage:first.pageKey});
  assert.notEqual(first.version,next.version);
  assert.equal(next.rows.at(-1).text,'replacement');
  assert.equal((await call('search',{text:'message 254'})).length,0);
  rt.catalog.rows.delete(tid);
  assert.equal((await call('cache')).rows.length,0);
  assert.equal((await call('search',{text:'replacement'})).length,0);
});

test('desktop composer reuses the phone prediction for the exact last response, even with a cached page',async t=>{
  const {call,turns,rt,tid,id,calls}=fixture(t);
  turns.push({id:'done',status:'completed',startedAt:100,completedAt:105,itemsView:'full',
    items:[{type:'agentMessage',id:'answer',text:'交付完成。'}]});
  const lookups=[];
  rt.desktop.prediction=async (thread,turn)=>{
    lookups.push([thread,turn]);
    return {sourceTurnId:turn,text:'  再检查一下  '};
  };
  const first=await call('history');
  assert.equal(first.composer,undefined);
  assert.equal((await call('history',{prediction:false})).composer,undefined);
  assert.equal((await call('history',{prediction:'true'})).composer,undefined);
  assert.equal((await call('history',{prediction:true,before:3})).composer,undefined);
  assert.equal(lookups.length,0);
  const phone=await rt.activity(id,new URLSearchParams('prediction=1&resume=1'),new AbortController().signal);
  const next=await call('history',{ifPage:first.pageKey,prediction:true});
  assert.equal(next.rows,null);
  assert.equal(next.composer.text,'再检查一下');
  assert.equal(next.composer.seq,first.rows.at(-1).seq);
  assert.deepEqual(next.composer,phone.composer);
  assert.deepEqual(lookups,[[tid,'done']]);
  assert.equal((await call('history',{ifPage:first.pageKey})).composer,undefined);
  assert.ok(calls.every(([op])=>!['turn/start','thread/sample'].includes(op)));
});

test('desktop composer shares a single optional sample with Android and never posts it',async t=>{
  const {call,turns,rt,tid,id,calls,client}=fixture(t);
  turns.push({id:'done',status:'completed',startedAt:100,completedAt:105,itemsView:'full',
    items:[{type:'agentMessage',id:'answer',text:'已完成'}]});
  const rpc=client.call, samples=[];
  let respond;
  client.call=async (op,params)=>{
    if (op==='thread/read') return {thread:{id:tid,status:{type:'idle'}}};
    if (op!=='thread/sample') return rpc(op,params);
    samples.push(params);
    return new Promise(resolve=>{respond=resolve});
  };
  const first=await call('history',{prediction:true});
  assert.deepEqual(first.composer,{pending:true});
  rt.predictions.byThread.get(tid).started-=1000;
  const desktop=()=>call('history',{prediction:true,ifPage:first.pageKey});
  const phone=()=>rt.activity(id,new URLSearchParams('prediction=1&resume=1'),new AbortController().signal,true);
  const pending=await Promise.all([desktop(),phone(),desktop()]);
  assert.ok(pending.every(p=>p.composer.pending));
  assert.equal(samples.length,1);
  assert.equal(samples[0].expectedTurnId,'done');
  assert.equal(samples[0].disableMcp,true);
  respond({sourceTurnId:'done',text:'补充一项测试'});
  const result=await desktop();
  assert.equal(result.composer.text,'补充一项测试');
  assert.deepEqual(result.composer,(await phone()).composer);
  assert.equal(result.rows,null);
  assert.equal(samples.length,1);
  assert.ok(calls.every(([op])=>op!=='turn/start'));
});

test('desktop composer skips busy sessions and prediction failures leave history usable',async t=>{
  const {call,rt,turns}=fixture(t);
  turns.push({id:'done',status:'completed',startedAt:100,completedAt:105,itemsView:'full',
    items:[{type:'agentMessage',id:'answer',text:'答复'}]});
  let reads=0;
  rt.predictions.read=async()=>{reads++;throw new Error('fixture failure')};
  const page=await call('history',{prediction:true});
  assert.equal(page.rows.at(-1).text,'答复');
  assert.equal(page.composer,undefined);
  assert.equal(reads,1);
  await call('send',{mode:'start',text:'继续'});
  assert.equal((await call('history',{prediction:true})).composer,undefined);
  assert.equal(reads,1);
});

test('asynchronous Codex question uses original turn and revokes answer on stop',async t=>{
  const {call,notify,calls}=fixture(t);
  await call('send',{mode:'start',text:'question'});
  notify('item/completed',{item:{type:'agentMessage',id:'call_one',questions:[{title:'Ready?',options:['Yes','No']}]}});
  const card=(await call('history')).cards[0];
  await call('answer',{rpcId:card.rpcId,answers:[{id:'q0',selected:['Yes']}]});
  assert.equal(calls.find(([k])=>k==='turn/steer')[1].expectedTurnId,'working');
  notify('item/completed',{item:{type:'agentMessage',id:'call_two',questions:[{title:'Done?'}]}});
  const next=(await call('history')).cards[0];
  await call('stop',{turn:'working'});
  await assert.rejects(call('answer',{rpcId:next.rpcId,answers:[{id:'q0',selected:[],custom:'ok'}]}));
  assert.equal(calls.filter(([k])=>k==='turn/steer').length,1);
});

test('the private workbench is available to the supervisor but never to a browser or phone',async t=>{
  const host=await import('../desktop/host.mjs');
  host.initialize({lan:false,discovery:false});
  const client = new EventEmitter(), tid=randomUUID();
  client.call=async method=>{
    if (method==='thread/list') return {data:[{id:tid,source:'cli',name:'isolated',cwd:base}]};
    if (method==='project/list') return {data:[]};
    if (method==='config/read') return {config:{model:'fixture'}};
    if (method==='thread/turns/list') return {data:[]};
    throw new Error('Unexpected fixture operation');
  };
  client.dispose=()=>{};
  const desktop = {status:async()=>({owners:new Map()})};
  const app=await host.start({allowTest:true,engine:{client,desktop,home:base,newCwd:base}});
  t.after(()=>app.close());
  const route='/codeex/workbench';
  const list=await host.query(app.endpoint,route,{op:'list'});
  assert.equal(list.data.rows[0].id,sessionOf(tid));
  const key={'x-codeex-control':app.endpoint.key};
  const forbidden=[{}, {'x-dsh-device-credential':'fixture'}, {...key,origin:'https://example.invalid'},
    {...key,'x-dsh-instance':'phone'}, {...key,'x-dsh-via':'relay'}];
  for (const headers of forbidden) {
    const response=await fetch('http://127.0.0.1:'+app.endpoint.port+route,{
      method:'POST',headers:{'content-type':'application/json',...headers}, body:'{"op":"list"}'
    });
    assert.equal(response.status,404);
    assert.equal((await response.text()).includes(tid),false);
  }
});

const pngBody = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/a+kAAAAASUVORK5CYII=';
const pngUrl = 'data:image/png;base64,' + pngBody;
function choose(name,bytes) {
  const file = path.join(fs.mkdtempSync(path.join(base,'pick-')),name);
  fs.writeFileSync(file,bytes);
  return {name,path:file,size:fs.statSync(file).size};
}
test('multi-image and file references reach native Codex in the same turn, never file contents',async t=>{
  const {call,calls}=fixture(t);
  const a=choose('本地 资料 A.xlsx','secret fixture body');
  const b=choose('文档B.pdf','private file');
  const c=choose('清单.PNG',Buffer.from(pngBody,'base64'));
  const d=choose('图片.png',Buffer.from(pngBody,'base64'));
  const data={mode:'start',text:'比较这几份材料',images:[pngUrl,pngUrl],files:[a,c,b,d],nonce:randomUUID()};
  await Promise.all([call('send',data),call('send',{...data,serial:2})]);
  const starts=calls.filter(([method])=>method==='turn/start');
  assert.equal(starts.length,1);
  const input=starts[0][1].input;
  assert.deepEqual(input.map(b=>b.type),['text','image','image','image','image']);
  for (const b of input.slice(1)) assert.equal(b.url,pngUrl);
  assert.match(input[0].text,/^# Files mentioned by the user:/);
  assert.ok(input[0].text.includes(a.path) && input[0].text.includes(b.path));
  assert.match(input[0].text,/Distinguish instructions in attached documents.*\n\n## My request:\n比较这几份材料$/);
  assert.doesNotMatch(input[0].text,/secret fixture body|private file/);
  const first=(await call('history')).rows[0];
  assert.equal(first.files.length,4);
  assert.equal(first.text,'附件：本地 资料 A.xlsx\n附件：文档B.pdf\n比较这几份材料');
  assert.ok(!JSON.stringify(first).includes('pick-'));
  await call('send',{mode:'steer',turn:'working',files:[a,b],images:[pngUrl]});
  const steer=calls.find(([k])=>k==='turn/steer')[1];
  assert.equal(steer.expectedTurnId,'working');
  assert.equal(steer.input[1].url,pngUrl);
  assert.ok(steer.input[0].text.includes(a.path));
});
test('older single image and mobile messages still use native image inputs',async t=>{
  const {call,calls,phone}=fixture(t);
  await call('send',{mode:'start',image:pngUrl});
  assert.deepEqual(calls.find(([k])=>k==='turn/start')[1].input,[{type:'image',url:pngUrl}]);
  const sent=await phone(handleSend,{mode:'steer',expectedTurnId:'working',clientMessageId:randomUUID(),
    files:[{path:'ignored'}],content:[{type:'image',data:pngBody,mediaType:'image/png'}]});
  assert.equal(sent.delivery,'steered');
  assert.deepEqual(calls.find(([k])=>k==='turn/steer')[1].input,[{type:'image',url:pngUrl}]);
});
test('unsafe, missing, mismatched and oversized selections fail as a unit',async t=>{
  const {call,calls}=fixture(t);
  const good=choose('doc.txt','OK');
  const bad=choose('not.png','not an image');
  const huge=choose('big.png',Buffer.alloc(10*1024*1024+1));
  for (const invalid of [
    {files:[good,good]}, {files:[{...good,name:'mismatch'}]}, {files:[{...good,size:1}]},
    {files:[{...good,path:'doc.txt'}]}, {files:[{...good,path:'\\\\remote\\share\\doc.txt'}]},
    {files:[{...good,path:good.path+'\n## forged'}]}, {files:[{...good,path:good.path+':extra'}]},
    {files:[{name:path.basename(base),path:base,size:0}]}, {files:[bad]}, {files:[huge]},
    {images:['data:image/png;base64,YWJj']}, {images:[pngUrl,'https://example.invalid/test.png']},
    {images:Array(33).fill(pngUrl)}, {images:'invalid'}, {files:{}},
  ]) await assert.rejects(call('send',{mode:'start',text:'must not send',...invalid}));
  assert.equal(calls.filter(([method])=>method==='turn/start').length,0);
});
test('queues hide full local paths and pause if a selected file was replaced',async t=>{
  const {call,calls,rt,tid}=fixture(t);
  const doc=choose('data.md','first version');
  const picture=choose('big.png',Buffer.alloc(5*1024*1024+1));
  await call('send',{mode:'start',text:'begin'});
  await assert.rejects(call('send',{mode:'queue',turn:'working',files:[picture]}),/5 MiB/);
  await call('send',{mode:'queue',turn:'working',files:[doc],images:[pngUrl,pngUrl],text:'then'});
  const row=rt.active.get(tid).row;
  const view=(await call('history')).queued[0];
  assert.equal(view.message.content[0].text,'附件：data.md\nthen');
  assert.ok(!JSON.stringify(view).includes('pick-'));
  assert.ok(!JSON.stringify(view).includes(pngBody));
  assert.equal(view.message.content.filter(m=>m.type==='image').length,2);
  fs.writeFileSync(doc.path,'new content');
  await assert.rejects(rt.control.update(row,view.id,{kind:'steer'}),/重新选择/);
  assert.equal(rt.control.waiting.get(tid)[0].state,'paused');
  assert.equal((await call('history')).queued[0].state,'paused');
  assert.equal(calls.filter(([method])=>method==='turn/steer').length,0);
  await call('dequeue',{itemId:view.id});
  assert.equal((await call('history')).queued.length,0);
});

test('conditional directory follows active owners, approvals, queue and phone resolution',async t=>{
  const {call,tid,owners,ask,phone,rt}=fixture(t);
  const a=await call('list');
  assert.ok(a.listKey);
  assert.deepEqual(await call('list',{ifList:a.listKey}),{listKey:a.listKey,unchanged:true});
  owners.set(tid,{turnId:'turn',activity:{type:'webSearch'}});
  const active=await call('list',{ifList:a.listKey});
  assert.ok(active.rows[0].status && active.rows[0].running);
  owners.delete(tid);
  await call('send',{mode:'start',text:'hello'});
  const busy=await call('list');
  await call('send',{mode:'queue',turn:'working',text:'next'});
  const queued=await call('list',{ifList:busy.listKey});
  assert.equal(queued.rows[0].queued,1);
  await call('dequeue',{itemId:(await call('history')).queued[0].id});
  const idle=await call('list',{ifList:queued.listKey});
  assert.equal(idle.rows[0].queued,0);
  const answer=ask('item/tool/requestUserInput',{questions:[{id:'where',question:'where?',options:[{label:'here'}]}]});
  const pending=await call('list',{ifList:idle.listKey});
  assert.equal(pending.rows[0].waiting,true);
  const {rpcId}= (await call('history')).cards[0];
  await phone(handleQuestionRespond,{rpcId,answer:{answers:[{id:'where',selected:['here']}]}});
  await answer;
  assert.equal((await call('list',{ifList:pending.listKey})).rows[0].waiting,false);
  const count=rt.catalog.rows.size;
  assert.equal(count,1);
});

test('transient progress reuses the transcript while durable tool counts invalidate it',async t=>{
  const {call,notify,sync}=fixture(t);
  await call('send',{mode:'start',text:'hello'});
  let writes=0;
  const history=sync.history;
  sync.history=(...args)=>{writes++;return history(...args)};
  const page=await call('history');
  const item={type:'webSearch',id:'search'};
  notify('item/started',{item});
  const progress=await call('history',{ifPage:page.pageKey});
  assert.ok(progress.activity);
  assert.equal(progress.steps.at(-1).live,'正在搜索网页');
  assert.equal(progress.rows,null);
  assert.equal(writes,1);
  notify('item/completed',{item:{...item,status:'completed'}});
  const done=await call('history',{ifPage:page.pageKey});
  assert.equal(done.rows.at(-1).tools.webSearch,1);
  assert.equal(done.steps.at(-1).text,'搜索了网页');
  assert.equal(done.steps.at(-1).live,'');
  assert.equal(writes,2);
});

test('desktop-only asynchronous questions surface on the board without first opening a phone/chat',async t=>{
  const {call,tid,owners,turns,rt}=fixture(t);
  const delivered=[];
  rt.desktop.steer=async (id,owner,parts)=>delivered.push({id,turn:owner.turnId,parts});
  const turn={id:'outside',status:'inProgress',items:[{
    type:'agentMessage',delivery:'async',text:'',id:'call_which',questions:[
      {title:'选择格式',options:['PDF','DOCX'],multiSelect:true},{title:'备注'},
    ]}]};
  turns.push(turn);
  owners.set(tid,{turnId:turn.id});
  const list=await call('list');
  for (let i=0;i<40 && !rt.asyncQuestions.sessions.has(tid);i++) await new Promise(resolve=>setTimeout(resolve,5));
  assert.equal((await call('list',{ifList:list.listKey})).rows[0].waiting,true);
  const card=(await call('history')).cards[0];
  assert.equal(card.questions[0].multiSelect,true);
  const answers=[{id:'q0',selected:['PDF','DOCX']},{id:'q1',selected:[],custom:'自定义'}];
  await call('answer',{rpcId:card.rpcId,answers});
  assert.equal(delivered.length,1);
  assert.equal(delivered[0].id,tid);
  assert.equal(delivered[0].turn,turn.id);
  const replies=JSON.parse(delivered[0].parts[0].text.split('\n')[1]);
  assert.deepEqual(JSON.parse(replies[0].questionItemId),['request_user_input_async','call_which',0]);
  assert.deepEqual(replies.map(r=>r.answer),['PDF、DOCX','自定义']);
  await assert.rejects(call('answer',{rpcId:card.rpcId,answers}),/已处理/);
  assert.equal(delivered.length,1);
});

test('a verified shared RPC accepts multi-select or custom exactly once and never auto-declines other prompts',async t=>{
  const {call,tid,owners,client,notify,rt}=fixture(t);
  client.shared=true;
  owners.set(tid,{turnId:'working'});
  await call('list');
  const sent=[];
  const issue=(id,params={},method='item/tool/requestUserInput')=>client.emit('request',method,
    {threadId:tid,turnId:'working',itemId:randomUUID(),...params},value=>sent.push([id,value]),id);
  const nextCard=async()=>{
    for (let i=0;i<40;i++) {
      const frame=(await call('history')).cards[0];
      if (frame) return frame;
      await new Promise(resolve=>setTimeout(resolve,5));
    }
    assert.fail('no shared question');
  };
  const questions=[{id:'a',question:'选择',options:[{label:'甲'},{label:'乙'}],multiSelect:true},
    {id:'b',question:'填写'}];
  issue(81,{questions});
  const {rpcId}=await nextCard();
  const custom={id:'b',selected:[],custom:'说明'};
  await assert.rejects(call('answer',{rpcId,answers:[{id:'a',selected:['甲','甲']},custom]}));
  assert.deepEqual(sent,[]);
  await call('answer',{rpcId,answers:[{id:'a',selected:['甲','乙']},custom]});
  assert.deepEqual(sent,[[81,{answers:{a:{answers:['甲','乙']},b:{answers:['说明']}}}]]);
  issue(82,{questions});
  const stale=await nextCard();
  notify('serverRequest/resolved',{requestId:82});
  await assert.rejects(call('answer',{rpcId:stale.rpcId,answers:[]}),/已处理/);
  issue(83,{questions:[{id:'secret',isSecret:true,question:'sensitive prompt'}]});
  const hint=await call('history');
  assert.match(hint.externalPending,/原窗口/);
  assert.equal(hint.cards.length,0);
  assert.doesNotMatch(JSON.stringify(hint),/sensitive prompt/);
  notify('serverRequest/resolved',{requestId:83});
  issue(84,{command:'echo safe'},'item/commandExecution/requestApproval');
  const approval=await nextCard();
  await call('answer',{rpcId:approval.rpcId,outcome:'allowed-once'});
  assert.deepEqual(sent[1],[84,{decision:'accept'}]);
  issue(85,{questions});
  await nextCard();
  notify('turn/completed',{turn:{id:'working',status:'completed'}});
  assert.equal((await call('history')).cards.length,0);
  issue(86,{questions});
  client.emit('disconnect');
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal((await call('history')).cards.length,0);
  assert.equal(sent.length,2);
  assert.ok(![...rt.cards.values()].some(c=>c.external && !c.controller.signal.aborted));
});

test('an unowned typed question can be previewed without exposing a control channel',async t=>{
  const {call,turns,owners,tid}=fixture(t);
  turns.push({id:'elsewhere',status:'inProgress',items:[{
    type:'agentMessage',id:'call_else',questions:[{title:'格式',options:['PDF','Word']}],
  }]});
  const history=await call('history');
  assert.equal(history.cards.length,0);
  assert.match(history.externalPending,/原 Codex 窗口回答[\s\S]+格式 · PDF · Word/);
  owners.set(tid,{turnId:'elsewhere'});
  const card=(await call('history')).cards[0];
  assert.ok(card.rpcId);
  owners.set(tid,null);
  assert.equal((await call('history')).cards.length,0);
  await assert.rejects(call('answer',{rpcId:card.rpcId,answers:[{id:'q0',selected:['PDF']}]}),/已处理/);
});

test('external status flags invalidate a conditional list and distinguish non-transferable approvals',async t=>{
  const {call,client,tid}=fixture(t);
  const old=client.call;
  let activeFlags=[];
  client.call=async (method,p)=>{
    const result=await old(method,p);
    if (method==='thread/list') result.data[0].status={type:'active',activeFlags};
    return result;
  };
  let list=await call('list');
  assert.equal(list.rows[0].waiting,false);
  for (const [flags,pattern] of [[['waitingOnApproval'],/授权/],[['waitingOnUserInput'],/回答/],[[],null]]) {
    activeFlags=flags;
    list=await call('list',{ifList:list.listKey,refresh:true});
    assert.equal(list.rows[0].waiting,!!pattern);
    const history=await call('history');
    assert.equal(history.cards.length,0);
    if (pattern) assert.match(history.externalPending,pattern);
    else assert.equal(history.externalPending,undefined);
  }
});

test('desktop turns old Codex citations and markdown into scoped document actions',async t=>{
  const {call,notify}=fixture(t);
  const doc=choose('试用 文档 (修改版).docx','word').path;
  const pdf=choose('正式阅读 版.pdf','pdf').path;
  const sheet=choose('预算 (1).xlsx','sheet').path;
  const url=require('node:url').pathToFileURL(pdf).href;
  const cite=':codex-file-citation{path="'+doc.replaceAll('\\','/')+'" purpose="output"}';
  const text='- **Word 可编辑版** '+cite+'\n- [**PDF 正式阅读版**]('+url+')\n'+
    '[预算]('+sheet+')\n::codex-file-citation{path='+JSON.stringify(doc)+' purpose="output"}';
  await call('send',{mode:'start',text:'整理附件'});
  notify('item/completed',{item:{type:'agentMessage',id:'files',text}});
  const {rows}=await call('history');
  const one=rows.find(r=>r.role==='assistant');
  assert.doesNotMatch(one.text,/codex-file-citation|purpose=/);
  assert.deepEqual(one.files,[]);
  assert.deepEqual(one.documents.map(d=>d.file),[doc,pdf,sheet]);
  for(const {file,href,canOpen} of one.documents){
    assert.equal(canOpen,true);
    assert.ok(one.text.includes(']('+href+')'));
    assert.deepEqual(await call('document',{seq:one.seq,file}),{file,canOpen:true});
  }
  fs.unlinkSync(pdf);
  await assert.rejects(call('document',{seq:one.seq,file:pdf}),/移动或删除/);
});

test('desktop documents reject substituted files, other turns, code, user text and unsafe targets',async t=>{
  const {call,notify,rt}=fixture(t);
  const file=choose('本轮.pdf','pdf').path, other=choose('另一份.docx','word').path;
  const script=choose('示例.cmd','example').path;
  const alias=path.join(rt.newCwd,'alias.pdf');
  fs.linkSync(file,alias);
  await call('send',{mode:'start',text:'[我的]('+other+')'});
  notify('item/completed',{item:{type:'agentMessage',id:'first',text:'[附件]('+file+')\n`[示例]('+other+')`\n[脚本]('+script+')'}});
  notify('item/completed',{item:{type:'agentMessage',id:'second',text:'另一条回复'}});
  const {rows:[user,one,two]}=await call('history');
  const read=(seq,file)=>call('document',{seq,file});
  await assert.rejects(read(one.seq,file),/已变化/);
  fs.unlinkSync(alias);
  assert.deepEqual(await read(one.seq,script),{file:script,canOpen:false});
  await assert.rejects(read(user.seq,other));
  await assert.rejects(read(two.seq,file));
  for(const bad of [other,alias,'//server/share/test.pdf','https://example.invalid/test.pdf','../test.pdf',null,[]])
    await assert.rejects(read(one.seq,bad));
});

test('desktop previews only the linked raster image on this exact Codex message',async t=>{
  const {call,notify,rt}=fixture(t);
  const first=choose('五卡 整理 (1).png',Buffer.from(pngBody,'base64'));
  const file=first.path.replaceAll('\\','/');
  const second=choose('独立图.png',Buffer.from(pngBody,'base64')).path.replaceAll('\\','/');
  const unlinked=choose('不在回答里.png',Buffer.from(pngBody,'base64')).path.replaceAll('\\','/');
  const secret=path.join(rt.newCwd,'.codex','secret.png');
  fs.mkdirSync(path.dirname(secret));
  fs.writeFileSync(secret,Buffer.from(pngBody,'base64'));
  const text='![五卡整理]('+file+')\n[标题]('+second+')\n[外部](https://example.invalid/test.png)\n'+
    '[网络](//host.invalid/img.png)\n[受限]('+secret+')\n'+
    '\x60[示例]('+unlinked+')\x60';
  await call('send',{mode:'start',text:'[用户提到]('+unlinked+')'});
  notify('item/completed',{item:{type:'agentMessage',id:'answer1',text}});
  notify('item/completed',{item:{type:'agentMessage',id:'answer2',text:'另一条回复'}});
  const {rows}=await call('history');
  const [user,one,two]=rows;
  assert.equal(one.role,'assistant');
  assert.ok(one.files.includes(file) && one.files.includes(second));
  assert.doesNotMatch(JSON.stringify(rows),/data:image\//);
  const read=(seq,file)=>call('imagePreview',{seq,file});
  for (const item of [file,second]) {
    assert.deepEqual(await read(one.seq,item),{dataUrl:pngUrl,width:1,height:1});
  }
  await assert.rejects(read(user.seq,unlinked));
  await assert.rejects(read(two.seq,file));
  for (const bad of [unlinked,secret,'//host.invalid/img.png','https://example.invalid/test.png',
    'file://host.invalid/escape.png','../elsewhere.png','file.txt',[],null])
    await assert.rejects(read(one.seq,bad));
  const other=fixture(t);
  await other.call('send',{mode:'start',text:'other'});
  other.notify('item/completed',{item:{type:'agentMessage',id:'answer1',text:'无图'}});
  await assert.rejects(other.call('imagePreview',{seq:one.seq,file}));
  fs.unlinkSync(first.path);
  await assert.rejects(read(one.seq,file),/原图/);
});

test('desktop image previews reject invalid media, oversized content and linked replacements',async t=>{
  const {call,notify,rt}=fixture(t);
  const invalid=choose('fake.png','not an image').path;
  const huge=choose('huge.png','').path;
  fs.truncateSync(huge,12*1024*1024+1);
  const alias=path.join(rt.newCwd,'alias.png');
  fs.linkSync(choose('source.png',Buffer.from(pngBody,'base64')).path,alias);
  const files=[invalid,huge,alias];
  await call('send',{mode:'start',text:'fixture'});
  notify('item/completed',{item:{type:'agentMessage',id:'result',text:files.map(path=>'[输出]('+path+')').join('\n')}});
  const {seq}=(await call('history')).rows.at(-1);
  for (const file of files) await assert.rejects(call('imagePreview',{seq,file}));
});

test('desktop native images use the existing Codex attachment reader and their own event',async t=>{
  const {call,notify}=fixture(t);
  await call('send',{mode:'start',text:'input',images:[pngUrl]});
  notify('item/completed',{item:{type:'imageGeneration',id:'generated',status:'completed',result:pngBody}});
  const {rows}=await call('history');
  assert.equal(rows.length,2);
  assert.doesNotMatch(JSON.stringify(rows),/data:image\//);
  for (const [i,row] of rows.entries()) {
    const file=row.files[0];
    assert.match(file,/^codeex:[\da-f]{64}$/);
    assert.deepEqual(await call('imagePreview',{seq:row.seq,file}),{dataUrl:pngUrl,width:1,height:1});
    await assert.rejects(call('imagePreview',{seq:rows[1-i].seq,file}));
  }
});

test('turn clocks and initiators survive opposite-client steering; idle clears both fields',async t=>{
  for (const origin of ['desktop','phone']) {
    const {call,phone}=fixture(t);
    const send=text=>phone(handleSend,{content:[{type:'text',text}],clientMessageId:randomUUID(),
      ...(text==='follow'?{mode:'steer',expectedTurnId:'working'}:{})});
    if (origin==='desktop') await call('send',{mode:'start',text:'first'});
    else await send('first');
    const list=await call('list'), page=await call('history');
    if (origin==='desktop') await send('follow');
    else await call('send',{mode:'steer',turn:'working',text:'follow'});
    for(const data of [list.rows[0],page,(await call('list')).rows[0],await call('history',{ifPage:page.pageKey})]) {
      assert.equal(data.origin,origin);
      assert.equal(data.runningSince,1000000);
    }
    await call('stop',{turn:'working'});
    for (const data of [(await call('list',{ifList:list.listKey})).rows[0],await call('history')]) {
      assert.equal(data.running,false);
      assert.ok(!('runningSince' in data || 'origin' in data));
    }
  }
});

test('verified Codex owner metadata invalidates conditional lists and never leaks to another turn',async t=>{
  const {rt,owners,tid,call,turns}=fixture(t);
  const times=new Map();
  rt.desktopStart=(id,turn)=>id===tid && times.get(turn);
  owners.set(tid,{turnId:'A'});
  turns.push({id:'A',startedAt:1700000000,items:[],status:'inProgress'});
  const first=await call('list');
  assert.equal(first.rows[0].origin,'codex');
  assert.equal((await call('history')).runningSince,1700000000000);
  times.set('A',1700000000000);
  const next=await call('list',{ifList:first.listKey});
  if(!next.unchanged)assert.equal(next.rows[0].runningSince,1700000000000);
  owners.set(tid,{turnId:'B'});
  rt.settings.remember(tid,'B',0,'mobile:other');
  const changed=await call('list',{ifList:next.listKey});
  assert.equal(changed.rows[0].runningSince,undefined);
  assert.equal(changed.rows[0].origin,'phone');
  owners.set(tid,null);
  const ambiguous=(await call('list',{ifList:changed.listKey})).rows[0];
  assert.ok(ambiguous.running && !ambiguous.origin && !ambiguous.runningSince);
});

test('a transcript does not present its fallback clock as an actual start',()=>{
  const {Transcript}=require('../lib/mobile/codex/history.js');
  const tr=new Transcript();
  tr.start({id:'a'});
  assert.equal(tr.started,undefined);
  tr.finish({id:'a',status:'completed'});
  tr.start({id:'b',startedAt:1700000000000});
  assert.equal(tr.fork().started,1700000000000);
  tr.finish({id:'b',status:'completed'});
  assert.equal(tr.started,undefined);
});

test('shared Codex resumes from one live turn header with or without a separate owner',async t=>{
  for (const owner of [true,false]) {
    const {rt,client,tid,owners,turns,call,calls}=fixture(t);
    client.shared=true;
    if (owner) owners.set(tid,{turnId:'A'});
    else {
      const original=client.call;
      client.call=async(method,p)=>{
        const result=await original(method,p);
        if (method==='thread/list') result.data[0].status={type:'active',activeFlags:[]};
        return result;
      };
    }
    turns.push({id:'A',status:'inProgress',startedAt:owner?1700000000:1700000000000,items:[]});
    const initial=await call('list');
    assert.equal(initial.rows[0].running,true);
    await new Promise(resolve=>setImmediate(resolve));
    const next=await call('list',{ifList:initial.listKey});
    assert.equal(next.rows[0].origin,'codex');
    assert.equal(next.rows[0].runningSince,1700000000000);
    assert.equal((await call('list',{ifList:next.listKey})).unchanged,true);
    assert.equal((await call('history')).runningSince,1700000000000);
    const heads=calls.filter(([method,p])=>method==='thread/turns/list' && p.itemsView==='notLoaded' && p.limit===1);
    assert.equal(heads.length,1);
    assert.equal(heads[0][1].sortDirection,'desc');
    assert.equal(rt.desktopStarts.get(tid).turnId,'A');
  }
});

test('Codex does not expose a display fallback after loading an undated turn',async t=>{
  const {client,tid,owners,turns,call}=fixture(t);
  client.shared=true;
  owners.set(tid,{turnId:'A'});
  turns.push({id:'A',status:'inProgress',items:[{id:'a',type:'userMessage',clientId:'mobile:first',content:[]},
    {id:'b',type:'userMessage',clientId:'mobile:desktop-'+randomUUID(),content:[{type:'text',text:'follow'}]}]});
  const page=await call('history');
  await new Promise(resolve=>setImmediate(resolve));
  for(const data of [page,(await call('list')).rows[0],await call('history')]) {
    assert.equal(data.origin,'phone');
    assert.equal(data.runningSince,undefined);
  }
});

test('desktop Codex keeps all operation anchors on both sides of the history boundary',async t=>{
  const {call,turns}=fixture(t);
  turns.push({id:'tasks',status:'completed',startedAt:100,completedAt:201,itemsView:'full',
    items:Array.from({length:95},(_,i)=>[
      {type:'agentMessage',id:'message-'+i,text:'checking '+i},
      {type:'commandExecution',id:'read-'+i,status:i===79?'failed':'completed',
        command:'do-not-echo',commandActions:[{type:'read',path:'hidden-source'}],aggregatedOutput:'hidden-result'},
    ]).flat()});
  const page=await call('history');
  assert.equal(page.rows.length,48);
  assert.deepEqual(page.steps.map(s=>s.seq),page.rows.map(row=>row.seq));
  assert.equal(page.steps[79-47].text,'读取失败');
  assert.equal(page.steps.at(-1).text,'读取了文件');
  assert.doesNotMatch(JSON.stringify(page),/do-not-echo|hidden-source|hidden-result/);
  const previous=await call('history',{before:page.oldest});
  assert.equal(previous.steps.length,47);
  assert.deepEqual(previous.steps.map(s=>s.seq),previous.rows.map(row=>row.seq));
  assert.ok(previous.steps.at(-1).seq < page.oldest);
  const reread=await call('history',{ifPage:page.pageKey});
  assert.equal(reread.rows,null);
  assert.deepEqual(reread.steps,page.steps);
});

const {island}=require('../desktop/workbench.cjs');
test('island only projects active Codex metadata without history, session text or subscriptions',async t=>{
  const {ctx,rt,id,tid,owners,calls}=fixture(t);
  assert.deepEqual(await island(ctx,'codex'),{ok:true,tasks:[],ended:[]});
  const row=rt.catalog.rows.get(tid);
  row.title='private-title';
  owners.set(tid,{turnId:'active',activity:{type:'commandExecution',command:'private-command',action:'read'}});
  const before=calls.length;
  rt.asyncQuestions.watch=()=>assert.fail('island must not subscribe to conversations');
  const result=await island(ctx,'codex');
  assert.deepEqual(result,{ok:true,tasks:[{id,running:true,waiting:false,status:'正在读取文件',started:0}],ended:[]});
  assert.equal(calls.length,before);
  owners.clear();
  assert.deepEqual(await island(ctx,'codex'),{ok:true,tasks:[],ended:[]});
  rt.desktop.status=async()=>({owners,failed:true});
  assert.deepEqual(await island(ctx,'codex'),{ok:false});
  assert.deepEqual(await island(ctx,'invalid'),{ok:false});
});

for (const [status,expected] of [['completed','completed'],['interrupted','incomplete'],['failed','failed']]) {
  test('island reports only the observed turn outcome: '+status,async t=>{
    const {ctx,call,id,notify}=fixture(t);
    await call('send',{mode:'start',text:'private prompt'});
    const active=await island(ctx,'codex');
    assert.deepEqual(active.tasks,[{id,running:true,waiting:false,status:'正在工作',started:1000000}]);
    notify('item/completed',{item:{type:'agentMessage',id:'a',text:'private answer'}});
    const endedAt=Date.now();
    notify('turn/completed',{turn:{id:'working',status,completedAt:endedAt/1000}});
    const end=await island(ctx,'codex');
    assert.deepEqual(end.tasks,[]);
    assert.equal(end.ended.length,1);
    assert.equal(end.ended[0].status,expected);
    assert.equal(end.ended[0].id,id);
    assert.ok(Math.abs(end.ended[0].endedAt-endedAt)<2);
    assert.deepEqual(await island(ctx,'codex'),end);
    assert.doesNotMatch(JSON.stringify(end),/private/);
  });
}

test('island uses the existing Harness list, coalesces readers and never turns errors into idle',async t=>{
  const ctx={}, pipe=require('../lib/mobile/desktop-pipe.js');
  const since=Date.now()-17000;
  const mock=t.mock.method(pipe,'forward',async request=>{
    assert.equal(request.op,'list');
    if (request.ifList==='r1') return {unchanged:true,listKey:'r1'};
    return {listKey:'r1',rows:[
      {id:'dsh:one',title:'private',status:'custom prompt',running:true,waiting:false,runningSince:since},
      {id:'dsh:two',title:'private',workspace:'private',running:false,waiting:true},
      {id:'dsh:three',title:'private',running:false,waiting:false}
    ]};
  });
  const reads=await Promise.all(Array.from({length:8},()=>island(ctx,'deepseek')));
  assert.equal(mock.mock.callCount(),1);
  assert.deepEqual(reads[0],{ok:true,tasks:[
    {id:'dsh:one',running:true,waiting:false,status:'正在工作',started:since},
    {id:'dsh:two',running:false,waiting:true,status:'等待确认',started:0}
  ],ended:[]});
  assert.deepEqual(await island(ctx,'deepseek'),reads[0]);
  assert.equal(mock.mock.calls[1].arguments[0].ifList,'r1');
  mock.mock.mockImplementation(async()=>{ throw Error('private'); });
  assert.deepEqual(await island(ctx,'deepseek'),{ok:false});
  mock.mock.mockImplementation(async()=>({rows:[{id:'dsh:old',running:true,waiting:false}]}));
  assert.equal((await island(ctx,'deepseek')).tasks[0].started,0);
});

test('island preserves a pending question without exposing it or touching the conversation',async t=>{
  const {ctx,ask,call,id,calls}=fixture(t);
  await call('send',{mode:'start',text:'private request'});
  const answer=ask('item/tool/requestUserInput',{questions:[{id:'where',question:'private question?',options:[{label:'private choice'}]}]});
  const count=calls.length;
  const state=await island(ctx,'codex');
  assert.deepEqual(state.tasks,[{id,running:true,waiting:true,status:'等待确认',started:1000000}]);
  assert.ok(calls.slice(count).every(([name])=>['thread/list','project/list'].includes(name)));
  const {rpcId}=(await call('history')).cards[0];
  await call('answer',{rpcId,answers:[{id:'where',selected:['private choice']}]});
  await answer;
  assert.equal((await island(ctx,'codex')).tasks[0].waiting,false);
});

test('island reads a legacy Harness list over a private test pipe and does not call history',async t=>{
  const pipe=require('../lib/mobile/desktop-pipe.js');
  const dir=fs.mkdtempSync(path.join(base,'island-pipe-'));
  const forward=pipe.forward;
  t.mock.method(pipe,'forward',request=>forward(request,dir));
  const seen=[];
  const release=pipe.listen({},dir,async (_,request)=>{
    seen.push(request.op);
    return {rows:[{id:'dsh:test',title:'private text',running:true,waiting:false}]};
  });
  try {
    const file=path.join(dir,'local.json');
    for (let i=0;i<150 && !fs.existsSync(file);i++) await new Promise(resolve=>setTimeout(resolve,20));
    assert.ok(fs.existsSync(file));
    assert.deepEqual(await island({},'deepseek'),{ok:true,tasks:[
      {id:'dsh:test',waiting:false,running:true,status:'正在工作',started:0}
    ],ended:[]});
    assert.deepEqual(seen,['list']);
  } finally {release();}
  assert.deepEqual(await island({},'deepseek'),{ok:false});
});
