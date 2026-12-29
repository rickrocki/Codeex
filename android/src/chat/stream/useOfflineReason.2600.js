// Metro 2600 · useOfflineReason
module.exports = function(H) {
  // F2601
  function make2601(env) {
    return H.capture(function module2600(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17582(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useOfflineReason = make17581(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17581 · useOfflineReason
  function make17581(env) {
    return H.capture(function useOfflineReason(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r7 = H.scope(env);
      r9 = arg1;
      r7[0] = r9;
      r6 = r2[0];
      r5 = r2[1];
      r3 = r5[1];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.c;
      r0 = 7;
      r8 = Reflect.apply(r3, r1, [r0]);
      r3 = r8[0];
      if (!(!(r3 === r9))) {
        r4 = r8[1];
      } else {
        r3 = null;
        if (r9) {
          r5 = r5[2];
          r5 = Reflect.apply(r6, r1, [r5]);
          r5 = r5.getSessionStore;
          r3 = Reflect.apply(r5, r1, [r9]);
        }
        r0 = 0;
        r8[r0] = r9;
        r0 = 1;
        r8[r0] = r3;
        r4 = r3;
      }
      r7[1] = r4;
      r3 = r8[2];
      if (!(!(r3 === r4))) {
        r5 = r8[3];
      } else {
        r3 = make28004(r7);
        r0 = 2;
        r8[r0] = r4;
        r0 = 3;
        r8[r0] = r3;
        r5 = r3;
      }
      r3 = r8[4];
      if (!(!(r3 === r9))) {
        r4 = r8[5];
        r3 = r8[6];
      } else {
        r6 = make28005(r7);
        r7 = make28006(r7);
        r0 = 4;
        r8[r0] = r9;
        r0 = 5;
        r8[r0] = r6;
        r0 = 6;
        r8[r0] = r7;
        r3 = r7;
        r4 = r6;
      }
      r2 = r2[2];
      r2 = r2.useSyncExternalStore;
      r2 = Reflect.apply(r2, r1, [r5, r4, r3]);
      return r2;
    }, env);
  }

  // F17582 · _temp
  function make17582(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F28004 · t1
  function make28004(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(null);
      r5 = arg1;
      r1[0] = r5;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.subscribeNetworkChange;
      r3 = make34603(r1);
      r3 = Reflect.apply(r4, r0, [r3]);
      r1[1] = r3;
      r3 = env;
      r4 = r3[1];
      if (!(r4)) {
        r2 = r2[3];
      } else {
        r3 = r4.subscribeSuspend;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      r1[2] = r2;
      r1 = make34604(r1);
      return r1;
    }, env);
  }

  // F28005 · t2
  function make28005(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_offlineReasonOf = value4.offlineReasonOf;
      const value5 = env[0];
      return get_offlineReasonOf(value5);
    }, env);
  }

  // F28006 · t3
  function make28006(env) {
    return H.capture(function t3() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_offlineReasonOf = value4.offlineReasonOf;
      const value5 = env[0];
      return get_offlineReasonOf(value5);
    }, env);
  }

  // F34603
  function make34603(env) {
    return H.capture(function fn34603() {
      const value = env[0];
      return value();
    }, env);
  }

  // F34604
  function make34604(env) {
    return H.capture(function fn34604() {
      const value = env[1];
      value();
      const value2 = env[2];
      value2();
      return void 0;
    }, env);
  }

  return make2601(void 0);
};
