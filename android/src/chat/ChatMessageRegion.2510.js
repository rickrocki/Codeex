// Metro 2510 · ChatMessageRegion
module.exports = function(H) {
  // F2511
  function make2511(env) {
    return H.capture(function module2510(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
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
      scope[4] = imported4;
      scope[5] = make17190(void 0);
      const get_default2 = value4.default;
      const get_memo = get_default2.memo;
      const fn_ChatMessageRegion = make17191(scope);
      const value7 = Reflect.apply(get_memo, get_default2, [fn_ChatMessageRegion]);
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F17190 · selectMessages
  function make17190(env) {
    return H.capture(function selectMessages(arg1) {
      const get_messages = arg1.messages;
      const get_running = arg1.running;
      const get_runningTurn = arg1.runningTurn;
      const get_interrupted = arg1.interrupted;
      const get_stopAck = arg1.stopAck;
      const get_loading = arg1.loading;
      const get_historySettled = arg1.historySettled;
      const get_historyBehind = arg1.historyBehind;
      const get_queue = arg1.queue;
      const get_presentedByTurn = arg1.presentedByTurn;
      const get_turnFactsByTurn = arg1.turnFactsByTurn;
      const get_streamState = arg1.streamState;
      const get_hasMore = arg1.hasMore;
      const get_loadingOlder = arg1.loadingOlder;
      const get_loadOlder = arg1.loadOlder;
      const get_retry = arg1.retry;
      const get_pendingQuestion = arg1.pendingQuestion;
      const value = {messages: null, running: null, runningTurn: null, interrupted: null, stopAck: null, loading: null, historySettled: null, historyBehind: null, queue: null, presentedByTurn: null, turnFactsByTurn: null, streamState: null, hasMore: null, loadingOlder: null, loadOlder: null, retry: null, pendingQuestion: null};
      value.messages = get_messages;
      value.running = get_running;
      value.runningTurn = get_runningTurn;
      value.interrupted = get_interrupted;
      value.stopAck = get_stopAck;
      value.loading = get_loading;
      value.historySettled = get_historySettled;
      value.historyBehind = get_historyBehind;
      value.queue = get_queue;
      value.presentedByTurn = get_presentedByTurn;
      value.turnFactsByTurn = get_turnFactsByTurn;
      value.streamState = get_streamState;
      value.hasMore = get_hasMore;
      value.loadingOlder = get_loadingOlder;
      value.loadOlder = get_loadOlder;
      value.retry = get_retry;
      value.pendingQuestion = get_pendingQuestion;
      return value;
    }, env);
  }

  // F17191 · ChatMessageRegion
  function make17191(env) {
    return H.capture(function ChatMessageRegion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98;
      r5 = H.scope(env);
      r6 = arg1;
      r31 = r6.api;
      r5[0] = r31;
      r30 = r6.sessionId;
      r5[1] = r30;
      r85 = r6.sessionTitle;
      r5[2] = r85;
      r57 = r6.subagentAddress;
      r36 = r6.subagentParentId;
      r14 = r6.cwd;
      r15 = r6.summaryCwd;
      r10 = r6.newSession;
      r17 = r6.openChatFileLink;
      r26 = r6.pageBackground;
      r18 = r6.windowHeight;
      r13 = r6.onReady;
      r39 = r6.reserveRunning;
      r1 = void 0;
      if (!(!(r39 === r1))) {
        r39 = false;
      }
      r23 = env;
      r32 = r6.lastSendAtRef;
      r29 = r6.listAtBottom;
      r12 = r6.onScrollState;
      r5[3] = r12;
      r50 = r6.listKeyboardShiftStyle;
      r49 = r6.anchorBottomInset;
      r48 = r6.coveredBottom;
      r46 = r6.keyboardClaimed;
      r45 = r6.listBottomInset;
      r77 = r6.currentModel;
      r76 = r6.modelGroups;
      r60 = r6.deviceName;
      r5[4] = r60;
      r69 = r6.openTask;
      r68 = r6.fetchDeliverableForCard;
      r67 = r6.fetchDocAssetForCard;
      r66 = void 0;
      r61 = r6.onContinueFailed;
      r65 = r6.handleRetryImage;
      r64 = r6.handleResendFailed;
      r63 = r6.handleForkFromMessage;
      r62 = r6.handleAskSelection;
      r40 = r6.switchLoadingCovered;
      r20 = r6.messageExtras;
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
      r28 = r23[0];
      r27 = r23[1];
      r6 = r27[4];
      r6 = Reflect.apply(r28, r1, [r6]);
      r7 = r6.useActionTraceRegion;
      r6 = "chat-messages";
      r6 = Reflect.apply(r7, r1, [r6, r30]);
      r6 = r27[5];
      r6 = Reflect.apply(r28, r1, [r6]);
      r6 = r6.useChatSessionSource;
      r8 = Reflect.apply(r6, r1, []);
      r6 = r31.session;
      r3 = null;
      r4 = r6 == r3;
      r7 = void 0;
      if (!(r4)) {
        r7 = r6.instanceId;
      }
      r6 = r27[6];
      r6 = Reflect.apply(r28, r1, [r6]);
      r6 = r6.LOCAL_MOBILE_INSTANCE_ID;
      r4 = r7 === r6;
      r5[5] = r4;
      r6 = r27[7];
      r6 = Reflect.apply(r28, r1, [r6]);
      r7 = r6.useChatSessionView;
      r6 = r23[5];
      r6 = Reflect.apply(r7, r1, [r8, r6]);
      r56 = r6.messages;
      r5[6] = r56;
      r37 = r6.running;
      r5[7] = r37;
      r81 = r6.runningTurn;
      r5[8] = r81;
      r54 = r6.interrupted;
      r53 = r6.stopAck;
      r7 = r6.loading;
      r59 = r6.historySettled;
      r8 = r6.historyBehind;
      r34 = r6.queue;
      r25 = r6.presentedByTurn;
      r24 = r6.turnFactsByTurn;
      r21 = r6.streamState;
      r43 = r6.hasMore;
      r55 = r6.loadingOlder;
      r38 = r6.loadOlder;
      r35 = r6.retry;
      r33 = r6.pendingQuestion;
      r5[25] = r33;
      r6 = r27[8];
      r6 = Reflect.apply(r28, r1, [r6]);
      r6 = r6.useT;
      r11 = Reflect.apply(r6, r1, []);
      r5[9] = r11;
      r6 = r27[9];
      r6 = Reflect.apply(r28, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r83 = r6.colors;
      r6 = H.pilot.codeexAppearance;
      r83 = Reflect.apply(r6, r1, [r83]);
      r6 = r27[10];
      r6 = Reflect.apply(r28, r1, [r6]);
      r6 = r6.useReduceMotionPreference;
      r82 = Reflect.apply(r6, r1, []);
      r6 = r27[11];
      r6 = Reflect.apply(r28, r1, [r6]);
      r6 = r6.usePageVisible;
      r19 = Reflect.apply(r6, r1, []);
      r6 = r23[2];
      r22 = r6.useEffect;
      r16 = [];
      r16[0] = r30;
      r9 = make27606(r23);
      r9 = Reflect.apply(r22, r1, [r9, r16]);
      r9 = r27[13];
      r9 = Reflect.apply(r28, r1, [r9]);
      r16 = r9.useChatMessageEntrance;
      r9 = {sessionId: null, loading: null, messages: null};
      r9.sessionId = r30;
      r9.loading = r7;
      r9.messages = r56;
      r9 = Reflect.apply(r16, r1, [r9]);
      r80 = r9.animatedMessageKeys;
      r75 = r9.messageAnimationReadyRef;
      r74 = r9.knownMessageKeysRef;
      r9 = r27[14];
      r9 = Reflect.apply(r28, r1, [r9]);
      r16 = r9.useStopSummary;
      r9 = {api: null, sessionId: null, messages: null, interrupted: null, running: null, historySettled: null};
      r9.api = r31;
      r9.sessionId = r30;
      r9.messages = r56;
      r9.interrupted = r54;
      r9.running = r37;
      r9.historySettled = r59;
      r22 = Reflect.apply(r16, r1, [r9]);
      r9 = r27[15];
      r9 = Reflect.apply(r28, r1, [r9]);
      r16 = r9.useChatRowProjection;
      r9 = {api: null, sessionId: null, messages: null, cwd: null, queue: null, running: null, runningTurn: null, interrupted: null, questionPending: null, presentedByTurn: null, turnFactsByTurn: null, stopSummary: null, streamState: null, clockSkewMs: null, visible: null, t: null};
      r9.api = r31;
      r9.sessionId = r30;
      r9.messages = r56;
      r9.cwd = r14;
      r9.queue = r34;
      r9.running = r37;
      r9.runningTurn = r81;
      r9.interrupted = r54;
      r2 = r33 != r3;
      r9.questionPending = r2;
      r9.presentedByTurn = r25;
      r9.turnFactsByTurn = r24;
      r9.stopSummary = r22;
      r9.streamState = r21;
      r21 = r31.session;
      r21 = r21.clockSkewMs;
      if (!(r21)) {
        r21 = 0;
      }
      r9.clockSkewMs = r21;
      r9.visible = r19;
      r9.t = r11;
      r51 = Reflect.apply(r16, r1, [r9]);
      r58 = r51.renderRows;
      r5[10] = r58;
      r21 = r51.runningProcessId;
      r34 = r51.statusDeviceId;
      r73 = r51.listRows;
      r33 = r51.flatRows;
      r47 = r51.flatIndexOfRow;
      r5[11] = r47;
      r52 = r51.listWindowSize;
      r9 = r27[16];
      r9 = Reflect.apply(r28, r1, [r9]);
      r16 = r9.useChatRowEntrance;
      r9 = {sessionId: null, loading: null, rows: null, reduceMotion: null};
      r9.sessionId = r30;
      r9.loading = r7;
      r9.rows = r58;
      r9.reduceMotion = r82;
      r9 = Reflect.apply(r16, r1, [r9]);
      r79 = r9.contentEntranceOf;
      r24 = r6.default;
      r22 = r24.useMemo;
      r16 = [];
      r16[0] = r56;
      r16[1] = r37;
      r16[2] = r81;
      r9 = make27607(r5);
      r78 = Reflect.apply(r22, r24, [r9, r16]);
      r24 = r6.default;
      r22 = r24.useRef;
      r9 = globalThis;
      r16 = H.globalValue("Map");
      r25 = void 0;
      r91 = r25;
      r16 = Reflect.construct(r16, []);
      r16 = H.isObject(r16) ? r16 : r25;
      r16 = Reflect.apply(r22, r24, [r16]);
      r5[12] = r16;
      r24 = r6.default;
      r22 = r24.useCallback;
      r25 = r31.session;
      r16 = [];
      r16[0] = r25;
      r16[1] = r30;
      r16[2] = r85;
      r16[3] = r58;
      r16[4] = r60;
      r16[5] = r11;
      r11 = make27608(r5);
      r25 = Reflect.apply(r22, r24, [r11, r16]);
      r24 = r6.default;
      r22 = r24.useCallback;
      r16 = [];
      r11 = make27609(r5);
      r24 = Reflect.apply(r22, r24, [r11, r16]);
      r11 = r27[20];
      r11 = Reflect.apply(r28, r1, [r11]);
      r16 = r11.useChatTurnProcess;
      r11 = {sessionId: null, runningProcessId: null};
      r11.sessionId = r30;
      r11.runningProcessId = r21;
      r11 = Reflect.apply(r16, r1, [r11]);
      r42 = r11.openProcessId;
      r71 = r11.setOpenProcessId;
      r41 = r11.toggleProcess;
      r72 = r11.carriedSteps;
      r70 = r11.cardOverrides;
      r16 = r6.default;
      r11 = r16.useRef;
      r11 = Reflect.apply(r11, r16, [r13]);
      r5[13] = r11;
      r11.current = r13;
      r13 = r6.default;
      r11 = r13.useRef;
      r2 = false;
      r11 = Reflect.apply(r11, r13, [r2]);
      r5[14] = r11;
      r21 = r6.default;
      r16 = r21.useCallback;
      r13 = [];
      r11 = make27610(r5);
      r22 = Reflect.apply(r16, r21, [r11, r13]);
      r5[15] = r22;
      r21 = r6.default;
      r16 = r21.useCallback;
      r13 = [];
      r13[0] = r22;
      r11 = make27611(r5);
      r21 = Reflect.apply(r16, r21, [r11, r13]);
      r5[16] = r21;
      r11 = r27[21];
      r11 = Reflect.apply(r28, r1, [r11]);
      r11 = r11.answerFocusKeyOf;
      r84 = Reflect.apply(r11, r1, [r34, r30, r56]);
      r16 = r6.default;
      r13 = r16.useRef;
      r11 = make27612(r1);
      r13 = Reflect.apply(r13, r16, [r11]);
      r5[17] = r13;
      r86 = r6.default;
      r44 = r86.useCallback;
      r16 = [];
      r11 = make27613(r5);
      r44 = Reflect.apply(r44, r86, [r11, r16]);
      r11 = r27[22];
      r11 = Reflect.apply(r28, r1, [r11]);
      r16 = r11.useChatRowRenderer;
      r11 = {api: null, sessionId: null, sessionTitle: null, subagentAddress: null, answerFocusKey: null, themeColors: null, reduceMotion: null, running: null, runningTurn: null, animatedMessageKeys: null, contentEntranceOf: null, liveMessageId: null, currentModel: null, modelGroups: null, messageAnimationReadyRef: null, knownMessageKeysRef: null, flatRows: null, renderRows: null, listRows: null, carriedSteps: null, openProcessId: null, setOpenProcessId: null, cardOverrides: null, openTask: null, fetchDeliverableForCard: null, fetchDocAssetForCard: null, openExtension: null, handleRetryImage: null, handleResendFailed: null, handleForkFromMessage: null, handleAskSelection: null, deviceName: null, onOpenPage: null, onContinueFailed: null, onJumpToTurn: null, switchLoadingCovered: null, onBodyPainted: null, messageExtras: null};
      r11.api = r31;
      r11.sessionId = r30;
      r11.sessionTitle = r85;
      r11.subagentAddress = r57;
      r11.answerFocusKey = r84;
      r11.themeColors = r83;
      r11.reduceMotion = r82;
      r11.running = r37;
      r11.runningTurn = r81;
      r11.animatedMessageKeys = r80;
      r11.contentEntranceOf = r79;
      r11.liveMessageId = r78;
      r11.currentModel = r77;
      r11.modelGroups = r76;
      r11.messageAnimationReadyRef = r75;
      r11.knownMessageKeysRef = r74;
      r11.flatRows = r33;
      r11.renderRows = r58;
      r11.listRows = r73;
      r11.carriedSteps = r72;
      r11.openProcessId = r42;
      r11.setOpenProcessId = r71;
      r11.cardOverrides = r70;
      r11.openTask = r69;
      r11.fetchDeliverableForCard = r68;
      r11.fetchDocAssetForCard = r67;
      r11.openExtension = r66;
      r11.handleRetryImage = r65;
      r11.handleResendFailed = r64;
      r11.handleForkFromMessage = r63;
      r11.handleAskSelection = r62;
      r11.deviceName = r60;
      r60 = make27614(r5);
      r11.onOpenPage = r60;
      r60 = void 0;
      if (!(r57)) {
        r60 = r61;
      }
      r11.onContinueFailed = r60;
      r11.onJumpToTurn = r44;
      r11.switchLoadingCovered = r40;
      r11.onBodyPainted = r21;
      r11.messageExtras = r20;
      r11 = Reflect.apply(r16, r1, [r11]);
      r20 = r11.renderChatRow;
      r5[18] = r20;
      r11 = r27[24];
      r11 = Reflect.apply(r28, r1, [r11]);
      r11 = r11.useChatFollowReplies;
      r44 = Reflect.apply(r11, r1, []);
      r11 = r27[25];
      r11 = Reflect.apply(r28, r1, [r11]);
      r16 = r11.useChatListScroll;
      r11 = {sessionId: null, historySettled: null, messages: null, flatRows: null, renderRows: null, listWindowSize: null, flatIndexOfRow: null, hasMore: null, loadingOlder: null, loadOlder: null, lastSendAtRef: null, listAtBottom: null, followReplies: null, visible: null};
      r11.sessionId = r30;
      r11.historySettled = r59;
      r11.messages = r56;
      r11.flatRows = r33;
      r11.renderRows = r58;
      r11.listWindowSize = r52;
      r11.flatIndexOfRow = r47;
      r11.hasMore = r43;
      r11.loadingOlder = r55;
      r11.loadOlder = r38;
      r11.lastSendAtRef = r32;
      r11.listAtBottom = r29;
      r11.followReplies = r44;
      r11.visible = r19;
      r32 = Reflect.apply(r16, r1, [r11]);
      r5[19] = r32;
      const outline = H.pilot.codeexOutlineHost({
        trigger: arg1.outlineRef, sessionId: r30, api: r31, colors: r83,
        rows: r58, flatIndexOfRow: r51.flatIndexOfRow,
        scroll: r32, hasMore: r43, loadingOlder: r55, loadOlder: r38,
        openFile: arg1.openChatFileLink, visible: r19, reduceMotion: r82,
      });
      r47 = r32.atBottom;
      r29 = r32.handleRowLayout;
      r5[20] = r29;
      r11 = make27615(r5);
      r13.current = r11;
      r11 = r27[26];
      r11 = Reflect.apply(r28, r1, [r11]);
      r43 = r11.useLocalChatReading;
      r11 = "";
      r38 = r11;
      if (r4) {
        r38 = r30;
      }
      r89 = r32.listRef;
      r88 = r56.length;
      r87 = r44 !== r2;
      r91 = void 0;
      r90 = r38;
      r13 = Reflect.apply(r43, r91, [r90, r89, r88, r87]);
      r5[21] = r13;
      r43 = r6.default;
      r38 = r43.useMemo;
      r16 = [];
      r16[0] = r4;
      r16[1] = r32;
      r16[2] = r13;
      r13 = make27616(r5);
      r52 = Reflect.apply(r38, r43, [r13, r16]);
      r5[22] = r52;
      r13 = r27[27];
      r13 = Reflect.apply(r28, r1, [r13]);
      r16 = r13.useChatTurnAnnounce;
      r13 = {messages: null, running: null, interrupted: null, deviceId: null, sessionId: null, subagent: null};
      r13.messages = r56;
      r13.running = r37;
      r13.interrupted = r54;
      r13.deviceId = r34;
      r13.sessionId = r30;
      r38 = H.globalValue("Boolean");
      r38 = Reflect.apply(r38, r1, [r36]);
      r13.subagent = r38;
      r13 = Reflect.apply(r16, r1, [r13]);
      r13 = r27[21];
      r13 = Reflect.apply(r28, r1, [r13]);
      r16 = r13.useChatAnswerFocus;
      r13 = {messages: null, running: null, deviceId: null, sessionId: null, atBottom: null, subagent: null};
      r13.messages = r56;
      r13.running = r37;
      r13.deviceId = r34;
      r13.sessionId = r30;
      r13.atBottom = r47;
      r34 = H.globalValue("Boolean");
      r34 = Reflect.apply(r34, r1, [r36]);
      r13.subagent = r34;
      r13 = Reflect.apply(r16, r1, [r13]);
      r13 = r27[28];
      r13 = Reflect.apply(r28, r1, [r13]);
      r16 = r13.useChatRowWindow;
      r13 = {rows: null, getItemLayout: null, resetKey: null, live: null, initialViewportHeight: null};
      r13.rows = r33;
      r32 = r32.getItemLayout;
      r13.getItemLayout = r32;
      r13.resetKey = r30;
      r13.live = r19;
      r86 = [];
      r87 = r23[2];
      r86[0] = r87;
      r87 = r23[3];
      r86[1] = r87;
      r86[2] = r31;
      r86[3] = r30;
      r86[4] = r56;
      r86[5] = r37;
      r86[6] = r19;
      r86[7] = r83;
      r86[8] = r58;
      r86[9] = r42;
      r86[10] = r71;
      r87 = r5[25];
      r86[11] = r87;
      r13.initialViewportHeight = r18;
      r43 = Reflect.apply(r16, r1, [r13]);
      r5[23] = r43;
      r16 = r6.default;
      r13 = r16.useRef;
      r13 = Reflect.apply(r13, r16, [r3]);
      r16 = r13.current;
      if (!(!(r16 === r3))) {
        r16 = r27[29];
        r16 = Reflect.apply(r28, r1, [r16]);
        r16 = r16.createRowLayoutHandlerCache;
        r16 = Reflect.apply(r16, r1, []);
        r13.current = r16;
      }
      r13 = r13.current;
      r5[24] = r13;
      r19 = r6.default;
      r18 = r19.useCallback;
      r16 = [];
      r16[0] = r29;
      r16[1] = r22;
      r16[2] = r21;
      r16[3] = r20;
      r16[4] = r13;
      r16[5] = r43;
      r13 = make27617(r5);
      r44 = Reflect.apply(r18, r19, [r13, r16]);
      if (r7) {
        r13 = r56.length;
        r0 = 0;
        r7 = r13 === r0;
      }
      if (r7) {
        r13 = H.globalValue("Boolean");
        r7 = Reflect.apply(r13, r1, [r30]);
      }
      if (r7) {
        r7 = !r10;
      }
      r10 = r6.useEffect;
      r13 = r52.showBackToBottom;
      r6 = [];
      r6[0] = r13;
      r13 = r52.scrollToBottom;
      r6[1] = r13;
      r6[2] = r12;
      r5 = make27618(r5);
      r5 = Reflect.apply(r10, r1, [r5, r6]);
      r5 = r27[30];
      r5 = Reflect.apply(r28, r1, [r5]);
      r5 = r5.useChatListFrozen;
      r32 = Reflect.apply(r5, r1, []);
      r6 = r56.some;
      r5 = make27619(r1);
      r36 = Reflect.apply(r6, r56, [r5]);
      r5 = r27[31];
      r5 = Reflect.apply(r28, r1, [r5]);
      r6 = r5.conversationSyncHintVisible;
      r5 = {hasSession: null, synced: null, listPositioning: null};
      r9 = H.globalValue("Boolean");
      r9 = Reflect.apply(r9, r1, [r30]);
      r5.hasSession = r9;
      r2 = !r8;
      r5.synced = r2;
      r5.listPositioning = r7;
      r37 = Reflect.apply(r6, r1, [r5]);
      r29 = r23[4];
      r7 = r29.jsx;
      r5 = r27[32];
      r5 = Reflect.apply(r28, r1, [r5]);
      r6 = r5.AttachmentScopeProvider;
      r5 = {api: null, sessionId: null, children: null};
      r5.api = r31;
      r5.sessionId = r30;
      r10 = r29.jsx;
      r8 = r27[33];
      r8 = Reflect.apply(r28, r1, [r8]);
      r9 = r8.AnswerTextScopeProvider;
      r12 = "remote";
      if (r4) {
        r12 = "local";
      }
      r8 = {scope: null, children: null};
      r8.scope = r12;
      r13 = r29.jsx;
      r12 = r27[34];
      r12 = Reflect.apply(r28, r1, [r12]);
      r12 = r12.AnswerSaveDirProvider;
      if (!(!(r14 == r3))) {
        r14 = r15;
      }
      if (!(!(r14 == r3))) {
        r14 = r11;
      }
      r11 = {cwd: null, children: null};
      r11.cwd = r14;
      r16 = r29.jsx;
      r14 = r27[35];
      r14 = Reflect.apply(r28, r1, [r14]);
      r15 = r14.ChatFileLinkProvider;
      r14 = {open: null, children: null};
      r14.open = r17;
      r19 = r29.jsx;
      r17 = r27[36];
      r17 = Reflect.apply(r28, r1, [r17]);
      r18 = r17.ChatLocalImageProvider;
      r17 = {api: null, children: null};
      r17.api = r31;
      r22 = r29.jsx;
      r20 = r27[37];
      r20 = Reflect.apply(r28, r1, [r20]);
      r21 = r20.ChatImageGroupProvider;
      r20 = {group: null, api: null, sourceForUri: null, children: null};
      r20.group = r25;
      r20.api = r31;
      r20.sourceForUri = r24;
      r25 = r29.jsxs;
      r33 = r23[3];
      r24 = r33.View;
      r23 = {style: null, children: null};
      r34 = r27[38];
      r34 = Reflect.apply(r28, r1, [r34]);
      r34 = r34.styles;
      r38 = r34.flex;
      r34 = [];
      r34[0] = r38;
      r38 = r27[38];
      r38 = Reflect.apply(r28, r1, [r38]);
      r38 = r38.styles;
      r38 = r38.listViewport;
      r34[1] = r38;
      r23.style = r34;
      r34 = null;
      if (!(r26)) {
        r58 = r29.jsx;
        r26 = r27[39];
        r26 = Reflect.apply(r28, r1, [r26]);
        r38 = r26.ChatBackground;
        r26 = {};
        r34 = Reflect.apply(r58, r1, [r38, r26]);
      }
      r26 = [];
      r26[0] = r34;
      r38 = r29.jsx;
      if (!(r32)) {
        r32 = r27[40];
        r32 = Reflect.apply(r28, r1, [r32]);
        r34 = r32.ChatMessageList;
        r32 = {api: null, sessionId: null, subagentAddress: null, messages: null, loadingOlder: null, interrupted: null, stopAck: null, scroll: null, projection: null, listKeyboardShiftStyle: null, anchorBottomInset: null, coveredBottom: null, followKeyboard: null, keyboardClaimed: null, listBottomInset: null, renderChatRowMeasured: null, rowWindow: null, openProcessId: null, toggleProcess: null, switchLoadingCovered: null, reserveRunning: null};
        r32.api = r31;
        r32.sessionId = r30;
        r32.subagentAddress = r57;
        r32.messages = r56;
        r32.loadingOlder = r55;
        r32.interrupted = r54;
        r32.stopAck = r53;
        r32.scroll = r52;
        r32.projection = r51;
        r32.listKeyboardShiftStyle = r50;
        r32.anchorBottomInset = r49;
        r32.coveredBottom = r48;
        r32.followKeyboard = r47;
        r32.keyboardClaimed = r46;
        r32.listBottomInset = r45;
        r32.renderChatRowMeasured = r44;
        r32.rowWindow = r43;
        r32.openProcessId = r42;
        r32.toggleProcess = r41;
        r32.switchLoadingCovered = r40;
        r32.reserveRunning = r39;
        r32 = Reflect.apply(r38, r1, [r34, r32]);
      } else {
        r34 = r33.View;
        r33 = {style: null};
        r39 = r27[38];
        r39 = Reflect.apply(r28, r1, [r39]);
        r39 = r39.styles;
        r39 = r39.flex;
        r33.style = r39;
        r32 = Reflect.apply(r38, r1, [r34, r33]);
      }
      r26[1] = r32;
      r34 = r29.jsx;
      r32 = r27[41];
      r32 = Reflect.apply(r28, r1, [r32]);
      r33 = r32.ConversationSyncHint;
      r32 = {visible: null, hasContent: null, onRetry: null};
      r32.visible = r37;
      r32.hasContent = r36;
      r32.onRetry = r35;
      r32 = Reflect.apply(r34, r1, [r33, r32]);
      r26[2] = r32;
      r29 = r29.jsx;
      r27 = r27[42];
      r27 = Reflect.apply(r28, r1, [r27]);
      r28 = r27.ArtifactSelectionBar;
      r27 = {api: null, sessionId: null};
      r27.api = r31;
      r27.sessionId = r30;
      r27 = Reflect.apply(r29, r1, [r28, r27]);
      r26[3] = r27;
      r26[4] = outline;
      r23.children = r26;
      r23 = Reflect.apply(r25, r1, [r24, r23]);
      r20.children = r23;
      r20 = Reflect.apply(r22, r1, [r21, r20]);
      r17.children = r20;
      r17 = Reflect.apply(r19, r1, [r18, r17]);
      r14.children = r17;
      r14 = Reflect.apply(r16, r1, [r15, r14]);
      r11.children = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      r6 = H.pilot.codeexActivityScope;
      r5 = Reflect.apply(r6, r1, [r86, r5]);
      return r5;
    }, env);
  }

  // F27606
  function make27606(env) {
    return H.capture(function fn27606() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_exitArtifactSelection = value4.exitArtifactSelection;
      get_exitArtifactSelection();
      return void 0;
    }, env);
  }

  // F27607
  function make27607(env) {
    return H.capture(function fn27607() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = r6[7];
            if (!r5) { block = 106; continue; }
            r5 = r6[8];
            r4 = null;
            if (r5 == r4) { block = 106; continue; }
            r5 = r6[6];
            r5 = r5.length;
            r2 = 1;
            r0 = r5 - r2;
            r3 = 0;
            r5 = "assistant";
            if (!(r3 <= r0)) { block = 104; continue; }
          case 46:
            r7 = r6[6];
            r8 = r7[r0];
            r7 = r8.role;
            r1 = r0;
            if (!(r7 === r5)) { block = 96; continue; }
            r7 = r8.text;
            if (!r7) { block = 96; continue; }
            r10 = r8.turn;
            r9 = r6[8];
            r7 = null;
            if (!(r10 === r9)) { block = 94; continue; }
            r7 = r8.id;
          case 94:
            return r7;
          case 96:
            r0 = r1 - r2;
            if (r3 <= r0) { block = 46; continue; }
          case 104:
            return r4;
          case 106:
            r4 = null;
            return r4;
        }
      }
    }, env);
  }

  // F27608
  function make27608(env) {
    return H.capture(function fn27608() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r9 = void 0;
              r11 = void 0;
              r10 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r23 = r2;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r2;
              r2 = r0[10];
              r8 = r2;
              r3 = H.begin(r8);
              r7 = env.p;
              r6 = "user";
              r5 = "assistant";
              r4 = null;
              r2 = "item";
            case 59:
              handler = -1;
              r12 = r8;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r13 = r3;
              if (r13 === r9) { block = 443; continue; }
              handler = 436;
              r11 = r12;
              r12 = r2 in r12;
              if (!r12) { block = 97; continue; }
              r12 = r11;
              r12 = r12.item;
              if (r12) { block = 99; continue; }
            case 97:
              handler = 436;
              block = 59; continue;
            case 99:
              handler = 436;
              r13 = r7[0];
              r12 = r7[1];
              r12 = r12[17];
              r12 = Reflect.apply(r13, r9, [r12]);
              r15 = r12.pageImageEntries;
              r12 = r11;
              r14 = [];
              r14[0] = r12;
              r13 = r0[9];
              r12 = make34369(r0);
              r14 = Reflect.apply(r15, r9, [r14, r12, r13]);
              r12 = r14;
              r13 = H.begin(r12);
            case 155:
              handler = 436;
              r14 = r12;
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r15 = r13;
              if (r15 === r9) { block = 431; continue; }
              handler = 424;
              r10 = r14;
              r15 = r1.has;
              r14 = r14.uri;
              r14 = Reflect.apply(r15, r1, [r14]);
              if (r14) { block = 419; continue; }
              r16 = r1.set;
              r17 = r10;
              r15 = r17.uri;
              r14 = {deviceId: null, sessionId: null, sessionTitle: null, messageId: null, seq: null, role: null, sourceKind: "remote", deviceName: null};
              r19 = r7[0];
              r18 = r7[1];
              r18 = r18[19];
              r18 = Reflect.apply(r19, r9, [r18]);
              r19 = r18.sessionDeviceId;
              r18 = r0[0];
              r18 = r18.session;
              r18 = Reflect.apply(r19, r9, [r18]);
              r14.deviceId = r18;
              r18 = r0[1];
              r14.sessionId = r18;
              r18 = r0[2];
              r14.sessionTitle = r18;
              r18 = r17.source;
              r19 = r18 == r4;
              r17 = void 0;
              if (r19) { block = 296; continue; }
              r17 = r18.messageId;
            case 296:
              handler = 424;
              if (!(r17 == r4)) { block = 313; continue; }
              r18 = r11;
              r18 = r18.item;
              r17 = r18.id;
            case 313:
              handler = 424;
              r14.messageId = r17;
              r17 = r10;
              r17 = r17.source;
              if (r17) { block = 361; continue; }
              r17 = r11;
              r17 = r17.item;
              r18 = r17.pending;
              r17 = void 0;
              if (r18) { block = 359; continue; }
              r18 = r11;
              r18 = r18.item;
              r17 = r18.seq;
            case 359:
              handler = 424;
              block = 374; continue;
            case 361:
              handler = 424;
              r18 = r10;
              r18 = r18.source;
              r17 = r18.seq;
            case 374:
              handler = 424;
              r14.seq = r17;
              r17 = r11;
              r17 = r17.item;
              r18 = r17.role;
              r17 = r5;
              if (!(r18 === r6)) { block = 401; continue; }
              r17 = r6;
            case 401:
              handler = 424;
              r14.role = r17;
              r17 = r0[4];
              r14.deviceName = r17;
              r14 = Reflect.apply(r16, r1, [r15, r14]);
            case 419:
              handler = 424;
              block = 155; continue;
            case 424:
              handler = 436;
              r12 = caught;
              H.close(r13, true);
              throw r12;
            case 431:
              handler = 436;
              block = 59; continue;
            case 436:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 443:
              handler = -1;
              r0 = r0[12];
              r0.current = r1;
              r0 = r1.keys;
              r21 = Reflect.apply(r0, r1, []);
              r0 = [];
              r20 = 0;
              r22 = r0;
              r1 = H.append(r22, r21, r20);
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

  // F27609
  function make27609(env) {
    return H.capture(function fn27609(arg1) {
      const value = env[12];
      const get_current = value.current;
      const get_get = get_current.get;
      return Reflect.apply(get_get, get_current, [arg1]);
    }, env);
  }

  // F27610
  function make27610(env) {
    return H.capture(function fn27610() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[14];
      r3 = r2.current;
      if (!(r3)) {
        r0 = true;
        r2.current = r0;
        r2 = r1[13];
        r1 = r2.current;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27611
  function make27611(env) {
    return H.capture(function fn27611(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r3 = r1.role;
      r2 = "assistant";
      if (!(!(r3 === r2))) {
        r1 = r1.text;
        if (r1) {
          r1 = env;
          r1 = r1[15];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27612
  function make27612(env) {
    return H.capture(function fn27612() {
      return void 0;
    }, env);
  }

  // F27613
  function make27613(env) {
    return H.capture(function fn27613(arg1) {
      const value = env[17];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1]);
    }, env);
  }

  // F27614 · onOpenPage
  function make27614(env) {
    return H.capture(function onOpenPage(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_openAddress = value4.openAddress;
      const value5 = make34370(env);
      get_openAddress(arg1, value5);
      return void 0;
    }, env);
  }

  // F27615
  function make27615(env) {
    return H.capture(function fn27615(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r5 = r2[10];
      r4 = r5.findIndex;
      r3 = make34371(r3);
      r5 = Reflect.apply(r4, r5, [r3]);
      r0 = 0;
      if (!(!(r5 >= r0))) {
        r4 = r2[19];
        r3 = r4.positionAtRow;
        r2 = r2[11];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r5]);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27616
  function make27616(env) {
    return H.capture(function fn27616() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r0 = r2[5];
      r3 = r2[19];
      if (!(r0)) {
        return r3;
      }
      r1 = {};
      r6 = r1;
      r5 = r3;
      r4 = H.spread(r6, r5);
      r3 = r3.showBackToBottom;
      if (!(r3)) {
        r4 = r2[21];
        r3 = r4.showJump;
      }
      H.own(r1, "showBackToBottom", r3);
      r3 = r2[21];
      r3 = r3.scrollToBottom;
      H.own(r1, "scrollToBottom", r3);
      r3 = make34372(r2);
      H.own(r1, "handleListScrollWithHistory", r3);
      r3 = make34373(r2);
      H.own(r1, "handleListContentSizeChange", r3);
      r3 = make34374(r2);
      H.own(r1, "handleListLayoutWithHistory", r3);
      r3 = make34375(r2);
      H.own(r1, "handleListScrollBeginDrag", r3);
      r2 = make34376(r2);
      H.own(r1, "handleListEndReached", r2);
      return r1;
    }, env);
  }

  // F27617
  function make27617(env) {
    return H.capture(function fn27617(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r6 = env;
      r7 = arg1;
      r12 = r6[23];
      r3 = r12.isLive;
      r2 = r7.index;
      r8 = Reflect.apply(r3, r12, [r2]);
      r2 = env.p;
      r3 = r2[4];
      r4 = r3.jsx;
      r2 = r2[3];
      r3 = r2.View;
      r2 = {collapsable: false, testID: null, style: null, pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, onLayout: null, children: null};
      r5 = r7.item;
      r10 = r5.id;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r5 = "dsh-reading:";
      r5 = Reflect.apply(r9, r5, [r10]);
      r2.testID = r5;
      r0 = void 0;
      r5 = void 0;
      if (!(r8)) {
        r9 = {height: null};
        r11 = r12.heightOf;
        r10 = r7.index;
        r10 = Reflect.apply(r11, r12, [r10]);
        r9.height = r10;
        r5 = r9;
      }
      r2.style = r5;
      r5 = "none";
      if (r8) {
        r5 = "auto";
      }
      r2.pointerEvents = r5;
      r1 = !r8;
      r2.accessibilityElementsHidden = r1;
      r5 = "no-hide-descendants";
      if (r8) {
        r5 = "auto";
      }
      r2.importantForAccessibility = r5;
      r5 = void 0;
      if (r8) {
        r13 = r6[24];
        r17 = r7.item;
        r16 = r6[20];
        r15 = r6[15];
        r14 = r6[16];
        r18 = void 0;
        r5 = Reflect.apply(r13, r18, [r17, r16, r15, r14]);
      }
      r2.onLayout = r5;
      r5 = null;
      if (r8) {
        r6 = r6[18];
        r5 = Reflect.apply(r6, r0, [r7]);
      }
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F27618
  function make27618(env) {
    return H.capture(function fn27618() {
      const value = env[3];
      const value2 = {showBackToBottom: null, scrollToBottom: null};
      const value3 = env[22];
      const get_showBackToBottom = value3.showBackToBottom;
      value2.showBackToBottom = get_showBackToBottom;
      const get_scrollToBottom = value3.scrollToBottom;
      value2.scrollToBottom = get_scrollToBottom;
      value(value2);
      return void 0;
    }, env);
  }

  // F27619
  function make27619(env) {
    return H.capture(function fn27619(arg1) {
      const get_pending = arg1.pending;
      return !get_pending;
    }, env);
  }

  // F34369
  function make34369(env) {
    return H.capture(function fn34369(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r2 = r6.attachmentId;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[18];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.attachmentResource;
      r4 = r5.peek;
      r3 = {session: null, sessionId: null};
      r7 = r2[0];
      r7 = r7.session;
      r3.session = r7;
      r2 = r2[1];
      r3.sessionId = r2;
      r2 = {};
      r9 = r2;
      r8 = r6;
      r7 = H.spread(r9, r8);
      r6 = r6.attachmentId;
      H.own(r2, "attachmentId", r6);
      r3 = Reflect.apply(r4, r5, [r3, r2]);
      r1 = null;
      r1 = r3 == r1;
      r5 = void 0;
      if (!(r1)) {
        r5 = r3.phase;
      }
      r4 = "ready";
      r2 = void 0;
      if (!(!(r5 === r4))) {
        r2 = r3.uri;
      }
      return r2;
    }, env);
  }

  // F34370
  function make34370(env) {
    return H.capture(function fn34370() {
      const value = env[0];
      return value.session;
    }, env);
  }

  // F34371
  function make34371(env) {
    return H.capture(function fn34371(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.kind;
      r2 = "message";
      r0 = r4 === r2;
      if (r0) {
        r2 = r3.item;
        r2 = r2.pending;
        r0 = !r2;
      }
      if (r0) {
        r2 = env;
        r3 = r3.item;
        r3 = r3.turn;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F34372 · handleListScrollWithHistory
  function make34372(env) {
    return H.capture(function handleListScrollWithHistory(arg1) {
      const value = env[19];
      const get_handleListScrollWithHistory = value.handleListScrollWithHistory;
      Reflect.apply(get_handleListScrollWithHistory, value, [arg1]);
      const value2 = env[21];
      const get_handleScroll = value2.handleScroll;
      Reflect.apply(get_handleScroll, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F34373 · handleListContentSizeChange
  function make34373(env) {
    return H.capture(function handleListContentSizeChange(arg1, arg2) {
      const value = env[19];
      const get_handleListContentSizeChange = value.handleListContentSizeChange;
      Reflect.apply(get_handleListContentSizeChange, value, [arg1, arg2]);
      const value2 = env[21];
      const get_handleContentSizeChange = value2.handleContentSizeChange;
      Reflect.apply(get_handleContentSizeChange, value2, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F34374 · handleListLayoutWithHistory
  function make34374(env) {
    return H.capture(function handleListLayoutWithHistory(arg1) {
      const value = env[19];
      const get_handleListLayoutWithHistory = value.handleListLayoutWithHistory;
      Reflect.apply(get_handleListLayoutWithHistory, value, [arg1]);
      const value2 = env[21];
      const get_handleLayout = value2.handleLayout;
      Reflect.apply(get_handleLayout, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F34375 · handleListScrollBeginDrag
  function make34375(env) {
    return H.capture(function handleListScrollBeginDrag() {
      const value = env[19];
      const get_handleListScrollBeginDrag = value.handleListScrollBeginDrag;
      Reflect.apply(get_handleListScrollBeginDrag, value, []);
      const value2 = env[21];
      const get_handleScrollBeginDrag = value2.handleScrollBeginDrag;
      Reflect.apply(get_handleScrollBeginDrag, value2, []);
      return void 0;
    }, env);
  }

  // F34376 · handleListEndReached
  function make34376(env) {
    return H.capture(function handleListEndReached() {
      const value = env[19];
      const get_handleListEndReached = value.handleListEndReached;
      Reflect.apply(get_handleListEndReached, value, []);
      const value2 = env[21];
      const get_handleEndReached = value2.handleEndReached;
      Reflect.apply(get_handleEndReached, value2, []);
      return void 0;
    }, env);
  }

  return make2511(void 0);
};
