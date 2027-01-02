'use strict';

// The Windows process owns pairing, durable reads and delivery. Each agent
// supplies a local event log plus a separate control transport.
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');
const { setTimeout: pause } = require('node:timers/promises');
const { forward } = require('./desktop-pipe.js');
const { localHistory } = require('./dsh-history.js');
const { sqliteRoutedSessionIds } = require('../shared/session-storage.cjs');
const { methods, validId } = require('./harness-control.js');
const { invalidateSessionList, deletedSessionIdsOf } = require('./session-cache.js');
const { sessionSignal } = require('../shared/session-signal.js');
const { recordLastTurn, settleOutcome } = require('./session-last-turn.js');

const ok = value => ({ result: { ok: true, value } });
const missing = () => ({result:{ok:false,error:{code:'host-unavailable',message:'正在等待本地会话记录。'}}});
const offline = () => ({result:{ok:false,error:{code:'harness-offline',message:'请在这台电脑上打开 DeepSeek Harness，并启用 Pilot 本地控制。'}}});
const defaultWorkspace='pilot-local-dsh-default';

function installHarness(ctx, base, options={}) {
  const home = options.home || path.join(os.homedir(),'.dsh');
  const root = path.join(home,'storages','pilot-desktop');
  const request = options.request || (request=>forward(request,root));
  const invoke = (domain,method,payload) => request({engine:'deepseek',op:'control',domain,method,payload});
  const known = new Map(), pages = new Map(), running = new Set();
  let catalog, projects, updating, last = 0, signature = '', closed = false;
  let sqlite, checked = 0;

  function visible(id) {
    const row = known.get(id);
    return !!row && !row.parentSessionId && row.origin !== 'subagent' && !deletedSessionIdsOf(ctx).has(id);
  }
  function routed(id) {
    if (!sqlite || Date.now()-checked>500) {
      sqlite = sqliteRoutedSessionIds(home);
      checked = Date.now();
    }
    return sqlite.has(id);
  }
  async function refresh(force=false) {
    if (updating) return updating;
    if (!force && Date.now()-last < 900) return;
    updating = (async()=>{
      const result=await invoke('sessions','list',{}).catch(()=>null);
      last=Date.now();
      const rows=result?.result?.value?.items;
      if (!Array.isArray(rows) || closed) return;
      const next=rows.filter(row=>validId(row?.sessionId));
      const stamp=JSON.stringify(next.map(r=>[r.sessionId,r.updatedAt,r.running,r.pendingInteraction,r.pendingCard?.rpcId,r.title]));
      const before=new Set(running);
      known.clear();
      running.clear();
      for (const row of next) {
        known.set(row.sessionId,row);
        if (row.running && visible(row.sessionId)) running.add(row.sessionId);
      }
      driver.teams=result.result.value.teams===true;
      catalog=ok({items:next});
      if (signature!==stamp) {
        signature=stamp;
        invalidateSessionList(ctx);
        for (const id of before) if (!running.has(id) && visible(id))
          void history({sessionId:id,maxMessages:200}).catch(()=>{});
      }
    })().finally(()=>{updating=null;});
    return updating;
  }
  async function history(payload,signal,afterSeq,observeTurn=true) {
    const id=payload.sessionId;
    if (!validId(id) || payload.parentSessionId || payload.mode) return missing();
    if (!known.has(id)) await refresh();
    if (!visible(id)) return missing();
    const limit=Math.max(1,Math.min(400,Number(payload.maxMessages)||200));
    const before=payload.beforeSeq;
    const slot=id+'/'+(before??'');
    let pending=pages.get(slot);
    if (!pending) {
      pending=localHistory(ctx,{sessionId:id,maxMessages:400,beforeSeq:before},undefined)
        .finally(()=>pages.delete(slot));
      pages.set(slot,pending);
    }
    const page=await pending;
    signal?.throwIfAborted();
    if (!page || !visible(id) || page.cursor < (afterSeq ?? 0)) {
      return known.get(id)?.blank && !page && !afterSeq ? ok({events:[],hasMore:false,cursor:0}) : missing();
    }
    // The decoded page can be shared, but only an interactive/monitor read
    // should update the completion ledger. Keep this outside the shared promise.
    if (observeTurn && before == null) {
      const end=page.events.findLast(e=>e.type==='turn/end');
      if (end) {
        const turn=end.data?.turn;
        const assistant=page.events.findLast(e=>e.type==='assistant/message' && e.data.turn===turn && e.seq<end.seq);
        if (Number.isSafeInteger(turn) && (assistant || end.data.reason?.kind==='error'))
          recordLastTurn(ctx,id,settleOutcome({turn,end,assistant}));
      }
    }
    return ok({...page,events:page.events.slice(-limit),hasMore:page.hasMore || page.events.length>limit});
  }
  async function* stream(request,signal) {
    const id=request.payload?.sessionId;
    if (!validId(id)) {
      if (signal && !signal.aborted) await new Promise(resolve=>signal.addEventListener('abort',resolve,{once:true}));
      return;
    }
    let cursor=-1, draft='', queue, active, step;
    while (!closed && !signal?.aborted) {
      const page=(await history({sessionId:id,maxMessages:200},signal)).result.value;
      if (page) {
        if (cursor<0) {
          // replaySince is responsible for the saved prefix. Also return the
          // current turn to a new reader with no cursor, including its clock.
          const start=page.events.findLast(e=>e.type==='turn/start');
          cursor=start ? start.seq-1 : page.cursor;
        }
        if (page.cursor<cursor || page.events[0]?.seq>cursor+1) return;
        for (const event of page.events) {
          if (event.seq<=cursor) continue;
          cursor=event.seq;
          if (event.type==='turn/start') active=event.data.turn;
          if (event.type==='step/start') step=event.data.step;
          if (event.type==='turn/end') active=undefined;
          if (['turn/start','step/start','assistant/message','turn/end'].includes(event.type)) draft='';
          sessionSignal.bump(id,cursor);
          yield {payload:{type:'session/event',sessionId:id,event}};
        }
      }
      // Only ephemeral deltas and queue updates cross the control channel.
      // Never replay a full response from the preview or replace a saved row.
      if (active && visible(id) && page?.events.at(-1)?.type!=='assistant/message') {
        const view=await invoke('sessions','preview',{sessionId:id}).catch(()=>null);
        if (view?.turn===active && view.step===step && view.text?.startsWith(draft) && view.text.length>draft.length) {
          const text=view.text.slice(draft.length);
          draft=view.text;
          yield {payload:{type:'session/event',sessionId:id,event:{type:'assistant/chunk',time:Date.now(),
            data:{turn:active,step,chunk:{type:'text-delta',text}}}}};
        }
        if (Array.isArray(view?.queue) && JSON.stringify(view.queue)!==queue) {
          queue=JSON.stringify(view.queue);
          yield {payload:{type:'session/queue',sessionId:id,items:view.queue}};
        }
      }
      await pause(running.has(id) || !page ? 260 : 900,undefined,{signal});
    }
  }
  const desktop={apiProxy:base};
  const driver={home,visible,history,sqlite:routed,refresh,
    async workbench(request) {
      if (!catalog) await refresh();
      // Preserve the previous desktop pairing while a running Harness still
      // has the old module loaded. New profiles use this same disk reader.
      if (!catalog) return forward(request,root);
      return require('./desktop-harness.js').dispatchHarness(desktop,request);
    },
    async reply(method,payload,res) {
      const {sendJson}=require('../shared/http-util');
      const response=await invoke('reply',method,payload).catch(()=>null);
      last=0;
      invalidateSessionList(ctx);
      return response ? sendJson(res,response.status,response.result) : sendJson(res,503,{ok:false,error:offline().result.error});
    }
  };
  for (const [domain,names] of Object.entries(methods)) {
    const namespace=base[domain] ||= {};
    for (const method of names) namespace[method]=async ({payload={}}={})=>{
      if (method==='list' && domain==='sessions') {
        await refresh();
        return catalog || ok({items:[]});
      }
      if (method==='list' && domain==='workspace') {
        const response=await invoke(domain,method,{}).catch(()=>null);
        if (response?.result?.ok) projects=response;
        if (!projects) return ok({items:[]});
        const value=projects.result.value;
        const items=Array.isArray(value)?value:value.items;
        const assigned=new Set((items||[]).flatMap(row=>row.sessionIds||[]));
        const pending=[...known.keys()].filter(id=>visible(id) && !assigned.has(id) && !known.get(id).workspaceId);
        if (items?.length && !pending.length) return projects;
        return ok({...value,items:[...(items||[]),{workspaceId:defaultWorkspace,title:'默认工作区',path:'',sessionIds:pending}]});
      }
      if (domain==='sessions' && method==='create' && payload.workspaceId===defaultWorkspace) {
        payload={...payload};
        delete payload.workspaceId;
      }
      if (payload.sessionId && !validId(payload.sessionId)) return missing();
      const response=await invoke(domain,method,payload).catch(()=>null);
      if (response?.result?.ok && !['models','projections','attachment','search'].includes(method)) {
        last=0;
        const id=response.result.value?.sessionId;
        if (domain==='sessions' && method==='create' && validId(id)) known.set(id,{sessionId:id,blank:true});
        if (domain==='sessions' && method==='prompt') running.add(payload.sessionId);
        invalidateSessionList(ctx);
      }
      return response || (method==='search'?ok({items:[]}):offline());
    };
  }
  base.sessions.history=({payload,rpcId},signal)=>history(payload,signal,undefined,rpcId!=='mobile-stats');
  base.events.mux=stream;
  // The host can start new turns while no chat is open. Refresh only the
  // control directory. Bodies always come from the local session store.
  const timer=setInterval(()=>{
    if (!closed && (catalog || fs.existsSync(path.join(root,'local.json')))) void refresh(true).catch(()=>{});
  },1500);
  timer.unref();
  const {attach}=require('./agent-registry.js');
  const detach=[attach(ctx,'deepseek',driver),attach(desktop,'deepseek',driver)];
  driver.close=()=>{closed=true;clearInterval(timer);for (const remove of detach) remove();};
  return driver;
}

module.exports={installHarness};
