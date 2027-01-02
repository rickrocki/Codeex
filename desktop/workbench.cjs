'use strict';
// Private loopback control plane only. Never register a mobile route for this adapter.
const { runtimeOf, idPattern, sessionOf, WORKSPACE, pilotOrigin } = require('../lib/mobile/codex/registry.js');
const { syncOf } = require('../lib/mobile/pilot-sync.js');
const { project } = require('../lib/mobile/pilot-messages.js');
const approvals = require('../lib/mobile/approvals.js');
const questions = require('../lib/mobile/questions.js');
const { createHash, randomUUID } = require('node:crypto');
const { Activity } = require('../lib/mobile/codex/activity.js');
const { CodexError } = require('../lib/mobile/codex/client.js');
const { isMode } = require('../lib/mobile/codex/settings.js');
const { desktopContent, desktopPreview } = require('../lib/mobile/codex/desktop-files.js');
const { Readable } = require('node:stream');
const { ALL_PERMISSIONS } = require('../lib/mobile/permissions.js');
const { replyFiles, resolveCodexFile } = require('../lib/mobile/codex/reply-files.js');
const fail = message => { throw Object.assign(new Error(message), { desktopMessage: message }); };
const cards = id => [...approvals.desktopCards(id), ...questions.desktopCards(id)];
const commands = new WeakMap();
const watchers = new WeakMap();
const views = new WeakMap();
const summary = new Activity();
const directories = new WeakMap();

function externalPending(rt,row,owner,turn,tr) {
  if (rt.active.has(row.id)) return;
  const open = [...rt.cards.values()].find(c=>c.external===row.id && !c.controller.signal.aborted &&
    (!owner || c.turn===owner.turnId));
  const kind = open?.kind || row.waiting;
  if (kind==='approval') return 'Codex 正等待授权。当前连接无法接管这次审批，请在原窗口确认。';
  if (!turn && tr.turnId) {
    // A verified, pending asynchronous question can survive on disk after
    // the originating window becomes unreachable. It has no live RPC here.
    const pending=tr.pending().find(p=>!rt.asyncQuestions.sent.has(rt.asyncQuestions.key(row,p)));
    if (pending) {
      const q=pending.rows[0];
      const preview=[q.question,...q.labels].join(' · ');
      return '无法确认当前回合归属，请在原 Codex 窗口回答。\n'+
        (preview.length>2000 ? preview.slice(0,2000)+'…' : preview);
    }
  }
  if (kind==='question') return 'Codex 正在等你回答。当前连接没有可用的答题通道，请在原窗口处理。';
}

// A steer or a queued input never owns the running turn. For shared threads
// use only an attested owner or a matching live transcript, never updatedAt.
function turnInfo(rt,id,row,desktop,tr) {
  const run=rt.active.get(id), owner=desktop?.owners.get(id);
  if (!run && !owner && desktop?.owners.has(id)) return {};
  const cache=rt.cache.get(id);
  if (!tr && !run && cache?.value && !cache.loading && cache.path===row?.path &&
      (owner || (row?.active && cache.updatedAt===row.updatedAt && !cache.desktopTurn))) tr=cache.value;
  if (run) tr=run.transcript;
  const shared=!run && rt.client.shared && row?.active;
  const known=run ? run.turnId : owner?.turnId || (shared ? tr?.turnId : null);
  const recorded=known && tr?.turnId===known ? tr.started : undefined;
  const since=recorded || (!run && (owner || shared) && rt.desktopStart?.(id,known));
  // A background header can identify the clock, never authorize a control.
  const turn=known || (shared && rt.desktopStarts?.get(id)?.turnId);
  if (!turn) return {};
  const result={turn};
  const receipt=run?.receipts?.[0] || rt.settings.receipt(id,turn,0) ||
    (tr?.turnId===turn ? tr.initialReceipt : undefined);
  const origin=pilotOrigin(receipt) || (!run && (owner || shared) ? 'codex' : undefined);
  if (origin) result.origin=origin;
  if (Number.isFinite(since) && since>0) result.runningSince=since;
  return result;
}

