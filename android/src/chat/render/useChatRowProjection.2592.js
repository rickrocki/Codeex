// Metro 2592 · useChatRowProjection
module.exports = function(H) {
  // F2593
  function make2593(env) {
    return H.capture(function module2592(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatRowProjection = make17563(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 12;
      scope[4] = 4;
      const value3 = {renderRows: null, hasMessages: false, statusRunning: false, footerTail: null, turnStartMs: void 0, runningProcessId: null, runningTurn: void 0, runningFacts: void 0, statusDeviceId: "", linkDown: false, listRows: null, flatRows: null, flatIndexOfRow: null, readMarkerRowIndex: -1, readMarkerRowId: null, listWindowSize: 1, initialRowCount: 0, imagePrefetch: null};
      const value4 = [];
      value3.renderRows = value4;
      const value5 = {role: "none", text: ""};
      value3.footerTail = value5;
      const value6 = [];
      value3.listRows = value6;
      const value7 = [];
      value3.flatRows = value7;
      value3.flatIndexOfRow = make17564(void 0);
      const value8 = {refresh: null, cancel: null};
      value8.refresh = make17565(void 0);
      value8.cancel = make17566(void 0);
      value3.imagePrefetch = value8;
      scope[5] = value3;
      return void 0;
    }, env);
  }

  // F17563 · useChatRowProjection
  function make17563(env) {
    return H.capture(function useChatRowProjection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = H.scope(env);
            r12 = arg1;
            r30 = r12.api;
            r11[0] = r30;
            r18 = r12.sessionId;
            r11[1] = r18;
            r26 = r12.messages;
            r11[2] = r26;
            r34 = r12.cwd;
            r11[3] = r34;
            r33 = r12.queue;
            r11[4] = r33;
            r32 = r12.running;
            r11[5] = r32;
            r22 = r12.runningTurn;
            r11[6] = r22;
            r20 = r12.interrupted;
            r19 = r12.questionPending;
            r5 = void 0;
            if (!(r19 === r5)) { block = 92; continue; }
            r19 = false;
          case 92:
            r10 = env;
            r28 = r12.presentedByTurn;
            r11[7] = r28;
            r21 = r12.turnFactsByTurn;
            if (!(r21 === r5)) { block = 138; continue; }
            r14 = r10[0];
            r13 = r10[1];
            r13 = r13[1];
            r13 = Reflect.apply(r14, r5, [r13]);
            r21 = r13.EMPTY_TURN_FACTS;
          case 138:
            r11[8] = r21;
            r16 = r12.stopSummary;
            r11[9] = r16;
            r29 = r12.streamState;
            r14 = r12.clockSkewMs;
            r11[10] = r14;
            r15 = r12.visible;
            r11[11] = r15;
            r27 = r12.t;
            r11[12] = r27;
            r11[13] = r5;
            r11[14] = r5;
            r11[15] = r5;
            r11[16] = r5;
            r11[17] = r5;
            r11[18] = r5;
            r11[19] = r5;
            r11[20] = r5;
            r11[21] = r5;
            r11[22] = r5;
            r11[23] = r5;
            r11[24] = r5;
            r11[25] = r5;
            r11[26] = r5;
            r11[27] = r5;
            r11[28] = r5;
            r11[29] = r5;
            r11[30] = r5;
            r11[31] = r5;
            r11[32] = r5;
            r11[33] = r5;
            r11[34] = r5;
            r11[35] = r5;
            r11[36] = r5;
            r11[37] = r5;
            r11[38] = r5;
            r11[39] = r5;
            r11[40] = r5;
            r11[41] = r5;
            r11[42] = r5;
            r11[43] = r5;
            r31 = r10[0];
            r13 = r10[1];
            r12 = r13[2];
            r12 = Reflect.apply(r31, r5, [r12]);
            r12 = r12.isProjectionFrozen;
            r12 = Reflect.apply(r12, r5, []);
            if (r12) { block = 1751; continue; }
            r12 = r10[2];
            r23 = r12.useState;
            r17 = make27975(r11);
            r17 = Reflect.apply(r23, r5, [r17]);
            r25 = r17;
            r23 = H.begin(r25);
            r17 = r25;
            step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
            r17 = r23;
            r7 = r17 === r5;
            r17 = void 0;
            if (r7) { block = 390; continue; }
            r17 = r24;
          case 390:
            r11[13] = r17;
            r24 = void 0;
            if (r7) { block = 424; continue; }
            step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
            r35 = r23;
            r6 = r35 === r5;
            r24 = void 0;
            r7 = r6;
            if (r6) { block = 424; continue; }
            r24 = r25;
            r7 = r6;
          case 424:
            r11[14] = r24;
            if (r7) { block = 434; continue; }
            H.close(r23, false);
          case 434:
            r23 = r12.useRef;
            r23 = Reflect.apply(r23, r5, [r15]);
            r11[15] = r23;
            r24 = r12.useEffect;
            r23 = [];
            r23[0] = r15;
            r15 = r30.session;
            r23[1] = r15;
            r23[2] = r18;
            r15 = make27976(r11);
            r15 = Reflect.apply(r24, r5, [r15, r23]);
            r15 = r12.useRef;
            r6 = null;
            r15 = Reflect.apply(r15, r5, [r6]);
            r24 = r15.current;
            r7 = r24 == r6;
            r23 = void 0;
            if (r7) { block = 516; continue; }
            r23 = r24.api;
          case 516:
            if (!(r23 === r30)) { block = 534; continue; }
            r23 = r15.current;
            r23 = r23.sessionId;
            if (r23 === r18) { block = 581; continue; }
          case 534:
            r23 = {api: null, sessionId: null, value: null};
            r23.api = r30;
            r23.sessionId = r18;
            r24 = r13[4];
            r24 = Reflect.apply(r31, r5, [r24]);
            r24 = r24.createChatRenderProjection;
            r24 = Reflect.apply(r24, r5, []);
            r23.value = r24;
            r15.current = r23;
          case 581:
            r15 = r15.current;
            r23 = r15.value;
            r11[16] = r23;
            r15 = r13[5];
            r15 = Reflect.apply(r31, r5, [r15]);
            r15 = r15.useActionCards;
            r15 = Reflect.apply(r15, r5, [r30, r18]);
            r11[17] = r15;
            r25 = r12.useMemo;
            r24 = [];
            r24[0] = r26;
            r24[1] = r34;
            r24[2] = r33;
            r24[3] = r32;
            r24[4] = r28;
            r24[5] = r27;
            r24[6] = r21;
            r24[7] = r23;
            r23 = make27977(r11);
            r25 = Reflect.apply(r25, r5, [r23, r24]);
            r11[18] = r25;
            r24 = r12.useMemo;
            r23 = [];
            r23[0] = r25;
            r23[1] = r15;
            r23[2] = r32;
            r23[3] = r22;
            r15 = make27978(r11);
            r15 = Reflect.apply(r24, r5, [r15, r23]);
            r11[19] = r15;
            r24 = r12.useMemo;
            r23 = [];
            r23[0] = r15;
            r23[1] = r16;
            r23[2] = r26;
            r16 = make27979(r11);
            r28 = Reflect.apply(r24, r5, [r16, r23]);
            r11[20] = r28;
            r16 = r26.length;
            r3 = 0;
            r9 = r16 > r3;
            r11[21] = r9;
            r16 = r26.length;
            r2 = 1;
            r0 = r16 - r2;
            r23 = "workflow";
            r16 = void 0;
            if (!(r3 <= r0)) { block = 821; continue; }
          case 789:
            r24 = r26[r0];
            r24 = r24.kind;
            r1 = r0;
            if (!(r24 === r23)) { block = 817; continue; }
            r0 = r1 - r2;
            r16 = void 0;
            if (r3 <= r0) { block = 789; continue; }
            block = 821; continue;
          case 817:
            r16 = r26[r1];
          case 821:
            r11[22] = r16;
            r27 = r32;
            if (!r27) { block = 834; continue; }
            r27 = !r20;
          case 834:
            if (!r27) { block = 840; continue; }
            r27 = !r19;
          case 840:
            r11[23] = r27;
            r23 = r12.useMemo;
            r20 = [];
            r20[0] = r28;
            r19 = make27980(r11);
            r25 = Reflect.apply(r23, r5, [r19, r20]);
            r11[24] = r25;
            r23 = r12.useMemo;
            r20 = [];
            r20[0] = r28;
            r19 = make27981(r11);
            r19 = Reflect.apply(r23, r5, [r19, r20]);
            r11[25] = r19;
            r24 = r12.useMemo;
            r23 = [];
            r23[0] = r19;
            r20 = make27982(r11);
            r24 = Reflect.apply(r24, r5, [r20, r23]);
            r11[26] = r24;
            r23 = r12.useMemo;
            r20 = [];
            r20[0] = r19;
            r19 = make27983(r11);
            r23 = Reflect.apply(r23, r5, [r19, r20]);
            r11[27] = r23;
            r20 = r12.useMemo;
            r19 = [];
            r19[0] = r27;
            r19[1] = r32;
            r19[2] = r22;
            r19[3] = r16;
            r19[4] = r28;
            r19[5] = r23;
            r16 = make27984(r11);
            r22 = Reflect.apply(r20, r5, [r16, r19]);
            r11[28] = r22;
            r19 = r12.useMemo;
            r16 = [];
            r16[0] = r15;
            r16[1] = r22;
            r15 = make27985(r11);
            r15 = Reflect.apply(r19, r5, [r15, r16]);
            r11[29] = r15;
            r16 = r12.useRef;
            r16 = Reflect.apply(r16, r5, [r6]);
            r19 = r16.current;
            if (!r19) { block = 1083; continue; }
            r19 = r16.current;
            r19 = r19.messages;
            if (!(r19 === r26)) { block = 1083; continue; }
            r19 = r16.current;
            r19 = r19.live;
            if (r19 === r21) { block = 1132; continue; }
          case 1083:
            r19 = {messages: null, live: null, value: null};
            r19.messages = r26;
            r19.live = r21;
            r20 = r13[1];
            r20 = Reflect.apply(r31, r5, [r20]);
            r20 = r20.turnFactsByTurnOf;
            r20 = Reflect.apply(r20, r5, [r26, r21]);
            r19.value = r20;
            r16.current = r19;
          case 1132:
            r16 = r16.current;
            r20 = r16.value;
            r11[30] = r20;
            r19 = r12.useMemo;
            r16 = [];
            r16[0] = r20;
            r16[1] = r22;
            r16[2] = r15;
            r15 = make27986(r11);
            r21 = Reflect.apply(r19, r5, [r15, r16]);
            r11[31] = r21;
            r16 = r12.useMemo;
            r15 = [];
            r15[0] = r28;
            r15[1] = r17;
            r15[2] = r14;
            r14 = make27987(r11);
            r16 = Reflect.apply(r16, r5, [r14, r15]);
            r11[32] = r16;
            r17 = r12.useMemo;
            r15 = [];
            r15[0] = r28;
            r15[1] = r16;
            r14 = make27988(r11);
            r14 = Reflect.apply(r17, r5, [r14, r15]);
            r11[33] = r14;
            r17 = r12.useMemo;
            r15 = [];
            r15[0] = r14;
            r15[1] = r23;
            r14 = make27989(r11);
            r20 = Reflect.apply(r17, r5, [r14, r15]);
            r11[34] = r20;
            r17 = r12.useMemo;
            r15 = [];
            r15[0] = r20;
            r14 = make27990(r11);
            r19 = Reflect.apply(r17, r5, [r14, r15]);
            r11[35] = r19;
            r26 = r12.useSyncExternalStore;
            r14 = r13[10];
            r14 = Reflect.apply(r31, r5, [r14]);
            r17 = r14.subscribeLoadBudget;
            r14 = r13[10];
            r14 = Reflect.apply(r31, r5, [r14]);
            r15 = r14.currentLoadBudget;
            r14 = r13[10];
            r14 = Reflect.apply(r31, r5, [r14]);
            r14 = r14.currentLoadBudget;
            r17 = Reflect.apply(r26, r5, [r17, r15, r14]);
            r14 = r13[11];
            r14 = Reflect.apply(r31, r5, [r14]);
            r15 = r14.useImagePrefetch;
            r14 = {api: null, sessionId: null, rows: null, enabled: null};
            r14.api = r30;
            r14.sessionId = r18;
            r14.rows = r19;
            r17 = r17.imagePrefetch;
            r14.enabled = r17;
            r14 = Reflect.apply(r15, r5, [r14]);
            r11[36] = r14;
            r18 = r12.useEffect;
            r17 = [];
            r15 = make27991(r10);
            r15 = Reflect.apply(r18, r5, [r15, r17]);
            r18 = r12.useCallback;
            r15 = r20.length;
            r17 = [];
            r17[0] = r15;
            r15 = make27992(r11);
            r18 = Reflect.apply(r18, r5, [r15, r17]);
            r11[37] = r18;
            r7 = r10[4];
            r11[38] = r7;
            r15 = globalThis;
            r26 = H.globalValue("Math");
            r17 = r26.min;
            r15 = r19.length;
            r8 = r10[3];
            r15 = Reflect.apply(r17, r26, [r15, r8]);
            r11[39] = r15;
            r17 = -1;
            if (!r16) { block = 1532; continue; }
            r17 = r16.rowIndex;
          case 1532:
            r11[40] = r17;
            r8 = r17 >= r3;
            r16 = null;
            if (!r8) { block = 1572; continue; }
            r32 = r28[r17];
            r8 = r32 == r6;
            r26 = void 0;
            if (r8) { block = 1563; continue; }
            r26 = r32.id;
          case 1563:
            if (!(r26 == r6)) { block = 1569; continue; }
            r26 = null;
          case 1569:
            r16 = r26;
          case 1572:
            r11[41] = r16;
            r26 = r13[14];
            r26 = Reflect.apply(r31, r5, [r26]);
            r32 = r26.sessionDeviceId;
            r26 = r30.session;
            r26 = Reflect.apply(r32, r5, [r26]);
            r11[42] = r26;
            r13 = r13[15];
            r13 = Reflect.apply(r31, r5, [r13]);
            r13 = r13.useOfflineReason;
            r13 = Reflect.apply(r13, r5, [r30]);
            r6 = r13 !== r6;
            if (r6) { block = 1640; continue; }
            r13 = "offline";
            r6 = r29 === r13;
          case 1640:
            if (r6) { block = 1653; continue; }
            r13 = "no-network";
            r6 = r29 === r13;
          case 1653:
            r11[43] = r6;
            r13 = r12.useMemo;
            r12 = [];
            r12[0] = r28;
            r12[1] = r9;
            r12[2] = r27;
            r12[3] = r26;
            r12[4] = r6;
            r12[5] = r25;
            r12[6] = r24;
            r12[7] = r23;
            r12[8] = r22;
            r12[9] = r21;
            r12[10] = r20;
            r12[11] = r19;
            r12[12] = r18;
            r12[13] = r17;
            r12[14] = r16;
            r12[15] = r7;
            r12[16] = r15;
            r12[17] = r14;
            r11 = make27993(r11);
            r11 = Reflect.apply(r13, r5, [r11, r12]);
            return r11;
          case 1751:
            r10 = r10[5];
            return r10;
        }
      }
    }, env);
  }

  // F17564 · flatIndexOfRow
  function make17564(env) {
    return H.capture(function flatIndexOfRow() {
      return -1;
    }, env);
  }

  // F17565 · refresh
  function make17565(env) {
    return H.capture(function refresh() {
      return void 0;
    }, env);
  }

  // F17566 · cancel
  function make17566(env) {
    return H.capture(function cancel() {
      return void 0;
    }, env);
  }

  // F27975
  function make27975(env) {
    return H.capture(function fn27975() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[11];
      r1 = null;
      if (r3) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[3];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.takeSessionReadMarker;
        r3 = r2[0];
        r3 = r3.session;
        r2 = r2[1];
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F27976
  function make27976(env) {
    return H.capture(function fn27976() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[11];
      r3 = r5;
      if (r3) {
        r4 = r2[15];
        r4 = r4.current;
        r3 = !r4;
      }
      r4 = r2[15];
      r4.current = r5;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[3];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.takeSessionReadMarker;
      r3 = r2[0];
      r4 = r3.session;
      r3 = r2[1];
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r1 = null;
      if (!(r3 === r1)) {
        r2 = r2[14];
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F27977
  function make27977(env) {
    return H.capture(function fn27977() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_beginActionWork = value4.beginActionWork;
      const value5 = get_beginActionWork();
      const value6 = value2[7];
      const value7 = value(value6);
      const get_measureSync = value7.measureSync;
      const value8 = make34587(env);
      const value9 = get_measureSync("render.project", value8);
      const value10 = value2[6];
      const value11 = value(value10);
      const get_endActionWork = value11.endActionWork;
      const value12 = env[16];
      const get_processedMessages = value12.processedMessages;
      const value13 = Reflect.apply(get_processedMessages, value12, []);
      get_endActionWork("chat:project", value5, value13);
      return value9;
    }, env);
  }

  // F27978
  function make27978(env) {
    return H.capture(function fn27978() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[8];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2.withActionCards;
      r9 = r1[18];
      r8 = r1[17];
      r7 = r1[5];
      r6 = r1[6];
      r10 = void 0;
      r3 = Reflect.apply(r5, r10, [r9, r8, r7, r6]);
      r2 = r1[1];
      r4 = H.pilot.codeexCompletedRows;
      r1 = Reflect.apply(r4, r0, [r2, r3]);
      return r1;
    }, env);
  }

  // F27979
  function make27979(env) {
    return H.capture(function fn27979() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r9 = r7[9];
            if (r9) { block = 16; continue; }
            r8 = r7[19];
            return r8;
          case 16:
            r11 = r7[2];
            r10 = r11.reduce;
            r5 = 0;
            r6 = void 0;
            r8 = make34588(r6);
            r10 = Reflect.apply(r10, r11, [r8, r5]);
            r8 = r9.userCount;
            if (!(r10 === r8)) { block = 329; continue; }
            r11 = {kind: "stopSummary", id: null, view: null};
            r13 = r9.userCount;
            r8 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r12 = r10.concat;
            r10 = "stop-summary-";
            r10 = Reflect.apply(r12, r10, [r13]);
            r11.id = r10;
            r9 = r9.view;
            r11.view = r9;
            r9 = r7[19];
            r10 = r9.length;
            r4 = 1;
            r0 = r10 - r4;
            r3 = -1;
            r10 = "turn-tail";
            r2 = r3;
            if (!(r5 <= r0)) { block = 183; continue; }
          case 143:
            r12 = r7[19];
            r13 = r12[r0];
            r13 = r13.kind;
            r1 = r0;
            r2 = r1;
            r9 = r12;
            if (r13 === r10) { block = 183; continue; }
            r0 = r1 - r4;
            r2 = r3;
            r9 = r12;
            if (r5 <= r0) { block = 143; continue; }
          case 183:
            if (r5 <= r2) { block = 268; continue; }
            r10 = {kind: "turn-tail", id: null, cards: null};
            r12 = r7[9];
            r13 = r12.userCount;
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r8 = "turn-tail-stop-";
            r8 = Reflect.apply(r12, r8, [r13]);
            r10.id = r8;
            r8 = [];
            r8[0] = r11;
            r10.cards = r8;
            r8 = [];
            r16 = r8;
            r15 = r9;
            r14 = 0;
            r3 = H.append(r16, r15, r14);
            H.own(r8, r3, r10, true);
            return r8;
          case 268:
            r8 = r9.slice;
            r8 = Reflect.apply(r8, r9, []);
            r10 = r8[r2];
            r9 = {};
            r16 = r9;
            r15 = r10;
            r12 = H.spread(r16, r15);
            r15 = r10.cards;
            r10 = [];
            r16 = r10;
            r14 = 0;
            r5 = H.append(r16, r15, r14);
            H.own(r10, r5, r11, true);
            H.own(r9, "cards", r10);
            r8[r2] = r9;
            return r8;
          case 329:
            r7 = r7[19];
            return r7;
        }
      }
    }, env);
  }

  // F27980
  function make27980(env) {
    return H.capture(function fn27980() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r6 = r10[20];
            r7 = r6.length;
            r3 = 1;
            r0 = r7 - r3;
            r4 = 0;
            r9 = "workflow";
            r7 = "message";
            r5 = true;
            r8 = "turn-process";
            r2 = r0;
            if (!(r4 <= r2)) { block = 122; continue; }
          case 44:
            r11 = r10[20];
            r12 = r11[r0];
            r13 = r12.kind;
            r1 = r0;
            if (!(r13 === r8)) { block = 73; continue; }
            r13 = r12.running;
            if (r13 === r5) { block = 108; continue; }
          case 73:
            r13 = r12.kind;
            r2 = r1;
            r6 = r11;
            if (!(r13 === r7)) { block = 122; continue; }
            r12 = r12.item;
            r12 = r12.kind;
            r2 = r1;
            r6 = r11;
            if (!(r12 === r9)) { block = 122; continue; }
          case 108:
            r0 = r1 - r3;
            r6 = r11;
            r2 = r0;
            if (r4 <= r2) { block = 44; continue; }
          case 122:
            r9 = r6[r2];
            if (r9) { block = 141; continue; }
            r6 = {role: "none", text: ""};
            return r6;
          case 141:
            r6 = r9.kind;
            if (!(r6 === r7)) { block = 447; continue; }
            r6 = r9.item;
            r6 = r6.role;
            r7 = "user";
            if (r6 === r7) { block = 199; continue; }
            r6 = r9.item;
            r10 = r6.role;
            r6 = "other";
            r8 = "assistant";
            if (!(r10 === r8)) { block = 196; continue; }
            r6 = r8;
          case 196:
            r7 = r6;
          case 199:
            r6 = {role: null, text: null};
            r6.role = r7;
            r7 = r9.item;
            r7 = r7.text;
            r5 = null;
            if (!(r7 == r5)) { block = 229; continue; }
            r7 = "";
          case 229:
            r6.text = r7;
            r7 = r9.item;
            r7 = r7.clientMessageId;
            if (r7) { block = 251; continue; }
            r7 = {};
            block = 275; continue;
          case 251:
            r8 = {clientMessageId: null};
            r10 = r9.item;
            r10 = r10.clientMessageId;
            r8.clientMessageId = r10;
            r7 = r8;
          case 275:
            r15 = r6;
            r14 = r7;
            r7 = H.spread(r15, r14);
            r7 = r9.item;
            r7 = r7.pending;
            if (r7) { block = 302; continue; }
            r7 = {};
            block = 312; continue;
          case 302:
            r7 = {pending: true};
          case 312:
            r15 = r6;
            r14 = r7;
            r7 = H.spread(r15, r14);
            r7 = r9.item;
            r7 = r7.pendingState;
            if (r7) { block = 340; continue; }
            r7 = {};
            block = 364; continue;
          case 340:
            r8 = {pendingState: null};
            r10 = r9.item;
            r10 = r10.pendingState;
            r8.pendingState = r10;
            r7 = r8;
          case 364:
            r15 = r6;
            r14 = r7;
            r7 = H.spread(r15, r14);
            r7 = r9.item;
            r8 = r7.turnLifecycle;
            r5 = r8 == r5;
            r7 = void 0;
            if (r5) { block = 399; continue; }
            r7 = r8.state;
          case 399:
            if (r7) { block = 406; continue; }
            r7 = {};
            block = 435; continue;
          case 406:
            r8 = {turnState: null};
            r9 = r9.item;
            r9 = r9.turnLifecycle;
            r9 = r9.state;
            r8.turnState = r9;
            r7 = r8;
          case 435:
            r15 = r6;
            r14 = r7;
            r7 = H.spread(r15, r14);
            return r6;
          case 447:
            r6 = {role: "other", text: ""};
            return r6;
        }
      }
    }, env);
  }

  // F27981
  function make27981(env) {
    return H.capture(function fn27981() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = r7[20];
            r5 = r5.length;
            r2 = 1;
            r0 = r5 - r2;
            r3 = 0;
            r4 = true;
            r5 = "turn-process";
            if (!(r3 <= r0)) { block = 70; continue; }
          case 33:
            r6 = r7[20];
            r6 = r6[r0];
            r8 = r6.kind;
            r1 = r0;
            if (!(r8 === r5)) { block = 62; continue; }
            r8 = r6.running;
            if (r8 === r4) { block = 82; continue; }
          case 62:
            r0 = r1 - r2;
            if (r3 <= r0) { block = 33; continue; }
          case 70:
            r5 = {startMs: void 0, id: null};
            return r5;
          case 82:
            r5 = {startMs: null, id: null};
            r7 = r6.startMs;
            r5.startMs = r7;
            r6 = r6.id;
            r5.id = r6;
            return r5;
        }
      }
    }, env);
  }

  // F27982
  function make27982(env) {
    return H.capture(function fn27982() {
      const value = env[25];
      return value.startMs;
    }, env);
  }

  // F27983
  function make27983(env) {
    return H.capture(function fn27983() {
      const value = env[25];
      return value.id;
    }, env);
  }

  // F27984
  function make27984(env) {
    return H.capture(function fn27984() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[23];
            if (r3) { block = 14; continue; }
            r0 = void 0;
            return r0;
          case 14:
            r3 = r4[5];
            if (!r3) { block = 33; continue; }
            r3 = r4[6];
            if (typeof r3 === "number") { block = 126; continue; }
          case 33:
            r5 = r4[22];
            r1 = null;
            r2 = r5 == r1;
            r0 = void 0;
            r7 = void 0;
            if (r2) { block = 55; continue; }
            r7 = r5.role;
          case 55:
            r6 = "user";
            if (!(r7 === r6)) { block = 72; continue; }
            r5 = r5.turn;
            if (r5 === r0) { block = 124; continue; }
          case 72:
            r6 = r4[20];
            r5 = r6.find;
            r4 = make34589(r4);
            r5 = Reflect.apply(r5, r6, [r4]);
            r1 = r5 == r1;
            r7 = void 0;
            if (r1) { block = 105; continue; }
            r7 = r5.kind;
          case 105:
            r6 = "turn-process";
            r4 = void 0;
            if (!(r7 === r6)) { block = 122; continue; }
            r4 = r5.turn;
          case 122:
            return r4;
          case 124:
            return r0;
          case 126:
            return r3;
        }
      }
    }, env);
  }

  // F27985
  function make27985(env) {
    return H.capture(function fn27985() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = r7[28];
            r4 = void 0;
            if (r5 === r4) { block = 86; continue; }
            r5 = r7[19];
            r5 = r5.length;
            r2 = 1;
            r0 = r5 - r2;
            r3 = 0;
            r6 = "turn-process";
            if (!(r3 <= r0)) { block = 82; continue; }
          case 41:
            r5 = r7[19];
            r5 = r5[r0];
            r8 = r5.kind;
            r1 = r0;
            if (!(r8 === r6)) { block = 74; continue; }
            r9 = r5.turn;
            r8 = r7[28];
            if (r9 === r8) { block = 84; continue; }
          case 74:
            r0 = r1 - r2;
            if (r3 <= r0) { block = 41; continue; }
          case 82:
            return r4;
          case 84:
            return r5;
          case 86:
            return r4;
        }
      }
    }, env);
  }

  // F27986
  function make27986(env) {
    return H.capture(function fn27986() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[28];
      r0 = void 0;
      if (!(r4 === r0)) {
        r2 = r1[29];
        if (!(r2)) {
          r3 = r1[30];
          r1 = r3.get;
          r1 = Reflect.apply(r1, r3, [r4]);
        } else {
          r1 = r2.facts;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F27987
  function make27987(env) {
    return H.capture(function fn27987() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r7 = r4[13];
      r3 = null;
      if (!(!(typeof r7 === "number"))) {
        r0 = 0;
        r1 = r7 > r0;
        r3 = null;
        if (r1) {
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[9];
          r1 = void 0;
          r5 = Reflect.apply(r6, r1, [r5]);
          r6 = r5.readMarkerPlacement;
          r5 = r4[20];
          r4 = r4[10];
          r3 = Reflect.apply(r6, r1, [r5, r7, r4]);
        }
      }
      return r3;
    }, env);
  }

  // F27988
  function make27988(env) {
    return H.capture(function fn27988() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = r1[32];
      if (!(r5)) {
        r2 = r1[20];
        return r2;
      }
      r4 = r5.rowIndex;
      r0 = 0;
      if (!(r4 < r0)) {
        r3 = r1[20];
        r2 = r3.length;
        if (!(r4 >= r2)) {
          r2 = r3.slice;
          r2 = Reflect.apply(r2, r3, []);
          r3 = {};
          r7 = r2[r4];
          r8 = r3;
          r6 = H.spread(r8, r7);
          r5 = r5.at;
          H.own(r3, "readMarkerAt", r5);
          r2[r4] = r3;
          return r2;
        }
      }
      r1 = r1[20];
      return r1;
    }, env);
  }

  // F27989
  function make27989(env) {
    return H.capture(function fn27989() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[27];
      r3 = r1[33];
      if (!(r0)) {
        r0 = r3;
      } else {
        r2 = r3.filter;
        r1 = make34590(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F27990
  function make27990(env) {
    return H.capture(function fn27990() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = globalThis;
            r8 = H.globalValue("Array");
            r5 = r6[34];
            r9 = r5.length;
            r7 = void 0;
            r10 = r7;
            r4 = Reflect.construct(r8, [r9]);
            r4 = H.isObject(r4) ? r4 : r7;
            r5 = r5.length;
            r0 = 0;
            r3 = r0 < r5;
            r2 = 1;
            if (!r3) { block = 90; continue; }
          case 52:
            r5 = r6[34];
            r7 = r5.length;
            r1 = r7 - r2;
            r1 = r1 - r0;
            r7 = r5[r1];
            r4[r0] = r7;
            r0 = r0 + r2;
            r5 = r5.length;
            if (r0 < r5) { block = 52; continue; }
          case 90:
            return r4;
        }
      }
    }, env);
  }

  // F27991
  function make27991(env) {
    return H.capture(function fn27991() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_subscribeNetworkChange = value4.subscribeNetworkChange;
      const value5 = make34591(env);
      return get_subscribeNetworkChange(value5);
    }, env);
  }

  // F27992
  function make27992(env) {
    return H.capture(function fn27992(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r0 = 0;
      r2 = r3 < r0;
      r0 = -1;
      if (!(r2)) {
        r4 = env;
        r4 = r4[34];
        r4 = r4.length;
        r1 = 1;
        r1 = r4 - r1;
        r0 = r1 - r3;
      }
      return r0;
    }, env);
  }

  // F27993
  function make27993(env) {
    return H.capture(function fn27993() {
      const value = {renderRows: null, hasMessages: null, statusRunning: null, statusDeviceId: null, linkDown: null, footerTail: null, turnStartMs: null, runningProcessId: null, runningTurn: null, runningFacts: null, listRows: null, flatRows: null, flatIndexOfRow: null, readMarkerRowIndex: null, readMarkerRowId: null, listWindowSize: null, initialRowCount: null, imagePrefetch: null};
      const value2 = env[20];
      value.renderRows = value2;
      const value3 = env[21];
      value.hasMessages = value3;
      const value4 = env[23];
      value.statusRunning = value4;
      const value5 = env[42];
      value.statusDeviceId = value5;
      const value6 = env[43];
      value.linkDown = value6;
      const value7 = env[24];
      value.footerTail = value7;
      const value8 = env[26];
      value.turnStartMs = value8;
      const value9 = env[27];
      value.runningProcessId = value9;
      const value10 = env[28];
      value.runningTurn = value10;
      const value11 = env[31];
      value.runningFacts = value11;
      const value12 = env[34];
      value.listRows = value12;
      const value13 = env[35];
      value.flatRows = value13;
      const value14 = env[37];
      value.flatIndexOfRow = value14;
      const value15 = env[40];
      value.readMarkerRowIndex = value15;
      const value16 = env[41];
      value.readMarkerRowId = value16;
      const value17 = env[38];
      value.listWindowSize = value17;
      const value18 = env[39];
      value.initialRowCount = value18;
      const value19 = env[36];
      value.imagePrefetch = value19;
      return value;
    }, env);
  }

  // F34587
  function make34587(env) {
    return H.capture(function fn34587() {
      const value = env[16];
      const get_project = value.project;
      const value2 = {messages: null, cwd: null, queue: null, running: null, presented: null, text: null, facts: null};
      const value3 = env[2];
      value2.messages = value3;
      const value4 = env[3];
      value2.cwd = value4;
      const value5 = env[4];
      value2.queue = value5;
      const value6 = env[5];
      value2.running = value6;
      const value7 = env[7];
      value2.presented = value7;
      const value8 = env[12];
      value2.text = value8;
      const value9 = env[8];
      value2.facts = value9;
      return Reflect.apply(get_project, value, [value2]);
    }, env);
  }

  // F34588
  function make34588(env) {
    return H.capture(function fn34588(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r4 = r1.role;
      r3 = "user";
      r1 = r2;
      if (!(!(r4 === r3))) {
        r0 = 1;
        r1 = r2 + r0;
      }
      return r1;
    }, env);
  }

  // F34589
  function make34589(env) {
    return H.capture(function fn34589(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.kind;
      r2 = "turn-process";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.id;
        r2 = r2[27];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F34590
  function make34590(env) {
    return H.capture(function fn34590(arg1) {
      const get_id = arg1.id;
      const value = env[27];
      return get_id !== value;
    }, env);
  }

  // F34591
  function make34591(env) {
    return H.capture(function fn34591(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = "restored";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r3 = r1[12];
        r0 = void 0;
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r3.isRecentFlapRestore;
        r3 = Reflect.apply(r3, r0, []);
        if (!(r3)) {
          r1 = r1[13];
          r1 = Reflect.apply(r2, r0, [r1]);
          r1 = r1.rearmFailedAttachments;
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2593(void 0);
};
