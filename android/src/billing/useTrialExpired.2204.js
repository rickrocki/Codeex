// Metro 2204 · useTrialExpired
module.exports = function(H) {
  // F2205
  function make2205(env) {
    return H.capture(function module2204(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useTrialExpired = make15558(scope);
      exports.useTrialRemaining = make15559(scope);
      exports.useTrialState = make15557(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15557 · useTrialState
  function make15557(env) {
    return H.capture(function useTrialState() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeTrial = value5.subscribeTrial;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getTrialState = value7.getTrialState;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getTrialState2 = value9.getTrialState;
      return get_useSyncExternalStore(get_subscribeTrial, get_getTrialState, get_getTrialState2);
    }, env);
  }

  // F15558 · useTrialExpired
  function make15558(env) {
    return H.capture(function useTrialExpired() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r5 = r2[0];
      r3 = r2[1];
      r4 = r3[2];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.c;
      r0 = 1;
      r4 = Reflect.apply(r4, r1, [r0]);
      r2 = r2[2];
      r8 = r2.useSyncExternalStore;
      r2 = r3[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r7 = r2.subscribeTrial;
      r2 = r3[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r6 = r2.getTrialState;
      r2 = r3[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.getTrialState;
      r2 = Reflect.apply(r8, r1, [r7, r6, r2]);
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r2 = r4[0];
      } else {
        r3 = r3[1];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.trialExpired;
        r3 = Reflect.apply(r3, r1, []);
        r0 = 0;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15559 · useTrialRemaining
  function make15559(env) {
    return H.capture(function useTrialRemaining() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r5 = r2[0];
      r3 = r2[1];
      r4 = r3[2];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.c;
      r0 = 1;
      r4 = Reflect.apply(r4, r1, [r0]);
      r2 = r2[2];
      r8 = r2.useSyncExternalStore;
      r2 = r3[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r7 = r2.subscribeTrial;
      r2 = r3[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r6 = r2.getTrialState;
      r2 = r3[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.getTrialState;
      r2 = Reflect.apply(r8, r1, [r7, r6, r2]);
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r2 = r4[0];
      } else {
        r3 = r3[1];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.trialRemainingParts;
        r3 = Reflect.apply(r3, r1, []);
        r0 = 0;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make2205(void 0);
};
