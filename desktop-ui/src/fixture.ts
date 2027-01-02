// Local browser exercises only. Production dead-code elimination removes this module.
const groups=['默认工作区','Pilot','日常办公','网站开发','数据分析','设计素材'].map((name,i)=>({id:'g'+i,name,path:'Documents / '+name}))
const sampleRuns=Number(location.hash.match(/^#runs=(\d+)$/)?.[1])||3
const codexRows:any[]=['整理本周项目进展与会议纪要','核对月度报表中的差异','优化安卓端会话切换速度','桌面端安装包兼容性测试','重构登录页和用户中心','分析季度销售数据','设计应用图标与配色方案','更新文件互传使用说明','检查工作区的存储占用','梳理项目文档目录','整理客户回访记录','设备状态与通知同步','新版本界面评审'].map((title,i)=>({
  title,id:'s'+i, workspace:'g'+[2,4,1,1,3,4,5,1,0,0,2,1,1][i],time:Date.now()-(1+i*i)*60000,
  running:i<2+sampleRuns, waiting:i<2,
  runningSince:i<4?Date.now()-[812000,43000,4253000,138000][i]:undefined,
  origin:['phone','desktop','codex','desktop'][i], status:['待确认','待回答','正在读取文件','正在运行测试','正在修改文件'][i]
}))
const conversations=new Map()
const requests:any={
 s0:[{type:'question/requested',rpcId:'q1',questions:[{id:'a',question:'本周会议纪要需要导出为哪种格式？',options:[{label:'PDF',description:'适合打印与分发'},{label:'Word',description:'方便继续修改'}]},{id:'b',question:'需要附上哪些材料？',multiSelect:true,options:[{label:'项目进度表'},{label:'里程碑清单'}]}]}],
 s1:[{type:'approval/requested',rpcId:'a1',approvalId:'abc',reason:'核对报表计算结果',command:'npm test'}]}
const harnessRows=codexRows.map(row=>({...row,id:'dsh:'+row.id,origin:row.origin==='codex'?undefined:row.origin}))
for(const [id,cards] of Object.entries(requests)) requests['dsh:'+id]=structuredClone(cards)
const panel={devices:[{name:'日常手机',id:'p1',tier:'full',connected:true,lastSeenAt:Date.now()},
  {name:'备用手机',id:'p2',tier:'readonly',connected:false,lastSeenAt:Date.now()-3600000,lastInteractionAt:Date.now()-3610000}],relay:'connected',lan:'listening',pairing:true,lanEnabled:true,relayUrls:['https://relay.example.invalid'],name:'Pilot 工作站'}
const items=['周会记录.pdf','项目计划.docx','设计参考.png'].map((name,i)=>({name,direction:i===1?'toPhone':'toDesktop',deviceId:'p1',size:1052750*(i+1),id:'f'+i,createdAt:Date.now()}))
let islandEnabled=false, testUntil=0
function mockIsland(b:{enabled?:boolean,test?:boolean}){
 const mode=location.hash
 if(mode==='#island=error')throw Error('暂时无法读取灵动岛状态。')
 if(typeof b.enabled==='boolean'){islandEnabled=b.enabled;testUntil=0}
 const connected=islandEnabled&&mode!=='#island=offline'
 const busy=mode==='#island=busy'
 if(b.test){
   if(!connected||busy)throw Error('请在 WinRust 已连接且任务空闲时测试。')
   testUntil=Date.now()+3200
 }
 const label=!connected?'':busy?'Codex · 2 个任务 · 运行中':Date.now()<testUntil?'Pilot · 测试提示':''
 return {enabled:islandEnabled,connected,label}
}
export async function simulate(op:string,b:any,files?:File[]){
 if(op==='island')return mockIsland(b)
 if(op==='dropFiles')return (files||[]).map(f=>({name:f.name,path:'C:/demo/'+f.name,size:f.size}))
 if(op==='imagePreview'){
   const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=660
   const ctx=canvas.getContext('2d')!
   const bg=ctx.createLinearGradient(0,0,1200,660);bg.addColorStop(0,'#c5e3ff');bg.addColorStop(1,'#fce1ef')
   ctx.fillStyle=bg;ctx.fillRect(0,0,1200,660)
   ctx.fillStyle='#163051';ctx.font='bold 36px Segoe UI';ctx.fillText('季度销售趋势',60,82)
   for(const [i,h] of [145,258,206,151,269,245,343,370,348,406,387,427].entries()){
     ctx.fillStyle=i===11?'#196beb':'#69a8fc';ctx.beginPath();ctx.roundRect(60+90*i,565-h,64,h,12);ctx.fill()
     ctx.fillStyle='#304567';ctx.font='22px Segoe UI';ctx.fillText((i+1)+' 月',70+i*90,610)
   }
   return {dataUrl:canvas.toDataURL(),width:1200,height:660}
 }
 const harness=b.engine==='deepseek'
 const rows=harness?harnessRows:codexRows
 const r=rows.find(t=>t.id===b.id)
 if(op==='panel'||op==='device'||op==='config'||op==='revoke')return panel
 if(op==='update')return {version:'3.15',autoUpdate:true}
 if(op==='transfer')return {items,busy:false}
 if(op==='capture'){const c=document.createElement('canvas');c.width=64;c.height=64;return {name:'区域截图.png',dataUrl:c.toDataURL()}}
 if(op==='list')return {rows:structuredClone(rows),groups}
 if(op==='phone')return {devices:panel.devices.length,connected:1,name:panel.name,lan:panel.lan,relay:panel.relay}
 if(op==='cache'||op==='search')return op==='search'?[]:{rows:[]}
 if(op==='create'){const id=(harness?'dsh:':'')+crypto.randomUUID();rows.unshift({id,title:'新对话',time:Date.now(),workspace:b.group});conversations.set(id,[]);return {sessionId:id}}
 if(op==='workspace'){const g={name:b.name,id:crypto.randomUUID(),path:b.name};groups.push(g);return {workspace:{workspaceId:g.id}}}
 if(op==='options'){
   const model=harness?'dsh:model:example':'gpt-6.3-astra'
   const name=harness?'DeepSeek':'GPT-6.3-Astra'
   const efforts=[{id:'high',name:'High'},{id:'xhigh',name:'Extra High'},{id:'max',name:'Max'},{id:'ultra',name:'Ultra'}]
   const reasoningEffort=location.hash==='#effort=default'?undefined:harness?'high':'xhigh'
   return {groups:[{models:[{id:model,name,reasoning:{efforts}}]}],current:{model,reasoningEffort},permissions:{currentValue:'workspace-write'}}
 }
 if(op==='rename'){r.title=b.title;return {}}
 if(op==='answer'){requests[r.id]=requests[r.id].filter((c:any)=>c.rpcId!==b.rpcId);r.waiting=!!requests[r.id].length;return {}}
 if(op==='stop'){r.waiting=false;r.running=false;delete r.origin;delete r.runningSince;delete r.status;if(r.id.endsWith('s3'))conversations.delete(r.id);return {}}
 if(op==='history'||op==='send'){
   if(!conversations.has(r.id))conversations.set(r.id,[{role:'user',seq:1,text:'请帮我'+r.title+'。',files:[],time:r.time},{role:'assistant',seq:2,text:'已整理出需要关注的部分，正在核对细节。\n\n- 检查现有工作区与项目资料\n- 汇总本次修改记录',time:r.time,files:[]}])
   const msgs=conversations.get(r.id)
   if((r.id==='s3'||r.id==='dsh:s3') && msgs.length===2){
     msgs[1].text='我会先检查安装包，再验证覆盖升级。'
     msgs.push({role:'assistant',seq:3,text:'正在检查设备配对和中继设置。',time:r.time+100,files:[]})
     if(!r.running)msgs.push({role:'assistant',seq:4,text:'安装包通过兼容性测试，覆盖升级后配对和中继设置均已保留。',time:Date.now(),files:[]})
   }
   if(r.id==='s5'||r.id==='dsh:s5'){msgs[1].files=['C:/demo/季度销售趋势.png','C:/demo/汇总.xlsx'];msgs[1].text='季度销售趋势已整理完成。\n\n![销售趋势](C:/demo/季度销售趋势.png)'}
   const composer=b.prediction&&!r.running?{seq:2,text:'请再按月份列出同比变化。'}:undefined
   if(op==='send'){r.time=Date.now();if(!msgs.length)r.title=b.text.split('\n')[0].slice(0,48);msgs.push({role:'user',seq:msgs.length+1,text:b.text,time:Date.now(),files:[]});if(!r.running){r.runningSince=Date.now();r.origin='desktop'}r.running=true;return {delivery:'started'}}
   return {composer,origin:r.origin,runningSince:r.runningSince,rows:structuredClone(msgs),turn:r.running?'t1':null,live:'',running:r.running,activity:r.status,
     capabilities:harness?{send:true,model:true,queue:true,stop:true,files:true,images:true,answer:true}:undefined,
     steps:msgs.length<2?[]:[{seq:1,text:'读取了 2 个文件 · 查看了目录',state:'done'},{seq:2,text:r.running?'正在运行测试':'运行测试通过',state:r.running?'running':'done'}],
     cards:r.waiting?requests[r.id]:[],queued:[],more:false}
 }
 return {}
}