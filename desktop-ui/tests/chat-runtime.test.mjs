import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {compile} from 'svelte/compiler'
import {marked} from 'marked'
import {performance} from 'node:perf_hooks'
import {
  reconcileRows, reconcileStatus, reconcileSteps, operationGroups, pollDelay, cachedRenderer, readScheduler, questionAnswer, toggleOption, capturedImage, retainAnswers, elapsed, watchClock, taskInfo, sourceLabel,
} from '../src/chat-runtime.js'

const rows=(n,start=1)=>Array.from({length:n},(_,i)=>({
  seq:start+i,role:'assistant',files:[],tools:{read:1},text:'### 文件检查 '+(start+i)+'\n\n- 逐项检查\n- 通过',
}))
test('one unchanged page causes zero new row or status references',()=>{
  const prev=rows(48)
  assert.equal(reconcileRows(prev,null),prev)
  assert.equal(reconcileRows(prev,structuredClone(prev)),prev)
  const meta={running:true,turn:'t',activity:'running',cards:[],steps:[{seq:1}],queued:[],capabilities:{send:true}}
  assert.equal(reconcileStatus(meta,{...structuredClone(meta),rows:prev}),meta)
  const next=reconcileStatus(meta,{...structuredClone(meta),rows:prev,live:'正在读取'})
  assert.equal(next.steps,meta.steps)
  assert.equal(next.live,'正在读取')
  assert.ok(!('rows' in next))
  assert.notEqual(reconcileStatus(next,{...next,cards:[{approvalId:'new'}]}),next)
  assert.equal(reconcileStatus(next,{}).live,undefined)
})

test('append, rollback, edit, attachment and preloaded history use the actual transcript',()=>{
  const prev=rows(300)
  const page=rows(48,254)
  const appended=reconcileRows(prev,page,true)
  assert.equal(appended[0],prev[0])
  assert.equal(appended[299],prev[299])
  assert.equal(appended.length,301)
  assert.equal(reconcileRows(appended,rows(48,254),true),appended)
  page[3].text='edited'
  page[4].files.push('changed.png')
  const changed=reconcileRows(appended,page,false)
  assert.equal(changed.length,48)
  assert.equal(changed[3].text,'edited')
  assert.equal(changed[4].files[0],'changed.png')
  assert.equal(changed[5],prev[258])
  assert.deepEqual(reconcileRows(changed,[],true),[])
})

test('ten panes can reuse rendered Markdown on repeated activation',t=>{
  let parses=0
  const markdown=cachedRenderer(text=>{parses++;return marked.parse(text)})
  const pages=Array.from({length:10},(_,i)=>rows(48,100*i+1))
  function render(){
    for (const page of pages)
      for (const m of page.slice(-32)) markdown(m,m.text)
  }
  const start=performance.now()
  render()
  const first=performance.now()-start
  const t0=performance.now()
  for (let i=0;i<100;i++) render()
  const hits=performance.now()-t0
  assert.equal(parses,320)
  markdown(pages[0][20],'updated')
  assert.equal(parses,321)
  t.diagnostic('10 panes × 32 messages, marked only. First pass '+first.toFixed(2)+' ms; 100 cached passes '+hits.toFixed(2)+' ms, 32,000 cache hits')
})

test('identical six-pane polling cycles back off while respecting external watch leases',t=>{
  function count(ms,focused,running,legacy){
    let n=0
    for (let elapsed=0;elapsed<ms;n++) {
      const delay = legacy?(running?(focused?360:1600):(focused?5500:17000)):pollDelay(focused,running,n)
      if (running) assert.ok(delay<7000)
      elapsed+=delay
    }
    return n
  }
  for (const running of [false,true]) {
    const total=old=>count(60000,true,running,old)+5*count(60000,false,running,old)
    t.diagnostic('Six unchanged '+(running?'running':'idle')+' cards over 60s, simulated history polls '+total(true)+' => '+total(false))
    assert.ok(total(false)<total(true))
  }
  assert.ok(pollDelay(true,true,0)<=360)
  assert.ok(pollDelay(true,true,30,true)>pollDelay(true,true,0,true))
})

