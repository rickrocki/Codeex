// Metro 2737 · useSessionsPoll
module.exports = function(H) {
  // F2738
  function make2738(env) {
    return H.capture(function module2737(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSessionsPoll = make18146(scope);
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

  // F18146 · useSessionsPoll
  function make18146(env) {
    return H.capture(function useSessionsPoll(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r6 = H.scope(env);
      r8 = arg1;
      r6[0] = r8;
      r12 = arguments[1];
      r1 = void 0;
      if (!(!(r12 === r1))) {
        r12 = 0;
      }
      r6[1] = r12;
      r15 = arguments[2];
      if (!(!(r15 === r1))) {
        r15 = true;
      }
      r6[2] = r15;
      r7 = arguments[3];
      r6[3] = r7;
      r7 = arguments[4];
      if (!(!(r7 === r1))) {
        r7 = {};
      }
      r11 = env;
      r6[4] = r1;
      r6[5] = r1;
      r6[6] = r1;
      r6[7] = r1;
      r6[8] = r1;
      r6[9] = r1;
      r6[10] = r1;
      r6[11] = r1;
      r6[12] = r1;
      r6[13] = r1;
      r7 = r7.decorateRows;
      r4 = false;
      r5 = r7 !== r4;
      r6[4] = r5;
      r10 = r11[3];
      r13 = r10.useMemo;
      r9 = [];
      r9[0] = r8;
      r7 = make28736(r6);
      r7 = Reflect.apply(r13, r1, [r7, r9]);
      r6[5] = r7;
      r13 = r10.useState;
      r9 = r7.getSnapshot;
      r9 = Reflect.apply(r9, r7, []);
      r13 = Reflect.apply(r13, r1, [r9]);
      r16 = r13;
      r9 = H.begin(r16);
      r13 = r16;
      step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
      r13 = r9;
      r2 = r13 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r14;
      }
      r6[6] = r13;
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
        r17 = r9;
        r3 = r17 === r1;
        r14 = void 0;
        r2 = r3;
        if (!(r3)) {
          r14 = r16;
          r2 = r3;
        }
      }
      r6[7] = r14;
      if (!(r2)) {
        H.close(r9, false);
      }
      r14 = r10.useState;
      r9 = make28737(r6);
      r9 = Reflect.apply(r14, r1, [r9]);
      r17 = r9;
      r14 = H.begin(r17);
      r9 = r17;
      step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
      r9 = r14;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r16;
      }
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
        r18 = r14;
        r3 = r18 === r1;
        r16 = void 0;
        r2 = r3;
        if (!(r3)) {
          r16 = r17;
          r2 = r3;
        }
      }
      r6[8] = r16;
      if (!(r2)) {
        H.close(r14, false);
      }
      r14 = r10.useState;
      r14 = Reflect.apply(r14, r1, [r4]);
      r18 = r14;
      r16 = H.begin(r18);
      r14 = r18;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r14 = r16;
      r2 = r14 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r17;
      }
      r17 = void 0;
      if (!(r2)) {
        step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
        r19 = r16;
        r3 = r19 === r1;
        r17 = void 0;
        r2 = r3;
        if (!(r3)) {
          r17 = r18;
          r2 = r3;
        }
      }
      r6[9] = r17;
      if (!(r2)) {
        H.close(r16, false);
      }
      r17 = r10.useEffect;
      r16 = [];
      r16[0] = r15;
      r16[1] = r7;
      r15 = make28738(r6);
      r15 = Reflect.apply(r17, r1, [r15, r16]);
      r15 = r10.useRef;
      r2 = null;
      r15 = Reflect.apply(r15, r1, [r2]);
      r6[10] = r15;
      r16 = r10.useEffect;
      r15 = [];
      r15[0] = r7;
      r15[1] = r12;
      r12 = make28739(r6);
      r12 = Reflect.apply(r16, r1, [r12, r15]);
      r17 = r11[0];
      r16 = r11[1];
      r12 = r16[4];
      r12 = Reflect.apply(r17, r1, [r12]);
      r12 = r12.useRetryFeedback;
      r12 = Reflect.apply(r12, r1, [r7]);
      r15 = r12.pending;
      r20 = r12.run;
      r6[11] = r20;
      r19 = r10.useCallback;
      r11 = r11[2];
      r18 = r11.default;
      r12 = make28740(r6);
      r18 = Reflect.apply(r18, r1, [r12]);
      r12 = [];
      r12[0] = r7;
      r12[1] = r20;
      r12 = Reflect.apply(r19, r1, [r18, r12]);
      r18 = r10.useRef;
      r18 = Reflect.apply(r18, r1, [r4]);
      r6[12] = r18;
      r19 = r10.useCallback;
      r18 = r11.default;
      r11 = make28741(r6);
      r18 = Reflect.apply(r18, r1, [r11]);
      r11 = [];
      r11[0] = r7;
      r11 = Reflect.apply(r19, r1, [r18, r11]);
      r16 = r16[6];
      r16 = Reflect.apply(r17, r1, [r16]);
      r16 = r16.useSessionReadRevision;
      r8 = r8.session;
      r8 = Reflect.apply(r16, r1, [r8]);
      r16 = r10.useRef;
      r16 = Reflect.apply(r16, r1, [r1]);
      r6[13] = r16;
      r18 = r10.useMemo;
      r16 = r13.items;
      r17 = [];
      r17[0] = r16;
      r17[1] = r7;
      r17[2] = r8;
      r17[3] = r5;
      r16 = make28742(r6);
      r16 = Reflect.apply(r18, r1, [r16, r17]);
      r17 = r10.useCallback;
      r10 = [];
      r10[0] = r7;
      r6 = make28743(r6);
      r10 = Reflect.apply(r17, r1, [r6, r10]);
      r6 = {items: null, workspaces: null, loading: null, refreshing: null, error: null, revision: null, degraded: null, load: null, refresh: null, setError: null, markSessionReadOptimistic: null, markSessionRead: null, setSessionRunningOptimistic: null, decorationRevision: null, readRevision: null, decorateSession: null};
      r6.items = r16;
      r16 = r13.workspaces;
      r6.workspaces = r16;
      r16 = r13.loading;
      r6.loading = r16;
      if (!(r14)) {
        r14 = r15;
      }
      r6.refreshing = r14;
      r14 = r13.error;
      r6.error = r14;
      r14 = r13.revision;
      r6.revision = r14;
      r13 = r13.degraded;
      r6.degraded = r13;
      r6.load = r12;
      r6.refresh = r11;
      r6.setError = r10;
      r10 = r7.markSessionReadOptimistic;
      r6.markSessionReadOptimistic = r10;
      r10 = r7.markSessionRead;
      r6.markSessionRead = r10;
      r10 = r7.setSessionRunningOptimistic;
      r6.setSessionRunningOptimistic = r10;
      r6.decorationRevision = r9;
      r6.readRevision = r8;
      r7 = r7.decorateSession;
      r6.decorateSession = r7;
      return r6;
    }, env);
  }

  // F28736
  function make28736(env) {
    return H.capture(function fn28736() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_getSessionStore = value4.getSessionStore;
      const value5 = env[0];
      return get_getSessionStore(value5);
    }, env);
  }

  // F28737
  function make28737(env) {
    return H.capture(function fn28737() {
      const value = env[5];
      const get_getDecorationRevision = value.getDecorationRevision;
      return Reflect.apply(get_getDecorationRevision, value, []);
    }, env);
  }

  // F28738
  function make28738(env) {
    return H.capture(function fn28738() {
      const scope = H.scope(env);
      const value = env[7];
      const value2 = env[5];
      const get_getSnapshot = value2.getSnapshot;
      const value3 = Reflect.apply(get_getSnapshot, value2, []);
      value(value3);
      const value4 = env[8];
      const get_getDecorationRevision = value2.getDecorationRevision;
      const value5 = Reflect.apply(get_getDecorationRevision, value2, []);
      value4(value5);
      const get_subscribe = value2.subscribe;
      const value6 = make34970(env);
      const value7 = Reflect.apply(get_subscribe, value2, [value6]);
      scope[0] = value7;
      const get_connect = value2.connect;
      const value8 = env[2];
      const value9 = Reflect.apply(get_connect, value2, [value8]);
      scope[1] = value9;
      return make34971(scope);
    }, env);
  }

  // F28739
  function make28739(env) {
    return H.capture(function fn28739() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[10];
      r1 = r2.current;
      if (r1) {
        r5 = r1.store;
        r4 = r3[5];
        if (!(!(r5 === r4))) {
          r1 = r1.value;
          r5 = r3[1];
          if (!(r1 === r5)) {
            r1 = {store: null, value: null};
            r1.store = r4;
            r1.value = r5;
            r2.current = r1;
            r1 = r4.refreshAfterWrite;
            r1 = Reflect.apply(r1, r4, []);
            r0 = void 0;
            return r0;
          }
          r0 = void 0;
          return r0;
        }
      }
      r1 = {store: null, value: null};
      r4 = r3[5];
      r1.store = r4;
      r3 = r3[1];
      r1.value = r3;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28740
  function make28740(env) {
    return H.capture(function fn28740() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make34972(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F28741
  function make28741(env) {
    return H.capture(function fn28741(options) {
      const scope = H.scope(env);
      scope.successText = options?.successText;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34973(scope));
    }, env);
  }

  // F28742
  function make28742(env) {
    return H.capture(function fn28742() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[4];
      if (!(r0)) {
        r2 = r1[6];
        r2 = r2.items;
        return r2;
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[7];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.reuseRows;
      r2 = r1[13];
      r3 = r2.current;
      r5 = r1[6];
      r6 = r5.items;
      r5 = r6.map;
      r1 = make34974(r1);
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = Reflect.apply(r4, r0, [r3, r1]);
      r2.current = r1;
      return r1;
    }, env);
  }

  // F28743
  function make28743(env) {
    return H.capture(function fn28743(arg1) {
      const value = env[5];
      const get_setError = value.setError;
      return Reflect.apply(get_setError, value, [arg1]);
    }, env);
  }

  // F34970
  function make34970(env) {
    return H.capture(function fn34970() {
      const value = env[8];
      const value2 = env[5];
      const get_getDecorationRevision = value2.getDecorationRevision;
      const value3 = Reflect.apply(get_getDecorationRevision, value2, []);
      value(value3);
      const value4 = env[7];
      const value5 = make37802(env);
      value4(value5);
      return void 0;
    }, env);
  }

  // F34971
  function make34971(env) {
    return H.capture(function fn34971() {
      const value = env[0];
      value();
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  // F34972 · ?anon_0_
  function make34972(env) {
    return H.capture(function fn34972() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 484; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 447; continue; }
              handler = 436;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 336; continue; }
              r5 = 1;
              if (r5 === r7) { block = 180; continue; }
              if (r4 === r7) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 97:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 116:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 125:
              handler = 436;
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 152; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 152:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 171:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 180:
              handler = 436;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 308; continue; }
              r8 = r1[1];
              r9 = r8[0];
              r7 = r1[2];
              if (r9) { block = 267; continue; }
              r10 = r7[11];
              r9 = r7.p;
              r9 = r9[2];
              r11 = r9.default;
              r9 = void 0;
              r8 = make37803(r8);
              r8 = Reflect.apply(r11, r9, [r8]);
              r9 = Reflect.apply(r10, r9, [r8]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 267:
              handler = 436;
              r8 = r7[5];
              r7 = r8.refreshAfterWrite;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 308:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 327:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 336:
              handler = 436;
              r5 = 1;
              if (r3 === r5) { block = 427; continue; }
              if (r3 === r4) { block = 408; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(r7);
              r1[1] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 381; continue; }
              r7 = false;
            case 381:
              handler = 436;
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 408:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 427:
              handler = 436;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 436:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 447:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 482; continue; }
              if (r3 === r4) { block = 470; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 470:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 482:
              handler = -1;
              throw r0;
            case 484:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34973 · ?anon_0_
  function make34973(env) {
    return H.capture(function fn34973() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 664; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = env.p;
              r10 = false;
              r9 = "common.retryFailed";
              r8 = "settled";
              if (r15 === r7) { block = 630; continue; }
            case 61:
              handler = 582;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 430; continue; }
              if (r5 === r15) { block = 394; continue; }
              if (r4 === r15) { block = 298; continue; }
              if (r3 === r5) { block = 289; continue; }
              if (r3 === r4) { block = 243; continue; }
              r15 = r1[0];
              r16 = r1[1];
              r18 = r16[5];
              r17 = r18.getSnapshot;
              r17 = Reflect.apply(r17, r18, []);
              r15[0] = r17;
              r16 = r16.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r16.reportRetryResult;
              r15 = r15[0];
              r15 = r15.error;
              r16 = !r15;
              if (r15) { block = 192; continue; }
              r15 = r1[0];
              r15 = r15[0];
              r15 = r15.degraded;
              r16 = !r15;
            case 192:
              handler = 582;
              if (!r16) { block = 213; continue; }
              r15 = r1[0];
              r15 = r15[0];
              r15 = r15.drawerSyncState;
              r16 = r15 === r8;
            case 213:
              handler = 582;
              r15 = r1[0];
              r15 = r15[0];
              r15 = r15.error;
              if (r15) { block = 231; continue; }
              r15 = void 0;
            case 231:
              handler = 582;
              r15 = Reflect.apply(r17, r12, [r16, r16 ? env.successText : r15]);
              r1[3] = r5;
              block = 348; continue;
            case 243:
              handler = 582;
              r1[3] = r14;
              r15 = r1[1];
              r16 = r15[12];
              r16.current = r10;
              r15 = r15[9];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 289:
              handler = 582;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 298:
              handler = 582;
              r15 = r1[1];
              r1[3] = r5;
              r16 = r15.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.reportRetryResult;
              r15 = r15[3];
              r15 = Reflect.apply(r15, r12, [r9]);
              r15 = Reflect.apply(r16, r12, [r10, r15]);
            case 348:
              handler = 582;
              r1[3] = r14;
              r15 = r1[1];
              r16 = r15[12];
              r16.current = r10;
              r15 = r15[9];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 394:
              handler = 582;
              r16 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r17 = r16[12];
              r17.current = r10;
              r16 = r16[9];
              r16 = Reflect.apply(r16, r12, [r10]);
              throw r15;
            case 430:
              handler = 582;
              if (r3 === r5) { block = 573; continue; }
              if (r3 === r4) { block = 554; continue; }
              r1[1] = r11;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r15 = r11[12];
              r15 = r15.current;
              if (r15) { block = 535; continue; }
              r15 = r11[12];
              r15.current = r13;
              r15 = r11[9];
              r15 = Reflect.apply(r15, r12, [r13]);
              r1[3] = r4;
              r16 = r11[5];
              r15 = r16.refreshFromUser;
              r16 = Reflect.apply(r15, r16, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 535:
              handler = 582;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 554:
              handler = 582;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 573:
              handler = 582;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 582:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 621; continue; }
              if (r5 === r15) { block = 612; continue; }
              r1[4] = r4;
              block = 61; continue;
            case 612:
              handler = -1;
              r1[4] = r5;
              block = 61; continue;
            case 621:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 630:
              handler = -1;
              if (r3 === r5) { block = 662; continue; }
              if (r3 === r4) { block = 650; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 650:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 662:
              handler = -1;
              throw r0;
            case 664:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34974
  function make34974(env) {
    return H.capture(function fn34974(arg1) {
      const value = env[5];
      const get_decorateSession = value.decorateSession;
      return Reflect.apply(get_decorateSession, value, [arg1]);
    }, env);
  }

  // F37802
  function make37802(env) {
    return H.capture(function fn37802(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = env;
      r4 = r2[5];
      r2 = r4.getSnapshot;
      r2 = Reflect.apply(r2, r4, []);
      r5 = r3.items;
      r4 = r2.items;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.workspaces;
        r4 = r2.workspaces;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.loading;
        r4 = r2.loading;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.error;
        r4 = r2.error;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.degraded;
        r4 = r2.degraded;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.revision;
        r4 = r2.revision;
        r0 = r5 === r4;
      }
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F37803
  function make37803(env) {
    return H.capture(function fn37803() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38697(scope));
    }, env);
  }

  // F38697 · ?anon_0_
  function make38697(env) {
    return H.capture(function fn38697() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 369; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 332; continue; }
              handler = 321;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 207; continue; }
              r5 = 1;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[5];
              r7 = r8.getSnapshot;
              r7 = Reflect.apply(r7, r8, []);
              r5[0] = r7;
              r5 = r5[0];
              r5 = r5.error;
              r7 = !r5;
              if (r5) { block = 135; continue; }
              r5 = r1[0];
              r5 = r5[0];
              r5 = r5.degraded;
              r7 = !r5;
            case 135:
              handler = 321;
              if (!r7) { block = 160; continue; }
              r5 = r1[0];
              r5 = r5[0];
              r8 = r5.drawerSyncState;
              r5 = "settled";
              r7 = r8 === r5;
            case 160:
              handler = 321;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 179:
              handler = 321;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 198:
              handler = 321;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 207:
              handler = 321;
              r5 = 1;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r10 = r7[5];
              r9 = r10.refresh;
              r8 = true;
              r7 = false;
              r7 = Reflect.apply(r9, r10, [r7, r8, r8]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 293:
              handler = 321;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 312:
              handler = 321;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 321:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 332:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 355; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 355:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 367:
              handler = -1;
              throw r0;
            case 369:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2738(void 0);
};
