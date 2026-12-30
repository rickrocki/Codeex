'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os'), fs = require('node:fs'), path = require('node:path');
const { PilotStore } = require('../lib/mobile/pilot-sync.js');
const { createPilotWatch } = require('../lib/mobile/pilot-watch.js');
const page = (...items) => ({ ok:true, items, emptyConfirmed: !items.length });
const row = (sessionId,title) => ({sessionId,title});
const event = (seq,text) => ({ seq, type:'assistant/message', data:{text} });

test('directory cursor survives restart, isolates pairings and carries removals across offline changes', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'pilot-sync-'));
  const file = path.join(dir,'sync.db');
  let db = new PilotStore(file);
  t.after(()=>{db.close();fs.rmSync(dir,{recursive:true});});
  const a = row('a','A'), b = row('b','B'), c = row('c','C');
  const first = db.catalog('phone',page(a,b));
  db.catalog('phone',page(b,c));
  const other = db.catalog('tablet',page(b,c),first.pilot.cursor);
  assert.equal(other.pilot.reset,true);
  db.close();
  db = new PilotStore(file);
  const delta = db.catalog('phone',page(c,b),first.pilot.cursor);
  assert.deepEqual(delta.pilot.removed,['a']);
  assert.deepEqual(delta.items,[c]);
  assert.deepEqual(delta.pilot.order,['c','b']);
  for (const bad of [{...page(),stale:true}, {ok:true,items:[]}, {...page(a),hasMore:true}]) {
    assert.equal(db.catalog('phone',bad,delta.pilot.cursor).pilot,undefined);
  }
  assert.deepEqual(db.catalog('phone',page(c,b),delta.pilot.cursor).items,[]);
  assert.deepEqual(db.catalog('phone',page(),delta.pilot.cursor).pilot.removed.sort(),['b','c']);
});

test('expired cursor and database replacement force full reconciliation',t=>{
  const db = new PilotStore(':memory:');
  t.after(()=>db.close());
  const cursor=db.catalog('a',page(row('id','initial'))).pilot.cursor;
  for(let i=0;i<4250;i++) db.change('a','other','upsert');
  const next=db.catalog('a',page(row('id','final')),cursor);
  assert.equal(next.pilot.reset,true);
  assert.equal(db.catalog('a',page(),'unknown.33').pilot.reset,true);
});

test('rewrites and rollbacks invalidate sequence cursors, append and repeat do not',t=>{
  const db=new PilotStore(':memory:');
  t.after(()=>db.close());
  const a=event(1,'old'), b=event(2,'new'), c=event(1,'edited');
  const gen=db.history('chat',[a]);
  assert.equal(db.history('chat',[a,b]),gen);
  assert.equal(db.history('chat',[{event:a},{event:b}]),gen);
  assert.deepEqual(db.snapshot('chat').events,[a,b]);
  const edit=db.history('chat',[c,b]);
  assert.notEqual(edit,gen);
  const rollback=db.history('chat',[c]);
  assert.notEqual(rollback,edit);
  assert.equal(db.history('chat',[c,event(2,'replacement')]),rollback);
  assert.notEqual(db.history('chat',[event(400,'gap')],true),rollback);
  db.catalog('host',page(row('chat','demo')));
  db.catalog('host',page());
  assert.equal(db.snapshot('chat'),null);
  assert.deepEqual(db.read('chat'),[]);
});

test('large tool results never expose fingerprints to the message renderer',t=>{
  const db=new PilotStore(':memory:');
  t.after(()=>db.close());
  db.history('chat',[event(1,'z'.repeat(5*1024*1024))]);
  assert.equal(db.snapshot('chat'),null);
});

test('reconnecting only advertises device authorization, no history or files',async()=>{
  const frames=[];
  const watch=createPilotWatch({ctx:{}, sync:{},tunnelConnected:()=>true,
    getSidecar:()=>({pushSync:async x=>frames.push(x)}),credentialDigests:()=>['example']});
  await watch.pushMirror();
  await watch.pushMirror();
  assert.equal(frames.length,2);
  for(const frame of frames) {
    assert.deepEqual(Object.keys(frame).sort(),['at','creds','kind']);
    assert.equal(frame.kind,'pilotDigest');
  }
});
