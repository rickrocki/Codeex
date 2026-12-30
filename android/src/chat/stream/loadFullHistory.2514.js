// Metro 2514 · loadFullHistory
module.exports = function(H) {
  // F2515
  function make2515(env) {
    return H.capture(function module2514(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make17197(scope);
      scope[8] = make17198(scope);
      const fn_loadFullHistory = make17199(scope);
      scope[9] = fn_loadFullHistory;
      scope[10] = make17200(scope);
      const fn_loadEntryHistory = make17201(scope);
      scope[11] = fn_loadEntryHistory;
      scope[12] = make17202(scope);
      scope[16] = make17208(scope);
      scope[17] = make17209(scope);
      scope[18] = make17210(scope);
      scope[19] = make17211(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.INITIAL_HISTORY_ERROR_GRACE_MS = void 0;
      exports.abortSessionHistory = make17212(scope);
      exports.entryWindowHasSnapshot = make17204(scope);
      exports.hasLocalContent = make17207(scope);
      exports.initialConversationWindow = make17205(scope);
      exports.initialMessageWindow = make17203(scope);
      exports.loadEntryHistory = fn_loadEntryHistory;
      exports.loadFullHistory = fn_loadFullHistory;
      exports.mountChatHistory = make17213(scope);
      exports.rememberLocalSession = make17206(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.INITIAL_HISTORY_ERROR_GRACE_MS = 12000;
      scope[3] = 12000;
      scope[4] = 1500;
      scope[5] = 200;
      scope[6] = 500;
      scope[13] = false;
      scope[14] = 5;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[15] = value6;
      const global_Map2 = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[20] = value8;
      return void 0;
    }, env);
  }

  // F17197 · fetchFirstMessages
  function make17197(env) {
    return H.capture(function fetchFirstMessages(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F17198 · _fetchFirstMessages
  function make17198(env) {
    return H.capture(function _fetchFirstMessages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27662(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F17199 · loadFullHistory
  function make17199(env) {
    return H.capture(function loadFullHistory(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F17200 · _loadFullHistory
  function make17200(env) {
    return H.capture(function _loadFullHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27663(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F17201 · loadEntryHistory
  function make17201(env) {
    return H.capture(function loadEntryHistory(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F17202 · _loadEntryHistory
  function make17202(env) {
    return H.capture(function _loadEntryHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27664(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F17203 · initialMessageWindow
  function make17203(env) {
    return H.capture(function initialMessageWindow() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_tierLimits = value4.tierLimits;
      const value5 = value2[6];
      const value6 = value(value5);
      const get_deviceTier = value6.deviceTier;
      const value7 = get_deviceTier();
      const value8 = get_tierLimits(value7);
      return value8.initialWindow;
    }, env);
  }

  // F17204 · entryWindowHasSnapshot
  function make17204(env) {
    return H.capture(function entryWindowHasSnapshot() {
      return env[13];
    }, env);
  }

  // F17205 · initialConversationWindow
  function make17205(env) {
    return H.capture(function initialConversationWindow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r7 = arg2;
      if (!(r7)) {
        r1 = false;
        r6[13] = r1;
        r1 = null;
        return r1;
      }
      r4 = arg1;
      r8 = r6[0];
      r5 = r6[1];
      r3 = r5[7];
      r1 = void 0;
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = r3.loadConversationSnapshot;
      r4 = Reflect.apply(r3, r1, [r4, r7]);
      r3 = globalThis;
      r7 = H.globalValue("Boolean");
      r3 = r4;
      if (r3) {
        r9 = r4.items;
        r9 = r9.length;
        r0 = 0;
        r3 = r9 > r0;
      }
      r3 = Reflect.apply(r7, r1, [r3]);
      r6[13] = r3;
      if (!(r4)) {
        r2 = null;
        return r2;
      }
      r3 = {items: null, hasMore: null};
      r7 = r4.items;
      r6 = r7.map;
      r5 = r5[8];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = r5.normalizeStructuralItem;
      r5 = Reflect.apply(r6, r7, [r5]);
      r3.items = r5;
      r4 = r4.hasMore;
      r3.hasMore = r4;
      return r3;
    }, env);
  }

  // F17206 · rememberLocalSession
  function make17206(env) {
    return H.capture(function rememberLocalSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg2;
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r6 = arg1;
      r4 = r1[15];
      r3 = r4.set;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[9];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.identitySegment;
      r2 = Reflect.apply(r1, r0, [r6]);
      r1 = "\u0000";
      r1 = r2 + r1;
      r2 = r1 + r5;
      r1 = {sessionId: null, identity: null};
      r1.sessionId = r5;
      r5 = {deviceId: null, instanceId: null};
      r7 = r6.deviceId;
      r5.deviceId = r7;
      r6 = r6.instanceId;
      r5.instanceId = r6;
      r1.identity = r5;
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      return r0;
    }, env);
  }

  // F17207 · hasLocalContent
  function make17207(env) {
    return H.capture(function hasLocalContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r7 = arg1;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r5 = false;
              r0 = false;
              r2 = r10[15];
              r1 = r2.values;
              r1 = Reflect.apply(r1, r2, []);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = 0;
            case 37:
              handler = -1;
              r11 = r4;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r6) { block = 145; continue; }
              handler = 138;
              r9 = r11;
              r11 = r11.sessionId;
              if (!(r11 === r7)) { block = 136; continue; }
              r0 = true;
              r12 = r10[0];
              r11 = r10[1];
              r11 = r11[7];
              r11 = Reflect.apply(r12, r6, [r11]);
              r12 = r11.loadConversationSnapshot;
              r11 = r9;
              r11 = r11.identity;
              r11 = Reflect.apply(r12, r6, [r11, r7]);
              r8 = r11;
              if (!r11) { block = 128; continue; }
              r11 = r8;
              r11 = r11.items;
              r11 = r11.length;
              if (r11 === r3) { block = 128; continue; }
              block = 37; continue;
            case 128:
              handler = -1;
              r11 = r2;
              H.close(r11, false);
              return r5;
            case 136:
              handler = 138;
              block = 37; continue;
            case 138:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 145:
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

  // F17208 · installWindowInChunks
  function make17208(env) {
    return H.capture(function installWindowInChunks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F17209 · _installWindowInChunks
  function make17209(env) {
    return H.capture(function _installWindowInChunks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27665(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F17210 · installWindowInChunksInner
  function make17210(env) {
    return H.capture(function installWindowInChunksInner(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F17211 · _installWindowInChunksInner
  function make17211(env) {
    return H.capture(function _installWindowInChunksInner() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27666(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F17212 · abortSessionHistory
  function make17212(env) {
    return H.capture(function abortSessionHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r3 = r1[20];
      r1 = r3.get;
      r2 = Reflect.apply(r1, r3, [r4]);
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = r3.delete;
      r1 = Reflect.apply(r1, r3, [r4]);
      r1 = r2.abort;
      r1 = Reflect.apply(r1, r2, []);
      return r0;
    }, env);
  }

  // F17213 · mountChatHistory
  function make17213(env) {
    return H.capture(function mountChatHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      r23 = env;
      r10 = H.scope(env);
      r7 = arg1;
      r8 = make27667(r10);
      r10[41] = r8;
      r8 = make27668(r10);
      r10[42] = r8;
      r19 = r7.api;
      r10[0] = r19;
      r12 = r7.sessionId;
      r10[1] = r12;
      r28 = r7.historyAddress;
      r10[2] = r28;
      r11 = r7.lifecycle;
      r10[3] = r11;
      r21 = r7.skipInitialHistory;
      r8 = r7.stopped;
      r10[4] = r8;
      r8 = r7.mountedRef;
      r10[5] = r8;
      r8 = r7.lifecycleRef;
      r10[6] = r8;
      r8 = r7.historyReadyRef;
      r10[7] = r8;
      r8 = r7.contentSettledRef;
      r10[8] = r8;
      r26 = r7.cacheHydratedRef;
      r10[9] = r26;
      r24 = r7.hydratedSessionRef;
      r10[10] = r24;
      r8 = r7.receivedSeqRef;
      r10[11] = r8;
      r8 = r7.messageSeqRef;
      r10[12] = r8;
      r8 = r7.bufferedEventsRef;
      r10[13] = r8;
      r8 = r7.initialHistoryRetryTimerRef;
      r10[14] = r8;
      r8 = r7.initialHistoryErrorTimerRef;
      r10[15] = r8;
      r8 = r7.initialHistoryLoadedRef;
      r10[16] = r8;
      r8 = r7.olderPoolRef;
      r10[17] = r8;
      r8 = r7.olderPoolEndRef;
      r10[18] = r8;
      r8 = r7.prefetchTimerRef;
      r10[19] = r8;
      r8 = r7.setMessages;
      r10[20] = r8;
      r17 = r7.setHasMore;
      r10[21] = r17;
      r16 = r7.setError;
      r10[22] = r16;
      r15 = r7.setLoading;
      r10[23] = r15;
      r20 = r7.installHistory;
      r10[24] = r20;
      r18 = r7.releaseHistoryBarrier;
      r10[25] = r18;
      r8 = r7.resync;
      r10[26] = r8;
      r8 = r7.handleEvent;
      r10[27] = r8;
      r14 = r7.setHistoryBehind;
      r10[28] = r14;
      r7 = r7.onSessionGone;
      r10[29] = r7;
      r25 = r19.session;
      if (r12) {
        r13 = r23[15];
        r9 = r13.set;
        r8 = r23[0];
        r7 = r23[1];
        r7 = r7[9];
        r3 = void 0;
        r7 = Reflect.apply(r8, r3, [r7]);
        r7 = r7.identitySegment;
        r8 = Reflect.apply(r7, r3, [r25]);
        r7 = "\u0000";
        r7 = r8 + r7;
        r8 = r7 + r12;
        r7 = {sessionId: null, identity: null};
        r7.sessionId = r12;
        r22 = {deviceId: null, instanceId: null};
        r27 = r25.deviceId;
        r22.deviceId = r27;
        r25 = r25.instanceId;
        r22.instanceId = r25;
        r7.identity = r22;
        r7 = Reflect.apply(r9, r13, [r8, r7]);
      }
      r13 = r23[0];
      r9 = r23[1];
      r7 = r9[12];
      r3 = void 0;
      r7 = Reflect.apply(r13, r3, [r7]);
      r27 = r7.traceMark;
      r1 = 0;
      r0 = 0;
      if (r21) {
        r0 = 1;
      }
      r7 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r22 = r8.concat;
      r8 = "session=";
      r32 = Reflect.apply(r22, r8, [r12]);
      r35 = "session:history-mount";
      r36 = void 0;
      r34 = r11;
      r33 = r0;
      r22 = Reflect.apply(r27, r36, [r35, r34, r33, r32]);
      if (!(r21)) {
        r21 = r9[7];
        r21 = Reflect.apply(r13, r3, [r21]);
        r22 = r21.loadConversationSnapshot;
        r21 = r19.session;
        r21 = Reflect.apply(r22, r3, [r21, r12]);
        r10[30] = r21;
        r22 = r9[5];
        r22 = Reflect.apply(r13, r3, [r22]);
        r25 = r22.tierLimits;
        r22 = r9[6];
        r22 = Reflect.apply(r13, r3, [r22]);
        r22 = r22.deviceTier;
        r22 = Reflect.apply(r22, r3, []);
        r22 = Reflect.apply(r25, r3, [r22]);
        r22 = r22.initialWindow;
        r29 = r23[20];
        r25 = r29.get;
        r27 = Reflect.apply(r25, r29, [r12]);
        if (r27) {
          r25 = r29.delete;
          r25 = Reflect.apply(r25, r29, [r12]);
          r25 = r27.abort;
          r25 = Reflect.apply(r25, r27, []);
        }
        r25 = H.globalValue("AbortController");
        r27 = void 0;
        r36 = r27;
        r25 = Reflect.construct(r25, []);
        r25 = H.isObject(r25) ? r25 : r27;
        r10[31] = r25;
        r27 = r29.set;
        r27 = Reflect.apply(r27, r29, [r12, r25]);
        r27 = r25.signal;
        r10[32] = r27;
        r25 = r19.sessionHead;
        r28 = Reflect.apply(r25, r19, [r12, r28, r27]);
        r27 = r28.catch;
        r25 = make27669(r3);
        r25 = Reflect.apply(r27, r28, [r25]);
        r10[33] = r25;
        r25 = make27670(r23);
        r10[34] = r25;
        r4 = null;
        r25 = null;
        if (r21) {
          r31 = r21.items;
          r28 = r21.hasMore;
          r27 = {items: null, hasMore: null};
          r30 = r31.map;
          r29 = r9[8];
          r29 = Reflect.apply(r13, r3, [r29]);
          r29 = r29.normalizeStructuralItem;
          r29 = Reflect.apply(r30, r31, [r29]);
          r27.items = r29;
          r27.hasMore = r28;
          r25 = r27;
        }
        if (r25) {
          r6 = true;
          r26.current = r6;
          r24.current = r12;
          r24 = r9[8];
          r24 = Reflect.apply(r13, r3, [r24]);
          r26 = r24.messageWatermark;
          r24 = r25.items;
          r24 = Reflect.apply(r26, r3, [r24]);
          r35 = r25.items;
          r5 = false;
          r36 = void 0;
          r34 = true;
          r33 = r24;
          r32 = false;
          r26 = Reflect.apply(r20, r36, [r35, r34, r33, r32]);
          r24 = Reflect.apply(r18, r3, [r24, r6]);
          r24 = r25.hasMore;
          r24 = Reflect.apply(r17, r3, [r24]);
          r24 = Reflect.apply(r15, r3, [r5]);
        }
        r24 = null;
        if (!(r21)) {
          r26 = r9[7];
          r26 = Reflect.apply(r13, r3, [r26]);
          r24 = require('../openHistory').takeWindow(r19,r12,r26,r22);
        }
        r10[35] = r1;
        r10[36] = r4;
        r5 = false;
        r10[37] = r5;
        if (r25) {
          r26 = r25.items;
          r10[36] = r26;
          r25 = r25.hasMore;
          r10[37] = r25;
        }
        r25 = H.scope(r10);
        r23 = r23[2];
        r27 = r23.default;
        r26 = make34428(r25);
        r26 = Reflect.apply(r27, r3, [r26]);
        r25[0] = r26;
        r25 = make34429(r25);
        r10[38] = r25;
        r25 = make27671(r10);
        r10[39] = r25;
        r25 = make27672(r10);
        r10[40] = r25;
        r10[43] = r1;
        r25 = make27673(r10);
        r10[44] = r25;
        if (r21) {
          r21 = r21.hasMore;
          if (r21) {
            r21 = r9[7];
            r21 = Reflect.apply(r13, r3, [r21]);
            r21 = r21.conversationCacheBehindChunks;
            r19 = r19.session;
            r22 = Reflect.apply(r21, r3, [r19, r12, r22]);
            r21 = r22.then;
            r19 = make27674(r10);
            r19 = Reflect.apply(r21, r22, [r19]);
          }
        }
        r22 = r24;
        if (!(!(r22 == r4))) {
          r21 = H.globalValue("Promise");
          r19 = r21.resolve;
          r22 = Reflect.apply(r19, r21, [r4]);
        }
        r21 = r22.then;
        r19 = make27675(r10);
        r22 = Reflect.apply(r21, r22, [r19]);
        if (!(r24 == r4)) {
          r21 = r24.then;
          r19 = H.scope(r10);
          r19[0] = r3;
          r26 = r23.default;
          r25 = make34433(r19);
          r25 = Reflect.apply(r26, r3, [r25]);
          r19[0] = r25;
          r19 = make34434(r19);
          r19 = Reflect.apply(r21, r24, [r19]);
        }
        r21 = r22.then;
        r19 = H.scope(r10);
        r19[0] = r3;
        r24 = r23.default;
        r23 = make34435(r19);
        r23 = Reflect.apply(r24, r3, [r23]);
        r19[0] = r23;
        r19 = make34436(r19);
        r22 = Reflect.apply(r21, r22, [r19]);
        r21 = r22.catch;
        r19 = make27676(r10);
        r21 = Reflect.apply(r21, r22, [r19]);
        r19 = r21.finally;
        r10 = make27677(r10);
        r10 = Reflect.apply(r19, r21, [r10]);
        return r3;
      }
      r10 = r9[12];
      r10 = Reflect.apply(r13, r3, [r10]);
      r19 = r10.beginActionWork;
      r10 = "center";
      r10 = Reflect.apply(r19, r3, [r10]);
      r4 = true;
      r35 = [];
      r36 = void 0;
      r34 = true;
      r33 = 0;
      r32 = true;
      r19 = Reflect.apply(r20, r36, [r35, r34, r33, r32]);
      r18 = Reflect.apply(r18, r3, [r1, r4]);
      r4 = false;
      r17 = Reflect.apply(r17, r3, [r4]);
      r15 = Reflect.apply(r15, r3, [r4]);
      r15 = "";
      r15 = Reflect.apply(r16, r3, [r15]);
      r14 = Reflect.apply(r14, r3, [r4]);
      r9 = r9[12];
      r9 = Reflect.apply(r13, r3, [r9]);
      r9 = r9.endActionPhase;
      r7 = H.globalValue("HermesInternal");
      r7 = r7.concat;
      r32 = Reflect.apply(r7, r8, [r12]);
      r35 = "session:empty-history-install";
      r36 = void 0;
      r34 = r10;
      r33 = r11;
      r7 = Reflect.apply(r9, r36, [r35, r34, r33, r32]);
      return r3;
    }, env);
  }

  // F27662
  function make27662(env) {
    return H.capture(function fn27662(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make34420(scope));
    }, env);
  }

  // F27663
  function make27663(env) {
    return H.capture(function fn27663(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[14] = 0;
      scope[15] = 0;
      scope[13] = 0;
      return H.generator(make34421(scope));
    }, env);
  }

  // F27664
  function make27664(env) {
    return H.capture(function fn27664(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make34422(scope));
    }, env);
  }

  // F27665
  function make27665(env) {
    return H.capture(function fn27665() {
      const scope = H.scope(env);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make34423(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27666
  function make27666(env) {
    return H.capture(function fn27666(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make34424(scope));
    }, env);
  }

  // F27667 · backfillDims
  function make27667(env) {
    return H.capture(function backfillDims(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = r3.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = env;
        r3 = r3[3];
        r2[1] = r3;
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r4 = r3[4];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.whenIdle;
        r3 = r3[4];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.IDLE_PRIORITY;
        r3 = r3.background;
        r2 = make34425(r2);
        r2 = Reflect.apply(r4, r1, [r2, r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27668 · startLocalBackfill
  function make27668(env) {
    return H.capture(function startLocalBackfill(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r0 = 0;
      if (!(r7 <= r0)) {
        r4 = env;
        r2 = H.scope(env);
        r3 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.min;
        r3 = env.p;
        r1 = r3[14];
        r5 = Reflect.apply(r5, r6, [r7, r1]);
        r2[0] = r5;
        r4 = r4[3];
        r2[1] = r4;
        r4 = make34426(r2);
        r2[2] = r4;
        r4 = H.scope(r2);
        r1 = void 0;
        r4[0] = r1;
        r5 = r3[2];
        r6 = r5.default;
        r5 = make37595(r4);
        r5 = Reflect.apply(r6, r1, [r5]);
        r4[0] = r5;
        r4 = make37596(r4);
        r2[3] = r4;
        r5 = r3[0];
        r3 = r3[1];
        r4 = r3[4];
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.whenIdle;
        r3 = r3[4];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.IDLE_PRIORITY;
        r3 = r3.background;
        r2 = make34427(r2);
        r2 = Reflect.apply(r4, r1, [r2, r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27669
  function make27669(env) {
    return H.capture(function fn27669() {
      return null;
    }, env);
  }

  // F27670 · localWindow
  function make27670(env) {
    return H.capture(function localWindow(arg1, arg2) {
      const value = {items: null, hasMore: null};
      const get_map = arg1.map;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_normalizeStructuralItem = value5.normalizeStructuralItem;
      const value6 = Reflect.apply(get_map, arg1, [get_normalizeStructuralItem]);
      value.items = value6;
      value.hasMore = arg2;
      return value;
    }, env);
  }

  // F27671 · prefetchCursor
  function make27671(env) {
    return H.capture(function prefetchCursor() {
    }, env);
  }

  // F27672 · prefetchOlder
  function make27672(env) {
    return H.capture(function prefetchOlder() {
    }, env);
  }

  // F27673 · scheduleHistoryRetry
  function make27673(env) {
    return H.capture(function scheduleHistoryRetry() {
    }, env);
  }

  // F27674
  function make27674(env) {
    return H.capture(function fn27674(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = r5[4];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, []);
      if (!(r3)) {
        r3 = r5[5];
        r3 = r3.current;
        if (r3) {
          r8 = arg1;
          r0 = 0;
          if (!(r8 <= r0)) {
            r3 = H.scope(env);
            r4 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r4 = env.p;
            r2 = r4[14];
            r6 = Reflect.apply(r6, r7, [r8, r2]);
            r3[0] = r6;
            r5 = r5[3];
            r3[1] = r5;
            r5 = make34426(r3);
            r3[2] = r5;
            r5 = H.scope(r3);
            r5[0] = r1;
            r6 = r4[2];
            r7 = r6.default;
            r6 = make37595(r5);
            r6 = Reflect.apply(r7, r1, [r6]);
            r5[0] = r6;
            r5 = make37596(r5);
            r3[3] = r5;
            r6 = r4[0];
            r4 = r4[1];
            r5 = r4[4];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.whenIdle;
            r4 = r4[4];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.IDLE_PRIORITY;
            r4 = r4.background;
            r3 = make34427(r3);
            r3 = Reflect.apply(r5, r1, [r3, r4]);
          }
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F27675
  function make27675(env) {
    return H.capture(function fn27675(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = arg1;
      if (r2) {
        r4 = r1[34];
        r6 = r2.items;
        r3 = r2.hasMore;
        if (!(typeof r4 === "function")) {
          r8 = "Trying to call a non-function";
          r4 = H.invalid(r8);
        }
        r5 = r6.map;
        r4 = env.p;
        r7 = r4[0];
        r4 = r4[1];
        r4 = r4[8];
        r0 = void 0;
        r4 = Reflect.apply(r7, r0, [r4]);
        r4 = r4.normalizeStructuralItem;
        r4 = Reflect.apply(r5, r6, [r4]);
        r1[36] = r4;
        r1[37] = r3;
        r2 = r2.behindChunks;
        r1[35] = r2;
      }
      r1 = r1[38];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r1;
    }, env);
  }

  // F27676
  function make27676(env) {
    return H.capture(function fn27676(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r9 = H.scope(env);
      r12 = arg1;
      r9[0] = r12;
      r7 = r6[4];
      r3 = void 0;
      r7 = Reflect.apply(r7, r3, []);
      if (!(r7)) {
        r7 = r6[5];
        r7 = r7.current;
        if (r7) {
          r7 = r6[32];
          r7 = r7.aborted;
          if (!(r7)) {
            r8 = globalThis;
            r10 = H.globalValue("Boolean");
            r7 = r12;
            if (r7) {
              r7 = typeof r12 === "object";
            }
            if (r7) {
              r13 = r12.name;
              r11 = "AbortError";
              r7 = r13 === r11;
            }
            r7 = Reflect.apply(r10, r3, [r7]);
            if (!(r7)) {
              r7 = r6[15];
              r10 = r7.current;
              if (r10) {
                r11 = H.globalValue("clearTimeout");
                r10 = r7.current;
                r10 = Reflect.apply(r11, r3, [r10]);
              }
              r11 = env.p;
              r13 = r11[0];
              r10 = r11[1];
              r10 = r10[15];
              r10 = Reflect.apply(r13, r3, [r10]);
              r10 = r10.isSessionGone;
              r10 = Reflect.apply(r10, r3, [r12]);
              if (!(r10)) {
                r10 = r6[28];
                r4 = true;
                r10 = Reflect.apply(r10, r3, [r4]);
                r10 = r7.current;
                if (r10) {
                  r12 = H.globalValue("clearTimeout");
                  r10 = r7.current;
                  r10 = Reflect.apply(r12, r3, [r10]);
                }
                r10 = H.globalValue("setTimeout");
                r4 = r11[3];
                r9 = make34437(r9);
                r9 = Reflect.apply(r10, r3, [r9, r4]);
                r7.current = r9;
                r9 = r6[44];
                if (!(typeof r9 === "function")) {
                  r15 = "Trying to call a non-function";
                  r9 = H.invalid(r15);
                }
                r9 = r6[14];
                r10 = r9.current;
                if (r10) {
                  r11 = H.globalValue("clearTimeout");
                  r10 = r9.current;
                  r10 = Reflect.apply(r11, r3, [r10]);
                }
                r11 = H.globalValue("Math");
                r10 = r11.min;
                r13 = H.globalValue("Math");
                r12 = r13.min;
                r4 = r6[43];
                r0 = 4;
                r14 = Reflect.apply(r12, r13, [r4, r0]);
                r15 = 2;
                r1 = r15 ** r14;
                r2 = 30000;
                r0 = 3000;
                r0 = r0 * r1;
                r11 = Reflect.apply(r10, r11, [r2, r0]);
                r4 = r6[43];
                r0 = 1;
                r0 = r4 + r0;
                r6[43] = r0;
                r10 = H.globalValue("setTimeout");
                r8 = make34432(r6);
                r8 = Reflect.apply(r10, r3, [r8, r11]);
                r9.current = r8;
                return r3;
              }
              r4 = null;
              r7.current = r4;
              r7 = r6[23];
              r5 = false;
              r7 = Reflect.apply(r7, r3, [r5]);
              r6 = r6[29];
              if (!(r6 == r4)) {
                r6 = Reflect.apply(r6, r3, []);
              }
              return r3;
            }
          }
          return r3;
        }
      }
      return r3;
    }, env);
  }

  // F27677
  function make27677(env) {
    return H.capture(function fn27677() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = env.p;
      r5 = r3[20];
      r3 = r5.get;
      r4 = r2[1];
      r6 = Reflect.apply(r3, r5, [r4]);
      r3 = r2[31];
      if (!(!(r6 === r3))) {
        r3 = r5.delete;
        r3 = Reflect.apply(r3, r5, [r4]);
      }
      r3 = r2[4];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, []);
      if (!(r3)) {
        r3 = r2[5];
        r3 = r3.current;
        if (r3) {
          r3 = r2[16];
          r0 = true;
          r3.current = r0;
          r3 = r2[7];
          r3 = r3.current;
          if (r3) {
            r2 = r2[23];
            r0 = false;
            r2 = Reflect.apply(r2, r1, [r0]);
          }
        }
      }
      return r1;
    }, env);
  }

  // F34420 · ?anon_0_
  function make34420(env) {
    return H.capture(function fn34420(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 633; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = false;
              if (r12 === r7) { block = 599; continue; }
            case 51:
              handler = 564;
              r2 = r4;
              r1[10] = r4;
              r12 = r1[9];
              if (r11 === r12) { block = 414; continue; }
              if (r5 === r12) { block = 267; continue; }
              if (r4 === r12) { block = 204; continue; }
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 176; continue; }
              r12 = r1[5];
              r12[3] = r0;
              r13 = r12[3];
              if (!r13) { block = 166; continue; }
              r12 = r12[3];
              r12 = r12.items;
              r12 = r12.length;
              if (r12 === r11) { block = 166; continue; }
              r12 = r1[5];
              r13 = {};
              r26 = r12[3];
              r27 = r13;
              r12 = H.spread(r27, r26);
              H.own(r13, "resyncRequired", r8);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 166:
              handler = 564;
              r12 = r1[5];
              r12 = r12[4];
              throw r12;
            case 176:
              handler = 564;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 195:
              handler = 564;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 204:
              handler = 564;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 235; continue; }
              r1[8] = r11;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 235:
              handler = 564;
              r1[8] = r11;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 258:
              handler = 564;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 267:
              handler = 564;
              r12 = r1[5];
              r13 = r1[7];
              r6 = r13;
              r1[8] = r11;
              r12[4] = r13;
              r13 = r12[2];
              if (r13) { block = 404; continue; }
              r13 = r1[6];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.isHostUnreachable;
              r12 = r12[4];
              r12 = Reflect.apply(r13, r9, [r12]);
              if (!r12) { block = 404; continue; }
              r12 = r1[5];
              r13 = r1[6];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.loadMessagesFromHistoryBlob;
              r13 = r12[0];
              r12 = r12[1];
              r13 = Reflect.apply(r14, r9, [r13, r12]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 404:
              handler = 564;
              r12 = r1[5];
              r12 = r12[4];
              throw r12;
            case 414:
              handler = 564;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 536; continue; }
              r1[6] = r10;
              r12 = H.scope(null);
              r1[5] = r12;
              r17 = r1[0];
              r12[0] = r17;
              r16 = r1[1];
              r12[1] = r16;
              r15 = r1[2];
              r12[2] = r15;
              r25 = r1[3];
              r18 = r1[4];
              r12[3] = r9;
              r1[8] = r5;
              r12 = r17.messages;
              r28 = r17;
              r27 = r16;
              r26 = void 0;
              r24 = void 0;
              r23 = r15;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r13 = require('../openHistory').firstPage(r28,
                [r27, r26, r25, r24, r23, r22, r21, r20, r19, r18]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 536:
              handler = 564;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 555:
              handler = 564;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 564:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[7] = r12;
              r12 = r1[8];
              if (r11 === r12) { block = 590; continue; }
              r1[9] = r5;
              block = 51; continue;
            case 590:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 599:
              handler = -1;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 619; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 619:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 631:
              handler = -1;
              throw r0;
            case 633:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34421 · ?anon_0_
  function make34421(env) {
    return H.capture(function fn34421(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1657; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r16 = 5;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = null;
              r11 = true;
              r10 = globalThis;
              r8 = 4;
              if (r17 === r7) { block = 1623; continue; }
            case 61:
              handler = 1575;
              r2 = r4;
              r1[15] = r4;
              r17 = r1[14];
              if (r15 === r17) { block = 1362; continue; }
              if (r5 === r17) { block = 705; continue; }
              if (r4 === r17) { block = 527; continue; }
              if (r7 === r17) { block = 518; continue; }
              if (r8 === r17) { block = 124; continue; }
              r17 = r1[12];
              r6 = r17;
              r1[13] = r15;
              r18 = r1[8];
              H.close(r18, true);
              throw r17;
            case 124:
              handler = 1575;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 486; continue; }
              r17 = r1[10];
              r17[15] = r0;
              r1[13] = r15;
              r17 = r17[15];
              r17 = r17.items;
              r1[7] = r17;
              if (!(r17 == r12)) { block = 175; continue; }
              r17 = [];
              r1[7] = r17;
            case 175:
              handler = 1575;
              r17 = r1[10];
              r18 = r1[7];
              r17[16] = r18;
              r17 = r17[16];
              r17 = r17.length;
              if (r17 === r15) { block = 1196; continue; }
              r17 = r1[10];
              r20 = r17[16];
              r19 = r20.filter;
              r18 = make37592(r17);
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[17] = r18;
              r17 = r17[17];
              r1[9] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[9] = r18;
              r1[8] = r17;
            case 252:
              handler = 1575;
              r18 = r1[9];
              r17 = r1[8];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[8] = r17;
              if (r17 === r13) { block = 334; continue; }
              r17 = r1[10];
              r1[13] = r4;
              r17[18] = r18;
              r17 = r17[18];
              r17 = r17.seq;
              if (!(typeof r17 === "number")) { block = 328; continue; }
              r17 = r1[10];
              r19 = r17[12];
              r18 = r19.add;
              r17 = r17[18];
              r17 = r17.seq;
              r17 = Reflect.apply(r18, r19, [r17]);
            case 328:
              handler = 1575;
              r1[13] = r15;
              block = 252; continue;
            case 334:
              handler = 1575;
              r17 = r1[10];
              r20 = r17[11];
              r19 = r20.push;
              r18 = r17[17];
              r18 = Reflect.apply(r19, r20, [r18]);
              r18 = r17[15];
              r18 = r18.hasMore;
              r18 = r18 === r11;
              r17[9] = r18;
              r18 = r17[15];
              r18 = r18.oldestSeq;
              r17[10] = r18;
              r18 = r17[13];
              r18 = r18 + r5;
              r17[13] = r18;
              r19 = r17[4];
              if (r19 == r12) { block = 448; continue; }
              r20 = r1[10];
              r18 = r20[17];
              r17 = {first: false, hasMore: null, oldestSeq: null};
              r21 = r20[9];
              r17.hasMore = r21;
              r20 = r20[10];
              r17.oldestSeq = r20;
              r17 = Reflect.apply(r19, r13, [r18, r17]);
            case 448:
              handler = 1575;
              r17 = r1[10];
              r18 = r17[9];
              if (!r18) { block = 1196; continue; }
              r18 = r1[11];
              r19 = r17[13];
              r18 = r18[6];
              if (r19 < r18) { block = 973; continue; }
              block = 1196; continue;
            case 486:
              handler = 1575;
              r1[13] = r15;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 509:
              handler = 1575;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 518:
              handler = 1575;
              r1[13] = r15;
              block = 1196; continue;
            case 527:
              handler = 1575;
              if (r3 === r5) { block = 696; continue; }
              if (r3 === r4) { block = 677; continue; }
              r18 = r1[10];
              r18 = r18[3];
              r18 = Reflect.apply(r18, r13, []);
              if (r18) { block = 1196; continue; }
              r18 = r1[10];
              r19 = r18[5];
              r20 = r19 == r12;
              r18 = void 0;
              if (r20) { block = 582; continue; }
              r18 = r19.aborted;
            case 582:
              handler = 1575;
              if (r18) { block = 1196; continue; }
              r18 = r1[10];
              r18[15] = r13;
              r19 = r1[11];
              r1[13] = r5;
              r24 = r18[0];
              r23 = r24.messages;
              r34 = r18[1];
              r33 = r18[14];
              r32 = r19[5];
              r30 = r18[2];
              r25 = r18[5];
              r35 = r24;
              r31 = void 0;
              r29 = void 0;
              r28 = false;
              r27 = true;
              r26 = void 0;
              r19 = require('../openHistory').firstPage(r35,
                [r34, r33, r32, r31, r30, r29, r28, r27, r26, r25]);
              r1[14] = r8;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 677:
              handler = 1575;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 696:
              handler = 1575;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 705:
              handler = 1575;
              if (r3 === r5) { block = 1353; continue; }
              if (r3 === r4) { block = 1334; continue; }
              r18 = r1[10];
              r18[6] = r0;
              r18 = r18[6];
              r18 = r18.items;
              r1[6] = r18;
              if (!(r18 == r12)) { block = 752; continue; }
              r18 = [];
              r1[6] = r18;
            case 752:
              handler = 1575;
              r18 = r1[10];
              r19 = r1[6];
              r18[7] = r19;
              r19 = r18[6];
              r19 = r19.toolResults;
              r18[8] = r19;
              r19 = r18[6];
              r19 = r19.hasMore;
              r19 = r19 === r11;
              r18[9] = r19;
              r19 = r18[6];
              r19 = r19.oldestSeq;
              r18[10] = r19;
              r19 = [];
              r18[11] = r19;
              r21 = H.globalValue("Set");
              r22 = r18[7];
              r20 = r22.map;
              r19 = make37590(r13);
              r22 = Reflect.apply(r20, r22, [r19]);
              r20 = r22.filter;
              r19 = make37591(r13);
              r34 = Reflect.apply(r20, r22, [r19]);
              r20 = void 0;
              r35 = r20;
              r19 = Reflect.construct(r21, [r34]);
              r19 = H.isObject(r19) ? r19 : r20;
              r18[12] = r19;
              r20 = r18[4];
              if (r20 == r12) { block = 933; continue; }
              r21 = r1[10];
              r19 = r21[7];
              r18 = {first: true, hasMore: null, oldestSeq: null, toolResults: null};
              r22 = r21[9];
              r18.hasMore = r22;
              r22 = r21[10];
              r18.oldestSeq = r22;
              r21 = r21[8];
              r18.toolResults = r21;
              r18 = Reflect.apply(r20, r13, [r19, r18]);
            case 933:
              handler = 1575;
              r20 = r1[10];
              r20[13] = r5;
              r18 = r20[9];
              if (!r18) { block = 1196; continue; }
              r18 = r1[11];
              r19 = r20[13];
              r18 = r18[6];
              r17 = r20;
              if (!(r19 < r18)) { block = 1196; continue; }
            case 973:
              handler = 1575;
              r17 = r17[3];
              r17 = Reflect.apply(r17, r13, []);
              if (r17) { block = 1196; continue; }
              r17 = r1[10];
              r18 = r17[5];
              r19 = r18 == r12;
              r17 = void 0;
              if (r19) { block = 1010; continue; }
              r17 = r18.aborted;
            case 1010:
              handler = 1575;
              if (r17) { block = 1196; continue; }
              r17 = r1[10];
              r18 = r17[10];
              if (typeof r18 === "number") { block = 1114; continue; }
              r18 = r1[11];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.olderPageCursor;
              r18 = r17[11];
              r18 = r18.length;
              if (r18 === r15) { block = 1099; continue; }
              r18 = r1[10];
              r20 = r18[11];
              r18 = r18[11];
              r18 = r18.length;
              r18 = r18 - r5;
              r18 = r20[r18];
              block = 1107; continue;
            case 1099:
              handler = 1575;
              r20 = r1[10];
              r18 = r20[7];
            case 1107:
              handler = 1575;
              r18 = Reflect.apply(r19, r13, [r18]);
              block = 1118; continue;
            case 1114:
              handler = 1575;
              r18 = r17[10];
            case 1118:
              handler = 1575;
              r17 = r1[10];
              r17[14] = r18;
              r17 = r17[14];
              if (!(typeof r17 === "number")) { block = 1196; continue; }
              r17 = r1[11];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.yieldToMain;
              r18 = Reflect.apply(r17, r13, []);
              r1[14] = r4;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1196:
              handler = 1575;
              r17 = r1[10];
              r17 = r17[11];
              r17 = r17.length;
              if (r17 === r15) { block = 1257; continue; }
              r17 = r1[10];
              r19 = r17[11];
              r18 = r19.reverse;
              r19 = Reflect.apply(r18, r19, []);
              r18 = r19.flat;
              r19 = Reflect.apply(r18, r19, []);
              r18 = r19.concat;
              r17 = r17[7];
              r18 = Reflect.apply(r18, r19, [r17]);
              block = 1265; continue;
            case 1257:
              handler = 1575;
              r17 = r1[10];
              r18 = r17[7];
            case 1265:
              handler = 1575;
              r17 = r1[10];
              r17[19] = r18;
              r18 = {items: null, hasMore: null, oldestSeq: null, toolResults: null};
              r19 = r17[19];
              r18.items = r19;
              r19 = r17[9];
              r18.hasMore = r19;
              r19 = r17[10];
              r18.oldestSeq = r19;
              r17 = r17[8];
              r18.toolResults = r17;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 1334:
              handler = 1575;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1353:
              handler = 1575;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1362:
              handler = 1575;
              if (r3 === r5) { block = 1566; continue; }
              if (r3 === r4) { block = 1547; continue; }
              r1[11] = r14;
              r17 = H.scope(null);
              r1[10] = r17;
              r22 = r1[0];
              r17[0] = r22;
              r21 = r1[1];
              r17[1] = r21;
              r20 = r1[2];
              r17[2] = r20;
              r18 = r1[3];
              r17[3] = r18;
              r18 = r1[4];
              r17[4] = r18;
              r19 = r1[5];
              r17[5] = r19;
              r17[6] = r13;
              r17[7] = r13;
              r17[8] = r13;
              r17[9] = r13;
              r17[10] = r13;
              r17[11] = r13;
              r17[12] = r13;
              r17[13] = r13;
              r17[14] = r13;
              r17[15] = r13;
              r17[16] = r13;
              r17[17] = r13;
              r17[18] = r13;
              r17[19] = r13;
              r18 = r14[7];
              r31 = r14[5];
              r35 = void 0;
              r34 = r22;
              r33 = r21;
              r32 = r20;
              r30 = r19;
              r18 = Reflect.apply(r18, r35, [r34, r33, r32, r31, r30]);
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1547:
              handler = 1575;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1566:
              handler = 1575;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1575:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[12] = r17;
              r17 = r1[13];
              if (r15 === r17) { block = 1614; continue; }
              if (r5 === r17) { block = 1605; continue; }
              r1[14] = r16;
              block = 61; continue;
            case 1605:
              handler = -1;
              r1[14] = r7;
              block = 61; continue;
            case 1614:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1623:
              handler = -1;
              if (r3 === r5) { block = 1655; continue; }
              if (r3 === r4) { block = 1643; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1643:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1655:
              handler = -1;
              throw r0;
            case 1657:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34422 · ?anon_0_
  function make34422(env) {
    return H.capture(function fn34422(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 537; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 500; continue; }
              handler = 489;
              r2 = r4;
              r1[9] = r4;
              r7 = r1[8];
              r5 = 0;
              if (r5 === r7) { block = 358; continue; }
              r5 = 1;
              if (r3 === r5) { block = 349; continue; }
              if (r3 === r4) { block = 330; continue; }
              r5 = r1[7];
              r5[2] = r0;
              r5 = r5[0];
              r10 = void 0;
              r5 = Reflect.apply(r5, r10, []);
              if (r5) { block = 311; continue; }
              r5 = r1[7];
              r8 = r5[1];
              r7 = r8.onTail;
              r5 = r5[2];
              r9 = r5.items;
              r1[6] = r9;
              r5 = null;
              if (!(r9 == r5)) { block = 141; continue; }
              r5 = [];
              r1[6] = r5;
            case 141:
              handler = 489;
              r5 = {items: null, hasMore: null};
              r9 = r1[7];
              r11 = r1[6];
              r5.items = r11;
              r11 = r9[2];
              r12 = r11.hasMore;
              r11 = true;
              r11 = r12 === r11;
              r5.hasMore = r11;
              r9 = r9[2];
              r9 = r9.toolResults;
              if (r9 === r10) { block = 219; continue; }
              r9 = r1[7];
              r11 = {toolResults: null};
              r9 = r9[2];
              r9 = r9.toolResults;
              r11.toolResults = r9;
              block = 221; continue;
            case 219:
              handler = 489;
              r11 = {};
            case 221:
              handler = 489;
              r9 = r1[7];
              r18 = r5;
              r17 = r11;
              r11 = H.spread(r18, r17);
              r9 = r9[2];
              r9 = r9.oldestSeq;
              if (r9 === r10) { block = 275; continue; }
              r10 = r1[7];
              r9 = {oldestSeq: null};
              r10 = r10[2];
              r10 = r10.oldestSeq;
              r9.oldestSeq = r10;
              block = 277; continue;
            case 275:
              handler = 489;
              r9 = {};
            case 277:
              handler = 489;
              r18 = r5;
              r17 = r9;
              r9 = H.spread(r18, r17);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 311:
              handler = 489;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 330:
              handler = 489;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 349:
              handler = 489;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 358:
              handler = 489;
              r5 = 1;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 461; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[7] = r8;
              r18 = r1[0];
              r17 = r1[1];
              r16 = r1[2];
              r9 = r1[3];
              r8[0] = r9;
              r9 = r1[4];
              r8[1] = r9;
              r14 = r1[5];
              r9 = void 0;
              r8[2] = r9;
              r8 = r7[7];
              r15 = r7[5];
              r19 = void 0;
              r7 = Reflect.apply(r8, r19, [r18, r17, r16, r15, r14]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 461:
              handler = 489;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 480:
              handler = 489;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 489:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 500:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 535; continue; }
              if (r3 === r4) { block = 523; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 523:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 535:
              handler = -1;
              throw r0;
            case 537:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34423 · ?anon_0_
  function make34423(env) {
    return H.capture(function fn34423() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 300; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 263; continue; }
              handler = 252;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 164; continue; }
              r5 = 1;
              if (r3 === r5) { block = 155; continue; }
              if (r3 === r4) { block = 136; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[10];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.measureAsync;
              r7 = "page.install";
              r5 = make37593(r5);
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 136:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 155:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 164:
              handler = 252;
              r5 = 1;
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(r7);
              r1[1] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 224:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 243:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 252:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 263:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 286; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 286:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 298:
              handler = -1;
              throw r0;
            case 300:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34424 · ?anon_0_
  function make34424(env) {
    return H.capture(function fn34424(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 317; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 280; continue; }
              handler = 269;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 114:
              handler = 269;
              r5 = 1;
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r9 = env.p;
              r7 = H.scope(r9);
              r8 = r1[0];
              r7[0] = r8;
              r10 = r1[1];
              r7[1] = r10;
              r12 = r1[2];
              r7[2] = r12;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.chunked;
              r9 = r8.length;
              r8 = {isStale: null};
              r8.isStale = r12;
              r7 = make37594(r7);
              r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 241:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 260:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 269:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 280:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 303; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 303:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 315:
              handler = -1;
              throw r0;
            case 317:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F34425
  function make34425(env) {
    return H.capture(function fn34425() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env.p;
      r1 = r2[4];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r1 = r2[5];
        r1 = r1.current;
        if (r1) {
          r1 = env;
          r3 = r2[6];
          r4 = r3.current;
          r3 = r1[1];
          if (!(!(r4 === r3))) {
            r3 = r2[10];
            r3 = r3.current;
            r5 = r2[1];
            if (!(!(r3 === r5))) {
              r3 = env.p.p;
              r7 = r3[0];
              r6 = r3[1];
              r3 = r6[13];
              r3 = Reflect.apply(r7, r0, [r3]);
              r4 = r3.prefetchAttachmentDims;
              r3 = r2[0];
              r10 = r1[0];
              r1 = {max: null, concurrency: null};
              r8 = r6[13];
              r8 = Reflect.apply(r7, r0, [r8]);
              r8 = r8.maxPerInstall;
              r8 = Reflect.apply(r8, r0, []);
              r1.max = r8;
              r6 = r6[13];
              r6 = Reflect.apply(r7, r0, [r6]);
              r6 = r6.fullInstallConcurrency;
              r6 = Reflect.apply(r6, r0, []);
              r1.concurrency = r6;
              r13 = void 0;
              r12 = r3;
              r11 = r5;
              r9 = r1;
              r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
              return r0;
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F34426 · isStale
  function make34426(env) {
    return H.capture(function isStale() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r1 = r2[4];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r3 = r2[5];
        r3 = r3.current;
        r1 = !r3;
      }
      if (!(r1)) {
        r3 = env;
        r4 = r2[6];
        r4 = r4.current;
        r3 = r3[1];
        r1 = r4 !== r3;
      }
      if (!(r1)) {
        r3 = r2[10];
        r3 = r3.current;
        r2 = r2[1];
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F34427
  function make34427(env) {
    return H.capture(function fn34427() {
      const value = env[3];
      value();
      return void 0;
    }, env);
  }

  // F34428
  function make34428(env) {
    return H.capture(function fn34428() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37597(scope));
    }, env);
  }

  // F34429 · loadHistory
  function make34429(env) {
    return H.capture(function loadHistory() {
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

  // F34430
  function make34430(env) {
    return H.capture(function fn34430(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = r4[4];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, []);
      if (!(r3)) {
        r3 = r4[5];
        r3 = r3.current;
        if (r3) {
          r3 = r4[6];
          r5 = r3.current;
          r3 = r4[3];
          if (!(!(r5 === r3))) {
            r7 = arg1;
            r9 = r7.items;
            r2 = null;
            if (!(!(r9 == r2))) {
              r9 = [];
            }
            r8 = r9.map;
            r3 = env.p;
            r5 = r3[0];
            r3 = r3[1];
            r6 = r3[8];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.normalizeStructuralItem;
            r6 = Reflect.apply(r8, r9, [r6]);
            r7 = r7.hasMore;
            r2 = true;
            if (!(r7 === r2)) {
              r7 = r4[18];
              r7.current = r2;
            }
            r7 = r6.length;
            r0 = 0;
            if (!(r7 === r0)) {
              r4 = r4[17];
              r3 = r3[3];
              r3 = Reflect.apply(r5, r1, [r3]);
              r5 = r3.mergeOlderPool;
              r3 = r4.current;
              r3 = Reflect.apply(r5, r1, [r3, r6]);
              r4.current = r3;
              return r1;
            }
            return r1;
          }
        }
      }
      return r1;
    }, env);
  }

  // F34431
  function make34431(env) {
    return H.capture(function fn34431() {
      return void 0;
    }, env);
  }

  // F34432
  function make34432(env) {
    return H.capture(function fn34432() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[14];
      r0 = null;
      r3.current = r0;
      r3 = r2[4];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r3 = r2[5];
        r3 = r3.current;
        if (r3) {
          r3 = r2[6];
          r3 = r3.current;
          r4 = r2[3];
          if (!(!(r3 === r4))) {
            r3 = r2[8];
            r3 = r3.current;
            if (!(r3)) {
              r3 = r2[26];
              r1 = false;
              r4 = Reflect.apply(r3, r0, [r1, r4]);
              r3 = r4.then;
              r2 = make37598(r2);
              r2 = Reflect.apply(r3, r4, [r2]);
              return r0;
            }
            return r0;
          }
        }
      }
      return r0;
    }, env);
  }

  // F34433
  function make34433(env) {
    return H.capture(function fn34433(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37599(scope));
    }, env);
  }

  // F34434
  function make34434(env) {
    return H.capture(function fn34434(arg1) {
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

  // F34435
  function make34435(env) {
    return H.capture(function fn34435(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37600(scope));
    }, env);
  }

  // F34436
  function make34436(env) {
    return H.capture(function fn34436(arg1) {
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

  // F34437
  function make34437(env) {
    return H.capture(function fn34437() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env.p;
      r3 = r2[15];
      r0 = null;
      r3.current = r0;
      r3 = r2[4];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r3 = r2[5];
        r3 = r3.current;
        if (r3) {
          r3 = r2[6];
          r4 = r3.current;
          r3 = r2[3];
          if (!(!(r4 === r3))) {
            r3 = r2[7];
            r3 = r3.current;
            if (!(r3)) {
              r5 = env;
              r4 = r2[22];
              r3 = env.p.p;
              r7 = r3[0];
              r3 = r3[1];
              r6 = r3[16];
              r6 = Reflect.apply(r7, r0, [r6]);
              r6 = r6.errMsg;
              r5 = r5[0];
              r3 = r3[17];
              r3 = Reflect.apply(r7, r0, [r3]);
              r3 = r3.t;
              r3 = Reflect.apply(r6, r0, [r5, r3]);
              r3 = Reflect.apply(r4, r0, [r3]);
              r2 = r2[23];
              r1 = false;
              r2 = Reflect.apply(r2, r0, [r1]);
              return r0;
            }
            return r0;
          }
        }
      }
      return r0;
    }, env);
  }

  // F37590
  function make37590(env) {
    return H.capture(function fn37590(arg1) {
      return arg1.seq;
    }, env);
  }

  // F37591
  function make37591(env) {
    return H.capture(function fn37591(arg1) {
      return typeof arg1 === "number";
    }, env);
  }

  // F37592
  function make37592(env) {
    return H.capture(function fn37592(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.seq;
      r0 = !(typeof r3 === "number");
      if (!(!(typeof r3 === "number"))) {
        r3 = env;
        r4 = r3[12];
        r3 = r4.has;
        r2 = r2.seq;
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F37593
  function make37593(env) {
    return H.capture(function fn37593() {
      const get_p = env.p;
      const value = get_p[18];
      const value2 = env[0];
      const value3 = [];
      H.append(value3, value2, 0);
      return Reflect.apply(value, void 0, value3);
    }, env);
  }

  // F37594
  function make37594(env) {
    return H.capture(function fn37594(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r3 = arg2;
      r1[1] = r3;
      r3 = r2[2];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r2 = r2[1];
        r1 = make38632(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F37595
  function make37595(env) {
    return H.capture(function fn37595() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[5] = 0;
      return H.generator(make38633(scope));
    }, env);
  }

  // F37596 · run
  function make37596(env) {
    return H.capture(function run() {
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

  // F37597 · ?anon_0_
  function make37597(env) {
    return H.capture(function fn37597() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 1075; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1038; continue; }
              handler = 1027;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r9 = 0;
              if (r9 === r7) { block = 714; continue; }
              r5 = 1;
              if (r5 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r7 = r1[0];
              r8 = {tailInstalled: null};
              r7 = r7[4];
              r8.tailInstalled = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 111:
              handler = 1027;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 1027;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 139:
              handler = 1027;
              if (r3 === r5) { block = 705; continue; }
              if (r3 === r4) { block = 686; continue; }
              r7 = r1[0];
              r5 = r1[1];
              r7[1] = r0;
              r5 = r5.p;
              r5 = r5[4];
              r10 = void 0;
              r5 = Reflect.apply(r5, r10, []);
              if (r5) { block = 649; continue; }
              r5 = r1[1];
              r5 = r5.p;
              r5 = r5[5];
              r5 = r5.current;
              if (!r5) { block = 649; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r7 = r7.p;
              r11 = r7[37];
              r8 = true;
              r8 = r11 !== r8;
              r5[2] = r8;
              r11 = r7[36];
              r8 = r11.some;
              r7 = make38634(r10);
              r7 = Reflect.apply(r8, r11, [r7]);
              r5[3] = r7;
              r5 = r5[3];
              if (!r5) { block = 302; continue; }
              r5 = r1[0];
              r7 = r5[1];
              if (!r7) { block = 302; continue; }
              r5 = r5[1];
              r5 = r5.known;
              if (!r5) { block = 302; continue; }
              r5 = r1[0];
              r5 = r5[2];
              if (r5) { block = 604; continue; }
            case 302:
              handler = 1027;
              r5 = r1[0];
              r7 = r5[1];
              if (!r7) { block = 340; continue; }
              r5 = r5[1];
              r5 = r5.known;
              if (!r5) { block = 340; continue; }
              r5 = r1[0];
              r7 = r5[2];
              if (r7) { block = 497; continue; }
            case 340:
              handler = 1027;
              r7 = r1[0];
              r8 = r7[1];
              if (!r8) { block = 868; continue; }
              r7 = r7[1];
              r7 = r7.known;
              if (!r7) { block = 868; continue; }
              r7 = r1[0];
              r8 = r7[2];
              if (r8) { block = 868; continue; }
              r8 = r7[1];
              r8 = r8.seq;
              r7 = r7[0];
              if (!(r8 <= r7)) { block = 868; continue; }
              r7 = r1[1];
              r8 = r7.p.p;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = r8.olderPageCursor;
              r7 = r7.p;
              r7 = r7[36];
              r7 = Reflect.apply(r8, r10, [r7]);
              if (!(typeof r7 === "number")) { block = 868; continue; }
              r7 = r1[1];
              r8 = {skipped: true, items: null, hasMore: true};
              r7 = r7.p;
              r7 = r7[36];
              r8.items = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 497:
              handler = 1027;
              r7 = r5[1];
              r7 = r7.seq;
              r5 = r5[0];
              if (r7 <= r5) { block = 559; continue; }
              r5 = r1[1];
              r7 = {skipped: true, stale: true, items: null, hasMore: false};
              r5 = r5.p;
              r5 = r5[36];
              r7.items = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 559:
              handler = 1027;
              r5 = r1[1];
              r7 = {skipped: true, items: null, hasMore: false};
              r5 = r5.p;
              r5 = r5[36];
              r7.items = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 604:
              handler = 1027;
              r5 = r1[1];
              r7 = {skipped: true, stale: true, items: null, hasMore: false};
              r5 = r5.p;
              r5 = r5[36];
              r7.items = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 649:
              handler = 1027;
              r7 = {items: null, hasMore: false};
              r5 = [];
              r7.items = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 686:
              handler = 1027;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 705:
              handler = 1027;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 714:
              handler = 1027;
              r5 = 1;
              if (r3 === r5) { block = 1018; continue; }
              if (r3 === r4) { block = 999; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = r11.p;
              r10 = H.scope(r7);
              r1[0] = r10;
              r13 = void 0;
              r10[0] = r13;
              r10[1] = r13;
              r10[2] = r13;
              r10[3] = r13;
              r10[4] = r13;
              r12 = r7[36];
              r8 = 0;
              if (!r12) { block = 853; continue; }
              r11 = r11.p.p;
              r14 = r11[0];
              r12 = r11[1];
              r12 = r12[8];
              r12 = Reflect.apply(r14, r13, [r12]);
              r12 = r12.messageWatermark;
              r15 = r7[36];
              r14 = r15.map;
              r16 = r11[0];
              r11 = r11[1];
              r11 = r11[8];
              r11 = Reflect.apply(r16, r13, [r11]);
              r11 = r11.normalizeStructuralItem;
              r11 = Reflect.apply(r14, r15, [r11]);
              r8 = Reflect.apply(r12, r13, [r11]);
            case 853:
              handler = 1027;
              r10[0] = r8;
              r10 = r7[36];
              if (!r10) { block = 868; continue; }
              if (r8 > r9) { block = 968; continue; }
            case 868:
              handler = 1027;
              r9 = r1[0];
              r8 = r1[1];
              r10 = false;
              r9[4] = r10;
              r10 = r8.p.p;
              r15 = r10[11];
              r8 = r8.p;
              r22 = r8[0];
              r21 = r8[1];
              r20 = r8[2];
              r19 = r8[4];
              r10 = {onTail: null};
              r9 = make38635(r9);
              r10.onTail = r9;
              r17 = r8[32];
              r23 = void 0;
              r18 = r10;
              r9 = Reflect.apply(r15, r23, [r22, r21, r20, r19, r18, r17]);
              r1[2] = r4;
              r8 = 1;
              r2 = r8;
              r1[3] = r8;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 968:
              handler = 1027;
              r7 = r7[33];
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 999:
              handler = 1027;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1018:
              handler = 1027;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1027:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1038:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1073; continue; }
              if (r3 === r4) { block = 1061; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1061:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1073:
              handler = -1;
              throw r0;
            case 1075:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F37598
  function make37598(env) {
    return H.capture(function fn37598() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r6 = r5[4];
      r4 = void 0;
      r6 = Reflect.apply(r6, r4, []);
      if (!(r6)) {
        r6 = r5[5];
        r6 = r6.current;
        if (r6) {
          r6 = r5[6];
          r7 = r6.current;
          r6 = r5[3];
          if (!(!(r7 === r6))) {
            r6 = r5[8];
            r6 = r6.current;
            if (!(r6)) {
              r6 = r5[44];
              if (!(typeof r6 === "function")) {
                r13 = "Trying to call a non-function";
                r6 = H.invalid(r13);
              }
              r7 = r5[14];
              r6 = r7.current;
              if (r6) {
                r6 = globalThis;
                r8 = H.globalValue("clearTimeout");
                r6 = r7.current;
                r6 = Reflect.apply(r8, r4, [r6]);
              }
              r6 = globalThis;
              r9 = H.globalValue("Math");
              r8 = r9.min;
              r11 = H.globalValue("Math");
              r10 = r11.min;
              r3 = r5[43];
              r0 = 4;
              r12 = Reflect.apply(r10, r11, [r3, r0]);
              r13 = 2;
              r1 = r13 ** r12;
              r2 = 30000;
              r0 = 3000;
              r0 = r0 * r1;
              r9 = Reflect.apply(r8, r9, [r2, r0]);
              r3 = r5[43];
              r0 = 1;
              r0 = r3 + r0;
              r5[43] = r0;
              r8 = H.globalValue("setTimeout");
              r6 = make34432(r5);
              r6 = Reflect.apply(r8, r4, [r6, r9]);
              r7.current = r6;
            } else {
              r5 = r5[28];
              r3 = false;
              r5 = Reflect.apply(r5, r4, [r3]);
            }
            return r4;
          }
        }
      }
      return r4;
    }, env);
  }

  // F37599 · ?anon_0_
  function make37599(env) {
    return H.capture(function fn37599(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 741; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 704; continue; }
              handler = 693;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r13 = 0;
              if (r13 === r5) { block = 409; continue; }
              r5 = 1;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r5 = r1[2];
              r5 = r5.p;
              r5 = r5[4];
              r8 = void 0;
              r5 = Reflect.apply(r5, r8, []);
              if (r5) { block = 362; continue; }
              r5 = r1[2];
              r5 = r5.p;
              r5 = r5[5];
              r5 = r5.current;
              if (!r5) { block = 362; continue; }
              r5 = r1[2];
              r5 = r5.p;
              r5 = r5[7];
              r5 = r5.current;
              if (r5) { block = 362; continue; }
              r7 = r1[1];
              r9 = r1[2];
              r5 = r9.p;
              r11 = r5[12];
              r10 = r7[0];
              r10 = r10.lastSeq;
              r11.current = r10;
              r11 = r5[7];
              r10 = true;
              r11.current = r10;
              r9 = r9.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[14];
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r9.replayBufferedFrames;
              r9 = {bufferedRef: null, receivedSeqRef: null, historyReadyRef: null, apply: null, isStale: null};
              r11 = r5[13];
              r9.bufferedRef = r11;
              r11 = r5[11];
              r9.receivedSeqRef = r11;
              r11 = r5[7];
              r9.historyReadyRef = r11;
              r11 = r7.p;
              r12 = make38637(r11);
              r9.apply = r12;
              r11 = make38638(r11);
              r9.isStale = r11;
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r5[21];
              r9 = r7[1];
              r9 = r9.hasMore;
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r5[23];
              r9 = false;
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r5[41];
              r7 = r7[1];
              r7 = r7.items;
              r7 = Reflect.apply(r9, r8, [r7]);
              r5 = r5[30];
              if (r5) { block = 627; continue; }
              r5 = r1[2];
              r5 = r5.p;
              r7 = r5[42];
              r5 = r5[35];
              r5 = Reflect.apply(r7, r8, [r5]);
              block = 627; continue;
            case 362:
              handler = 693;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 381:
              handler = 693;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 400:
              handler = 693;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 409:
              handler = 693;
              r5 = 1;
              if (r3 === r5) { block = 684; continue; }
              if (r3 === r4) { block = 665; continue; }
              r9 = env.p;
              r1[2] = r9;
              r7 = r9.p;
              r10 = H.scope(r7);
              r1[1] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r11 = void 0;
              r10[1] = r11;
              r12 = r7[4];
              r12 = Reflect.apply(r12, r11, []);
              if (r12) { block = 646; continue; }
              r12 = r7[5];
              r12 = r12.current;
              if (!r12) { block = 646; continue; }
              r14 = r7[9];
              r12 = true;
              r14.current = r12;
              r14 = r7[10];
              r12 = r7[1];
              r14.current = r12;
              if (!r8) { block = 627; continue; }
              r12 = r8.items;
              r12 = r12.length;
              if (!(r12 > r13)) { block = 627; continue; }
              r12 = r7[7];
              r12 = r12.current;
              if (r12) { block = 627; continue; }
              r13 = r7[34];
              r12 = r8.items;
              r8 = r8.hasMore;
              r8 = Reflect.apply(r13, r11, [r12, r8]);
              r10[1] = r8;
              r9 = r9.p.p;
              r10 = r9[16];
              r9 = r8.items;
              r8 = r7[20];
              r7 = make38636(r7);
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 627:
              handler = 693;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 646:
              handler = 693;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 665:
              handler = 693;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 684:
              handler = 693;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 693:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 704:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 739; continue; }
              if (r3 === r4) { block = 727; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 727:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 739:
              handler = -1;
              throw r0;
            case 741:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37600 · ?anon_0_
  function make37600(env) {
    return H.capture(function fn37600(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 1482; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1445; continue; }
              handler = 1434;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 186; continue; }
              r5 = 1;
              if (r3 === r5) { block = 177; continue; }
              if (r3 === r4) { block = 158; continue; }
              r7 = r1[2];
              r7[4] = r0;
              r5 = {items: null, hasMore: null, oldestSeq: null, toolResults: null};
              r8 = r7[4];
              r8 = r8.items;
              r5.items = r8;
              r8 = r7[4];
              r8 = r8.hasMore;
              r5.hasMore = r8;
              r8 = r7[4];
              r8 = r8.oldestSeq;
              r5.oldestSeq = r8;
              r8 = r7[4];
              r8 = r8.toolResults;
              r5.toolResults = r8;
              r7[0] = r5;
              r5 = true;
              r7[3] = r5;
              block = 365; continue;
            case 158:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 177:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 186:
              handler = 1434;
              r7 = 1;
              if (r3 === r7) { block = 1425; continue; }
              if (r3 === r4) { block = 1406; continue; }
              r9 = env.p;
              r1[3] = r9;
              r5 = r9.p;
              r10 = H.scope(r5);
              r1[2] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r8 = void 0;
              r10[1] = r8;
              r10[2] = r8;
              r10[3] = r8;
              r10[4] = r8;
              r10[5] = r8;
              r10[6] = r8;
              r11 = r5[4];
              r11 = Reflect.apply(r11, r8, []);
              if (r11) { block = 1387; continue; }
              r11 = r5[5];
              r11 = r11.current;
              if (!r11) { block = 1387; continue; }
              r11 = r10[0];
              r11 = r11.skipped;
              r12 = true;
              r11 = r11 === r12;
              r10[1] = r11;
              r11 = r10[0];
              r11 = r11.tailInstalled;
              if (r11 === r12) { block = 1357; continue; }
              r11 = r10[0];
              r11 = r11.stale;
              r11 = r11 === r12;
              r10[2] = r11;
              r11 = false;
              r10[3] = r11;
              r10 = r10[0];
              r10 = r10.resyncRequired;
              if (r10) { block = 1294; continue; }
            case 365:
              handler = 1434;
              r10 = r1[3];
              r10 = r10.p;
              r10 = r10[4];
              r14 = void 0;
              r10 = Reflect.apply(r10, r14, []);
              if (r10) { block = 1275; continue; }
              r10 = r1[3];
              r10 = r10.p;
              r10 = r10[5];
              r10 = r10.current;
              if (!r10) { block = 1275; continue; }
              r10 = r1[2];
              r10 = r10[0];
              r10 = r10.items;
              r1[1] = r10;
              r12 = null;
              if (!(r10 == r12)) { block = 443; continue; }
              r10 = [];
              r1[1] = r10;
            case 443:
              handler = 1434;
              r13 = r1[2];
              r10 = r1[3];
              r16 = r1[1];
              r15 = r16.map;
              r11 = r10.p.p;
              r17 = r11[0];
              r11 = r11[1];
              r11 = r11[8];
              r11 = Reflect.apply(r17, r14, [r11]);
              r11 = r11.normalizeStructuralItem;
              r11 = Reflect.apply(r15, r16, [r11]);
              r13[5] = r11;
              r10 = r10.p;
              r10 = r10[4];
              r10 = Reflect.apply(r10, r14, []);
              if (r10) { block = 1256; continue; }
              r10 = r1[3];
              r10 = r10.p;
              r10 = r10[5];
              r10 = r10.current;
              if (!r10) { block = 1256; continue; }
              r11 = r1[2];
              r10 = r1[3];
              r13 = r10.p.p;
              r15 = r13[0];
              r13 = r13[1];
              r13 = r13[8];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.messageWatermark;
              r13 = r11[5];
              r13 = Reflect.apply(r15, r14, [r13]);
              r11[6] = r13;
              r10 = r10.p;
              r19 = r10[24];
              r18 = r11[5];
              r17 = r11[6];
              r10 = r11[2];
              r13 = r11[0];
              r16 = r13.toolResults;
              r11 = r11[3];
              r15 = void 0;
              if (r11) { block = 660; continue; }
              r11 = r1[2];
              r11 = r11[0];
              r13 = r11.hasMore;
              r11 = true;
              r15 = void 0;
              if (!(r13 === r11)) { block = 660; continue; }
              r11 = r1[2];
              r11 = r11[0];
              r15 = r11.oldestSeq;
            case 660:
              handler = 1434;
              r23 = !r10;
              r10 = r1[3];
              r11 = true;
              r27 = void 0;
              r26 = r18;
              r25 = true;
              r24 = r17;
              r22 = r16;
              r21 = r15;
              r13 = Reflect.apply(r19, r27, [r26, r25, r24, r23, r22, r21]);
              r10 = r10.p;
              r10 = r10[4];
              r10 = Reflect.apply(r10, r14, []);
              if (r10) { block = 861; continue; }
              r10 = r1[3];
              r10 = r10.p;
              r10 = r10[5];
              r10 = r10.current;
              if (!r10) { block = 861; continue; }
              r10 = r1[2];
              r13 = r1[3];
              r18 = r13.p.p;
              r16 = r18[0];
              r15 = r18[1];
              r15 = r15[13];
              r15 = Reflect.apply(r16, r14, [r15]);
              r17 = r15.prefetchAttachmentDims;
              r13 = r13.p;
              r16 = r13[0];
              r25 = r13[1];
              r24 = r10[5];
              r10 = {max: null, concurrency: null};
              r20 = r18[0];
              r19 = r18[1];
              r19 = r19[13];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.maxPerInstall;
              r19 = Reflect.apply(r19, r14, []);
              r10.max = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[13];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.fullInstallConcurrency;
              r18 = Reflect.apply(r18, r14, []);
              r10.concurrency = r18;
              r27 = void 0;
              r26 = r16;
              r23 = r10;
              r10 = Reflect.apply(r17, r27, [r26, r25, r24, r23]);
            case 861:
              handler = 1434;
              r13 = r1[2];
              r10 = r1[3];
              r10 = r10.p;
              r16 = r10[21];
              r15 = r13[0];
              r15 = r15.hasMore;
              r15 = r15 === r11;
              r15 = Reflect.apply(r16, r14, [r15]);
              r15 = r10[25];
              r13 = r13[6];
              r13 = Reflect.apply(r15, r14, [r13, r11]);
              r15 = r10[22];
              r13 = "";
              r13 = Reflect.apply(r15, r14, [r13]);
              r10 = r10[15];
              r10 = r10.current;
              if (!r10) { block = 965; continue; }
              r10 = r1[3];
              r13 = globalThis;
              r13 = H.globalValue("clearTimeout");
              r10 = r10.p;
              r10 = r10[15];
              r10 = r10.current;
              r10 = Reflect.apply(r13, r14, [r10]);
            case 965:
              handler = 1434;
              r10 = r1[3];
              r10 = r10.p;
              r13 = r10[15];
              r13.current = r12;
              r10 = r10[14];
              r10 = r10.current;
              if (!r10) { block = 1035; continue; }
              r10 = r1[3];
              r13 = globalThis;
              r15 = H.globalValue("clearTimeout");
              r10 = r10.p;
              r13 = r10[14];
              r13 = r13.current;
              r13 = Reflect.apply(r15, r14, [r13]);
              r10 = r10[14];
              r10.current = r12;
            case 1035:
              handler = 1434;
              r10 = r1[2];
              r10 = r10[0];
              r10 = r10.hasMore;
              if (!(r10 === r11)) { block = 1167; continue; }
              r10 = r1[2];
              r10 = r10[1];
              if (r10) { block = 1167; continue; }
              r10 = r1[3];
              r10 = r10.p;
              r10 = r10[19];
              r10 = r10.current;
              if (!r10) { block = 1114; continue; }
              r10 = r1[3];
              r11 = globalThis;
              r11 = H.globalValue("clearTimeout");
              r10 = r10.p;
              r10 = r10[19];
              r10 = r10.current;
              r10 = Reflect.apply(r11, r14, [r10]);
            case 1114:
              handler = 1434;
              r10 = r1[2];
              r12 = r1[3];
              r11 = r12.p;
              r11 = r11[19];
              r13 = globalThis;
              r13 = H.globalValue("setTimeout");
              r12 = r12.p.p;
              r12 = r12[4];
              r10 = r10.p;
              r10 = make38639(r10);
              r10 = Reflect.apply(r13, r14, [r10, r12]);
              r11.current = r10;
            case 1167:
              handler = 1434;
              r10 = r1[2];
              r11 = r10[2];
              if (!r11) { block = 1237; continue; }
              r11 = r1[3];
              r11 = r11.p;
              r13 = r11[26];
              r12 = r11[3];
              r11 = false;
              r13 = Reflect.apply(r13, r14, [r11, r12]);
              r12 = r13.then;
              r10 = r10.p;
              r11 = make38640(r10);
              r12 = Reflect.apply(r12, r13, [r11]);
              r11 = r12.finally;
              r10 = make38641(r10);
              r10 = Reflect.apply(r11, r12, [r10]);
            case 1237:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 1256:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 1275:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 1294:
              handler = 1434;
              r9 = r9.p.p;
              r14 = r9[9];
              r26 = r5[0];
              r25 = r5[1];
              r24 = r5[2];
              r23 = r5[4];
              r21 = r5[32];
              r27 = void 0;
              r22 = void 0;
              r9 = Reflect.apply(r14, r27, [r26, r25, r24, r23, r22, r21]);
              r1[4] = r7;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 1357:
              handler = 1434;
              r7 = r5[28];
              r5 = false;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1387:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1406:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1425:
              handler = 1434;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1434:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1445:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1480; continue; }
              if (r3 === r4) { block = 1468; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1468:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1480:
              handler = -1;
              throw r0;
            case 1482:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38632
  function make38632(env) {
    return H.capture(function fn38632(arg1) {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_upsertMessagesMany = value5.upsertMessagesMany;
      const get_p = env.p;
      const value6 = get_p[0];
      const get_slice = value6.slice;
      const value7 = env[0];
      const value8 = env[1];
      const value9 = Reflect.apply(get_slice, value6, [value7, value8]);
      return get_upsertMessagesMany(arg1, value9);
    }, env);
  }

  // F38633 · ?anon_0_
  function make38633(env) {
    return H.capture(function fn38633() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 782; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r18 = 0;
              r5 = 1;
              r17 = "iterator.next() did not return an object";
              r16 = void 0;
              r15 = Symbol;
              r14 = "iterator is not an object";
              r8 = env.p;
              r13 = r8.p;
              r12 = r8.p.p.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r19 === r7) { block = 748; continue; }
            case 92:
              handler = 713;
              r2 = r4;
              r1[8] = r4;
              r19 = r1[7];
              if (r18 === r19) { block = 379; continue; }
              if (r5 === r19) { block = 229; continue; }
              r24 = r1[3];
              r21 = r1[6];
              r6 = r21;
              r1[5] = r18;
              r23 = r8;
              r20 = H.method(r24, r23);
              if (r20 === r16) { block = 189; continue; }
              r19 = r1[3];
              r19 = Reflect.apply(r20, r19, [r21]);
              r24 = r19;
              r23 = r9;
              r20 = H.verify(r24, r23);
              r20 = r19.done;
              if (r20) { block = 180; continue; }
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              return r19;
            case 180:
              handler = 713;
              r1[1] = r19;
              block = 586; continue;
            case 189:
              handler = 713;
              r24 = r1[3];
              r23 = r10;
              r20 = H.method(r24, r23);
              if (r20 === r16) { block = 219; continue; }
              r19 = r1[3];
              r24 = Reflect.apply(r20, r19, []);
              r23 = r11;
              r19 = H.verify(r24, r23);
            case 219:
              handler = 713;
              r24 = "yield* delegate must have a .throw() method";
              r19 = H.invalid(r24);
            case 229:
              handler = 713;
              r1[5] = r5;
              if (r3 === r5) { block = 370; continue; }
              r1[0] = r0;
              if (r3 === r4) { block = 260; continue; }
              r1[5] = r18;
              r21 = r0;
              block = 538; continue;
            case 260:
              handler = 713;
              r1[0] = r0;
              r1[5] = r18;
              r24 = r1[3];
              r23 = r10;
              r22 = H.method(r24, r23);
              if (r22 === r16) { block = 351; continue; }
              r20 = r1[3];
              r19 = r1[0];
              r19 = Reflect.apply(r22, r20, [r19]);
              r24 = r19;
              r23 = r11;
              r20 = H.verify(r24, r23);
              r20 = r19.done;
              if (r20) { block = 327; continue; }
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              return r19;
            case 327:
              handler = 713;
              r20 = r19.value;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 351:
              handler = 713;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 370:
              handler = 713;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 379:
              handler = 713;
              if (r3 === r5) { block = 704; continue; }
              if (r3 === r4) { block = 685; continue; }
              r19 = H.scope(r13);
              r1[4] = r19;
              r19[0] = r16;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r22 = r12[0];
              r20 = r12[1];
              r20 = r20[13];
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r20.maxPerInstall;
              r20 = Reflect.apply(r20, r16, []);
              r19[0] = r20;
              r20 = make39097(r19);
              r19[1] = r20;
              r20 = r13[0];
              r20 = r20 - r5;
              r19[3] = r20;
              r19 = r19[3];
              if (!(r19 >= r18)) { block = 637; continue; }
            case 483:
              handler = 713;
              r19 = r1[4];
              r19 = r19[1];
              r20 = Reflect.apply(r19, r16, []);
              r19 = r15.iterator;
              r19 = r20[r19];
              r19 = Reflect.apply(r19, r20, []);
              r1[3] = r19;
              r24 = r19;
              r23 = r14;
              r20 = H.verify(r24, r23);
              r19 = r19.next;
              r1[2] = r19;
              r1[0] = r16;
              r21 = void 0;
            case 538:
              handler = 713;
              r20 = r1[2];
              r19 = r1[3];
              r19 = Reflect.apply(r20, r19, [r21]);
              r24 = r19;
              r23 = r17;
              r20 = H.verify(r24, r23);
              r1[1] = r19;
              r20 = r19.done;
              if (r20) { block = 586; continue; }
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              return r19;
            case 586:
              handler = 713;
              r19 = r1[4];
              r20 = r1[1];
              r20 = r20.value;
              r19[2] = r20;
              r20 = r19[2];
              r19 = r1[4];
              if (r20) { block = 656; continue; }
              r20 = r19[3];
              r20 = r20 - r5;
              r19[3] = r20;
              r20 = r19[3];
              if (r20 >= r18) { block = 483; continue; }
            case 637:
              handler = 713;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 656:
              handler = 713;
              r19 = r19[2];
              r20 = r19.v;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 685:
              handler = 713;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 704:
              handler = 713;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 713:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[6] = r19;
              r19 = r1[5];
              if (r18 === r19) { block = 739; continue; }
              r1[7] = r4;
              block = 92; continue;
            case 739:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 748:
              handler = -1;
              if (r3 === r5) { block = 780; continue; }
              if (r3 === r4) { block = 768; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 768:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 780:
              handler = -1;
              throw r0;
            case 782:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38634
  function make38634(env) {
    return H.capture(function fn38634(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "compaction";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.compactionState;
        r2 = "running";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F38635 · onTail
  function make38635(env) {
    return H.capture(function onTail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env.p;
      r3 = r2[4];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r3 = r2[5];
        r3 = r3.current;
        if (r3) {
          r4 = env;
          r3 = arg1;
          r9 = r3.items;
          r8 = r9.map;
          r5 = env.p.p;
          r6 = r5[0];
          r5 = r5[1];
          r7 = r5[8];
          r7 = Reflect.apply(r6, r0, [r7]);
          r7 = r7.normalizeStructuralItem;
          r8 = Reflect.apply(r8, r9, [r7]);
          r5 = r5[8];
          r5 = Reflect.apply(r6, r0, [r5]);
          r5 = r5.messageWatermark;
          r5 = Reflect.apply(r5, r0, [r8]);
          r1 = true;
          r4[4] = r1;
          r2[36] = r8;
          r4 = r3.hasMore;
          r2[37] = r4;
          r7 = r2[24];
          r11 = r3.toolResults;
          r10 = r3.oldestSeq;
          r16 = void 0;
          r15 = r8;
          r14 = true;
          r13 = r5;
          r12 = true;
          r4 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11, r10]);
          r4 = r2[25];
          r4 = Reflect.apply(r4, r0, [r5, r1]);
          r4 = r3.hasMore;
          if (!(r4)) {
            r4 = r2[18];
            r4.current = r1;
          }
          r4 = r2[21];
          r3 = r3.hasMore;
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r2[22];
          r3 = "";
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = r2[23];
          r1 = false;
          r3 = Reflect.apply(r3, r0, [r1]);
          r2 = r2[15];
          r3 = r2.current;
          if (r3) {
            r3 = globalThis;
            r4 = H.globalValue("clearTimeout");
            r3 = r2.current;
            r3 = Reflect.apply(r4, r0, [r3]);
          }
          r1 = null;
          r2.current = r1;
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F38636
  function make38636(env) {
    return H.capture(function fn38636() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[4];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r3 = r2[5];
        r3 = r3.current;
        r1 = !r3;
      }
      if (!(r1)) {
        r3 = r2[6];
        r4 = r3.current;
        r3 = r2[3];
        r1 = r4 !== r3;
      }
      if (!(r1)) {
        r3 = r2[10];
        r4 = r3.current;
        r3 = r2[1];
        r1 = r4 !== r3;
      }
      if (!(r1)) {
        r2 = r2[7];
        r1 = r2.current;
      }
      return r1;
    }, env);
  }

  // F38637 · apply
  function make38637(env) {
    return H.capture(function apply(arg1) {
      const value = env[27];
      return value(arg1);
    }, env);
  }

  // F38638 · isStale
  function make38638(env) {
    return H.capture(function isStale() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = env;
      r1 = r2[4];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r2 = r2[5];
        r2 = r2.current;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F38639
  function make38639(env) {
    return H.capture(function fn38639() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r3 = env;
      r4 = r3[19];
      r1 = null;
      r4.current = r1;
      r4 = r3[40];
      if (!(typeof r4 === "function")) {
        r20 = "Trying to call a non-function";
        r4 = H.invalid(r20);
      }
      r4 = r3[4];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, []);
      if (!(r4)) {
        r4 = r3[5];
        r4 = r4.current;
        if (r4) {
          r4 = r3[6];
          r5 = r4.current;
          r4 = r3[3];
          if (!(!(r5 === r4))) {
            r4 = r3[39];
            if (!(typeof r4 === "function")) {
              r20 = "Trying to call a non-function";
              r4 = H.invalid(r20);
            }
            r4 = r3[17];
            r5 = r4.current;
            r5 = r5.length;
            r0 = 0;
            r2 = r5 > r0;
            r5 = void 0;
            if (r2) {
              r6 = env.p;
              r7 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r7, r1, [r6]);
              r6 = r6.olderPageCursor;
              r4 = r4.current;
              r5 = Reflect.apply(r6, r1, [r4]);
            }
            r7 = [];
            if (!(!(typeof r5 === "number"))) {
              r4 = r7.push;
              r4 = Reflect.apply(r4, r7, [r5]);
            }
            r4 = r3[36];
            r5 = void 0;
            if (r4) {
              r4 = env.p;
              r6 = r4[0];
              r4 = r4[1];
              r4 = r4[3];
              r4 = Reflect.apply(r6, r1, [r4]);
              r6 = r4.olderPageCursor;
              r4 = r3[36];
              r5 = Reflect.apply(r6, r1, [r4]);
            }
            if (!(!(typeof r5 === "number"))) {
              r4 = r7.push;
              r4 = Reflect.apply(r4, r7, [r5]);
            }
            r4 = r7.length;
            r10 = void 0;
            if (!(r4 === r0)) {
              r4 = globalThis;
              r6 = H.globalValue("Math");
              r5 = r6.min;
              r4 = [];
              r20 = r4;
              r19 = r7;
              r18 = 0;
              r0 = H.append(r20, r19, r18);
              r20 = r5;
              r19 = r4;
              r18 = r6;
              r10 = Reflect.apply(r20, r18, r19);
            }
            if (!(r10 === r1)) {
              r9 = r3[0];
              r8 = r9.messages;
              r20 = r3[1];
              r16 = r3[2];
              r11 = r3[32];
              r12 = "idle";
              r21 = r9;
              r19 = r10;
              r18 = void 0;
              r17 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r5 = Reflect.apply(r8, r21, [r20, r19, r18, r17, r16, r15, r14, r13, r12, r11]);
              r4 = r5.then;
              r3 = make34430(r3);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.catch;
              r3 = make34431(r1);
              r3 = Reflect.apply(r4, r5, [r3]);
            }
          }
        }
      }
      return r1;
    }, env);
  }

  // F38640
  function make38640(env) {
    return H.capture(function fn38640() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r6 = r5[4];
      r4 = void 0;
      r6 = Reflect.apply(r6, r4, []);
      if (!(r6)) {
        r6 = r5[5];
        r6 = r6.current;
        if (r6) {
          r6 = r5[6];
          r7 = r6.current;
          r6 = r5[3];
          if (!(!(r7 === r6))) {
            r6 = r5[8];
            r6 = r6.current;
            if (!(r6)) {
              r6 = r5[44];
              if (!(typeof r6 === "function")) {
                r13 = "Trying to call a non-function";
                r6 = H.invalid(r13);
              }
              r6 = r5[14];
              r7 = r6.current;
              if (r7) {
                r7 = globalThis;
                r8 = H.globalValue("clearTimeout");
                r7 = r6.current;
                r7 = Reflect.apply(r8, r4, [r7]);
              }
              r7 = globalThis;
              r9 = H.globalValue("Math");
              r8 = r9.min;
              r11 = H.globalValue("Math");
              r10 = r11.min;
              r3 = r5[43];
              r0 = 4;
              r12 = Reflect.apply(r10, r11, [r3, r0]);
              r13 = 2;
              r1 = r13 ** r12;
              r2 = 30000;
              r0 = 3000;
              r0 = r0 * r1;
              r8 = Reflect.apply(r8, r9, [r2, r0]);
              r3 = r5[43];
              r0 = 1;
              r0 = r3 + r0;
              r5[43] = r0;
              r7 = H.globalValue("setTimeout");
              r5 = make34432(r5);
              r5 = Reflect.apply(r7, r4, [r5, r8]);
              r6.current = r5;
            }
            return r4;
          }
        }
      }
      return r4;
    }, env);
  }

  // F38641
  function make38641(env) {
    return H.capture(function fn38641() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[5];
      r3 = r3.current;
      if (r3) {
        r2 = r2[28];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F39097 · _loop
  function make39097(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make39256(scope));
    }, env);
  }

  // F39256 · _loop
  function make39256(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 992; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 955; continue; }
              handler = 944;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r8 = 0;
              if (r8 === r7) { block = 741; continue; }
              r5 = 1;
              if (r5 === r7) { block = 243; continue; }
              if (r4 === r7) { block = 188; continue; }
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 160; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[2];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, []);
              if (r7) { block = 131; continue; }
              r7 = r1[0];
              r9 = r1[1];
              r10 = r9[0];
              r7 = r7[2];
              r7 = r10 - r7;
              r9[0] = r7;
              block = 403; continue;
            case 131:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {v: void 0};
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 160:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 179:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 188:
              handler = 944;
              if (r3 === r5) { block = 234; continue; }
              if (r3 === r4) { block = 215; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 215:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 234:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 243:
              handler = 944;
              if (r3 === r5) { block = 732; continue; }
              if (r3 === r4) { block = 713; continue; }
              r9 = r1[0];
              r7 = r1[1];
              r9[0] = r0;
              r7 = r7.p;
              r7 = r7[2];
              r12 = void 0;
              r7 = Reflect.apply(r7, r12, []);
              if (r7) { block = 684; continue; }
              r7 = r1[0];
              r9 = r7[0];
              if (r9) { block = 329; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r10 = {v: void 0};
              r9 = {value: null, done: true};
              r9.value = r10;
              return r9;
            case 329:
              handler = 944;
              r7 = r7[0];
              r7 = r7.length;
              if (!(r7 > r8)) { block = 431; continue; }
              r10 = r1[0];
              r7 = r1[1];
              r13 = r10[0];
              r11 = r13.map;
              r9 = r7.p.p.p;
              r14 = r9[0];
              r9 = r9[1];
              r9 = r9[8];
              r9 = Reflect.apply(r14, r12, [r9]);
              r9 = r9.normalizeStructuralItem;
              r9 = Reflect.apply(r11, r13, [r9]);
              r10[1] = r9;
              r7 = r7[0];
              if (r7 > r8) { block = 495; continue; }
            case 403:
              handler = 944;
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r9 = r8[20];
              r8 = void 0;
              r7 = make39311(r7);
              r7 = Reflect.apply(r9, r8, [r7]);
            case 431:
              handler = 944;
              r7 = r1[1];
              r7 = r7.p.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.yieldToMain;
              r8 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 495:
              handler = 944;
              r14 = r1[0];
              r7 = r1[1];
              r8 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.min;
              r9 = r7[0];
              r13 = r7.p.p.p;
              r15 = r13[0];
              r8 = r13[1];
              r8 = r8[13];
              r8 = Reflect.apply(r15, r12, [r8]);
              r8 = r8.maxPerInstall;
              r8 = Reflect.apply(r8, r12, []);
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r14[2] = r8;
              r9 = r13[0];
              r8 = r13[1];
              r8 = r8[13];
              r8 = Reflect.apply(r9, r12, [r8]);
              r11 = r8.prefetchAttachmentDims;
              r7 = r7.p.p;
              r10 = r7[0];
              r18 = r7[1];
              r17 = r14[1];
              r7 = {max: null, concurrency: null};
              r14 = r14[2];
              r7.max = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[13];
              r13 = Reflect.apply(r14, r12, [r13]);
              r13 = r13.fullInstallConcurrency;
              r13 = Reflect.apply(r13, r12, []);
              r7.concurrency = r13;
              r20 = void 0;
              r19 = r10;
              r16 = r7;
              r7 = Reflect.apply(r11, r20, [r19, r18, r17, r16]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 684:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 713:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 732:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 741:
              handler = 944;
              r5 = 1;
              if (r3 === r5) { block = 935; continue; }
              if (r3 === r4) { block = 916; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = r7.p.p.p;
              r9 = H.scope(r8);
              r1[0] = r9;
              r11 = void 0;
              r9[0] = r11;
              r9[1] = r11;
              r9[2] = r11;
              r9 = r7.p;
              r9 = r9[2];
              r9 = Reflect.apply(r9, r11, []);
              if (r9) { block = 887; continue; }
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.readConversationBehindChunk;
              r8 = r7.p.p;
              r9 = r8[0];
              r9 = r9.session;
              r8 = r8[1];
              r7 = r7[3];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 887:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 916:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 935:
              handler = 944;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 944:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 955:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 990; continue; }
              if (r3 === r4) { block = 978; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 978:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 990:
              handler = -1;
              throw r0;
            case 992:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39311
  function make39311(env) {
    return H.capture(function fn39311(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_upsertMessagesMany = value4.upsertMessagesMany;
      const value5 = env[1];
      return get_upsertMessagesMany(arg1, value5);
    }, env);
  }

  return make2515(void 0);
};
