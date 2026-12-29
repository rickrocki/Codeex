const assert = require('node:assert/strict');
const {test} = require('node:test');
const H = require('../runtime/hermes');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function load(factory, deps) {
  const exports = {};
  const runtime = {...H, globalValue: name => name === 'HermesInternal'
    ? {concat: String.prototype.concat} : H.globalValue(name)};
  factory(runtime)(globalThis, index => deps[index], null, null, {}, exports, deps.map((_, i) => i));
  return exports;
}

test('a draft keeps the same message list host when Codex assigns its session ID', () => {
  const mod = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/activity.js'), 'utf8'), mod);
  const effects = [];
  const react = {
    createContext: () => ({Provider: 'provider'}),
    createElement: (type, props, child) => ({type, props: {...props, children: child}}),
    useRef: current => ({current}), useMemo: fn => fn(), useContext: () => null,
    useEffect: fn => effects.push(fn), useLayoutEffect: fn => effects.push(fn),
    useState: initial => [initial, assert.fail],
  };
  const api = {request: assert.fail};
  const ui = {AppState: {currentState: 'active', addEventListener: assert.fail}};
  const messages = [{role:'user', pending:true, seq:0}];
  const list = {};
  const view = id => mod.codeexActivityScope([react, ui, api, id, messages, false, true, {}, []], list);
  const draft = view('');
  assert.equal(draft.type, view('codex-created').type);
  assert.equal(draft.type(draft.props).props.children, list);
  for (const run of effects) run();
  assert.equal(view('deepseek-existing'), list);
});

test('a selected chat renders on its first commit and the previous layer cannot receive input', () => {
  let retained, reveal;
  const react = {
    useRef: current => retained ??= {current},
    useEffect: effect => { reveal = effect; },
  };
  const {default: Slot} = load(require('../src/app/home/ChatSlot.2946.js'), [
    {default: value => ({default: value})}, react, {View: 'view'},
    {jsx: (type, props) => ({type, ...props})}, {}, {usePageVisible: () => true, PageVisibleProvider: 'page'},
  ]);
  let count = 0;
  const child = {};
  const shown = Slot({children: child, onReveal: () => count++});
  assert.equal(shown.children.children, child);
  assert.equal(shown.pointerEvents, 'auto');
  assert.equal(count, 0);
  reveal();
  assert.equal(count, 1);
  const held = Slot({holding: true, children: null});
  assert.equal(held.children.children, child);
  assert.equal(held.pointerEvents, 'none');
  const hidden = Slot({visible: false, children: null});
  assert.equal(hidden.children.visible, false);
  assert.equal(hidden.importantForAccessibility, 'no-hide-descendants');
});

test('the first response keeps the user bubble live while the visible range catches up', () => {
  const react = {
    useState: () => [{ready: true, start: 0, end: 1}, () => {}],
    useRef: current => ({current}), useMemo: fn => fn(), useCallback: fn => fn,
    useEffect() {}, useLayoutEffect() {},
  };
  const {useChatRowWindow} = load(require('../src/chat/scroll/useChatRowWindow.2686.js'), [react]);
  const visible = n => useChatRowWindow({
    rows: Array.from({length:n}, (_, i) => ({id: String(i)})),
    getItemLayout: (_, i) => ({offset: i*100, length:100, index:i}),
    resetKey: 'codex-current', live:true, initialViewportHeight:800,
  });
  assert.equal(visible(3).isLive(2), true);
  assert.equal(visible(100).isLive(50), false);
});

test('a pending send reaches subscribers before paint and the passive effect does not repeat it', () => {
  const {createChatSessionSource} = load(require('../src/chat/render/sameSessionFields.2584.js'), []);
  const source = createChatSessionSource();
  let messages = [], beforePaint, afterPaint;
  const react = {
    createContext: () => ({}), useRef: current => ({current}), useMemo: fn => fn(),
    useLayoutEffect: effect => { beforePaint = effect; }, useEffect: effect => { afterPaint = effect; },
  };
  const {ChatSessionProvider} = load(require('../src/chat/useChatSessionSource.2512.js'), [
    {default: value => ({...value, default: value})}, react, {},
    {useChatStream: () => ({messages, queue: []})}, {useChatMux() {}},
    {useChatQueue: () => ({queue: []})}, {useStableHandlers: handlers => handlers},
    {localQueuedRows: () => [], queueForDock: () => [], withLocalQueuedItems: () => [],
      sameQueueFrames: () => true, queueDisplayActive: () => false},
  ]);
  const runtime = H.enclosing(ChatSessionProvider)[5];
  const render = () => runtime({source, params: {sessionId:'codex-current'}});
  render();
  afterPaint();
  const updates = [];
  source.subscribe(() => updates.push(source.getSnapshot().messages));
  messages = [{role:'user', pending:true, id:'pending-local'}];
  render();
  assert.equal(updates.length, 0);
  beforePaint();
  assert.deepEqual(updates, [messages]);
  afterPaint();
  assert.equal(updates.length, 1);
  messages = [{role:'user', id:'confirmed'}, {role:'assistant', id:'answer'}];
  render();
  beforePaint();
  assert.equal(updates.length, 1);
  afterPaint();
  assert.equal(updates.length, 2);
});
