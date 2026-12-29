// Metro 2357 · useDrawerDragAutoScroll
module.exports = function(H) {
  // F2358
  function make2358(env) {
    return H.capture(function module2357(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make16384(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerDragAutoScroll = make16383(scope);
      exports.useDrawerEdgeAutoScroll = make16385(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 72;
      scope[4] = 900;
      return void 0;
    }, env);
  }

  // F16383 · useDrawerDragAutoScroll
  function make16383(env) {
    return H.capture(function useDrawerDragAutoScroll(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(env);
            r8 = arg1;
            r5[0] = r8;
            r9 = arg2;
            r5[1] = r9;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[1];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 4;
            r7 = Reflect.apply(r3, r1, [r0]);
            r3 = r7[0];
            if (!(r3 === r9)) { block = 78; continue; }
            r3 = r7[1];
            if (!(r3 === r8)) { block = 78; continue; }
            r4 = r7[2];
            r3 = r7[3];
            block = 128; continue;
          case 78:
            r5 = make26907(r5);
            r6 = [];
            r6[0] = r8;
            r6[1] = r9;
            r0 = 0;
            r7[r0] = r9;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r5;
            r0 = 3;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 128:
            r2 = r2[2];
            r2 = r2.useEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F16384 · _temp
  function make16384(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_registerDrawerAutoScroll = value4.registerDrawerAutoScroll;
      return get_registerDrawerAutoScroll(null);
    }, env);
  }

  // F16385 · useDrawerEdgeAutoScroll
  function make16385(env) {
    return H.capture(function useDrawerEdgeAutoScroll(arg1) {
      const scope = H.scope(env);
      const get_rowHeight = arg1.rowHeight;
      const get_windowTopOffset = arg1.windowTopOffset;
      const get_groupRowHeight = arg1.groupRowHeight;
      const get_recompute = arg1.recompute;
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(0);
      scope[0] = value2;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(0);
      scope[1] = value3;
      const get_useRef3 = value.useRef;
      const value4 = -1;
      const value5 = get_useRef3(value4);
      scope[2] = value5;
      const get_useRef4 = value.useRef;
      const value6 = get_useRef4(null);
      scope[3] = value6;
      const get_useRef5 = value.useRef;
      const value7 = get_useRef5(0);
      scope[4] = value7;
      const get_useRef6 = value.useRef;
      const value8 = get_useRef6(false);
      scope[5] = value8;
      const get_useRef7 = value.useRef;
      const value9 = get_useRef7(get_rowHeight);
      scope[6] = value9;
      const get_useRef8 = value.useRef;
      const value10 = get_useRef8(get_windowTopOffset);
      scope[7] = value10;
      const get_useRef9 = value.useRef;
      const value11 = get_useRef9(get_groupRowHeight);
      scope[8] = value11;
      const get_useRef10 = value.useRef;
      const value12 = get_useRef10(get_recompute);
      scope[9] = value12;
      value9.current = get_rowHeight;
      value10.current = get_windowTopOffset;
      value11.current = get_groupRowHeight;
      value12.current = get_recompute;
      const get_useCallback = value.useCallback;
      const value13 = [];
      const value14 = make26908(scope);
      const value15 = get_useCallback(value14, value13);
      scope[10] = value15;
      const get_useCallback2 = value.useCallback;
      const value16 = [];
      const value17 = make26909(scope);
      const value18 = get_useCallback2(value17, value16);
      scope[11] = value18;
      const get_useCallback3 = value.useCallback;
      const value19 = [];
      const value20 = make26910(scope);
      const value21 = get_useCallback3(value20, value19);
      const get_useCallback4 = value.useCallback;
      const value22 = [];
      value22[0] = value15;
      value22[1] = value18;
      const value23 = make26911(scope);
      const value24 = get_useCallback4(value23, value22);
      const get_useCallback5 = value.useCallback;
      const value25 = [];
      value25[0] = value15;
      const value26 = make26912(scope);
      const value27 = get_useCallback5(value26, value25);
      const get_useEffect = value.useEffect;
      const value28 = [];
      value28[0] = value15;
      const value29 = make26913(scope);
      get_useEffect(value29, value28);
      const value30 = {recordPosition: null, begin: null, end: null};
      value30.recordPosition = value21;
      value30.begin = value24;
      value30.end = value27;
      return value30;
    }, env);
  }

  // F26907 · t0
  function make26907(env) {
    return H.capture(function t0() {
      const scope = H.scope(env);
      scope[0] = null;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_registerDrawerAutoScroll = value4.registerDrawerAutoScroll;
      const value5 = {by: null, reset: null};
      value5.by = make33953(scope);
      value5.reset = make33954(scope);
      get_registerDrawerAutoScroll(value5);
      return get_p[5];
    }, env);
  }

  // F26908
  function make26908(env) {
    return H.capture(function fn26908() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[3];
      r5 = r4.current;
      r2 = null;
      if (!(r5 === r2)) {
        r5 = globalThis;
        r6 = H.globalValue("cancelAnimationFrame");
        r5 = r4.current;
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r4.current = r2;
      r3 = r3[4];
      r0 = 0;
      r3.current = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F26909
  function make26909(env) {
    return H.capture(function fn26909(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = r6[3];
            r4 = null;
            r7.current = r4;
            r8 = r6[5];
            r8 = r8.current;
            if (r8) { block = 31; continue; }
            r4 = void 0;
            return r4;
          case 31:
            r12 = arg1;
            r8 = r6[4];
            r9 = r8.current;
            if (r9) { block = 49; continue; }
            r9 = r12;
          case 49:
            r8.current = r12;
            r8 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r9 = r12 - r9;
            r3 = 64;
            r13 = Reflect.apply(r10, r11, [r3, r9]);
            r15 = env.p;
            r16 = r15[0];
            r10 = r15[1];
            r9 = r10[3];
            r4 = void 0;
            r9 = Reflect.apply(r16, r4, [r9]);
            r9 = r9.drawerViewportHeight;
            r14 = Reflect.apply(r9, r4, []);
            r9 = r6[2];
            r12 = r9.current;
            r3 = 0;
            if (!(r14 > r3)) { block = 410; continue; }
            if (!(r12 >= r3)) { block = 410; continue; }
            r9 = r6[1];
            r18 = r9.current;
            r11 = r6[0];
            r17 = r11.current;
            r19 = r18 + r17;
            r17 = r6[7];
            r18 = r17.current;
            r17 = r6[8];
            r17 = r17.current;
            r20 = r18 + r17;
            r18 = r6[6];
            r17 = r18.current;
            r17 = r12 * r17;
            r17 = r20 + r17;
            r17 = r17 + r19;
            r18 = r18.current;
            r0 = 2;
            r0 = r18 / r0;
            r18 = r17 + r0;
            r17 = r10[3];
            r17 = Reflect.apply(r16, r4, [r17]);
            r17 = r17.drawerScrollY;
            r17 = Reflect.apply(r17, r4, []);
            r0 = r18 - r17;
            r5 = r15[3];
            if (r0 < r5) { block = 274; continue; }
            r2 = r14 - r5;
            r1 = 0;
            if (!(r2 < r0)) { block = 282; continue; }
            r2 = r14 - r5;
            r2 = r0 - r2;
            r1 = r2 / r5;
            block = 282; continue;
          case 274:
            r0 = r0 - r5;
            r1 = r0 / r5;
          case 282:
            r18 = H.globalValue("Math");
            r17 = r18.max;
            r19 = H.globalValue("Math");
            r14 = r19.min;
            r0 = 1;
            r14 = Reflect.apply(r14, r19, [r0, r1]);
            r0 = -1;
            r14 = Reflect.apply(r17, r18, [r0, r14]);
            if (r14 === r3) { block = 410; continue; }
            r10 = r10[2];
            r10 = Reflect.apply(r16, r4, [r10]);
            r10 = r10.autoScrollDrawerBy;
            r5 = r15[4];
            r1 = r14 * r5;
            r0 = 1000;
            r0 = r13 / r0;
            r0 = r1 * r0;
            r13 = Reflect.apply(r10, r4, [r0]);
            if (r13 === r3) { block = 410; continue; }
            r10 = r11.current;
            r10 = r10 + r13;
            r11.current = r10;
            r11 = r6[9];
            r10 = r11.current;
            r9 = r9.current;
            r9 = Reflect.apply(r10, r11, [r12, r9]);
          case 410:
            r8 = H.globalValue("requestAnimationFrame");
            r6 = r6[11];
            r6 = Reflect.apply(r8, r4, [r6]);
            r7.current = r6;
            return r4;
        }
      }
    }, env);
  }

  // F26910
  function make26910(env) {
    return H.capture(function fn26910(arg1, arg2) {
      const value = env[2];
      value.current = arg1;
      const value2 = env[1];
      value2.current = arg2;
      const value3 = env[0];
      const get_current = value3.current;
      return arg2 + get_current;
    }, env);
  }

  // F26911
  function make26911(env) {
    return H.capture(function fn26911() {
      const value = env[5];
      value.current = true;
      const value2 = env[0];
      value2.current = 0;
      const value3 = env[1];
      value3.current = 0;
      const value4 = env[2];
      const value5 = -1;
      value4.current = value5;
      const get_p = env.p;
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = value7[2];
      const value9 = value6(value8);
      const get_resetDrawerAutoScroll = value9.resetDrawerAutoScroll;
      get_resetDrawerAutoScroll();
      const value10 = env[10];
      value10();
      const value11 = env[3];
      const global_requestAnimationFrame = H.globalValue("requestAnimationFrame");
      const value12 = env[11];
      const value13 = global_requestAnimationFrame(value12);
      value11.current = value13;
      return void 0;
    }, env);
  }

  // F26912
  function make26912(env) {
    return H.capture(function fn26912() {
      const value = env[5];
      value.current = false;
      const value2 = env[10];
      value2();
      const value3 = env[0];
      value3.current = 0;
      return void 0;
    }, env);
  }

  // F26913
  function make26913(env) {
    return H.capture(function fn26913() {
      return env[10];
    }, env);
  }

  // F33953 · by
  function make33953(env) {
    return H.capture(function by(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env.p;
      r3 = r5[0];
      r6 = r3.current;
      if (!(r6)) {
        r0 = 0;
        return r0;
      }
      r4 = env;
      r3 = r4[0];
      r1 = null;
      if (!(!(r3 === r1))) {
        r3 = env.p.p;
        r7 = r3[0];
        r3 = r3[1];
        r3 = r3[3];
        r2 = void 0;
        r3 = Reflect.apply(r7, r2, [r3]);
        r3 = r3.drawerScrollY;
        r3 = Reflect.apply(r3, r2, []);
        r4[0] = r3;
      }
      r3 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r5 = r5[1];
      r9 = r5.current;
      if (!(!(r9 == r1))) {
        r9 = 0;
      }
      r11 = arg1;
      r5 = env.p.p;
      r10 = r5[0];
      r5 = r5[1];
      r5 = r5[3];
      r1 = void 0;
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.drawerViewportHeight;
      r5 = Reflect.apply(r5, r1, []);
      r5 = r9 - r5;
      r0 = 0;
      r10 = Reflect.apply(r7, r8, [r0, r5]);
      r7 = H.globalValue("Math");
      r5 = r7.max;
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r3 = r4[0];
      r3 = r3 + r11;
      r3 = Reflect.apply(r8, r9, [r3, r10]);
      r7 = Reflect.apply(r5, r7, [r0, r3]);
      r3 = r4[0];
      r3 = r7 - r3;
      if (!(r3 === r0)) {
        r4[0] = r7;
        r5 = r6.scrollTo;
        r4 = {y: null, animated: false};
        r4.y = r7;
        r4 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F33954 · reset
  function make33954(env) {
    return H.capture(function reset() {
      env[0] = null;
      return void 0;
    }, env);
  }

  return make2358(void 0);
};
