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

test('the board uses the current turn before the live stream, independently of last activity', () => {
  const [task] = homeSessions([group(row('task', 2, {running: true}))]);
  assert.equal(sessionTime(task, now, now - 206000), '03:26');
  assert.equal(sessionTime(task, now, now / 1000 - 3601), '1:00:01');
  task.session.runningSince = now - 3599000;
  assert.equal(sessionTime(task, now, now - 3000), '59:59');
  assert.equal(sessionTime(task, now + 1000), '1:00:00');
  assert.equal(sessionTime(task, now + 86401000), '25:00:00');
  task.session.runningSince = now / 1000 - 72;
  assert.equal(sessionTime(task, now), '01:12');
  task.session.runningSince = now + 100;
  task.session.turnStartedAt = now - 12000;
  assert.equal(sessionTime(task, now), '00:12');
  task.waiting = '等你回答';
  assert.equal(sessionTime(task, now), '等你回答');
  const [past] = homeSessions([group(row('past', 3600))]);
  assert.equal(sessionTime(past, now), '1 小时前');
});

test('missing turn timestamps show the time observed on this device until the true start arrives', () => {
  const running = {running: true, runningSince: NaN};
  const load = (at, props, previous, device = 'pc') =>
    prepare(codeexSessionRows([group(row('task', 900, {...running, ...props}))]), [], device, previous, at)[0];
  const first = load(now, {});
  const previous = new Map([[first.key, first]]);
  assert.equal(sessionTime(first, now), '≥00:00');
  const refresh = load(now + 10000, {updatedAt:now + 10000}, previous);
  assert.equal(sessionTime(refresh, now + 15000, now + 17000), '≥00:15');
  const synced = load(now + 10000, {runningSince:now - 60000}, previous);
  assert.equal(sessionTime(synced, now + 15000), '01:15');
  assert.equal(sessionTime(load(now + 10000, {}, previous, 'laptop'), now + 15000), '≥00:05');
  const next = load(now + 10000, {lastTurn:{endedAt:now + 7000}}, previous);
  assert.equal(sessionTime(next, now + 15000), '≥00:05');
});
