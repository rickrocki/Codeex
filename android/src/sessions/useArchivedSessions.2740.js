// Metro 2740 · useArchivedSessions
module.exports = function(H) {
  // F2741
  function make2741(env) {
    return H.capture(function module2740(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ARCHIVED_SESSIONS_PAGE_SIZE = void 0;
      exports.useArchivedSessions = make18152(scope);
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
      exports.ARCHIVED_SESSIONS_PAGE_SIZE = 50;
      scope[4] = 50;
      return void 0;
    }, env);
  }

  // F18152 · useArchivedSessions
  function make18152(env) {
    return H.capture(function useArchivedSessions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r6 = env;
      r5 = H.scope(env);
      r8 = arg1;
      r21 = r8.api;
      r5[0] = r21;
      r7 = r8.deviceApis;
      r5[1] = r7;
      r20 = r8.currentDeviceId;
      r5[2] = r20;
      r18 = false;
      r18 = false;
      r18 = false;
      r5[3] = r18;
      r22 = r8.refreshKey;
      r17 = r8.onError;
      r5[4] = r17;
      r8 = r8.t;
      r5[5] = r8;
      r2 = void 0;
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
      r15 = r6[3];
      r9 = r15.useState;
      r8 = [];
      r9 = Reflect.apply(r9, r2, [r8]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r3 = r11 === r2;
      r14 = void 0;
      if (!(r3)) {
        r14 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r1 = r11 === r2;
        r9 = void 0;
        r3 = r1;
        if (!(r1)) {
          r9 = r10;
          r3 = r1;
        }
      }
      r5[6] = r9;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r15.useState;
      r3 = false;
      r9 = Reflect.apply(r8, r2, [r3]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r1 = r11 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r4 = r11 === r2;
        r9 = void 0;
        r1 = r4;
        if (!(r4)) {
          r9 = r10;
          r1 = r4;
        }
      }
      r5[7] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r15.useState;
      r9 = Reflect.apply(r8, r2, [r3]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r12 = r8;
        r4 = r12 === r2;
        r9 = void 0;
        r1 = r4;
        if (!(r4)) {
          r9 = r10;
          r1 = r4;
        }
      }
      r5[8] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r15.useState;
      r9 = Reflect.apply(r8, r2, [r3]);
      r12 = r9;
      r8 = H.begin(r12);
      r9 = r12;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r10 = r8;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r16 = r8;
        r4 = r16 === r2;
        r9 = void 0;
        r1 = r4;
        if (!(r4)) {
          r9 = r12;
          r1 = r4;
        }
      }
      r5[9] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r15.useState;
      r9 = Reflect.apply(r8, r2, [r3]);
      r16 = r9;
      r8 = H.begin(r16);
      r9 = r16;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r9 = r8;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r12;
      }
      r5[10] = r9;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
        r19 = r8;
        r4 = r19 === r2;
        r12 = void 0;
        r1 = r4;
        if (!(r4)) {
          r12 = r16;
          r1 = r4;
        }
      }
      r5[11] = r12;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r15.useState;
      r0 = 0;
      r12 = Reflect.apply(r8, r2, [r0]);
      r16 = r12;
      r8 = H.begin(r16);
      r12 = r16;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r19 = r8;
      r1 = r19 === r2;
      r19 = void 0;
      if (!(r1)) {
        r19 = r12;
      }
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
        r23 = r8;
        r4 = r23 === r2;
        r12 = void 0;
        r1 = r4;
        if (!(r4)) {
          r12 = r16;
          r1 = r4;
        }
      }
      r5[12] = r12;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r15.useState;
      r12 = Reflect.apply(r8, r2, [r3]);
      r23 = r12;
      r8 = H.begin(r23);
      r12 = r23;
      step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
      r12 = r8;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r16;
      }
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r23 = step.value; } else { r8 = r23 = void 0; };
        r24 = r8;
        r4 = r24 === r2;
        r16 = void 0;
        r1 = r4;
        if (!(r4)) {
          r16 = r23;
          r1 = r4;
        }
      }
      r5[13] = r16;
      if (!(r1)) {
        H.close(r8, false);
      }
      r23 = r15.useRef;
      r8 = globalThis;
      r16 = H.globalValue("Map");
      r24 = void 0;
      r27 = r24;
      r16 = Reflect.construct(r16, []);
      r16 = H.isObject(r16) ? r16 : r24;
      r16 = Reflect.apply(r23, r2, [r16]);
      r5[14] = r16;
      r23 = r15.useRef;
      r16 = H.globalValue("Map");
      r24 = void 0;
      r27 = r24;
      r16 = Reflect.construct(r16, []);
      r16 = H.isObject(r16) ? r16 : r24;
      r16 = Reflect.apply(r23, r2, [r16]);
      r5[15] = r16;
      r16 = r15.useRef;
      r8 = H.globalValue("Set");
      r23 = void 0;
      r27 = r23;
      r8 = Reflect.construct(r8, []);
      r8 = H.isObject(r8) ? r8 : r23;
      r8 = Reflect.apply(r16, r2, [r8]);
      r5[16] = r8;
      r8 = r15.useRef;
      r8 = Reflect.apply(r8, r2, [r0]);
      r5[17] = r8;
      r8 = r15.useRef;
      r8 = Reflect.apply(r8, r2, [r3]);
      r5[18] = r8;
      r8 = r15.useRef;
      r1 = null;
      r8 = Reflect.apply(r8, r2, [r1]);
      r5[19] = r8;
      r8 = r15.useRef;
      r8 = Reflect.apply(r8, r2, [r3]);
      r5[20] = r8;
      r16 = r15.useCallback;
      r8 = [];
      r8[0] = r21;
      r8[1] = r20;
      r8[2] = r7;
      r7 = make28747(r5);
      r16 = Reflect.apply(r16, r2, [r7, r8]);
      r5[21] = r16;
      r20 = r15.useCallback;
      r8 = [];
      r7 = make28748(r5);
      r8 = Reflect.apply(r20, r2, [r7, r8]);
      r21 = r15.useCallback;
      r20 = [];
      r20[0] = r9;
      r7 = make28749(r5);
      r7 = Reflect.apply(r21, r2, [r7, r20]);
      r21 = r15.useEffect;
      r20 = [];
      r20[0] = r18;
      r20[1] = r17;
      r20[2] = r22;
      r20[3] = r19;
      r20[4] = r16;
      r19 = make28750(r5);
      r19 = Reflect.apply(r21, r2, [r19, r20]);
      r15 = r15.useCallback;
      r6 = r6[2];
      r6 = r6.default;
      r5 = make28751(r5);
      r6 = Reflect.apply(r6, r2, [r5]);
      r5 = [];
      r5[0] = r18;
      r5[1] = r17;
      r5[2] = r16;
      r6 = Reflect.apply(r15, r2, [r6, r5]);
      r5 = {items: null, hasMore: null, readFailed: null, loading: null, loadingMore: null, refreshing: null, refresh: null, refreshFromUser: null, loadMore: null};
      r5.items = r14;
      r5.hasMore = r13;
      r5.readFailed = r12;
      r5.loading = r11;
      r5.loadingMore = r10;
      r5.refreshing = r9;
      r5.refresh = r8;
      r5.refreshFromUser = r7;
      r5.loadMore = r6;
      return r5;
    }, env);
  }

  // F28747
  function make28747(env) {
    return H.capture(function fn28747() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r5 = r1[1];
            if (!r5) { block = 21; continue; }
            r2 = r5.size;
            r0 = 0;
            if (r2 > r0) { block = 58; continue; }
          case 21:
            r3 = r1[2];
            if (r3) { block = 32; continue; }
            r3 = "";
          case 32:
            r2 = [];
            r2[0] = r3;
            r1 = r1[0];
            r2[1] = r1;
            r1 = [];
            r1[0] = r2;
            block = 85; continue;
          case 58:
            r2 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.from;
            r2 = r5.entries;
            r2 = Reflect.apply(r2, r5, []);
            r1 = Reflect.apply(r3, r4, [r2]);
          case 85:
            return r1;
        }
      }
    }, env);
  }

  // F28748
  function make28748(env) {
    return H.capture(function fn28748() {
      const value = env[12];
      const value2 = make34976(void 0);
      return value(value2);
    }, env);
  }

  // F28749
  function make28749(env) {
    return H.capture(function fn28749() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[20];
      r4 = r3.current;
      if (!(r4)) {
        r4 = r2[10];
        if (!(r4)) {
          r1 = true;
          r3.current = r1;
          r3 = r2[11];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r1]);
          r3 = r2[12];
          r2 = make34977(r0);
          r2 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28750
  function make28750(env) {
    return H.capture(function fn28750() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = env;
      r3 = H.scope(env);
      r5 = r10[17];
      r4 = r5.current;
      r4 = H.inc(r4);
      r5.current = r4;
      r3[0] = r4;
      r4 = r10[20];
      r5 = r4.current;
      r3[1] = r5;
      r1 = false;
      r4.current = r1;
      r4 = r10[18];
      r4.current = r1;
      r6 = r10[8];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r1]);
      r4 = r10[9];
      r4 = Reflect.apply(r4, r0, [r1]);
      r4 = r10[11];
      r7 = Reflect.apply(r4, r0, [r1]);
      r7 = r10[21];
      r8 = Reflect.apply(r7, r0, []);
      r3[2] = r8;
      r9 = env.p;
      r11 = r9[0];
      r7 = r9[1];
      r12 = r7[3];
      r12 = Reflect.apply(r11, r0, [r12]);
      r12 = r12.archivedTargetsKey;
      r13 = Reflect.apply(r12, r0, [r8]);
      r3[3] = r13;
      r7 = r7[3];
      r7 = Reflect.apply(r11, r0, [r7]);
      r12 = r7.shouldHoldArchivedItems;
      r11 = r10[19];
      r7 = r11.current;
      r7 = Reflect.apply(r12, r0, [r7, r13]);
      r3[4] = r7;
      r12 = r10[13];
      r12 = Reflect.apply(r12, r0, [r1]);
      r12 = r10[16];
      r13 = r12.current;
      r12 = r13.clear;
      r12 = Reflect.apply(r12, r13, []);
      if (!(r7)) {
        r2 = null;
        r11.current = r2;
        r11 = r10[14];
        r12 = r11.current;
        r11 = r12.clear;
        r11 = Reflect.apply(r11, r12, []);
        r11 = r10[15];
        r12 = r11.current;
        r11 = r12.clear;
        r11 = Reflect.apply(r11, r12, []);
        r12 = r10[6];
        r11 = [];
        r11 = Reflect.apply(r12, r0, [r11]);
        r11 = r10[7];
        r11 = Reflect.apply(r11, r0, [r1]);
      }
      r10 = r10[3];
      if (!(r10)) {
        return r0;
      }
      r1 = !r7;
      r6 = Reflect.apply(r6, r0, [r1]);
      if (r5) {
        r1 = true;
        r4 = Reflect.apply(r4, r0, [r1]);
      }
      r4 = {offset: 0, limit: null};
      r1 = r9[4];
      r4.limit = r1;
      r3[5] = r4;
      r4 = [];
      r3[6] = r4;
      r4 = make34978(r3);
      r3[7] = r4;
      r4 = globalThis;
      r6 = H.globalValue("Promise");
      r5 = r6.allSettled;
      r7 = r8.map;
      r4 = H.scope(r3);
      r4[0] = r0;
      r9 = r9[2];
      r10 = r9.default;
      r9 = make37806(r4);
      r9 = Reflect.apply(r10, r0, [r9]);
      r4[0] = r9;
      r4 = make37807(r4);
      r4 = Reflect.apply(r7, r8, [r4]);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.then;
      r4 = make34979(r3);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.finally;
      r4 = make34980(r3);
      r4 = Reflect.apply(r5, r6, [r4]);
      r3 = make34981(r3);
      return r3;
    }, env);
  }

  // F28751
  function make28751(env) {
    return H.capture(function fn28751() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34982(scope));
    }, env);
  }

  // F34976
  function make34976(env) {
    return H.capture(function fn34976(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34977
  function make34977(env) {
    return H.capture(function fn34977(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34978 · mergePages
  function make34978(env) {
    return H.capture(function mergePages() {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = make37804(env);
      value(value2);
      const value3 = get_p[7];
      const value4 = env[2];
      const get_some = value4.some;
      const value5 = make37805(get_p);
      const value6 = Reflect.apply(get_some, value4, [value5]);
      value3(value6);
      return void 0;
    }, env);
  }

  // F34979
  function make34979(env) {
    return H.capture(function fn34979(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r7 = void 0;
              r2 = env.p;
              r3 = r2[17];
              r4 = r3.current;
              r3 = r1[0];
              if (!(r4 === r3)) { block = 280; continue; }
              r4 = arg1;
              r3 = [];
              r6 = r4;
              r5 = H.begin(r6);
              r4 = "rejected";
            case 47:
              handler = -1;
              r8 = r6;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 100; continue; }
              handler = 93;
              r7 = r8;
              r8 = r8.status;
              if (!(r8 === r4)) { block = 91; continue; }
              r9 = r3.push;
              r8 = r7;
              r8 = r8.reason;
              r8 = Reflect.apply(r9, r3, [r8]);
            case 91:
              handler = 93;
              block = 47; continue;
            case 93:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 100:
              handler = -1;
              r4 = env.p.p;
              r5 = r4[0];
              r4 = r4[1];
              r6 = r4[3];
              r6 = Reflect.apply(r5, r0, [r6]);
              r6 = r6.archivedFailureToReport;
              r7 = Reflect.apply(r6, r0, [r3]);
              r6 = r1[1];
              if (r6) { block = 153; continue; }
              if (r7 === r0) { block = 211; continue; }
              r6 = r2[4];
              r6 = Reflect.apply(r6, r0, [r7]);
              block = 211; continue;
            case 153:
              handler = -1;
              r4 = r4[4];
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r4.reportRetryResult;
              r7 = r3.length;
              r6 = r2[5];
              r8 = r3.length;
              r3 = "common.retryFailed";
              r4 = 0;
              if (!(r8 === r4)) { block = 196; continue; }
              r3 = "common.retryDone";
            case 196:
              handler = -1;
              r4 = r7 === r4;
              r3 = Reflect.apply(r6, r0, [r3]);
              r3 = Reflect.apply(r5, r0, [r4, r3]);
            case 211:
              handler = -1;
              r6 = r2[13];
              r3 = r1[6];
              r5 = r3.length;
              r4 = 0;
              r5 = r5 === r4;
              if (!r5) { block = 240; continue; }
              r7 = r1[4];
              r5 = !r7;
            case 240:
              handler = -1;
              r5 = Reflect.apply(r6, r0, [r5]);
              r3 = r3.length;
              if (r3 === r4) { block = 278; continue; }
              r3 = r2[19];
              r2 = r1[3];
              r3.current = r2;
              r1 = r1[7];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 278:
              handler = -1;
              return r0;
            case 280:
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

  // F34980
  function make34980(env) {
    return H.capture(function fn34980() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r3 = r2[17];
      r4 = r3.current;
      r3 = env;
      r3 = r3[0];
      if (!(!(r4 === r3))) {
        r3 = r2[8];
        r1 = false;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
        r2 = r2[11];
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34981
  function make34981(env) {
    return H.capture(function fn34981() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r2 = r1[17];
      r3 = r2.current;
      r1 = env;
      r1 = r1[0];
      if (!(!(r3 === r1))) {
        r1 = r2.current;
        r1 = H.inc(r1);
        r2.current = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34982 · ?anon_0_
  function make34982(env) {
    return H.capture(function fn34982() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1288; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = false;
              r11 = void 0;
              r10 = true;
              r9 = globalThis;
              r8 = env.p;
              if (r14 === r7) { block = 1254; continue; }
            case 55:
              handler = 1206;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 910; continue; }
              if (r5 === r14) { block = 849; continue; }
              if (r4 === r14) { block = 104; continue; }
              r14 = r1[4];
              r6 = r14;
              r1[5] = r5;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 104:
              handler = 1206;
              if (r3 === r5) { block = 840; continue; }
              if (r3 === r4) { block = 769; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r14[2] = r0;
              r15 = r15[17];
              r15 = r15.current;
              r14 = r14[0];
              if (!(r15 === r14)) { block = 698; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r16 = [];
              r14[3] = r16;
              r16 = [];
              r14[4] = r16;
              r18 = r14[2];
              r17 = r18.forEach;
              r16 = make37810(r14);
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = r15.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.archivedFailureToReport;
              r15 = r14[4];
              r15 = Reflect.apply(r16, r11, [r15]);
              r14[5] = r15;
              r14 = r14[5];
              if (r14 === r11) { block = 262; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r15 = r15[4];
              r14 = r14[5];
              r14 = Reflect.apply(r15, r11, [r14]);
            case 262:
              handler = 1206;
              r14 = r1[2];
              r15 = r14.p;
              r15 = make37811(r15);
              r14[6] = r15;
              r14 = r14[3];
              r14 = r14.length;
              if (r14 === r13) { block = 602; continue; }
              r14 = r1[2];
              r14 = r14[3];
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 321:
              handler = 1206;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[0] = r14;
              if (r14 === r11) { block = 492; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r1[5] = r4;
              r14[7] = r16;
              r15 = r15[14];
              r19 = r15.current;
              r18 = r19.set;
              r16 = r14[7];
              r17 = r16.deviceId;
              r16 = r15.current;
              r15 = r16.get;
              r14 = r14[7];
              r14 = r14.deviceId;
              r20 = Reflect.apply(r15, r16, [r14]);
              if (r20) { block = 412; continue; }
              r20 = 0;
            case 412:
              handler = 1206;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r14[7];
              r16 = r16.items;
              r16 = r16.length;
              r16 = r20 + r16;
              r16 = Reflect.apply(r18, r19, [r17, r16]);
              r15 = r15[15];
              r17 = r15.current;
              r16 = r17.set;
              r15 = r14[7];
              r15 = r15.deviceId;
              r14 = r14[7];
              r14 = r14.hasMore;
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              r1[5] = r5;
              block = 321; continue;
            case 492:
              handler = 1206;
              r14 = r1[2];
              r15 = r1[3];
              r17 = r15[6];
              r16 = make37812(r14);
              r16 = Reflect.apply(r17, r11, [r16]);
              r15 = r15[7];
              r14 = r14[6];
              r14 = Reflect.apply(r14, r11, []);
              r14 = Reflect.apply(r15, r11, [r14]);
              r1[5] = r13;
              r14 = r1[2];
              r15 = r1[3];
              r15 = r15[17];
              r15 = r15.current;
              r14 = r14[0];
              if (!(r15 === r14)) { block = 583; continue; }
              r14 = r1[3];
              r15 = r14[18];
              r15.current = r12;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r11, [r12]);
            case 583:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 602:
              handler = 1206;
              r14 = r1[2];
              r15 = r1[3];
              r15 = r15[7];
              r14 = r14[6];
              r14 = Reflect.apply(r14, r11, []);
              r14 = Reflect.apply(r15, r11, [r14]);
              r1[5] = r13;
              r14 = r1[2];
              r15 = r1[3];
              r15 = r15[17];
              r15 = r15.current;
              r14 = r14[0];
              if (!(r15 === r14)) { block = 679; continue; }
              r14 = r1[3];
              r15 = r14[18];
              r15.current = r12;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r11, [r12]);
            case 679:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 698:
              handler = 1206;
              r1[5] = r13;
              r14 = r1[2];
              r15 = r1[3];
              r15 = r15[17];
              r15 = r15.current;
              r14 = r14[0];
              if (!(r15 === r14)) { block = 750; continue; }
              r14 = r1[3];
              r15 = r14[18];
              r15.current = r12;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r11, [r12]);
            case 750:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 769:
              handler = 1206;
              r1[5] = r13;
              r14 = r1[2];
              r15 = r1[3];
              r15 = r15[17];
              r15 = r15.current;
              r14 = r14[0];
              if (!(r15 === r14)) { block = 821; continue; }
              r14 = r1[3];
              r15 = r14[18];
              r15.current = r12;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r11, [r12]);
            case 821:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 840:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 849:
              handler = 1206;
              r15 = r1[2];
              r16 = r1[3];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r13;
              r16 = r16[17];
              r16 = r16.current;
              r15 = r15[0];
              if (!(r16 === r15)) { block = 908; continue; }
              r15 = r1[3];
              r16 = r15[18];
              r16.current = r12;
              r15 = r15[9];
              r15 = Reflect.apply(r15, r11, [r12]);
            case 908:
              handler = 1206;
              throw r14;
            case 910:
              handler = 1206;
              if (r3 === r5) { block = 1197; continue; }
              if (r3 === r4) { block = 1178; continue; }
              r1[3] = r8;
              r14 = H.scope(r8);
              r1[2] = r14;
              r14[0] = r11;
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r14[4] = r11;
              r14[5] = r11;
              r14[6] = r11;
              r14[7] = r11;
              r15 = r8[3];
              if (!r15) { block = 1159; continue; }
              r15 = r8[18];
              r15 = r15.current;
              if (r15) { block = 1159; continue; }
              r15 = r8[17];
              r15 = r15.current;
              r14[0] = r15;
              r15 = r8[21];
              r17 = Reflect.apply(r15, r11, []);
              r16 = r17.filter;
              r15 = make37808(r8);
              r18 = Reflect.apply(r16, r17, [r15]);
              r14[1] = r18;
              r14 = r18.length;
              if (r14 === r13) { block = 1131; continue; }
              r14 = r8[18];
              r14.current = r10;
              r14 = r8[9];
              r14 = Reflect.apply(r14, r11, [r10]);
              r1[5] = r5;
              r16 = H.globalValue("Promise");
              r15 = r16.allSettled;
              r17 = r18.map;
              r14 = make37809(r8);
              r14 = Reflect.apply(r14, r11, []);
              r14 = Reflect.apply(r17, r18, [r14]);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 1131:
              handler = 1206;
              r14 = r8[7];
              r14 = Reflect.apply(r14, r11, [r12]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 1159:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 1178:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 1197:
              handler = 1206;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1206:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 1245; continue; }
              if (r5 === r14) { block = 1236; continue; }
              r1[6] = r7;
              block = 55; continue;
            case 1236:
              handler = -1;
              r1[6] = r5;
              block = 55; continue;
            case 1245:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1254:
              handler = -1;
              if (r3 === r5) { block = 1286; continue; }
              if (r3 === r4) { block = 1274; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1274:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1286:
              handler = -1;
              throw r0;
            case 1288:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37804
  function make37804(env) {
    return H.capture(function fn37804(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_flatMap = value.flatMap;
      const value2 = make38698(scope);
      return Reflect.apply(get_flatMap, value, [value2]);
    }, env);
  }

  // F37805
  function make37805(env) {
    return H.capture(function fn37805(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
      r4 = r1;
      r3 = void 0;
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = env;
      r1 = r1[15];
      r2 = r1.current;
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  // F37806
  function make37806(env) {
    return H.capture(function fn37806(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      const value = H.generator(make38699(scope));
      const get_next = value.next;
      Reflect.apply(get_next, value, []);
      return value;
    }, env);
  }

  // F37807
  function make37807(env) {
    return H.capture(function fn37807(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F37808
  function make37808(env) {
    return H.capture(function fn37808(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      r3 = arg1;
      r2 = H.begin(r3);
      step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
      r5 = r2;
      r4 = void 0;
      r0 = r5 === r4;
      if (!(r0)) {
        r4 = r3;
      }
      if (!(r0)) {
        H.close(r2, false);
      }
      r2 = env;
      r3 = r2[15];
      r5 = r3.current;
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r4]);
      r0 = true;
      r0 = r3 === r0;
      if (r0) {
        r2 = r2[16];
        r3 = r2.current;
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F37809
  function make37809(env) {
    return H.capture(function fn37809() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38700(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38701(scope);
    }, env);
  }

  // F37810
  function make37810(env) {
    return H.capture(function fn37810(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = arg1;
      r5 = r2.status;
      r4 = "fulfilled";
      if (!(r5 === r4)) {
        r5 = arg2;
        r7 = r3[4];
        r6 = r7.push;
        r4 = r2.reason;
        r4 = Reflect.apply(r6, r7, [r4]);
        r4 = r3[1];
        r4 = r4[r5];
        r0 = null;
        r1 = r4 == r0;
        r0 = void 0;
        r6 = void 0;
        if (!(r1)) {
          r6 = r4[0];
        }
        if (!(r6 === r0)) {
          r4 = env.p;
          r4 = r4[16];
          r5 = r4.current;
          r4 = r5.add;
          r4 = Reflect.apply(r4, r5, [r6]);
        }
        return r0;
      }
      r4 = r3[3];
      r3 = r4.push;
      r2 = r2.value;
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37811 · moreAvailable
  function make37811(env) {
    return H.capture(function moreAvailable() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[15];
      const get_current = value.current;
      const get_entries = get_current.entries;
      const value2 = Reflect.apply(get_entries, get_current, []);
      const value3 = Reflect.apply(get_from, global_Array, [value2]);
      const get_some = value3.some;
      const value4 = make38702(env);
      return Reflect.apply(get_some, value3, [value4]);
    }, env);
  }

  // F37812
  function make37812(env) {
    return H.capture(function fn37812(arg1) {
      const get_concat = arg1.concat;
      const value = env[3];
      const get_flatMap = value.flatMap;
      const value2 = make38703(void 0);
      const value3 = Reflect.apply(get_flatMap, value, [value2]);
      return Reflect.apply(get_concat, arg1, [value3]);
    }, env);
  }

  // F38698
  function make38698(env) {
    return H.capture(function fn38698(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r1 = arg1;
      r2 = H.begin(r1);
      step = H.next(r2); if (step) { r1 = step.value; } else { r2 = r1 = void 0; };
      r4 = r2;
      r3 = void 0;
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r1;
      }
      r1 = H.scope(null);
      r1[0] = r3;
      if (!(r0)) {
        H.close(r2, false);
      }
      r2 = env.p;
      r4 = r2[6];
      r3 = r4.find;
      r2 = make39125(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r3 = env;
        r4 = r3[0];
        r3 = r4.filter;
        r1 = make39126(r1);
        r1 = Reflect.apply(r3, r4, [r1]);
      } else {
        r1 = r2.items;
      }
      return r1;
    }, env);
  }

  // F38699 · ?anon_0_
  function make38699(env) {
    return H.capture(function fn38699(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 722; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 685; continue; }
              handler = 674;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 462; continue; }
              r5 = 1;
              if (r5 === r7) { block = 368; continue; }
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 340; continue; }
              r9 = r1[3];
              r7 = r1[4];
              r9[2] = r0;
              r8 = {deviceId: null, items: null, hasMore: null};
              r10 = r9[0];
              r8.deviceId = r10;
              r10 = r9[2];
              r12 = r10.items;
              r11 = r12.map;
              r10 = make39127(r9);
              r10 = Reflect.apply(r11, r12, [r10]);
              r8.items = r10;
              r10 = r9[2];
              r10 = r10.hasMore;
              r8.hasMore = r10;
              r9[3] = r8;
              r8 = r7.p.p;
              r8 = r8[17];
              r8 = r8.current;
              r7 = r7.p;
              r7 = r7[0];
              if (!(r8 === r7)) { block = 313; continue; }
              r8 = r1[3];
              r9 = r1[4];
              r7 = r9.p;
              r12 = r7[6];
              r11 = r12.push;
              r10 = r8[3];
              r10 = Reflect.apply(r11, r12, [r10]);
              r9 = r9.p.p;
              r10 = r9[14];
              r13 = r10.current;
              r12 = r13.set;
              r10 = r8[3];
              r11 = r10.deviceId;
              r10 = r8[3];
              r10 = r10.items;
              r10 = r10.length;
              r10 = Reflect.apply(r12, r13, [r11, r10]);
              r9 = r9[15];
              r11 = r9.current;
              r10 = r11.set;
              r9 = r8[3];
              r9 = r9.deviceId;
              r8 = r8[3];
              r8 = r8.hasMore;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r8 = r7[7];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
            case 313:
              handler = 674;
              r7 = r1[3];
              r8 = r7[3];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 340:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 359:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 368:
              handler = 674;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 434; continue; }
              r8 = r1[3];
              r7 = r1[4];
              r9 = r8[1];
              r8 = r9.archivedSessions;
              r7 = r7.p;
              r7 = r7[5];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 434:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 453:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 462:
              handler = 674;
              r5 = 1;
              if (r3 === r5) { block = 665; continue; }
              if (r3 === r4) { block = 646; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[0] = r7;
              r8[1] = r7;
              r10 = r1[0];
              r1[1] = r10;
              r9 = r10;
              r11 = H.begin(r9);
              r1[1] = r9;
              r1[2] = r7;
              r10 = r11;
              step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
              r13 = r10;
              r10 = r13 === r7;
              if (r10) { block = 549; continue; }
              r1[2] = r9;
            case 549:
              handler = 674;
              r9 = r1[2];
              r8[0] = r9;
              r1[2] = r7;
              r9 = r13;
              if (r10) { block = 601; continue; }
              r12 = r1[1];
              r11 = r13;
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r12 = r11 === r7;
              r10 = r12;
              r9 = r11;
              if (r12) { block = 601; continue; }
              r1[2] = r13;
              r10 = r12;
              r9 = r11;
            case 601:
              handler = 674;
              r11 = r1[2];
              r8[1] = r11;
              if (r10) { block = 615; continue; }
              H.close(r9, false);
            case 615:
              handler = 674;
              r8[2] = r7;
              r8[3] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 646:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 665:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 674:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 685:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 720; continue; }
              if (r3 === r4) { block = 708; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 708:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 720:
              handler = -1;
              throw r0;
            case 722:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38700
  function make38700(env) {
    return H.capture(function fn38700(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      const value = H.generator(make39128(scope));
      const get_next = value.next;
      Reflect.apply(get_next, value, []);
      return value;
    }, env);
  }

  // F38701
  function make38701(env) {
    return H.capture(function fn38701(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F38702
  function make38702(env) {
    return H.capture(function fn38702(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r6 = arg1;
      r4 = H.begin(r6);
      r3 = r6;
      step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r3;
      }
      r3 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r7 = r4;
        r2 = r7 === r1;
        r3 = void 0;
        r0 = r2;
        if (!(r2)) {
          r3 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r0 = true;
      r0 = r3 === r0;
      if (r0) {
        r3 = env;
        r3 = r3[16];
        r4 = r3.current;
        r3 = r4.has;
        r3 = Reflect.apply(r3, r4, [r5]);
        r0 = !r3;
      }
      return r0;
    }, env);
  }

  // F38703
  function make38703(env) {
    return H.capture(function fn38703(arg1) {
      return arg1.items;
    }, env);
  }

  // F39125
  function make39125(env) {
    return H.capture(function fn39125(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F39126
  function make39126(env) {
    return H.capture(function fn39126(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.deviceId;
      if (!(r2)) {
        r2 = "";
      }
      r1 = env;
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F39127
  function make39127(env) {
    return H.capture(function fn39127(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = {};
      r5 = r1;
      r4 = r2;
      r3 = H.spread(r5, r4);
      r0 = true;
      H.own(r1, "archived", r0);
      r2 = r2.deviceId;
      if (!(r2)) {
        r3 = env;
        r2 = r3[0];
      }
      if (!(r2)) {
        r2 = void 0;
      }
      H.own(r1, "deviceId", r2);
      return r1;
    }, env);
  }

  // F39128 · ?anon_0_
  function make39128(env) {
    return H.capture(function fn39128(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 611; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 574; continue; }
              handler = 563;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r8 = 0;
              if (r8 === r7) { block = 351; continue; }
              r5 = 1;
              if (r5 === r7) { block = 192; continue; }
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 164; continue; }
              r7 = r1[3];
              r7[3] = r0;
              r9 = {deviceId: null, items: null, hasMore: null};
              r10 = r7[0];
              r9.deviceId = r10;
              r10 = r7[3];
              r12 = r10.items;
              r11 = r12.map;
              r10 = make39262(r7);
              r10 = Reflect.apply(r11, r12, [r10]);
              r9.items = r10;
              r7 = r7[3];
              r7 = r7.hasMore;
              r9.hasMore = r7;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 164:
              handler = 563;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 183:
              handler = 563;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 192:
              handler = 563;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 323; continue; }
              r7 = r1[3];
              r9 = r1[4];
              r9 = r9.p;
              r9 = r9[14];
              r10 = r9.current;
              r9 = r10.get;
              r7 = r7[0];
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 243; continue; }
              r7 = 0;
            case 243:
              handler = 563;
              r11 = r1[3];
              r10 = r1[4];
              r11[2] = r7;
              r9 = r11[1];
              r8 = r9.archivedSessions;
              r7 = {offset: null, limit: null};
              r11 = r11[2];
              r7.offset = r11;
              r10 = r10.p.p;
              r10 = r10[4];
              r7.limit = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 323:
              handler = 563;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 342:
              handler = 563;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 351:
              handler = 563;
              r5 = 1;
              if (r3 === r5) { block = 554; continue; }
              if (r3 === r4) { block = 535; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[0] = r7;
              r8[1] = r7;
              r10 = r1[0];
              r1[1] = r10;
              r9 = r10;
              r11 = H.begin(r9);
              r1[1] = r9;
              r1[2] = r7;
              r10 = r11;
              step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
              r13 = r10;
              r10 = r13 === r7;
              if (r10) { block = 438; continue; }
              r1[2] = r9;
            case 438:
              handler = 563;
              r9 = r1[2];
              r8[0] = r9;
              r1[2] = r7;
              r9 = r13;
              if (r10) { block = 490; continue; }
              r12 = r1[1];
              r11 = r13;
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r12 = r11 === r7;
              r10 = r12;
              r9 = r11;
              if (r12) { block = 490; continue; }
              r1[2] = r13;
              r10 = r12;
              r9 = r11;
            case 490:
              handler = 563;
              r11 = r1[2];
              r8[1] = r11;
              if (r10) { block = 504; continue; }
              H.close(r9, false);
            case 504:
              handler = 563;
              r8[2] = r7;
              r8[3] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 535:
              handler = 563;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 554:
              handler = 563;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 563:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 574:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 609; continue; }
              if (r3 === r4) { block = 597; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 597:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 609:
              handler = -1;
              throw r0;
            case 611:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39262
  function make39262(env) {
    return H.capture(function fn39262(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = {};
      r5 = r1;
      r4 = r2;
      r3 = H.spread(r5, r4);
      r0 = true;
      H.own(r1, "archived", r0);
      r2 = r2.deviceId;
      if (!(r2)) {
        r3 = env;
        r2 = r3[0];
      }
      if (!(r2)) {
        r2 = void 0;
      }
      H.own(r1, "deviceId", r2);
      return r1;
    }, env);
  }

  return make2741(void 0);
};
