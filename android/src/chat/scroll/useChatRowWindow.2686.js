// Metro 2686 · useChatRowWindow
module.exports = function(H) {
  // F2687
  function make2687(env) {
    return H.capture(function module2686(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatRowWindow = make17948(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 1;
      scope[4] = 1200;
      scope[5] = 8;
      scope[6] = 6;
      return void 0;
    }, env);
  }

  // F17948 · useChatRowWindow
  function make17948(env) {
    return H.capture(function useChatRowWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r5 = H.scope(env);
      r6 = arg1;
      r15 = r6.rows;
      r5[0] = r15;
      r13 = r6.getItemLayout;
      r5[1] = r13;
      r8 = r6.resetKey;
      r16 = r6.live;
      r2 = void 0;
      if (!(!(r16 === r2))) {
        r16 = true;
      }
      r5[2] = r16;
      r14 = r6.initialViewportHeight;
      if (!(!(r14 === r2))) {
        r14 = 0;
      }
      r6 = env;
      r5[3] = r14;
      r5[4] = r2;
      r5[5] = r2;
      r5[6] = r2;
      r5[7] = r2;
      r5[8] = r2;
      r5[9] = r2;
      r5[10] = r2;
      r5[11] = r2;
      r5[12] = r2;
      r5[13] = r2;
      r5[14] = r2;
      r5[15] = r2;
      r5[16] = r2;
      r5[17] = r2;
      r5[18] = r2;
      r5[19] = r2;
      r5[20] = r2;
      r5[21] = r2;
      r5[22] = r2;
      r5[23] = r2;
      r5[24] = r2;
      r5[25] = r2;
      r6 = r6[2];
      r9 = r6.useState;
      r7 = {ready: false, start: 0, end: 0};
      r9 = Reflect.apply(r9, r2, [r7]);
      r10 = r9;
      r7 = H.begin(r10);
      r9 = r10;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r11 = r7;
      r3 = r11 === r2;
      r18 = void 0;
      if (!(r3)) {
        r18 = r9;
      }
      r5[4] = r18;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r4 = r11 === r2;
        r9 = void 0;
        r3 = r4;
        if (!(r4)) {
          r9 = r10;
          r3 = r4;
        }
      }
      r5[5] = r9;
      if (!(r3)) {
        H.close(r7, false);
      }
      r9 = r6.useRef;
      r7 = {start: 0, end: 0};
      r7 = Reflect.apply(r9, r2, [r7]);
      r5[6] = r7;
      r7 = r6.useRef;
      r17 = "";
      r7 = Reflect.apply(r7, r2, [r17]);
      r5[7] = r7;
      r9 = r6.useRef;
      r0 = 0;
      r10 = Reflect.apply(r9, r2, [r0]);
      r5[8] = r10;
      r9 = r6.useRef;
      r9 = Reflect.apply(r9, r2, [r0]);
      r5[9] = r9;
      r9 = r6.useRef;
      r3 = true;
      r9 = Reflect.apply(r9, r2, [r3]);
      r5[10] = r9;
      r11 = r6.useRef;
      r11 = Reflect.apply(r11, r2, [r8]);
      r5[11] = r11;
      r12 = r11.current;
      if (!(r12 === r8)) {
        r11.current = r8;
        r10.current = r0;
        r7.current = r17;
        r9.current = r3;
      }
      r9 = r6.useRef;
      r9 = Reflect.apply(r9, r2, [r15]);
      r5[12] = r9;
      r9.current = r15;
      r9 = r6.useRef;
      r9 = Reflect.apply(r9, r2, [r13]);
      r5[13] = r9;
      r9.current = r13;
      r9 = r6.useRef;
      r9 = Reflect.apply(r9, r2, [r16]);
      r5[14] = r9;
      r10 = r9.current;
      if (!(r10 === r16)) {
        r9.current = r16;
        r7.current = r17;
      }
      r7 = r6.useRef;
      r4 = null;
      r7 = Reflect.apply(r7, r2, [r4]);
      r5[15] = r7;
      r10 = r6.useCallback;
      r9 = [];
      r7 = make28426(r5);
      r12 = Reflect.apply(r10, r2, [r7, r9]);
      r5[16] = r12;
      r10 = r6.useCallback;
      r9 = [];
      r7 = make28427(r5);
      r7 = Reflect.apply(r10, r2, [r7, r9]);
      r5[17] = r7;
      r11 = r6.useCallback;
      r10 = [];
      r10[0] = r7;
      r10[1] = r12;
      r9 = r18.ready;
      r10[2] = r9;
      r9 = make28428(r5);
      r20 = Reflect.apply(r11, r2, [r9, r10]);
      r5[18] = r20;
      r9 = r15.length;
      r3 = r9 > r0;
      r5[19] = r3;
      r10 = r6.useEffect;
      r9 = [];
      r9[0] = r8;
      r9[1] = r3;
      r9[2] = r20;
      r8 = make28429(r5);
      r8 = Reflect.apply(r10, r2, [r8, r9]);
      r10 = r6.useCallback;
      r9 = [];
      r9[0] = r20;
      r8 = make28430(r5);
      r10 = Reflect.apply(r10, r2, [r8, r9]);
      r5[20] = r10;
      r11 = r6.useCallback;
      r9 = [];
      r9[0] = r20;
      r8 = make28431(r5);
      r9 = Reflect.apply(r11, r2, [r8, r9]);
      r5[21] = r9;
      r8 = r15.length;
      r3 = r8 > r0;
      r11 = null;
      if (r3) {
        r8 = r15.length;
        r1 = 1;
        r1 = r8 - r1;
        r11 = Reflect.apply(r13, r2, [r15, r1]);
      }
      r8 = 0;
      if (r11) {
        r19 = r11.offset;
        r11 = r11.length;
        r8 = r19 + r11;
      }
      r19 = r6.useLayoutEffect;
      r11 = [];
      r11[0] = r20;
      r11[1] = r15;
      r11[2] = r8;
      r8 = make28432(r5);
      r8 = Reflect.apply(r19, r2, [r8, r11]);
      r11 = r6.useMemo;
      r8 = [];
      r8[0] = r18;
      r8[1] = r16;
      r8[2] = r15;
      r8[3] = r14;
      r8[4] = r13;
      r8[5] = r12;
      r8[6] = r7;
      r7 = make28433(r5);
      r8 = Reflect.apply(r11, r2, [r7, r8]);
      r5[22] = r8;
      r12 = r6.useCallback;
      r7 = r8.end;
      r11 = [];
      r11[0] = r7;
      r7 = r8.ready;
      r11[1] = r7;
      r7 = r8.start;
      r11[2] = r7;
      r7 = make28434(r5);
      r12 = Reflect.apply(r12, r2, [r7, r11]);
      r5[23] = r12;
      r13 = r6.useCallback;
      r11 = [];
      r7 = make28435(r5);
      r13 = Reflect.apply(r13, r2, [r7, r11]);
      r5[24] = r13;
      r7 = r8.ready;
      r11 = r17;
      if (r7) {
        r16 = r8.start;
        r15 = r8.end;
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r14 = r7.concat;
        r7 = "-";
        r11 = Reflect.apply(r14, r17, [r16, r7, r15]);
      }
      r5[25] = r11;
      r7 = r6.useMemo;
      r6 = [];
      r6[0] = r13;
      r6[1] = r12;
      r6[2] = r11;
      r6[3] = r10;
      r6[4] = r9;
      r8 = r8.ready;
      r6[5] = r8;
      r5 = make28436(r5);
      r5 = Reflect.apply(r7, r2, [r5, r6]);
      return r5;
    }, env);
  }

  // F28426
  function make28426(env) {
    return H.capture(function fn28426() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[12];
      r5 = r4.current;
      r4 = r5.length;
      r1 = 0;
      if (!(r4 === r1)) {
        r3 = r3[13];
        r3 = r3.current;
        r4 = r5.length;
        r0 = 1;
        r0 = r4 - r0;
        r2 = void 0;
        r4 = Reflect.apply(r3, r2, [r5, r0]);
        r6 = r4.offset;
        r4 = r4.length;
        r4 = r6 + r4;
        r3 = Reflect.apply(r3, r2, [r5, r1]);
        r3 = r3.offset;
        r3 = r4 - r3;
        return r3;
      }
      return r1;
    }, env);
  }

  // F28427
  function make28427(env) {
    return H.capture(function fn28427(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r9 = arg1;
            r5 = r7[12];
            r10 = r5.current;
            r5 = r7[15];
            r5 = r5.current;
            if (!r5) { block = 46; continue; }
            r6 = r5.rows;
            if (!(r6 === r10)) { block = 46; continue; }
            r6 = r5.total;
            if (r6 === r9) { block = 164; continue; }
          case 46:
            r6 = r7[13];
            r11 = r6.current;
            r6 = globalThis;
            r12 = H.globalValue("Array");
            r14 = r10.length;
            r8 = void 0;
            r15 = r8;
            r6 = Reflect.construct(r12, [r14]);
            r6 = H.isObject(r6) ? r6 : r8;
            r8 = r10.length;
            r0 = 0;
            r4 = r0 < r8;
            r3 = void 0;
            r1 = 1;
            if (!r4) { block = 130; continue; }
          case 102:
            r8 = Reflect.apply(r11, r3, [r10, r0]);
            r8 = r8.length;
            r6[r0] = r8;
            r0 = r0 + r1;
            r8 = r10.length;
            if (r0 < r8) { block = 102; continue; }
          case 130:
            r8 = r7[15];
            r7 = {rows: null, total: null, values: null};
            r7.rows = r10;
            r7.total = r9;
            r7.values = r6;
            r8.current = r7;
            return r6;
          case 164:
            r5 = r5.values;
            return r5;
        }
      }
    }, env);
  }

  // F28428
  function make28428(env) {
    return H.capture(function fn28428() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = r5[12];
            r6 = r4.current;
            r6 = r6.length;
            r0 = 0;
            if (r6 === r0) { block = 709; continue; }
            r12 = r5[9];
            r6 = r12.current;
            if (r6 <= r0) { block = 709; continue; }
            r6 = r5[16];
            r1 = void 0;
            r10 = Reflect.apply(r6, r1, []);
            r8 = r5[13];
            r7 = r8.current;
            r6 = r4.current;
            r6 = Reflect.apply(r7, r8, [r6, r0]);
            r17 = r6.offset;
            r13 = r5[8];
            r27 = r13.current;
            r25 = r12.current;
            r4 = r4.current;
            r23 = r4.length;
            r7 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r4 = "|";
            r11 = "";
            r28 = r11;
            r26 = r4;
            r24 = r4;
            r22 = r4;
            r21 = r10;
            r20 = r4;
            r19 = r17;
            r6 = Reflect.apply(r6, r28, [r27, r26, r25, r24, r23, r22, r21, r20, r19]);
            r4 = r5[7];
            r8 = r4.current;
            if (r8 === r6) { block = 707; continue; }
            r4.current = r6;
            r16 = env.p;
            r8 = r16[0];
            r6 = r16[1];
            r4 = r6[1];
            r4 = Reflect.apply(r8, r1, [r4]);
            r9 = r4.liveRowRange;
            r4 = {offsetY: null, viewportHeight: null, heights: null, totalHeight: null, aheadScreens: null};
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r13 = r13.current;
            r13 = r13 - r17;
            r13 = Reflect.apply(r14, r15, [r0, r13]);
            r4.offsetY = r13;
            r12 = r12.current;
            r4.viewportHeight = r12;
            r12 = r5[17];
            r12 = Reflect.apply(r12, r1, [r10]);
            r4.heights = r12;
            r4.totalHeight = r10;
            r10 = r5[10];
            r10 = r10.current;
            r2 = 0;
            if (r10) { block = 281; continue; }
            r2 = r16[3];
          case 281:
            r4.aheadScreens = r2;
            r15 = Reflect.apply(r9, r1, [r4]);
            r9 = r15.end;
            r4 = r15.start;
            if (r9 <= r4) { block = 705; continue; }
            r10 = r5[6];
            r9 = r10.current;
            r4 = r5[4];
            r12 = r4.ready;
            r4 = r15;
            if (!r12) { block = 436; continue; }
            r17 = H.globalValue("Math");
            r14 = r17.min;
            r13 = r9.start;
            r12 = r15.start;
            r14 = Reflect.apply(r14, r17, [r13, r12]);
            r18 = H.globalValue("Math");
            r17 = r18.max;
            r13 = r9.end;
            r12 = r15.end;
            r13 = Reflect.apply(r17, r18, [r13, r12]);
            r17 = r13 - r14;
            r18 = r15.end;
            r12 = r15.start;
            r12 = r18 - r12;
            r12 = r17 - r12;
            r2 = r16[6];
            r4 = r15;
            if (!(r12 <= r2)) { block = 436; continue; }
            r12 = {start: null, end: null};
            r12.start = r14;
            r12.end = r13;
            r4 = r12;
          case 436:
            r13 = r9.start;
            r12 = r4.start;
            if (!(r13 <= r12)) { block = 467; continue; }
            r13 = r9.end;
            r12 = r4.end;
            if (r13 >= r12) { block = 703; continue; }
          case 467:
            r13 = r9.start;
            r12 = r4.start;
            if (!(r13 === r12)) { block = 498; continue; }
            r12 = r9.end;
            r9 = r4.end;
            if (r12 === r9) { block = 701; continue; }
          case 498:
            r9 = {start: null, end: null};
            r12 = r4.start;
            r9.start = r12;
            r12 = r4.end;
            r9.end = r12;
            r10.current = r9;
            r10 = r5[5];
            r9 = {ready: true, start: null, end: null};
            r12 = r4.start;
            r9.start = r12;
            r12 = r4.end;
            r9.end = r12;
            r9 = Reflect.apply(r10, r1, [r9]);
            r6 = r6[2];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.traceScroll;
            r9 = H.globalValue("String");
            r5 = r5[11];
            r8 = r5.current;
            r2 = null;
            if (!(r8 == r2)) { block = 600; continue; }
            r8 = r11;
          case 600:
            r5 = {s: null, k: null, a: null, b: null};
            r9 = Reflect.apply(r9, r1, [r8]);
            r8 = r9.slice;
            r0 = -6;
            r8 = Reflect.apply(r8, r9, [r0]);
            r5.s = r8;
            r10 = r4.start;
            r9 = r4.end;
            r7 = H.globalValue("HermesInternal");
            r8 = r7.concat;
            r7 = "-";
            r7 = Reflect.apply(r8, r11, [r10, r7, r9]);
            r5.k = r7;
            r7 = r4.start;
            r5.a = r7;
            r4 = r4.end;
            r5.b = r4;
            r4 = "window";
            r4 = Reflect.apply(r6, r1, [r4, r5]);
            return r1;
          case 701:
            return r1;
          case 703:
            return r1;
          case 705:
            return r1;
          case 707:
            return r1;
          case 709:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28429
  function make28429(env) {
    return H.capture(function fn28429() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[10];
            r2 = r2.current;
            if (!r2) { block = 22; continue; }
            r0 = r3[19];
            if (r0) { block = 26; continue; }
          case 22:
            r0 = void 0;
            return r0;
          case 26:
            r2 = H.scope(env);
            r4 = globalThis;
            r4 = H.globalValue("setTimeout");
            r5 = env.p;
            r1 = r5[4];
            r0 = void 0;
            r3 = make34804(r3);
            r3 = Reflect.apply(r4, r0, [r3, r1]);
            r2[0] = r3;
            r2 = make34805(r2);
            return r2;
        }
      }
    }, env);
  }

  // F28430
  function make28430(env) {
    return H.capture(function fn28430(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r5 = arg2;
      r3 = r2[8];
      r3.current = r4;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r3 = r2[9];
        r3.current = r5;
      }
      r3 = r2[10];
      r5 = r3.current;
      if (r5) {
        r5 = env.p;
        r1 = r5[5];
        if (!(!(r4 > r1))) {
          r1 = false;
          r3.current = r1;
          r4 = r2[7];
          r3 = "";
          r4.current = r3;
        }
      }
      r2 = r2[18];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F28431
  function make28431(env) {
    return H.capture(function fn28431(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = arg1;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r3 = r2[9];
        r3.current = r4;
      }
      r2 = r2[18];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F28432
  function make28432(env) {
    return H.capture(function fn28432() {
      const value = env[18];
      value();
      return void 0;
    }, env);
  }

  // F28433
  function make28433(env) {
    return H.capture(function fn28433() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r4 = r8[4];
      r5 = r4.ready;
      if (!(r5)) {
        r5 = r8[2];
        if (r5) {
          r6 = r8[0];
          r5 = r6.length;
          r0 = 0;
          if (!(r5 === r0)) {
            r5 = r8[9];
            r10 = r5.current;
            if (!(r10)) {
              r10 = r8[3];
            }
            if (!(r10 <= r0)) {
              r5 = r8[16];
              r1 = void 0;
              r9 = Reflect.apply(r5, r1, []);
              r5 = r8[1];
              r5 = Reflect.apply(r5, r1, [r6, r0]);
              r14 = r5.offset;
              r7 = env.p;
              r6 = r7[0];
              r5 = r7[1];
              r5 = r5[1];
              r5 = Reflect.apply(r6, r1, [r5]);
              r6 = r5.liveRowRange;
              r5 = {offsetY: null, viewportHeight: null, heights: null, totalHeight: null, aheadScreens: null};
              r11 = globalThis;
              r13 = H.globalValue("Math");
              r12 = r13.max;
              r11 = r8[8];
              r11 = r11.current;
              r11 = r11 - r14;
              r11 = Reflect.apply(r12, r13, [r0, r11]);
              r5.offsetY = r11;
              r5.viewportHeight = r10;
              r10 = r8[17];
              r10 = Reflect.apply(r10, r1, [r9]);
              r5.heights = r10;
              r5.totalHeight = r9;
              r8 = r8[10];
              r8 = r8.current;
              r2 = 0;
              if (!(r8)) {
                r2 = r7[3];
              }
              r5.aheadScreens = r2;
              r7 = Reflect.apply(r6, r1, [r5]);
              r8 = r7.end;
              r6 = r7.start;
              r5 = r4;
              if (!(!(r8 > r6))) {
                r6 = {ready: true};
                r16 = r6;
                r15 = r7;
                r7 = H.spread(r16, r15);
                r5 = r6;
              }
              return r5;
            }
            return r4;
          }
        }
      }
      return r4;
    }, env);
  }

  // F28434
  function make28434(env) {
    return H.capture(function fn28434(arg1) {
      var r0, r1, r2, r3, r4;
      // The first response inserts answer and process rows before the
      // user's bubble. A stale [0, 1) window would briefly hide it.
      if (env[14].current && env[12].current.length <= 3) return true;
      r3 = env;
      r2 = r3[22];
      r4 = r2.ready;
      if (!(r4)) {
        r3 = r3[14];
        r3 = r3.current;
        return r3;
      }
      r3 = arg1;
      r4 = r2.start;
      r0 = r3 >= r4;
      if (r0) {
        r2 = r2.end;
        r0 = r3 < r2;
      }
      return r0;
    }, env);
  }

  // F28435
  function make28435(env) {
    return H.capture(function fn28435(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[12];
      r1 = r2.current;
      r4 = r1.length;
      r1 = 0;
      r0 = r4 > r1;
      if (r0) {
        r5 = arg1;
        r4 = r3[13];
        r3 = r4.current;
        r2 = r2.current;
        r2 = Reflect.apply(r3, r4, [r2, r5]);
        r1 = r2.length;
      }
      return r1;
    }, env);
  }

  // F28436
  function make28436(env) {
    return H.capture(function fn28436() {
      const value = {ready: null, key: null, isLive: null, heightOf: null, noteScroll: null, noteViewport: null};
      const value2 = env[22];
      const get_ready = value2.ready;
      value.ready = get_ready;
      const value3 = env[25];
      value.key = value3;
      const value4 = env[23];
      value.isLive = value4;
      const value5 = env[24];
      value.heightOf = value5;
      const value6 = env[20];
      value.noteScroll = value6;
      const value7 = env[21];
      value.noteViewport = value7;
      return value;
    }, env);
  }

  // F34804
  function make34804(env) {
    return H.capture(function fn34804() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[10];
      r3 = r2.current;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r2.current = r0;
      r3 = r1[7];
      r2 = "";
      r3.current = r2;
      r1 = r1[18];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F34805
  function make34805(env) {
    return H.capture(function fn34805() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make2687(void 0);
};
