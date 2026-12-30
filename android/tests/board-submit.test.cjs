const test = require('node:test');
const assert = require('node:assert/strict');
const {homeSessions, boardRows, splitSessions, reconcileSubmissions} = require('../src/app/home/homeSessions');
const {useBoardTasks} = require('../src/app/home/boardTasks');

test('the real home hook passes the selected target and settings to the board', t => {
  const H = require('../runtime/hermes');
  const previous = globalThis.HermesInternal;
  globalThis.HermesInternal = {concat:String.prototype.concat};
  t.after(() => { globalThis.HermesInternal = previous; });
  const factory = require('../src/app/home/useHomeComposer.2953')(H);
  const target = {deviceId:'pc', key:'work', workspaceId:'pilot', cwd:'/work', name:'Pilot'};
  const api = {session:{}};
  const deps = require('../src/graph.json').modules.find(m => m.id === 2953).deps;
  const mocks = {
    52:{useState:initial => [initial, () => {}], useEffect() {}, useRef:current => ({current}),
      useSyncExternalStore:(_, snapshot) => snapshot(), useMemo:compute => compute()},
    496:{c:size => Array(size).fill(Symbol.for('react.memo_cache_sentinel'))},
    498:{useT:() => key => key},
    1813:{normalizePath:path => path},
    2416:{draftKeyOf:() => 'home'},
    2954:{newSessionTargets:() => [target]},
    2478:{useProjectedRows:rows => rows},
    2955:{defaultHomeTarget:rows => rows[0], homeDeviceName:() => 'PC', homeProjectName:() => 'Pilot'},
  };
  const exports = {};
  factory(globalThis, id => mocks[id], null, null, {exports}, exports, deps);
  const composer = exports.useHomeComposer({phoneId:'phone', currentDeviceId:'pc',
    devices:[{deviceId:'pc', name:'PC', groups:[]}], apiFor:id => id === 'pc' ? api : null});
  assert.equal(composer.api, api);
  assert.equal(composer.target, target);
  assert.equal(typeof composer.copySettings, 'function');
});

const job = (id, extra) => ({id, deviceId:'pc', title:id, startedAt:1000, workspace:'Pilot', ...extra});
const row = (sessionId, extra) => ({session:{sessionId, title:sessionId, deviceId:'pc', ...extra}, updatedAt:1000});
const display = (rows, jobs) => splitSessions(boardRows(homeSessions(rows, []), jobs, []));
const keys = rows => rows.map(x => x.key);

test('a board send immediately occupies the last working slot and retains its key through sync', () => {
  const rows = [row('current', {running:true}), row('other', {deviceId:'other', running:true}),
    row('question', {pendingInteraction:'question'}), row('recent')];
  const jobs = [job('first'), job('second', {sessionId:'other'})];
  const local = display(rows, jobs);
  assert.deepEqual(local.working.map(r => r.title), ['question', 'current', 'other', 'first', 'second']);
  assert.equal(local.working[3].submitting, true);
  assert.equal(local.working[3].detail, 'DSH · Pilot');
  assert.deepEqual(local.recent.map(r => r.title), ['recent']);
  const syncing = display([row('other'), ...rows], jobs);
  assert.deepEqual(keys(syncing.working), keys(local.working));
  assert.equal(syncing.recent.length, 1);
  const live = display([row('other', {running:true, title:'new title'}), ...rows], jobs);
  assert.deepEqual(keys(live.working), keys(local.working));
  assert.equal(live.working.at(-1).title, 'new title');
  assert.equal(live.working.at(-1).session.sessionId, 'other');
  assert.equal(live.working.at(-1).deviceId, 'pc');
  assert.equal(display([], [job('only')]).working.length, 1);
});

test('completed, failed and pending tasks follow host state and release their local slot', () => {
  const jobs = [job('slot', {sessionId:'real', sentAt:2000})];
  const seen = reconcileSubmissions(jobs, homeSessions([row('real', {running:true})], []), 3000);
  assert.equal(seen[0].seen, true);
  assert.equal(display([row('real')], seen).working.length, 0);
  assert.equal(display([row('real', {completed:true})], jobs).unread.length, 1);
  assert.equal(display([row('real', {lastTurnError:true})], jobs).unread.length, 1);
  assert.equal(display([row('real', {pendingInteraction:'approval'})], jobs).working[0].waiting, '等你审批');
  assert.deepEqual(reconcileSubmissions(seen, [], 3000), []);
  assert.equal(reconcileSubmissions(jobs, [], 3000), jobs);
  assert.deepEqual(reconcileSubmissions(jobs, [], 17000), []);
});

