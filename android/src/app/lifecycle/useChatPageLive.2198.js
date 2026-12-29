// Metro 2198 · useChatPageLive
module.exports = function(H) {
  // F2199
  function make2199(env) {
    return H.capture(function module2198(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make15534(scope);
      scope[7] = make15535(scope);
      const fn_useChatPageLive = make15537(scope);
      scope[8] = fn_useChatPageLive;
      scope[9] = make15540(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAppActive = make15536(scope);
      exports.useAppInterval = make15539(scope);
      exports.useChatPageLive = fn_useChatPageLive;
      exports.useLiveInterval = make15538(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 0;
      scope[4] = null;
      scope[5] = null;
      return void 0;
    }, env);
  }

  // F15534 · unwireGate
  function make15534(env) {
    return H.capture(function unwireGate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r5 = r4[3];
      r0 = 1;
      r1 = r5 - r0;
      r4[3] = r1;
      r0 = 0;
      if (!(r0 < r1)) {
        r5 = r4[4];
        r3 = null;
        if (!(r5 == r3)) {
          r2 = void 0;
          r5 = Reflect.apply(r5, r2, []);
        }
        r5 = r4[5];
        if (!(r5 == r3)) {
          r2 = void 0;
          r5 = Reflect.apply(r5, r2, []);
        }
        r4[4] = r3;
        r4[5] = r3;
        r3 = void 0;
        return r3;
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F15535 · _temp
  function make15535(env) {
    return H.capture(function _temp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[3];
      r3 = H.numeric(r3);
      r4 = H.inc(r3);
      r2[3] = r4;
      r0 = 0;
      if (!(r3 > r0)) {
        r4 = r2[0];
        r3 = r2[1];
        r5 = r3[1];
        r1 = void 0;
        r5 = Reflect.apply(r4, r1, [r5]);
        r6 = r5.noteChatPageGate;
        r5 = {appActive: null};
        r7 = r3[2];
        r7 = Reflect.apply(r4, r1, [r7]);
        r7 = r7.isAppActive;
        r7 = Reflect.apply(r7, r1, []);
        r5.appActive = r7;
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r3[2];
        r5 = Reflect.apply(r4, r1, [r5]);
        r6 = r5.onAppLeave;
        r5 = make26058(r2);
        r5 = Reflect.apply(r6, r1, [r5]);
        r2[4] = r5;
        r3 = r3[2];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.onAppResume;
        r3 = make26059(r2);
        r3 = Reflect.apply(r4, r1, [r3]);
        r2[5] = r3;
      }
      r2 = r2[6];
      return r2;
    }, env);
  }

  // F15536 · useAppActive
  function make15536(env) {
    return H.capture(function useAppActive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r6 = r4[0];
      r2 = r4[1];
      r3 = r2[3];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.c;
      r0 = 1;
      r5 = Reflect.apply(r3, r1, [r0]);
      r7 = r5[0];
      r3 = globalThis;
      r9 = H.globalValue("Symbol");
      r8 = r9.for;
      r3 = "react.memo_cache_sentinel";
      r3 = Reflect.apply(r8, r9, [r3]);
      if (!(r7 === r3)) {
        r7 = r5[0];
      } else {
        r3 = [];
        r0 = 0;
        r5[r0] = r3;
        r7 = r3;
      }
      r3 = r4[2];
      r5 = r3.useEffect;
      r4 = r4[7];
      r4 = Reflect.apply(r5, r1, [r4, r7]);
      r5 = r3.useSyncExternalStore;
      r3 = r2[1];
      r3 = Reflect.apply(r6, r1, [r3]);
      r4 = r3.subscribeChatPageGate;
      r3 = r2[1];
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.currentAppActive;
      r2 = r2[1];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r2.currentAppActive;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F15537 · useChatPageLive
  function make15537(env) {
    return H.capture(function useChatPageLive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r4 = r5[0];
      r3 = r5[1];
      r2 = r3[3];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 1;
      r6 = Reflect.apply(r2, r1, [r0]);
      r7 = r6[0];
      r2 = globalThis;
      r9 = H.globalValue("Symbol");
      r8 = r9.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r8, r9, [r2]);
      if (!(r7 === r2)) {
        r7 = r6[0];
      } else {
        r2 = [];
        r0 = 0;
        r6[r0] = r2;
        r7 = r2;
      }
      r2 = r5[2];
      r6 = r2.useEffect;
      r5 = r5[7];
      r5 = Reflect.apply(r6, r1, [r5, r7]);
      r7 = r2.useSyncExternalStore;
      r2 = r3[1];
      r2 = Reflect.apply(r4, r1, [r2]);
      r6 = r2.subscribeChatPageGate;
      r2 = r3[1];
      r2 = Reflect.apply(r4, r1, [r2]);
      r5 = r2.currentAppActive;
      r2 = r3[1];
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.currentAppActive;
      r2 = Reflect.apply(r7, r1, [r6, r5, r2]);
      r3 = r3[4];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.usePageVisible;
      r3 = Reflect.apply(r3, r1, []);
      if (r2) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15538 · useLiveInterval
  function make15538(env) {
    return H.capture(function useLiveInterval(arg1, arg2, arg3) {
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg2);
      value2.current = arg2;
      const value3 = env[8];
      const value4 = value3();
      const value5 = env[9];
      value5(value4, arg1, value2, arg3);
      return void 0;
    }, env);
  }

  // F15539 · useAppInterval
  function make15539(env) {
    return H.capture(function useAppInterval(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = env;
      r4 = arg2;
      r8 = r3[2];
      r5 = r8.useRef;
      r1 = void 0;
      r7 = Reflect.apply(r5, r1, [r4]);
      r7.current = r4;
      r11 = r3[0];
      r4 = r3[1];
      r5 = r4[3];
      r5 = Reflect.apply(r11, r1, [r5]);
      r5 = r5.c;
      r0 = 1;
      r6 = Reflect.apply(r5, r1, [r0]);
      r9 = r6[0];
      r5 = globalThis;
      r12 = H.globalValue("Symbol");
      r10 = r12.for;
      r5 = "react.memo_cache_sentinel";
      r5 = Reflect.apply(r10, r12, [r5]);
      if (!(r9 === r5)) {
        r12 = r6[0];
      } else {
        r5 = [];
        r0 = 0;
        r6[r0] = r5;
        r12 = r5;
      }
      r6 = arg1;
      r13 = arg3;
      r10 = r8.useEffect;
      r9 = r3[7];
      r9 = Reflect.apply(r10, r1, [r9, r12]);
      r10 = r8.useSyncExternalStore;
      r8 = r4[1];
      r8 = Reflect.apply(r11, r1, [r8]);
      r9 = r8.subscribeChatPageGate;
      r8 = r4[1];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = r8.currentAppActive;
      r4 = r4[1];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = r4.currentAppActive;
      r16 = Reflect.apply(r10, r1, [r9, r8, r4]);
      r3 = r3[9];
      r17 = void 0;
      r15 = r6;
      r14 = r7;
      r2 = Reflect.apply(r3, r17, [r16, r15, r14, r13]);
      return r1;
    }, env);
  }

  // F15540 · useGatedInterval
  function make15540(env) {
    return H.capture(function useGatedInterval(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = H.scope(env);
            r10 = arg1;
            r6[0] = r10;
            r12 = arg2;
            r6[1] = r12;
            r9 = arg3;
            r6[2] = r9;
            r11 = arg4;
            r6[3] = r11;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 11;
            r8 = Reflect.apply(r4, r1, [r0]);
            r3 = r3[2];
            r4 = r3.useRef;
            r2 = false;
            r4 = Reflect.apply(r4, r1, [r2]);
            r6[4] = r4;
            r4 = r3.useRef;
            r2 = true;
            r4 = Reflect.apply(r4, r1, [r2]);
            r6[5] = r4;
            r4 = r8[0];
            if (!(r4 === r12)) { block = 136; continue; }
            r4 = r8[1];
            if (!(r4 === r10)) { block = 136; continue; }
            r4 = r8[2];
            if (!(r4 === r9)) { block = 136; continue; }
            r7 = r8[3];
            r5 = r8[4];
            block = 197; continue;
          case 136:
            r4 = make26060(r6);
            r13 = [];
            r13[0] = r10;
            r13[1] = r12;
            r13[2] = r9;
            r0 = 0;
            r8[r0] = r12;
            r0 = 1;
            r8[r0] = r10;
            r0 = 2;
            r8[r0] = r9;
            r0 = 3;
            r8[r0] = r4;
            r0 = 4;
            r8[r0] = r13;
            r5 = r13;
            r7 = r4;
          case 197:
            r4 = r3.useEffect;
            r4 = Reflect.apply(r4, r1, [r7, r5]);
            r4 = r8[5];
            if (!(r4 === r12)) { block = 250; continue; }
            r4 = r8[6];
            if (!(r4 === r11)) { block = 250; continue; }
            r4 = r8[7];
            if (!(r4 === r10)) { block = 250; continue; }
            r4 = r8[8];
            if (!(r4 === r9)) { block = 250; continue; }
            r5 = r8[9];
            r4 = r8[10];
            block = 323; continue;
          case 250:
            r6 = make26061(r6);
            r7 = [];
            r7[0] = r10;
            r7[1] = r12;
            r7[2] = r11;
            r7[3] = r9;
            r0 = 5;
            r8[r0] = r12;
            r0 = 6;
            r8[r0] = r11;
            r0 = 7;
            r8[r0] = r10;
            r0 = 8;
            r8[r0] = r9;
            r0 = 9;
            r8[r0] = r6;
            r0 = 10;
            r8[r0] = r7;
            r4 = r7;
            r5 = r6;
          case 323:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F26058
  function make26058(env) {
    return H.capture(function fn26058() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_noteChatPageGate = value4.noteChatPageGate;
      const value5 = {appActive: false};
      return get_noteChatPageGate(value5);
    }, env);
  }

  // F26059
  function make26059(env) {
    return H.capture(function fn26059() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_noteChatPageGate = value4.noteChatPageGate;
      const value5 = {appActive: true};
      return get_noteChatPageGate(value5);
    }, env);
  }

  // F26060 · t0
  function make26060(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[0];
      if (r5) {
        r3 = r2[1];
        r0 = 0;
        r5 = r3 > r0;
      }
      r4 = r2[5];
      r6 = r4.current;
      r3 = !r6;
      if (!(r6)) {
        r3 = r5;
      }
      if (r3) {
        r6 = r2[4];
        r6 = r6.current;
        r3 = !r6;
      }
      r1 = false;
      r4.current = r1;
      r4 = r2[4];
      r4.current = r5;
      if (r3) {
        r3 = r2[2];
        r2 = r3.current;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26061 · t2
  function make26061(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[0];
      if (r2) {
        r6 = r3[1];
        r0 = 0;
        if (!(r6 <= r0)) {
          r2 = H.scope(env);
          r4 = globalThis;
          r5 = H.globalValue("setInterval");
          r1 = void 0;
          r4 = make33543(r3);
          r4 = Reflect.apply(r5, r1, [r4, r6]);
          r2[0] = r4;
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[1];
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = r4.trackChatPageTimer;
          r3 = r3[3];
          r3 = Reflect.apply(r4, r1, [r3]);
          r2[1] = r3;
          r2 = make33544(r2);
          return r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33543
  function make33543(env) {
    return H.capture(function fn33543() {
      const value = env[2];
      const get_current = value.current;
      return Reflect.apply(get_current, value, []);
    }, env);
  }

  // F33544
  function make33544(env) {
    return H.capture(function fn33544() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      global_clearInterval(value);
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  return make2199(void 0);
};
