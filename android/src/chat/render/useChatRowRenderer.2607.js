// Metro 2607 · useChatRowRenderer
module.exports = function(H) {
  // F2608
  function make2608(env) {
    return H.capture(function module2607(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatRowRenderer = make17608(scope);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[3];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[10];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[11];
      const imported18 = metroRequire(value27);
      scope[11] = imported18;
      const get_default9 = value4.default;
      const get_memo = get_default9.memo;
      const value28 = dependencies[12];
      const imported19 = metroRequire(value28);
      const get_CompactionRow = imported19.CompactionRow;
      const value29 = Reflect.apply(get_memo, get_default9, [get_CompactionRow]);
      scope[12] = value29;
      const get_default10 = value4.default;
      const get_memo2 = get_default10.memo;
      const value30 = dependencies[12];
      const imported20 = metroRequire(value30);
      const get_PhaseRow = imported20.PhaseRow;
      const value31 = Reflect.apply(get_memo2, get_default10, [get_PhaseRow]);
      scope[13] = value31;
      return void 0;
    }, env);
  }

  // F17608 · useChatRowRenderer
  function make17608(env) {
    return H.capture(function useChatRowRenderer(arg1) {
      const scope = H.scope(env);
      const get_api = arg1.api;
      scope[0] = get_api;
      const get_sessionId = arg1.sessionId;
      scope[1] = get_sessionId;
      const get_sessionTitle = arg1.sessionTitle;
      const get_subagentAddress = arg1.subagentAddress;
      scope[2] = get_subagentAddress;
      const get_themeColors = arg1.themeColors;
      scope[3] = get_themeColors;
      const get_reduceMotion = arg1.reduceMotion;
      scope[4] = get_reduceMotion;
      const get_running = arg1.running;
      scope[5] = get_running;
      const get_runningTurn = arg1.runningTurn;
      scope[6] = get_runningTurn;
      const get_liveMessageId = arg1.liveMessageId;
      scope[7] = get_liveMessageId;
      const get_currentModel = arg1.currentModel;
      scope[8] = get_currentModel;
      const get_modelGroups = arg1.modelGroups;
      scope[9] = get_modelGroups;
      const get_animatedMessageKeys = arg1.animatedMessageKeys;
      scope[10] = get_animatedMessageKeys;
      const get_contentEntranceOf = arg1.contentEntranceOf;
      scope[11] = get_contentEntranceOf;
      const get_messageAnimationReadyRef = arg1.messageAnimationReadyRef;
      scope[12] = get_messageAnimationReadyRef;
      const get_knownMessageKeysRef = arg1.knownMessageKeysRef;
      scope[13] = get_knownMessageKeysRef;
      const get_flatRows = arg1.flatRows;
      scope[14] = get_flatRows;
      const get_renderRows = arg1.renderRows;
      scope[15] = get_renderRows;
      const get_listRows = arg1.listRows;
      const get_cardOverrides = arg1.cardOverrides;
      scope[16] = get_cardOverrides;
      const get_carriedSteps = arg1.carriedSteps;
      scope[17] = get_carriedSteps;
      const get_openProcessId = arg1.openProcessId;
      scope[18] = get_openProcessId;
      const get_setOpenProcessId = arg1.setOpenProcessId;
      scope[19] = get_setOpenProcessId;
      const get_openTask = arg1.openTask;
      scope[20] = get_openTask;
      const get_fetchDeliverableForCard = arg1.fetchDeliverableForCard;
      scope[21] = get_fetchDeliverableForCard;
      const get_fetchDocAssetForCard = arg1.fetchDocAssetForCard;
      scope[22] = get_fetchDocAssetForCard;
      const get_openExtension = arg1.openExtension;
      scope[23] = get_openExtension;
      const get_handleRetryImage = arg1.handleRetryImage;
      scope[24] = get_handleRetryImage;
      const get_handleResendFailed = arg1.handleResendFailed;
      scope[25] = get_handleResendFailed;
      const get_handleForkFromMessage = arg1.handleForkFromMessage;
      const get_onContinueFailed = arg1.onContinueFailed;
      scope[26] = get_onContinueFailed;
      const get_answerFocusKey = arg1.answerFocusKey;
      const get_onJumpToTurn = arg1.onJumpToTurn;
      scope[27] = get_onJumpToTurn;
      const get_onOpenPage = arg1.onOpenPage;
      scope[28] = get_onOpenPage;
      const get_deviceName = arg1.deviceName;
      const get_messageExtras = arg1.messageExtras;
      scope[29] = get_messageExtras;
      const get_switchLoadingCovered = arg1.switchLoadingCovered;
      scope[30] = get_switchLoadingCovered;
      const get_onBodyPainted = arg1.onBodyPainted;
      scope[31] = get_onBodyPainted;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_useAnswerFocusAnchor = value4.useAnswerFocusAnchor;
      const value5 = get_useAnswerFocusAnchor(get_answerFocusKey, get_flatRows);
      const get_anchorRowId = value5.anchorRowId;
      scope[32] = get_anchorRowId;
      const get_focusRef = value5.focusRef;
      scope[33] = get_focusRef;
      const value6 = value2[14];
      const value7 = value(value6);
      const get_useT = value7.useT;
      const value8 = get_useT();
      scope[34] = value8;
      const value9 = value2[15];
      const value10 = value(value9);
      const get_useChatMessageBookmarks = value10.useChatMessageBookmarks;
      const value11 = {api: null, sessionId: null, sessionTitle: null, deviceName: null};
      value11.api = get_api;
      value11.sessionId = get_sessionId;
      value11.sessionTitle = get_sessionTitle;
      value11.deviceName = get_deviceName;
      const value12 = get_useChatMessageBookmarks(value11);
      const get_bookmarkedIds = value12.bookmarkedIds;
      scope[35] = get_bookmarkedIds;
      const get_bookmarkIdOfMessage = value12.bookmarkIdOfMessage;
      scope[36] = get_bookmarkIdOfMessage;
      const get_bookmarkSourceOf = value12.bookmarkSourceOf;
      scope[37] = get_bookmarkSourceOf;
      const get_saveBookmarkMessage = value12.saveBookmarkMessage;
      const value13 = env[2];
      const get_default = value13.default;
      const get_useRef = get_default.useRef;
      const value14 = {saveBookmarkMessage: null, bookmarkIdOfMessage: null};
      value14.saveBookmarkMessage = get_saveBookmarkMessage;
      value14.bookmarkIdOfMessage = get_bookmarkIdOfMessage;
      const value15 = Reflect.apply(get_useRef, get_default, [value14]);
      scope[38] = value15;
      const value16 = {saveBookmarkMessage: null, bookmarkIdOfMessage: null};
      value16.saveBookmarkMessage = get_saveBookmarkMessage;
      value16.bookmarkIdOfMessage = get_bookmarkIdOfMessage;
      value15.current = value16;
      const get_default2 = value13.default;
      const get_useCallback = get_default2.useCallback;
      const value17 = [];
      const value18 = make28026(scope);
      const value19 = Reflect.apply(get_useCallback, get_default2, [value18, value17]);
      scope[39] = value19;
      const get_default3 = value13.default;
      const get_useCallback2 = get_default3.useCallback;
      const value20 = [];
      const value21 = make28027(scope);
      const value22 = Reflect.apply(get_useCallback2, get_default3, [value21, value20]);
      scope[40] = value22;
      const get_default4 = value13.default;
      const get_useMemo = get_default4.useMemo;
      const value23 = [];
      value23[0] = get_bookmarkSourceOf;
      const value24 = make28028(scope);
      const value25 = Reflect.apply(get_useMemo, get_default4, [value24, value23]);
      scope[41] = value25;
      const get_default5 = value13.default;
      const get_useCallback3 = get_default5.useCallback;
      const value26 = [];
      value26[0] = value25;
      const value27 = make28029(scope);
      const value28 = Reflect.apply(get_useCallback3, get_default5, [value27, value26]);
      scope[42] = value28;
      const get_default6 = value13.default;
      const get_useMemo2 = get_default6.useMemo;
      const value29 = [];
      value29[0] = get_renderRows;
      value29[1] = value28;
      const value30 = make28030(scope);
      const value31 = Reflect.apply(get_useMemo2, get_default6, [value30, value29]);
      const get_default7 = value13.default;
      const get_useRef2 = get_default7.useRef;
      const value32 = Reflect.apply(get_useRef2, get_default7, [value31]);
      scope[43] = value32;
      value32.current = value31;
      const get_default8 = value13.default;
      const get_useRef3 = get_default8.useRef;
      const value33 = {flatRows: null, renderRows: null, listRows: null};
      value33.flatRows = get_flatRows;
      value33.renderRows = get_renderRows;
      value33.listRows = get_listRows;
      const value34 = Reflect.apply(get_useRef3, get_default8, [value33]);
      scope[44] = value34;
      const value35 = {flatRows: null, renderRows: null, listRows: null};
      value35.flatRows = get_flatRows;
      value35.renderRows = get_renderRows;
      value35.listRows = get_listRows;
      value34.current = value35;
      const get_default9 = value13.default;
      const get_useMemo3 = get_default9.useMemo;
      const value36 = [];
      const value37 = make28031(void 0);
      const value38 = Reflect.apply(get_useMemo3, get_default9, [value37, value36]);
      scope[45] = value38;
      const get_default10 = value13.default;
      const get_useCallback4 = get_default10.useCallback;
      const value39 = [];
      value39[0] = get_cardOverrides;
      value39[1] = value38;
      const value40 = make28032(scope);
      const value41 = Reflect.apply(get_useCallback4, get_default10, [value40, value39]);
      scope[46] = value41;
      const get_default11 = value13.default;
      const get_useRef4 = get_default11.useRef;
      const value42 = Reflect.apply(get_useRef4, get_default11, [get_handleForkFromMessage]);
      scope[47] = value42;
      value42.current = get_handleForkFromMessage;
      const get_default12 = value13.default;
      const get_useMemo4 = get_default12.useMemo;
      const value43 = [];
      const value44 = make28033(scope);
      const value45 = Reflect.apply(get_useMemo4, get_default12, [value44, value43]);
      scope[48] = value45;
      const get_default13 = value13.default;
      const get_useMemo5 = get_default13.useMemo;
      const value46 = [];
      value46[0] = get_flatRows;
      const value47 = make28034(scope);
      const value48 = Reflect.apply(get_useMemo5, get_default13, [value47, value46]);
      scope[49] = value48;
      const get_default14 = value13.default;
      const get_useEffect = get_default14.useEffect;
      const value49 = [];
      value49[0] = value45;
      value49[1] = value48;
      const value50 = make28035(scope);
      Reflect.apply(get_useEffect, get_default14, [value50, value49]);
      const get_default15 = value13.default;
      const get_useMemo6 = get_default15.useMemo;
      const value51 = [];
      value51[0] = get_renderRows;
      value51[1] = get_running;
      const value52 = make28036(scope);
      const value53 = Reflect.apply(get_useMemo6, get_default15, [value52, value51]);
      scope[50] = value53;
      const get_default16 = value13.default;
      const get_useCallback5 = get_default16.useCallback;
      const value54 = [];
      value54[0] = value53;
      value54[1] = get_currentModel;
      value54[2] = get_modelGroups;
      value54[3] = get_anchorRowId;
      value54[4] = get_focusRef;
      value54[5] = value45;
      value54[6] = get_knownMessageKeysRef;
      value54[7] = get_messageAnimationReadyRef;
      value54[8] = get_setOpenProcessId;
      value54[9] = get_api;
      value54[10] = get_sessionId;
      value54[11] = get_subagentAddress;
      value54[12] = get_animatedMessageKeys;
      value54[13] = get_contentEntranceOf;
      value54[14] = get_carriedSteps;
      value54[15] = get_themeColors;
      value54[16] = get_handleRetryImage;
      value54[17] = get_handleResendFailed;
      value54[18] = get_openProcessId;
      value54[19] = get_reduceMotion;
      value54[20] = get_running;
      value54[21] = get_runningTurn;
      value54[22] = get_liveMessageId;
      value54[23] = get_onContinueFailed;
      value54[24] = get_onJumpToTurn;
      value54[25] = value41;
      value54[26] = get_openTask;
      value54[27] = get_fetchDeliverableForCard;
      value54[28] = get_fetchDocAssetForCard;
      value54[29] = get_openExtension;
      value54[30] = get_onOpenPage;
      value54[31] = value8;
      value54[32] = value28;
      value54[33] = value19;
      value54[34] = value22;
      value54[35] = get_bookmarkedIds;
      value54[36] = get_bookmarkIdOfMessage;
      value54[37] = get_messageExtras;
      value54[38] = get_switchLoadingCovered;
      value54[39] = get_onBodyPainted;
      const value55 = make28037(scope);
      const value56 = Reflect.apply(get_useCallback5, get_default16, [value55, value54]);
      const value57 = {renderChatRow: null, forkHandlers: null};
      value57.renderChatRow = value56;
      value57.forkHandlers = value45;
      return value57;
    }, env);
  }

  // F28026
  function make28026(env) {
    return H.capture(function fn28026(arg1, arg2) {
      const value = env[38];
      const get_current = value.current;
      const get_saveBookmarkMessage = get_current.saveBookmarkMessage;
      return Reflect.apply(get_saveBookmarkMessage, get_current, [arg1, arg2]);
    }, env);
  }

  // F28027
  function make28027(env) {
    return H.capture(function fn28027(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_removeBookmark = value4.removeBookmark;
      const value5 = env[38];
      const get_current = value5.current;
      const get_bookmarkIdOfMessage = get_current.bookmarkIdOfMessage;
      const value6 = Reflect.apply(get_bookmarkIdOfMessage, get_current, [arg1]);
      return get_removeBookmark(value6);
    }, env);
  }

  // F28028
  function make28028(env) {
    return H.capture(function fn28028() {
      const value = {create: null, items: null};
      const value2 = env[37];
      value.create = value2;
      const global_WeakMap = H.globalValue("WeakMap");
      const value3 = Reflect.construct(global_WeakMap, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value.items = value4;
      return value;
    }, env);
  }

  // F28029
  function make28029(env) {
    return H.capture(function fn28029(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = env;
      r2 = r0[41];
      r1 = r2.items;
      r0 = r1.get;
      r0 = Reflect.apply(r0, r1, [r4]);
      if (!(r0)) {
        r1 = r2.create;
        r1 = Reflect.apply(r1, r2, [r4]);
        r3 = r2.items;
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r4, r1]);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F28030
  function make28030(env) {
    return H.capture(function fn28030() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r13 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r6[15];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "message";
            case 44:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 133; continue; }
              handler = 126;
              r5 = r7;
              r7 = r7.kind;
              if (!(r7 === r1)) { block = 124; continue; }
              r7 = r5;
              r7 = r7.item;
              r7 = r7.pending;
              if (r7) { block = 124; continue; }
              r9 = r0.set;
              r7 = r5;
              r8 = r7.item;
              r8 = r8.turn;
              r10 = r6[42];
              r7 = r7.item;
              r7 = Reflect.apply(r10, r4, [r7]);
              r7 = Reflect.apply(r9, r0, [r8, r7]);
            case 124:
              handler = 126;
              block = 44; continue;
            case 126:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 133:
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

  // F28031
  function make28031(env) {
    return H.capture(function fn28031() {
      const global_WeakMap = H.globalValue("WeakMap");
      const value = Reflect.construct(global_WeakMap, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F28032
  function make28032(env) {
    return H.capture(function fn28032(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r1 = H.scope(env);
            r5 = arg1;
            r4 = r6[45];
            r0 = r4.get;
            r0 = Reflect.apply(r0, r4, [r5]);
            r1[0] = r0;
            if (!r0) { block = 63; continue; }
            r3 = r0.overrides;
            r2 = r6[16];
            if (r3 === r2) { block = 109; continue; }
            r2 = r5.every;
            r1 = make34612(r1);
            r1 = Reflect.apply(r2, r5, [r1]);
            if (r1) { block = 109; continue; }
          case 63:
            r2 = r5.map;
            r1 = make34613(r6);
            r1 = Reflect.apply(r2, r5, [r1]);
            r3 = r4.set;
            r2 = {overrides: null, mapped: null};
            r6 = r6[16];
            r2.overrides = r6;
            r2.mapped = r1;
            r2 = Reflect.apply(r3, r4, [r5, r2]);
            return r1;
          case 109:
            r0 = r0.mapped;
            return r0;
        }
      }
    }, env);
  }

  // F28033
  function make28033(env) {
    return H.capture(function fn28033() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[18];
      const value4 = value(value3);
      const get_rowHandlers = value4.rowHandlers;
      const value5 = make34614(env);
      return get_rowHandlers(value5);
    }, env);
  }

  // F28034
  function make28034(env) {
    return H.capture(function fn28034() {
      const global_Set = H.globalValue("Set");
      const value = env[14];
      const get_map = value.map;
      const value2 = make34615(void 0);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const value4 = Reflect.construct(global_Set, [value3]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F28035
  function make28035(env) {
    return H.capture(function fn28035() {
      const value = env[48];
      const get_prune = value.prune;
      const value2 = make34616(env);
      Reflect.apply(get_prune, value, [value2]);
      return void 0;
    }, env);
  }

  // F28036
  function make28036(env) {
    return H.capture(function fn28036() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = r7[15];
            r5 = r5.length;
            r2 = 1;
            r0 = r5 - r2;
            r3 = 0;
            r5 = "turn-process";
            if (!(r3 <= r0)) { block = 59; continue; }
          case 31:
            r6 = r7[15];
            r6 = r6[r0];
            r8 = r6.kind;
            r1 = r0;
            if (r8 === r5) { block = 63; continue; }
            r0 = r1 - r2;
            if (r3 <= r0) { block = 31; continue; }
          case 59:
            r4 = void 0;
            return r4;
          case 63:
            r9 = r6.status;
            r8 = "error";
            r5 = void 0;
            if (!(r9 === r8)) { block = 92; continue; }
            r7 = r7[5];
            r5 = void 0;
            if (r7) { block = 92; continue; }
            r5 = r6.turn;
          case 92:
            return r5;
        }
      }
    }, env);
  }

  // F28037
  function make28037(env) {
    return H.capture(function fn28037(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r14 = H.scope(env);
            r7 = arg1;
            r6 = r7.item;
            r14[0] = r6;
            r12 = r7.index;
            r8 = r6.kind;
            r7 = "turn-tail";
            if (r8 === r7) { block = 2416; continue; }
            r7 = r6.kind;
            r8 = "message";
            if (!(r7 === r8)) { block = 75; continue; }
            r7 = r6.item;
            r9 = r7.kind;
            r7 = "workflow";
            if (r9 === r7) { block = 2412; continue; }
          case 75:
            r7 = r6.kind;
            if (!(r7 === r8)) { block = 107; continue; }
            r7 = r6.item;
            r9 = r7.kind;
            r7 = "question-reply";
            if (r9 === r7) { block = 2303; continue; }
          case 107:
            r7 = r6.kind;
            if (!(r7 === r8)) { block = 137; continue; }
            r7 = r6.item;
            r8 = r7.kind;
            r7 = "compaction";
            if (r8 === r7) { block = 2191; continue; }
          case 137:
            r8 = r6.kind;
            r7 = "phase";
            if (r8 === r7) { block = 2086; continue; }
            r8 = r6.kind;
            r7 = "turn-process";
            if (r8 === r7) { block = 1670; continue; }
            r19 = env.p;
            r17 = r19[0];
            r16 = r19[1];
            r7 = r16[19];
            r2 = void 0;
            r7 = Reflect.apply(r17, r2, [r7]);
            r11 = r7.showLiveMessageActions;
            r7 = r6.item;
            r10 = r7.role;
            r7 = r16[19];
            r7 = Reflect.apply(r17, r2, [r7]);
            r8 = r7.neighbourOfCached;
            r1 = 0;
            r4 = r12 > r1;
            r7 = void 0;
            if (!r4) { block = 261; continue; }
            r9 = r13[44];
            r9 = r9.current;
            r9 = r9.flatRows;
            r0 = 1;
            r0 = r12 - r0;
            r7 = r9[r0];
          case 261:
            r32 = Reflect.apply(r8, r2, [r7]);
            r7 = r6.item;
            r31 = r7.turn;
            r7 = {running: null, turn: null, isLastRow: null};
            r24 = r13[5];
            r7.running = r24;
            r25 = r13[6];
            r7.turn = r25;
            r4 = r12 === r1;
            r7.isLastRow = r4;
            r34 = void 0;
            r33 = r10;
            r30 = r7;
            r23 = Reflect.apply(r11, r34, [r33, r32, r31, r30]);
            r7 = r13[12];
            r7 = r7.current;
            if (!r7) { block = 352; continue; }
            r8 = r6.item;
            r9 = r8.role;
            r8 = "user";
            r7 = r9 === r8;
          case 352:
            if (!r7) { block = 370; continue; }
            r8 = r6.item;
            r8 = r8.listKey;
            r7 = r8 === r2;
          case 370:
            if (!r7) { block = 400; continue; }
            r8 = r13[13];
            r10 = r8.current;
            r9 = r10.has;
            r8 = r6.id;
            r8 = Reflect.apply(r9, r10, [r8]);
            r7 = !r8;
          case 400:
            if (r7) { block = 430; continue; }
            r9 = r13[10];
            r8 = r9.has;
            r7 = r6.id;
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = void 0;
            if (!r8) { block = 552; continue; }
          case 430:
            r8 = r13[4];
            r4 = false;
            r7 = void 0;
            if (!(r8 === r4)) { block = 552; continue; }
            r8 = r19[4];
            r10 = r8.FadeInDown;
            r9 = r10.easing;
            r8 = r19[4];
            r12 = r8.Easing;
            r11 = r12.out;
            r8 = r19[4];
            r8 = r8.Easing;
            r8 = r8.exp;
            r8 = Reflect.apply(r11, r12, [r8]);
            r9 = Reflect.apply(r9, r10, [r8]);
            r8 = r9.duration;
            r0 = 240;
            r10 = Reflect.apply(r8, r9, [r0]);
            r9 = r10.withInitialValues;
            r8 = {transform: null};
            r11 = [];
            r12 = {translateY: -14};
            r11[0] = r12;
            r8.transform = r11;
            r7 = Reflect.apply(r9, r10, [r8]);
          case 552:
            r8 = r16[20];
            r8 = Reflect.apply(r17, r2, [r8]);
            r8 = r8.isContentEntranceRow;
            r8 = Reflect.apply(r8, r2, [r6]);
            r11 = void 0;
            if (!r8) { block = 591; continue; }
            r9 = r13[11];
            r8 = r6.id;
            r11 = Reflect.apply(r9, r2, [r8]);
          case 591:
            r4 = null;
            if (!(r11 == r4)) { block = 600; continue; }
            r11 = r7;
          case 600:
            r8 = r6.readMarkerAt;
            r7 = "";
            r22 = r7;
            if (!(typeof r8 === "number")) { block = 668; continue; }
            r8 = r6.readMarkerAt;
            r3 = r8 > r1;
            r22 = r7;
            if (!r3) { block = 668; continue; }
            r8 = r16[21];
            r8 = Reflect.apply(r17, r2, [r8]);
            r10 = r8.formatMessageClock;
            r9 = r6.readMarkerAt;
            r8 = r13[34];
            r22 = Reflect.apply(r10, r2, [r9, r8]);
          case 668:
            r8 = r19[11];
            r10 = r8.jsxs;
            r8 = r19[4];
            r8 = r8.default;
            r9 = r8.View;
            r8 = {entering: null, children: null};
            r8.entering = r11;
            r11 = null;
            if (r22 === r7) { block = 936; continue; }
            r7 = r19[11];
            r15 = r7.jsx;
            r7 = r19[3];
            r12 = r7.View;
            r7 = {style: null, accessibilityRole: "text", accessibilityLabel: null, children: null};
            r18 = r16[22];
            r18 = Reflect.apply(r17, r2, [r18]);
            r18 = r18.styles;
            r20 = r18.readMarkerDivider;
            r18 = [];
            r18[0] = r20;
            r20 = {borderTopColor: null};
            r29 = r13[3];
            r21 = r29.border;
            r20.borderTopColor = r21;
            r18[1] = r20;
            r7.style = r18;
            r27 = r13[34];
            r20 = {when: null};
            r20.when = r22;
            r18 = "chat.readMarker.a11y";
            r18 = Reflect.apply(r27, r2, [r18, r20]);
            r7.accessibilityLabel = r18;
            r18 = r19[11];
            r21 = r18.jsx;
            r18 = r19[5];
            r20 = r18.default;
            r18 = {style: null, children: null};
            r26 = r16[22];
            r26 = Reflect.apply(r17, r2, [r26]);
            r26 = r26.styles;
            r28 = r26.readMarkerLabel;
            r26 = [];
            r26[0] = r28;
            r28 = {color: null};
            r29 = r29.textSecondary;
            r28.color = r29;
            r26[1] = r28;
            r18.style = r26;
            r26 = {when: null};
            r26.when = r22;
            r22 = "chat.readMarker.line";
            r22 = Reflect.apply(r27, r2, [r22, r26]);
            r18.children = r22;
            r18 = Reflect.apply(r21, r2, [r20, r18]);
            r7.children = r18;
            r11 = Reflect.apply(r15, r2, [r12, r7]);
          case 936:
            r7 = [];
            r7[0] = r11;
            r11 = r19[11];
            r15 = r11.jsx;
            r11 = r19[3];
            r12 = r11.View;
            r20 = r6.id;
            r11 = r13[32];
            r18 = void 0;
            if (!(r20 === r11)) { block = 981; continue; }
            r18 = r13[33];
          case 981:
            r11 = {ref: null, style: null, children: null};
            r11.ref = r18;
            r18 = r16[22];
            r18 = Reflect.apply(r17, r2, [r18]);
            r18 = r18.styles;
            r20 = r18.rowFrame;
            r18 = [];
            r18[0] = r20;
            r20 = r6.conclusion;
            r3 = true;
            r20 = r20 === r3;
            if (!r20) { block = 1092; continue; }
            r21 = r16[22];
            r21 = Reflect.apply(r17, r2, [r21]);
            r21 = r21.styles;
            r22 = r21.conclusionDivider;
            r21 = [];
            r21[0] = r22;
            r22 = {borderTopColor: null};
            r26 = r13[3];
            r26 = r26.border;
            r22.borderTopColor = r26;
            r21[1] = r22;
            r20 = r21;
          case 1092:
            r18[1] = r20;
            r11.style = r18;
            r18 = r19[11];
            r18 = r18.jsx;
            r16 = r16[23];
            r16 = Reflect.apply(r17, r2, [r16]);
            r17 = r16.ChatSelectionScope;
            r16 = r6.item;
            r16 = r16.pending;
            r20 = !r16;
            if (r16) { block = 1163; continue; }
            r16 = globalThis;
            r21 = H.globalValue("Boolean");
            r16 = r6.item;
            r16 = r16.role;
            r20 = Reflect.apply(r21, r2, [r16]);
          case 1163:
            r16 = {enabled: null, source: null, api: null, children: null};
            r16.enabled = r20;
            r20 = r6.item;
            r21 = r20.pending;
            r20 = void 0;
            if (r21) { block = 1206; continue; }
            r22 = r13[42];
            r21 = r6.item;
            r20 = Reflect.apply(r22, r2, [r21]);
          case 1206:
            r16.source = r20;
            r20 = r13[0];
            r16.api = r20;
            r20 = r19[11];
            r21 = r20.jsx;
            r19 = r19[6];
            r20 = r19.default;
            r19 = {item: null, sessionId: null, live: null, showActions: null, instantActions: null, onBodyPainted: null, onSaveBookmark: null, onRemoveBookmark: null, bookmarked: null, onFork: null, onRetryImage: null, onResend: null, onContinue: null, extras: null};
            r22 = r6.item;
            r19.item = r22;
            r22 = r13[1];
            r19.sessionId = r22;
            r26 = r13[7];
            r3 = r26 !== r4;
            if (!r3) { block = 1288; continue; }
            r22 = r6.item;
            r22 = r22.id;
            r3 = r22 === r26;
          case 1288:
            r19.live = r3;
            r19.showActions = r23;
            r22 = r13[30];
            r19.instantActions = r22;
            r22 = r13[31];
            r19.onBodyPainted = r22;
            r22 = r6.item;
            r26 = r22.pending;
            r22 = void 0;
            if (r26) { block = 1388; continue; }
            r26 = r6.item;
            r27 = r26.role;
            r26 = "user";
            if (r27 === r26) { block = 1384; continue; }
            r26 = r6.item;
            r27 = r26.role;
            r26 = "assistant";
            r22 = void 0;
            if (!(r27 === r26)) { block = 1388; continue; }
            if (!r24) { block = 1384; continue; }
            r24 = r6.item;
            r24 = r24.turn;
            r22 = void 0;
            if (r24 === r25) { block = 1388; continue; }
          case 1384:
            r22 = r13[39];
          case 1388:
            r19.onSaveBookmark = r22;
            r22 = r13[40];
            r19.onRemoveBookmark = r22;
            r25 = r13[35];
            r24 = r25.has;
            r26 = r13[36];
            r22 = r6.item;
            r22 = Reflect.apply(r26, r2, [r22]);
            r22 = Reflect.apply(r24, r25, [r22]);
            r19.bookmarked = r22;
            r22 = void 0;
            if (!r23) { block = 1457; continue; }
            r25 = r13[48];
            r24 = r25.of;
            r23 = r6.id;
            r22 = Reflect.apply(r24, r25, [r23]);
          case 1457:
            r19.onFork = r22;
            r22 = r13[24];
            r19.onRetryImage = r22;
            r22 = r6.item;
            r23 = r22.pending;
            r22 = void 0;
            if (!r23) { block = 1509; continue; }
            r23 = r6.item;
            r24 = r23.pendingState;
            r23 = "failed";
            r22 = void 0;
            if (!(r24 === r23)) { block = 1509; continue; }
            r22 = r13[25];
          case 1509:
            r19.onResend = r22;
            r22 = r6.item;
            r23 = r22.kind;
            r22 = "turn-error";
            if (r23 === r22) { block = 1551; continue; }
            r22 = r6.item;
            r24 = r22.kind;
            r23 = "max-tokens";
            r22 = void 0;
            if (!(r24 === r23)) { block = 1591; continue; }
          case 1551:
            r23 = r6.item;
            r23 = r23.turn;
            r22 = void 0;
            if (r23 === r2) { block = 1591; continue; }
            r23 = r6.item;
            r24 = r23.turn;
            r23 = r13[50];
            r22 = void 0;
            if (!(r24 === r23)) { block = 1591; continue; }
            r22 = r13[26];
          case 1591:
            r19.onContinue = r22;
            r24 = r13[29];
            r4 = r24 == r4;
            r22 = void 0;
            if (r4) { block = 1618; continue; }
            r23 = r6.item;
            r22 = Reflect.apply(r24, r2, [r23]);
          case 1618:
            r19.extras = r22;
            r19 = Reflect.apply(r21, r2, [r20, r19]);
            r16.children = r19;
            r16 = Reflect.apply(r18, r2, [r17, r16]);
            r11.children = r16;
            r11 = Reflect.apply(r15, r2, [r12, r11]);
            r7[1] = r11;
            r8.children = r7;
            r7 = r6.id;
            r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
            return r7;
          case 1670:
            r7 = r6.running;
            r2 = true;
            if (r7 === r2) { block = 2082; continue; }
            r16 = r6.steps;
            r4 = null;
            if (!(r16 == r4)) { block = 1731; continue; }
            r8 = r13[17];
            r7 = void 0;
            if (r8 === r4) { block = 1728; continue; }
            r10 = r8.id;
            r9 = r6.id;
            r7 = void 0;
            if (!(r10 === r9)) { block = 1728; continue; }
            r7 = r8.steps;
          case 1728:
            r16 = r7;
          case 1731:
            r15 = env.p;
            r7 = r15[11];
            r10 = r7.jsx;
            r7 = r15[4];
            r7 = r7.default;
            r9 = r7.View;
            r8 = {entering: null, children: null};
            r11 = r13[11];
            r7 = r6.id;
            r2 = void 0;
            r7 = Reflect.apply(r11, r2, [r7]);
            r8.entering = r7;
            r7 = r15[11];
            r12 = r7.jsx;
            r7 = r15[10];
            r11 = r7.default;
            r7 = {status: null, elapsedMs: null, steps: null, turn: null, stepsTruncated: null, stepCount: null, expanded: null, onToggle: null, api: null, sessionId: null, address: null, headerTrailing: null, processFooter: null};
            r17 = r6.status;
            r7.status = r17;
            r17 = r6.elapsedMs;
            r7.elapsedMs = r17;
            r7.steps = r16;
            r16 = r6.turn;
            r7.turn = r16;
            r16 = r6.stepsTruncated;
            r7.stepsTruncated = r16;
            r16 = r6.stepCount;
            r7.stepCount = r16;
            r17 = r13[18];
            r16 = r6.id;
            r3 = r17 === r16;
            r7.expanded = r3;
            r14 = make34617(r14);
            r7.onToggle = r14;
            r14 = r13[0];
            r7.api = r14;
            r14 = r13[1];
            r7.sessionId = r14;
            r14 = r13[2];
            if (!(r14 == r4)) { block = 1915; continue; }
            r14 = void 0;
          case 1915:
            r7.address = r14;
            r14 = r15[11];
            r19 = r14.jsx;
            r14 = r15[8];
            r18 = r14.default;
            r16 = r6.facts;
            r3 = r16 == r4;
            r17 = void 0;
            if (r3) { block = 1958; continue; }
            r17 = r16.actualModel;
          case 1958:
            r16 = {actualModel: null, currentModel: null, modelGroups: null};
            r16.actualModel = r17;
            r17 = r13[8];
            r16.currentModel = r17;
            r17 = r13[9];
            r16.modelGroups = r17;
            r16 = Reflect.apply(r19, r2, [r18, r16]);
            r7.headerTrailing = r16;
            r15 = r15[11];
            r16 = r15.jsx;
            r15 = r14.TurnModelTrail;
            r14 = r6.facts;
            r4 = r14 == r4;
            r18 = void 0;
            if (r4) { block = 2034; continue; }
            r18 = r14.modelTrail;
          case 2034:
            r14 = {modelTrail: null, modelGroups: null};
            r14.modelTrail = r18;
            r14.modelGroups = r17;
            r14 = Reflect.apply(r16, r2, [r15, r14]);
            r7.processFooter = r14;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r8.children = r7;
            r7 = r6.id;
            r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
            return r7;
          case 2082:
            r2 = null;
            return r2;
          case 2086:
            r7 = env.p;
            r8 = r7[11];
            r10 = r8.jsx;
            r8 = r7[4];
            r8 = r8.default;
            r9 = r8.View;
            r8 = {entering: null, children: null};
            r12 = r13[11];
            r11 = r6.id;
            r2 = void 0;
            r11 = Reflect.apply(r12, r2, [r11]);
            r8.entering = r11;
            r11 = r7[11];
            r12 = r11.jsx;
            r11 = r7[13];
            r7 = {mark: null};
            r14 = r6.mark;
            r7.mark = r14;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r8.children = r7;
            r7 = r6.id;
            r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
            return r7;
          case 2191:
            r7 = env.p;
            r8 = r7[11];
            r10 = r8.jsx;
            r8 = r7[4];
            r8 = r8.default;
            r9 = r8.View;
            r8 = {entering: null, children: null};
            r12 = r13[11];
            r11 = r6.id;
            r2 = void 0;
            r11 = Reflect.apply(r12, r2, [r11]);
            r8.entering = r11;
            r11 = r7[11];
            r12 = r11.jsx;
            r11 = r7[12];
            r7 = {item: null, onJumpToTurn: null};
            r14 = r6.item;
            r7.item = r14;
            r14 = r13[27];
            r7.onJumpToTurn = r14;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r8.children = r7;
            r7 = r6.id;
            r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
            return r7;
          case 2303:
            r7 = env.p;
            r8 = r7[11];
            r10 = r8.jsx;
            r8 = r7[4];
            r8 = r8.default;
            r9 = r8.View;
            r8 = {entering: null, children: null};
            r12 = r13[11];
            r11 = r6.id;
            r2 = void 0;
            r11 = Reflect.apply(r12, r2, [r11]);
            r8.entering = r11;
            r11 = r7[11];
            r12 = r11.jsx;
            r7 = r7[7];
            r11 = r7.default;
            r7 = {item: null};
            r14 = r6.item;
            r7.item = r14;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r8.children = r7;
            r7 = r6.id;
            r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
            return r7;
          case 2412:
            r2 = null;
            return r2;
          case 2416:
            r8 = r13[46];
            r7 = r6.cards;
            r2 = void 0;
            r14 = Reflect.apply(r8, r2, [r7]);
            r10 = env.p;
            r7 = r10[11];
            r9 = r7.jsx;
            r7 = r10[4];
            r7 = r7.default;
            r8 = r7.View;
            r7 = {entering: null, children: null};
            r12 = r13[11];
            r11 = r6.id;
            r11 = Reflect.apply(r12, r2, [r11]);
            r7.entering = r11;
            r11 = r10[11];
            r12 = r11.jsx;
            r10 = r10[9];
            r11 = r10.default;
            r10 = {cards: null, bookmarkSource: null, onOpenTask: null, onFetchFile: null, onFetchAsset: null, onOpenExtension: null, api: null, onOpenPage: null};
            r10.cards = r14;
            r14 = r13[43];
            r16 = r14.current;
            r15 = r16.get;
            r14 = r6.turn;
            r14 = Reflect.apply(r15, r16, [r14]);
            r10.bookmarkSource = r14;
            r14 = r13[20];
            r10.onOpenTask = r14;
            r14 = r13[21];
            r10.onFetchFile = r14;
            r14 = r13[22];
            r10.onFetchAsset = r14;
            r14 = r13[23];
            r10.onOpenExtension = r14;
            r14 = r13[0];
            r10.api = r14;
            r13 = r13[28];
            r10.onOpenPage = r13;
            r10 = Reflect.apply(r12, r2, [r11, r10]);
            r7.children = r10;
            r6 = r6.id;
            r6 = Reflect.apply(r9, r2, [r8, r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F34612
  function make34612(env) {
    return H.capture(function fn34612(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "extension";
      r0 = r4 !== r3;
      if (!(r0)) {
        r3 = env;
        r3 = r3[0];
        r5 = r3.overrides;
        r4 = r5.get;
        r3 = r2.id;
        r3 = Reflect.apply(r4, r5, [r3]);
        r4 = env.p;
        r5 = r4[16];
        r4 = r5.get;
        r2 = r2.id;
        r2 = Reflect.apply(r4, r5, [r2]);
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F34613
  function make34613(env) {
    return H.capture(function fn34613(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_applyCardOverride = value4.applyCardOverride;
      const value5 = env[16];
      return get_applyCardOverride(arg1, value5);
    }, env);
  }

  // F34614
  function make34614(env) {
    return H.capture(function fn34614() {
      return make37699(env);
    }, env);
  }

  // F34615
  function make34615(env) {
    return H.capture(function fn34615(arg1) {
      return arg1.id;
    }, env);
  }

  // F34616
  function make34616(env) {
    return H.capture(function fn34616(arg1) {
      const value = env[49];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F34617 · onToggle
  function make34617(env) {
    return H.capture(function onToggle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env.p;
      r2 = r1[19];
      r5 = r1[18];
      r1 = env;
      r3 = r1[0];
      r4 = r3.id;
      r1 = null;
      if (!(r5 === r4)) {
        r1 = r3.id;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F37699
  function make37699(env) {
    return H.capture(function fn37699(arg1) {
      const value = env[47];
      const get_current = value.current;
      const get_seq = arg1.seq;
      Reflect.apply(get_current, value, [get_seq]);
      return void 0;
    }, env);
  }

  return make2608(void 0);
};
