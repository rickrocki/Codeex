'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const H = require('../runtime/hermes');
const { modules } = require('../src/graph.json');
const { PilotStore } = require('../../lib/mobile/pilot-sync.js');
const sync = require('../src/pilotSync');
global.HermesInternal = { concat: String.prototype.concat };

function android(request) {
  const values = new Map(), removed = [];
  const storage = {
    getItem: async k => values.get(k) || null,
    setItem: async (k,v) => values.set(k,v),
    removeItem: async k => values.delete(k),
  };
  const cache = new Map([[500,{default:storage}], [1466,{clearConversationCache:async (_,id) => removed.push(id)}],
    [1742,{mirrorEnvelopeOf:()=>''}]]);
  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const info = modules.find(m => m.id === id);
    const mod = {exports:{}};
    cache.set(id, mod.exports);
    require('../'+info.path)(H)(globalThis, load, null, null, mod, mod.exports, info.deps);
    cache.set(id, mod.exports);
    return mod.exports;
  }
  const api = {...load(1740).sessionDomain, request: async (...args)=>({status:200,body:await request(...args)}), base: p => p, headers:()=>({}),
    unwrap: r=>r.body, session:{ deviceId:'phone', instanceId:'host' }};
  return { api, values, removed, load };
}

test('real Android sessionsPage merges SQLite deltas, restores order and purges deleted chats', async t => {
  const db = new PilotStore(':memory:');
  t.after(() => db.close());
  let items = [{sessionId:'a',title:'A'}, {sessionId:'b',title:'B'}];
  const calls = [];
  const {api,removed} = android(async path => {
    const url = new URL(path, 'http://local');
    assert.equal(url.searchParams.get('pilotSync'),'1');
    const result = db.catalog('phone', {ok:true,items,revision:'v',emptyConfirmed:!items.length},
      url.searchParams.get('pilotSince'));
    calls.push(result);
    return result;
  });
  assert.deepEqual((await api.sessionsPage()).items,items);
  assert.ok(sync.enabled(api.session));
  items = [{sessionId:'b',title:'New'},items[0]];
  assert.deepEqual((await api.sessionsPage()).items,items);
  assert.equal(calls.at(-1).items.length,1);
  items = items.slice(1);
  assert.deepEqual((await api.sessionsPage()).items,items);
  assert.deepEqual(removed,['b']);
  assert.equal(calls.at(-1).items.length,0);
  items = [];
  assert.deepEqual((await api.sessionsPage()).items,[]);
  assert.deepEqual(removed,['b','a']);
});

test('actual Android message requests negotiate a generation and preserve paging',async () => {
  const calls=[];
  const {api}=android(async path=>{
    calls.push(new URL(path,'http://local').searchParams);
    return {ok:true,items:[],lastSeq:4,pilotGeneration:'g'};
  });
  await api.messages('chat');
  assert.equal(calls[0].get('pilotSync'),'1');
  await api.messages('chat',undefined,50,4);
  assert.equal(calls[1].get('pilotGeneration'),'g');
  await api.messages('chat',4);
  assert.equal(calls[2].has('pilotSync'),false);
  await api.sessionHead('chat');
  assert.equal(calls[3].get('pilotGeneration'),'g');
});
