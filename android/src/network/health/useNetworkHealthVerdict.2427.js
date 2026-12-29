// Metro 2427 · useNetworkHealthVerdict
module.exports = function(H) {
  // F2428
  function make2428(env) {
    return H.capture(function module2427(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16760(scope);
      scope[7] = make16764(scope);
      scope[8] = make16766(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearNetworkHealth = make16767(scope);
      exports.readNetworkHealthFact = make16763(scope);
      exports.readNetworkHealthVerdict = make16762(scope);
      exports.reportNetworkHealth = make16761(scope);
      exports.useNetworkHealthVerdict = make16765(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      const global_Map2 = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[4] = value6;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[5] = value8;
      return void 0;
    }, env);
  }

  // F16760 · emit
  function make16760(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[5];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F16761 · reportNetworkHealth
  function make16761(env) {
    return H.capture(function reportNetworkHealth(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      if (!(r6)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r7 = arg2;
      r4 = r2[4];
      r3 = r4.set;
      r3 = Reflect.apply(r3, r4, [r6, r7]);
      r5 = r2[3];
      r4 = r5.set;
      r8 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r0 = void 0;
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = r3.evaluateNetworkHealth;
      r3 = Reflect.apply(r3, r0, [r7]);
      r3 = Reflect.apply(r4, r5, [r6, r3]);
      r2 = r2[6];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F16762 · readNetworkHealthVerdict
  function make16762(env) {
    return H.capture(function readNetworkHealthVerdict(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[3];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16763 · readNetworkHealthFact
  function make16763(env) {
    return H.capture(function readNetworkHealthFact(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[4];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16764 · subscribe
  function make16764(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27261(scope);
    }, env);
  }

  // F16765 · useNetworkHealthVerdict
  function make16765(env) {
    return H.capture(function useNetworkHealthVerdict(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = r2[0];
      r4 = r2[1];
      r4 = r4[2];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.c;
      r0 = 2;
      r4 = Reflect.apply(r4, r1, [r0]);
      r5 = r4[0];
      if (!(!(r5 === r6))) {
        r5 = r4[1];
      } else {
        r3 = make27262(r3);
        r0 = 0;
        r4[r0] = r6;
        r0 = 1;
        r4[r0] = r3;
        r5 = r3;
      }
      r3 = r2[2];
      r4 = r3.useSyncExternalStore;
      r3 = r2[7];
      r2 = r2[8];
      r2 = Reflect.apply(r4, r1, [r3, r5, r2]);
      return r2;
    }, env);
  }

  // F16766 · _temp
  function make16766(env) {
    return H.capture(function _temp() {
      return null;
    }, env);
  }

  // F16767 · clearNetworkHealth
  function make16767(env) {
    return H.capture(function clearNetworkHealth() {
      const value = env[3];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value2 = env[4];
      const get_clear2 = value2.clear;
      Reflect.apply(get_clear2, value2, []);
      const value3 = env[6];
      value3();
      return void 0;
    }, env);
  }

  // F27261
  function make27261(env) {
    return H.capture(function fn27261() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27262 · t0
  function make27262(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r3 = r1[3];
      r2 = r3.get;
      r1 = env;
      r1 = r1[0];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  return make2428(void 0);
};
