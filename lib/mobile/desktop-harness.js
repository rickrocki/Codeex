'use strict';
// Invoked exclusively by the current-user desktop pipe inside pilot-harness.
// The private desktop never receives a mobile credential or raw gateway reply.
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const {createHash,randomUUID} = require('node:crypto');
const {callSessions} = require('./rpc.js');
const {unwrap} = require('./envelope.js');
const {listTitle} = require('./history-derive.js');
const {invalidateSessionList,deletedSessionIdsOf} = require('./session-cache.js');
const {safeModelsValue} = require('./session-models.js');
const {promptOnce} = require('./session-send.js');
const {syncOf} = require('./pilot-sync.js');
const {project,userAuthored} = require('./pilot-messages.js');
const {toolResultState} = require('./tool-result-state.js');
const {resultCallId} = require('./turn-facts.js');
const {displayUserText} = require('./codex/history.js');
const {desktopContent} = require('./codex/desktop-files.js');
const {projectName} = require('./codex/projects.js');
const {CodexError} = require('./codex/client.js');
const {isCodex,isWorkspace,idPattern,pilotOrigin} = require('./codex/registry.js');
const approvals = require('./approvals.js'), questions = require('./questions.js');
const {ALL_PERMISSIONS} = require('./permissions.js');

const contexts = new WeakMap();
const caps = {send:true,steer:true,queue:true,stop:true,dequeue:true,files:true,images:true,answer:true,model:true,permission:false};
const prefix = id => 'dsh:'+id;
const valid = id => typeof id==='string' && id && id.length<=512 && !/[\x00-\x1f]/.test(id) && !isCodex(id) && !isWorkspace(id);
const cards = id => [...approvals.desktopCards(id),...questions.desktopCards(id)];
const digest = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
function fail(message) { throw Object.assign(new Error(message),{desktopMessage:message}); }
function native(id) {
  if (typeof id!=='string' || !id.startsWith('dsh:') || !valid(id.slice(4))) fail('请先切换到 DeepSeek 会话。');
  return id.slice(4);
}
function stateOf(ctx) {
  if (!contexts.has(ctx)) contexts.set(ctx,{commands:new Map(),pending:new Map(),views:new Map(),times:new Map(),probing:0});
  return contexts.get(ctx);
}
function result(response) {
  const {value,error}=unwrap(response);
  if (error) {
    if (String(error.code).includes('model')) fail('当前模型不可用，请检查 DeepSeek Harness 的模型设置。');
    if (String(error.code).includes('permission')) fail('权限不足，请在 DeepSeek Harness 中检查权限。');
    fail('DeepSeek Harness 操作未确认，请刷新后核对。');
  }
  return value;
}
const rpc = async (ctx,method,payload={},options) =>
  result(await callSessions(ctx,method,payload,'pilot-desktop',undefined,options));
