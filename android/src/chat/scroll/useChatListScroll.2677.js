// Metro 2677 · useChatListScroll
module.exports = function(H) {
  // F2678
  function make2678(env) {
    return H.capture(function module2677(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatListScroll = make17912(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      imported2.Platform;
      return void 0;
    }, env);
  }

  // F17912 · useChatListScroll
  function make17912(env) {
    return H.capture(function useChatListScroll(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48;
      r4 = H.scope(env);
      r5 = arg1;
      r36 = r5.sessionId;
      r4[0] = r36;
      r6 = r5.historySettled;
      r16 = r5.messages;
      r4[1] = r16;
      r13 = r5.flatRows;
      r34 = r5.renderRows;
      r6 = r5.flatIndexOfRow;
      r10 = r5.hasMore;
      r4[2] = r10;
      r35 = r5.loadingOlder;
      r32 = r5.loadOlder;
      r28 = r5.lastSendAtRef;
      r15 = r5.listAtBottom;
      r8 = r5.followReplies;
      r7 = r5.visible;
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = true;
      }
      r6 = env;
      r4[3] = r7;
      r4[4] = r1;
      r4[5] = r1;
      r4[6] = r1;
      r4[7] = r1;
      r4[8] = r1;
      r4[9] = r1;
      r4[10] = r1;
      r4[11] = r1;
      r4[12] = r1;
      r4[13] = r1;
      r4[14] = r1;
      r4[15] = r1;
      r4[16] = r1;
      r4[17] = r1;
      r4[18] = r1;
      r4[19] = r1;
      r4[20] = r1;
      r4[21] = r1;
      r4[22] = r1;
      r4[23] = r1;
      r4[24] = r1;
      r4[25] = r1;
      r4[26] = r1;
      r4[27] = r1;
      r4[28] = r1;
      r4[29] = r1;
      r4[30] = r1;
      r4[31] = r1;
      r4[32] = r1;
      r4[33] = r1;
      r4[34] = r1;
      r4[35] = r1;
      r4[36] = r1;
      r4[37] = r1;
      r4[38] = r1;
      r4[39] = r1;
      r4[40] = r1;
      r4[41] = r1;
      r5 = r6[2];
      r9 = r5.useRef;
      r2 = null;
      r29 = Reflect.apply(r9, r1, [r2]);
      r4[4] = r29;
      r9 = r5.useRef;
      r0 = 0;
      r9 = Reflect.apply(r9, r1, [r0]);
      r4[5] = r9;
      r9 = r5.useRef;
      r3 = false;
      r9 = Reflect.apply(r9, r1, [r3]);
      r4[6] = r9;
      r12 = r5.useCallback;
      r11 = [];
      r9 = make28337(r4);
      r12 = Reflect.apply(r12, r1, [r9, r11]);
      r9 = r5.useRef;
      r9 = Reflect.apply(r9, r1, [r3]);
      r4[7] = r9;
      r9 = r5.useRef;
      r9 = Reflect.apply(r9, r1, [r2]);
      r4[8] = r9;
      r14 = r5.useCallback;
      r11 = [];
      r9 = make28338(r4);
      r9 = Reflect.apply(r14, r1, [r9, r11]);
      r11 = r5.useRef;
      r11 = Reflect.apply(r11, r1, [r7]);
      r4[9] = r11;
      r11.current = r7;
      r17 = r5.useCallback;
      r14 = [];
      r11 = make28339(r4);
      r31 = Reflect.apply(r17, r1, [r11, r14]);
      r4[10] = r31;
      r17 = r5.useEffect;
      r14 = [];
      r14[0] = r36;
      r11 = make28340(r4);
      r11 = Reflect.apply(r17, r1, [r11, r14]);
      r14 = r5.useEffect;
      r11 = [];
      r11[0] = r7;
      r11[1] = r31;
      r7 = make28341(r4);
      r7 = Reflect.apply(r14, r1, [r7, r11]);
      r14 = r5.useEffect;
      r11 = [];
      r7 = make28342(r4);
      r7 = Reflect.apply(r14, r1, [r7, r11]);
      r7 = r5.useRef;
      r7 = Reflect.apply(r7, r1, [r2]);
      if (!(!(r28 == r2))) {
        r28 = r7;
      }
      r4[11] = r28;
      r14 = r6[0];
      r11 = r6[1];
      r6 = r11[4];
      r6 = Reflect.apply(r14, r1, [r6]);
      r7 = r6.useChatScrollAnchor;
      r6 = {listRef: null, sendAnchorRequest: null, listAtBottom: null, rows: null, positionHeld: null, nativeReading: null, sessionId: null, followReplies: null};
      r6.listRef = r29;
      r6.sendAnchorRequest = r28;
      r6.listAtBottom = r15;
      r6.rows = r13;
      r6.positionHeld = r12;
      r6.nativeReading = r9;
      r6.sessionId = r36;
      r6.followReplies = r8;
      r7 = Reflect.apply(r7, r1, [r6]);
      r27 = r7.showBackToBottom;
      r4[12] = r27;
      r26 = r7.atBottom;
      r4[13] = r26;
      r24 = r7.scrollToBottom;
      r4[14] = r24;
      r15 = r7.didScrollUp;
      r4[15] = r15;
      r6 = r7.handleListLayout;
      r4[16] = r6;
      r8 = r7.handleContentSizeChange;
      r4[17] = r8;
      r12 = r7.handleScroll;
      r4[18] = r12;
      r13 = r7.handleScrollBeginDrag;
      r4[19] = r13;
      r20 = r7.handleScrollEndDrag;
      r4[20] = r20;
      r19 = r7.handleScrollToIndexFailed;
      r4[21] = r19;
      r23 = r7.positionAtRow;
      r4[22] = r23;
      r22 = r7.handleRowLayout;
      r4[23] = r22;
      r21 = r7.getItemLayout;
      r4[24] = r21;
      r9 = r7.noteListPrefix;
      r4[25] = r9;
      r17 = r7.noteFooterHeight;
      r4[26] = r17;
      r25 = r7.listAtBottom;
      r4[27] = r25;
      r17 = r7.settleCoastDebt;
      r4[28] = r17;
      r7 = r7.layoutTick;
      r4[29] = r7;
      r33 = r5.useCallback;
      r30 = [];
      r18 = make28343(r4);
      r18 = Reflect.apply(r33, r1, [r18, r30]);
      r4[30] = r18;
      r33 = r5.useCallback;
      r30 = [];
      r30[0] = r17;
      r17 = make28344(r4);
      r17 = Reflect.apply(r33, r1, [r17, r30]);
      r4[31] = r17;
      r33 = r5.useMemo;
      r30 = [];
      r30[0] = r16;
      r16 = make28345(r4);
      r33 = Reflect.apply(r33, r1, [r16, r30]);
      r37 = r5.useCallback;
      r30 = [];
      r16 = make28346(r4);
      r30 = Reflect.apply(r37, r1, [r16, r30]);
      r38 = r5.useCallback;
      r37 = [];
      r16 = make28347(r4);
      r16 = Reflect.apply(r38, r1, [r16, r37]);
      r11 = r11[7];
      r11 = Reflect.apply(r14, r1, [r11]);
      r14 = r11.useOlderHistory;
      r11 = {sessionId: null, ready: true, hasMore: null, loadingOlder: null, rowCount: null, oldestSeq: null, loadOlder: null, pinTail: null, scrollToOffset: null, userReadingHistory: null, inverted: true};
      r11.sessionId = r36;
      r11.hasMore = r10;
      r11.loadingOlder = r35;
      r34 = r34.length;
      r11.rowCount = r34;
      r11.oldestSeq = r33;
      r11.loadOlder = r32;
      r11.pinTail = r30;
      r11.scrollToOffset = r16;
      r11.userReadingHistory = r15;
      r11 = Reflect.apply(r14, r1, [r11]);
      r4[32] = r11;
      r16 = r5.useCallback;
      r14 = [];
      r14[0] = r13;
      r14[1] = r11;
      r13 = make28348(r4);
      r16 = Reflect.apply(r16, r1, [r13, r14]);
      r4[33] = r16;
      r14 = r5.useCallback;
      r13 = [];
      r13[0] = r15;
      r13[1] = r12;
      r13[2] = r11;
      r12 = make28349(r4);
      r15 = Reflect.apply(r14, r1, [r12, r13]);
      r4[34] = r15;
      r14 = r5.useCallback;
      r13 = [];
      r13[0] = r11;
      r12 = make28350(r4);
      r14 = Reflect.apply(r14, r1, [r12, r13]);
      r4[35] = r14;
      r12 = r5.useRef;
      r12 = Reflect.apply(r12, r1, [r0]);
      r4[36] = r12;
      r12 = r5.useRef;
      r12 = Reflect.apply(r12, r1, [r0]);
      r4[37] = r12;
      r30 = r5.useCallback;
      r13 = [];
      r13[0] = r9;
      r12 = make28351(r4);
      r12 = Reflect.apply(r30, r1, [r12, r13]);
      r4[38] = r12;
      r30 = r5.useCallback;
      r13 = [];
      r13[0] = r9;
      r9 = make28352(r4);
      r13 = Reflect.apply(r30, r1, [r9, r13]);
      r4[39] = r13;
      r30 = r5.useCallback;
      r9 = [];
      r9[0] = r31;
      r9[1] = r8;
      r9[2] = r11;
      r8 = make28353(r4);
      r9 = Reflect.apply(r30, r1, [r8, r9]);
      r4[40] = r9;
      r30 = r5.useCallback;
      r8 = [];
      r8[0] = r31;
      r8[1] = r6;
      r8[2] = r11;
      r6 = make28354(r4);
      r8 = Reflect.apply(r30, r1, [r6, r8]);
      r4[41] = r8;
      r6 = r5.useMemo;
      r5 = [];
      r5[0] = r29;
      r5[1] = r28;
      r5[2] = r27;
      r5[3] = r26;
      r5[4] = r25;
      r5[5] = r24;
      r5[6] = r23;
      r5[7] = r22;
      r5[8] = r21;
      r5[9] = r20;
      r5[10] = r19;
      r5[11] = r18;
      r5[12] = r17;
      r5[13] = r16;
      r5[14] = r15;
      r5[15] = r14;
      r5[16] = r13;
      r5[17] = r12;
      r12 = r11.pending;
      r5[18] = r12;
      r12 = r11.stalled;
      r5[19] = r12;
      r11 = r11.retryLoadOlder;
      r5[20] = r11;
      r5[21] = r10;
      r5[22] = r9;
      r5[23] = r8;
      r5[24] = r7;
      r4 = make28355(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r4;
    }, env);
  }

  // F28337
  function make28337(env) {
    return H.capture(function fn28337() {
      const value = env[6];
      return value.current;
    }, env);
  }

  // F28338
  function make28338(env) {
    return H.capture(function fn28338() {
      const value = env[7];
      return value.current;
    }, env);
  }

  // F28339
  function make28339(env) {
    return H.capture(function fn28339() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r3 = env;
      r4 = r3[9];
      r4 = r4.current;
      if (!(r4)) {
        return r0;
      }
      r4 = r3[4];
      r7 = r4.current;
      r1 = null;
      r2 = r7 == r1;
      r6 = void 0;
      if (!(r2)) {
        r4 = r7.getNativeScrollRef;
        r2 = r4 == r1;
        r6 = void 0;
        if (!(r2)) {
          r6 = Reflect.apply(r4, r7, []);
        }
      }
      if (!(!(r6 == r1))) {
        r6 = null;
      }
      r4 = env.p;
      r7 = r4[0];
      r4 = r4[1];
      r4 = r4[2];
      r4 = Reflect.apply(r7, r0, [r4]);
      if (!(r5)) {
        r5 = r4.attachReadingAnchor;
        r5 = Reflect.apply(r5, r0, [r6]);
      } else {
        r4 = r4.forceAttachReadingAnchor;
        r5 = Reflect.apply(r4, r0, [r6]);
      }
      if (!(r5 === r1)) {
        r4 = r3[8];
        r4.current = r5;
        r3 = r3[7];
        r1 = true;
        r3.current = r1;
        return r0;
      }
      return r0;
    }, env);
  }

  // F28340
  function make28340(env) {
    return H.capture(function fn28340() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_pauseNativeReadingAnchor = value4.pauseNativeReadingAnchor;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_hasActiveProcessFold = value6.hasActiveProcessFold;
      const value7 = env[0];
      const value8 = get_hasActiveProcessFold(value7);
      get_pauseNativeReadingAnchor(value8);
      const value9 = value2[3];
      const value10 = value(value9);
      const get_subscribeProcessFolds = value10.subscribeProcessFolds;
      const fn_update = make34779(env);
      return get_subscribeProcessFolds(fn_update);
    }, env);
  }

  // F28341
  function make28341(env) {
    return H.capture(function fn28341() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[3];
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r5 = r3.detachReadingAnchor;
        r3 = r2[8];
        r4 = r3.current;
        r4 = Reflect.apply(r5, r0, [r4]);
        r1 = null;
        r3.current = r1;
        r3 = r2[7];
        r1 = false;
        r3.current = r1;
        return r0;
      }
      r2 = r2[10];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F28342
  function make28342(env) {
    return H.capture(function fn28342() {
      return make34780(env);
    }, env);
  }

  // F28343
  function make28343(env) {
    return H.capture(function fn28343() {
      const value = env[6];
      value.current = true;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_setReadingCoasting = value5.setReadingCoasting;
      get_setReadingCoasting(true);
      return void 0;
    }, env);
  }

  // F28344
  function make28344(env) {
    return H.capture(function fn28344() {
      const value = env[6];
      value.current = false;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_setReadingCoasting = value5.setReadingCoasting;
      get_setReadingCoasting(false);
      const value6 = env[28];
      value6();
      return void 0;
    }, env);
  }

  // F28345
  function make28345(env) {
    return H.capture(function fn28345() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_olderPageCursor = value4.olderPageCursor;
      const value5 = env[1];
      return get_olderPageCursor(value5);
    }, env);
  }

  // F28346
  function make28346(env) {
    return H.capture(function fn28346() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p;
              r3 = r0[0];
              r0 = r0[1];
              r2 = r0[6];
              r0 = void 0;
              r2 = Reflect.apply(r3, r0, [r2]);
              r4 = r2.traceScroll;
              r3 = {s: null};
              r2 = globalThis;
              r5 = H.globalValue("String");
              r2 = r1[0];
              r6 = Reflect.apply(r5, r0, [r2]);
              r5 = r6.slice;
              r2 = -6;
              r2 = Reflect.apply(r5, r6, [r2]);
              r3.s = r2;
              r2 = "pinTail";
              r2 = Reflect.apply(r4, r0, [r2, r3]);
              handler = 122;
              r1 = r1[4];
              r3 = r1.current;
              r1 = null;
              if (r3 == r1) { block = 120; continue; }
              r2 = r3.scrollToOffset;
              r1 = {offset: 0, animated: false};
              r1 = Reflect.apply(r2, r3, [r1]);
            case 120:
              handler = 122;
              block = 124; continue;
            case 122:
              handler = -1;
              r1 = caught;
            case 124:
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

  // F28347
  function make28347(env) {
    return H.capture(function fn28347(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = globalThis;
              r5 = H.globalValue("Math");
              r4 = r5.max;
              r3 = 0;
              r0 = arg1;
              r4 = Reflect.apply(r4, r5, [r3, r0]);
              r0 = env.p;
              r5 = r0[0];
              r0 = r0[1];
              r3 = r0[6];
              r0 = void 0;
              r3 = Reflect.apply(r5, r0, [r3]);
              r5 = r3.traceScroll;
              r3 = {s: null, target: null};
              r7 = H.globalValue("String");
              r6 = r1[0];
              r8 = Reflect.apply(r7, r0, [r6]);
              r7 = r8.slice;
              r6 = -6;
              r6 = Reflect.apply(r7, r8, [r6]);
              r3.s = r6;
              r6 = H.globalValue("Math");
              r2 = r6.round;
              r2 = Reflect.apply(r2, r6, [r4]);
              r3.target = r2;
              r2 = "toOffset";
              r2 = Reflect.apply(r5, r0, [r2, r3]);
              handler = 170;
              r1 = r1[4];
              r3 = r1.current;
              r1 = null;
              if (r3 == r1) { block = 168; continue; }
              r2 = r3.scrollToOffset;
              r1 = {offset: null, animated: false};
              r1.offset = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 168:
              handler = 170;
              block = 172; continue;
            case 170:
              handler = -1;
              r1 = caught;
            case 172:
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

  // F28348
  function make28348(env) {
    return H.capture(function fn28348() {
      const value = env[6];
      value.current = false;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_discardReadingDebt = value5.discardReadingDebt;
      get_discardReadingDebt();
      const value6 = env[32];
      const get_handleUserDrag = value6.handleUserDrag;
      Reflect.apply(get_handleUserDrag, value6, []);
      const value7 = env[19];
      value7();
      return void 0;
    }, env);
  }

  // F28349
  function make28349(env) {
    return H.capture(function fn28349(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_contentOffset = get_nativeEvent.contentOffset;
      const get_contentSize = get_nativeEvent.contentSize;
      const get_layoutMeasurement = get_nativeEvent.layoutMeasurement;
      const value = env[5];
      const get_y = get_contentOffset.y;
      value.current = get_y;
      const value2 = env[18];
      value2(arg1);
      const value3 = env[32];
      const get_noteScroll = value3.noteScroll;
      const value4 = {offsetY: null, contentHeight: null, viewportHeight: null, armed: null};
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_height = get_contentSize.height;
      const get_height2 = get_layoutMeasurement.height;
      const value5 = get_height - get_height2;
      const get_y2 = get_contentOffset.y;
      const value6 = value5 - get_y2;
      const value7 = Reflect.apply(get_max, global_Math, [0, value6]);
      value4.offsetY = value7;
      const get_height3 = get_contentSize.height;
      value4.contentHeight = get_height3;
      const get_height4 = get_layoutMeasurement.height;
      value4.viewportHeight = get_height4;
      const value8 = env[15];
      const value9 = value8();
      value4.armed = value9;
      Reflect.apply(get_noteScroll, value3, [value4]);
      return void 0;
    }, env);
  }

  // F28350
  function make28350(env) {
    return H.capture(function fn28350() {
      const value = env[32];
      const get_handleStartReached = value.handleStartReached;
      Reflect.apply(get_handleStartReached, value, []);
      return void 0;
    }, env);
  }

  // F28351
  function make28351(env) {
    return H.capture(function fn28351(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r5 = globalThis;
      r6 = H.globalValue("Math");
      r4 = r6.max;
      r0 = 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r6, [r0, r3]);
      r8 = H.globalValue("Math");
      r7 = r8.abs;
      r4 = r2[37];
      r6 = r4.current;
      r6 = r3 - r6;
      r6 = Reflect.apply(r7, r8, [r6]);
      r0 = 2;
      if (!(!(r6 >= r0))) {
        r6 = env.p;
        r7 = r6[0];
        r6 = r6[1];
        r6 = r6[6];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = r6.traceScroll;
        r6 = {s: null, h: null};
        r9 = H.globalValue("String");
        r8 = r2[0];
        r9 = Reflect.apply(r9, r1, [r8]);
        r8 = r9.slice;
        r0 = -6;
        r8 = Reflect.apply(r8, r9, [r0]);
        r6.s = r8;
        r8 = H.globalValue("Math");
        r5 = r8.round;
        r5 = Reflect.apply(r5, r8, [r3]);
        r6.h = r5;
        r5 = "inset";
        r5 = Reflect.apply(r7, r1, [r5, r6]);
      }
      r4.current = r3;
      r3 = r2[25];
      r4 = r4.current;
      r2 = r2[36];
      r2 = r2.current;
      r2 = r4 + r2;
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28352
  function make28352(env) {
    return H.capture(function fn28352(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = globalThis;
      r6 = H.globalValue("Math");
      r4 = r6.round;
      r3 = arg1;
      r3 = r3.nativeEvent;
      r3 = r3.layout;
      r3 = r3.height;
      r4 = Reflect.apply(r4, r6, [r3]);
      r8 = H.globalValue("Math");
      r7 = r8.abs;
      r3 = r2[36];
      r6 = r3.current;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r6 = r4 - r6;
      r6 = Reflect.apply(r7, r8, [r6]);
      r0 = 2;
      if (!(!(r6 >= r0))) {
        r6 = env.p;
        r7 = r6[0];
        r6 = r6[1];
        r6 = r6[6];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = r6.traceScroll;
        r6 = {s: null, h: null};
        r8 = H.globalValue("String");
        r5 = r2[0];
        r8 = Reflect.apply(r8, r1, [r5]);
        r5 = r8.slice;
        r0 = -6;
        r5 = Reflect.apply(r5, r8, [r0]);
        r6.s = r5;
        r6.h = r4;
        r5 = "footer";
        r5 = Reflect.apply(r7, r1, [r5, r6]);
      }
      r5 = r2[26];
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, [r4]);
      r3.current = r4;
      r3 = r2[25];
      r2 = r2[37];
      r2 = r2.current;
      r2 = r2 + r4;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28353
  function make28353(env) {
    return H.capture(function fn28353(arg1, arg2) {
      const value = env[32];
      const get_noteContentHeight = value.noteContentHeight;
      Reflect.apply(get_noteContentHeight, value, [arg2]);
      const value2 = env[17];
      value2(arg1, arg2);
      const value3 = env[10];
      value3(false);
      return void 0;
    }, env);
  }

  // F28354
  function make28354(env) {
    return H.capture(function fn28354(arg1) {
      const value = env[10];
      value(false);
      const value2 = env[32];
      const get_noteViewport = value2.noteViewport;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      Reflect.apply(get_noteViewport, value2, [get_height]);
      const value3 = env[16];
      value3(arg1);
      return void 0;
    }, env);
  }

  // F28355
  function make28355(env) {
    return H.capture(function fn28355() {
      var r0, r1, r2, r3, r4;
      r1 = env;
      r0 = {listRef: null, lastSendAtRef: null, showBackToBottom: null, atBottom: null, listAtBottom: null, scrollToBottom: null, positionAtRow: null, handleRowLayout: null, getItemLayout: null, handleScrollEndDrag: null, handleScrollToIndexFailed: null, handleListMomentumBegin: null, handleListMomentumEnd: null, handleListScrollBeginDrag: null, handleListScrollWithHistory: null, handleListEndReached: null, handleFooterLayout: null, noteListInset: null, olderHistoryPending: null, olderHistoryStalled: null, retryOlderHistory: null, handleListContentSizeChange: null, handleListLayoutWithHistory: null, layoutTick: null};
      r2 = r1[4];
      r0.listRef = r2;
      r2 = r1[11];
      r0.lastSendAtRef = r2;
      r2 = r1[12];
      r0.showBackToBottom = r2;
      r2 = r1[13];
      r0.atBottom = r2;
      r2 = r1[27];
      r0.listAtBottom = r2;
      r2 = r1[14];
      r0.scrollToBottom = r2;
      r2 = r1[22];
      r0.positionAtRow = r2;
      r2 = r1[23];
      r0.handleRowLayout = r2;
      r2 = r1[24];
      r0.getItemLayout = r2;
      r2 = r1[20];
      r0.handleScrollEndDrag = r2;
      r2 = r1[21];
      r0.handleScrollToIndexFailed = r2;
      r2 = r1[30];
      r0.handleListMomentumBegin = r2;
      r2 = r1[31];
      r0.handleListMomentumEnd = r2;
      r2 = r1[33];
      r0.handleListScrollBeginDrag = r2;
      r2 = r1[34];
      r0.handleListScrollWithHistory = r2;
      r2 = r1[35];
      r0.handleListEndReached = r2;
      r2 = r1[39];
      r0.handleFooterLayout = r2;
      r2 = r1[38];
      r0.noteListInset = r2;
      r2 = r1[32];
      r3 = r2.pending;
      r0.olderHistoryPending = r3;
      r3 = r2.stalled;
      if (r3) {
        r3 = r1[2];
      }
      r0.olderHistoryStalled = r3;
      r2 = r2.retryLoadOlder;
      r0.retryOlderHistory = r2;
      r2 = r1[40];
      r0.handleListContentSizeChange = r2;
      r2 = r1[41];
      r0.handleListLayoutWithHistory = r2;
      r1 = r1[29];
      r0.layoutTick = r1;
      return r0;
    }, env);
  }

  // F34779 · update
  function make34779(env) {
    return H.capture(function update() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_pauseNativeReadingAnchor = value4.pauseNativeReadingAnchor;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_hasActiveProcessFold = value6.hasActiveProcessFold;
      const value7 = env[0];
      const value8 = get_hasActiveProcessFold(value7);
      return get_pauseNativeReadingAnchor(value8);
    }, env);
  }

  // F34780
  function make34780(env) {
    return H.capture(function fn34780() {
      const value = env[7];
      value.current = false;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_detachReadingAnchor = value5.detachReadingAnchor;
      const value6 = env[8];
      const get_current = value6.current;
      get_detachReadingAnchor(get_current);
      value6.current = null;
      return void 0;
    }, env);
  }

  return make2678(void 0);
};
