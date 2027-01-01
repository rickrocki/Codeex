import {test} from 'node:test'
import assert from 'node:assert/strict'
import {indexCatalog,recentIds} from '../src/catalog.ts'
import {layout,MAX_CARDS} from '../src/layout.ts'

test('workspace children preserve server order, empty and unknown folders do not hide work',()=>{
 const groups=[{id:'a',name:'A'},{id:'b',name:'B'}]
 const rows=[{id:'c',workspace:'a',running:true},{id:'d',workspace:'a',waiting:true,running:true},{id:'e',workspace:'missing'}]
 const first=indexCatalog(rows,groups)
 assert.deepEqual(first.byGroup.get('a'),rows.slice(0,2))
 assert.equal(first.byGroup.get('b'),undefined)
 assert.deepEqual(first.waiting,[rows[1]])
 assert.deepEqual(first.running,[rows[0]])
 assert.deepEqual(first.history,[rows[2]])
 const next=indexCatalog([rows[2],rows[1]],groups)
 assert.equal(next.byId.c,undefined)
 assert.equal(next.byGroup.get('a').length,1)
})
test('10k sessions are each assigned exactly once, recents stay unique and bounded',()=>{
 const groups=Array.from({length:100},(_,i)=>({id:String(i),name:'工作区 '+i}))
 const rows=Array.from({length:10000},(_,i)=>({id:'c'+i,workspace:groups[i%100].id}))
 const {byGroup,byId}=indexCatalog(rows,groups)
 for(const items of byGroup.values())assert.equal(items.length,100)
 assert.deepEqual(recentIds(['missing','c40','c40'],['c81','c71'],rows,byId),['c40','c71','c81','c0','c1','c2','c3','c4','c5','c6','c7','c8'])
})
test('recently closed cards stay accessible and missing items never occupy slots',()=>{
 const rows=Array.from({length:25},(_,i)=>({id:'s'+i,workspace:'a'}))
 const {byId}=indexCatalog(rows,[])
 const list=recentIds(['s21','missing','s21','s10'],['s24','s23'],rows,byId)
 assert.equal(list.length,12)
 assert.deepEqual(list.slice(0,4),['s21','s10','s23','s24'])
 assert.deepEqual(recentIds(['s3'],[],[],{}),[])
 assert.deepEqual(recentIds(['s1','s1'],[],rows.slice(0,1),byId),['s1','s0'])
})
test('one to eight panes fill complete rows in tab order',()=>{
 const cases=[[12],[6,6],[12,6,6],[6,6,6,6],[6,6,4,4,4],[4,4,4,4,4,4],[4,4,4,3,3,3,3],[3,3,3,3,3,3,3,3]]
 assert.equal(cases.length,MAX_CARDS)
 cases.forEach((spans,i)=>{
   const g=layout(i+1,1100)
   assert.deepEqual(spans.map((_,k)=>g.span(k)),spans)
   assert.equal(g.lines*12,spans.reduce((x,y)=>x+y))
 })
 assert.deepEqual([0,1,2].map(k=>layout(3,780).span(k)),[12,6,6])
})