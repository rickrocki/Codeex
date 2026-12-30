const test = require('node:test');
const assert = require('node:assert/strict');
const {codeexSessionRows} = require('../src/drawer');
const {homeSessions: prepare, splitSessions, recentDisplay, sessionTime} = require('../src/app/home/homeSessions');
const homeSessions = (groups, devices, id) => prepare(codeexSessionRows(groups, devices), devices, id);

const now = 1760000000000;
const row = (id, age, props) => ({sessionId: id, title: id, updatedAt: now - age * 1000, ...props});
const group = (...sessions) => ({name: 'Pilot', sessions});
const ids = list => list.map(x => x.session.sessionId);

test('pending questions outrank running and recent rows keep their update order and unread markers', () => {
  const rows = homeSessions([group(
    row('unread', 3, {completed: true}), row('old', 100), row('archived', 0, {archived: true}),
    row('run', 2, {running: true, completed: true}), row('new', 1),
    row('ask', 90, {running: true, pendingInteraction: 'question', pendingCard: {questions: [{question: '选择目录'}]}}),
    row('approval', 5, {pendingInteraction: 'approval'}), row('failed', 1, {lastTurnError: true}),
  )], [], 'pc');
  const {working, unread, recent} = splitSessions(rows);
  assert.deepEqual(ids(working), ['approval', 'ask', 'run']);
  assert.deepEqual(ids(unread), ['failed', 'unread']);
  assert.deepEqual(ids(recent), ['new', 'failed', 'unread', 'old']);
  assert.deepEqual(recent.filter(item => item.unread), unread);
  assert.equal(working[1].detail, 'Pilot · 选择目录');
  assert.equal(working[1].waiting, '等你回答');
  assert.equal(working[1].deviceId, 'pc');
  assert.deepEqual(ids(splitSessions(rows, '目录').working), ['ask']);
  assert.equal(splitSessions(rows, ' pilot ').recent.length, 4);
});

test('the eight newest recent sessions are independent of running and pending tasks', () => {
  const jobs = Array.from({length: 9}, (_, i) => row('run-' + i, i, {running: true}));
  const past = Array.from({length: 12}, (_, i) => row('past-' + i, 100 - i, {completed: i % 2 === 0}));
  const rows = homeSessions([group(...jobs, ...past, row('ask', 200, {pendingInteraction: 'question'}))]);
  const {working, recent, unread} = splitSessions(rows);
  assert.equal(working.length, 10);
  assert.equal(working[0].session.sessionId, 'ask');
  const collapsed = recentDisplay(recent, false, false);
  assert.equal(collapsed.canExpand, true);
  assert.deepEqual(ids(collapsed.visible), ['past-11', 'past-10', 'past-9', 'past-8', 'past-7', 'past-6', 'past-5', 'past-4']);
  assert.equal(unread.length, 6);
  assert.equal(collapsed.visible.filter(item => item.unread).length, 4);
  assert.deepEqual(recentDisplay(recent, true, false), {visible: recent, canExpand: true});
  assert.deepEqual(recentDisplay(recent, false, false), collapsed);
  const matches = splitSessions(rows, 'past').recent;
  assert.equal(matches.length, 12);
  assert.deepEqual(recentDisplay(matches, false, true), {visible: matches, canExpand: false});
});

test('recent header offers expansion only above eight, even when all results are unread', () => {
  const past = Array.from({length: 9}, (_, i) => row('past-' + i, i, {completed: true}));
  const {recent, unread} = splitSessions(homeSessions([group(...past)]));
  assert.equal(recentDisplay(recent, false, false).visible.length, 8);
  assert.equal(unread.length, 9);
  for (const count of [0, 1, 7, 8]) {
    const subset = recent.slice(0, count);
    assert.deepEqual(recentDisplay(subset, false, false), {visible: subset, canExpand: false});
  }
});

test('session keys, open targets and batch read entries are scoped to each computer', () => {
  const a = row('shared', 20, {completed: true});
  const b = row('shared', 10, {completed: true});
  const groups = [group(a)];
  const rows = homeSessions(groups, [
    {deviceId: 'a', name: 'Home', groups: [...groups, group(row('shared', 60))]},
    {deviceId: 'b', name: 'Work', groups: [group(b)]},
  ]);
  const result = splitSessions(rows);
  assert.deepEqual(result.unread.map(x => x.deviceId), ['b', 'a']);
  assert.notEqual(rows[0].key, rows[1].key);
  assert.equal(result.unread[0].session.deviceId, 'b');
  assert.equal(splitSessions(rows, 'home').unread.length, 1);
  assert.equal(a.deviceId, undefined);
});

test('a task moves from working to unread to recent only after the corresponding state changes', () => {
  const sections = props => splitSessions(homeSessions([group(row('job', 0, props))]));
  assert.deepEqual(ids(sections({running: true}).working), ['job']);
  assert.deepEqual(ids(sections({completed: true}).unread), ['job']);
  assert.deepEqual(ids(sections({completed: false}).recent), ['job']);
  assert.deepEqual(splitSessions(homeSessions([], null)), {working: [], unread: [], recent: []});
});

test('elapsed time does not use last activity as a start time', () => {
  const [task] = homeSessions([group(row('task', 2, {running: true}))]);
  assert.equal(sessionTime(task, now), '运行中');
  assert.equal(sessionTime(task, now, now + 100), '运行中');
  assert.equal(sessionTime(task, now, now - 206000), '03:26');
  assert.equal(sessionTime(task, now, now / 1000 - 3601), '1:00:01');
  const [past] = homeSessions([group(row('past', 3600))]);
  assert.equal(sessionTime(past, now), '1 小时前');
});
