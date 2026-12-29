// Metro 2690 · ChatMessageListInner
module.exports = function(H) {
  // F2691
  function make2691(env) {
    return H.capture(function module2690(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatMessageList = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      scope[7] = make28447(void 0);
      const get_default4 = value7.default;
      const get_memo = get_default4.memo;
      const fn_ChatMessageListInner = make17956(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_ChatMessageListInner]);
      exports.ChatMessageList = value13;
      return void 0;
    }, env);
  }

  // F17956 · ChatMessageListInner
  function make17956(env) {
    return H.capture(function ChatMessageListInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68;
      r3 = H.scope(env);
      r6 = arg1;
      r56 = r6.api;
      r3[0] = r56;
      r49 = r6.sessionId;
      r3[1] = r49;
      r44 = r6.subagentAddress;
      r3[2] = r44;
      r5 = r6.messages;
      r3[3] = r5;
      r16 = r6.loadingOlder;
      r53 = r6.interrupted;
      r3[4] = r53;
      r52 = r6.stopAck;
      r3[5] = r52;
      r4 = r6.scroll;
      r9 = r6.projection;
      r7 = r6.listKeyboardShiftStyle;
      r40 = r6.anchorBottomInset;
      r39 = r6.coveredBottom;
      r38 = r6.followKeyboard;
      r10 = r6.keyboardClaimed;
      r58 = r6.listBottomInset;
      r3[6] = r58;
      r35 = r6.renderChatRowMeasured;
      r33 = r6.rowWindow;
      r51 = r6.openProcessId;
      r3[7] = r51;
      r43 = r6.toggleProcess;
      r3[8] = r43;
      r18 = r6.switchLoadingCovered;
      r3[9] = r18;
      r47 = r6.reserveRunning;
      r1 = void 0;
      if (!(!(r47 === r1))) {
        r47 = false;
      }
      r8 = env;
      r3[10] = r47;
      r3[11] = r1;
      r3[12] = r1;
      r3[13] = r1;
      r3[14] = r1;
      r3[15] = r1;
      r3[16] = r1;
      r3[17] = r1;
      r3[18] = r1;
      r3[19] = r1;
      r3[20] = r1;
      r3[21] = r1;
      r3[22] = r1;
      r3[23] = r1;
      r3[24] = r1;
      r37 = r4.listRef;
      r32 = r4.handleScrollToIndexFailed;
      r31 = r4.getItemLayout;
      r27 = r4.handleScrollEndDrag;
      r26 = r4.handleListMomentumBegin;
      r25 = r4.handleListMomentumEnd;
      r24 = r4.handleListScrollBeginDrag;
      r6 = r4.handleListScrollWithHistory;
      r3[11] = r6;
      r21 = r4.handleListEndReached;
      r13 = r4.handleFooterLayout;
      r3[12] = r13;
      r19 = r4.handleListContentSizeChange;
      r3[13] = r19;
      r29 = r4.handleListLayoutWithHistory;
      r12 = r4.noteListInset;
      r3[14] = r12;
      r11 = r4.olderHistoryPending;
      r15 = r4.olderHistoryStalled;
      r14 = r4.retryOlderHistory;
      r34 = r4.layoutTick;
      r4 = r8[3];
      r22 = r4.default;
      r20 = r22.useLayoutEffect;
      r17 = [];
      r17[0] = r58;
      r17[1] = r12;
      r12 = make28440(r3);
      r12 = Reflect.apply(r20, r22, [r12, r17]);
      r36 = r9.flatRows;
      r23 = r9.initialRowCount;
      r22 = r9.listWindowSize;
      r20 = r9.imagePrefetch;
      r55 = r9.footerTail;
      r3[15] = r55;
      r48 = r9.statusRunning;
      r3[16] = r48;
      r42 = r9.turnStartMs;
      r3[17] = r42;
      r50 = r9.runningProcessId;
      r3[18] = r50;
      r45 = r9.statusDeviceId;
      r3[19] = r45;
      r46 = r9.linkDown;
      r3[20] = r46;
      r41 = r9.runningFacts;
      r3[21] = r41;
      r12 = r4.default;
      r9 = r12.useRef;
      r28 = Reflect.apply(r9, r12, [r33]);
      r3[22] = r28;
      r17 = r8[0];
      r12 = r8[1];
      r9 = r12[6];
      r9 = Reflect.apply(r17, r1, [r9]);
      r9 = r9.useChatStagedList;
      // Only an uncached history needs a placeholder. Drafts and cached rows
      // can render with the first commit, before any network response.
      const listReady = Reflect.apply(r9, r1, [!!r49 && r36.length === 0]);
      r9 = listReady || r36.length > 0;
      r28.current = r33;
      r54 = r4.default;
      r30 = r54.useCallback;
      r28 = [];
      r28[0] = r6;
      r6 = make28441(r3);
      r28 = Reflect.apply(r30, r54, [r6, r28]);
      r30 = r4.default;
      r6 = r30.useRef;
      r0 = 0;
      r6 = Reflect.apply(r6, r30, [r0]);
      r3[23] = r6;
      r57 = r4.default;
      r54 = r57.useCallback;
      r30 = [];
      r6 = make28442(r3);
      r6 = Reflect.apply(r54, r57, [r6, r30]);
      r57 = r4.default;
      r54 = r57.useCallback;
      r30 = [];
      r30[0] = r19;
      r19 = make28443(r3);
      r30 = Reflect.apply(r54, r57, [r19, r30]);
      r57 = r4.default;
      r54 = r57.useCallback;
      r19 = [];
      r19[0] = r13;
      r13 = make28444(r3);
      r54 = Reflect.apply(r54, r57, [r13, r19]);
      r3[24] = r54;
      r57 = r4.default;
      r19 = r57.useMemo;
      r13 = [];
      r13[0] = r58;
      r5 = r5.length;
      r13[1] = r5;
      r5 = make28445(r3);
      r19 = Reflect.apply(r19, r57, [r5, r13]);
      r13 = r4.default;
      r5 = r13.useMemo;
      r4 = [];
      r4[0] = r56;
      r4[1] = r55;
      r4[2] = r54;
      r4[3] = r53;
      r4[4] = r52;
      r4[5] = r51;
      r4[6] = r50;
      r4[7] = r49;
      r4[8] = r48;
      r4[9] = r47;
      r4[10] = r46;
      r4[11] = r45;
      r4[12] = r44;
      r4[13] = r43;
      r4[14] = r42;
      r4[15] = r41;
      r4[16] = r18;
      r3 = make28446(r3);
      r18 = Reflect.apply(r5, r13, [r3, r4]);
      r13 = r8[6];
      r5 = r13.jsxs;
      r3 = r8[2];
      r4 = r3.default;
      r3 = {mode: "list", closedInset: null, coveredShared: null, follow: null, paused: null, style: null, animatedFallback: null, onLayout: null, pointerEvents: "box-none", children: null};
      r3.closedInset = r40;
      r3.coveredShared = r39;
      r3.follow = r38;
      r3.paused = r10;
      r10 = r12[7];
      r10 = Reflect.apply(r17, r1, [r10]);
      r10 = r10.styles;
      r10 = r10.flex;
      r3.style = r10;
      r3.animatedFallback = r7;
      r3.onLayout = r6;
      r10 = null;
      if (!(r9)) {
        r39 = r13.jsx;
        r6 = r8[4];
        r38 = r6.View;
        r6 = {style: null};
        r40 = r12[7];
        r40 = Reflect.apply(r17, r1, [r40]);
        r40 = r40.styles;
        r40 = r40.listPlaceholder;
        r6.style = r40;
        r10 = Reflect.apply(r39, r1, [r38, r6]);
      }
      r6 = [];
      r6[0] = r10;
      r7 = null;
      if (r9) {
        r10 = r13.jsx;
        r8 = r8[4];
        r9 = r8.FlatList;
        r8 = {ref: null, style: null, data: null, inverted: true, keyExtractor: null, renderItem: null, extraData: null, onScrollToIndexFailed: null, getItemLayout: null, onContentSizeChange: null, onLayout: null, onScroll: null, onScrollEndDrag: null, onMomentumScrollBegin: null, onMomentumScrollEnd: null, onScrollBeginDrag: null, scrollEventThrottle: 32, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", contentInsetAdjustmentBehavior: "never", initialNumToRender: null, maxToRenderPerBatch: 8, updateCellsBatchingPeriod: 50, windowSize: null, onEndReached: null, onViewableItemsChanged: null, viewabilityConfig: null, onEndReachedThreshold: null, removeClippedSubviews: false, scrollsChildToFocus: false, contentContainerStyle: null, ListHeaderComponent: null, ListFooterComponent: null};
        r8.ref = r37;
        r37 = r12[7];
        r37 = Reflect.apply(r17, r1, [r37]);
        r37 = r37.styles;
        r37 = r37.flex;
        r8.style = r37;
        r8.data = r36;
        r8.keyExtractor = env[7];
        r8.renderItem = r35;
        r35 = r33.key;
        r33 = "|";
        r33 = r35 + r33;
        r33 = r33 + r34;
        r8.extraData = r33;
        r8.onScrollToIndexFailed = r32;
        r8.getItemLayout = r31;
        r8.onContentSizeChange = r30;
        r8.onLayout = r29;
        r8.onScroll = r28;
        r8.onScrollEndDrag = r27;
        r8.onMomentumScrollBegin = r26;
        r8.onMomentumScrollEnd = r25;
        r8.onScrollBeginDrag = r24;
        r8.initialNumToRender = r23;
        r8.windowSize = r22;
        r8.onEndReached = r21;
        r21 = r20.onViewableItemsChanged;
        r8.onViewableItemsChanged = r21;
        r20 = r20.viewabilityConfig;
        r8.viewabilityConfig = r20;
        r20 = r12[8];
        r20 = Reflect.apply(r17, r1, [r20]);
        r20 = r20.OLDER_HISTORY_TRIGGER_SCREENS;
        r8.onEndReachedThreshold = r20;
        r8.contentContainerStyle = r19;
        r8.ListHeaderComponent = r18;
        r13 = r13.jsx;
        r12 = r12[9];
        r12 = Reflect.apply(r17, r1, [r12]);
        r12 = r12.OlderHistoryLoader;
        if (!(r16)) {
          r16 = r11;
        }
        r11 = {visible: null, failed: null, onRetry: null};
        r11.visible = r16;
        r11.failed = r15;
        r11.onRetry = r14;
        r11 = Reflect.apply(r13, r1, [r12, r11]);
        r8.ListFooterComponent = r11;
        r7 = Reflect.apply(r10, r1, [r9, r8]);
      }
      r6[1] = r7;
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F28440
  function make28440(env) {
    return H.capture(function fn28440() {
      const value = env[14];
      const value2 = env[6];
      value(value2);
      return void 0;
    }, env);
  }

  // F28441
  function make28441(env) {
    return H.capture(function fn28441(arg1) {
      const value = env[11];
      value(arg1);
      const value2 = env[22];
      const get_current = value2.current;
      const get_noteScroll = get_current.noteScroll;
      const get_nativeEvent = arg1.nativeEvent;
      const get_contentOffset = get_nativeEvent.contentOffset;
      const get_y = get_contentOffset.y;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_layoutMeasurement = get_nativeEvent2.layoutMeasurement;
      const get_height = get_layoutMeasurement.height;
      Reflect.apply(get_noteScroll, get_current, [get_y, get_height]);
      return void 0;
    }, env);
  }

  // F28442
  function make28442(env) {
    return H.capture(function fn28442(arg1) {
      const value = env[23];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.current = get_height;
      const value2 = env[22];
      const get_current = value2.current;
      const get_noteViewport = get_current.noteViewport;
      const get_current2 = value.current;
      Reflect.apply(get_noteViewport, get_current, [get_current2]);
      return void 0;
    }, env);
  }

  // F28443
  function make28443(env) {
    return H.capture(function fn28443(arg1, arg2) {
      const value = env[13];
      value(arg1, arg2);
      const value2 = env[22];
      const get_current = value2.current;
      const get_noteViewport = get_current.noteViewport;
      const value3 = env[23];
      const get_current2 = value3.current;
      Reflect.apply(get_noteViewport, get_current, [get_current2]);
      return void 0;
    }, env);
  }

  // F28444
  function make28444(env) {
    return H.capture(function fn28444(arg1) {
      const value = env[12];
      value(arg1);
      const value2 = env[22];
      const get_current = value2.current;
      const get_noteViewport = get_current.noteViewport;
      const value3 = env[23];
      const get_current2 = value3.current;
      Reflect.apply(get_noteViewport, get_current, [get_current2]);
      return void 0;
    }, env);
  }

  // F28445
  function make28445(env) {
    return H.capture(function fn28445() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = env.p;
      r5 = r2[0];
      r4 = r2[1];
      r2 = r4[7];
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.styles;
      r6 = r2.listContent;
      r2 = [];
      r2[0] = r6;
      r6 = {paddingTop: null};
      r7 = r3[6];
      r6.paddingTop = r7;
      r2[1] = r6;
      r3 = r3[3];
      r3 = r3.length;
      r0 = 0;
      r3 = r3 === r0;
      if (r3) {
        r4 = r4[7];
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.styles;
        r3 = r4.listContentGrow;
      }
      r2[2] = r3;
      return r2;
    }, env);
  }

  // F28446
  function make28446(env) {
    return H.capture(function fn28446() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = env;
      r6 = env.p;
      r7 = r6[6];
      r5 = r7.jsx;
      r3 = r6[4];
      r4 = r3.View;
      r3 = {testID: "dsh-reading-footer", onLayout: null, children: null};
      r8 = r9[24];
      r3.onLayout = r8;
      r8 = r7.jsx;
      r6 = r6[5];
      r7 = r6.default;
      r6 = {interrupted: null, stopAck: null, tail: null, turnRunning: null, turnStartMs: null, processExpanded: null, onToggleProcess: null, api: null, sessionId: null, deviceId: null, linkDown: null, address: null, facts: null, switchLoadingCovered: null};
      r10 = r9[4];
      r6.interrupted = r10;
      r10 = r9[5];
      r6.stopAck = r10;
      r10 = r9[15];
      r6.tail = r10;
      r10 = r9[16];
      if (!(r10)) {
        r10 = r9[10];
      }
      r6.turnRunning = r10;
      r10 = r9[17];
      r6.turnStartMs = r10;
      r11 = r9[18];
      r1 = null;
      r0 = r11 !== r1;
      if (r0) {
        r10 = r9[7];
        r0 = r10 === r11;
      }
      r6.processExpanded = r0;
      r10 = r9[8];
      r6.onToggleProcess = r10;
      r10 = r9[0];
      r6.api = r10;
      r10 = r9[1];
      r6.sessionId = r10;
      r10 = r9[19];
      r6.deviceId = r10;
      r10 = r9[20];
      r6.linkDown = r10;
      r10 = r9[2];
      if (!(!(r10 == r1))) {
        r10 = void 0;
      }
      r6.address = r10;
      r10 = r9[21];
      r6.facts = r10;
      r9 = r9[9];
      r6.switchLoadingCovered = r9;
      r1 = void 0;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F28447 · keyExtractor
  function make28447(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.id;
    }, env);
  }

  return make2691(void 0);
};
