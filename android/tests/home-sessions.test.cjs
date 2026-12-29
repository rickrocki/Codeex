const test = require('node:test');
const assert = require('node:assert/strict');
const {codeexSessionRows} = require('../src/drawer');
const {homeSessions: prepare, splitSessions, sessionTime} = require('../src/app/home/homeSessions');
const homeSessions = (groups, devices, id) => prepare(codeexSessionRows(groups, devices), devices, id);

const now = 1760000000000;
const row = (id, age, props) => ({sessionId: id, title: id, updatedAt: now - age * 1000, ...props});
const group = (...sessions) => ({name: 'Pilot', sessions});
const ids = list => list.map(x => x.session.sessionId);

test('pending questions outrank running, then unread, then recent without duplication', () => {
  const rows = homeSessions([group(
    row('unread', 3, {completed: true}), row('old', 100), row('archived', 0, {archived: true}),
    row('run', 2, {running: true, completed: true}), row('new', 1),
    row('ask', 90, {running: true, pendingInteraction: 'question', pendingCard: {questions: [{question: '选择目录'}]}}),
    row('approval', 5, {pendingInteraction: 'approval'}), row('failed', 1, {lastTurnError: true}),
  )], [], 'pc');
  const {working, unread, recent} = splitSessions(rows);
  assert.deepEqual(ids(working), ['approval', 'ask', 'run']);
  assert.deepEqual(ids(unread), ['failed', 'unread']);
  assert.deepEqual(ids(recent), ['new', 'old']);
  assert.equal(working[1].detail, 'Pilot · 选择目录');
  assert.equal(working[1].waiting, '等你回答');
  assert.equal(working[1].deviceId, 'pc');
  assert.deepEqual(ids(splitSessions(rows, '目录').working), ['ask']);
  assert.equal(splitSessions(rows, ' pilot ').recent.length, 2);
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
