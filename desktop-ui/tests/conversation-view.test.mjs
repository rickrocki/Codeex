import test from 'node:test'
import assert from 'node:assert/strict'
import { conversationView } from '../src/conversation-view.js'
const u=seq=>({role:'user',seq,text:'request'})
const a=seq=>({role:'assistant',seq,text:'reply '+seq})
const rows=[u(1),a(2),a(4),a(6)]
const steps=new Map([[1,[{text:'search'}]],[4,[{text:'inspect'}]]])
const ids=list=>list.map(item=>item.message.seq)
test('finish keeps just request and final response, with all steps accessible',()=>{
  const active=conversationView(rows,steps,true)
  assert.deepEqual(ids(active),[1,2,4,6])
  const done=conversationView(rows,steps,false,'completed')
  assert.deepEqual(ids(done),[1,6])
  assert.deepEqual(done[1].process.map(item=>item.seq),[1,2,4])
  assert.equal(done[1].process[0].items[0].text,'search')
  assert.equal(done[1].process[2].message.text,'reply 4')
  assert.equal(rows.length,4)
})
test('current turn remains live without reopening completed turns',()=>{
  const mixed=[...rows,u(7),a(8),a(9)]
  assert.deepEqual(ids(conversationView(mixed,steps,true)),[1,6,7,8,9])
  assert.deepEqual(ids(conversationView(mixed,steps,false)),[1,6,7,9])
})
test('failed and interrupted turns preserve context, incomplete rows never become summaries',()=>{
  for(const reason of ['aborted','error','cancelled','interrupted'])
    assert.deepEqual(ids(conversationView(rows,steps,false,reason)),[1,2,4,6])
  assert.deepEqual(ids(conversationView([...rows,{role:'assistant',seq:8,text:''}],steps,false)),[1,2,4,6,8])
})
test('a plain answer adds no disclosure and a file-only result remains visible',()=>{
  assert.ok(!conversationView([u(1),a(2)],new Map(),false)[1].process)
  const page=conversationView([a(3),a(4),{role:'assistant',seq:5,files:['result.png']}],new Map(),false)
  assert.deepEqual(ids(page),[5])
  assert.equal(page[0].process.length,2)
})
