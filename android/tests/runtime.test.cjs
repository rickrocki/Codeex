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
  const registered = [];
  const scope = vm.createContext({module:{}, require:require('node:module').createRequire(path.join(base,'src/register.js')),
    __d:(factory, id, deps) => {
      assert.equal(typeof factory, 'function');
      assert.equal(id, registered.length);
      registered.push(Array.from(deps || []));
    }});
  vm.runInContext(fs.readFileSync(path.join(base, 'src/register.js'), 'utf8'), scope);
  scope.module.exports(H);
  assert.deepEqual(entry, [66,0]);
  assert.equal(registered.length, 3028);
  for (const m of modules) {
    assert.deepEqual(registered[m.id], m.deps, m.path);
    ids.push(...m.functions);
  }
  assert.equal(registered.flat().length, 15008);
  assert.deepEqual(registered[1313], [null]);
  assert.deepEqual(ids.sort((a,b) => a-b), Array.from({length:39339}, (_,i) => i));
});

test('real Metro startup, React and RN versions, component inheritance', () => {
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

test('recovered root calls AppRegistry for application, browser and extension', () => {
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
    assert.deepEqual([...names.keys()], ['DshApp','DshBrowser','DshExtension']);
    assert.deepEqual(names.get('DshApp')()(), {type:'GestureRoot',props:{style:{flex:1},children:{type:'App',props:{}}}});
    assert.equal(names.get('DshBrowser')(), 'Browser');
    assert.equal(names.get('DshExtension')(), 'Extension');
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