const workspace = async (ctx,method,payload={}) => result(await ctx.apiProxy.workspace[method]({
  method:'workspace.'+method,rpcId:'pilot-desktop',payload
}));
const asList = value => {
  const items=Array.isArray(value)?value:value?.items;
  if (!Array.isArray(items)) fail('无法获取 DeepSeek Harness 目录，请稍后刷新。');
  return items;
};
function millis(time) {
  const n=Number(time)||Date.parse(time);
  return Number.isFinite(n)?(n<100000000000?n*1000:n):0;
}
function invalidateDirectory(s) {
  s.index=null;
  s.read=null;
}
async function directory(ctx,fresh=false) {
  const s=stateOf(ctx);
  if (!fresh && s.index && Date.now()-s.index.at<1300) return s.index;
  if (!fresh && s.read) return s.read;
  // Opening several panes fans out to cache, options and history. Share a read,
  // but never let an old response repopulate the catalog after a mutation.
  const read=s.read=readDirectory(ctx,fresh,s.index);
  try {
    const index=await read;
    if (s.read===read) {
      s.index=index;
      for (const [id,entry] of s.times) {
        const row=index.rows.get(id);
        const view=s.views.get(id);
        if (!row?.running) {
          s.times.delete(id);
          if (view) view.dirty++;
        } else if (entry.time!==undefined && entry.time!==row.time) {
          // Without a turn id, an updated summary cannot prove continuity.
          if (view) entry.pending=true;
          else s.times.delete(id);
        }
      }
    }
    return index;
  } finally {
    if (s.read===read) s.read=null;
  }
}
async function readDirectory(ctx,fresh,previous) {
  const [projects,summaries]=await Promise.all([workspace(ctx,'list'),rpc(ctx,'list',{},{fresh})]);
  const assigned=new Map(), groups=new Map(), rows=new Map();
  for (const group of asList(projects)) {
    if (!valid(group?.workspaceId)) continue;
    groups.set(group.workspaceId,{id:prefix(group.workspaceId),name:group.title||group.name||'工作区',path:group.path||''});
    for (const id of group.sessionIds||[]) assigned.set(id,group.workspaceId);
  }
  const archived=new Set(projects.archivedSessionIds||[]), deleted=deletedSessionIdsOf(ctx);
  // Compare immutable display fields while walking the host response once.
  // The host may reuse and mutate its own raw summary objects.
  let same=!!previous && groups.size===previous.groups.size;
  if (same) {
    const prior=previous.groups.values();
    for (const g of groups.values()) {
      const old=prior.next().value;
      if (old.id!==g.id || old.name!==g.name || old.path!==g.path) {same=false;break;}
    }
  }
  const prior=previous?.rows.values(), active=[];
  for (const row of asList(summaries)) {
    const id=row?.sessionId;
    if (!valid(id) || row.archived || row.parentSessionId || row.origin==='subagent' || archived.has(id) || deleted.has(id)) continue;
    const group=assigned.get(id) || row.workspaceId;
    const item={raw:row,id:prefix(id),title:row.title||listTitle(row)||'新对话',waiting:!!(row.pendingInteraction||row.pendingCard),
      workspace:groups.get(group)?.id||'dsh:',time:millis(row.updatedAt),running:!!row.running};
    rows.set(id,item);
    if (item.running) active.push(item);
    if (same) {
      const old=prior.next().value;
      same=old?.id===item.id && old.title===item.title && old.workspace===item.workspace &&
        old.time===item.time && old.running===item.running && old.waiting===item.waiting;
    }
  }
  return {rows,groups,active,at:Date.now(),key:same && previous.rows.size===rows.size?previous.key:randomUUID()};
}
function list(ctx,state,index,request) {
  const timing=[];
  for (const row of index.active) {
    observeStart(ctx,row);
    const info=state.times.get(row.raw.sessionId);
    info.time=row.time;
    if (!info.pending && (info.turn || info.runningSince || info.origin)) timing.push([row.id,info.turn,info.runningSince,info.origin]);
  }
  const pending=new Set([...approvals.desktopPending(),...questions.desktopPending()]);
  const queued=[];
  for (const [id,view] of state.views) if (view.queued.length) queued.push([id,view.queued.length]);
  const dynamic=JSON.stringify([index.key,[...pending],queued,timing]);
  const listKey=dynamic===state.list?.dynamic?state.list.listKey:randomUUID();
  state.list={dynamic,listKey};
  if (request.ifList===listKey) return {listKey,unchanged:true};
  const rows=[];
  for (const {raw,id,title,workspace,time,running,waiting} of index.rows.values()) {
    const entry=running && state.times.get(raw.sessionId);
    const info=!entry?.pending && entry;
    rows.push({id,title,workspace,time,running,missing:false,
      ...(info?.origin?{origin:info.origin}:{}),...(info?.runningSince?{runningSince:info.runningSince}:{}),
      waiting:waiting||pending.has(raw.sessionId),
      queued:state.views.get(raw.sessionId)?.queued.length||0,status:running?'正在工作':''});
  }
  return {listKey,groups:[{id:'dsh:',name:'默认工作区',path:''},...index.groups.values()],
    rows:rows.sort((a,b)=>b.time-a.time)};
}
function availableCards(row) {
  const id=row.raw.sessionId, list=cards(id);
  const pending=row.raw.pendingCard;
  if (pending?.rpcId && !list.some(c=>c.rpcId===pending.rpcId) && (pending.questions||pending.approvalId)) list.push(pending);
  return list.map(c=>({sessionId:row.id,rpcId:c.rpcId,type:c.type,questions:c.questions,
    approvalId:c.approvalId,toolName:c.toolName,reason:c.reason,command:c.command,fact:c.fact}));
}
async function answer(ctx,row,request) {
  const sessionId=row.raw.sessionId, card=availableCards(row).find(c=>c.rpcId===request.rpcId);
  if (!card) fail('问题已处理或已过期，请刷新会话。');
  const approval=!!card.approvalId;
  if (approval && !['allowed-once','rejected'].includes(request.outcome)) fail('请选择本次操作。');
  const req={headers:{},__dshRecord:{permissions:[...ALL_PERMISSIONS]},body:{sessionId,rpcId:card.rpcId,
    approvalId:card.approvalId,outcome:request.outcome,answer:{answers:request.answers}}};
  let response;
  const res={setHeader(){},writeHead(){},end(data){response=JSON.parse(String(data));}};
  await (approval?approvals.handleApprovalRespond:questions.handleQuestionRespond)(ctx,req,res);
  if (!response?.accepted) fail('未能确认回答，请检查问题是否已在其他设备处理。');
  return {accepted:true};
}
function presentQueue(items) {
  return (Array.isArray(items)?items:[]).filter(i=>i?.id && i.placement==='queued' && userAuthored(i)).map(i=>({
    id:i.id,placement:'queued',state:'waiting',message:{id:i.id,content:(i.message?.content||[]).map(b=>
      b.type==='text'?{type:'text',text:displayUserText(String(b.text||''))}:{type:'image',mediaType:b.mediaType})}
  }));
}
function subscribe(ctx,id) {
  const state=stateOf(ctx);
  let view=state.views.get(id);
  if (!view) {
    if (state.views.size>=6) state.views.values().next().value.close();
    const abort=new AbortController();
    const close=()=>{
      clearTimeout(view.timer);
      if (state.views.get(id)===view) state.views.delete(id);
      abort.abort();
    };
    view={queued:[],text:'',close,dirty:0};
    state.views.set(id,view);
    if (ctx.apiProxy.events?.mux) void (async()=>{
      try {
        const frames=ctx.apiProxy.events.mux({rpcId:'pilot-desktop',payload:{sessionId:id}},abort.signal);
        for await (const frame of frames) {
          if (abort.signal.aborted) break;
          const p=frame.payload||frame;
          if ((p.sessionId||frame.sessionId)!==id) continue;
          if (p.type==='session/queue') view.queued=presentQueue(p.items);
          if (p.type!=='session/event') continue;
          const event=p.event;
          if (event?.type==='assistant/chunk') {
            const chunk=event.data?.chunk;
            if (chunk?.type==='text-delta' && typeof chunk.text==='string') view.text=(view.text+chunk.text).slice(-96000);
          } else {
            if (['turn/start','assistant/message','turn/end'].includes(event?.type)) view.text='';
            view.dirty++;
            if (['turn/start','turn/end'].includes(event?.type)) {
              state.times.delete(id);
              invalidateDirectory(state);
            }
          }
        }
      } catch { /* A later snapshot reconciles a missed or unsupported stream. */ }
      finally { close(); }
    })();
  }
  clearTimeout(view.timer);
  view.timer=setTimeout(view.close,9000);view.timer.unref?.();
  return view;
}

