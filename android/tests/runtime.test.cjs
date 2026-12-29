const assert = require('node:assert/strict');
const {test} = require('node:test');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const graph = require('../src/graph.json');
const H = require('../runtime/hermes');
const base = path.resolve(__dirname, '..');

test('all shipped modules, dependency slots and closure factories are present once', () => {
  const {entry, bootstrap, modules} = graph;
  const ids = bootstrap.slice();
  const registered = new Map();
  const scope = vm.createContext({module:{}, require:require('node:module').createRequire(path.join(base,'src/register.js')),
    __d:(factory, id, deps) => {
      assert.equal(typeof factory, 'function');
      assert(!registered.has(id), "duplicate " + id);
      registered.set(id, Array.from(deps || []));
    }});
  vm.runInContext(fs.readFileSync(path.join(base, 'src/register.js'), 'utf8'), scope);
  scope.module.exports(H);
  assert.deepEqual(entry, [66,0]);
  assert.equal(registered.size, modules.length);
  for (const m of modules) {
    assert.deepEqual(registered.get(m.id), m.deps, m.path);
    ids.push(...m.functions);
  }
  for (const deps of registered.values()) for (const id of deps) {
    if (id != null) assert(registered.has(id), 'dangling slot ' + id);
  }
  assert.deepEqual(registered.get(1313), [null]);
  assert.equal(new Set(ids).size, ids.length);
});

function metroContext() {
  const ctx = vm.createContext({HermesInternal:{concat:String.prototype.concat}, console});
  function read(file) {
    const container = {exports:{}};
    const text = fs.readFileSync(path.join(base,file), 'utf8');
    vm.runInContext('(function(module){\n' + text + '\n})',ctx,{filename:file})(container);
    return container.exports;
  }
  const runtime = read('runtime/hermes.js');
  read('src/bootstrap.js')(runtime).call(ctx);
  for (const info of graph.modules) {
    // The original Metro resolver lazy-loads factories by ID.
    ctx.__d((...args) => read(info.path)(runtime)(...args), info.id, info.deps);
  }
  return ctx;
}

test('real Metro startup, React and RN versions, component inheritance', () => {
  const ctx = metroContext();
  assert.equal(ctx.__r(3027).name, 'DshApp');
  assert.equal(ctx.__r(52).version, '19.3.1');
  assert.equal(ctx.__r(471).version.minor, 89);
  const Component = ctx.__r(52).Component;
  const Filter = ctx.__r(999).default;
  assert.equal(typeof Filter, 'function');
  assert.ok(new Filter() instanceof Component);
  assert.equal(ctx.__r(2566).pauseAfterMs(10), 30000);
  assert.equal(ctx.__r(2566).pauseAfterMs(310), 37200);
});

test('a delivered message cannot reopen the previous process while waiting for its turn', () => {
  const {createChatRenderProjection} = metroContext().__r(2594);
  const projection = createChatRenderProjection();
  const project = (messages, running) => projection.project({messages, running});
  const done = {turn:1, state:'completed', seq:4, startedAt:1000, endedAt:5000};
  const user = {id:'u1', role:'user', turn:1, seq:2, text:'one', turnLifecycle:done};
  const reply = {id:'a1', role:'assistant', turn:1, seq:3, text:'answer', turnLifecycle:done};
  const pending = {id:'pending-2', role:'user', seq:3, text:'two', pending:true, pendingState:'delivered'};
  const history = [user,reply];
  const waiting = [...history,pending];
  const previous = project(history, false);
  const sent = project(waiting, false);
  const busy = project(waiting, true);
  assert.deepEqual(busy, sent);
  assert.deepEqual(busy.slice(0,-1), previous);
  assert.equal(busy.at(-1).item, pending);
  assert.equal(busy[1].elapsedMs, 4000);

  const live = {turn:2, state:'running', seq:5, startedAt:6000};
  const confirmed = {id:'u2', role:'user', turn:2, seq:6, text:'two', turnLifecycle:live};
  const started = project([...history,confirmed], true);
  assert.equal(started.at(-1).turn, 2);
  assert.equal(started.at(-1).running, true);
  const end = {...live, state:'completed', seq:8, endedAt:9000};
  const answer = {id:'a2', role:'assistant', turn:2, seq:7, text:'done', turnLifecycle:end};
  const finished = project([...history,confirmed,answer], false);
  assert.equal(finished.filter(row => row.kind === 'turn-process').length, 2);
  assert.equal(finished.at(-2).elapsedMs, 3000);
  assert.equal(finished.at(-1).item, answer);
});

