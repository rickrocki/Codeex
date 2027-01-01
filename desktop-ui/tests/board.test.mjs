import {test} from 'node:test'
import assert from 'node:assert/strict'
import {frameFor, defaultRects, normalize, restore, boardState, layer, detach, dragRect} from '../src/layout.ts'

const frame=frameFor(4,1300,900)
const origin={x:150,y:250,w:350,h:320}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' !== '+b)

test('all eight default layouts fill complete rows without overlap on wide and small screens',()=>{
  const rows=[[1],[2],[1,2],[2,2],[2,3],[3,3],[3,4],[4,4]]
  for (const [width,height] of [[1680,980],[837,520],[420,350]]) {
    for (const [index,counts] of rows.entries()) {
      const f=frameFor(index+1,width,height)
      const rects=defaultRects(index+1,f)
      assert.equal(rects.length,index+1)
      let y=f.gap
      for (const count of counts) {
        const row=rects.splice(0,count)
        let x=f.gap
        for (const r of row) {
          close(r.x,x)
          close(r.y,y)
          assert.ok(r.w>=176 && r.h>=230)
          x+=r.w+f.gap
        }
        close(x,f.w)
        y+=row[0].h+f.gap
      }
      close(y,f.h)
    }
  }
})

test('saved geometry scales proportionally and stays reachable after a viewport change',()=>{
  const saved=normalize(origin,frame)
  const r=restore(saved,frameFor(4,2600,1800))
  for (const key of Object.keys(origin)) close(r[key],origin[key]*2)
  const small=frameFor(1,270,300)
  const edge=restore({x:.92,y:.96,w:.08,h:.04},small)
  assert.ok(edge.w>=176 && edge.h>=230)
  close(edge.x+edge.w,small.w)
  close(edge.y+edge.h,small.h)
})

test('persistent layers retain relative order and ignore corrupt, duplicate or missing card state',()=>{
  const rect=normalize(origin,frame)
  const state=boardState({order:['b','gone','b','a'],manual:{a:rect,b:{...rect,y:null},c:{...rect,w:-1},gone:rect}},['a','b','c'])
  assert.deepEqual(state.order,['b','a','c'])
  assert.deepEqual(Object.keys(state.manual),['a'])
  assert.deepEqual(boardState(null,['c']).order,['c'])
  assert.deepEqual(layer(state.order,'a','front'),['b','c','a'])
  assert.deepEqual(layer(state.order,'c','back'),['c','b','a'])
  assert.deepEqual(layer(state.order,'b','up'),['a','b','c'])
  assert.deepEqual(layer(state.order,'c','down'),['b','c','a'])
  assert.equal(layer(state.order,'c','up'),state.order)
})

test('dragging a full-width or full-height card frees the constrained axis while keeping the grab point',()=>{
  const r=defaultRects(1,frame)[0]
  const smaller=detach(r,frame,.25,.75,35,32)
  assert.ok(smaller.w<r.w && smaller.h<r.h)
  close(smaller.x+smaller.w*.25,r.x+r.w*.25)
  close(smaller.y+smaller.h*.75,r.y+r.h*.75)
  assert.deepEqual(detach(r,frame,.25,.75,0,0),r)
})

test('all four corner handles anchor their opposite point and respect minimums and bounds',()=>{
  for (const mode of ['nw','ne','se','sw']) {
    for (const delta of [-1500,-11,0,49,1500]) {
      const {rect:r}=dragRect(origin,mode,delta,delta,frame,[])
      assert.ok(r.w>=176 && r.h>=230)
      assert.ok(r.x>=0 && r.y>=0 && r.x+r.w<=frame.w && r.y+r.h<=frame.h)
      if (mode.includes('w')) close(r.x+r.w,origin.x+origin.w)
      else close(r.x,origin.x)
      if (mode.includes('n')) close(r.y+r.h,origin.y+origin.h)
      else close(r.y,origin.y)
    }
  }
})

test('edges, adjacent cards and centered gaps have alignment guides, Alt bypasses all snapping',()=>{
  const near=dragRect(origin,'move',-138,-249,frame,[])
  assert.equal(near.rect.x,10)
  assert.equal(near.rect.y,0)
  assert.equal(near.guides.length,2)
  const left={x:10,y:270,w:225,h:310},right={...left,x:800}
  const adjacent=dragRect(origin,'move',98,20,frame,[left])
  assert.equal(adjacent.rect.x,245)
  const gaps=dragRect(origin,'move',190,20,frame,[left,right])
  close(gaps.rect.x,342.5)
  const marks=gaps.guides.filter(g=>g.gap)
  assert.equal(marks.length,2)
  close(marks[0].length,marks[1].length)
  const free=dragRect(origin,'move',190,20,frame,[left,right],true)
  assert.equal(free.rect.x,340)
  assert.equal(free.guides.length,0)
})

test('all eight panes fit the minimum window without horizontal scrolling',()=>{
 const frame=frameFor(8,754,512)
 assert.equal(frame.w,754)
 for(const r of defaultRects(8,frame)){
   assert.ok(r.x+r.w<=754 && r.y+r.h<=512)
 }
})