// Only the local pipe can echo these opaque keys. A revision covers persisted
// metadata, generation covers local writes, and short-lived status is checked
// independently on every poll, including cards resolved from the phone.
async function list(rt, request, islandState) {
  const catalog=rt.catalog;
  const [,desktop]=await Promise.all([catalog.waitForRefresh(request.refresh===true),rt.desktop.status()]);
  if (catalog.error || catalog.firstReadTimedOut) fail('无法读取 Codex 目录。请检查本机登录和服务状态。');
  if (islandState && desktop.failed) return {ok:false};
  const waiting=new Set([...approvals.desktopPending(),...questions.desktopPending()]);
  const previous=directories.get(rt);
  const index=previous?.revision===catalog.revision && previous.generation===catalog.generation ? previous : islandState;
  // Explore only live external turns. Reuse the phone's incremental rollout
  // reader and start a bounded number of new subscriptions per list poll.
  const active=index?.revision===catalog.revision && index.generation===catalog.generation
    ? index.active : [...catalog.rows.values()].filter(r=>r.active);
  if (islandState) Object.assign(islandState,{active,revision:catalog.revision,generation:catalog.generation});
  let available=3;
  const observe=id=>{
    const row=catalog.rows.get(id);
    if (!row || rt.active.has(id)) return;
    if (!watchers.get(rt)?.has(id)) {
      if (available<=0) return;
      available--;
    }
    listen(rt,row);
  };
  for (const row of active) {
    if (row.waiting && !rt.active.has(row.id)) waiting.add(sessionOf(row.id));
    if (!islandState && rt.client.shared && !desktop.owners.has(row.id)) observe(row.id);
  }
  if (!islandState) for (const [id,owner] of desktop.owners) if (owner) observe(id);
  for (const card of rt.cards.values()) if (card.external && !card.controller.signal.aborted) {
    const owner=desktop.owners.get(card.external);
    if (owner && owner.turnId!==card.turn) { if (!islandState) card.controller.abort(); }
    else waiting.add(sessionOf(card.external));
  }
  if (!islandState) for (const id of rt.desktopStarts?.keys() || []) {
    if (rt.active.has(id) || (!desktop.owners.has(id) && !catalog.rows.get(id)?.active)) rt.desktopStarts.delete(id);
  }
  const running=new Map();
  for (const id of new Set([...desktop.owners.keys(),...rt.active.keys(),...active.map(row=>row.id)])) {
    const activity=rt.active.get(id)?.transcript.activity || summary;
    const live=activity.page(Number.MAX_SAFE_INTEGER,null,true,desktop.owners.get(id)).live;
    if (islandState) {
      const owner=desktop.owners.get(id), cached=rt.desktopStarts?.get(id);
      const since=rt.active.has(id) ? rt.active.get(id).transcript?.started :
        owner?.turnId && cached?.turnId===owner.turnId ? cached.started : undefined;
      running.set(id,{status:live,runningSince:since});
    } else running.set(id,{status:live,...turnInfo(rt,id,catalog.rows.get(id),desktop)});
  }
  if (islandState) return codexIsland(rt,islandState,running,waiting);
  const dynamic=JSON.stringify([catalog.revision,catalog.generation,catalog.rows.size,rt.newCwd,
    [...waiting],[...running],[...rt.control.waiting].map(([id,items])=>[id,items.length])]);
  if (previous && previous.dynamic===dynamic && request.ifList===previous.listKey)
    return {listKey:previous.listKey,unchanged:true};
  const rows=[];
  for (const r of catalog.rows.values()) {
    const id=sessionOf(r.id);
    const {turn,...info}=running.get(r.id)||{status:''};
    rows.push({id,title:r.title || '新对话',workspace:r.workspaceId,time:r.updatedAt,
      running:running.has(r.id)||!!r.active,waiting:waiting.has(id),missing:r.missing,
      queued:rt.control.waiting.get(r.id)?.length||0,...info});
  }
  const groups=[{id:WORKSPACE,name:'默认工作区',path:rt.newCwd}];
  for (const g of catalog.projects.values()) groups.push({id:g.workspaceId,name:g.title,path:g.roots[0]});
  const listKey=previous?.dynamic===dynamic?previous.listKey:randomUUID();
  directories.set(rt,{dynamic,listKey,active,revision:catalog.revision,generation:catalog.generation});
  return {listKey,rows:rows.sort((a,b)=>b.time-a.time),groups};
}

