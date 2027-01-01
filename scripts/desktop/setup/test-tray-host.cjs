const fs=require('node:fs'),http=require('node:http'),crypto=require('node:crypto')
const mode=process.argv[2], key=crypto.randomBytes(32).toString('hex')
if(!/^tray-test-(idle|wait|uncertain|force)$/.test(require('node:path').basename(process.cwd())) || fs.existsSync('data')) throw Error('Expected new tray fixture');
const server=http.createServer((req,res)=>{
 if(req.headers['x-codeex-control']!==key){res.writeHead(403);return res.end()}
 const idle=mode==='idle'||fs.existsSync('idle')
 if(req.url==='/codeex/exit-status'){
   if(mode==='uncertain'&&!idle){res.writeHead(503);return res.end()}
   if(mode==='uncertain'&&!fs.existsSync('read-start')){
     fs.writeFileSync('read-start','1')
     const pending=setInterval(()=>{
       if(!fs.existsSync('release-read')&&!res.destroyed)return
       clearInterval(pending)
       if(!res.destroyed)res.end(JSON.stringify({idle:true}))
     },25)
     return
   }
   res.setHeader('Content-Type','application/json')
   return res.end(JSON.stringify({idle,active:idle?0:2,pending:false}))
 }
 if(req.url==='/codeex/stop'&&req.method==='POST'){
   req.resume()
   const first=!fs.existsSync('stop-request')
   fs.writeFileSync('stop-request','1')
   if(!idle||mode==='wait'&&first){res.writeHead(409);return res.end()}
   return res.end('{"ok":true}',()=>{fs.writeFileSync('normal-exit','1');process.exit(0)})
 }
 res.writeHead(404);res.end()
})
process.stdin.resume()
process.stdin.on('end',()=>{fs.writeFileSync('stdin-end','1');process.exit(0)})
server.listen(0,'127.0.0.1',()=>{fs.mkdirSync('data');fs.writeFileSync('data/host.json',JSON.stringify({key,port:server.address().port,pid:process.pid}))})