test('passive reads reserve capacity for the focused card, skip offscreen work and recover from failure',async()=>{
  const queue=readScheduler(3)
  const live=()=>true
  const passive=()=>false
  const pending=[]
  const calls=[]
  const block=()=>queue(()=>new Promise(resolve=>{calls.push('background');pending.push(resolve)}),passive,live)
  const jobs=[block(),block()]
  const stale=queue(()=>assert.fail('offscreen'),passive,passive)
  const active=queue(()=>{calls.push('active');return 'ok'},live,live)
  assert.equal(await active,'ok')
  assert.deepEqual(calls,['background','background','active'])
  pending.forEach(r=>r())
  await Promise.all(jobs)
  assert.equal(await stale,undefined)
  await assert.rejects(queue(()=>{throw Error('busy')},live,live),/busy/)
  assert.equal(await queue(()=>true,live,live),true)
})

test('answer choices support both single and multi-select',()=>{
  const q={id:'q',multiSelect:true}
  const one=toggleOption(q,undefined,'one')
  const two=toggleOption(q,one,'two')
  assert.deepEqual(questionAnswer(q,two).selected,['one','two'])
  assert.deepEqual(toggleOption(q,two,'one').selected,['two'])
  assert.deepEqual(toggleOption({},one,'two').selected,['two'])
  assert.equal(questionAnswer(q,{custom:'free'}).custom,'free')
})

test('screenshots are sized as attachments, cancellation and bad values add nothing',()=>{
  assert.equal(capturedImage(null),null)
  for (const [payload,size] of [['YQ==',1],['YWI=',2],['YWJj',3]]) {
    const data='data:image/png;base64,'+payload
    assert.deepEqual(capturedImage({name:'capture.png',dataUrl:data}),{name:'capture.png',data,size,image:true})
  }
  for (const dataUrl of ['data:image/png;base64,','data:image/png;base64,YQ=','bad','data:text/html;base64,YQ=='])
    assert.throws(()=>capturedImage({dataUrl}))
})
test('only the settled request loses its answers, status-only waiting hints also refresh',()=>{
  const drafts={first:{index:1},second:{index:2}}
  assert.equal(retainAnswers(drafts,[{rpcId:'second'},{rpcId:'first'}]),drafts)
  assert.deepEqual(retainAnswers(drafts,[{rpcId:'second'}]),{second:drafts.second})
  assert.deepEqual(retainAnswers(drafts,[]),{})
  const status=reconcileStatus({},{externalPending:'请前往原窗口确认'})
  assert.equal(status.externalPending,'请前往原窗口确认')
  assert.equal(reconcileStatus(status,{}).externalPending,undefined)
})

test('task duration uses the real start even across remounts, hour rollover and sleep',()=>{
  const since=Date.parse('2026-01-01T00:00:00Z')
  for (const [delay,value] of [[0,'00:00'],[990,'00:00'],[59830,'00:59'],[60000,'01:00'],[3599999,'59:59'],[3600000,'01:00:00'],[97045000,'26:57:25']]) {
    assert.equal(elapsed(since,since+delay),value)
  }
  for (const bad of [0,null,undefined,Number.NaN,'173114',-1,since+100]) assert.equal(elapsed(bad,since),'')
})

test('hidden timers stop ticking and rejoin a single clock at current wall time',()=>{
  const doc=new EventTarget(), samples=[], scheduled=new Map()
  let now=2456,next=0
  const stop=watchClock(t=>samples.push(t),doc,()=>now,(fn,delay)=>{
    scheduled.set(++next,{fn,delay})
    return next
  },id=>scheduled.delete(id))
  assert.deepEqual(samples,[2456])
  assert.equal(scheduled.get(1).delay,544)
  now=3002
  scheduled.get(1).fn()
  assert.equal(scheduled.size,1)
  doc.hidden=true
  doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(scheduled.size,0)
  now=431250
  doc.hidden=false
  doc.dispatchEvent(new Event('visibilitychange'))
  assert.deepEqual(samples,[2456,3002,431250])
  assert.equal(scheduled.size,1)
  stop()
  doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(scheduled.size,0)
  assert.equal(samples.length,3)
})

