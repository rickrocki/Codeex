// Metro 2612 · useStreamReveal
module.exports = function(H) {
  // F2613
  function make2613(env) {
    return H.capture(function module2612(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17626(void 0);
      scope[4] = make17627(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStreamReveal = make17625(scope);
      exports.useStreamRevealGate = make17628(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17625 · useStreamReveal
  function make17625(env) {
    return H.capture(function useStreamReveal(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = H.scope(env);
            r7 = arg1;
            r3[0] = r7;
            r8 = arg2;
            r3[1] = r8;
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[1];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r6[0];
            if (!(r4 === r7)) { block = 66; continue; }
            r5 = r6[1];
            block = 87; continue;
          case 66:
            r4 = make28082(r3);
            r0 = 0;
            r6[r0] = r7;
            r0 = 1;
            r6[r0] = r4;
            r5 = r4;
          case 87:
            r4 = r6[2];
            if (!(r4 === r8)) { block = 109; continue; }
            r4 = r6[3];
            if (!(r4 === r7)) { block = 109; continue; }
            r4 = r6[4];
            block = 138; continue;
          case 109:
            r3 = make28083(r3);
            r0 = 2;
            r6[r0] = r8;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r3;
            r4 = r3;
          case 138:
            r3 = r2[2];
            r3 = r3.useSyncExternalStore;
            r2 = r2[3];
            r2 = Reflect.apply(r3, r1, [r5, r4, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F17626 · _temp2
  function make17626(env) {
    return H.capture(function _temp2() {
      return null;
    }, env);
  }

  // F17627 · _temp
  function make17627(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F17628 · useStreamRevealGate
  function make17628(env) {
    return H.capture(function useStreamRevealGate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(env);
            r8 = arg1;
            r5[0] = r8;
            r11 = arg2;
            r5[1] = r11;
            r4 = r2[0];
            r3 = r2[1];
            r6 = r3[1];
            r1 = void 0;
            r6 = Reflect.apply(r4, r1, [r6]);
            r6 = r6.c;
            r0 = 7;
            r7 = Reflect.apply(r6, r1, [r0]);
            r6 = r3[3];
            r6 = Reflect.apply(r4, r1, [r6]);
            r6 = r6.useReduceMotionPreference;
            r9 = Reflect.apply(r6, r1, []);
            r5[2] = r9;
            r6 = r3[4];
            r6 = Reflect.apply(r4, r1, [r6]);
            r6 = r6.useStreamFrozen;
            r12 = Reflect.apply(r6, r1, []);
            r5[3] = r12;
            r3 = r3[5];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.useChatPageLive;
            r10 = Reflect.apply(r3, r1, []);
            r5[4] = r10;
            r3 = r7[0];
            if (!(r3 === r12)) { block = 171; continue; }
            r3 = r7[1];
            if (!(r3 === r11)) { block = 171; continue; }
            r3 = r7[2];
            if (!(r3 === r10)) { block = 171; continue; }
            r3 = r7[3];
            if (!(r3 === r9)) { block = 171; continue; }
            r3 = r7[4];
            if (!(r3 === r8)) { block = 171; continue; }
            r4 = r7[5];
            r3 = r7[6];
            block = 254; continue;
          case 171:
            r5 = make28084(r5);
            r6 = [];
            r6[0] = r8;
            r6[1] = r9;
            r6[2] = r12;
            r6[3] = r10;
            r6[4] = r11;
            r0 = 0;
            r7[r0] = r12;
            r0 = 1;
            r7[r0] = r11;
            r0 = 2;
            r7[r0] = r10;
            r0 = 3;
            r7[r0] = r9;
            r0 = 4;
            r7[r0] = r8;
            r0 = 5;
            r7[r0] = r5;
            r0 = 6;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 254:
            r2 = r2[2];
            r2 = r2.useEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F28082 · t0
  function make28082(env) {
    return H.capture(function t0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = r1[0];
      r2 = env.p;
      if (!(r5)) {
        r1 = r2[4];
      } else {
        r4 = arg1;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.streamReveal;
        r2 = r3.subscribe;
        r1 = Reflect.apply(r2, r3, [r5, r4]);
      }
      return r1;
    }, env);
  }

  // F28083 · t1
  function make28083(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_streamReveal = value4.streamReveal;
      const get_snapshot = get_streamReveal.snapshot;
      const value5 = env[0];
      const value6 = env[1];
      return Reflect.apply(get_snapshot, get_streamReveal, [value5, value6]);
    }, env);
  }

  // F28084 · t0
  function make28084(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r5 = r2.streamReveal;
      r4 = r5.motion;
      r3 = r6[0];
      r2 = r6[2];
      r0 = false;
      r2 = r2 === r0;
      if (r2) {
        r7 = r6[3];
        r2 = !r7;
      }
      if (r2) {
        r2 = r6[4];
      }
      if (r2) {
        r6 = r6[1];
        r2 = !r6;
      }
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      return r1;
    }, env);
  }

  return make2613(void 0);
};
