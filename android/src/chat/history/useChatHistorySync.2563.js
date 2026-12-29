// Metro 2563 · useChatHistorySync
module.exports = function(H) {
  // F2564
  function make2564(env) {
    return H.capture(function module2563(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatHistorySync = make17453(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17453 · useChatHistorySync
  function make17453(env) {
    return H.capture(function useChatHistorySync(arg1) {
      const scope = H.scope(env);
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(true);
      scope[0] = value2;
      const get_useEffect = value.useEffect;
      const value3 = [];
      const value4 = make27867(scope);
      get_useEffect(value4, value3);
      const get_sessionId = arg1.sessionId;
      scope[1] = get_sessionId;
      const get_setMessages = arg1.setMessages;
      scope[2] = get_setMessages;
      const get_setPresentedByTurn = arg1.setPresentedByTurn;
      scope[3] = get_setPresentedByTurn;
      const get_setHistorySettled = arg1.setHistorySettled;
      scope[4] = get_setHistorySettled;
      const get_setContentSettled = arg1.setContentSettled;
      scope[5] = get_setContentSettled;
      const get_contentSettledRef = arg1.contentSettledRef;
      scope[6] = get_contentSettledRef;
      const get_cacheHydratedRef = arg1.cacheHydratedRef;
      scope[7] = get_cacheHydratedRef;
      const get_hydratedSessionRef = arg1.hydratedSessionRef;
      scope[8] = get_hydratedSessionRef;
      const get_messageSeqRef = arg1.messageSeqRef;
      scope[9] = get_messageSeqRef;
      const get_receivedSeqRef = arg1.receivedSeqRef;
      scope[10] = get_receivedSeqRef;
      const get_historyReadyRef = arg1.historyReadyRef;
      scope[11] = get_historyReadyRef;
      const get_bufferedEventsRef = arg1.bufferedEventsRef;
      scope[12] = get_bufferedEventsRef;
      const get_handleEvent = arg1.handleEvent;
      scope[13] = get_handleEvent;
      const get_useCallback = value.useCallback;
      const value5 = [];
      value5[0] = get_contentSettledRef;
      value5[1] = get_setContentSettled;
      const value6 = make27868(scope);
      const value7 = get_useCallback(value6, value5);
      scope[14] = value7;
      const get_useRef2 = value.useRef;
      const value8 = get_useRef2(true);
      scope[15] = value8;
      const get_useCallback2 = value.useCallback;
      const value9 = [];
      value9[0] = value7;
      value9[1] = get_setHistorySettled;
      value9[2] = get_setMessages;
      value9[3] = get_setPresentedByTurn;
      const value10 = make27869(scope);
      const value11 = get_useCallback2(value10, value9);
      const get_useCallback3 = value.useCallback;
      const value12 = [];
      value12[0] = get_bufferedEventsRef;
      value12[1] = get_cacheHydratedRef;
      value12[2] = get_handleEvent;
      value12[3] = get_hydratedSessionRef;
      value12[4] = get_historyReadyRef;
      value12[5] = get_messageSeqRef;
      value12[6] = get_receivedSeqRef;
      value12[7] = get_sessionId;
      const value13 = make27870(scope);
      const value14 = get_useCallback3(value13, value12);
      const value15 = {installHistory: null, releaseHistoryBarrier: null, settleContent: null};
      value15.installHistory = value11;
      value15.releaseHistoryBarrier = value14;
      value15.settleContent = value7;
      return value15;
    }, env);
  }

  // F27867
  function make27867(env) {
    return H.capture(function fn27867() {
      return make34498(env);
    }, env);
  }

  // F27868
  function make27868(env) {
    return H.capture(function fn27868() {
      const value = env[6];
      value.current = true;
      const value2 = env[5];
      value2(true);
      return void 0;
    }, env);
  }

  // F27869
  function make27869(env) {
    return H.capture(function fn27869(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r9 = arg1;
            r4[0] = r9;
            r8 = arg2;
            r4[1] = r8;
            r5 = arguments[2];
            r2 = void 0;
            if (!(r5 === r2)) { block = 40; continue; }
            r6 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.MAX_SAFE_INTEGER;
          case 40:
            r4[2] = r5;
            r5 = arguments[3];
            if (!(r5 === r2)) { block = 53; continue; }
            r5 = true;
          case 53:
            r4[3] = r5;
            r6 = arguments[4];
            r4[4] = r6;
            r6 = arguments[5];
            r4[5] = r6;
            r6 = env.p;
            r7 = r6[0];
            r6 = r6[1];
            r10 = r6[1];
            r10 = Reflect.apply(r7, r2, [r10]);
            r11 = r10.traceMark;
            r10 = r9.length;
            r0 = 0;
            if (!r8) { block = 110; continue; }
            r0 = 1;
          case 110:
            r9 = "history:install";
            r9 = Reflect.apply(r11, r2, [r9, r10, r0]);
            r4 = make34499(r4);
            if (!r8) { block = 149; continue; }
            if (!r5) { block = 149; continue; }
            r5 = env;
            r5 = r5[15];
            r8 = r5.current;
            if (r8) { block = 171; continue; }
          case 149:
            r6 = r6[4];
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.runBackgroundUpdate;
            r6 = Reflect.apply(r6, r2, [r4]);
            return r2;
          case 171:
            r3 = false;
            r5.current = r3;
            r3 = Reflect.apply(r4, r2, []);
            return r2;
        }
      }
    }, env);
  }

  // F27870
  function make27870(env) {
    return H.capture(function fn27870(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = false;
      }
      r4 = env;
      r2 = arg1;
      r3 = r4[7];
      r1 = true;
      r3.current = r1;
      r5 = r4[8];
      r3 = r4[1];
      r5.current = r3;
      r5 = globalThis;
      r7 = H.globalValue("Number");
      r3 = r7.isSafeInteger;
      r3 = Reflect.apply(r3, r7, [r2]);
      r8 = 0;
      if (r3) {
        r8 = r2;
      }
      r3 = r4[9];
      r2 = r8;
      if (!(r6)) {
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r5 = r3.current;
        r2 = Reflect.apply(r6, r7, [r5, r8]);
      }
      r3.current = r2;
      r5 = r4[11];
      r5.current = r1;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[5];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.replayBufferedFrames;
      r2 = {bufferedRef: null, receivedSeqRef: null, historyReadyRef: null, apply: null, isStale: null};
      r6 = r4[12];
      r2.bufferedRef = r6;
      r6 = r4[10];
      r2.receivedSeqRef = r6;
      r2.historyReadyRef = r5;
      r5 = make34500(r4);
      r2.apply = r5;
      r4 = make34501(r4);
      r2.isStale = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F34498
  function make34498(env) {
    return H.capture(function fn34498() {
      const value = env[0];
      value.current = false;
      return void 0;
    }, env);
  }

  // F34499 · apply
  function make34499(env) {
    return H.capture(function apply() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = H.scope(env);
      r5 = env.p.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[2];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.presentedFromMessages;
      r5 = r4[0];
      r5 = Reflect.apply(r6, r1, [r5]);
      r3[0] = r5;
      r5 = r5.size;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r5 = env.p;
        r5 = r5[3];
        r3 = make37632(r3);
        r3 = Reflect.apply(r5, r1, [r3]);
      }
      r5 = r4[1];
      r3 = env.p;
      r6 = r3[2];
      if (!(r5)) {
        r5 = make37633(r4);
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r4[3];
        if (r5) {
          r5 = r3[14];
          r5 = Reflect.apply(r5, r1, []);
        }
        return r1;
      }
      r5 = make37634(r4);
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r4[4];
      r2 = null;
      r2 = r6 == r2;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6.length;
      }
      if (r5) {
        r6 = r3[2];
        r5 = make37635(r4);
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r5 = r3[4];
      r2 = true;
      r5 = Reflect.apply(r5, r1, [r2]);
      r4 = r4[3];
      if (r4) {
        r3 = r3[14];
        r3 = Reflect.apply(r3, r1, []);
      }
      return r1;
    }, env);
  }

  // F34500 · apply
  function make34500(env) {
    return H.capture(function apply(arg1) {
      const value = env[13];
      return value(arg1);
    }, env);
  }

  // F34501 · isStale
  function make34501(env) {
    return H.capture(function isStale() {
      const value = env[0];
      const get_current = value.current;
      return !get_current;
    }, env);
  }

  // F37632
  function make37632(env) {
    return H.capture(function fn37632(arg1) {
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_mergePresented = value5.mergePresented;
      const value6 = env[0];
      return get_mergePresented(arg1, value6);
    }, env);
  }

  // F37633
  function make37633(env) {
    return H.capture(function fn37633(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p.p;
              r6 = r0[0];
              r3 = r0[1];
              r0 = r3[1];
              r5 = void 0;
              r0 = Reflect.apply(r6, r5, [r0]);
              r0 = r0.beginActionWork;
              r4 = Reflect.apply(r0, r5, []);
              handler = 129;
              r9 = arg1;
              r0 = r3[3];
              r0 = Reflect.apply(r6, r5, [r0]);
              r8 = r0.applyToolResultPatches;
              r0 = r3[3];
              r0 = Reflect.apply(r6, r5, [r0]);
              r7 = r0.upsertMessagesMany;
              r0 = r1[0];
              r2 = r0;
              r7 = Reflect.apply(r7, r5, [r9, r0]);
              r0 = r1[4];
              r0 = Reflect.apply(r8, r5, [r7, r0]);
              handler = -1;
              r7 = r3[1];
              r7 = Reflect.apply(r6, r5, [r7]);
              r9 = r7.endActionWork;
              r7 = r2;
              r8 = r7.length;
              r7 = "history:incremental";
              r7 = Reflect.apply(r9, r5, [r7, r4, r8]);
              return r0;
            case 129:
              handler = -1;
              r0 = caught;
              r3 = r3[1];
              r3 = Reflect.apply(r6, r5, [r3]);
              r3 = r3.endActionWork;
              r1 = r1[0];
              r2 = r1;
              r2 = r1.length;
              r1 = "history:incremental";
              r1 = Reflect.apply(r3, r5, [r1, r4, r2]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37634
  function make37634(env) {
    return H.capture(function fn37634(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p.p;
              r6 = r0[0];
              r3 = r0[1];
              r0 = r3[1];
              r5 = void 0;
              r0 = Reflect.apply(r6, r5, [r0]);
              r0 = r0.beginActionWork;
              r4 = Reflect.apply(r0, r5, []);
              handler = 118;
              r10 = arg1;
              r0 = r3[3];
              r0 = Reflect.apply(r6, r5, [r0]);
              r9 = r0.mergeAuthoritativeHistory;
              r8 = r1[0];
              r2 = r8;
              r12 = r1[2];
              r11 = r1[5];
              r15 = void 0;
              r14 = r10;
              r13 = r8;
              r0 = Reflect.apply(r9, r15, [r14, r13, r12, r11]);
              handler = -1;
              r7 = r3[1];
              r7 = Reflect.apply(r6, r5, [r7]);
              r9 = r7.endActionWork;
              r7 = r2;
              r8 = r7.length;
              r7 = "history:authoritative";
              r7 = Reflect.apply(r9, r5, [r7, r4, r8]);
              return r0;
            case 118:
              handler = -1;
              r0 = caught;
              r3 = r3[1];
              r3 = Reflect.apply(r6, r5, [r3]);
              r3 = r3.endActionWork;
              r1 = r1[0];
              r2 = r1;
              r2 = r1.length;
              r1 = "history:authoritative";
              r1 = Reflect.apply(r3, r5, [r1, r4, r2]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37635
  function make37635(env) {
    return H.capture(function fn37635(arg1) {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_applyToolResultPatches = value5.applyToolResultPatches;
      const value6 = env[4];
      return get_applyToolResultPatches(arg1, value6);
    }, env);
  }

  return make2564(void 0);
};
