'use strict';
// Only in-process mock host calls and temporary SQLite stores.
const {test,after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {randomUUID} = require('node:crypto');
const parent = fs.realpathSync.native(os.tmpdir());
const base = fs.mkdtempSync(path.join(parent,'pilot-desktop-harness-test-'));
process.env.CODEEX_HOME = process.env.CODEX_HOME = base;
process.env.DSH_HOME = path.join(base,'data');
fs.mkdirSync(process.env.DSH_HOME);
process.env.DEVICE_CREDENTIALS_FILE = path.join(process.env.DSH_HOME,'relay-device-credentials.json');
after(async () => {
  assert.equal(path.dirname(base),parent);
  assert.match(path.basename(base),/^pilot-desktop-harness-test-[\w-]+$/);
  await fs.promises.rm(base,{recursive:true,maxRetries:5,retryDelay:100});
});

const {dispatchHarness} = require('../lib/mobile/desktop-harness.js');
const {install} = require('../lib/mobile/pilot-sync.js');
const approvals = require('../lib/mobile/approvals.js');
const questions = require('../lib/mobile/questions.js');

function fixture(t) {
  const raw={sessionId:'s1',running:false,updatedAt:1234,projections:{values:{title:'演示'}}};
  const events=[
    {seq:1,type:'turn/start',time:100,data:{turn:1}},
    {seq:2,type:'user/message',time:101,data:{content:[{type:'text',text:'first question'}]}},
    {seq:3,type:'assistant/message',time:102,data:{content:[{type:'text',text:'answer'}]}},
  ];
  const calls=[],handlers={
    list:()=>({items:[raw,{sessionId:'s2'},{sessionId:'hidden'},{sessionId:'archived',archived:true},
      {sessionId:'child',parentSessionId:raw.sessionId},{sessionId:'sub',origin:'subagent'},{sessionId:'codex-'+randomUUID()}]}),
    history:()=>({events,hasMore:false}),
    create:()=>({sessionId:'new'}),
    search:()=>({items:[{sessionId:'s2'},{sessionId:'hidden'}]}),
    models:()=>({current:{provider:'vendor',model:'m'},groups:[{id:'vendor',name:'Vendor',
      models:[{id:'m',name:'Main',reasoning:{efforts:[{id:'high',name:'高'}]}}]}]}),
    selectModel:()=>({}),prompt:()=>({}),cancel:()=>({}),updateQueue:()=>({}),rename:()=>({}),
    'workspace.list':()=>({items:[{workspaceId:'w1',title:'演示目录',path:base,sessionIds:['s1']}],archivedSessionIds:['hidden']}),
    'workspace.create':({path})=>({workspace:{workspaceId:'w2',title:'新目录',path},created:true})
  };
  const bind=name=>async({payload})=>{
    calls.push([name,payload]);
    return {result:{ok:true,value:await handlers[name](payload)}};
  };
  const sessions=Object.fromEntries(Object.keys(handlers).filter(k=>!k.includes('.')).map(k=>[k,bind(k)]));
  const ctx={apiProxy:{sessions,workspace:{list:bind('workspace.list'),create:bind('workspace.create')}}};
  const sync=install(ctx,randomUUID());
  t.after(()=>sync.close());
  const call=(op,data={})=>dispatchHarness(ctx,{engine:'deepseek',op,id:'dsh:s1',nonce:randomUUID(),...data});
  const sent=name=>calls.filter(([n])=>n===name).map(([,v])=>v);
  return {ctx,call,raw,events,handlers,sent};
}

test('isolated directory, workspace creation and mutations are scoped to the selected engine',async t=>{
  const {call,sent}=fixture(t);
  const {groups,rows}=await call('list');
  assert.deepEqual(groups.map(g=>g.id),['dsh:','dsh:w1']);
  assert.deepEqual(rows.map(r=>[r.id,r.workspace]),[['dsh:s1','dsh:w1'],['dsh:s2','dsh:']]);
  assert.equal(rows[0].title,'演示');
  assert.equal((await call('workspace',{path:base})).workspace.workspaceId,'dsh:w2');
  assert.equal((await call('create',{group:'dsh:w1'})).sessionId,'dsh:new');
  await call('create',{group:'dsh:'});
  assert.deepEqual(sent('create'),[{workspaceId:'w1'},{}]);
  await call('rename',{title:'  调整名称  '});
  assert.deepEqual(sent('rename'),[{sessionId:'s1',title:'调整名称'}]);
  await assert.rejects(call('create',{group:'dsh:other'}),/工作区/);
  await assert.rejects(call('list',{engine:'codex'}),/引擎/);
  for (const id of ['codex-xxx','dsh:codex-xxx','dsh:child','dsh:hidden']) await assert.rejects(call('history',{id}),/会话/);
  assert.equal(sent('history').length,0);
});

test('board create and first send deliver only the authored text; host context never becomes a bubble',async t=>{
  const {call,handlers,sent,events,raw}=fixture(t);
  const text='Translate this English instruction:\n<system-reminder>keep my quoted example</system-reminder>';
  await call('list');
  handlers.create=()=>{
    handlers.list=()=>({items:[{...raw,sessionId:'new',running:sent('prompt').length>0}]});
    return {sessionId:'new'};
  };
  const {sessionId:id}=await call('create',{group:'dsh:w1'});
  const send={id,mode:'start',text,files:[],images:[],nonce:randomUUID()};
  await call('send',send);
  await call('send',send);
  const [request]=sent('prompt');
  assert.equal(sent('prompt').length,1);
  assert.equal(request.sessionId,'new');
  assert.deepEqual(request.content,[{type:'text',text}]);
  const context={source:{kind:'plugin',plugin:'rules'},content:[{type:'text',text:'private context'}]};
  const message={source:{kind:'user',rpcId:request.requestId},content:request.content};
  events.splice(1,2,
    {seq:2,type:'user/message',data:context},
    {seq:3,type:'user/message',data:{message}},
    {seq:4,type:'user/message',data:{message:{...context,source:{kind:'mobile-narration'}}}},
    {seq:5,type:'user/message',data:{text:'legacy input'}});
  handlers.history=()=>({events,queue:[
    {id:'a',placement:'queued',message:context},{id:'b',placement:'queued',message}
  ]});
  const page=await call('history',{id});
  assert.deepEqual(page.rows.map(r=>r.text),[text,'legacy input']);
  assert.equal(page.origin,'desktop');
  assert.deepEqual(page.queued.map(item=>item.id),['b']);
  assert.deepEqual((await call('cache',{id})).rows,page.rows);
  assert.deepEqual((await call('history',{id,before:4})).rows.map(r=>r.text),[text]);
  handlers.search=()=>({items:[]});
  assert.deepEqual(await call('search',{text:'private context'}),[]);
});

test('old projected host user rows are rebuilt without touching Codex or the host transcript',()=>{
  const {PilotStore}=require('../lib/mobile/pilot-sync.js');
  const file=path.join(base,'migration.sqlite');
  const events=[{type:'user/message',seq:1,data:{text:'real input'}},
    {type:'user/message',seq:2,data:{text:'hidden context',source:{kind:'plugin'}}}];
  const prior=new PilotStore(file);
  prior.history('chat',events);
  prior.history('codex-abc',[events[0]]);
  prior.saveMessages('chat',[{seq:2,time:0,role:'user',text:'old unclassified',files:'[]',tools:'{}'}]);
  prior.db.exec('PRAGMA user_version=2');
  prior.close();
  const next=new PilotStore(file);
  try {
    const rows=()=>next.sql('SELECT text FROM messages WHERE id=?').all('chat').map(r=>r.text);
    assert.deepEqual(rows(),[]);
    assert.equal(next.sql('SELECT text FROM messages WHERE id=?').get('codex-abc').text,'real input');
    next.history('chat',events);
    assert.deepEqual(rows(),['real input']);
    assert.equal(events[1].data.text,'hidden context');
  } finally {next.close();}
});

test('tool blocks and call events share one step, respect result IDs, and never include private bodies',async t=>{
  const {call,events,raw}=fixture(t);
  raw.running=true;
  const block=(id,name)=>({type:'tool-call',id,name,arguments:'private command'});
  const result=(seq,id,value)=>({seq,type:'tool/result',data:{message:{source:{callId:id},
    content:[{type:'text',text:'private output'}]},...value}});
  events.splice(2,1,
    {seq:3,type:'assistant/message',data:{message:{content:[{type:'text',text:'work'},block('a','read'),block('b','edit')]}}},
    {seq:4,type:'tool/call',data:{callId:'a',name:'read'}},
    {seq:5,type:'tool/call',data:{callId:'c',name:'pwsh'}},
    result(6,'b',{error:{code:'failed'}}),result(7,'a'),
    {seq:8,type:'assistant/message',data:{content:[block('d','web_search')] }},
    result(9,'d',{error:{code:'ABORTED'}}));
  const page=await call('history');
  assert.deepEqual(page.steps,[
    {seq:3,text:'读取文件',state:'done'},{seq:3,text:'编辑文件',state:'error'},
    {seq:5,text:'运行 PowerShell',state:'running'},{seq:8,text:'搜索网页',state:'stopped'}]);
  assert.equal(page.activity,'运行 PowerShell');
  assert.deepEqual(page.rows.at(-1).tools,{read:1,edit:1});
  assert.doesNotMatch(JSON.stringify(page),/private/);
  events.push(result(10,'c',{message:{source:{callId:'c'},content:[{isError:true,content:[]}]}}));
  raw.updatedAt++;
  const next=await call('history',{ifPage:page.pageKey,refresh:true});
  assert.equal(next.steps[2].state,'error');
  assert.notEqual(next.pageKey,page.pageKey);
  // Some providers recycle call IDs in a later turn.
  events.push({seq:11,type:'turn/end',data:{turn:1}},
    {seq:12,type:'turn/start',data:{turn:2}},
    {seq:13,type:'tool/call',data:{callId:'a',name:'edit'}});
  raw.updatedAt++;
  const another=await call('history',{refresh:true});
  assert.equal(another.steps[0].state,'done');
  assert.deepEqual(another.steps.at(-1),{seq:13,text:'编辑文件',state:'running'});
});

test('operation history is complete across the 48-row boundary and is not capped at 18',async t=>{
  const {call,events}=fixture(t);
  events.length=0;
  for(let i=0;i<56;i++) {
    events.push({seq:i*2+1,type:'user/message',data:{text:'task '+i}});
    events.push({seq:i*2+2,type:'tool/call',data:{callId:'c'+i,name:'read'}});
  }
  const page=await call('history');
  const previous=await call('history',{before:page.oldest});
  assert.equal(page.rows.length,48);
  assert.equal(page.steps.length,48);
  assert.equal(previous.steps.length,8);
  assert.deepEqual([...previous.steps,...page.steps].map(s=>s.seq),Array.from({length:56},(_,i)=>i*2+2));
});

test('snapshots, scrollback, search and SQLite cache respect visibility and rollback',async t=>{
  const {call,events,raw,sent,handlers}=fixture(t);
  const page=await call('history');
  assert.deepEqual(page.rows.map(r=>r.text),['first question','answer']);
  assert.equal((await call('history',{ifPage:page.pageKey})).rows,null);
  assert.equal(sent('history').length,1);
  assert.deepEqual((await call('cache')).rows,page.rows);
  assert.deepEqual((await call('history',{before:3})).rows.map(r=>r.seq),[2]);
  assert.equal(sent('history').at(-1).beforeSeq,3);
  assert.deepEqual((await call('search',{text:'match'})).map(r=>r.id),['dsh:s2']);
  handlers.search=()=>{throw new Error('unsupported')};
  assert.deepEqual((await call('search',{text:'question'})).map(r=>r.id),['dsh:s1']);
  events[2].data.content[0].text='revision';
  raw.updatedAt++;
  const next=await call('history',{refresh:true,ifPage:page.pageKey});
  assert.notEqual(next.version,page.version);
  assert.equal((await call('cache')).rows.at(-1).text,'revision');
});

test('model selection, native image blocks, local path references and nonce binding',async t=>{
  const {call,sent}=fixture(t);
  const options=await call('options'),model=options.groups[0].models[0].id;
  assert.equal(options.current.model,model);
  assert.equal(options.capabilities.permission,false);
  await assert.rejects(call('permission'),/权限/);
  await assert.rejects(call('send',{mode:'start',model:'foreign',text:'hello'}),/模型/);
  const filename=path.join(base,'文档.md');
  fs.writeFileSync(filename,'body');
  const files=[{name:path.basename(filename),path:filename,size:4}];
  const image='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/a+kAAAAASUVORK5CYII=';
  const data={mode:'start',text:'read',images:[image,image],files,nonce:randomUUID(),model,effort:'high'};
  const [a,b]=await Promise.all([call('send',data),call('send',{...data,serial:1})]);
  assert.deepEqual(a,b);
  assert.equal(a.delivery,'received');
  await assert.rejects(call('send',{...data,text:'other'}),/操作编号/);
  assert.deepEqual(sent('selectModel'),[{sessionId:'s1',provider:'vendor',model:'m',reasoningEffort:'high'}]);
  assert.equal(sent('prompt').length,1);
  const prompt=sent('prompt')[0];
  assert.equal(prompt.sessionId,'s1');
  assert.deepEqual(prompt.content.map(c=>c.type),['text','image','image']);
  assert.ok(prompt.content[0].text.includes(filename));
  assert.ok(!prompt.content[0].text.includes('body'));
});

test('queue, steer, stop and cancellation guard live turns and reject stale input',async t=>{
  const {call,raw,events,sent}=fixture(t);
  raw.running=true;
  const {turn}=await call('history');
  assert.equal(turn,'dsh:turn:1');
  await assert.rejects(call('send',{mode:'start',text:'new'}),/任务已开始/);
  await call('send',{mode:'queue',turn,text:'later'});
  await call('send',{mode:'steer',turn,text:'now'});
  await call('dequeue',{itemId:'queued-id'});
  await call('stop',{turn});
  assert.deepEqual(sent('updateQueue'),[{sessionId:'s1',itemId:'queued-id',action:{kind:'remove'}}]);
  events.push({seq:4,type:'turn/start',data:{turn:2}});
  await assert.rejects(call('send',{mode:'steer',turn,text:'stale'}),/回合/);
  await assert.rejects(call('stop',{turn}),/回合/);
  assert.deepEqual(sent('prompt').map(p=>p.mode),['queue','steer']);
  assert.deepEqual(sent('cancel'),[{sessionId:'s1'}]);
});

test('approval and questions are shared with the mobile bridge and disappear after answering',async t=>{
  const {call}=fixture(t);
  const ctrl=new AbortController();
  t.after(()=>ctrl.abort());
  const approval=approvals.requestExternalApproval('s1',{signal:ctrl.signal,toolName:'read',reason:'test'});
  const question=questions.requestExternalAnswers('s1',{signal:ctrl.signal,
    questions:[{id:'q',question:'Which?',options:[{label:'One'},{label:'Two'}]}]});
  assert.equal((await call('list')).rows[0].waiting,true);
  const {cards}=await call('history');
  assert.equal(cards.length,2);
  const a=cards.find(c=>c.approvalId), q=cards.find(c=>c.questions);
  assert.equal(a.sessionId,'dsh:s1');
  await assert.rejects(call('answer',{rpcId:a.rpcId,outcome:'allowed-always'}),/本次/);
  await call('answer',{rpcId:a.rpcId,outcome:'rejected'});
  assert.equal((await approval).outcome,'rejected');
  const answers=[{id:'q',selected:['One']}];
  await call('answer',{rpcId:q.rpcId,answers});
  assert.deepEqual((await question).answers,answers);
  assert.equal((await call('history')).cards.length,0);
  await assert.rejects(call('answer',{rpcId:q.rpcId,answers}),/过期/);
});

test('live text and queue belong to the requested conversation',async t=>{
  const {ctx,raw,call}=fixture(t);
  raw.running=true;
  ctx.apiProxy.events={async *mux({payload:{sessionId}},signal){
    const items=[{id:'item',placement:'queued',message:{content:[{type:'text',text:'then'}]}}];
    yield {payload:{type:'session/queue',sessionId,items}};
    for (const [id,text] of [['other','ignore'],[sessionId,'hello']]) {
      const event={type:'assistant/chunk',data:{chunk:{type:'text-delta',text}}};
      yield {payload:{type:'session/event',sessionId:id,event}};
    }
    await new Promise(resolve=>signal.addEventListener('abort',resolve,{once:true}));
  }};
  await call('history');
  await new Promise(resolve=>setImmediate(resolve));
  const next=await call('history');
  assert.equal(next.live,'hello');
  assert.equal(next.queued[0].message.content[0].text,'then');
});

test('opening multiple panes reuses one catalog and checks the selected turn again after model changes',async t=>{
  const {call,sent,raw,handlers,events}=fixture(t);
  raw.running=true;
  const [page,options]=await Promise.all([call('history'),call('options'),call('cache'),call('list')]);
  assert.equal(sent('list').length,1);
  assert.equal(sent('workspace.list').length,1);
  handlers.selectModel=()=>{events.push({seq:4,type:'turn/start',data:{turn:3}});return {}};
  await assert.rejects(call('send',{mode:'queue',turn:page.turn,text:'old',model:options.current.model}),/回合/);
  assert.equal(sent('prompt').length,0);
});

test('local IPC routes to the right harness and rejects wrong engines and expired endpoints',async t=>{
  const {ctx,sent}=fixture(t);
  const {listen,forward}=require('../lib/mobile/desktop-pipe.js');
  const dir=fs.mkdtempSync(path.join(base,'pipe-'));
  const file=path.join(dir,'local.json');
  const release=listen(ctx,dir);
  const ask=(op,body={})=>forward({engine:'deepseek',op,id:'dsh:s1',nonce:randomUUID(),...body},dir);
  try {
    for (let i=0;i<200 && !fs.existsSync(file);i++) await new Promise(resolve=>setTimeout(resolve,20));
    assert.ok(fs.existsSync(file));
    const list=await ask('list');
    assert.equal(list.rows[0].id,'dsh:s1');
    await assert.rejects(ask('list',{engine:'codex'}));
    await assert.rejects(ask('send',{id:'codex-other',text:'wrong',mode:'start'}));
    assert.equal(sent('prompt').length,0);
    assert.equal((await ask('send',{text:'hello',mode:'start'})).delivery,'received');
    assert.equal(sent('prompt').length,1);
  } finally {release();}
  assert.equal(fs.existsSync(file),false);
  await assert.rejects(ask('list'));
});

test('conditional directory follows mutable host summaries, group changes and archiving',async t=>{
  const {call,raw,handlers}=fixture(t);
  const first=await call('list');
  const probe=data=>call('list',{ifList:data.listKey,refresh:true});
  assert.deepEqual(await probe(first),{listKey:first.listKey,unchanged:true});
  raw.pendingInteraction='question';
  const pending=await probe(first);
  assert.ok(pending.rows[0].waiting);
  raw.running=true;
  raw.projections.values.title='changed';
  const changed=await probe(pending);
  assert.equal(changed.rows[0].title,'changed');
  assert.equal(changed.rows[0].running,true);
  handlers['workspace.list']=()=>({items:[{workspaceId:'w1',title:'other',sessionIds:['s1']}],archivedSessionIds:['hidden']});
  const named=await probe(changed);
  assert.equal(named.groups[1].name,'other');
  raw.archived=true;
  assert.equal((await probe(named)).rows.some(r=>r.id==='dsh:s1'),false);
});

test('slower stale snapshots do not replace a newer response in memory or SQLite',async t=>{
  const {call,raw,handlers}=fixture(t);
  let release,signal;
  const started=new Promise(resolve=>{signal=resolve;});
  const old=new Promise(resolve=>{release=resolve;});
  const history=handlers.history;
  handlers.history=()=>{signal();return old};
  const first=call('history');
  await started;
  raw.updatedAt++;
  handlers.history=history;
  const fresh=await call('history',{refresh:true});
  release({events:[{seq:1,type:'assistant/message',data:{text:'obsolete'}}]});
  assert.equal((await first).pageKey,fresh.pageKey);
  assert.deepEqual((await call('cache')).rows,fresh.rows);
});

test('active turn evidence follows the first real user, not a steer or a previous page',async t=>{
  const {raw,call,events,sent}=fixture(t);
  raw.running=true;
  events[0].time=1700000000000;
  events[1].data.source={kind:'user',rpcId:'mobile:desktop-'+randomUUID()};
  events.push({seq:4,type:'user/message',data:{source:{kind:'user',rpcId:'mobile:phone'}}});
  const first=await call('list');
  const page=await call('history');
  const latest=await call('list',{ifList:first.listKey});
  for (const row of [latest.rows[0],page,await call('history',{before:3})]) {
    assert.equal(row.origin,'desktop');
    assert.equal(row.runningSince,1700000000000);
  }
  assert.equal((await call('list',{ifList:latest.listKey})).unchanged,true);
  events.push({seq:5,type:'turn/end',data:{turn:1}},
    {seq:6,time:1700000012345,type:'turn/start',data:{turn:2}},
    {seq:7,type:'user/message',data:{message:{source:{kind:'user',rpcId:'mobile:phone'}}}});
  raw.updatedAt++;
  const next=await call('history',{refresh:true});
  assert.equal(next.origin,'phone');
  assert.equal(next.runningSince,1700000012345);
  assert.equal((await call('list',{ifList:latest.listKey})).rows[0].origin,'phone');
  raw.running=false;
  await call('list',{refresh:true});
  const idle=await call('history');
  assert.equal(idle.origin,undefined);
  assert.equal(idle.runningSince,undefined);
  assert.equal(sent('history').length,4);
});

test('Harness never infers a timer from updatedAt or an initiator from a partial history',async t=>{
  const {raw,call,events}=fixture(t);
  raw.running=true;
  events.splice(0,events.length,{seq:900,type:'assistant/message',data:{turn:20,text:'reply'}},
    {seq:901,type:'user/message',data:{source:{kind:'user',rpcId:'mobile:phone'}}});
  const page=await call('history');
  assert.equal(page.runningSince,undefined);
  assert.equal(page.origin,undefined);
});

test('unopened running Harness sessions use at most one small head lookup per active interval',async t=>{
  const {raw,call,events,sent}=fixture(t);
  raw.running=true;
  events[1].data.source={kind:'user',rpcId:'mobile:first'};
  const list=await call('list');
  await new Promise(resolve=>setTimeout(resolve,1300));
  const refreshed=await call('list',{ifList:list.listKey});
  assert.equal(refreshed.rows[0].origin,'phone');
  assert.equal(refreshed.rows[0].runningSince,events[0].time);
  for(let i=0;i<3;i++) await call('list',{refresh:true});
  assert.deepEqual(sent('history'),[{sessionId:'s1',maxMessages:32}]);
});

test('Harness preserves an active summary clock if the history page starts mid-turn',async t=>{
  const {raw,call,events}=fixture(t);
  raw.running=true;
  raw.runningSince=1700000000000;
  events.splice(0,events.length,{seq:300,type:'assistant/message',data:{turn:12,text:'reply'}});
  const list=await call('list');
  const page=await call('history');
  assert.equal(list.rows[0].runningSince,raw.runningSince);
  assert.equal(page.runningSince,raw.runningSince);
  assert.equal(page.origin,undefined);
  const latest=await call('list');
  assert.equal(latest.rows[0].runningSince,raw.runningSince);
  assert.equal((await call('list',{ifList:latest.listKey})).unchanged,true);
});
