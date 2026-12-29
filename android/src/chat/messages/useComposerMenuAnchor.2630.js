// Metro 2630 · useComposerMenuAnchor
module.exports = function(H) {
  // F2631
  function make2631(env) {
    return H.capture(function module2630(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerMenuAnchor = make17724(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17724 · useComposerMenuAnchor
  function make17724(env) {
    return H.capture(function useComposerMenuAnchor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r3 = H.scope(null);
            r4 = arg1;
            r3[0] = r4;
            r7 = r8[0];
            r6 = r8[1];
            r5 = r6[1];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.c;
            r0 = 8;
            r5 = Reflect.apply(r5, r1, [r0]);
            r9 = r8[2];
            r8 = r9.useRef;
            r2 = null;
            r8 = Reflect.apply(r8, r1, [r2]);
            r3[1] = r8;
            r9 = r9.useRef;
            r0 = 28;
            r9 = Reflect.apply(r9, r1, [r0]);
            r3[2] = r9;
            r6 = r6[2];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.useKeyboardDockMeasureOffset;
            r7 = Reflect.apply(r6, r1, []);
            r3[3] = r7;
            r6 = r5[0];
            if (!(r6 === r7)) { block = 122; continue; }
            r9 = r5[1];
            block = 143; continue;
          case 122:
            r6 = make28169(r3);
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r9 = r6;
          case 143:
            r3[4] = r9;
            r7 = r5[2];
            r6 = globalThis;
            r11 = H.globalValue("Symbol");
            r10 = r11.for;
            r6 = "react.memo_cache_sentinel";
            r6 = Reflect.apply(r10, r11, [r6]);
            if (r7 === r6) { block = 183; continue; }
            r7 = r5[2];
            block = 198; continue;
          case 183:
            r6 = make28170(r3);
            r0 = 2;
            r5[r0] = r6;
            r7 = r6;
          case 198:
            r6 = r5[3];
            if (!(r6 === r9)) { block = 220; continue; }
            r6 = r5[4];
            if (!(r6 === r4)) { block = 220; continue; }
            r6 = r5[5];
            block = 249; continue;
          case 220:
            r3 = make28171(r3);
            r0 = 3;
            r5[r0] = r9;
            r0 = 4;
            r5[r0] = r4;
            r0 = 5;
            r5[r0] = r3;
            r6 = r3;
          case 249:
            r3 = r5[6];
            if (!(r3 === r6)) { block = 263; continue; }
            r3 = r5[7];
            block = 302; continue;
          case 263:
            r4 = {ref: null, onLayout: null, onPress: null};
            r4.ref = r8;
            r4.onLayout = r7;
            r4.onPress = r6;
            r0 = 6;
            r5[r0] = r6;
            r0 = 7;
            r5[r0] = r4;
            r3 = r4;
          case 302:
            return r3;
        }
      }
    }, env);
  }

  // F28169 · t0
  function make28169(env) {
    return H.capture(function t0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r2 = r2[1];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make34666(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28170 · t1
  function make28170(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.nativeEvent;
      r3 = r3.layout;
      r3 = r3.height;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r3 = env;
        r3 = r3[2];
        r2 = r2.nativeEvent;
        r2 = r2.layout;
        r2 = r2.height;
        r3.current = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28171 · t2
  function make28171(env) {
    return H.capture(function t2() {
      const value = env[4];
      const value2 = make34667(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F34666
  function make34666(env) {
    return H.capture(function fn34666(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg3;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r4 = arg4;
        if (!(!(r4 > r0))) {
          r2 = env;
          r9 = arg1;
          r7 = arg2;
          r6 = env.p;
          r3 = r6[2];
          r3 = r3.current;
          r8 = r4 / r3;
          r3 = r2[0];
          r2 = {x: null, y: null, width: null, height: null};
          r2.x = r9;
          r6 = r6[3];
          r1 = void 0;
          r6 = Reflect.apply(r6, r1, []);
          r6 = r6 * r8;
          r6 = r7 + r6;
          r2.y = r6;
          r2.width = r5;
          r2.height = r4;
          r2 = Reflect.apply(r3, r1, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34667
  function make34667(env) {
    return H.capture(function fn34667(arg1) {
      const value = env[0];
      const value2 = {};
      H.spread(value2, arg1);
      const value3 = env[4];
      H.own(value2, "measure", value3);
      return value(value2);
    }, env);
  }

  return make2631(void 0);
};