const toRows = rows => rows.filter(r=>r.role!=='tool'||r.files!=='[]').map(r=>({
  seq:r.seq,time:r.time,role:r.role,text:r.role==='user'?displayUserText(r.text):r.text,
  files:JSON.parse(r.files),tools:JSON.parse(r.tools)
}));
function turnOf(events, running) {
  if (!running) return null;
  for (let i=events.length-1;i>=0;i--) {
    const event=events[i];
    if (event.type==='turn/end') break;
    if (event.data?.turn!=null) return 'dsh:turn:'+event.data.turn;
    if (event.type==='turn/start' && Number.isSafeInteger(event.seq)) return 'dsh:seq:'+event.seq;
  }
  return null;
}
// No device identity is inferred from the latest message or session title.
// A partial history can begin with a steer. Only the first user message after
// an observed start is allowed to identify the initiator.
function turnEvidence(events,turn,previous) {
  if (!turn) return {};
  for (let i=events.length-1;i>=0;i--) {
    const e=events[i];
    if (e.type==='turn/end') return {};
    if (e.type!=='turn/start') continue;
    if (turnOf([e],true)!==turn) return {};
    const since=Number(e.time);
    const result={turn};
    if (Number.isFinite(since) && since>0) result.runningSince=since;
    for (let n=i+1;n<events.length;n++) {
      const event=events[n];
      if (event.type==='assistant/message' || event.type==='tool/call') break;
      if (event.type!=='user/message' || !userAuthored(event.data)) continue;
      const msg=event.data?.message || event.data;
      const source=msg?.source || event.data?.source;
      const origin=(!source?.kind || source.kind==='user') && pilotOrigin(source?.rpcId);
      if (origin) result.origin=origin;
      break;
    }
    return result;
  }
  // An older boundary can fall off the 200-message window. Keep only evidence
  // from the same explicit numbered turn while it stays continuously active.
  return previous?.turn===turn ? {turn,runningSince:previous.runningSince,origin:previous.origin} : {turn};
}

