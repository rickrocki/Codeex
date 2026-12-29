'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../android/src/notices.js'), 'utf8');
const task = (sessionId, extra) => ({ sessionId, title: '任务 ' + sessionId, running: true, ...extra });
const done = (id, turn = 1) => task(id, {
  running: false, completed: true, lastTurn: { status: 'completed', endedAt: turn * 1000, turn },
});
const ask = (id, rpcId = 'first') => task(id, {
  pendingInteraction: 'question', pendingCard: { rpcId },
});

function setup() {
  const timers = new Map(), shown = [];
  const mod = {
    setTimeout(fn, ms) { assert.equal(ms, 4000); timers.set(fn, ms); return fn; },
    clearTimeout(fn) { timers.delete(fn); },
  };
  vm.runInNewContext(source, mod);
  let data = {}, publish, change, activeChat;
  const snapshots = {
    getSnapshot: () => data,
    subscribe(fn) { publish = fn; return () => { publish = null; }; },
  };
  const app = {
    currentState: 'active',
    addEventListener(name, fn) {
      assert.equal(name, 'change');
      change = fn;
      return { remove() { change = null; } };
    },
  };
  const [refresh, dismiss, stop] = mod.codeexNoticeQueue(snapshots, app,
    { getActiveChat: () => activeChat }, item => shown.push(item));
  return {
    timers, shown, dismiss, stop,
    rows(items, id = 'pc', extra) {
      data = { ...data, [id]: { dataReady: true, online: true, items, ...extra } };
      publish?.();
    },
    chat(sessionId, deviceId = 'pc') { activeChat = { sessionId, deviceId }; refresh(); },
    focus(state) { app.currentState = state; change?.(state); },
    next() { assert.equal(timers.size, 1); [...timers.keys()][0](); },
  };
}

test('only new completions and unanswered questions appear, with one four-second timer at a time', () => {
  const t = setup();
  t.rows([done('old'), ask('pending'), task('one'), task('two')]);
  assert.equal(t.shown.length, 0);
  const items = [done('old'), ask('pending'), done('one'), ask('two')];
  t.rows(items);
  assert.equal(t.shown[0].type, 'completed');
  assert.equal(t.shown[0].title, '任务 one');
  const timer = [...t.timers.keys()][0];
  t.rows(items.map(item => ({ ...item })));
  assert.equal([...t.timers.keys()][0], timer);
  t.next();
  assert.equal(t.shown[1].type, 'question');
  assert.equal(t.dismiss(t.shown[0]), false);
  assert.equal(t.dismiss(t.shown[1]), true);
  assert.equal(t.shown.at(-1), null);
  assert.equal(t.timers.size, 0);
  assert.equal(items[2].completed, true);
  assert.equal(items[3].pendingInteraction, 'question');
});

test('current chat is scoped to a device, and opening a queued chat removes its notice', () => {
  const t = setup();
  t.chat('same');
  t.rows([task('same')]);
  t.rows([task('same'), task('queued')], 'other');
  t.rows([ask('same')]);
  t.rows([done('same')]);
  assert.equal(t.shown.length, 0);
  t.rows([ask('same'), done('queued')], 'other');
  assert.equal(t.shown[0].deviceId, 'other');
  t.chat('queued', 'other');
  t.chat('same', 'other');
  assert.equal(t.shown.length, 2);
  assert.equal(t.shown[1], null);
  assert.equal(t.timers.size, 0);
});

test('resolved cards disappear, a new question gets a new notice, and review cards stay silent', () => {
  const t = setup();
  t.rows([task('a')]);
  t.rows([ask('a')]);
  t.rows([ask('a')]);
  t.rows([ask('a', 'second')]);
  assert.equal(t.shown.length, 2);
  t.rows([task('a', { pendingInteraction: 'approval' })]);
  t.rows([task('a', { pendingInteraction: 'plan-review' })]);
  assert.equal(t.shown.at(-1), null);
  assert.equal(t.shown.length, 3);
});

test('idle, failed, aborted and archived rows are not completions, including stale snapshots', () => {
  const t = setup();
  t.rows([task('a'), task('b'), task('c'), task('d'), done('e', 3)]);
  t.rows([task('a', { running: false }), { ...done('b'), lastTurn: { status: 'failed' } },
    { ...done('c'), lastTurn: { status: 'aborted' } }, { ...done('d'), archived: true }, done('e', 2)]);
  assert.equal(t.shown.length, 0);
  t.rows([{ ...done('a'), running: true, completed: false }]);
  assert.equal(t.shown.length, 0);
  t.rows([done('a')]);
  assert.equal(t.shown.at(-1).type, 'completed');
  t.next();
  t.rows([done('a', 2)]);
  assert.equal(t.shown.at(-1).sessionId, 'a');
});

test('background, offline and unmount clear the queue without replaying existing notifications', () => {
  const t = setup();
  t.rows([task('a'), task('b')]);
  t.rows([done('a'), ask('b')]);
  t.focus('background');
  assert.equal(t.timers.size, 0);
  t.rows([done('b'), ask('c')]);
  t.focus('active');
  t.rows([done('b'), ask('c')]);
  t.rows([], 'pc', { online: false });
  t.rows([ask('d')]);
  assert.equal(t.shown.length, 2);
  t.rows([done('d')]);
  t.stop();
  assert.equal(t.timers.size, 0);
  t.rows([ask('d')]);
  assert.equal(t.shown.length, 3);
});
