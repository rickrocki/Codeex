const assert = require('node:assert/strict');
const {test} = require('node:test');
const H = require('../runtime/hermes');
const sessionSwitch = require('../src/chat/sessionSwitch');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function load(factory, deps) {
  const exports = {};
  const runtime = {...H, pilot: sessionSwitch, globalValue: name => name === 'HermesInternal'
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
  assert.equal(view('deepseek-existing').type, draft.type);
});

test('a retained chat paints before activation without waking its stream or enabling either composer', () => {
  let retained, pending;
  const a = {deviceId:'office', sessionId:'same'};
  const b = {deviceId:'home', sessionId:'same'};
  const store = {read: () => pending, subscribe: assert.fail};
  const react = {
    useRef: current => retained ??= {current},
    createContext: () => ({}), useContext: () => store,
    useSyncExternalStore: (_, read) => read(),
    createElement: (type, props, ...children) => ({type, props, children}),
  };
  const {default: Slot} = load(require('../src/app/home/ChatSlot.2946.js'), [
    {default: value => ({default: value})}, react, {View: 'view'},
    {jsx: (type, props) => ({type, ...props})}, {}, {usePageVisible: () => true, PageVisibleProvider: 'page'},
  ]);
  const child = {};
  const shown = Slot({chat:b, children:child});
  assert.equal(shown.children.children, child);
  assert.equal(shown.pointerEvents, 'auto');
  const hidden = Slot({chat:b, visible:false, children:null});
  assert.equal(hidden.children.visible, false);
  assert.equal(hidden.importantForAccessibility, 'no-hide-descendants');
  const returning = Slot({chat:b, visible:false, preview:true, children:null});
  assert.equal(returning.children.children, child);
  assert.equal(returning.style[1].opacity, 1);
  assert.equal(returning.children.visible, false);
  assert.equal(returning.pointerEvents, 'none');
  assert.equal(returning.importantForAccessibility, 'no-hide-descendants');
  pending = {...b, title:'Destination'};
  const preview = Slot({chat:b, visible:false, children:null});
  assert.equal(preview.children.children, child);
  assert.equal(preview.children.visible, false);
  assert.equal(preview.style[1].opacity, 1);
  assert.equal(preview.pointerEvents, 'none');
  const old = Slot({chat:a, visible:true, children:{}});
  assert.equal(old.style[1].opacity, 0);
  assert.equal(old.pointerEvents, 'none');
  assert.equal(sessionSwitch.codeexSelectedSession(react, true, a.sessionId, a.deviceId), false);
  assert.equal(sessionSwitch.codeexSelectedSession(react, false, b.sessionId, b.deviceId), true);
  const opening = slots => sessionSwitch.codeexOpeningSession({React:react, ui:{}, slots, bar:{colors:{}}});
  assert.equal(opening([a,b]), null);
  assert.equal(opening([a]).children[0].children[0], 'Destination');
});

test('only the last drawer selection opens and navigating away cancels a pending frame', t => {
  const frames = new Map();
  let id = 0;
  global.requestAnimationFrame = fn => { frames.set(++id, fn); return id; };
  global.cancelAnimationFrame = key => frames.delete(key);
  t.after(() => { delete global.requestAnimationFrame; delete global.cancelAnimationFrame; });
  let cleanup;
  const store = sessionSwitch.codeexUseSessionSwitch({
    useMemo:fn => fn(), useLayoutEffect:fn => { cleanup = fn(); },
  }, {deviceId:'home', sessionId:'a'});
  const events = [];
  const off = store.subscribe(() => events.push(store.read()?.sessionId || 'clear'));
  const react = {useRef:current => ({current}), useMemo:fn => fn()};
  const {useDrawerCallbacks} = load(require('../src/app/home/useDrawerCallbacks.2966.js'),
    [react, {}, {}, {setHomeMode(mode) { assert.equal(mode, 'work'); }}]);
  const drawer = {
    activeChat:{sessionId:'a', deviceId:'home'}, currentDeviceId:'home', sessionSwitch:store,
    closeDrawerOnSession:true, closeDrawer:() => events.push('close'),
    openChatFromList:(session, title, device) => events.push([session,title,device]),
  };
  const {onOpenSession} = useDrawerCallbacks(drawer);
  onOpenSession('b','B','home');
  const stale = frames.get(id);
  assert.deepEqual(events, ['close','b']);
  drawer.closeDrawerOnSession = false;
  onOpenSession('a','Other computer','work');
  stale();
  assert.equal(frames.size, 1);
  frames.get(id)();
  assert.deepEqual(events, ['close','b','a',['a','Other computer','work'],'clear']);
  onOpenSession('c','C','home');
  const cancelled = frames.get(id);
  cleanup();
  cancelled();
  assert.equal(store.read(), null);
  assert.deepEqual(events.slice(-2), ['c','clear']);
  off();
  onOpenSession('a','A','home');
  assert.deepEqual(events.at(-1), ['a','A','home']);
});