function liveTimes(ctx,row) {
  const state=stateOf(ctx), id=row.raw.sessionId;
  let entry=state.times.get(id);
  if (!row.running) return;
  if (!entry) state.times.set(id,entry={});
  const since=Number(row.raw.runningSince);
  if (since>0 && Number.isFinite(since) && entry.runningSince!==since) {
    entry={runningSince:since};
    state.times.set(id,entry);
  }
  return entry;
}

// Delay a bounded one-shot read for a running task that has no open pane.
// Opening it first reuses the usual history request and suppresses this read.
function observeStart(ctx,row) {
  const state=stateOf(ctx), id=row.raw.sessionId, entry=liveTimes(ctx,row);
  if (!entry || entry.seen || state.views.has(id) || state.probing>=2) return;
  state.probing++;
  entry.seen=true;
  const probe=setTimeout(async()=>{
    try {
      if (state.times.get(id)!==entry || state.views.has(id)) return;
      if (!state.index?.rows.get(id)?.running) { entry.seen=false; return; }
      const data=await rpc(ctx,'history',{sessionId:id,maxMessages:32});
      if (state.times.get(id)!==entry || state.views.has(id) || !Array.isArray(data?.events)) return;
      const events=data.events.map(r=>r.event||r);
      const facts=turnEvidence(events,turnOf(events,true));
      if (!entry.runningSince || !facts.runningSince || entry.runningSince===facts.runningSince)
        Object.assign(entry,facts);
    } catch { /* Missing host evidence is represented by absent fields. */ }
    finally { state.probing--; }
  },1200);
  probe.unref?.();
}

async function history(ctx,row,request) {
  const id=row.raw.sessionId, before=Number.isSafeInteger(request.before)&&request.before>0?request.before:null;
  const view=before?null:subscribe(ctx,id), sync=syncOf(ctx);
  const stamp=view?.dirty;
  let page=view?.page;
  if (!page || page.stamp!==stamp || page.time!==row.time || page.running!==row.running ||
      Date.now()-page.at>(row.running?1300:4800)) {
    // Duplicate panes can share a snapshot. A queued write or a newer event must
    // never let a slower response roll back the visible page or SQLite tail.
    let slot=view?.loading;
    if (!slot || slot.stamp!==stamp || slot.time!==row.time || slot.running!==row.running) {
      slot={stamp,time:row.time,running:row.running,clock:!before && liveTimes(ctx,row)};
      if (view) view.loading=slot;
      slot.read=readPage(ctx,row,id,before,sync,view,slot).finally(()=>{
        if (view && view.loading===slot) view.loading=null;
      });
    }
    page=await slot.read;
  }
  const {stamp:_,at,time,...visible}=page;
  const entry=row.running && stateOf(ctx).times.get(id);
  const info=!entry?.pending && entry;
  if (before) visible.turn=info?.turn || null;
  return {...visible,...(info?.origin?{origin:info.origin}:{}),...(info?.runningSince?{runningSince:info.runningSince}:{}),
    rows:request.ifPage===page.pageKey&&!before?null:page.rows,cards:availableCards(row),
    queued:view?.queued||[],live:row.running?view?.text||'':'',activity:row.running?
      (page.steps.findLast(step=>step.state==='running')?.text || 'DeepSeek 正在工作'):'',capabilities:caps};
}