// Keys are sent for a logical action, not for an HTTP request. A repeated
// transport serial may change. The target, turn and contents must not.
function remember(rt, request, action) {
  const {nonce, serial, ...body} = request;
  if (typeof nonce !== 'string' || !idPattern.test(nonce)) fail('操作编号无效。');
  if (!commands.has(rt)) commands.set(rt, new Map());
  const prior = commands.get(rt);
  const signature = createHash('sha256').update(JSON.stringify(body)).digest('hex');
  const saved = prior.get(nonce);
  if (saved) {
    if (saved.signature !== signature) fail('操作编号已被其他请求使用，请重新确认。');
    return saved.result;
  }
  const result = Promise.resolve().then(action);
  prior.set(nonce, {signature,result});
  if (prior.size > 512) prior.delete(prior.keys().next().value);
  return result;
}

// The running Pilot writer already owns the streaming text. Only an external
// writer needs the same short-lived file subscription as a visible phone.
function listen(rt, row) {
  let watches = watchers.get(rt);
  if (!watches) watchers.set(rt, watches = new Map());
  let watch = watches.get(row.id);
  if (!watch) {
    watch = new AbortController();
    watches.set(row.id,watch);
    rt.asyncQuestions.watch(sessionOf(row.id), watch.signal);
  }
  clearTimeout(watch.timeout);
  watch.timeout = setTimeout(() => {
    watches.delete(row.id);
    watch.abort();
  }, 7000);
  watch.timeout.unref();
}

async function answer(ctx, sessionId, request) {
  const card = cards(sessionId).find(c => c.rpcId === request.rpcId);
  if (!card) fail('问题已处理或任务已结束。');
  const approval = !!card.approvalId;
  if (approval && !['allowed-once','rejected'].includes(request.outcome)) fail('请选择本次操作。');
  const data = JSON.stringify({ sessionId, rpcId: card.rpcId, approvalId: card.approvalId,
    outcome:request.outcome, answer:{answers:request.answers} });
  const req = Readable.from([Buffer.from(data)]);
  req.headers = {'content-type':'application/json'};
  req.__dshRecord = {permissions: [...ALL_PERMISSIONS]};
  let response;
  const res = {setHeader(){}, writeHead(){}, end(content){response = JSON.parse(String(content));}};
  await (approval ? approvals.handleApprovalRespond : questions.handleQuestionRespond)(ctx,req,res);
  if (!response?.accepted) fail(response?.error?.message || '未确认回答，请检查会话。');
  return { accepted:true };
}
// The index and projected file chips are for presentation only. Authorize a
// preview against the current transcript at the requested event, even on a
// cache hit. No HTML, tool output, user-supplied path or URL is a capability.
async function imagePreview(rt,row,{seq,file}) {
  const denied = () => fail('此消息中没有可预览的本机图片。');
  if (!Number.isSafeInteger(seq) || seq<1 || typeof file!=='string' || !file || file.length>8192) denied();
  const tr=await rt.transcript(row);
  const event=tr.events[seq-1];
  if (event?.seq!==seq || !['assistant/message','user/message'].includes(event.type)) denied();
  const blocks=(event.data.message || event.data).content;
  if (/^codeex:[0-9a-f]{64}$/.test(file)) {
    if (!blocks.some(b=>b.type==='image' && b.attachment?.attachmentId===file)) denied();
    const {attachment,data}=await rt.images.read(rt,row,file);
    return {dataUrl:'data:'+attachment.mediaType+';base64,'+data,width:attachment.width,height:attachment.height};
  }
  if (event.type!=='assistant/message' || !/\.(png|jpe?g|webp|gif)$/i.test(file)) denied();
  for (const block of blocks) {
    if (block.type!=='text') continue;
    const {files}=replyFiles(block.text,row.cwd);
    if (!files.size) continue;
    const result=await resolveCodexFile({cwd:row.cwd,files},file);
    if (result.ok) return desktopPreview(result.target);
    if (result.status===404) fail('找不到原图，文件可能已移动或删除。');
  }
  denied();
}

