// Metro 2682 · useOlderHistory
module.exports = function(H) {
  // F2683
  function make2683(env) {
    return H.capture(function module2682(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OLDER_HISTORY_TRIGGER_SCREENS = void 0;
      exports.useOlderHistory = make17938(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const get_5 = 1.5;
      exports.OLDER_HISTORY_TRIGGER_SCREENS = get_5;
      scope[3] = get_5;
      scope[4] = 6000;
      scope[5] = 1200;
      scope[6] = 3000;
      scope[7] = 1000;
      scope[8] = 600;
      scope[9] = 1;
      scope[10] = 500;
      scope[11] = 800;
      return void 0;
    }, env);
  }

  // F17938 · useOlderHistory
  function make17938(env) {
    return H.capture(function useOlderHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      r5 = H.scope(env);
      r6 = arg1;
      r10 = r6.sessionId;
      r19 = r6.ready;
      r5[0] = r19;
      r21 = r6.hasMore;
      r5[1] = r21;
      r17 = r6.loadingOlder;
      r5[2] = r17;
      r13 = r6.rowCount;
      r20 = r6.oldestSeq;
      r18 = r6.loadOlder;
      r5[3] = r18;
      r12 = r6.pinTail;
      r11 = r6.scrollToOffset;
      r9 = r6.userReadingHistory;
      r8 = r6.inverted;
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = false;
      }
      r6 = env;
      r5[4] = r1;
      r5[5] = r1;
      r5[6] = r1;
      r5[7] = r1;
      r5[8] = r1;
      r5[9] = r1;
      r5[10] = r1;
      r5[11] = r1;
      r5[12] = r1;
      r5[13] = r1;
      r5[14] = r1;
      r5[15] = r1;
      r5[16] = r1;
      r5[17] = r1;
      r5[18] = r1;
      r5[19] = r1;
      r5[20] = r1;
      r5[21] = r1;
      r5[22] = r1;
      r5[23] = r1;
      r5[24] = r1;
      r5[25] = r1;
      r5[26] = r1;
      r5[27] = r1;
      r5[28] = r1;
      r5[29] = r1;
      r5[30] = r1;
      r5[31] = r1;
      r5[32] = r1;
      r5[33] = r1;
      r5[34] = r1;
      r5[35] = r1;
      r5[36] = r1;
      r5[37] = r1;
      r5[38] = r1;
      r5[39] = r1;
      r5[40] = r1;
      r5[41] = r1;
      r5[42] = r1;
      r5[43] = r1;
      r5[44] = r1;
      r5[45] = r1;
      r5[46] = r1;
      r5[47] = r1;
      r5[48] = r1;
      r5[49] = r1;
      r5[50] = r1;
      r5[51] = r1;
      r5[52] = r1;
      r5[53] = r1;
      r5[54] = r1;
      r5[55] = r1;
      r5[56] = r1;
      r5[57] = r1;
      r5[58] = r1;
      r5[59] = r1;
      r5[60] = r1;
      r6 = r6[2];
      r7 = r6.useState;
      r3 = false;
      r14 = Reflect.apply(r7, r1, [r3]);
      r16 = r14;
      r7 = H.begin(r16);
      r14 = r16;
      step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
      r14 = r7;
      r2 = r14 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r15;
      }
      r5[4] = r14;
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
        r22 = r7;
        r4 = r22 === r1;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r16;
          r2 = r4;
        }
      }
      r5[5] = r15;
      if (!(r2)) {
        H.close(r7, false);
      }
      r7 = r6.useState;
      r15 = Reflect.apply(r7, r1, [r3]);
      r22 = r15;
      r7 = H.begin(r22);
      r15 = r22;
      step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
      r15 = r7;
      r2 = r15 === r1;
      r15 = void 0;
      if (!(r2)) {
        r15 = r16;
      }
      r5[6] = r15;
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r22 = step.value; } else { r7 = r22 = void 0; };
        r23 = r7;
        r4 = r23 === r1;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r22;
          r2 = r4;
        }
      }
      r5[7] = r16;
      if (!(r2)) {
        H.close(r7, false);
      }
      r16 = r6.useRef;
      r7 = globalThis;
      r7 = H.globalValue("Number");
      r7 = r7.POSITIVE_INFINITY;
      r7 = Reflect.apply(r16, r1, [r7]);
      r5[8] = r7;
      r7 = r6.useRef;
      r2 = null;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[9] = r7;
      r16 = r6.useRef;
      r7 = make28385(r1);
      r22 = Reflect.apply(r16, r1, [r7]);
      r5[10] = r22;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r5[11] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r5[12] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[13] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r5[14] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[15] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[16] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[17] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[18] = r7;
      r7 = r6.useRef;
      r0 = 0;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[19] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r13]);
      r5[20] = r7;
      r7.current = r13;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[21] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r1]);
      r5[22] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r5[23] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r5[24] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[25] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[26] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[27] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[28] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[29] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r17]);
      r5[30] = r7;
      r7 = r6.useRef;
      r4 = true;
      r7 = Reflect.apply(r7, r1, [r4]);
      r5[31] = r7;
      r16 = r6.useEffect;
      r13 = [];
      r7 = make28386(r5);
      r7 = Reflect.apply(r16, r1, [r7, r13]);
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r21]);
      r5[32] = r7;
      r7.current = r21;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r19]);
      r5[33] = r7;
      r7.current = r19;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r17]);
      r5[34] = r7;
      r7.current = r17;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r14]);
      r5[35] = r7;
      r7.current = r14;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r20]);
      r5[36] = r7;
      r7.current = r20;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r18]);
      r5[37] = r7;
      r7.current = r18;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r12]);
      r5[38] = r7;
      r7.current = r12;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r11]);
      r5[39] = r7;
      r7.current = r11;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r9]);
      r5[40] = r7;
      r7.current = r9;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r8]);
      r5[41] = r7;
      r7.current = r8;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r5[42] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      r5[43] = r7;
      r8 = r6.useRef;
      r7 = make28387(r1);
      r8 = Reflect.apply(r8, r1, [r7]);
      r5[44] = r8;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[45] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r5[46] = r7;
      r11 = r6.useCallback;
      r9 = [];
      r7 = make28388(r5);
      r23 = Reflect.apply(r11, r1, [r7, r9]);
      r5[47] = r23;
      r11 = r6.useCallback;
      r9 = [];
      r9[0] = r23;
      r7 = make28389(r5);
      r9 = Reflect.apply(r11, r1, [r7, r9]);
      r5[48] = r9;
      r12 = r6.useCallback;
      r11 = [];
      r11[0] = r23;
      r11[1] = r9;
      r7 = make28390(r5);
      r11 = Reflect.apply(r12, r1, [r7, r11]);
      r5[49] = r11;
      r13 = r6.useCallback;
      r12 = [];
      r7 = make28391(r5);
      r7 = Reflect.apply(r13, r1, [r7, r12]);
      r5[50] = r7;
      r16 = r6.useCallback;
      r13 = [];
      r12 = make28392(r5);
      r16 = Reflect.apply(r16, r1, [r12, r13]);
      r5[51] = r16;
      r24 = r6.useCallback;
      r13 = [];
      r12 = make28393(r5);
      r12 = Reflect.apply(r24, r1, [r12, r13]);
      r5[52] = r12;
      r8.current = r12;
      r24 = r6.useCallback;
      r13 = [];
      r8 = make28394(r5);
      r8 = Reflect.apply(r24, r1, [r8, r13]);
      r5[53] = r8;
      r25 = r6.useCallback;
      r24 = [];
      r24[0] = r11;
      r13 = make28395(r5);
      r13 = Reflect.apply(r25, r1, [r13, r24]);
      r5[54] = r13;
      r22.current = r13;
      r25 = r6.useEffect;
      r24 = [];
      r24[0] = r21;
      r24[1] = r19;
      r24[2] = r8;
      r24[3] = r7;
      r22 = make28396(r5);
      r22 = Reflect.apply(r25, r1, [r22, r24]);
      r24 = r6.useEffect;
      r22 = [];
      r22[0] = r10;
      r22[1] = r23;
      r22[2] = r7;
      r22[3] = r16;
      r22[4] = r8;
      r16 = make28397(r5);
      r16 = Reflect.apply(r24, r1, [r16, r22]);
      r22 = r6.useEffect;
      r16 = [];
      r16[0] = r17;
      r16[1] = r11;
      r16[2] = r23;
      r16[3] = r7;
      r16[4] = r9;
      r16[5] = r12;
      r16[6] = r13;
      r13 = make28398(r5);
      r13 = Reflect.apply(r22, r1, [r13, r16]);
      r16 = r6.useEffect;
      r13 = [];
      r13[0] = r19;
      r13[1] = r21;
      r13[2] = r17;
      r13[3] = r20;
      r13[4] = r10;
      r13[5] = r12;
      r10 = make28399(r5);
      r10 = Reflect.apply(r16, r1, [r10, r13]);
      r13 = r6.useCallback;
      r10 = [];
      r10[0] = r9;
      r10[1] = r12;
      r9 = make28400(r5);
      r10 = Reflect.apply(r13, r1, [r9, r10]);
      r5[55] = r10;
      r16 = r6.useCallback;
      r13 = [];
      r13[0] = r12;
      r9 = make28401(r5);
      r9 = Reflect.apply(r16, r1, [r9, r13]);
      r5[56] = r9;
      r16 = r6.useCallback;
      r13 = [];
      r13[0] = r11;
      r13[1] = r8;
      r8 = make28402(r5);
      r8 = Reflect.apply(r16, r1, [r8, r13]);
      r5[57] = r8;
      r16 = r6.useCallback;
      r13 = [];
      r13[0] = r19;
      r13[1] = r18;
      r13[2] = r11;
      r13[3] = r12;
      r12 = make28403(r5);
      r12 = Reflect.apply(r16, r1, [r12, r13]);
      r5[58] = r12;
      r16 = r6.useCallback;
      r13 = [];
      r13[0] = r11;
      r13[1] = r7;
      r11 = make28404(r5);
      r13 = Reflect.apply(r16, r1, [r11, r13]);
      r5[59] = r13;
      r16 = r6.useCallback;
      r11 = [];
      r11[0] = r17;
      r11[1] = r14;
      r11[2] = r7;
      r7 = make28405(r5);
      r11 = Reflect.apply(r16, r1, [r7, r11]);
      r5[60] = r11;
      r7 = r6.useMemo;
      r6 = [];
      r6[0] = r15;
      r6[1] = r14;
      r6[2] = r13;
      r6[3] = r12;
      r6[4] = r11;
      r6[5] = r10;
      r6[6] = r9;
      r6[7] = r8;
      r5 = make28406(r5);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      return r5;
    }, env);
  }

  // F28385
  function make28385(env) {
    return H.capture(function fn28385() {
      return void 0;
    }, env);
  }

  // F28386
  function make28386(env) {
    return H.capture(function fn28386() {
      return make34787(env);
    }, env);
  }

  // F28387
  function make28387(env) {
    return H.capture(function fn28387() {
      return void 0;
    }, env);
  }

  // F28388
  function make28388(env) {
    return H.capture(function fn28388() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[15];
      r4 = r3.current;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r1;
      }
      r3 = r2[16];
      r4 = r3.current;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r1;
      }
      r2 = r2[17];
      r3 = r2.current;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28389
  function make28389(env) {
    return H.capture(function fn28389() {
      const value = env[47];
      value();
      const value2 = env[14];
      value2.current = false;
      return void 0;
    }, env);
  }

  // F28390
  function make28390(env) {
    return H.capture(function fn28390() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[47];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, []);
      r3 = r2[41];
      r3 = r3.current;
      if (!(r3)) {
        r3 = r2[14];
        r0 = true;
        r3.current = r0;
        r3 = r2[42];
        r0 = false;
        r3.current = r0;
        r4 = r2[46];
        r3 = r2[29];
        r3 = r3.current;
        r4.current = r3;
        r4 = r2[21];
        r3 = r2[20];
        r3 = r3.current;
        r4.current = r3;
        r4 = r2[22];
        r3 = r2[36];
        r3 = r3.current;
        r4.current = r3;
        r4 = r2[15];
        r3 = globalThis;
        r5 = H.globalValue("setTimeout");
        r3 = env.p;
        r0 = r3[4];
        r3 = make34788(r2);
        r3 = Reflect.apply(r5, r1, [r3, r0]);
        r4.current = r3;
        return r1;
      }
      r4 = r2[21];
      r3 = r2[20];
      r3 = r3.current;
      r4.current = r3;
      r3 = r2[22];
      r2 = r2[36];
      r2 = r2.current;
      r3.current = r2;
      return r1;
    }, env);
  }

  // F28391
  function make28391(env) {
    return H.capture(function fn28391() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[18];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28392
  function make28392(env) {
    return H.capture(function fn28392() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[43];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28393
  function make28393(env) {
    return H.capture(function fn28393() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = r5[31];
            r6 = r8.current;
            if (r6) { block = 19; continue; }
            r2 = void 0;
            return r2;
          case 19:
            r10 = r5[25];
            r6 = r10.current;
            r1 = 0;
            if (r6 === r1) { block = 74; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Date");
            r6 = r9.now;
            r9 = Reflect.apply(r6, r9, []);
            r6 = r10.current;
            r6 = r9 - r6;
            r9 = env.p;
            r2 = r9[10];
            if (r6 < r2) { block = 250; continue; }
          case 74:
            r6 = env.p;
            r9 = r6[0];
            r6 = r6[1];
            r6 = r6[1];
            r3 = void 0;
            r6 = Reflect.apply(r9, r3, [r6]);
            r9 = r6.shouldAutoFillEntry;
            r6 = {ready: null, hasMore: null, loading: null, stalled: null, contentHeight: null, viewportHeight: null};
            r11 = r5[33];
            r11 = r11.current;
            r6.ready = r11;
            r11 = r5[32];
            r11 = r11.current;
            r6.hasMore = r11;
            r11 = r5[34];
            r11 = r11.current;
            r6.loading = r11;
            r11 = r5[35];
            r11 = r11.current;
            r6.stalled = r11;
            r11 = r5[29];
            r11 = r11.current;
            r6.contentHeight = r11;
            r11 = r5[28];
            r11 = r11.current;
            r6.viewportHeight = r11;
            r6 = Reflect.apply(r9, r3, [r6]);
            if (r6) { block = 200; continue; }
            return r3;
          case 200:
            r6 = globalThis;
            r9 = H.globalValue("Date");
            r6 = r9.now;
            r6 = Reflect.apply(r6, r9, []);
            r10.current = r6;
            r6 = r5[24];
            r4 = true;
            r6.current = r4;
            r9 = r5[37];
            r6 = r9.current;
            r6 = Reflect.apply(r6, r9, []);
            return r3;
          case 250:
            r6 = r5[43];
            r9 = r6.current;
            r3 = null;
            if (!(r9 === r3)) { block = 350; continue; }
            r8 = r8.current;
            if (!r8) { block = 350; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r12 = H.globalValue("Date");
            r11 = r12.now;
            r11 = Reflect.apply(r11, r12, []);
            r10 = r10.current;
            r10 = r11 - r10;
            r0 = r2 - r10;
            r8 = Reflect.apply(r8, r9, [r1, r0]);
            r0 = 1;
            r8 = r8 + r0;
            r7 = H.globalValue("setTimeout");
            r2 = void 0;
            r5 = make34789(r5);
            r5 = Reflect.apply(r7, r2, [r5, r8]);
            r6.current = r5;
          case 350:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F28394
  function make28394(env) {
    return H.capture(function fn28394() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[9];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2.current = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28395
  function make28395(env) {
    return H.capture(function fn28395() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[31];
            r5 = r5.current;
            if (!r5) { block = 176; continue; }
            r9 = env.p;
            r6 = r9[0];
            r5 = r9[1];
            r5 = r5[1];
            r3 = void 0;
            r5 = Reflect.apply(r6, r3, [r5]);
            r6 = r5.shouldLoadOlderNearTop;
            r5 = {ready: null, hasMore: null, loading: null, stalled: null, armed: null, offsetY: null, contentHeight: null, viewportHeight: null, triggerScreens: null};
            r7 = r4[33];
            r7 = r7.current;
            r5.ready = r7;
            r7 = r4[32];
            r7 = r7.current;
            r5.hasMore = r7;
            r7 = r4[34];
            r7 = r7.current;
            r5.loading = r7;
            r7 = r4[35];
            r7 = r7.current;
            r5.stalled = r7;
            r7 = r4[11];
            r7 = r7.current;
            r5.armed = r7;
            r7 = r4[8];
            r7 = r7.current;
            r5.offsetY = r7;
            r7 = r4[29];
            r7 = r7.current;
            r5.contentHeight = r7;
            r7 = r4[28];
            r7 = r7.current;
            r5.viewportHeight = r7;
            r2 = r9[3];
            r5.triggerScreens = r2;
            r5 = Reflect.apply(r6, r3, [r5]);
            if (r5) { block = 180; continue; }
          case 176:
            r2 = void 0;
            return r2;
          case 180:
            r5 = r4[7];
            r2 = true;
            r5 = Reflect.apply(r5, r3, [r2]);
            r5 = r4[9];
            r6 = r5.current;
            r2 = null;
            if (!(r6 === r2)) { block = 288; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r2 = r9[10];
            r10 = H.globalValue("Date");
            r9 = r10.now;
            r10 = Reflect.apply(r9, r10, []);
            r9 = r4[26];
            r9 = r9.current;
            r9 = r10 - r9;
            r0 = r2 - r9;
            r1 = 0;
            r7 = Reflect.apply(r7, r8, [r1, r0]);
            r6 = H.globalValue("setTimeout");
            r4 = make34790(r4);
            r4 = Reflect.apply(r6, r3, [r4, r7]);
            r5.current = r4;
            return r3;
          case 288:
            return r3;
        }
      }
    }, env);
  }

  // F28396
  function make28396(env) {
    return H.capture(function fn28396() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[1];
            if (!r3) { block = 17; continue; }
            r3 = r2[0];
            if (r3) { block = 46; continue; }
          case 17:
            r3 = r2[53];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
            r3 = r2[50];
            r3 = Reflect.apply(r3, r0, []);
            r2 = r2[7];
            r1 = false;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 46:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28397
  function make28397(env) {
    return H.capture(function fn28397() {
      const value = env[5];
      value(false);
      const value2 = env[7];
      value2(false);
      const value3 = env[11];
      value3.current = false;
      const value4 = env[8];
      const global_Number = H.globalValue("Number");
      const get_POSITIVE_INFINITY = global_Number.POSITIVE_INFINITY;
      value4.current = get_POSITIVE_INFINITY;
      const value5 = env[26];
      value5.current = 0;
      const value6 = env[53];
      value6();
      const value7 = env[14];
      value7.current = false;
      const value8 = env[21];
      value8.current = null;
      const value9 = env[22];
      value9.current = void 0;
      const value10 = env[23];
      value10.current = false;
      const value11 = env[24];
      value11.current = false;
      const value12 = env[25];
      value12.current = 0;
      const value13 = env[27];
      value13.current = 0;
      const value14 = env[19];
      value14.current = 0;
      const value15 = env[42];
      value15.current = false;
      const value16 = env[47];
      value16();
      const value17 = env[50];
      value17();
      const value18 = env[51];
      value18();
      return make34791(env);
    }, env);
  }

  // F28398
  function make28398(env) {
    return H.capture(function fn28398() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r9 = r6[30];
      r7 = r9.current;
      r8 = r6[2];
      r9.current = r8;
      if (!(r8)) {
        r1 = void 0;
        if (!(r7)) {
          return r1;
        }
        r10 = H.scope(env);
        r11 = r6[7];
        r2 = false;
        r7 = Reflect.apply(r11, r1, [r2]);
        r12 = r6[21];
        r16 = r12.current;
        r9 = r6[22];
        r15 = r9.current;
        r7 = r6[23];
        r8 = r7.current;
        r10[0] = r8;
        r5 = null;
        r12.current = r5;
        r9.current = r1;
        r7.current = r2;
        if (!(r16 === r5)) {
          r9 = env.p;
          r14 = r9[0];
          r13 = r9[1];
          r7 = r13[1];
          r7 = Reflect.apply(r14, r1, [r7]);
          r12 = r7.olderPageGrew;
          r7 = r6[20];
          r7 = r7.current;
          r7 = Reflect.apply(r12, r1, [r16, r7]);
          r12 = r7;
          if (!(r12)) {
            r13 = r13[1];
            r13 = Reflect.apply(r14, r1, [r13]);
            r14 = r13.olderCursorAdvanced;
            r13 = r6[36];
            r13 = r13.current;
            r12 = Reflect.apply(r14, r1, [r15, r13]);
          }
          if (!(r12)) {
            r12 = r6[5];
            r3 = true;
            r12 = Reflect.apply(r12, r1, [r3]);
            r12 = r6[35];
            r12.current = r3;
            r12 = r6[48];
            r12 = Reflect.apply(r12, r1, []);
            r12 = r6[19];
            r12 = r12.current;
            r4 = r9[9];
            if (!(!(r12 < r4))) {
              r12 = r6[32];
              r12 = r12.current;
              if (r12) {
                r11 = Reflect.apply(r11, r1, [r3]);
                r11 = r6[50];
                r11 = Reflect.apply(r11, r1, []);
                r11 = r6[18];
                r12 = globalThis;
                r12 = H.globalValue("setTimeout");
                r3 = r9[7];
                r10 = make34792(r10);
                r10 = Reflect.apply(r12, r1, [r10, r3]);
                r11.current = r10;
              }
            }
            return r1;
          }
          r10 = r6[19];
          r0 = 0;
          r10.current = r0;
          r10 = r6[5];
          r10 = Reflect.apply(r10, r1, [r2]);
          r10 = r6[35];
          r10.current = r2;
          r10 = r6[54];
          r10 = Reflect.apply(r10, r1, []);
          if (!(r8)) {
            if (!(r7)) {
              r7 = r6[48];
              r7 = Reflect.apply(r7, r1, []);
              return r1;
            }
            r7 = r6[47];
            r7 = Reflect.apply(r7, r1, []);
            r7 = r6[14];
            r2 = true;
            r7.current = r2;
            r8 = r6[17];
            r7 = globalThis;
            r10 = H.globalValue("setTimeout");
            r2 = r9[6];
            r7 = make34793(r6);
            r7 = Reflect.apply(r10, r1, [r7, r2]);
            r8.current = r7;
            return r1;
          }
          r7 = r6[42];
          r7 = r7.current;
          if (!(r7)) {
            r8 = r6[27];
            r7 = globalThis;
            r10 = H.globalValue("Date");
            r7 = r10.now;
            r7 = Reflect.apply(r7, r10, []);
            r2 = r9[11];
            r7 = r7 + r2;
            r8.current = r7;
            r8 = r6[38];
            r7 = r8.current;
            if (!(r7 == r5)) {
              r7 = Reflect.apply(r7, r8, []);
            }
          }
          r7 = r6[52];
          r7 = Reflect.apply(r7, r1, []);
          return r1;
        }
        return r1;
      }
      r8 = r6[21];
      r7 = r8.current;
      r1 = null;
      if (!(!(r7 === r1))) {
        r7 = r6[20];
        r7 = r7.current;
        r8.current = r7;
        r8 = r6[22];
        r7 = r6[36];
        r7 = r7.current;
        r8.current = r7;
        r8 = r6[23];
        r6 = r6[24];
        r7 = r6.current;
        r8.current = r7;
        r1 = false;
        r6.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28399
  function make28399(env) {
    return H.capture(function fn28399() {
      const value = env[52];
      value();
      return void 0;
    }, env);
  }

  // F28400
  function make28400(env) {
    return H.capture(function fn28400(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r5 = r3[8];
            r4 = r5.current;
            r4 = Reflect.apply(r8, r9, [r4]);
            if (!r4) { block = 83; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r4 = r5.current;
            r10 = r4 + r7;
            r4 = r3[29];
            r4 = r4.current;
            r4 = r10 - r4;
            r0 = 0;
            r4 = Reflect.apply(r8, r9, [r0, r4]);
            r5.current = r4;
          case 83:
            r5 = r3[29];
            r8 = H.globalValue("Math");
            r4 = r8.max;
            r0 = 0;
            r4 = Reflect.apply(r4, r8, [r0, r7]);
            r5.current = r4;
            r4 = r3[41];
            r4 = r4.current;
            if (r4) { block = 525; continue; }
            r5 = r3[40];
            r4 = r5.current;
            r8 = true;
            if (!r4) { block = 150; continue; }
            r4 = r5.current;
            r8 = Reflect.apply(r4, r5, []);
          case 150:
            r4 = env.p;
            r9 = r4[0];
            r5 = r4[1];
            r5 = r5[2];
            r1 = void 0;
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.hasNativeScrollAnchor;
            r5 = Reflect.apply(r5, r1, []);
            if (r5) { block = 379; continue; }
            r9 = r3[14];
            r5 = r9.current;
            if (!r5) { block = 222; continue; }
            r5 = r3[46];
            r10 = r5.current;
            if (!(r10 > r0)) { block = 222; continue; }
            r10 = r5.current;
            if (r7 > r10) { block = 248; continue; }
          case 222:
            r9 = r9.current;
            if (r9) { block = 389; continue; }
            r9 = r3[46];
            r9.current = r7;
            block = 389; continue;
          case 248:
            if (r8) { block = 262; continue; }
            r5.current = r7;
            block = 389; continue;
          case 262:
            r8 = r5.current;
            r9 = r7 - r8;
            r5.current = r7;
            r5 = r3[45];
            r8 = r5.current;
            r8 = r8 + r9;
            r5.current = r8;
            r9 = r3[39];
            r8 = r9.current;
            r2 = null;
            if (r8 == r2) { block = 321; continue; }
            r5 = r5.current;
            r5 = Reflect.apply(r8, r9, [r5]);
          case 321:
            r8 = r3[17];
            r5 = r8.current;
            if (r5 === r2) { block = 389; continue; }
            r9 = H.globalValue("clearTimeout");
            r5 = r8.current;
            r5 = Reflect.apply(r9, r1, [r5]);
            r9 = H.globalValue("setTimeout");
            r2 = r4[6];
            r5 = make34794(r3);
            r5 = Reflect.apply(r9, r1, [r5, r2]);
            r8.current = r5;
            block = 389; continue;
          case 379:
            r5 = r3[46];
            r5.current = r7;
          case 389:
            r5 = r3[27];
            r7 = r5.current;
            if (r7 === r0) { block = 445; continue; }
            r8 = H.globalValue("Date");
            r7 = r8.now;
            r7 = Reflect.apply(r7, r8, []);
            r5 = r5.current;
            if (!(r7 < r5)) { block = 445; continue; }
            r7 = r3[38];
            r5 = r7.current;
            r2 = null;
            if (r5 == r2) { block = 445; continue; }
            r5 = Reflect.apply(r5, r7, []);
          case 445:
            r5 = r3[14];
            r5 = r5.current;
            if (!r5) { block = 515; continue; }
            r5 = r3[16];
            r7 = r5.current;
            r2 = null;
            if (r7 === r2) { block = 488; continue; }
            r8 = H.globalValue("clearTimeout");
            r7 = r5.current;
            r7 = Reflect.apply(r8, r1, [r7]);
          case 488:
            r6 = H.globalValue("setTimeout");
            r2 = r4[5];
            r4 = make34795(r3);
            r4 = Reflect.apply(r6, r1, [r4, r2]);
            r5.current = r4;
          case 515:
            r4 = r3[52];
            r4 = Reflect.apply(r4, r1, []);
            return r1;
          case 525:
            r4 = r3[44];
            r3 = r4.current;
            r3 = Reflect.apply(r3, r4, []);
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28401
  function make28401(env) {
    return H.capture(function fn28401(arg1) {
      const value = env[28];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value2 = Reflect.apply(get_max, global_Math, [0, arg1]);
      value.current = value2;
      const value3 = env[52];
      value3();
      return void 0;
    }, env);
  }

  // F28402
  function make28402(env) {
    return H.capture(function fn28402(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[31];
            r5 = r5.current;
            if (r5) { block = 19; continue; }
            r2 = void 0;
            return r2;
          case 19:
            r9 = arg1;
            r7 = r4[45];
            r5 = globalThis;
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r6 = r9.offsetY;
            r0 = 0;
            r6 = Reflect.apply(r8, r10, [r0, r6]);
            r7.current = r6;
            r7 = r4[8];
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r6 = r9.offsetY;
            r6 = Reflect.apply(r8, r10, [r0, r6]);
            r7.current = r6;
            r7 = r4[29];
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r6 = r9.contentHeight;
            r6 = Reflect.apply(r8, r10, [r0, r6]);
            r7.current = r6;
            r7 = r4[28];
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r6 = r9.viewportHeight;
            r6 = Reflect.apply(r8, r10, [r0, r6]);
            r7.current = r6;
            r7 = r4[11];
            r6 = r9.armed;
            r7.current = r6;
            r6 = r9.armed;
            if (!r6) { block = 210; continue; }
            r6 = r9.offsetY;
            r7 = r9.viewportHeight;
            r8 = env.p;
            r2 = r8[3];
            r1 = r7 * r2;
            if (!(r6 > r1)) { block = 258; continue; }
          case 210:
            r6 = r4[53];
            r3 = void 0;
            r6 = Reflect.apply(r6, r3, []);
            r6 = r4[34];
            r6 = r6.current;
            if (r6) { block = 258; continue; }
            r6 = r4[18];
            r6 = r6.current;
            r2 = null;
            if (!(r6 === r2)) { block = 258; continue; }
            r6 = r4[7];
            r2 = false;
            r6 = Reflect.apply(r6, r3, [r2]);
          case 258:
            r6 = r9.armed;
            if (!r6) { block = 279; continue; }
            r7 = r4[41];
            r7 = r7.current;
            r6 = !r7;
          case 279:
            if (r6) { block = 349; continue; }
            r6 = r4[12];
            r6 = r6.current;
            if (!r6) { block = 441; continue; }
            r7 = r4[13];
            r6 = r7.current;
            r2 = null;
            if (!(r6 === r2)) { block = 441; continue; }
            r8 = H.globalValue("setTimeout");
            r6 = env.p;
            r3 = r6[8];
            r2 = void 0;
            r6 = make34796(r4);
            r6 = Reflect.apply(r8, r2, [r6, r3]);
            r7.current = r6;
            block = 441; continue;
          case 349:
            r6 = r4[13];
            r7 = r6.current;
            r2 = null;
            if (r7 === r2) { block = 388; continue; }
            r8 = H.globalValue("clearTimeout");
            r7 = r6.current;
            r3 = void 0;
            r7 = Reflect.apply(r8, r3, [r7]);
            r6.current = r2;
          case 388:
            r6 = r4[12];
            r7 = r6.current;
            if (r7) { block = 441; continue; }
            r3 = true;
            r6.current = r3;
            r6 = env.p;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[2];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.setNativeScrollAnchorEnabled;
            r6 = Reflect.apply(r6, r2, [r3]);
          case 441:
            r6 = r4[26];
            r7 = r6.current;
            if (r7 === r0) { block = 492; continue; }
            r8 = H.globalValue("Date");
            r7 = r8.now;
            r8 = Reflect.apply(r7, r8, []);
            r7 = r6.current;
            r7 = r8 - r7;
            r8 = env.p;
            r2 = r8[10];
            if (r7 < r2) { block = 740; continue; }
          case 492:
            r7 = r4[27];
            r8 = r7.current;
            if (r8 === r0) { block = 532; continue; }
            r10 = H.globalValue("Date");
            r8 = r10.now;
            r8 = Reflect.apply(r8, r10, []);
            r7 = r7.current;
            if (r8 < r7) { block = 736; continue; }
          case 532:
            r10 = env.p;
            r8 = r10[0];
            r7 = r10[1];
            r7 = r7[1];
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r8 = r7.shouldLoadOlderNearTop;
            r7 = {ready: null, hasMore: null, loading: null, stalled: null, offsetY: null, contentHeight: null, viewportHeight: null, triggerScreens: null, armed: null};
            r11 = r4[33];
            r11 = r11.current;
            r7.ready = r11;
            r11 = r4[32];
            r11 = r11.current;
            r7.hasMore = r11;
            r11 = r4[34];
            r11 = r11.current;
            r7.loading = r11;
            r11 = r4[35];
            r11 = r11.current;
            r7.stalled = r11;
            r11 = r9.offsetY;
            r7.offsetY = r11;
            r11 = r9.contentHeight;
            r7.contentHeight = r11;
            r11 = r9.viewportHeight;
            r7.viewportHeight = r11;
            r3 = r10[3];
            r7.triggerScreens = r3;
            r9 = r9.armed;
            r7.armed = r9;
            r7 = Reflect.apply(r8, r2, [r7]);
            if (r7) { block = 680; continue; }
            return r2;
          case 680:
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r5 = Reflect.apply(r5, r7, []);
            r6.current = r5;
            r5 = r4[49];
            r5 = Reflect.apply(r5, r2, []);
            r5 = r4[42];
            r3 = true;
            r5.current = r3;
            r5 = r4[37];
            r4 = r5.current;
            r4 = Reflect.apply(r4, r5, []);
            return r2;
          case 736:
            r2 = void 0;
            return r2;
          case 740:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F28403
  function make28403(env) {
    return H.capture(function fn28403() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            if (r3) { block = 14; continue; }
            r1 = void 0;
            return r1;
          case 14:
            r3 = r2[27];
            r4 = r3.current;
            r0 = 0;
            if (r4 === r0) { block = 58; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r4 = Reflect.apply(r4, r5, []);
            r3 = r3.current;
            if (r4 < r3) { block = 307; continue; }
          case 58:
            r4 = r2[26];
            r3 = r4.current;
            if (r3 === r0) { block = 111; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Date");
            r3 = r5.now;
            r5 = Reflect.apply(r3, r5, []);
            r3 = r4.current;
            r3 = r5 - r3;
            r5 = env.p;
            r1 = r5[10];
            if (r3 < r1) { block = 303; continue; }
          case 111:
            r3 = env.p;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[1];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r5 = r3.shouldAutoLoadOlder;
            r3 = {hasMore: null, loading: null, stalled: null};
            r6 = r2[32];
            r6 = r6.current;
            r3.hasMore = r6;
            r6 = r2[34];
            r6 = r6.current;
            r3.loading = r6;
            r6 = r2[35];
            r6 = r6.current;
            r3.stalled = r6;
            r3 = Reflect.apply(r5, r1, [r3]);
            if (r3) { block = 198; continue; }
            return r1;
          case 198:
            r3 = r2[28];
            r5 = r3.current;
            if (!(r5 > r0)) { block = 238; continue; }
            r5 = r2[29];
            r6 = r5.current;
            if (!(r6 > r0)) { block = 238; continue; }
            r5 = r5.current;
            r3 = r3.current;
            if (r5 <= r3) { block = 293; continue; }
          case 238:
            r3 = r2[11];
            r3 = r3.current;
            if (r3) { block = 252; continue; }
            return r1;
          case 252:
            r3 = globalThis;
            r5 = H.globalValue("Date");
            r3 = r5.now;
            r3 = Reflect.apply(r3, r5, []);
            r4.current = r3;
            r3 = r2[49];
            r3 = Reflect.apply(r3, r1, []);
            r3 = r2[3];
            r3 = Reflect.apply(r3, r1, []);
            return r1;
          case 293:
            r2 = r2[52];
            r2 = Reflect.apply(r2, r1, []);
            return r1;
          case 303:
            r1 = void 0;
            return r1;
          case 307:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28404
  function make28404(env) {
    return H.capture(function fn28404() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[31];
      r4 = r4.current;
      r1 = void 0;
      if (!(r4)) {
        return r1;
      }
      r4 = r3[5];
      r2 = false;
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r3[35];
      r4.current = r2;
      r4 = r3[19];
      r0 = 0;
      r4.current = r0;
      r4 = r3[50];
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[32];
      r4 = r4.current;
      if (r4) {
        r4 = r3[34];
        r4 = r4.current;
        if (!(r4)) {
          r4 = r3[49];
          r4 = Reflect.apply(r4, r1, []);
          r4 = r3[37];
          r3 = r4.current;
          r3 = Reflect.apply(r3, r4, []);
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F28405
  function make28405(env) {
    return H.capture(function fn28405() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[27];
      r0 = 0;
      r4.current = r0;
      r4 = r3[42];
      r1 = true;
      r4.current = r1;
      r4 = r3[2];
      if (!(r4)) {
        r4 = r3[14];
        r4 = r4.current;
        if (!(r4)) {
          r4 = r3[4];
          if (r4) {
            r4 = r3[5];
            r2 = false;
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r2]);
          }
          r4 = r3[35];
          r1 = false;
          r4.current = r1;
          r4 = r3[19];
          r4.current = r0;
          r4 = r3[50];
          r1 = void 0;
          r4 = Reflect.apply(r4, r1, []);
          r5 = r3[10];
          r4 = r5.current;
          r4 = Reflect.apply(r4, r5, []);
          r4 = r3[44];
          r3 = r4.current;
          r3 = Reflect.apply(r3, r4, []);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28406
  function make28406(env) {
    return H.capture(function fn28406() {
      const value = {pending: null, stalled: null, retryLoadOlder: null, handleStartReached: null, handleUserDrag: null, noteContentHeight: null, noteViewport: null, noteScroll: null};
      const value2 = env[6];
      value.pending = value2;
      const value3 = env[4];
      value.stalled = value3;
      const value4 = env[59];
      value.retryLoadOlder = value4;
      const value5 = env[58];
      value.handleStartReached = value5;
      const value6 = env[60];
      value.handleUserDrag = value6;
      const value7 = env[55];
      value.noteContentHeight = value7;
      const value8 = env[56];
      value.noteViewport = value8;
      const value9 = env[57];
      value.noteScroll = value9;
      return value;
    }, env);
  }

  // F34787
  function make34787(env) {
    return H.capture(function fn34787() {
      const value = env[31];
      value.current = false;
      return void 0;
    }, env);
  }

  // F34788
  function make34788(env) {
    return H.capture(function fn34788() {
      const value = env[15];
      value.current = null;
      const value2 = env[48];
      value2();
      return void 0;
    }, env);
  }

  // F34789
  function make34789(env) {
    return H.capture(function fn34789() {
      const value = env[43];
      value.current = null;
      const value2 = env[44];
      const get_current = value2.current;
      Reflect.apply(get_current, value2, []);
      return void 0;
    }, env);
  }

  // F34790
  function make34790(env) {
    return H.capture(function fn34790() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[9];
      r1 = null;
      r4.current = r1;
      r4 = r3[31];
      r4 = r4.current;
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r4 = r3[34];
      r4 = r4.current;
      if (!(r4)) {
        r4 = r3[33];
        r4 = r4.current;
        if (r4) {
          r4 = r3[11];
          r4 = r4.current;
          if (r4) {
            r4 = r3[32];
            r4 = r4.current;
            if (r4) {
              r4 = r3[35];
              r4 = r4.current;
              if (!(r4)) {
                r4 = r3[8];
                r4 = r4.current;
                r5 = r3[28];
                r5 = r5.current;
                r6 = env.p;
                r1 = r6[3];
                r0 = r5 * r1;
                if (!(r4 > r0)) {
                  r5 = r3[26];
                  r4 = globalThis;
                  r6 = H.globalValue("Date");
                  r4 = r6.now;
                  r4 = Reflect.apply(r4, r6, []);
                  r5.current = r4;
                  r4 = r3[49];
                  r1 = void 0;
                  r4 = Reflect.apply(r4, r1, []);
                  r5 = r3[37];
                  r4 = r5.current;
                  r4 = Reflect.apply(r4, r5, []);
                  return r1;
                }
              }
            }
          }
        }
        r4 = r3[7];
        r2 = false;
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r2]);
        return r1;
      }
      r3 = r3[7];
      r2 = false;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F34791
  function make34791(env) {
    return H.capture(function fn34791() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[47];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[50];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[51];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[53];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[13];
      r4 = r3.current;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r1;
      }
      r2 = r2[12];
      r3 = r2.current;
      if (r3) {
        r1 = false;
        r2.current = r1;
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.setNativeScrollAnchorEnabled;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F34792
  function make34792(env) {
    return H.capture(function fn34792() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r4 = r3[18];
            r1 = null;
            r4.current = r1;
            r5 = r3[19];
            r4 = r5.current;
            r0 = 1;
            r4 = r4 + r0;
            r5.current = r4;
            r4 = r3[31];
            r4 = r4.current;
            if (!r4) { block = 61; continue; }
            r4 = r3[32];
            r4 = r4.current;
            if (r4) { block = 76; continue; }
          case 61:
            r4 = r3[7];
            r2 = false;
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r2]);
            return r1;
          case 76:
            r4 = env;
            r5 = r3[24];
            r4 = r4[0];
            r5.current = r4;
            if (r4) { block = 106; continue; }
            r4 = r3[49];
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, []);
          case 106:
            r4 = r3[37];
            r3 = r4.current;
            r3 = Reflect.apply(r3, r4, []);
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F34793
  function make34793(env) {
    return H.capture(function fn34793() {
      const value = env[17];
      value.current = null;
      const value2 = env[48];
      value2();
      return void 0;
    }, env);
  }

  // F34794
  function make34794(env) {
    return H.capture(function fn34794() {
      const value = env[17];
      value.current = null;
      const value2 = env[48];
      value2();
      return void 0;
    }, env);
  }

  // F34795
  function make34795(env) {
    return H.capture(function fn34795() {
      const value = env[16];
      value.current = null;
      const value2 = env[48];
      value2();
      return void 0;
    }, env);
  }

  // F34796
  function make34796(env) {
    return H.capture(function fn34796() {
      const value = env[13];
      value.current = null;
      const value2 = env[12];
      value2.current = false;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[2];
      const value6 = value3(value5);
      const get_setNativeScrollAnchorEnabled = value6.setNativeScrollAnchorEnabled;
      get_setNativeScrollAnchorEnabled(false);
      return void 0;
    }, env);
  }

  return make2683(void 0);
};
