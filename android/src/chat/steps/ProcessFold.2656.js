// Metro 2656 · ProcessFold
module.exports = function(H) {
  // F2657
  function make2657(env) {
    return H.capture(function module2656(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17817(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F17817 · ProcessFold
  function make17817(env) {
    return H.capture(function ProcessFold(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r11 = H.scope(env);
            r3 = arg1;
            r8 = r9[0];
            r4 = r9[1];
            r5 = r4[3];
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.c;
            r0 = 15;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = r3.open;
            r11[0] = r6;
            r13 = r3.sessionId;
            r11[1] = r13;
            r7 = r3.children;
            r3 = r4[4];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useReduceMotionPreference;
            r15 = Reflect.apply(r3, r1, []);
            r11[2] = r15;
            r3 = r9[2];
            r12 = r3.default;
            r10 = r12.useRef;
            r10 = Reflect.apply(r10, r12, [r6]);
            r11[3] = r10;
            r12 = r3.default;
            r10 = r12.useRef;
            r2 = null;
            r10 = Reflect.apply(r10, r12, [r2]);
            r11[4] = r10;
            r14 = r5[0];
            r12 = globalThis;
            r16 = H.globalValue("Symbol");
            r10 = r16.for;
            r17 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r16, [r17]);
            if (r14 === r10) { block = 168; continue; }
            r10 = r5[0];
            block = 182; continue;
          case 168:
            r14 = make28249(r11);
            r0 = 0;
            r5[r0] = r14;
            r10 = r14;
          case 182:
            r11[5] = r10;
            r14 = r5[1];
            if (!(r14 === r6)) { block = 220; continue; }
            r14 = r5[2];
            if (!(r14 === r15)) { block = 220; continue; }
            r14 = r5[3];
            if (!(r14 === r13)) { block = 220; continue; }
            r19 = r5[4];
            r18 = r5[5];
            block = 286; continue;
          case 220:
            r14 = make28250(r11);
            r16 = [];
            r16[0] = r6;
            r16[1] = r15;
            r16[2] = r13;
            r16[3] = r10;
            r0 = 1;
            r5[r0] = r6;
            r0 = 2;
            r5[r0] = r15;
            r0 = 3;
            r5[r0] = r13;
            r0 = 4;
            r5[r0] = r14;
            r0 = 5;
            r5[r0] = r16;
            r18 = r16;
            r19 = r14;
          case 286:
            r16 = r3.default;
            r14 = r16.useLayoutEffect;
            r14 = Reflect.apply(r14, r16, [r19, r18]);
            r14 = r5[6];
            r16 = H.globalValue("Symbol");
            r12 = r16.for;
            r12 = Reflect.apply(r12, r16, [r17]);
            if (r14 === r12) { block = 333; continue; }
            r16 = r5[6];
            block = 348; continue;
          case 333:
            r12 = make28251(r11);
            r0 = 6;
            r5[r0] = r12;
            r16 = r12;
          case 348:
            r12 = r5[7];
            if (!(r12 === r13)) { block = 362; continue; }
            r14 = r5[8];
            block = 391; continue;
          case 362:
            r12 = [];
            r12[0] = r13;
            r12[1] = r10;
            r0 = 7;
            r5[r0] = r13;
            r0 = 8;
            r5[r0] = r12;
            r14 = r12;
          case 391:
            r13 = r3.default;
            r12 = r13.useEffect;
            r12 = Reflect.apply(r12, r13, [r16, r14]);
            r12 = r5[9];
            if (!(r12 === r15)) { block = 425; continue; }
            r13 = r5[10];
            r12 = r5[11];
            block = 469; continue;
          case 425:
            r11 = make28252(r11);
            r14 = [];
            r14[0] = r15;
            r14[1] = r10;
            r0 = 9;
            r5[r0] = r15;
            r0 = 10;
            r5[r0] = r11;
            r0 = 11;
            r5[r0] = r14;
            r12 = r14;
            r13 = r11;
          case 469:
            r11 = r3.default;
            r3 = r11.useLayoutEffect;
            r3 = Reflect.apply(r3, r11, [r13, r12]);
            r3 = r5[12];
            if (!(r3 === r7)) { block = 508; continue; }
            r3 = r5[13];
            if (!(r3 === r6)) { block = 508; continue; }
            r3 = r5[14];
            block = 584; continue;
          case 508:
            r9 = r9[3];
            r9 = r9.jsx;
            r4 = r4[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r8 = r4.SpringFold;
            r4 = {open: null, anchor: "bottom", openPreset: "foldOpen", closePreset: "foldClose", onSettled: null, children: null};
            r4.open = r6;
            r4.onSettled = r10;
            r4.children = r7;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 12;
            r5[r0] = r7;
            r0 = 13;
            r5[r0] = r6;
            r0 = 14;
            r5[r0] = r4;
            r3 = r4;
          case 584:
            return r3;
        }
      }
    }, env);
  }

  // F28249 · t1
  function make28249(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = void 0;
      r4 = false;
      if (!(r2 === r1)) {
        r4 = r2;
      }
      r2 = env;
      r2 = r2[4];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r3 = Reflect.apply(r3, r2, [r4]);
      }
      r2.current = r0;
      return r1;
    }, env);
  }

  // F28250 · t2
  function make28250(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[3];
      r5 = r4.current;
      r3 = r2[0];
      if (!(r5 === r3)) {
        r4.current = r3;
        r3 = r2[5];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        r3 = r2[2];
        r1 = false;
        if (!(!(r3 === r1))) {
          r3 = r2[4];
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[5];
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.beginProcessFold;
          r2 = r2[1];
          r2 = Reflect.apply(r4, r0, [r2]);
          r3.current = r2;
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28251 · t4
  function make28251(env) {
    return H.capture(function t4() {
      return make34728(env);
    }, env);
  }

  // F28252 · t6
  function make28252(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[2];
      r0 = false;
      if (!(r2 === r0)) {
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34728
  function make34728(env) {
    return H.capture(function fn34728() {
      const value = env[5];
      return value(true);
    }, env);
  }

  return make2657(void 0);
};