// The cache is for display only. On each user action resolve the link again
// against one assistant event, including when the view came from SQLite.
const documentType = /\.(?:pdf|docx?|xlsx?|pptx?|odt|ods|odp|rtf|txt|md|csv)$/i;
const raster = /\.(?:png|jpe?g|webp|gif)$/i;
async function documentTarget(rt,row,{seq,file}) {
  const denied=()=>fail('这条回复中没有可打开的本地附件。');
  if (!Number.isSafeInteger(seq) || seq<1 || typeof file!=='string' || !file || file.length>8192) denied();
  const event=(await rt.transcript(row)).events[seq-1];
  if (event?.seq!==seq || event.type!=='assistant/message') denied();
  for (const block of (event.data.message || event.data).content) {
    if (block.type!=='text') continue;
    const {files}=replyFiles(block.text,row.cwd);
    // Compare the exact resolved spelling as well as the message sequence.
    if (![...files.values()].includes(file)) continue;
    const result=await resolveCodexFile({cwd:row.cwd,files},file.replaceAll('%','%25'));
    if (result.status===404) fail('文件已移动或删除，找不到原文件。');
    if (!result.ok || result.target!==file) denied();
    const stat=await require('node:fs/promises').lstat(file).catch(()=>null);
    if (!stat?.isFile() || stat.nlink!==1) fail('附件已变化或不可用，请核对原文件。');
    return {file,canOpen:documentType.test(file)};
  }
  denied();
}

function normalize(rows,cwd) {
  return rows.filter(r=>r.role!=='tool'||r.files!=='[]').map(r=>{
    const row={seq:r.seq,role:r.role,time:r.time,text:r.text,files:JSON.parse(r.files),tools:JSON.parse(r.tools)};
    if (r.role!=='assistant' || !r.text || (!r.text.includes('](') && !r.text.includes(':codex-file-citation{'))) return row;
    const legacy=new Set(row.files), images=new Set(), documents=new Map();
    const parsed=replyFiles(r.text,cwd,false,(file,original,href)=>{
      if (original) legacy.delete(original);
      if (raster.test(file)) images.add(file.replaceAll('\\','/'));
      else documents.set(file,{file,href,canOpen:documentType.test(file)});
    });
    row.text=parsed.text;
    row.files=[...new Set([...legacy,...images])];
    if (documents.size) row.documents=[...documents.values()];
    return row;
  });
}
// The same transcript is shared by the app-server, phone and desktop. Deltas
// do not mutate its durable tail. Do not hash or write those same 200 events
// on each repaint. A rollback has a new transcript or a new event identity.
function pageView(sync, id, tr, before, draft, cwd) {
  const hit = !before && views.get(tr);
  if (hit && hit.last === tr.events.at(-1) && hit.length === tr.events.length &&
      hit.revision === tr.activity.toolsVersion && hit.draft === draft) return hit.data;
  const page = tr.page({maxMessages:before?80:200,beforeSeq:before});
  let version;
  const messages = project(page.events,tr.activity.tools);
  if (before) sync?.page(id,page.events,before,tr.activity.tools,messages);
  else if (!draft) version = sync?.history(id,page.events,page.hasMore,tr.activity.tools,messages);
  const projected = normalize(messages,cwd);
  const rows = before ? projected : projected.slice(-48);
  const data = {rows, oldest:projected.length>rows.length ? rows[0].seq : page.events[0]?.seq,
    more:page.hasMore || rows.length<projected.length, version, pageKey:randomUUID(),
    end:page.events.at(-1)?.data?.reason?.kind};
  if (!before) views.set(tr,{data,last:tr.events.at(-1),length:tr.events.length,revision:tr.activity.toolsVersion,draft});
  return data;
}

