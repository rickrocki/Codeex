'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');

function ui() {
  const module = {};
  const js = fs.readFileSync(path.join(__dirname, '../android/src/drawer.js'), 'utf8');
  vm.runInNewContext(js, module, { filename: 'drawer.js' });
  return module;
}

const defaultId = 'aihub-local-codex';

test('prediction acceptance keeps the native editor mounted and Space keeps its existing focus', () => {
  const mod = { setTimeout: fn => fn(), clearTimeout() {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/predictions.js'), 'utf8'), mod);
  const api = {}, id = 'codex-one', guard = { current: null };
  const changes = [], sent = [];
  const chat = [api, id, null, value => { chat[2] = value; }];
  let focusRequests = 0;
  const react = {
    createContext: () => ({}), useContext: () => chat, useRef: () => guard,
    useState: () => [focusRequests, update => { focusRequests = update(focusRequests); }],
    useLayoutEffect: fn => fn(),
    createElement: (type, props, child, sibling) => ({ type, props, child, sibling }),
  };
  const native = { View: 'view', Text: 'text', Pressable: 'pressable' };
  const change = text => changes.push(text);
  const send = mod.codeexUseSendGuard(fn => fn, () => sent.push(changes.at(-1)), false);
  function render(input = '', active = id, running = false, longText = null, commandChip = null) {
    return mod.codeexComposerPrediction(react, native, [active, input, change, null, '输入消息', { placeholder: '#888' },
      false, running, false, [], [], 7, 2, longText, commandChip, send]);
  }
  const idle = render();
  assert.equal(idle[0], change);
  assert.equal(idle[1], null);
  assert.equal(idle[6], null, 'placeholder cannot be sent');
  assert.equal(idle[5]('editor').child.child, '输入消息');
  assert.equal(idle[5]('editor').child.props.accessible, true);
  chat[2] = [api, id, '继续检查'];
  assert.equal(render('已有文字')[0], change);
  assert.equal(render('', id, true)[0], change);
  for (const protectedDraft of [render('', id, false, {}), render('', id, false, null, {})]) {
    assert.equal(protectedDraft[0], change);
    assert.equal(protectedDraft[6], null);
    assert.equal(protectedDraft[2], '输入消息');
    assert.equal(protectedDraft[5]('editor').child, null);
  }
  assert.equal(render('', 'codex-two')[0], change);
  assert.equal(render('', 'dsh')[0], change);
  const old = render();
  chat[2] = [{}, id, '另一个设备'];
  assert.equal(render()[0], change);
  old[6]();
  assert.deepEqual(changes, []);
  chat[2] = [api, id, '继续检查'];
  const ready = render();
  assert.equal(ready[1], null, 'no extra prediction button above the composer');
  assert.equal(ready[2], '');
  assert.equal(ready[5]('editor').child.child, '继续检查');
  idle[5]('editor').sibling.sibling.props.onPress();
  assert.equal(render()[4], ready[4]);
  ready[0](' ');
  ready[6]();
  assert.deepEqual(sent, [], 'space only fills the editor');
  const filled = render('继续检查');
  assert.equal(filled[3], 7, 'Space must keep the TextInput key');
  assert.equal(filled[4], 2, 'Space must not schedule another focus');
  filled[0]('继续检查 ');
  assert.deepEqual(changes, ['继续检查', '继续检查 ']);
  chat[2] = [api, id, '下一步'];
  render()[0]('中文 ');
  assert.equal(changes.at(-1), '中文 ');
  const full = '请帮我整理一份详细的周末出行计划。\n第二行包括住宿、交通和餐厅建议。' + '补充说明'.repeat(32);
  chat[2] = [api, id, full];
  const long = render();
  const editor = {};
  const layout = long[5](editor);
  assert.equal(layout.sibling.child, editor);
  assert.equal(layout.child.type, 'text');
  assert.equal(layout.child.child, full);
  assert.equal(layout.child.props.style.height, undefined);
  assert.equal(layout.child.props.numberOfLines, 3);
  assert.equal(layout.child.props.ellipsizeMode, 'tail');
  assert.equal(layout.child.props.style.color, '#888');
  assert.equal(layout.child.props.pointerEvents, 'none');
  const previousCount = changes.length;
  layout.sibling.sibling.props.onPress();
  assert.equal(changes.length, previousCount);
  assert.ok(render()[4] > long[4]);
  render()[6]();
  assert.equal(changes.at(-1), full);
  assert.deepEqual(sent, [full], 'send the entire prediction even when the preview wraps');
  assert.equal(chat[2], null);
  const editing = render(full);
  assert.equal(editing[3], 7);
  assert.equal(editing[4], long[4] + 1, 'only the preview requested focus');
  assert.equal(editing[2], '输入消息');
  assert.equal(editing[5](editor).sibling.child, editor);
  assert.equal(editing[5](editor).child, null);
  const focusAfterAcceptance = render(full)[4];
  layout.sibling.sibling.props.onPress();
  assert.equal(render(full)[4], focusAfterAcceptance);
  assert.equal(render('', 'dsh')[5](editor), editor);
});

test('clearing a typed or accepted draft restores the same prediction for IME space and key-only space', () => {
  const timers = new Map();
  const mod = { setTimeout(fn, ms) { timers.set(fn, ms); return fn; }, clearTimeout(fn) { timers.delete(fn); } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/predictions.js'), 'utf8'), mod);
  const api = {}, id = 'codex-sample', text = '请继续整理这份文件。';
  const chat = [api, id, [api, id, text], value => { chat[2] = value; }];
  const hooks = [], edits = [];
  let index, draft = '';
  function effect(fn, deps) {
    const k = index++;
    const prev = hooks[k];
    if (prev && deps.every((v, i) => v === prev.deps[i])) return;
    prev?.cleanup?.();
    hooks[k] = { deps, cleanup: fn() };
  }
  const react = {
    createContext: () => ({}), useContext: () => chat,
    useRef: value => hooks[index++] ??= { current: value },
    useState(value) {
      const ref = this.useRef(value);
      return [ref.current, next => { ref.current = typeof next === 'function' ? next(ref.current) : next; }];
    },
    useEffect: effect, useLayoutEffect: effect,
    createElement: (type, props, child) => ({ type, props, child }),
  };
  const change = next => { edits.push(next); draft = next; };
  function render() {
    index = 0;
    return mod.codeexComposerPrediction(react, {}, [id, draft, change, null, '输入', {},
      false, false, false, [], [], 5, 0]);
  }
  function flush() {
    for (const fn of [...timers.keys()]) if (timers.delete(fn)) fn();
  }
  render()[0]('临时输入');
  assert.equal(render()[1], null);
  render()[0]('');
  for (const space of [' ', '\u3000', '\u00a0']) {
    const visible = render();
    assert.equal(visible[5]('editor').child.child, text);
    visible[0]('');
    visible[0].onKeyPress(space);
    visible[0](space);
    visible[0](space); // duplicate IME commit before React renders the new draft
    assert.equal(timers.size, 0, 'committing space cancels the key-only fallback');
    flush();
    assert.equal(draft, text);
    const filled = render();
    assert.equal(filled[3], 5);
    assert.equal(filled[4], 0);
    assert.equal(filled[0], change);
    assert.equal(timers.size, 0, 'acceptance must not schedule a delayed refocus');
    render()[0]('');
  }
  assert.equal(edits.filter(edit => edit === text).length, 3);
  render()[0].onKeyPress('Space');
  flush();
  assert.equal(draft, text);
  const keyOnly = render();
  assert.equal(keyOnly[3], 5);
  assert.equal(keyOnly[4], 0);
  assert.equal(timers.size, 0);
  render()[0]('');
  const composing = render()[0];
  composing.onKeyPress(' ');
  composing('候选词');
  flush();
  assert.equal(draft, '候选词');
  render()[0]('候选词 ');
  assert.equal(draft, '候选词 ');
  render()[0]('');
  const previous = render();
  previous[0].onKeyPress(' ');
  chat[2] = null;
  assert.equal(render()[1], null);
  flush();
  previous[6]();
  assert.equal(draft, '');
});

test('prediction send waits for composition checks, rejects stale presses and submits only once', () => {
  const mod = { setTimeout, clearTimeout };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/predictions.js'), 'utf8'), mod);
  const api = {}, id = 'codex-direct', entry = [api, id, '请继续检查'];
  const chat = [api, id, entry, value => { chat[2] = value; }];
  const ref = { current: null }, queue = [], sent = [];
  let draft = '';
  const react = { createContext: () => ({}), useContext: () => chat, useRef: () => ref,
    useState: () => [0], useLayoutEffect: fn => fn() };
  const send = mod.codeexUseSendGuard((fn, offline) => {
    assert.equal(offline, false);
    return value => queue.push(() => fn(value));
  }, mode => sent.push([draft, mode]), false);
  const render = (overrides = {}) => mod.codeexComposerPrediction(react, {}, Object.assign(
    [id, draft, next => { draft = next; }, null, '普通提示', {}, false, false, false, [], [], 1, 1, null, null, send], overrides));
  for (const state of [{ 1: '自己的文字' }, { 3: {} }, { 6: true }, { 7: true }, { 8: true }, { 9: [{}] },
    { 10: [{}] }, { 0: 'codex-other' }, { 0: 'dsh' }]) assert.equal(render(state)[6], null);
  chat[2] = [api, id, '  '];
  assert.equal(render()[6], null);
  chat[2] = entry;
  const changed = render();
  changed[6]();
  changed[0]('自己的草稿');
  queue.shift()();
  assert.equal(draft, '自己的草稿');
  assert.deepEqual(sent, []);
  send('steer');
  queue.shift()();
  assert.deepEqual(sent, [['自己的草稿', 'steer']]);
  draft = '';
  render()[6]();
  chat[2] = [api, id, '下一轮'];
  const current = render();
  queue.shift()();
  assert.equal(draft, '');
  current[6]();
  current[6]();
  assert.equal(draft, '', 'the IME guard has not yet allowed the send');
  queue.shift()();
  queue.shift()();
  assert.deepEqual(sent, [['自己的草稿', 'steer'], ['下一轮', undefined]]);
  assert.equal(chat[2], null);
});

test('only the chat stream defers its close, visibility and read tracking follow every real edge', () => {
  const timers = new Set(), listeners = new Set(), waking = new Set(), edges = [];
  const mod = { setTimeout: fn => { timers.add(fn); return fn; }, clearTimeout: token => timers.delete(token) };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/resume.js'), 'utf8'), mod);
  const app = {
    onAppLeave(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    onAppResume(fn) { waking.add(fn); return () => waking.delete(fn); },
  };
  const background = () => listeners.forEach(fn => fn());
  const foreground = info => waking.forEach(fn => fn(info));
  const chat = Symbol.for('app.codeex.currentChat'), check = Symbol.for('app.codeex.resumeCheck');
  const scope = vm.runInContext('globalThis', mod);
  const api = {}, id = 'codex-chat', stream = { current: true };
  mod[chat] = [api, id, 4, true];
  let active = true;
  app.onAppLeave(() => { active = false; });
  app.onAppResume(() => { active = true; });
  const close = mod.codeexChatLifecycle(app, { sessionId: id, streamConnectedRef: stream },
    [() => edges.push('leave'), event => edges.push(event)]);
  background();
  assert.equal(active, false);
  assert.equal(timers.size, 0);
  const stale = scope[check];
  stale(true, api, id); // The cursor can arrive before the native network check finishes.
  foreground({ gap: 86400000 });
  assert.equal(active, true);
  assert.deepEqual(edges, []);
  background();
  const event = { gap: 100 };
  foreground(event);
  stale(false, api, id);
  scope[check](true, {}, id);
  scope[check](true, api, 'another');
  assert.deepEqual(edges, []);
  scope[check](false, api, id);
  assert.deepEqual(edges, ['leave', event]);
  assert.equal(timers.size, 0);
  background();
  foreground(event);
  const oldTimer = [...timers][0];
  background();
  oldTimer();
  assert.equal(edges.length, 2);
  foreground(event);
  [...timers][0]();
  assert.equal(edges.length, 4);
  stream.current = false;
  background();
  assert.equal(edges.at(-1), 'leave');
  foreground(event);
  stream.current = true;
  background();
  foreground(event);
  close.forEach(fn => fn());
  assert.equal(timers.size, 0);
  assert.equal(scope[check], null);
  assert.equal(listeners.size, 1);
  assert.equal(waking.size, 1);
  assert.equal(edges.length, 6);
});

test('a completed activity poll repairs missing final text without reconnecting or disturbing another chat', async () => {
  const timers = new Map(), reads = [];
  const mod = { AbortController, setTimeout(fn, ms) { timers.set(fn, ms); return fn; },
    clearTimeout(token) { timers.delete(token); } };
  for (const file of ['activity', 'resume']) {
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/' + file + '.js'), 'utf8'), mod);
  }
  const global = vm.runInContext('globalThis', mod), key = Symbol.for('app.codeex.currentChat');
  const sessionId = 'codex-sample', activity = { running: false, version: 9, seq: 0, items: [] };
  const api = { base: path => path, request: async () => activity, headers: () => ({}), unwrap: value => value };
  const ui = { AppState: { currentState: 'active' } };
  let watch;
  const react = {
    createContext: () => ({ Provider: 'context' }), useContext: () => null,
    createElement: (type, props) => ({ type, props }),
    useMemo: fn => fn(), useRef: current => ({ current }), useState: initial => [initial, () => {}],
    useLayoutEffect: fn => fn(), useEffect(fn) { if (fn.name === 'codeexActivityWatch') watch = fn; },
  };
  const view = mod.codeexActivityScope([react, ui, api, sessionId, [{ seq: 68 }], true, true, {}], 'body');
  view.type(view.props);
  const props = { sessionId, lifecycle: 2, lifecycleRef: { current: 2 }, mountedRef: { current: true },
    isStopped: () => false, resyncGate: { inFlight: { current: false } }, streamConnectedRef: { current: true },
    resync: (...args) => reads.push(args) };
  const app = { onAppLeave: () => () => {}, onAppResume: () => () => {} };
  const close = mod.codeexChatLifecycle(app, props, [assert.fail, assert.fail]);
  const chat = global[key];
  async function repair(change) {
    chat[6].at = 0;
    const stop = watch();
    await new Promise(resolve => setImmediate(resolve));
    const timer = [...timers].find(([fn]) => fn.name === 'codeexCatchUpFinal');
    assert.ok(timer && timer[1] < 500);
    change();
    timers.delete(timer[0]);
    timer[0]();
    stop();
    assert.equal(timers.size, 0);
  }
  await repair(() => { chat[2] = 69; }); // A healthy stream won the race.
  chat[2] = 68;
  await repair(() => { props.resyncGate.inFlight.current = true; });
  props.resyncGate.inFlight.current = false;
  await repair(() => { global[key] = [{}, 'codex-other', 68, true]; });
  global[key] = chat;
  await repair(() => { ui.AppState.currentState = 'background'; });
  ui.AppState.currentState = 'active';
  assert.deepEqual(reads, []);
  await repair(() => {});
  assert.deepEqual(reads, [[false, 2]]);
  close.forEach(remove => remove());
  assert.equal(chat[6].resync, null);
});

test('the clicked device decides which add-workspace UI is shown, independent of the chat', () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/workspaces.js'), 'utf8'), mod);
  const react = { createElement: type => type };
  const browser = { api: {}, visible: true };
  const open = id => mod.codeexWorkspaceDialog(react, {}, [browser, id, {}, 'picker']);
  const launch = mod.codeexWorkspaceAction({ deviceId: 'pc', name: 'Codex · 电脑' }, () => open('pc'));
  assert.equal(launch().name, 'codeexNewProject');
  assert.equal(open('other'), 'picker');
  assert.equal(mod.codeexWorkspaceAction({ deviceId: 'dsh', name: 'DSH' }, () => open('dsh'))(), 'picker');
});

function drawerHooks() {
  let value;
  return {
    useMemo: fn => fn(),
    useEffect: () => {},
    useState: initial => [value ?? initial, next => { value = next; }],
    createElement: (type, props, ...children) => ({ type, props, children }),
  };
}

test('recent is the only drawer section and keeps device, deduplication and search boundaries', () => {
  const { codeexRecentSection } = ui();
  const react = drawerHooks();
  const now = Date.now();
  const session = (sessionId, offset) => Object.freeze({ sessionId, updatedAt: now - 1000 + offset });
  const originals = Object.freeze([session('same', 30), session('two', 80), session('three', 50),
    session('four', 90), session('five', 70), session('six', 60), { sessionId: 'old', updatedAt: 100, archived: true }]);
  const devices = [
    { deviceId: 'a', groups: [{ name: '项目一', sessions: originals },
      { name: '项目二', sessions: [session('same', 40)] }] },
    { deviceId: 'b', groups: [{ name: '项目三', sessions: [session('same', 85)] }] },
  ];
  const props = { colors: {}, groups: [[{ sessions: [session('other-service', 200)] }], devices, false] };
  function render(selecting = false) {
    const [rows, header] = codeexRecentSection(react, props, selecting);
    const node = header({ Text: 'Text', View: 'View', Pressable: 'Pressable' });
    return { rows, header: node, more: node?.children[1] };
  }
  assert.equal(render().header.children[0].type, 'Text');
  assert.deepEqual(render().header.children[0].children, ['最近会话']);
  assert.equal(render().header.children.length, 2);
  assert.deepEqual(Array.from(render().rows, r => r.session.sessionId), ['four', 'same', 'two', 'five', 'six']);
  assert.equal(render().rows[1].session.deviceId, 'b');
  assert.equal(render().more.props.accessibilityState.expanded, false);
  render().more.props.onPress();
  assert.equal(render().rows.length, 7);
  assert.equal(render().rows.at(-1).workspace, '项目二');
  assert.equal(render().rows.at(-1).session.deviceId, 'a');
  assert.equal(originals[0].deviceId, undefined);
  assert.equal(render(true).rows.length, 0);
  assert.equal(render(true).header, null);
  props.groups[2] = true;
  assert.equal(render().rows.length, 0);
  assert.equal(render().header, null);
  props.groups[2] = false;
  render().more.props.onPress();
  assert.equal(render().rows.length, 5);
  props.groups[1] = [{ deviceId: 'offline', groups: [] }];
  assert.equal(render().rows.length, 0, 'do not fall back to another service');
  props.groups = [[{ sessions: originals.slice(0, 5) }], undefined, false];
  assert.equal(render().rows.length, 5);
  assert.equal(render().more, null);
  props.groups = [[], [], false];
  assert.equal(render().rows.length, 0);
});

test('all running conversations are pinned, including old turns beyond the five-row viewport', () => {
  const { codeexRecentSection } = ui();
  const react = drawerHooks();
  const now = Date.now();
  const metrics = {
    attentionRowHeight: scale => 40 * scale,
    attentionAreaHeight: (n, scale) => n ? 37 + Math.min(n, 5) * 40 * scale : 0,
    attentionRowsHeight: (n, scale) => n ? Math.min(n, 5) * 40 * scale - 1 : 0,
    attentionListMaxHeight: scale => 5 * 40 * scale - 1,
    attentionMaxRows: () => 5,
  };
  function render(running, idle) {
    const sessions = Object.freeze([
      ...Array.from({ length: idle }, (_, i) => Object.freeze({ sessionId: 'idle' + i, updatedAt: now - i })),
      ...Array.from({ length: running }, (_, i) => Object.freeze({
        sessionId: 'run' + i, updatedAt: now - (72 - i) * 3600000, running: true,
      })),
    ]);
    const [rows, header, measure] = codeexRecentSection(react, { colors: {}, groups: [[{ sessions }]] });
    assert.equal(sessions[0].sessionId, idle ? 'idle0' : 'run0');
    return { ids: Array.from(rows, r => r.session.sessionId), more: header({}).children[1],
      layout: Array.from(measure(metrics, 1.5)) };
  }
  assert.deepEqual(render(2, 6).ids, ['run1', 'run0', 'idle0', 'idle1', 'idle2']);
  assert.deepEqual(render(5, 2).ids, ['run4', 'run3', 'run2', 'run1', 'run0']);
  const seven = ['run6', 'run5', 'run4', 'run3', 'run2', 'run1', 'run0'];
  assert.deepEqual(render(7, 0).ids, seven);
  assert.equal(render(7, 0).more, null);
  const folded = render(7, 3);
  assert.deepEqual(folded.ids, seven);
  assert.deepEqual(folded.layout, [457, 419, 60, 419, 7]);
  folded.more.props.onPress();
  const expanded = render(7, 3);
  assert.deepEqual(expanded.ids, [...seven, 'idle0', 'idle1', 'idle2']);
  assert.deepEqual(expanded.layout, [637, 599, 60, 599, 10]);
  render(7, 3).more.props.onPress();
  assert.deepEqual(render(7, 3).ids, seven);
  assert.deepEqual(render(7, 3).layout, folded.layout);
  assert.deepEqual(render(0, 8).ids, ['idle0', 'idle1', 'idle2', 'idle3', 'idle4']);
});

test('Expand all reveals only the rolling 48 hours of additional sessions and drops expired entries', () => {
  const now = Date.UTC(2026, 11, 28, 10);
  const boundary = now - 48 * 3600000;
  const mod = { Date: { now: () => now, parse: Date.parse } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/drawer.js'), 'utf8'), mod);
  const react = drawerHooks();
  const sessions = [
    { sessionId: 'old-running', updatedAt: boundary - 86400000, running: true },
    ...Array.from({ length: 4 }, (_, i) => ({ sessionId: 'new' + i, updatedAt: now - i })),
    { sessionId: 'old', updatedAt: boundary - 1, createdAt: now },
    { sessionId: 'cutoff', updatedAt: new Date(boundary).toISOString() },
    { sessionId: 'seconds', updatedAt: (boundary + 2000) / 1000 },
    { sessionId: 'created', createdAt: boundary + 1000 },
    { sessionId: 'missing' },
  ];
  function render() {
    const [rows, header] = mod.codeexRecentSection(react, { colors: {}, groups: [[{ sessions }]] });
    return { ids: Array.from(rows, r => r.session.sessionId), more: header({}).children[1] };
  }
  const first = ['old-running', 'new0', 'new1', 'new2', 'new3'];
  assert.deepEqual(render().ids, first);
  render().more.props.onPress();
  assert.deepEqual(render().ids, [...first, 'seconds', 'created', 'cutoff']);
  mod.Date.now = () => now + 1;
  assert.deepEqual(render().ids, [...first, 'seconds', 'created']);
  mod.Date.now = () => now + 2001;
  assert.deepEqual(render().ids, first);
  assert.equal(render().more, null);
});

test('flat session view expands without limiting search or changing the native ordering', () => {
  const { codeexDigestRows } = ui();
  const react = drawerHooks();
  const chrome = { groupMode: 'sessions', flatItems: Object.freeze([7, 5, 2, 1, 3, 6, 4]) };
  const render = () => codeexDigestRows(react, {}, [chrome, {}]);
  assert.deepEqual(render()[0], [7, 5, 2, 1, 3]);
  render()[1].props.onPress();
  assert.equal(render()[0], chrome.flatItems);
  render()[1].props.onPress();
  assert.equal(render()[0].length, 5);
  chrome.searching = true;
  assert.equal(render()[0], chrome.flatItems);
  assert.equal(render()[1], null);
  chrome.searching = false;
  chrome.flatItems = chrome.flatItems.slice(0, 5);
  assert.equal(render()[1], null);
});

test('only questions with a separate answer projection omit the local reply bubble', () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/questions.js'), 'utf8'), mod);
  assert.equal(mod.codeexOmitLocalReply({ intent: { kind: 'codex-async' } }), true);
  assert.equal(mod.codeexOmitLocalReply({ intent: { kind: 'plan-review' } }), true);
  assert.equal(mod.codeexOmitLocalReply({ intent: { kind: 'approval' } }), false);
  assert.equal(mod.codeexOmitLocalReply({}), false);
});

function questionDock() {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/questions.js'), 'utf8'), mod);
  const sent = [], listeners = new Map();
  let cleanup, memo, key, effect;
  const changed = (a, b) => !a || b.some((value, i) => a[i] !== value);
  const react = {
    useMemo(fn, deps) {
      if (changed(key, deps)) { key = deps; memo = fn(); }
      return memo;
    },
    useLayoutEffect(fn, deps) {
      if (changed(effect, deps)) { cleanup?.(); effect = deps; cleanup = fn(); }
    },
  };
  const ui = {
    Pressable: 'pressable',
    AppState: { currentState: 'active', addEventListener(name, fn) {
      listeners.set(name, fn);
      return { remove: () => listeners.delete(name) };
    } },
  };
  const focus = state => { ui.AppState.currentState = state; listeners.get('change')?.(state); };
  const submit = rows => sent.push(JSON.parse(JSON.stringify(rows)));
  const skipped = { id: 'q0', selected: [], custom: '（跳过）' };
  const render = (rpcId = 'one', index = 0, skip, sessionId = 'codex-live') => {
    const card = { sessionId, rpcId, questions: [{ id: 'q0', question: '颜色？' }, { id: 'q1', question: '方向？' }] };
    const actions = mod.codeexQuestionActions(react, ui, [card, index, submit, skip || (() => actions[0]([skipped]))]);
    const button = { onPress: actions[1] };
    actions[4]?.(button);
    return { submit: actions[0], label: actions[2], type: actions[3], button };
  };
  return { render, skipped, focus, sent, listeners, submit, close: () => cleanup?.() };
}

function touch(timestamp, identifier = 0) {
  return { nativeEvent: { timestamp, identifier, touches: [{}] } };
}

test('a background question survives resume, replay, short taps and duplicate press callbacks', async () => {
  const { render, skipped, focus, sent, listeners, close } = questionDock();
  focus('background');
  const background = render();
  background.button.onPressIn(touch(0));
  focus('active');
  background.button.onPress(touch(1200));
  const { submit, button, type, label } = render();
  assert.equal(type, 'pressable');
  assert.equal(label, '长按跳过');
  await assert.rejects(submit([skipped]), /确认/);
  await assert.rejects(submit([{ id: 'q0', selected: [], custom: '  ' }]), /请选择/);
  button.onPress();
  for (const start of [1800, 2250]) {
    button.onPressIn(touch(start));
    render().button.onPress(touch(start + 140));
  }
  button.onPressIn(touch(2500));
  focus('background');
  focus('active');
  button.onPress(touch(4200));
  button.onPressIn(touch(5000));
  listeners.get('blur')();
  listeners.get('focus')();
  button.onPress(touch(6000));
  button.onPressIn(touch(6500));
  button.onTouchCancel();
  button.onPress(touch(8000));
  assert.deepEqual(sent, []);
  const choice = { id: 'q0', selected: ['绿色'] };
  submit([choice]);
  assert.deepEqual(sent, [[choice]]);
  close();
  assert.equal(listeners.size, 0);
});

test('only one continuous hold on the current Codex question can skip it', async () => {
  const { render, skipped, sent } = questionDock();
  const first = render();
  first.button.onPressIn(touch(0));
  const second = render('two');
  first.button.onPress(touch(1000));
  first.submit([{ id: 'q0', selected: ['蓝色'] }]);
  second.button.onPressIn(touch(1500));
  second.button.onPress(touch(2800, 1));
  second.button.onPressIn(touch(3000));
  second.button.onPress(touch(3799));
  second.button.onPress(touch(4000));
  assert.deepEqual(sent, []);
  second.button.onPressIn(touch(5000));
  render('two').button.onPress(touch(5800));
  second.button.onPress(touch(5900));
  assert.deepEqual(sent, [[{ ...skipped, skipConfirmed: true }]]);
  const next = render('two', 0, undefined, 'codex-other');
  await assert.rejects(next.submit([skipped]), /确认/);
});

test('DSH waits through background, short taps and replaced questions, and accepts an explicit hold', async () => {
  const {render, skipped, sent, focus, close, listeners} = questionDock();
  const card = id => render(id, 0, undefined, 'dsh-session');
  const first = card('before');
  first.button.onPressIn(touch(0));
  const next = card('after');
  first.button.onPress(touch(1200));
  next.button.onPressIn(touch(1300));
  focus('background');
  focus('active');
  next.button.onPress(touch(2300));
  next.button.onPressIn(touch(2400));
  next.button.onPress(touch(3199));
  await assert.rejects(next.submit([skipped]), /确认/);
  assert.deepEqual(sent, []);
  next.button.onPressIn(touch(3300));
  next.button.onPress(touch(4100));
  assert.deepEqual(sent, [[{...skipped, skipConfirmed:true}]]);
  close();
  assert.equal(listeners.size, 0);
});

test('multi-question drafts retain only individually confirmed skips on replay', async () => {
  const { render, skipped, focus, sent } = questionDock();
  let advances = 0;
  const advance = () => advances++;
  const first = render('batch', 0, advance);
  first.button.onPressIn(touch(0));
  render('batch', 1);
  first.button.onPress(touch(1200));
  assert.equal(advances, 0);
  const { button } = render('batch', 0, advance);
  button.onPressIn(touch(1500));
  button.onPress(touch(2600));
  assert.equal(advances, 1);
  const { submit } = render('batch', 1);
  focus('background');
  focus('active');
  await assert.rejects(submit([skipped, { ...skipped, id: 'q1' }]), /确认/);
  const typed = { id: 'q1', selected: [], custom: '向右' };
  submit([skipped, typed]);
  assert.deepEqual(sent, [[{ ...skipped, skipConfirmed: true }, typed]]);
});

test('progress retries silently and keeps heartbeats on the same device and conversation', async () => {
  const timers = new Map();
  let now = 10000;
  const mod = { AbortController, Date: { now: () => now },
    setTimeout(fn, delay) { timers.set(fn, delay); return fn; },
    clearTimeout(fn) { timers.delete(fn); },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/activity.js'), 'utf8'), mod);
  const { codeexActivityScope: scope, codeexAfterMessage: after, codeexProgressTime: clock } = mod;
  const sessionId = 'codex-one';
  const bubble = Object.freeze({ text: 'answer' });
  let state, value;
  const requests = [];
  const hooks = [];
  const react = {
    createContext: () => ({ Provider: 'provider' }), Fragment: 'group',
    createElement: (type, props, ...children) => ({ type, props, children }),
    useContext: () => value, useEffect: fn => hooks.push(fn), useLayoutEffect: fn => hooks.push(fn),
    useMemo: fn => fn(), useRef: current => ({ current }),
    useState: initial => [initial === null ? state : initial, v => { state = v; }],
  };
  const api = {
    headers: () => ({}), base: q => q, unwrap: r => r,
    request: async (path, req) => {
      requests.push({ path, req });
      if (requests.length === 1) throw new Error('temporary network error');
      return { version: 12, running: true, live: '正在思考', seq: 7,
        items: [{ seq: 7, id: 'codex-turn-7', text: '运行了命令', live: '正在思考' }] };
    },
  };
  const ui = { AppState: { currentState: 'active' }, Text: 'Text' };
  const screen = scope([react, ui, api, sessionId, [{ seq: 7 }], true, true, { textMuted: '#888' }, []], bubble);
  screen.type(screen.props);
  const stop = hooks.find(fn => fn.name === 'codeexActivityWatch')();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(clock(api, sessionId, 5), 5);
  const label = { attempt: 2, total: 3 };
  assert.equal(mod.codeexRunningSwitch(api, sessionId, label), label);
  const [[retry, delay]] = timers;
  assert.equal(delay, 3000);
  timers.delete(retry);
  retry();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(requests.length, 2);
  for (const { path, req } of requests) {
    assert.match(path, /session\/head\?activity=1&sessionId=codex-one/);
    assert.equal(req.method, 'GET');
    assert.equal(req.priority, 'sync');
  }
  assert.deepEqual([...timers.values()], [700]);
  assert.equal(mod.codeexRunningSwitch(api, sessionId, label), null);
  assert.equal(mod.codeexRunningSwitch({}, sessionId, label), label);
  assert.equal(mod.codeexRunningSwitch(api, 'codex-two', label), label);
  now += 6000;
  assert.equal(mod.codeexRunningSwitch(api, sessionId, label), label);
  stop();
  assert.equal(timers.size, 0);
  assert.ok(requests.every(({ req }) => req.signal.aborted));
  assert.ok(clock(api, sessionId, 5) > 5);
  assert.equal(clock({}, sessionId, 5), 5);
  assert.equal(clock(api, 'codex-two', 5), 5);
  value = screen.type(screen.props).props.value;
  const line = (id, sessionId) => {
    const wrapped = after(bubble, { id, seq: 7 }, { sessionId });
    const row = wrapped.type({ ...wrapped.props, children: wrapped.children[0] });
    if (row === bubble) return null;
    assert.equal(row.children[0], bubble);
    return row.children[1];
  };
  assert.equal(line('codex-old-7', sessionId), null);
  assert.equal(line('codex-turn-7', 'codex-two'), null);
  assert.match(line('codex-turn-7', sessionId).children[0], /运行了命令\n.*正在思考/);
  assert.equal(line('codex-turn-7', 'dsh'), null);
});

test('completed Codex turns group requests above elapsed time with one divider and leave source rows intact', () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/activity.js'), 'utf8'), mod);
  const layout = rows => mod.codeexCompletedRows('codex-demo', rows);
  function message(turn, role, seq, extra) {
    const id = 'codex-' + turn + '-' + seq;
    return Object.freeze({ kind: 'message', id, item: Object.freeze({ turn, role, seq, id, text: id, ...extra }) });
  }
  const user = message(1, 'user', 2);
  const header = Object.freeze({ kind: 'turn-process', turn: 1, status: 'closed', id: 'process-1' });
  const progress = message(1, 'assistant', 3);
  const follow1 = message(1, 'user', 4);
  const image = message(1, 'assistant', 5, { images: [{}] });
  const follow2 = message(1, 'user', 6);
  const answer = Object.freeze({ ...message(1, 'assistant', 7, {
    turnLifecycle: { state: 'completed', turn: 1, seq: 8 },
  }), conclusion: true });
  const tail = { kind: 'turn-tail', turn: 1, cards: [{}] };
  const second = [message(2, 'user', 10), { ...header, turn: 2, id: 'process-2' },
    { ...message(2, 'assistant', 11, { turnLifecycle: { state: 'completed', turn: 2, seq: 12 } }), conclusion: true }];
  const rows = Object.freeze([user, header, progress, follow1, image, follow2, answer, tail, ...second]);
  const shown = layout(rows);
  assert.deepEqual(shown.slice(0, 6), [user, follow1, follow2, header, progress, image]);
  assert.equal(shown[6].item, answer.item);
  assert.equal(shown[6].conclusion, false, 'only the process rule remains');
  assert.equal(shown[7], tail);
  assert.equal(shown[8], second[0]);
  assert.equal(shown[9], second[1]);
  assert.equal(shown[10].conclusion, false);
  assert.equal(rows[1], header);
  assert.equal(answer.conclusion, true);
  assert.deepEqual(mod.codeexCompletedRows('dsh-other', rows), shown);
  assert.equal(layout(shown), shown);
  for (const untouched of [
    [user, header, progress, follow1],
    [user, { ...header, running: true }, follow1, answer],
    [user, { ...header, status: 'aborted' }, follow1, answer],
    [user, header, message(2, 'user', 5), answer],
    [user, header, follow1, message(1, 'assistant', 7, { turnLifecycle: { state: 'error', turn: 1, seq: 8 } })],
    [user, header, follow1, message(1, 'assistant', 7, { turnLifecycle: { state: 'completed', turn: 1, seq: 9 } })],
  ]) assert.equal(layout(untouched), untouched);
});

test('DSH checks a missing end once, ignoring optimistic question replies and stale observations', async () => {
  const timers = new Map(), requests = [];
  const mod = {AbortController, setTimeout(fn, delay) {timers.set(fn, delay); return fn;},
    clearTimeout(fn) {timers.delete(fn);}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/activity.js'), 'utf8'), mod);
  const global = vm.runInContext('globalThis', mod);
  const key = Symbol.for('app.codeex.currentChat');
  let watch, repairs = 0;
  const react = {
    createContext: () => ({Provider:'context'}), useContext: () => null,
    createElement: (type, props) => ({type, props}),
    useMemo: fn => fn(), useRef: current => ({current}), useState: initial => [initial, assert.fail],
    useLayoutEffect: fn => fn(), useEffect(fn) { if (fn.name === 'codeexActivityWatch') watch = fn; },
  };
  const head = {known:true, running:false, turn:5, seq:15, pending:false};
  const api = {base: path => path, headers: () => ({}), unwrap: r => r,
    request(path) { requests.push(path); return head; }};
  const last = {turn:5, seq:15, role:'assistant', text:'完成'};
  const local = {pending:true, kind:'question-reply', seq:999};
  const view = mod.codeexActivityScope([react, {AppState:{currentState:'active'}}, api,
    'dsh-session', [last, local], true, true, {}, []], 'body');
  view.type(view.props);
  const chat = global[key];
  chat[6].resync = () => repairs++;
  async function probe(change = () => {}) {
    const stop = watch();
    const [[fn, delay]] = timers;
    assert.equal(delay, 180);
    change();
    await fn();
    stop();
  }
  assert.equal(chat[2], 15);
  await probe();
  assert.equal(repairs, 1);
  await probe(() => head.pending = true);
  await probe(() => Object.assign(head,{pending:false,running:true}));
  await probe(() => Object.assign(head,{running:false,turn:6}));
  await probe(() => Object.assign(head,{turn:5,known:false}));
  await probe(() => {head.known = true; global[key] = [api,'dsh-other'];});
  assert.equal(repairs, 1);
  assert.ok(requests.every(url => url === '/api/mobile/v1/session/head?resume=1&sessionId=dsh-session'));
  assert.equal(mod.codeexTurnEnded([{...last, turnLifecycle:{turn:5,state:'completed',seq:17}}, local], 5), true);
});

test('DSH folds the final answer across step and usage events, without hiding a new turn', () => {
  const {codeexTurnEnded: ended, codeexCompletedRows: layout} = require('../android/src/activity.js');
  const turnLifecycle = {turn:5, state:'completed', seq:18};
  const row = (seq, role) => ({kind:'message', item:{role, seq, turn:5, text:'text', turnLifecycle}});
  const process = {kind:'turn-process', id:'five', status:'closed', turn:5};
  const progress = row(9, 'assistant'), extra = row(10, 'user');
  const final = {...row(15, 'assistant'), conclusion:true};
  const rows = [process, progress, extra, final];
  const shown = layout('harness', rows);
  assert.deepEqual(shown.slice(0, 3), [extra, process, progress]);
  assert.equal(shown[3].conclusion, false);
  assert.equal(ended([final.item], 5), true);
  assert.equal(ended([final.item], 6), false);
  assert.equal(ended([final.item, {...extra.item, pending:true}], null), false);
  for (const state of ['running', 'error', 'aborted']) {
    const item = {...final.item, turnLifecycle:{...turnLifecycle,state}};
    assert.equal(ended([item], 5), state !== 'running');
    const incomplete = [process, extra, {...final, item}];
    assert.equal(layout('harness', incomplete), incomplete);
  }
});

test('native completed disclosure folds only progress, including activity attached to user rows', () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/activity.js'), 'utf8'), mod);
  const api = {}, session = 'codex-one', ref = { current: null };
  const entries = new Map();
  const ui = { AppState: { currentState: 'active' }, Text: 'Text' };
  let value, open = null, reset;
  const react = {
    createContext: () => ({ Provider: 'provider' }), Fragment: 'group',
    createElement: (type, props, ...children) => ({ type, props: { ...props, children: children[0] }, children }),
    useContext: () => value, useMemo: fn => fn(), useRef: () => ref, useLayoutEffect: () => {},
    useState: initial => [initial === null ? [api, session, entries] : initial],
    useEffect: fn => { if (fn.name === 'codeexCloseFinished') reset = fn; },
  };
  const { Transcript } = require('../lib/mobile/codex/history.js');
  const { deriveMessages } = require('../lib/mobile/history-derive.js');
  const transcript = new Transcript();
  transcript.start({ id: 't', startedAt: 100 });
  transcript.item({ type: 'userMessage', content: [{ type: 'text', text: '检查项目' }] }, 100000);
  transcript.item({ type: 'agentMessage', phase: 'commentary', text: '正在检查' }, 101000);
  transcript.item({ type: 'userMessage', content: [{ type: 'text', text: '也看一下测试' }] }, 103000);
  transcript.item({ type: 'agentMessage', phase: 'final_answer', text: '检查完成' }, 107000);
  transcript.finish({ id: 't', status: 'completed', completedAt: 108 });
  const [user, progress, followUp, answer] = deriveMessages(transcript.events, session)
    .map(item => Object.freeze({ kind: 'message', item: Object.freeze(item) }));
  const header = { kind: 'turn-process', id: 'process-codex-t-3', status: 'closed', turn: 1 };
  const bubble = Object.freeze({ markdown: 'answer', images: ['image'], files: ['file'] });
  function render(rows, running = false) {
    const messages = rows.filter(row => row.item).map(row => row.item);
    const scope = mod.codeexActivityScope([react, ui, api, session, messages, running, true, {},
      rows, open, next => { open = next; }], bubble);
    value = scope.type(scope.props).props.value;
    reset();
  }
  function show(row, id = session) {
    const element = mod.codeexAfterMessage(bubble, row.item, { sessionId: id });
    return element.type(element.props);
  }
  const rows = [user, header, progress, followUp, answer];
  render(rows); // No activity response required to hide progress text.
  assert.equal(show(progress), null);
  const drawing = { ...progress, item: { ...progress.item, text: '', images: [{ attachmentId: 'generated' }] } };
  assert.equal(show(drawing), bubble);
  assert.equal(show({ ...progress, item: { ...progress.item,
    text: '![预览](dsh-local-image:0000000000000000?w=42&h=20)' } }), bubble);
  assert.equal(show(answer), bubble);
  assert.equal(show(user), bubble);
  assert.equal(show(followUp), bubble);
  assert.equal(show(progress, 'codex-other'), bubble);
  for (const { item } of [user, progress, followUp]) {
    entries.set(item.seq, { id: item.id, text: '运行了命令 ×4', live: '' });
  }
  render(rows);
  assert.equal(show(user), bubble);
  assert.equal(show(followUp), bubble);
  assert.equal(show(progress), null);
  open = header.id;
  render(rows);
  for (const row of [user, progress, followUp]) {
    assert.match(show(row).children[1].children[0], /运行了命令 ×4/);
  }
  assert.equal(show(answer), bubble);
  render([user, { ...header, running: true }, progress], true);
  assert.ok(show(progress));
  render(rows);
  assert.equal(open, null);
  render(rows);
  assert.equal(show(progress), null);
  const next = { kind: 'message', item: { role: 'assistant', turn: 2, seq: 9, id: 'codex-n-9', text: '进行中' } };
  render([...rows, { ...header, turn: 2, id: 'process-next', running: true }, next], true);
  assert.equal(show(progress), null);
  assert.equal(show(next), bubble);
  for (const state of ['running', 'error', 'aborted', 'max-tokens', undefined]) {
    render([user, header, progress, { ...answer, item: { ...answer.item,
      turnLifecycle: state && { state, turn: 1, seq: 6 } } }]);
    assert.ok(show(progress));
  }
  render([user, header, { ...progress, item: { ...progress.item, turnLifecycle: answer.item.turnLifecycle } }]);
  assert.ok(show(progress)); // Page does not include the actual answer yet.
  render([user, progress, answer]);
  assert.ok(show(progress)); // No reachable disclosure in this window.
  render([user, { ...header, running: true }, progress], true);
  open = header.id;
  render([user, { ...header, running: true }, progress], true);
  render([user, { ...header, status: 'aborted' }, progress]);
  assert.equal(open, header.id);
  assert.ok(show(progress));
  open = null;
  render([user, header, { ...answer, item: { ...answer.item, seq: 3, turnLifecycle: { turn: 1, seq: 4, state: 'completed' } } }]);
  assert.equal(show(user), bubble); // A single answer can also have command summaries.
});

test('first marked final token folds the running turn, but progress, images and unanswered questions remain accessible', () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/activity.js'), 'utf8'), mod);
  const api = {}, session = 'codex-one', ui = { AppState: { currentState: 'active' } };
  const header = { kind: 'turn-process', id: 'p1', running: true, turn: 1 };
  const first = { kind: 'message', item: { id: 'a', seq: 3, turn: 1, role: 'assistant', text: 'progress' } };
  const input = { kind: 'message', item: { id: 'b', seq: 4, turn: 1, role: 'user', text: 'one more' } };
  const final = { kind: 'message', item: { id: 'c', seq: 5, turn: 1, role: 'assistant', text: 'ok', codeexFinal: true } };
  let current, open = 'p1', answer = false, previousDeps;
  const react = {
    createContext: () => ({ Provider: 'context' }), useContext: () => current,
    createElement: (type, props, ...children) => ({ type, props: { ...props, children: children[0] } }),
    useMemo: fn => fn(), useRef: current => ({ current }), useEffect: () => {},
    useState: initial => initial === false ? [answer, v => { answer = v; }] : [initial],
    useLayoutEffect(fn, deps) {
      if (fn.name === 'codeexCloseOnAnswer') {
        if (previousDeps && deps.every((x, i) => x === previousDeps[i])) return;
        previousDeps = deps;
      }
      fn();
    },
  };
  function render(question = null) {
    const view = mod.codeexActivityScope([react, ui, api, session, [first.item, input.item],
      true, true, {}, [header, first, input], open, id => { open = id; }, question], 'bubble');
    current = view.type(view.props).props.value;
  }
  function shown(item) {
    const node = mod.codeexAfterMessage('bubble', item, { sessionId: session });
    return node.type(node.props);
  }
  const token = { type: 'assistant/chunk', data: { turn: 1, codeexFinal: 5 } };
  render();
  mod.codeexAnswerFrame({}, session, token);
  mod.codeexAnswerFrame(api, 'codex-other', token);
  mod.codeexAnswerFrame(api, session, { type: 'assistant/chunk', data: { turn: 1 } });
  render();
  assert.equal(open, 'p1');
  mod.codeexAnswerFrame(api, session, token);
  render();
  assert.equal(open, null);
  render();
  assert.equal(shown(first.item), null);
  assert.equal(shown({ ...first.item, images: [{}] }), 'bubble');
  assert.equal(shown(input.item), 'bubble');
  assert.equal(shown(final.item), 'bubble');
  open = 'p1';
  mod.codeexAnswerFrame(api, session, token);
  render();
  assert.equal(shown(first.item), 'bubble');
  assert.equal(open, 'p1');
  open = null;
  render({ questions: [] });
  assert.equal(shown(first.item), 'bubble');
  const rows = mod.codeexCompletedRows(session, [header, first, input, final]);
  assert.deepEqual(rows, [input, header, first, final]);
});

test('a Codex insert cannot expose a settled draft or replace a newer reply with a late chunk', () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/activity.js'), 'utf8'), mod);
  const api = {}, session = 'codex-one', stream = {};
  const ui = { AppState: { currentState: 'active' } };
  const react = {
    createContext: () => ({ Provider: 'context' }), useContext: () => null,
    createElement: (type, props) => ({ type, props }),
    useMemo: fn => fn.name === 'codeexChatStream' ? stream : fn(),
    useState: value => [value], useRef: current => ({ current }),
    useEffect() {}, useLayoutEffect: fn => fn(),
  };
  function render(...messages) {
    const view = mod.codeexActivityScope([react, ui, api, session, messages, true, true, {}], 'bubble');
    view.type(view.props);
  }
  let draft = '', clears = 0;
  const store = {
    streamDraftSnapshot(id) { assert.equal(id, session); return { text: draft }; },
    clearStreamDrafts(id) { assert.equal(id, session); clears++; draft = ''; },
  };
  const frame = (event, receiver = api, id = session) => mod.codeexAnswerFrame.call(store, receiver, id, event);
  const chunk = (step, turn = 3) => ({
    type: 'assistant/chunk', data: { turn, step, chunk: { type: 'text-delta', index: 0, text: '准备' } },
  });
  const image = Object.freeze({ turn: 3, seq: 36, role: 'assistant', images: [{}] });
  const answer = Object.freeze({ turn: 3, seq: 37, role: 'assistant', text: '[试听好了](file) 准备第二集。' });
  const insert = Object.freeze({ turn: 3, seq: 38, role: 'user', text: '继续' });
  const second = Object.freeze({ ...insert, seq: 39 });
  render(image);
  assert.equal(frame(chunk(2)), undefined);
  draft = answer.text;
  // History catches up before the live completion frame.
  render(image, answer);
  assert.equal(frame(chunk(2)), true);
  frame({ type: 'user/message', seq: 38, data: { turn: 3 } });
  render(image, answer, insert);
  assert.equal(draft, '');
  assert.equal(clears, 1);
  assert.equal(frame(chunk(2), {}), undefined);
  assert.equal(frame(chunk(2), api, 'codex-two'), undefined);
  assert.equal(frame(chunk(3)), undefined);
  draft = '准备下一集';
  render(image, answer, insert, second);
  assert.equal(frame(chunk(2)), true);
  assert.equal(draft, '准备下一集');
  assert.equal(frame({ type: 'assistant/message', seq: 40, data: { turn: 3, step: 3 } }), undefined);
  assert.equal(frame(chunk(3)), true);
  assert.equal(frame(chunk(4)), undefined);
  draft = answer.text;
  render({ ...answer, seq: 40 }, { ...insert, seq: 41 });
  assert.equal(draft, answer.text); // A distinct step is allowed to repeat the text.
  assert.equal(frame(chunk(1, 4)), undefined);
  assert.equal(clears, 1);

  // A partially loaded turn has no live step for the previous answer.
  const partial = { ...answer, turn: 4, seq: 145 };
  const next = { ...insert, turn: 4, seq: 146 };
  render(partial);
  assert.equal(frame(chunk(17, 4)), undefined);
  draft = '[试听好了]';
  render(partial, next);
  assert.equal(draft, '[试听好了]');
  draft = answer.text;
  render(partial, next, { ...next, seq: 147 });
  assert.equal(clears, 2);
  assert.equal(frame(chunk(17, 4)), undefined); // A text match alone cannot close a step.
});

test('app updates open the Codeex update settings without any credentials or external URL', () => {
  const args = ui().codeexOpenUpdates({Linking:{sendIntent:(...params)=>params}});
  assert.equal(args[0],'app.codeex.mobile.UPDATES');
  assert.equal(args[1].length,0);
});
test('tabs retain their header styling and respect a display cutout or split screen', () => {
  const { codeexHeader } = ui();
  const original = Object.freeze({ flexDirection: 'row' });
  const normal = codeexHeader(original, { topInset: 26 });
  assert.equal(normal[0], original);
  assert.equal(normal[1].marginTop, 26);
  assert.equal(codeexHeader(original, { topInset: 0 })[1].marginTop, 8);
  assert.equal(codeexHeader(original, {})[1].marginTop, 8);
});
const id = defaultId + '-00000000-0000-4000-8000-000000000000';
const rows = Object.freeze([
  Object.freeze({ workspaceId: 'dsh', name: '共享项目', path: 'C:\\Projects\\app' }),
  Object.freeze({ workspaceId: defaultId, name: '默认工作区' }),
  Object.freeze({ workspaceId: id, name: '移动端开发', path: 'C:\\Projects\\app' }),
  Object.freeze({ name: '默认工作区' }),
]);
const ids = arr => Array.from(arr, row => row.workspaceId);

test('Android keeps explicit Codex project identity even when DSH shares its directory', () => {
  const { codeexGroupKey: key } = ui();
  const byPath = new Map();
  for (const row of [rows[0], rows[2], rows[1]]) {
    const group = key(byPath, rows[0].path, row);
    assert.ok(group);
    byPath.set(group, row);
    assert.equal(key(byPath, rows[0].path, row), null);
  }
  assert.deepEqual([...byPath.keys()], [rows[0].path, id, defaultId]);
});

test('native flat drawer separates both default groups and does not leak prefix lookalikes', () => {
  const { codeexDrawer: list } = ui();
  assert.deepEqual(ids(list(rows, true, false)), [defaultId, id]);
  assert.deepEqual(ids(list(rows, false, false)), ['dsh', undefined]);
  assert.equal(list([{ workspaceId: defaultId + 'backup' }], true, false).length, 0);
  assert.equal(list(undefined, false, false), undefined);
  assert.equal(list(null, true, true), null);
});

test('device order, empty devices, session order and immutable snapshots survive tab switches', () => {
  const { codeexDrawer: list } = ui();
  const all = Object.freeze([Object.freeze({ deviceId: 'A', groups: rows }),
    Object.freeze({ deviceId: 'B', groups: [rows[0]] })]);
  const a = list(all, true, true);
  assert.deepEqual(Array.from(a, d => d.deviceId), ['A']);
  assert.deepEqual(ids(a[0].groups), [defaultId, id]);
  assert.equal(a[0].groups[1], rows[2]);
  assert.equal(all[0].groups.length, 4);
  for (let i = 0; i < 2000; i++) {
    assert.equal(list(all, true, true), a);
    assert.equal(list(all, false, true)[1].groups[0], rows[0]);
  }
  const changed = [{ ...all[0], groups: rows.slice(0, 2) }];
  assert.deepEqual(ids(list(changed, true, true)[0].groups), [defaultId]);
});

test('independently paired instances never create an empty twin in the other tab', () => {
  const { codeexDrawer: list, codeexFlat } = ui();
  const pair = [{ deviceId: 'host-a', name: 'LAPTOP', groups: [rows[0], rows[3]] },
    { deviceId: 'host-b', name: 'Codex · LAPTOP', groups: [rows[1], rows[2]] }];
  for (const codex of [true, false]) {
    const wanted = Number(codex);
    const filtered = list(pair, codex, true);
    assert.equal(codeexFlat([], filtered), filtered[0].groups);
    assert.equal(codeexFlat(pair[1 - wanted].groups, filtered), filtered[0].groups);
    assert.deepEqual(Array.from(list(pair, codex, true), d => d.deviceId), [pair[wanted].deviceId]);
    assert.equal(list([pair[1 - wanted]], codex, true).length, 0);
    const offline = pair.map(d => ({ ...d, online: false, groups: [] }));
    assert.deepEqual(Array.from(list(offline, codex, true), d => d.deviceId), [pair[wanted].deviceId]);
  }
});

test('a Codex-only phone starts on Codex and can still switch tabs after adding DSH', () => {
  const { codeexSelected: select } = ui();
  assert.equal(select(false, [], []), false);
  const solo = [{ name:'Codex · LAPTOP', groups:[rows[1], rows[2]] }];
  assert.equal(select(false, solo, []), true);
  assert.equal(select(true, solo, []), false);
  const both = [...solo, {name:'LAPTOP', groups:[rows[0]]}];
  assert.equal(select(false, both, [rows[0]]), true);
  assert.equal(select(true, both, [rows[1]]), false);
  assert.equal(ui().codeexSelected(false, both, [rows[0]]), false);
  assert.equal(ui().codeexSelected(false, null, [rows[1]]), true);
  assert.equal(ui().codeexSelected(false, null, [rows[0]]), false);
});

test('Codex and DSH allow direct follow-ups from the send key or Enter', () => {
  const { codeexImmediate: send } = ui();
  assert.equal(send('codex-123', false), true);
  assert.equal(send('codex-123', true), true);
  assert.equal(send('other', false), true);
  assert.equal(send('other', true), true);
  assert.equal(send(undefined, false), false);
});

test('a direct Codex send always inserts into the displayed turn and never queues', async () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/activity.js'), 'utf8'), mod);
  const calls = [];
  const api = { request: (path, request) => calls.push(JSON.parse(request.body)) };
  const sessionId = 'codex-a';
  const view = [api, sessionId, 7, true, null, { version: 1, turnId: 'first' }];
  mod[Symbol.for('app.codeex.currentChat')] = view;
  const send = (path, body) => mod.codeexControlRequest.call(api, '/mobile/session/' + path, { body: JSON.stringify(body) });
  send('send', { sessionId });
  send('send', { sessionId, mode: 'queue' });
  send('send', { sessionId, mode: 'steer' });
  assert.deepEqual(calls.map(c => [c.control, c.expectedTurnId, c.mode]), [
    [1, 'first', 'steer'], [1, 'first', 'steer'], [1, 'first', 'steer'],
  ]);
  const stop = mod.codeexPinStop(sessionId, () => {});
  stop();
  view[5] = { version: 1, turnId: 'second' };
  await assert.rejects(send('stop', { sessionId }), /任务已切换/);
  assert.equal(calls.length, 3);
  stop();
  send('stop', { sessionId });
  assert.equal(calls.at(-1).expectedTurnId, 'second');
  assert.equal(calls.at(-1).mode, undefined);
  view[5] = { version: 1 };
  await assert.rejects(send('send', { sessionId }), /正在同步/);
  view[5] = null;
  await assert.rejects(send('send', { sessionId, mode: 'queue' }), /正在同步/);
  assert.equal(calls.length, 4);
  view[3] = false;
  view[5] = { version: 1, turnId: null };
  send('send', { sessionId, mode: 'queue' });
  assert.deepEqual(calls.at(-1), { sessionId, control: 1 });
  send('send', { sessionId: 'other', mode: 'queue' });
  assert.deepEqual(calls.at(-1), { sessionId: 'other', mode: 'queue' });
  send('stop', { sessionId: 'other' });
  assert.deepEqual(calls.at(-1), { sessionId: 'other' });
});