test('home preserves three chat surfaces and only evicts the least recently opened chat', () => {
  let ref, commit;
  const aborts = [];
  const react = {useRef:current => ref ??= {current}, useLayoutEffect:fn => { commit = fn; }};
  const {useChatHandover} = load(require('../src/app/home/useChatHandover.2961.js'),
    [react, {abortSessionHistory:id => aborts.push(id)}]);
  const key = chat => chat.deviceId + ':' + (chat.chatKey || chat.sessionId);
  const devices = new Map([['home', {}], ['office', {}]]);
  const render = (chat, parents = [], keep = true) => {
    const slots = useChatHandover(chat, key, parents, id => devices.get(id), keep);
    commit();
    return slots.map(key);
  };
  const a = {deviceId:'home', sessionId:'1'};
  const b = {deviceId:'office', sessionId:'1'};
  const c = {deviceId:'home', sessionId:'3'};
  const d = {deviceId:'home', sessionId:'4'};
  assert.deepEqual(render(a), ['home:1']);
  assert.deepEqual(render(null), ['home:1']);
  assert.deepEqual(render(b), ['home:1','office:1']);
  assert.deepEqual(render(c), ['home:1','office:1','home:3']);
  useChatHandover(d, key, [], id => devices.get(id), true); // discarded render
  assert.deepEqual(render(a), ['office:1','home:3','home:1']);
  assert.deepEqual(aborts, []);
  assert.deepEqual(render(d), ['home:3','home:1','home:4']);
  assert.deepEqual(aborts, ['office:1']);
  assert.deepEqual(render(c, [a, d]), ['home:4','home:1','home:3']);
  assert.deepEqual(render(null, [], false), []);
  assert.deepEqual(aborts.sort(), ['home:1','home:3','home:4','office:1']);
  render(a);
  devices.set('home', {});
  assert.deepEqual(render(null), []);
  render(b);
  devices.delete('office');
  assert.deepEqual(render(null), []);
  assert.deepEqual(render({deviceId:'home',chatKey:'draft'}), ['home:draft']);
  assert.deepEqual(render(null), []);
  render({...a, pending:true});
  assert.deepEqual(render(null), []);
});

test('a hidden source stages all frames but only wakes the UI once with the latest snapshot', () => {
  const {createChatSessionSource} = load(require('../src/chat/render/sameSessionFields.2584.js'), []);
  const source = createChatSessionSource();
  const seen = [];
  const off = source.subscribe(() => seen.push(source.getSnapshot().text));
  source.stage({text:'a'});
  source.publish();
  source.setVisible(false);
  for (let i=0; i<50; i++) {
    source.stage({text:String(i)});
    source.publish();
  }
  assert.deepEqual(seen, ['a']);
  assert.equal(source.getSnapshot().text, 'a');
  source.setVisible(true);
  source.setVisible(true);
  source.publish();
  assert.deepEqual(seen, ['a','49']);
  off();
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

test('board clicks preview first and only the winning choice is marked read', t => {
  const frames = [];
  global.requestAnimationFrame = fn => frames.push(fn);
  global.cancelAnimationFrame = () => {};
  t.after(() => { delete global.requestAnimationFrame; delete global.cancelAnimationFrame; });
  const react = {useRef:current => ({current}), useMemo:fn => fn(), useLayoutEffect() {}};
  const sessionSwitchStore = sessionSwitch.codeexUseSessionSwitch(react, null);
  const events = [];
  const {useDrawerCallbacks} = load(require('../src/app/home/useDrawerCallbacks.2966.js'),
    [react, {}, {}, {setHomeMode() {}}]);
  const {onOpenSession} = useDrawerCallbacks({
    activeChat: null, currentDeviceId:'home', sessionSwitch:sessionSwitchStore,
    openChatFromList:(id, name, device) => events.push(['open',id,device]),
  });
  const read = (id, device) => events.push(['read',id,device]);
  onOpenSession('a','A','home',read);
  onOpenSession('b','B','office',read);
  assert.deepEqual(events, []);
  assert.equal(sessionSwitchStore.read().sessionId,'b');
  frames.forEach(fn => fn());
  assert.deepEqual(events, [['open','b','office'],['read','b','office']]);
  const screen = fs.readFileSync(path.join(__dirname,'../src/chat/SessionListScreen.2508.js'),'utf8');
  assert.match(screen, /pointerEvents: arg1\.activeChat \? "auto" : "none"/);
});

test('parked children retain the last committed frame until the page is visible', () => {
  let ref, effect;
  const react = {useRef:current => ref ??= {current}, useLayoutEffect:fn => { effect = fn; }};
  const render = (visible, tree) => sessionSwitch.codeexUseVisibleTree(react, visible, tree);
  assert.equal(render(true,'first'),'first');
  effect();
  render(true,'abandoned');
  assert.equal(render(false,'background'),'first');
  effect();
  assert.equal(render(true,'latest'),'latest');
  effect();
  assert.equal(render(false,'background'),'latest');
});

test('the chat provider owns visibility and external sources keep their own lifecycle', () => {
  const updates = [];
  const owned = {setVisible: v => updates.push(v)};
  let visible = true;
  let layout;
  const react = {createContext: () => ({Provider:'source'}), useState:init => [init()],
    useMemo:fn => fn(), useLayoutEffect:fn => { layout = fn; }};
  const jsx = (type, props) => ({type, props});
  const deps = [{default:value => ({...value, default:value})}, react, {jsx,jsxs:jsx}];
  deps[9] = {createChatSessionSource: () => owned};
  deps[10] = {usePromoChatSource: () => null};
  deps[1280] = {usePageVisible: () => visible};
  const {ChatSessionProvider} = load(require('../src/chat/useChatSessionSource.2512.js'), deps);
  const params = {sessionId:'test'};
  const page = ChatSessionProvider({params,children:'body'});
  layout();
  assert.equal(page.props.value, owned);
  assert.equal(page.props.children[0].props.source, owned);
  visible = false;
  const parked = ChatSessionProvider({params,children:'body'});
  layout();
  assert.equal(parked.props.children[0].type,page.props.children[0].type);
  assert.deepEqual(updates,[true,false]);
  const source = {};
  const external = ChatSessionProvider({params,source,children:'body'});
  assert.equal(external.props.value,source);
  assert.deepEqual(external.props.children,[null,'body']);
});