async function route(ctx, request) {
  const rt = runtimeOf(ctx);
  const { op, id, nonce } = request;
  const sync = syncOf(ctx);
  const invoke = async (method, payload) => {
    const {result} = await rt.invoke(method, { ...payload, sessionId:id }, 'mobile:desktop-'+nonce);
    if (!result?.ok) fail(result?.error?.message || '操作没有完成。');
    return result.value;
  };
  if (op==='list') return list(rt,request);
  if (op==='search') {
    const q=String(request.text||'').trim().slice(0,120);
    return (q && sync?.find(q) || []).filter(r=>rt.catalog.rows.has(r.id.slice(6)));
  }
  if (op==='create' || op==='workspace') {
    return remember(rt,request,()=>op==='create' ? rt.create(request.group,false) : rt.createWorkspace(request.name));
  }
  if (typeof id!=='string' || !id.startsWith('codex-') || !idPattern.test(id.slice(6))) fail('无效会话。');
  const tid = id.slice(6);
  const run = rt.active.get(tid);
  const known = run?.row || rt.catalog.rows.get(tid);
  if (op==='document') return documentTarget(rt,run?.row || await rt.catalog.require(id),request);
  if (op==='imagePreview') return imagePreview(rt,run?.row || await rt.catalog.require(id),request);
  if (op==='cache') {
    if (!known) return {rows:[]};
    return {rows:normalize(sync?.tail(id) || [],known.cwd)};
  }
  if (op==='options') {
    const row = known || await rt.catalog.require(id);
    const options = await rt.options(row);
    if (!rt.settings.permissions.has(tid) && options.permissions.currentValue === 'danger-full-access')
      options.permissions.currentValue = 'workspace-write';
    return options;
  }
  if (op==='history') {
    const before = Number.isSafeInteger(request.before) && request.before > 0 ? request.before : undefined;
    const row = run?.row || await rt.catalog.require(id);
    const desktop = run ? null : await rt.desktop.status();
    const owner = desktop?.owners.get(tid);
    const ambiguous = !owner && desktop?.owners.has(tid);
    const external = !!(owner || ambiguous || row.active);
    if (!before && !run && external) listen(rt,row);
    const tr = await rt.transcript(row);
    // Only the foreground composer asks for this. The shared Predictions
    // cache coalesces native suggestions and any fallback sample with Android.
    let composer;
    if (request.prediction===true && !before && !run && !external && !desktop?.failed &&
        !row.waiting && !rt.active.has(tid) && !rt.control.queueItems(tid).length && !cards(id).length) {
      composer = await rt.predictions.read(row,tr,{allowSample:true}).catch(()=>undefined);
    }
    const writer = rt.active.get(tid);
    if (writer && writer.transcript !== tr) fail('任务正在切换，请刷新。');
    const running = !!(writer || external);
    const turn = writer?.turnId || owner?.turnId || (!ambiguous && rt.client.shared && row.active ? tr.turnId : null);
    if (!before && turn && tr.turnId===turn) rt.asyncQuestions.sync(row,tr);
    if (!before && !writer && !turn && !desktop?.failed) rt.asyncQuestions.clear(tid);
    const interactive=cards(id);
    const page = pageView(sync,id,tr,before,row.draft,row.cwd);
    const activity = tr.activity.page(page.oldest || 0, before,running,owner);
    return {...page,composer:running || interactive.length ? undefined : composer,
      rows:!before && page.pageKey===request.ifPage ? null : page.rows,
      ...(running ? turnInfo(rt,tid,row,desktop,tr):{}),turn,running,live:writer?.preview || '',activity:activity.live,steps:activity.items,
      cards:interactive,externalPending:!interactive.length ? externalPending(rt,row,owner,turn,tr) : undefined,
      queued:rt.control.queueItems(tid).map((item,index)=>({
        ...item,state:rt.control.waiting.get(tid)?.[index]?.state || 'waiting'
      }))};
  }
  return remember(rt,request,async()=>{
    if (op==='dequeue' && typeof request.itemId==='string' && idPattern.test(request.itemId))
      return invoke('updateQueue',{itemId:request.itemId,action:{kind:'remove'}});
    if (op==='answer') return answer(ctx,id,request);
    if (op==='rename' && request.title?.trim() && request.title.length<=180) return invoke('rename',{title:request.title});
    if (op==='permission' && isMode(request.permission))
      return invoke('setPermission',{codexTrusted:true,permission:request.permission});
    if (op==='stop' && request.turn) return invoke('cancel',{control:true,expectedTurnId:request.turn});
    if (op==='send') {
      const mode = request.mode;
      if (!['start','steer','queue'].includes(mode) || ((mode!=='start') !== !!request.turn)) fail('回合已变化，请刷新。');
      const input = await desktopContent(request);
      const modelSelection = request.model ? {provider:'codex',model:request.model,reasoningEffort:request.effort||undefined}:undefined;
      const chosen = rt.settings.permissions.get(tid);
      return invoke('prompt',{control:true,...input,modelSelection,mode,expectedTurnId:request.turn||undefined,
        desktopStartOnly:mode==='start',codexTrusted:chosen==='danger-full-access',autoTitle:false});
    }
    fail('不支持的操作。');
  });
}
async function dispatch(ctx, request) {
  try { return await route(ctx, request); }
  catch (err) {
    if (err instanceof CodexError) fail(err.message);
    throw err;
  }
}
// Only these fixed labels can reach the native island. The collection is
// independent of conversation titles, workspace paths and plugin tool names.
const islandStatus=new Map([
  ['正在运行命令','正在运行命令'], ['正在运行 PowerShell 命令','正在运行命令'],
  ['正在读取文件','正在读取文件'], ['正在编辑文件','正在修改文件'], ['正在修改文件','正在修改文件'],
  ['正在思考','正在思考'], ['正在搜索文件','正在搜索文件'], ['正在搜索网页','正在搜索网页'],
  ['正在运行测试','正在运行测试'], ['正在构建项目','正在构建项目'], ['正在生成图片','正在生成图片'],
  ['电脑 Codex 正在重新连接，等待网络恢复','正在重连']
]);
function islandTask(id,running,waiting,status,since) {
  const started=running && Number.isSafeInteger(since) && since>0 && since<=Date.now() ? since : 0;
  return {id,running,waiting,status:waiting?'等待确认':islandStatus.get(status)||'正在工作',started};
}

