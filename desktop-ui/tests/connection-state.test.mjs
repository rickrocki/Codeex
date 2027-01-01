import {test} from 'node:test'
import assert from 'node:assert/strict'
import {channel,deviceLabel,deviceDetails,pairingChanged} from '../src/connection-state.js'

test('UI separates route status, phone channel, previous activity and stale data',()=>{
  assert.equal(channel('connected',false),'已连接')
  assert.equal(channel('listening',false),'监听中')
  assert.equal(channel('connected',true),'状态未知')
  assert.equal(channel('unrecognized',false),'状态未知')
  const now=Date.now(), phone={connected:false,lastSeenAt:now-65000}
  assert.equal(deviceLabel(phone,false,now),'未检测到长连接 · 1 分钟前通信')
  assert.equal(deviceLabel({...phone,connected:true},false,now),'在线 · 1 分钟前通信')
  assert.equal(deviceLabel({...phone,connected:true},true,now),'状态未知 · 1 分钟前通信')
  assert.equal(deviceLabel({},false,now),'状态未知 · 暂无通信记录')
  assert.match(deviceDetails({...phone,lastInteractionAt:now-70000}),/最近通信.*\n最近操作/)
})
test('QR survives changing device order, traffic and presence but closes on pairing changes',()=>{
  const a={id:'a',tier:'full',connected:true}, b={id:'b',tier:'readonly'}
  assert.equal(pairingChanged([a,b],[b,{...a,connected:false,lastSeenAt:Date.now()}]),false)
  assert.equal(pairingChanged([a],[a,b]),true)
  assert.equal(pairingChanged([a],[b]),true)
  assert.equal(pairingChanged([a],[{...a,tier:'readonly'}]),true)
})
