'use strict';
// Only the Harness plugin owns this endpoint. No LAN, relay or web routes.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const http = require('node:http');
const { randomBytes, timingSafeEqual } = require('node:crypto');
const home = () => path.join(os.homedir(),'.dsh','storages','pilot-desktop');
const ticket = root => path.join(root,'local.json');
function channel(root,id) {
  return process.platform==='win32' ? '\\\\.\\pipe\\Pilot.Harness.' + id : path.join(root,id+'.sock');
}
const token = () => randomBytes(32).toString('hex');
const unavailable = () => Object.assign(new Error('DeepSeek Harness offline'),{
  desktopMessage:'暂未连接 DeepSeek Harness。首次使用请退出 Harness，在本地安装包中选择「接入 DeepSeek Harness」，再打开 Harness。'
});
async function read(stream, max) {
  let n=0;
  const parts=[];
  for await (const part of stream) {
    if((n+=part.length)>max)throw Error('size');
    parts.push(part);
  }
  return JSON.parse(Buffer.concat(parts,n).toString('utf8'));
}
function listen(ctx, root=home(), handler, control=false) {
  const id=randomBytes(16).toString('hex'), secret=token(), file=ticket(root);
  const server=http.createServer(async(req,res)=>{
    const presented=String(req.headers['x-pilot-client']||'');
    if(req.url!=='/workbench'||req.method!=='POST'||req.headers.origin||!/^[a-f0-9]{64}$/.test(presented)||
       !timingSafeEqual(Buffer.from(presented),Buffer.from(secret))) {
      res.writeHead(403);res.end();return;
    }
    const send=value=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(value));};
    try{
      const request=await read(req,15*1024*1024);
      if(request.engine!=='deepseek'||request.id && !String(request.id).startsWith('dsh:'))throw Error('scope');
      const run=handler||require('./desktop-harness.js').dispatchHarness;
      const data=await run(ctx,request);
      send({ok:true,data});
    }catch(e){send({ok:false,error:e.desktopMessage||'Harness 请求失败。请重新打开会话核对状态。'});}
  });
  let disposed=false;
  const release=()=>{
    disposed=true;
    server.close();server.closeAllConnections?.();
    try{if(JSON.parse(fs.readFileSync(file,'utf8')).id===id)fs.unlinkSync(file);}catch{}
  };
  server.on('error',()=>ctx.logger?.warn?.('Pilot Desktop 本地通道不可用'));
  server.listen(channel(root,id),()=>{
    if(disposed){server.close();return;}
    try{
      fs.mkdirSync(root,{recursive:true,mode:0o700});
      const temp=path.join(root,id+'.tmp');
      fs.writeFileSync(temp,JSON.stringify({id,secret,...(control?{control:1}:{})}),{mode:0o600,flag:'wx'});
      fs.renameSync(temp,file);
    }catch {release();}
  });
  server.unref();
  return release;
}
async function forward(request, root=home()) {
  let reply;
  try{
    const {id,secret,control}=JSON.parse(await fs.promises.readFile(ticket(root),'utf8'));
    if (request.op==='control' && control!==1) throw unavailable();
    if(!/^[a-f0-9]{32}$/.test(id)||!/^[a-f0-9]{64}$/.test(secret))throw Error('invalid descriptor');
    reply=await new Promise((resolve,reject)=>{
      const call=http.request({socketPath:channel(root,id),path:'/workbench',method:'POST',agent:false,
        signal:AbortSignal.timeout(18500),headers:{'x-pilot-client':secret,'content-type':'application/json'}},
        res=>{if(res.statusCode!==200){res.resume();reject(unavailable());return;}
          read(res,32*1024*1024).then(resolve,reject);});
      call.on('error',reject);
      call.end(JSON.stringify(request));
    });
  }catch{
    if(!['list','options','search','cache','history'].includes(request.op))
      throw Object.assign(new Error('offline'),{desktopMessage:'Harness 尚未确认操作，请先核对会话，避免重复提交。'});
    throw unavailable();
  }
  if(!reply.ok)throw Object.assign(new Error('Harness'),{desktopMessage:reply.error});
  return reply.data;
}
module.exports={listen,forward,home};