test('native device note distinguishes active LAN from configured relay, never displays credentials or paths', () => {
  const { codeexRelayNote: note } = ui();
  const report = { relayUrl: 'https://sample:example@relay.example.org:8443/route?hello=world#x' };
  note({ instanceId: 'A' }, null, report);
  const lan = { kind: 'lan' };
  assert.equal(note({ deviceId: 'A' }, null, lan), '局域网直连 · 自建中继\nhttps://relay.example.org:8443');
  assert.equal(note({ deviceId: 'B' }, null, lan), '局域网直连');
  assert.equal(note({ deviceId: 'A' }, '离线', lan), '离线');
  assert.equal(note({ deviceId: 'A' }, null, { kind: 'relay' }), '当前 · 自建中继\nhttps://relay.example.org:8443');
  note({ instanceId: 'A' }, null, { relayUrl: null, relayUrls: [] });
  assert.equal(note({ deviceId: 'A' }, null, lan), '局域网直连');
});

test('only real public route metadata marks a relay official', () => {
  const { codeexRelayNote: note } = ui();
  const url = 'https://relay.example.org';
  const customRoutes = [{ transport: 'public', url }];
  assert.equal(note({ customRoutes, baseUrl: url }, null, { kind: 'custom' }), '当前 · 官方中继\n' + url);
  assert.equal(note({ customRoutes, baseUrl: url + '.test' }, null, { kind: 'relay' }), '当前 · 自建中继\n' + url + '.test');
  assert.equal(note({ baseUrl: 'https://[2001:db8::1]:8443/route' }, null, { kind: 'relay' }),
    '当前 · 自建中继\nhttps://[2001:db8::1]:8443');
});

