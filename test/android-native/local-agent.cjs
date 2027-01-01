'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {zstdCompressSync} = require('node:zlib');
const {listen} = require('../../lib/mobile/desktop-pipe.js');
const {handler} = require('../../lib/mobile/harness-control.js');

// A real current-user pipe. The simulated desktop owns the session log and
// provides only controls. There is deliberately no sessions.history method.
module.exports = function start(home) {
  if (!fs.existsSync(path.join(home,'interop-test'))) throw Error('Test home required');
  const root=path.join(home,'harness'), pipe=path.join(root,'storages','pilot-desktop');
  const id='session-local-demo', workspaceId='local-dsh';
  const cwd=path.join(home,'local-notes');
  const dir=path.join(root,'sessions','notes',id);
  fs.mkdirSync(dir,{recursive:true});
  fs.mkdirSync(cwd,{recursive:true});
  const file=path.join(dir,'session.v4.jsonl.zstd');
  const summary={sessionId:id,cwd,title:'本地同步',workspaceId,running:false,updatedAt:Date.now()};
  let seq=-1,turn=0;
  function append(type,data,time=Date.now()){
    const row=type==='session'?{type,id,version:4,cwd}:{type,data,time,seq:++seq};
    fs.appendFileSync(file,zstdCompressSync(Buffer.from(JSON.stringify(row)+'\n')));
    summary.updatedAt=time;
  }
  append('session');
  append('session/title',{title:summary.title});
  const ok=value=>({result:{ok:true,value}});
  const model={provider:'deepseek',model:'deepseek-flash'};
  const api={workspace:{list:async()=>ok({items:[{workspaceId,title:'本地笔记',path:cwd,sessionIds:[id]}]})},
    sessions:{
      list:async()=>ok({items:[{...summary}]}),
      create:async()=>ok({sessionId:id}),
      selectModel:async()=>ok({selected:true}),
      models:async()=>ok({current:model,defaultModel:model,routable:true,routableProviders:['deepseek'],groups:[{id:'deepseek',name:'DeepSeek',
        models:[{id:model.model,name:'DeepSeek Flash'}]}]}),
      projections:async()=>ok({values:{}}),
      prompt:async({payload:p})=>{
        if(p.sessionId!==id) throw Error('wrong session');
        fs.appendFileSync(path.join(home,'local-prompts'),JSON.stringify({mode:p.mode,id:p.requestId})+'\n');
        const current=++turn;
        const at=Date.now();
        summary.running=true;
        append('turn/start',{turn},at);
        append('user/message',{source:{kind:'user',rpcId:p.requestId},role:'user',content:p.content},at+1);
        const delay=fs.existsSync(path.join(home,'slow-turn'))?8000:700;
        setTimeout(()=>{
          if(current!==turn || !summary.running) return;
          append('assistant/message',{turn,step:1,message:{role:'assistant',content:[
            {type:'text',text:'本地回复 '+current}]}},at+delay);
          append('step/end',{turn,step:1},at+delay);
          setTimeout(()=>{
            if(current!==turn || !summary.running)return;
            append('workspace/changes',{turn},at+delay+999);
            append('turn/end',{turn,reason:{kind:'completed'}},at+delay+1000);
            summary.running=false;
          },1000);
        },delay);
        return ok({accepted:true});
      },
      cancel:async()=>{append('turn/end',{turn,reason:{kind:'aborted'}});summary.running=false;return ok({});}
    }};
  const ctx={logger:{warn(){}}};
  const close=listen(ctx,pipe,handler(ctx,api),true);
  return {home:root,close};
};
