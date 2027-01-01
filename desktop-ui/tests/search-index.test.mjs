import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createSearchIndex} from '../src/search-index.js'
const names={'g0':'会议记录',g1:'Images 🧑‍🎨',g2:'Pilot 项目',g3:'DRAFT'}
function data(n) {
  const labels=['汇总本周项目进度','验证桌面安装流程','整理资料和改进布局','更新日报','Review Design','Prepare dashboard 🐈','新建会话']
  return Array.from({length:n},(_,i)=>({id:'id'+i,title:labels[i%labels.length]+' #'+i,workspace:'g'+(i%5)}))
}
function js(rows,names,text,hits=[]) {
  const query=text.trim().toLowerCase()
  if (!query) return rows.slice(0,80)
  const results=[],ids=new Set(hits)
  for (const row of rows) {
    if (ids.has(row.id) || row.title.toLowerCase().includes(query) ||
        names[row.workspace]?.toLowerCase().includes(query)) results.push(row)
    if (results.length===80) break
  }
  return results
}
// Emulate a local asset URL, never access the network.
async function asset(url) {
  assert.equal(url.protocol,'file:')
  assert.equal(url.pathname.endsWith('/src/search-core.wasm'),true)
  return new Response(await readFile(url))
}
test('JS pre-index, Wasm and missing-module fallback return the same ordered row objects',async t=>{
  t.mock.method(globalThis,'fetch',asset)
  const rows=data(5000)
  rows[4231].title='ΙΣ ß 😀 Project ∑ ㍿ İ'
  rows[239].title='\ud812abcdef'
  const find=createSearchIndex(rows,names)
  const compare=(q,hits=[])=>{
    const result=find(q,hits),expected=js(rows,names,q,hits)
    assert.equal(result.length,expected.length)
    expected.forEach((value,i)=>assert.strictEqual(result[i],value))
  }
  compare('日报')
  assert.equal(await find.ready,true)
  for (const q of ['','  ','汇总','Project','  dRaFT ','👋','\ud812','\ud83d','😀','🧑‍🎨','㍿','İ','i̇','ß','ΙΣ','#4568','记录','#0会议','a'.repeat(1025),'未发现']) {
    compare(q,['id0','id14','id104','id4997','id444','id14','nonexistent'])
    compare(q)
  }
  for (let n=0;n<rows.length;n+=31) compare(rows[n].title.slice(-5))
  const status=rows.map(row=>({...row,running:true}))
  const again=createSearchIndex(status,names)
  assert.equal(await again.ready,true)
  assert.strictEqual(again('#4230')[0],status[4230])
  const ordered=[...status].reverse()
  ordered[2]={...ordered[2],title:'Renamed'}
  const changed=createSearchIndex(ordered,{...names,g2:'Renamed Group'})
  assert.equal(await changed.ready,true)
  assert.deepEqual(changed('Renamed'),js(ordered,{...names,g2:'Renamed Group'},'Renamed'))
  compare('Renamed')
})
test('tiny, duplicate and replaced catalog can all be searched without Wasm',async t=>{
  t.mock.method(globalThis,'fetch',asset)
  const rows=data(3000)
  const canceled=createSearchIndex(rows,names)
  const small=createSearchIndex(rows.slice(0,25),names)
  assert.equal(await canceled.ready,false)
  assert.equal(await small.ready,false)
  assert.deepEqual(small('pilot'),js(rows.slice(0,25),names,'pilot'))
  const dup=[...rows,rows[10]]
  const find=createSearchIndex(dup,names)
  assert.equal(await find.ready,false)
  assert.deepEqual(find('missing',['id10']),js(dup,names,'missing',['id10']))
})
test('blocked or missing Wasm leaves all rows searchable',async t=>{
  t.mock.method(globalThis,'fetch',()=>Promise.reject(Error('offline')))
  const {createSearchIndex}=await import('../src/search-index.js?blocked')
  const rows=data(5000), find=createSearchIndex(rows,names)
  assert.equal(await find.ready,false)
  assert.deepEqual(find('日报'),js(rows,names,'日报'))
})
test('synthetic mixed search benchmark with warmed JS and Wasm',async t=>{
  t.mock.method(globalThis,'fetch',asset)
  const sample=[' #0','图','安装','🐈','dashboard','资料','未发现','项目','稀有标题 #2987',' #990','DESIGN','完整工作区 A']
  for (const size of [512,2048,10000,30000]) {
    const rows=data(size), t0=performance.now()
    const find=createSearchIndex(rows,names)
    const active=await find.ready, ms=performance.now()-t0
    function measure(run) {
      const samples=[]
      let total=0
      for(let round=0;round<7;round++){
        const start=performance.now()
        for(const q of sample)total+=run(q).length
        samples.push((performance.now()-start)/sample.length)
      }
      return {total,time:samples.slice(2).sort((a,b)=>a-b)[2]}
    }
    const optimized=measure(find),base=measure(q=>js(rows,names,q))
    const folded=rows.map(r=>[r.title.toLowerCase(),names[r.workspace]?.toLowerCase() || ''])
    const prepared=measure(text=>{
      const q=text.trim().toLowerCase(), results=[]
      for(let i=0;i<folded.length;i++) {
        if (folded[i][0].includes(q) || folded[i][1].includes(q)) results.push(rows[i])
        if (results.length===80) break
      }
      return results
    })
    assert.equal(optimized.total,base.total)
    assert.equal(prepared.total,base.total)
    t.diagnostic(size+' rows; indexed='+active+'; build including idle waits '+ms.toFixed(1)+'ms; median per-query JS '+base.time.toFixed(4)+'ms; pre-folded JS '+prepared.time.toFixed(4)+'ms; selected '+optimized.time.toFixed(4)+'ms')
  }
})