function board(t, text) {
  const state = {text, files:[], media:[], sends:[], refresh:[], alerts:[], settled:[]};
  let hookIndex = 0;
  const React = {
    useState(initial) {
      const key = ['jobs', 'arrival'][hookIndex++];
      state[key] = initial;
      return [initial, value => { state[key] = typeof value === 'function' ? value(state[key]) : value; }];
    },
    useEffect() {},
  };
  const model = {provider:'codex', model:'selected', reasoningEffort:'high'};
  const api = {
    session:{deviceId:'phone'},
    async newSession(options) { state.options = options; return {sessionId:'codex-real'}; },
    async sendContent(...args) { state.sends.push(args); },
  };
  const modules = {
    2:{Keyboard:{dismiss() { state.dismissed = true; }}},
    1209:{playHaptic() {}}, 1204:{showToast:alert => state.alerts.push(alert)},
    2416:{draftTextOf:() => state.text, writeDraft:(_, v) => state.text = v,
      updateDraft:(_, fn) => state.text = fn(state.text)},
    2530:{attachmentsOf:() => state.media, writeAttachments:(_, v) => state.media = v},
    2494:{takePendingAgentPreset:() => 'preset'}, 1486:{takePendingNewSessionPermission:() => null},
    1487:{applyPendingNewSessionTeam() {}},
    2965:{seedPendingNewSessionModel:() => model, applyPendingNewSessionModel() {}},
    1475:{composeUserContent:(parts, text) => [...parts, {type:'text', text}]},
    2440:{inflightOutboxInput:input => input, parksInOutbox:() => false},
    1457:{sessionDeviceId:() => 'pc'},
    507:{async beginInflightOutboxEntry() {}, async settleInflightOutboxEntry(...args) { state.settled.push(args); }},
  };
  const previous = globalThis.__r;
  globalThis.__r = id => modules[id];
  t.after(() => { globalThis.__r = previous; });
  const controller = useBoardTasks(React, {api, target:{deviceId:'pc', cwd:'/work', workspaceId:'pilot'},
    draftKey:'home', workspaceLabel:'Pilot', copySettings() {}}, id => state.refresh.push(id));
  const send = () => controller.send(state.files, v => state.files = typeof v === 'function' ? v(state.files) : v, {});
  return {api, state, model, send, modules};
}

test('send runs without opening a chat and duplicate taps do not resubmit the cleared draft', async t => {
  const {state, model, send} = board(t, 'new task');
  const sent = send();
  send();
  assert.equal(state.text, '');
  assert.equal(state.dismissed, true);
  assert.equal(state.jobs.length, 1);
  assert.equal(state.arrival, state.jobs[0].id);
  assert.equal(state.jobs[0].sessionId, undefined);
  state.text = 'next draft';
  await sent;
  assert.equal(state.text, 'next draft');
  assert.deepEqual(state.options, {cwd:'/work', workspaceId:'pilot', agentPreset:'preset'});
  assert.deepEqual(state.sends, [['codex-real', [{type:'text', text:'new task'}], state.arrival, undefined, model, {deviceId:'pc', cwd:'/work', workspaceId:'pilot'}]]);
  assert.deepEqual(state.refresh, ['pc']);
  assert.equal(state.jobs[0].sessionId, 'codex-real');
  assert.deepEqual(state.settled, [[state.arrival, 'delivered']]);
});

test('creation failure removes the card and restores input without replacing a newer draft', async t => {
  const {api, state, send} = board(t, 'original');
  api.newSession = async () => { throw new Error('offline'); };
  state.media = [{name:'picture'}];
  state.files = [{name:'file'}];
  const sent = send();
  state.text = 'later';
  await sent;
  assert.equal(state.text, 'later\noriginal');
  assert.deepEqual(state.media, [{name:'picture'}]);
  assert.deepEqual(state.files, [{name:'file'}]);
  assert.deepEqual(state.jobs, []);
  assert.equal(state.alerts[0].text, 'offline');
});

test('a lost POST response with a receipt keeps one task and never retries the first turn', async t => {
  const {api, state, send} = board(t, 'once');
  api.sendContent = async (...args) => {
    state.sends.push(args);
    throw Object.assign(new Error(), {code:'response-unknown'});
  };
  api.sessionDelivery = async () => ({delivered:true});
  await send();
  assert.equal(state.sends.length, 1);
  assert.deepEqual(state.settled, [[state.arrival, 'delivered']]);
  assert.equal(state.jobs.length, 1);
  assert.equal(state.text, '');
});
