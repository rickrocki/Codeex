'use strict';
// A second, in-memory session provider inside the isolated test desktop. Only
// the desktop adapter is simulated; pairing, request validation, projection,
// routing and dispatch run through the production mobile endpoints.
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
function install(ctx, home) {
  if (!fs.existsSync(path.join(home,'interop-test'))) throw Error('Temporary home required');
  const ok = value => ({ result: { ok: true, value } });
  const proxy = ctx.get('apiProxy');
  const folder = path.join(home,'notes');
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder,'notes.md'),'# 报告\n\n这是隔离的测试文件。');
  const workspaceId = 'notes';
  const sessions = new Map();
  const archive = new Set();
  const pins = new Set();
  const selected = { provider:'deepseek', model:'deepseek-chat' };
  function create(label,id = randomUUID()) {
    const row = { sessionId:id, workspaceId, title:label, projections:{values:{title:label}},
      updatedAt:Date.now(), createdAt:Date.now(), cwd:folder, running:false, archived:false };
    sessions.set(id,{ row, events:[], turns:0, models:{...selected} });
    return row;
  }
  function add(sessionId, text, reply, clientMessageId) {
    const { events, row } = sessions.get(sessionId);
    const turn = ++sessions.get(sessionId).turns;
    const emit = (type,data) => events.push({ type, data, time:Date.now(), seq:events.length+1 });
    emit('turn/start',{ turn });
    emit('user/message',{ id:randomUUID(),role:'user',source:{kind:'user'},clientMessageId,content:[{type:'text',text}] });
    emit('assistant/message',{ turn, step:1, message:{role:'assistant',content:[{type:'text',text:reply}]} });
    emit('turn/end',{ turn, reason:{kind:'completed'} });
    row.updatedAt=Date.now();
    return events;
  }
  create('整理读书笔记','notes-1');
  add('notes-1','整理读书笔记','笔记已整理。');
  if (fs.existsSync(path.join(home,'local-history'))) {
    create('本地会话恢复','session-recovery');
  }
  create('已存档的记录','notes-2');
  add('notes-2','存档测试','保留内容');
  archive.add('notes-2');
  const list = () => [...sessions.values()].map(x => ({...x.row}));
  Object.assign(proxy.workspace,{
    list: async () => ok({ items:[{workspaceId,title:'笔记',path:folder,sessionIds:[...sessions.keys()],
      archivedSessionIds:[...archive],pinnedSessionIds:[...pins]}],archivedSessionIds:[...archive],
      pinnedSessionIds:[...pins] }),
    pinSession: async ({payload:p}) => { pins.add(p.sessionId); return ok({pinnedSessionIds:[...pins]}); },
    unpinSession: async ({payload:p}) => { pins.delete(p.sessionId); return ok({pinnedSessionIds:[...pins]}); },
    archiveSession: async ({payload:p}) => { archive.add(p.sessionId);return ok({}); },
    unarchiveSession: async ({payload:p}) => { archive.delete(p.sessionId);return ok({}); }
  });
  Object.assign(proxy.sessions,{
    list:async()=>ok({items:list()}),
    create:async()=>ok(create('新会话')),
    rename:async({payload:p})=>{
      const row = sessions.get(p.sessionId).row;
      row.title = row.projections.values.title = p.title;
      return ok({title:p.title});
    },
    fork:async({payload:p})=>{
      const prior = sessions.get(p.sessionId);
      const copy = create(prior.row.title + ' 分支');
      sessions.get(copy.sessionId).events = prior.events.filter(row => p.atSeq==null || row.seq<=p.atSeq);
      return ok({sessionId:copy.sessionId});
    },
    history:async({payload:p})=> {
      if (p.sessionId === 'session-recovery') return {result:{ok:false,error:{code:'host-unavailable'}}};
      const rows = sessions.get(p.sessionId)?.events || [];
      const events = rows.filter(r => !p.beforeSeq || r.seq<p.beforeSeq);
      return ok({events,hasMore:false,lastSeq:events.at(-1)?.seq||0});
    },
    search:async({payload:p})=>ok({items:list().filter(x=>x.title.includes(p.query)).map(x=>({sessionId:x.sessionId,snippet:x.title}))}),
    models:async({payload:p})=>ok({ current:sessions.get(p.sessionId)?.models || selected, defaultModel:selected,
      routable:true, routableProviders:['deepseek'], groups:[{id:'deepseek',name:'DeepSeek',models:[
        {id:'deepseek-chat',name:'DeepSeek Chat'},{id:'deepseek-reasoner',name:'DeepSeek Reasoner'}]}] }),
    projections:async()=>ok({values:{
      permissions:{currentValue:'read-only',options:[{value:'read-only',name:'只读'}]},
      planMode:{active:false},tokenUsage:{inputTokens:122,outputTokens:65},
      agentTeam:{enabled:false}
    }}),
    prompt:async({payload:p})=>{
      const text=p.content.map(x=>x.text||'').join('');
      fs.appendFileSync(path.join(home,'dsh-sends.jsonl'),JSON.stringify({text,mode:p.mode,id:p.sessionId,model:sessions.get(p.sessionId).models.model})+'\n');
      add(p.sessionId,text,'已记录：'+text,p.clientMessageId);
      return ok({ accepted:true });
    },
    read:async()=>ok({}),
    follow:async function* (_req,signal) {
      if(signal&&!signal.aborted) await new Promise(done=>signal.addEventListener('abort',done,{once:true}));
    }
  });
  ctx.reflect.provide('typertGateway',{invoke:async({namespace,method,args})=>{
    if(namespace==='session'&&method==='selectModel'){
      const { sessionId,...choice }=args.request;
      sessions.get(sessionId).models=choice;
      return {selected:true};
    }
    if(namespace==='commands'&&method==='list')return [{name:'summary',description:'整理笔记'}];
    if(namespace==='fileReferences')return [{kind:'file',path:'notes.md'}];
    if(namespace==='sessionReferenceResolver')return [{sessionId:'notes-1',mention:'@[笔记](dsh-session:notes-1)',label:'笔记'}];
    throw Error('Unsupported fixture method '+namespace+'.'+method);
  }});
  require('../../lib/mobile/session-cache.js').invalidateSessionList(ctx);
}
async function* frames(request,signal) {
  const {sessionId} = request.payload;
  const frame=(type,fields,rpcId='stream-test')=>({rpcId,payload:{type,sessionId,...fields}});
  const event=(type,data,seq)=>frame('session/event',{event:{type,data,seq,time:Date.now()}});
  if (sessionId === 'session-recovery') {
    // The older plugin can emit a complete turn even when every page read fails.
    const start = Date.now() - 14452;
    const emit = (type,data,seq,ms) => frame('session/event',{event:{type,data,seq,time:start+ms}});
    yield emit('turn/start',{turn:1},5,0);
    yield emit('user/message',{role:'user',source:{kind:'user',rpcId:'mobile:demo'},
      content:[{type:'text',text:'测试提问'}]},10,300);
    yield emit('user/message',{role:'user',source:{kind:'agent-instructions'},
      content:[{type:'text',text:'不显示的内部上下文'}]},11,320);
    yield emit('assistant/message',{turn:1,step:2,message:{role:'assistant',
      content:[{type:'reasoning',text:'内部推理'},{type:'text',text:'已收到完整回复'}]}},57,13000);
    yield emit('step/end',{turn:1,step:2},58,13001);
    yield emit('turn/end',{turn:1,reason:{kind:'completed'}},59,14452);
    if (!signal.aborted) await new Promise(resolve=>signal.addEventListener('abort',resolve,{once:true}));
    return;
  }
  yield frame('session/jobs',{sessionId:'other-session',jobs:[{id:'wrong',label:'隔离',kind:'task',status:'running'}]});
  yield frame('session/jobs',{jobs:[{id:'a1',label:'整理资料',kind:'bash',status:'running',startedAt:Date.now()}]});
  yield frame('session/queue',{items:[{id:'queued',placement:'queued',
    message:{content:[{type:'text',text:'下一条'}]}}]});
  yield frame('session/projection',{values:{goal:{objective:'本周计划',status:'active'}}});
  yield event('turn/start',{turn:2},5);
  yield event('assistant/chunk',{turn:2,step:1,chunk:{type:'text-delta',text:'第一'}});
  yield event('assistant/chunk',{turn:2,step:1,chunk:{type:'text-delta',text:' 步'}});
  yield frame('approval/requested',{approvalId:'ap-qa',description:'只读权限示例'},'request-a');
  yield frame('approval/decided',{approvalId:'ap-qa',approvalRpcId:'request-a'});
  yield frame('session/queue',{items:[]});
  yield frame('session/jobs',{jobs:[]});
  yield event('assistant/message',{turn:2,step:1,message:{role:'assistant',content:[{type:'text',text:'完整答案'}]}},6);
  yield event('turn/end',{turn:2,reason:{kind:'completed'}},7);
  if (!signal.aborted) await new Promise(resolve=>signal.addEventListener('abort',resolve,{once:true}));
}
module.exports={install,frames};
