import test from 'node:test'
import assert from 'node:assert/strict'
import {reasoningLabel,effortSummary} from '../src/reasoning.js'
test('effort names use Chinese for known variants and preserve custom labels',()=>{
  for (const [value,label] of [['MAX','最大'],['ultra','超高'],['x-high','极高'],['Extra High','极高'],['medium','中'],['persistent','持续执行']])assert.equal(reasoningLabel(value),label)
  assert.equal(reasoningLabel('provider.max','Max'),'最大')
  assert.equal(reasoningLabel('custom','专用'),'专用')
})

test('summary always names the selected effort even with a missing or stale catalog',()=>{
  assert.equal(effortSummary('xhigh'),'极高')
  assert.equal(effortSummary('extra-high',[{id:'high',name:'High'}]),'极高')
  assert.equal(effortSummary('provider-id',[{id:'provider-id',name:'Max'}]),'最大')
  assert.equal(effortSummary('provider-id',[{id:'provider-id',name:'扩展推理'}]),'扩展推理')
})
test('a blank effort remains default and is never promoted to a configured level',()=>{
  const levels=Object.freeze([Object.freeze({id:'xhigh',name:'Extra High'})])
  for (const value of [undefined,null,'','default']) assert.equal(effortSummary(value,levels),'默认')
  assert.equal(effortSummary('xhigh',levels),'极高')
  assert.equal(effortSummary('none',levels),'关闭')
})