// Match results by ID, never by position: parallel calls can finish out of
// order. Only public operation labels cross the desktop bridge.
const toolNames=new Map(Object.entries({
  read:'读取文件',read_image:'查看图片',write:'写入文件',edit:'编辑文件',
  str_replace_editor:'编辑文件',apply_patch:'应用补丁',grep:'搜索内容',glob:'查找文件',
  bash:'运行命令',pwsh:'运行 PowerShell',terminal_send:'发送终端命令',
  web_fetch:'读取网页',web_search:'搜索网页',ask_user_question:'询问用户',
}));
function operationPage(events,running) {
  const outcomes=new Map();
  let activeFrom=-Infinity, turnStart;
  for (const event of events) {
    if (event.type==='turn/start') activeFrom=turnStart=event.seq;
    if (event.type==='turn/end') activeFrom=Infinity;
    if (event.type!=='tool/result') continue;
    const data=event.data||{}, msg=data.message||data;
    const id=resultCallId(event)||data.callId;
    if (!id) continue;
    const state=toolResultState({code:data.error?.code,
      isError:data.error!=null||msg.isError||msg.content?.[0]?.isError});
    if (!outcomes.has(turnStart)) outcomes.set(turnStart,new Map());
    outcomes.get(turnStart).set(String(id),state==='ok'?'done':state);
  }
  const steps=[];
  // Use the same de-duplication and anchor as the cached tool counts. Some
  // hosts emit only assistant tool blocks, others also emit tool/call.
  const messages=project(events,null,(seq,name,id,start)=>{
    const state=(id && outcomes.get(start)?.get(String(id))) || (running && seq>=activeFrom?'running':undefined);
    const text=toolNames.get(name) || (/^[\w.:-]{1,128}$/.test(name)?name:'工具调用');
    steps.push({seq,text,...(state?{state}:{})});
  });
  return {messages,steps};
}
async function readPage(ctx,row,id,before,sync,view,slot) {
    const stamp=slot.stamp;
    const data=await rpc(ctx,'history',{sessionId:id,maxMessages:before?80:200,...(before?{beforeSeq:before}:{})});
    if (view && view.loading!==slot) {
      if (view.loading) return view.loading.read;
      if (view.page) return view.page;
      fail('会话正在更新，请稍后重试。');
    }
    if (!Array.isArray(data?.events)) fail('DeepSeek 会话暂时无法读取。');
    const events=data.events.map(r=>r.event||r).filter(e=>Number.isSafeInteger(e.seq) && (!before||e.seq<before));
    const {messages,steps:operations}=operationPage(events,row.running && !before);
    if (before) sync?.page(id,events,before,null,messages);
    const version=before?null:sync?.history(id,events,data.hasMore,null,messages);
    const projected=toRows(messages);
    const rows=before?projected:projected.slice(-48);
    const oldest=projected.length>rows.length?rows[0].seq:events[0]?.seq;
    const steps=projected.length>rows.length?operations.filter(s=>s.seq>=oldest):operations;
    const queued=Array.isArray(data.queue)?presentQueue(data.queue):undefined;
    if (view && queued) view.queued=queued;
    const pageKey=digest([version,rows,steps,oldest,!!data.hasMore]);
    const page={rows,oldest,more:!!data.hasMore||rows.length<projected.length,
      version,turn:turnOf(events,row.running),end:events.at(-1)?.data?.reason?.kind,steps,pageKey,stamp,at:Date.now(),time:row.time,running:row.running};
    const state=stateOf(ctx);
    if (view && slot.clock && view.dirty===stamp && state.times.get(id)===slot.clock &&
        state.views.get(id)===view && state.index?.rows.get(id)?.time===row.time) {
      const evidence=turnEvidence(events,page.turn,slot.clock);
      // A truncated history can miss the boundary that the active summary still provides.
      const since=Number(row.raw.runningSince);
      if (!evidence.runningSince && Number.isFinite(since) && since>0) evidence.runningSince=since;
      state.times.set(id,{...evidence,seen:true,time:row.time});
    }
    if (view) view.page=page;
    return page;
}
const modelId=(provider,model)=>'dsh:model:'+Buffer.from(JSON.stringify([provider,model])).toString('base64url');
async function options(ctx,id) {
  const catalog=safeModelsValue(await rpc(ctx,'models',{sessionId:id}),'zh-CN');
  const encode=v=>v?.provider&&v.model?{...v,model:modelId(v.provider,v.model)}:undefined;
  return {groups:(catalog.groups||[]).map(g=>({...g,models:g.models.map(m=>({...m,id:modelId(g.id,m.id)}))})),
    current:encode(catalog.current),defaultModel:encode(catalog.defaultModel),capabilities:caps};
}
async function selectModel(ctx,id,request) {
  const catalog=await options(ctx,id);
  const model=catalog.groups.flatMap(g=>g.models).find(m=>m.id===request.model);
  if (!model || (request.effort&&!model.reasoning?.efforts?.some(e=>e.id===request.effort))) fail('请重新选择可用模型与推理强度。');
  const [provider,name]=JSON.parse(Buffer.from(model.id.slice(10),'base64url').toString());
  await rpc(ctx,'selectModel',{sessionId:id,provider,model:name,...(request.effort?{reasoningEffort:request.effort}:{})});
}
async function guard(ctx,id,request,row) {
  if (!row) row=(await directory(ctx,true)).rows.get(id);
  if (!row) fail('找不到这个 DeepSeek 会话，请刷新。');
  if (request.op==='send' && request.mode==='start') {
    if (row.running || request.turn) fail('任务已开始，请选择追加或排队。');
    return;
  }
  if (!request.turn || !row.running) fail('任务已结束或已切换，请刷新。');
  const data=await rpc(ctx,'history',{sessionId:id,maxMessages:200});
  if (turnOf((data?.events||[]).map(e=>e.event||e),true)!==request.turn) fail('回合已变化，请刷新后确认。');
}
async function addWorkspace(ctx,request) {
  let dir=request.path;
  if (dir) {
    if (typeof dir!=='string'||!path.isAbsolute(dir)||dir.startsWith('\\\\')||path.normalize(dir)!==dir||
        !(await fs.stat(dir).catch(()=>null))?.isDirectory()) fail('请选择已有的本机工作目录。');
  } else {
    const name=projectName(request.name);
    const parent=path.join(os.homedir(),'Documents','Pilot Workspaces');
    await fs.mkdir(parent,{recursive:true});
    dir=path.join(parent,name);
    try {await fs.mkdir(dir);} catch {fail('无法创建工作区，请检查目录权限或更换名称。');}
  }
  const {workspace:item,created}=await workspace(ctx,'create',{path:dir});
  if (!valid(item?.workspaceId)) fail('工作区创建未确认，请刷新。');
  return {created,workspace:{workspaceId:prefix(item.workspaceId),title:item.title,path:item.path}};
}