test('pending sends preserve stopped turns without replies and inserts into an active turn', () => {
  const {buildRenderRows} = metroContext().__r(2536);
  const user = {id:'u', role:'user', turn:1, seq:2, text:'one'};
  const pending = {id:'pending-2', role:'user', text:'two', pending:true, pendingState:'delivered'};
  for (const state of ['aborted','error']) {
    const turnLifecycle = {turn:1, state, seq:3, startedAt:1000, endedAt:2000};
    const rows = buildRenderRows([{...user,turnLifecycle},pending], '', [], true);
    assert.equal(rows.length, 3);
    assert.equal(rows[1].status, state);
    assert.equal(rows[1].elapsedMs, 1000);
    assert.equal(rows[2].item, pending);
  }
  const live = {...user, turnLifecycle:{turn:1, state:'running', seq:1, startedAt:1000}};
  const progress = {id:'a', role:'assistant', turn:1, seq:3, text:'working'};
  const rows = buildRenderRows([live,progress,pending], '', [], true);
  assert.equal(rows.filter(row => row.kind === 'turn-process').length, 1);
  assert.equal(rows[1].running, true);
  assert.equal(rows.at(-1).item, pending);
});

test('recovered root calls AppRegistry for application and browser only', () => {
  const entry = require('../src/app/index.0000.js')(H);
  const deps = graph.modules[0].deps;
  for (const dev of [false,true]) {
    const names = new Map(), flags = [];
    const controls = ['installErrorGuard','installHermesGcSupervisor','isDevBuildPackage',
      'installDebugFreeze','installHeapStatsProbe','installLocalFetchGate','startDevMetroSupervisor'];
    const inputs = [{},{AppRegistry:{registerComponent:(name,load) => names.set(name,load)}},
      {default: x => ({default:x})}, 'App','Browser','Extension',{}, {jsx:(type,props)=>({type,props})},
      ...controls.map(name=>({[name]:()=> {flags.push(name); return dev;}})),
      {GestureHandlerRootView:'GestureRoot'}, {name:'DshApp'}];
    entry(globalThis,id=>inputs[deps.indexOf(id)],null,null,{}, {}, deps);
    assert.deepEqual([...names.keys()], ['DshApp','DshBrowser']);
    assert.deepEqual(names.get('DshApp')()(), {type:'GestureRoot',props:{style:{flex:1},children:{type:'App',props:{}}}});
    assert.equal(names.get('DshBrowser')(), 'Browser');
    assert.equal(names.has('DshExtension'), false);
    assert.deepEqual(flags, dev ? controls : controls.filter((_,i)=>i!==3 && i!==4));
  }
});

test('iterators, lexical environments, private fields and generator completion', () => {
  const parent = H.scope(null), child = H.scope(parent);
  const fn = H.capture(() => child.p[1], child);
  parent[1] = 17;
  assert.equal(fn(), 17);
  assert.equal(H.enclosing(fn), child);
  const field = Symbol('field'), obj = {};
  assert.throws(() => H.readPrivate(obj,field), TypeError);
  H.own(obj,field,1,false);
  H.setPrivate(obj,field,4);
  assert.equal(H.readPrivate(obj,field),4);
  const values = H.generator((action,value) => ({value, done:action===2}));
  assert.deepEqual(values.next(5), {value:5,done:false});
  assert.deepEqual(values.return(6), {value:6,done:true});
  const it = H.begin(new Set([37,42]));
  assert.equal(H.next(it).value,37);
  assert.equal(H.next(it).value,42);
  assert.equal(H.next(it),null);
});
