'use strict';

// Loaded inside Harness. This endpoint lives on the per-user desktop pipe.
// It never registers HTTP routes, opens a relay, pairs phones or serves history.
const { createApiProxy } = require('./host-bridge.js');
const { listen } = require('./desktop-pipe.js');
const questions = require('./questions.js');
const approvals = require('./approvals.js');
const { pendingCardOf, pendingInteractionOf } = require('./session-flags.js');
const { promptOnceFor } = require('./session-cache.js');

const methods = {
  sessions: ['list','create','prompt','cancel','updateQueue','selectModel','models','projections',
    'rename','attachment','fork','search'],
  workspace: ['list','create','rename','delete','archiveSession','unarchiveSession','pinSession',
    'unpinSession','insertBefore','insertSessionBefore'],
  agentTeams: ['setEnabled'],
};
const allowed = (domain, method) => Object.hasOwn(methods,domain) && methods[domain].includes(method);
const validId = id => typeof id === 'string' && /^session-[a-zA-Z0-9_-]{1,128}$/.test(id);

async function answer(ctx,kind,body) {
  if (!validId(body.sessionId)) throw Error('session');
  let status, result;
  const res = {setHeader(){},writeHead(code){status=code;},end(data){result=JSON.parse(String(data));}};
  const handler = kind === 'approval' ? approvals.handleApprovalRespond : questions.handleQuestionRespond;
  await handler(ctx,{headers:{},body},res);
  return {status,result};
}
function handler(ctx, proxy) {
  const views = new Map();
  function preview(id) {
    if (!validId(id) || !proxy.events?.mux) return {};
    let view=views.get(id);
    if (!view) {
      if (views.size>=8) views.values().next().value.close();
      const abort=new AbortController();
      const close=()=>{
        clearTimeout(view.timer);
        if (views.get(id)===view) views.delete(id);
        abort.abort();
      };
      view={close,text:''};
      views.set(id,view);
      void (async()=>{
        try {
          for await (const frame of proxy.events.mux({payload:{sessionId:id}},abort.signal)) {
            const payload=frame.payload;
            if (payload?.sessionId!==id || abort.signal.aborted) continue;
            const e=payload.event;
            if (payload.type==='session/queue') view.queue=payload.items;
            if (e?.type==='assistant/chunk' && e.data?.chunk?.type==='text-delta') {
              const {turn,step,chunk}=e.data;
              if (view.turn!==turn || view.step!==step) view.text='';
              view.turn=turn;view.step=step;
              if (typeof chunk.text==='string') view.text=(view.text+chunk.text).slice(0,96000);
            } else if (['turn/start','turn/end','assistant/message'].includes(e?.type)) view.text='';
          }
        } catch { /* Durable events are read independently by Windows. */ }
        finally {close();}
      })();
    }
    clearTimeout(view.timer);
    view.timer=setTimeout(view.close,6000);
    view.timer.unref();
    return {turn:view.turn,step:view.step,text:view.text,queue:view.queue};
  }
  return async (_host,request) => {
    if (request.op !== 'control') throw Error('unsupported operation');
    const { domain, method, payload = {} } = request;
    if (domain==='sessions' && method==='preview') return preview(payload.sessionId);
    if (domain === 'reply' && ['question','approval'].includes(method)) return answer(ctx,method,payload);
    if (!allowed(domain,method) || payload.sessionId != null && !validId(payload.sessionId))
      throw Error('unsupported control');
    const call = () => proxy[domain][method]({payload,rpcId:'pilot-local',method:domain+'.'+method},
      AbortSignal.timeout(15000));
    if (domain === 'sessions' && method === 'prompt') {
      if (!validId(payload.sessionId) || typeof payload.requestId !== 'string' || !payload.requestId)
        throw Error('missing receipt');
      return promptOnceFor(ctx,payload.sessionId+':'+payload.requestId,call);
    }
    const response = await call();
    if (domain === 'sessions' && method === 'list' && response.result?.ok) {
      const value = response.result.value;
      const rows = (Array.isArray(value) ? value : value.items).filter(row=>validId(row?.sessionId));
      let teams=false;
      try { teams=!!ctx.get?.('agentTeams'); } catch { /* Optional service */ }
      return {result:{ok:true,value:{teams,items:rows.map(row=>{
        const id = row.sessionId;
        const pendingInteraction = pendingInteractionOf(id,row);
        const pendingCard = pendingCardOf(id,row);
        return {...row,...(pendingInteraction?{pendingInteraction}:{}),...(pendingCard?{pendingCard}:{})};
      })}}};
    }
    return response;
  };
}

function apply(ctx) {
  const host=ctx.isolate('apiProxy');
  const proxy=createApiProxy(host);
  host.reflect.provide('apiProxy',proxy);
  host.effect(()=>questions.installQuestionBridge(host));
  host.effect(()=>approvals.installApprovalBridge(host));
  const root=require('node:path').join(require('../shared/paths.js').dshHome(),'storages','pilot-desktop');
  host.effect(()=>listen(host,root,handler(host,proxy),true));
}
module.exports={apply,handler,methods,validId};