// The already-settled in-memory fact for an observed writer is the only
// completion evidence. Never infer success from a row disappearing.
function codexIsland(rt,state,running,waiting) {
  const {lastTurnFactsOf}=require('../lib/mobile/session-cache.js');
  const facts=lastTurnFactsOf(rt.ctx), now=Date.now(), tasks=[], observed=new Map();
  const ended=state.ended.filter(e=>now-e.endedAt<12000 && !running.has(e.id.slice(6)));
  for (const [id,info] of running) {
    const key=sessionOf(id), tr=rt.active.get(id)?.transcript;
    tasks.push(islandTask(key,true,waiting.has(key),info.status,info.runningSince));
    if (tr?.turnId && tr.turn) observed.set(key,{turn:tr.turn,previous:facts.get(key)?.endedAt||0});
  }
  for (const key of waiting) {
    if (key.startsWith('codex-') && !running.has(key.slice(6)) && rt.catalog.rows.has(key.slice(6)))
      tasks.push(islandTask(key,false,true));
  }
  for (const [id,last] of state.observed) {
    if (running.has(id.slice(6))) continue;
    const fact=facts.get(id);
    if (fact?.turn===last.turn && fact.endedAt>last.previous && now-fact.endedAt>=0 && now-fact.endedAt<12000 &&
        ['completed','failed','incomplete'].includes(fact.status))
      ended.push({id,status:fact.status,endedAt:fact.endedAt});
  }
  state.observed=observed;
  state.ended=ended;
  return {ok:true,tasks,ended};
}

async function harnessIsland(ctx,state) {
  // Keep the existing pipe compatible with older Harness installs. Retain
  // only the projected tasks, never the full directory or its custom text.
  const request={op:'list',engine:'deepseek',ifList:state.key};
  const agent=require('../lib/mobile/agent-registry.js').harnessOf(ctx);
  const data=await (agent?.workbench(request) ?? require('../lib/mobile/desktop-pipe.js').forward(request));
  if (data?.unchanged && data.listKey===state.key && state.last) return state.last;
  if (!Array.isArray(data?.rows)) return {ok:false};
  const tasks=[];
  for (const row of data.rows) {
    if (!row || typeof row.id!=='string' || !row.id.startsWith('dsh:') ||
        typeof row.running!=='boolean' || typeof row.waiting!=='boolean') return {ok:false};
    if (row.running || row.waiting) tasks.push(islandTask(row.id,row.running,row.waiting,row.status,row.runningSince));
  }
  state.key=data.listKey;
  return state.last={ok:true,tasks,ended:[]};
}

const islands=new WeakMap();
async function island(ctx,engine) {
  if (engine!=='codex' && engine!=='deepseek') return {ok:false};
  if (!islands.has(ctx)) islands.set(ctx,{codex:{observed:new Map(),ended:[]},deepseek:{}});
  const state=islands.get(ctx)[engine];
  if (state.pending) return state.pending;
  const job=engine==='deepseek' ? harnessIsland(ctx,state) : list(runtimeOf(ctx),{},state);
  state.pending=job.catch(()=>({ok:false})).finally(()=>{state.pending=null;});
  return state.pending;
}

module.exports = {dispatch,island};