test('public metadata survives projection and a new status clears outdated routes', () => {
  const { codeexRelayNote: note } = ui();
  const url = 'https://relay.example.org';
  const route = { transport: 'public', url };
  const active = { deviceId: 'A', baseUrl: url };
  note(active, null, { relayUrl: url, customRoutes: [route] });
  assert.equal(note(active, null, { kind: 'relay' }), '当前 · 官方中继\n' + url);
  assert.match(note({ ...active, deviceId: 'B' }, null, { kind: 'relay' }), /自建中继/);
  note(active, null, { relayUrl: null, relayConfiguredUrls: [url], customRoutes: [] });
  assert.equal(note({ deviceId: 'A' }, null, { kind: 'lan' }), '局域网直连 · 自建中继\n' + url);
  note({ ...active, relayUrl: url }, null, { relayUrl: null, relayUrls: [], remoteEnabled: false });
  assert.equal(note({ deviceId: 'A' }, null, { kind: 'lan' }), '局域网直连');
});

test('old deep links cannot reopen retired screens', () => {
  const {codeexSettingsTarget} = ui();
  for (const page of ['extension-market', 'extensions', 'local-agent', 'voice-input']) {
    assert.equal(codeexSettingsTarget(page), undefined);
  }
});

test('retired sponsor links no longer open a page, other settings routes survive', () => {
  const { codeexSettingsTarget } = ui();
  assert.equal(codeexSettingsTarget('sponsor'), undefined);
  assert.equal(codeexSettingsTarget('updates'), 'updates');
  assert.equal(codeexSettingsTarget(undefined), undefined);
});

test('the permission picker uses only the current host and preserves native DSH and chat state', async () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/permissions.js'), 'utf8'), mod);
  const state = [null, next => { state[0] = next; }];
  let effect;
  const react = { useState: () => state, useEffect: fn => { effect = fn; } };
  const choice = { currentValue: 'danger-full-access' };
  const native = { currentValue: 'workspace-write' };
  const api = { session: {}, models: async id => {
    assert.equal(id, '');
    return { groups: [{ id: 'codex' }], permissions: choice };
  } };
  const render = props => mod.codeexPermissionSource(react, { api, ...props });
  const flush = () => new Promise(resolve => setImmediate(resolve));
  assert.equal(render({}), undefined);
  effect();
  await flush();
  assert.equal(render({}), choice);
  assert.equal(render({ sessionId: 'codex-chat', hostedPermission: native }), native);
  assert.equal(effect(), undefined);
  const other = { ...api, session: {} };
  assert.equal(render({ api: other }), undefined);
  const cancel = effect();
  cancel();
  await flush();
  assert.equal(render({ api: other }), undefined);
  other.models = async () => ({ groups: [{ id: 'deepseek' }], permissions: choice });
  effect();
  await flush();
  assert.equal(render({ api: other, hostedPermission: native }), native);
});
