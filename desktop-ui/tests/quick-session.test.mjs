import test from 'node:test'
import assert from 'node:assert/strict'
import {get, writable} from 'svelte/store'
import {boardDraft, boardWorkspace, startFromBoard} from '../src/quick-session.js'

const message='  保留首行空格\n换行、中文和 English.  '
function edited(text=message) {
  const value=boardDraft()
  value.update(d=>({...d,text}))
  return value
}

test('the board respects the selected workspace and never silently redirects a missing project',()=>{
  const groups=[{id:'default'},{id:'work'},{id:'other'}]
  const draft=get(boardDraft())
  assert.equal(boardWorkspace(groups,'',draft),groups[0])
  assert.equal(boardWorkspace(groups,'work',draft),groups[1])
  const choice={...draft,target:'other'}
  assert.equal(boardWorkspace(groups,'',choice),groups[2])
  assert.equal(boardWorkspace(groups,'work',choice),groups[1])
  assert.equal(boardWorkspace(groups,'work',{...choice,scope:'work'}),groups[2])
  assert.equal(boardWorkspace(groups.slice(0,2),'',choice),undefined)
})

test('empty input, missing workspace and a full eight-card board cannot submit',async()=>{
  let calls=0
  for (const [text,group,open] of [[' \n\t','a',true],[message,undefined,true],[message,'a',false]]) {
    const quick=edited(text)
    await startFromBoard(quick,group,()=>open,()=>{calls++})
    assert.equal(get(quick).text,text)
  }
  assert.equal(calls,0)
})

for (const [group,id] of [['work','codex-abc'],['dsh:work','dsh:abc']]) {
  test('create once and send exactly the board draft to '+id,async()=>{
    const quick=edited(), calls=[]
    const create=Promise.withResolvers(), send=Promise.withResolvers()
    const start=()=>startFromBoard(quick,group,()=>true,(op,args)=>{
      calls.push([op,args])
      return op==='create'?create.promise:send.promise
    })
    const pending=start()
    assert.equal(await start(),undefined)
    create.resolve({sessionId:id})
    await Promise.resolve()
    assert.equal(await start(),undefined)
    send.resolve({delivery:'received'})
    assert.deepEqual(await pending,{id})
    assert.deepEqual(calls,[['create',{group}],['send',{id,text:message,mode:'start',files:[],images:[]}]])
    assert.equal(get(quick).text,'')
    assert.equal(get(quick).phase,'')
  })
}

test('connection failure during create keeps the original board draft',async()=>{
  const quick=edited()
  await assert.rejects(startFromBoard(quick,'a',()=>true,async()=>{throw Error('offline')}),/offline/)
  assert.equal(get(quick).text,message)
  assert.equal(get(quick).phase,'')
})

test('unconfirmed send keeps the text in the resulting card without sending twice',async()=>{
  const quick=edited(), target={text:writable('')}, calls=[]
  const result=await startFromBoard(quick,'a',()=>true,async op=>{
    calls.push(op)
    if (op==='create') return {sessionId:'codex-xyz'}
    throw Error('uncertain')
  },id=>{assert.equal(id,'codex-xyz');return target})
  assert.deepEqual(result,{id:'codex-xyz',issue:'uncertain'})
  assert.equal(get(target.text),message)
  assert.equal(get(quick).text,'')
  assert.deepEqual(calls,['create','send'])
})