test('task source and timer refresh independently of chat messages; stop and new turns drop stale values',()=>{
  const row={running:true,runningSince:1700000000000,origin:'phone'}
  assert.deepEqual(taskInfo(row),{since:row.runningSince,origin:'phone'})
  const state=reconcileStatus({},row)
  assert.deepEqual(taskInfo(row,state),taskInfo(row))
  assert.equal(reconcileStatus(state,{...row,rows:[]}),state)
  const revision=reconcileStatus(state,{...row,origin:'desktop',runningSince:row.runningSince+6000})
  assert.equal(taskInfo(row,revision).origin,'desktop')
  assert.equal(taskInfo(row,revision).since,row.runningSince+6000)
  const next=reconcileStatus(revision,{running:true,runningSince:row.runningSince+7000})
  assert.equal(taskInfo(row,next).origin,undefined)
  const idle=reconcileStatus(next,{running:false})
  assert.deepEqual(taskInfo(row,idle),{since:null,origin:undefined})
  assert.equal(taskInfo({running:false,runningSince:row.runningSince}).since,null)
  assert.equal(taskInfo({running:true,time:row.runningSince}).since,null)
  assert.equal(sourceLabel('Codex','codex'),'独立 Codex')
  assert.equal(sourceLabel('Codex','phone'),'Codex · 手机')
  assert.equal(sourceLabel('DeepSeek','desktop'),'DeepSeek · 电脑')
  assert.equal(sourceLabel('Codex',undefined),'Codex')
})

for (const name of ['App','ChatTimer','ChatOperations','ChatSource','Pane','Chat','ChatChoices','ChatMessage','ChatPrompt','ChatPicture']) test(name+' compiles in isolation',()=>{
  const source=readFileSync(new URL('../src/'+name+'.svelte',import.meta.url),'utf8')
  assert.ok(compile(source,{filename:name+'.svelte',generate:'client'}).js.code.length>0)
})

test('operation history keeps earlier pages, accepts live status without message changes and drops stale data',()=>{
  const head=[{seq:72,live:'正在搜索网页',text:''}]
  const old=[{seq:15,text:'读取了文件'},{seq:72,text:'overlap'}]
  const paged=reconcileSteps(head,{steps:old},{before:72})
  assert.deepEqual(paged,[old[0],head[0]])
  assert.equal(reconcileSteps(paged,{oldest:72,rows:null,steps:structuredClone(head)},{expanded:true}),paged)
  const done={seq:72,text:'搜索了网页 · 命令失败'}
  const next=reconcileSteps(paged,{oldest:72,rows:null,steps:[done]},{expanded:true})
  assert.deepEqual(next,[old[0],done])
  assert.deepEqual(reconcileSteps(next,{oldest:72,rows:[],steps:[]}),[])
  const reopened=operationGroups(rows(80),structuredClone(next),false)
  assert.deepEqual(reopened.get(72).map(s=>s.text),['搜索了网页','命令失败'])
  assert.equal(reopened.get(72)[1].state,'error')
  assert.equal(reopened.get(15).length,1)
  assert.equal(reopened.get(15)[0].text,'读取了文件')
})

test('DeepSeek tool-only events retain order, live status and the prior message anchor',()=>{
  const messages=[{seq:2,role:'user'},{seq:6,role:'assistant',tools:{read:2}}]
  const steps=[{seq:1,text:'查看目录'},{seq:3,text:'搜索',state:'done'},{seq:4,text:'构建',state:'running'}]
  const groups=operationGroups(messages,steps,true)
  assert.equal(groups.get(null)[0].text,'查看目录')
  assert.deepEqual(groups.get(2),steps.slice(1).map(({seq,...info})=>info))
  assert.equal(groups.get(6)[0].text,'读取文件 ×2')
  assert.deepEqual(operationGroups(messages,steps,false).get(2).at(-1),{text:'构建',state:undefined})
  assert.equal(operationGroups([],steps,true).get(null).length,3)
})
