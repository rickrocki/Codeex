// Metro 1752 · createTimebase
module.exports = function(H) {
  // F1753
  function make1753(env) {
    return H.capture(function module1752(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createTimebase = make12086(scope);
      return void 0;
    }, env);
  }

  // F12086 · createTimebase
  function make12086(env) {
    return H.capture(function createTimebase() {
      var r0, r1, r2, r3;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = {};
      }
      r2 = H.scope(env);
      r2[0] = r1;
      r1 = [];
      r2[1] = r1;
      r1 = [];
      r2[2] = r1;
      r1 = {noteRoundTrip: null, noteTunnelConnect: null, budget: null, backoff: null, input: null, tunnelBaseline: null, reset: null};
      r3 = make23544(r2);
      r1.noteRoundTrip = r3;
      r3 = make23545(r2);
      r1.noteTunnelConnect = r3;
      r3 = make23546(r2);
      r1.budget = r3;
      r3 = make23547(r2);
      r1.backoff = r3;
      r3 = make23543(r2);
      r1.input = r3;
      r3 = make23548(r2);
      r1.tunnelBaseline = r3;
      r2 = make23549(r2);
      r1.reset = r2;
      return r1;
    }, env);
  }

  // F23542
  function make23542(env) {
    return H.capture(function fn23542(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F23543 · input
  function make23543(env) {
    return H.capture(function input() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r3 = {samples: null, stress: null, tunnelBaselineMs: null};
      r4 = r5[1];
      r3.samples = r4;
      r8 = r5[0];
      r7 = r8.stress;
      r4 = null;
      r2 = r7 == r4;
      r1 = void 0;
      r6 = void 0;
      if (!(r2)) {
        r6 = Reflect.apply(r7, r8, []);
      }
      r3.stress = r6;
      r5 = r5[2];
      r6 = r5.length;
      r0 = 0;
      r4 = null;
      if (!(r6 === r0)) {
        r7 = [];
        r11 = r7;
        r10 = r5;
        r9 = 0;
        r0 = H.append(r11, r10, r9);
        r6 = r7.sort;
        r5 = make23542(r1);
        r6 = Reflect.apply(r6, r7, [r5]);
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r5 = r7.floor;
        r8 = r6.length;
        r0 = 2;
        r0 = r8 / r0;
        r5 = Reflect.apply(r5, r7, [r0]);
        r4 = r6[r5];
      }
      r3.tunnelBaselineMs = r4;
      return r3;
    }, env);
  }

  // F23544 · noteRoundTrip
  function make23544(env) {
    return H.capture(function noteRoundTrip(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_nextSamples = value4.nextSamples;
      const value5 = env[1];
      const value6 = get_nextSamples(value5, arg1);
      env[1] = value6;
      return void 0;
    }, env);
  }

  // F23545 · noteTunnelConnect
  function make23545(env) {
    return H.capture(function noteTunnelConnect(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_nextSamples = value4.nextSamples;
      const value5 = env[2];
      const value6 = get_nextSamples(value5, arg1);
      env[2] = value6;
      return void 0;
    }, env);
  }

  // F23546 · budget
  function make23546(env) {
    return H.capture(function budget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.budgetMs;
      r4 = {samples: null, stress: null, tunnelBaselineMs: null};
      r6 = r3[1];
      r4.samples = r6;
      r9 = r3[0];
      r8 = r9.stress;
      r6 = null;
      r2 = r8 == r6;
      r7 = void 0;
      if (!(r2)) {
        r7 = Reflect.apply(r8, r9, []);
      }
      r4.stress = r7;
      r3 = r3[2];
      r7 = r3.length;
      r0 = 0;
      r6 = null;
      if (!(r7 === r0)) {
        r8 = [];
        r12 = r8;
        r11 = r3;
        r10 = 0;
        r0 = H.append(r12, r11, r10);
        r7 = r8.sort;
        r3 = make23542(r1);
        r7 = Reflect.apply(r7, r8, [r3]);
        r3 = globalThis;
        r8 = H.globalValue("Math");
        r3 = r8.floor;
        r9 = r7.length;
        r0 = 2;
        r0 = r9 / r0;
        r3 = Reflect.apply(r3, r8, [r0]);
        r6 = r7[r3];
      }
      r3 = arg1;
      r4.tunnelBaselineMs = r6;
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      return r3;
    }, env);
  }

  // F23547 · backoff
  function make23547(env) {
    return H.capture(function backoff(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.backoffStepMs;
      r4 = {samples: null, stress: null, tunnelBaselineMs: null};
      r6 = r3[1];
      r4.samples = r6;
      r9 = r3[0];
      r8 = r9.stress;
      r6 = null;
      r2 = r8 == r6;
      r7 = void 0;
      if (!(r2)) {
        r7 = Reflect.apply(r8, r9, []);
      }
      r4.stress = r7;
      r3 = r3[2];
      r7 = r3.length;
      r0 = 0;
      r6 = null;
      if (!(r7 === r0)) {
        r8 = [];
        r12 = r8;
        r11 = r3;
        r10 = 0;
        r0 = H.append(r12, r11, r10);
        r7 = r8.sort;
        r3 = make23542(r1);
        r7 = Reflect.apply(r7, r8, [r3]);
        r3 = globalThis;
        r8 = H.globalValue("Math");
        r3 = r8.floor;
        r9 = r7.length;
        r0 = 2;
        r0 = r9 / r0;
        r3 = Reflect.apply(r3, r8, [r0]);
        r6 = r7[r3];
      }
      r3 = arg1;
      r4.tunnelBaselineMs = r6;
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      return r3;
    }, env);
  }

  // F23548 · tunnelBaseline
  function make23548(env) {
    return H.capture(function tunnelBaseline() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[2];
      r4 = r3.length;
      r0 = 0;
      r2 = null;
      if (!(r4 === r0)) {
        r5 = [];
        r9 = r5;
        r8 = r3;
        r7 = 0;
        r0 = H.append(r9, r8, r7);
        r4 = r5.sort;
        r1 = void 0;
        r3 = make23542(r1);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = globalThis;
        r5 = H.globalValue("Math");
        r3 = r5.floor;
        r6 = r4.length;
        r0 = 2;
        r0 = r6 / r0;
        r3 = Reflect.apply(r3, r5, [r0]);
        r2 = r4[r3];
      }
      return r2;
    }, env);
  }

  // F23549 · reset
  function make23549(env) {
    return H.capture(function reset() {
      const value = [];
      env[1] = value;
      const value2 = [];
      env[2] = value2;
      return void 0;
    }, env);
  }

  return make1753(void 0);
};