async function route(ctx,request,write) {
  const {op}=request, state=stateOf(ctx);
  if (op==='workspace') return addWorkspace(ctx,request);
  // Prepare the local file blocks before checking the target turn.
  let prepared;
  if (op==='send') {
    native(request.id);
    if (!['start','queue','steer'].includes(request.mode)) fail('请选择有效的发送方式。');
    prepared=await desktopContent(request);
  }
  const index=await directory(ctx,write || request.refresh===true);
  if (op==='list') return list(ctx,state,index,request);
  const {rows,groups}=index;
  if (op==='search') {
    const query=String(request.text||'').trim().slice(0,120);
    if (!query) return [];
    const matches=new Set((syncOf(ctx)?.find(query)||[]).map(r=>r.id));
    try {
      const found=await rpc(ctx,'search',{query});
      for (const item of found?.items||[]) matches.add(item.sessionId);
    } catch { /* a host without search still has local and title hits */ }
    return [...rows.values()].filter(r=>matches.has(r.raw.sessionId)||r.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0,60).map(r=>({id:r.id,time:r.time}));
  }
  if (op==='create') {
    const group=!request.group||request.group==='dsh:'?'':native(request.group);
    if (group&&!groups.has(group)) fail('DeepSeek 工作区已变化，请刷新。');
    const value=await rpc(ctx,'create',group?{workspaceId:group}:{});
    if (!valid(value?.sessionId)) fail('新会话没有返回编号，请刷新。');
    return {sessionId:prefix(value.sessionId),cwd:value.cwd||groups.get(group)?.path||null};
  }
  const id=native(request.id), row=rows.get(id);
  if (!row) fail('找不到这个 DeepSeek 会话，请刷新。');
  if (op==='cache') return {rows:toRows(syncOf(ctx)?.tail(id)||[])};
  if (op==='history') return history(ctx,row,request);
  if (op==='options') return options(ctx,id);
  if (op==='answer') return answer(ctx,row,request);
  if (op==='permission') fail('请在 DeepSeek Harness 中调整权限。');
  if (op==='rename' && typeof request.title==='string' && request.title.trim() && request.title.length<=180) {
    await rpc(ctx,'rename',{sessionId:id,title:request.title.trim()});return {title:request.title.trim()};
  }
  if (op==='dequeue' && typeof request.itemId==='string' && request.itemId) {
    await rpc(ctx,'updateQueue',{sessionId:id,itemId:request.itemId,action:{kind:'remove'}});
    return {accepted:true};
  }
  if (op==='stop') {
    await guard(ctx,id,request,row);
    await rpc(ctx,'cancel',{sessionId:id});return {delivery:'stopping',turnId:request.turn};
  }
  if (op==='send') {
    const {content}=prepared;
    await guard(ctx,id,request,row);
    if (request.model && request.mode!=='steer') {
      await selectModel(ctx,id,request);
      // Harness routes take a session id only. Recheck the turn after a switch.
      await guard(ctx,id,request);
    }
    result(await promptOnce(ctx,'desktop-'+request.nonce,{sessionId:id,content,mode:request.mode==='steer'?'steer':'queue'}));
    return {accepted:true,delivery:request.mode==='steer'?'steered':request.mode==='queue'?'queued':'received'};
  }
  fail('此操作不适用于 DeepSeek Harness。');
}

