'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');
const { SessionControl } = require('../lib/mobile/codex/control.js');
const { Streams } = require('../lib/mobile/codex/streams.js');

const id = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
const row = { id, active: false };
const payload = { content: [{ type: 'text', text: 'next' }] };
const sessionId = 'codex-' + id;

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pilot-queue-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const runtime = {
    active: new Map(), pendingInputs: new Map(), settings: { file: path.join(dir, 'settings') },
    catalog: { require: async () => row }, streams: new Streams(),
    desktop: { status: async () => ({ owners: new Map() }) },
    transcript: async () => ({ lastTurnId: 't', events: [{ data: { reason: { kind: 'completed' } } }] }),
  };
  const open = () => {
    const control = new SessionControl(runtime);
    t.after(() => control.dispose());
    runtime.streams.queueSnapshot = key => control.queueItems(key.slice(6));
    return control;
  };
  return { runtime, open };
}

test('restart restores queued messages to the dock and only delivers after the matching successful turn', async t => {
  const { runtime, open } = fixture(t);
  const first = open();
  first.enqueue(row, {turnId:'t'}, payload, 'mobile:1');
  first.dispose();
  const restored = open();
  const signal = new AbortController();
  const watch = runtime.streams.listen(sessionId, signal.signal);
  t.after(() => signal.abort());
  const list = (await watch.next()).value.payload;
  assert.equal(list.type, 'session/queue');
  assert.equal(list.items[0].placement, 'queued');
  assert.equal(list.items[0].message.content[0].text, 'next');
  let writes = 0;
  runtime.submit = async (target, body, receipt) => {
    assert.equal(body.afterTurnId, 't');
    assert.equal(receipt, 'mobile:1');
    writes++;
    return {turnId:'next'};
  };
  restored.canDeliver = () => false;
  await restored.drain(id);
  assert.equal(writes, 0);
  restored.canDeliver = () => true;
  await restored.drain(id);
  assert.equal(writes, 1);
  assert.deepEqual((await watch.next()).value.payload.items, []);
  await watch.return();
  restored.dispose();
  assert.deepEqual(open().queueItems(id), []);
});

test('interruption and an ambiguous receipt cannot start another turn after a reconnect', async t => {
  const { runtime, open } = fixture(t);
  const c = open();
  const original = runtime.transcript;
  c.enqueue(row, {turnId:'t'}, payload, 'mobile:1');
  let writes = 0;
  runtime.submit = async () => { writes++; throw new Error('lost receipt'); };
  runtime.transcript = async () => ({ lastTurnId: 't', events: [{data:{reason:{kind:'aborted'}}}] });
  await c.drain(id);
  assert.equal(writes, 0);
  assert.equal(c.snapshot(id, {}, false).delivery, 'paused');
  await c.update(row, c.queueItems(id)[0].id, {kind:'remove'});
  runtime.transcript = original;
  c.enqueue(row, {turnId:'t'}, payload, 'mobile:2');
  await assert.rejects(c.drain(id), /lost receipt/);
  c.dispose();
  const restored = open();
  await restored.drain(id);
  assert.equal(writes, 1);
  assert.equal(restored.snapshot(id, {}, false).delivery, 'uncertain');
});

test('mobile stop cannot follow a replaced turn, a missing token or two competing desktop writers', async t => {
  const { runtime, open } = fixture(t);
  const c = open();
  const calls = [];
  const status = { owners: new Map([[id, null]]) };
  runtime.desktop.status = async () => status;
  runtime.desktop.interrupt = async (key, target) => calls.push([key, target.turnId]);
  runtime.cache = new Map();
  runtime.changed = () => {};
  const stop = expectedTurnId => c.stop(row, { control:true, expectedTurnId });
  await assert.rejects(stop('first'), { code:'codex-sync' });
  status.owners.set(id, { turnId:'now' });
  await assert.rejects(stop('first'), { code:'codex-turn-changed' });
  await assert.rejects(stop(undefined), { code:'codex-sync' });
  assert.deepEqual(calls, []);
  await stop('now');
  assert.deepEqual(calls, [[id, 'now']]);
});
