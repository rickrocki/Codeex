const test = require('node:test');
const assert = require('node:assert/strict');
const {codeexSessionRows} = require('../src/drawer');
const {homeSessions: prepare, splitSessions, recentDisplay, sessionTime} = require('../src/app/home/homeSessions');
const homeSessions = (groups, devices, id) => prepare(codeexSessionRows(groups, devices), devices, id);

const now = 1760000000000;
const row = (id, age, props) => ({sessionId: id, title: id, updatedAt: now - age * 1000, ...props});
const group = (...sessions) => ({name: 'Pilot', sessions});
const ids = list => list.map(x => x.session.sessionId);

test('waiting and running tasks, unread results and recent sessions never duplicate one another', () => {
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
  assert.deepEqual(splitSessions(rows, 'new').unread, []);
  assert.deepEqual(ids(splitSessions(rows, 'failed').unread), ['failed']);
  assert.equal(working[1].detail, 'DSH · Pilot · 选择目录');
  assert.equal(working[1].waiting, '等你回答');
  assert.equal(working[1].deviceId, 'pc');
  assert.deepEqual(ids(splitSessions(rows, '目录').working), ['ask']);
  assert.equal(splitSessions(rows, ' pilot ').recent.length, 2);
});

test('the eight newest recent sessions are independent of running and pending tasks', () => {
  const jobs = Array.from({length: 9}, (_, i) => row('run-' + i, i, {running: true}));
  const past = Array.from({length: 24}, (_, i) => row('past-' + i, 100 - i, {completed: i % 2 === 0}));
  const rows = homeSessions([group(...jobs, ...past, row('ask', 200, {pendingInteraction: 'question'}))]);
  const {working, recent, unread} = splitSessions(rows);
  assert.equal(working.length, 10);
  assert.equal(working[0].session.sessionId, 'ask');
  const collapsed = recentDisplay(recent, false, false);
  assert.equal(collapsed.canExpand, true);
  assert.deepEqual(ids(collapsed.visible), ['past-23', 'past-21', 'past-19', 'past-17', 'past-15', 'past-13', 'past-11', 'past-9']);
  assert.equal(unread.length, 12);
  assert.equal(collapsed.visible.filter(item => item.unread).length, 0);
  assert.deepEqual(recentDisplay(recent, true, false), {visible: recent, canExpand: true});
  assert.deepEqual(recentDisplay(recent, false, false), collapsed);
  const matches = splitSessions(rows, 'past').recent;
  assert.equal(matches.length, 12);
  assert.deepEqual(recentDisplay(matches, false, true), {visible: matches, canExpand: false});
});

test('all unread results are visible and reading them restores the usual recent limit', () => {
  const past = Array.from({length: 9}, (_, i) => row('past-' + i, i, {completed: true}));
  const {recent, unread} = splitSessions(homeSessions([group(...past)]));
  assert.deepEqual(recent, []);
  assert.equal(unread.length, 9);
  const read = splitSessions(homeSessions([group(...past.map(item => ({...item, completed:false})))]));
  assert.deepEqual(read.unread, []);
  assert.equal(recentDisplay(read.recent, false, false).visible.length, 8);
  for (const count of [0, 1, 7, 8]) {
    const subset = read.recent.slice(0, count);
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
  assert.equal(sessionTime(first, now), '00:00');
  const refresh = load(now + 10000, {updatedAt:now + 10000}, previous);
  assert.equal(sessionTime(refresh, now + 15000, now + 17000), '00:15');
  const synced = load(now + 10000, {runningSince:now - 60000}, previous);
  assert.equal(sessionTime(synced, now + 15000), '01:15');
  assert.equal(sessionTime(load(now + 10000, {}, previous, 'laptop'), now + 15000), '00:05');
  const next = load(now + 10000, {lastTurn:{endedAt:now + 7000}}, previous);
  assert.equal(sessionTime(next, now + 15000), '00:05');
});

test('chat, swipe preview and remounted board keep 01:20 until a new turn', t => {
  const {useChatStart, rememberBoard} = require('../src/chat/turnClock');
  t.mock.method(Date, 'now', () => now);
  const react = {useLayoutEffect: fn => fn()};
  const chat = {deviceId:'desk', sessionId:'codex-42', running:true, startMs:now-80000};
  const load = (extra={}, id='desk') => prepare([{session:{...chat, deviceId:id, startMs:undefined, ...extra}}],
    [], id, null, now)[0];
  assert.equal(useChatStart(react, chat), now-80000);
  assert.equal(sessionTime(load(), now), '01:20');
  rememberBoard([load()], () => ({turnWallTime:now}), now);
  rememberBoard([], () => null, now);
  assert.equal(sessionTime(load({runningSince:now}), now+1000), '01:21');
  assert.equal(sessionTime(load({}, 'other'), now), '00:00');
  assert.equal(useChatStart(react, {...chat, startMs:undefined}), now-80000);
  assert.equal(sessionTime(load({lastTurn:{endedAt:now-1000}}), now), '00:00');
  rememberBoard([load({running:false})], () => null, now);
  assert.equal(sessionTime(load(), now), '00:00');
});

test('board holds the last known stream start when a snapshot drops timestamps', () => {
  const {rememberBoard} = require('../src/chat/turnClock');
  const [task] = homeSessions([group(row('stream-42', 1, {running:true}))], [], 'pc');
  rememberBoard([task], () => ({turnWallTime:now-80000}), now);
  rememberBoard([task], () => undefined, now);
  assert.equal(sessionTime(task, now+2000, now), '01:22');
});

test('board details include service, single host and workspace without repeating Codex', () => {
  const devices = [{deviceId:'desk', name:'Office', groups:[
    group(row('dsh-1', 2)), {...group(row('other', 3)), workspaceId:'aihub-local-codex-app'},
    group(row('codex-2', 1))]}];
  assert.deepEqual(homeSessions([], devices).map(r => r.detail),
    ['Codex · Office · Pilot', 'DSH · Office · Pilot', 'Codex · Office · Pilot']);
  devices[0].name = 'Codex · Office';
  assert.equal(homeSessions([], devices)[0].detail, 'Codex · Office · Pilot');
});