async function dispatchHarness(ctx,request) {
  try {
    if (!request || request.engine!=='deepseek') fail('DeepSeek 请求缺少正确的引擎标记。');
    if (['list','history','cache','options','search'].includes(request.op)) return await route(ctx,request,false);
    const {nonce,serial,...payload}=request;
    if (typeof nonce!=='string' || !idPattern.test(nonce)) fail('操作编号无效。');
    const s=stateOf(ctx), fingerprint=digest(payload), old=s.commands.get(nonce);
    if (old) {
      if (old.fingerprint!==fingerprint) fail('操作编号已被使用，请重新确认。');
      return await old.job;
    }
    const key=request.id||request.op;
    const job=(s.pending.get(key)||Promise.resolve()).catch(()=>{}).then(()=>route(ctx,request,true))
      .finally(()=>{
        if (s.pending.get(key)===job) s.pending.delete(key);
        invalidateDirectory(s);
        const view=typeof request.id==='string' && s.views.get(request.id.slice(4));
        if (view) view.dirty++;
        invalidateSessionList(ctx);
      });
    s.pending.set(key,job);
    s.commands.set(nonce,{fingerprint,job});
    if (s.commands.size>256) s.commands.delete(s.commands.keys().next().value);
    return await job;
  } catch (error) {
    if (error?.desktopMessage) throw error;
    if (error instanceof CodexError) fail(error.message);
    fail('无法访问 DeepSeek Harness，请检查桌面服务后刷新。');
  }
}
module.exports={dispatchHarness};
