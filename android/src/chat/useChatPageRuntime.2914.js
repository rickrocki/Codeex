// Metro 2914 · useChatPageRuntime
module.exports = function(H) {
  // F2915
  function make2915(env) {
    return H.capture(function module2914(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatPageRuntime = make18764(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 350;
      return void 0;
    }, env);
  }

  // F18764 · useChatPageRuntime
  function make18764(env) {
    return H.capture(function useChatPageRuntime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89;
      r9 = env;
      r6 = H.scope(env);
      r7 = arg1;
      r73 = r7.api;
      r6[0] = r73;
      r20 = r7.sessionId;
      r18 = r7.forwardedKey;
      r30 = r7.initialTitle;
      r46 = r7.subagentAddress;
      r10 = r7.subagentParentId;
      r31 = r7.summaryCwd;
      r6[1] = r31;
      r37 = r7.deviceName;
      r6[2] = r37;
      r25 = r7.newSession;
      r17 = r7.readonlyNotice;
      r19 = r7.title;
      r6[3] = r19;
      r38 = r7.forwardedFiles;
      r45 = r7.autoSend;
      r43 = r7.onAutoSendDone;
      r42 = r7.onCollectForwardedMentions;
      r35 = r7.onOpenSubagent;
      r29 = r7.onForkedSession;
      r21 = r7.onReady;
      r26 = r7.draftKey;
      r12 = r7.writeDraft;
      r15 = r7.messages;
      r13 = r7.recordFork;
      r75 = r7.permissionOpen;
      r28 = r7.notice;
      r27 = r7.confirm;
      r74 = r7.t;
      r34 = r7.running;
      r36 = r7.loading;
      r22 = r7.hasMessages;
      r24 = r7.historySettled;
      r23 = r7.contentSettled;
      r33 = r7.pendingApproval;
      r32 = r7.pendingQuestion;
      r48 = r7.answerApproval;
      r47 = r7.answerQuestion;
      r44 = r7.send;
      r40 = r7.setInput;
      r11 = r7.setAttachments;
      r16 = r7.getAttachments;
      r41 = r7.dropPendingRow;
      r3 = void 0;
      r6[4] = r3;
      r6[5] = r3;
      r6[6] = r3;
      r6[7] = r3;
      r6[8] = r3;
      r6[9] = r3;
      r6[10] = r3;
      r6[11] = r3;
      r6[12] = r3;
      r72 = r9[0];
      r14 = r9[1];
      r7 = r14[2];
      r7 = Reflect.apply(r72, r3, [r7]);
      r8 = r7.useChatModelChrome;
      r7 = {api: null, sessionId: null, readonlyNotice: null, subagentParentId: null, pageKey: null};
      r7.api = r73;
      r7.sessionId = r20;
      r7.readonlyNotice = r17;
      r7.subagentParentId = r10;
      r7.pageKey = r18;
      r71 = Reflect.apply(r8, r3, [r7]);
      r6[4] = r71;
      r7 = r9[2];
      r39 = r7.useMemo;
      r8 = r71.currentProviderId;
      r10 = [];
      r10[0] = r8;
      r8 = r71.currentModelId;
      r10[1] = r8;
      r8 = make29617(r6);
      r70 = Reflect.apply(r39, r3, [r8, r10]);
      r69 = r71.modelLabel;
      r6[5] = r69;
      r68 = r71.effortLabel;
      r67 = r71.modelRoutable;
      r66 = r71.setModelError;
      r65 = r71.modelOpen;
      r64 = r71.setModelOpen;
      r6[6] = r64;
      r63 = r71.setModelPane;
      r6[7] = r63;
      r62 = r71.openModelPicker;
      r39 = r71.applyHostedSelection;
      r6[8] = r39;
      r61 = r71.liveModelBadge;
      r60 = r71.liveModelBadgeTone;
      r59 = r71.chipEffortColor;
      r8 = r14[3];
      r8 = Reflect.apply(r72, r3, [r8]);
      r10 = r8.useChatTakeover;
      r8 = {pendingApproval: null, pendingQuestion: null, answerApproval: null, answerQuestion: null, readonlyNotice: null};
      r8.pendingApproval = r33;
      r8.pendingQuestion = r32;
      r8.answerApproval = r48;
      r8.answerQuestion = r47;
      r8.readonlyNotice = r17;
      r8 = Reflect.apply(r10, r3, [r8]);
      r57 = r8.submitQuestion;
      r56 = r8.submitApproval;
      r55 = r8.pendingPlanReview;
      r54 = r8.planReviewBusy;
      r53 = r8.answerPlanReview;
      r58 = r8.takeoverKind;
      r6[9] = r58;
      r17 = r7.useEffect;
      r10 = [];
      r10[0] = r58;
      r10[1] = r64;
      r10[2] = r63;
      r8 = make29618(r6);
      r8 = Reflect.apply(r17, r3, [r8, r10]);
      r8 = r14[4];
      r8 = Reflect.apply(r72, r3, [r8]);
      r10 = r8.useChatProvenance;
      r8 = make29619(r6);
      r10 = Reflect.apply(r10, r3, [r8]);
      r8 = r14[5];
      r8 = Reflect.apply(r72, r3, [r8]);
      r17 = r8.useChatShareExport;
      r8 = {api: null, sessionId: null, subagentAddress: null, notice: null, t: null, send: null, provenance: null};
      r8.api = r73;
      r8.sessionId = r20;
      r8.subagentAddress = r46;
      r8.notice = r28;
      r8.t = r74;
      r8.send = r44;
      r8.provenance = r10;
      r52 = Reflect.apply(r17, r3, [r8]);
      r8 = r14[6];
      r8 = Reflect.apply(r72, r3, [r8]);
      r17 = r8.useChatAutoSend;
      r8 = {autoSend: null, sessionId: null, send: null, onAutoSendDone: null, onCollectForwardedMentions: null, dropPendingRow: null, setInput: null, setAttachments: null, forwardedFiles: null};
      r8.autoSend = r45;
      r8.sessionId = r20;
      r8.send = r44;
      r8.onAutoSendDone = r43;
      r8.onCollectForwardedMentions = r42;
      r8.dropPendingRow = r41;
      r8.setInput = r40;
      r8.setAttachments = r11;
      r8.forwardedFiles = r38;
      r8 = Reflect.apply(r17, r3, [r8]);
      r51 = r8.pendingAutoSendRef;
      r8 = r14[7];
      r8 = Reflect.apply(r72, r3, [r8]);
      r8 = r8.useSettled;
      r5 = !r36;
      r4 = r9[3];
      r17 = Reflect.apply(r8, r3, [r5, r4]);
      r8 = r14[8];
      r8 = Reflect.apply(r72, r3, [r8]);
      r9 = r8.useSessionStats;
      r38 = !r25;
      if (r25) {
        r38 = r22;
      }
      r8 = {enabled: null, seedPermission: null};
      r8.enabled = r38;
      r38 = r25;
      if (!(r38)) {
        r38 = !r20;
      }
      r8.seedPermission = r38;
      r82 = void 0;
      r81 = r73;
      r80 = r20;
      r79 = r34;
      r78 = r8;
      r8 = Reflect.apply(r9, r82, [r81, r80, r79, r78]);
      r50 = r8.sessionStats;
      r6[10] = r50;
      r49 = r8.goal;
      r48 = r8.refreshStats;
      r8 = r14[9];
      r8 = Reflect.apply(r72, r3, [r8]);
      r9 = r8.useChatGoalActions;
      r8 = {api: null, sessionId: null, goal: null, refreshStats: null, t: null};
      r8.api = r73;
      r8.sessionId = r20;
      r8.goal = r49;
      r8.refreshStats = r48;
      r8.t = r74;
      r8 = Reflect.apply(r9, r3, [r8]);
      r47 = r8.shownGoal;
      r46 = r8.goalActionError;
      r45 = r8.handleGoalAction;
      r38 = r7.useMemo;
      r8 = r50.modelSelection;
      r9 = [];
      r9[0] = r8;
      r8 = make29620(r6);
      r8 = Reflect.apply(r38, r3, [r8, r9]);
      r6[11] = r8;
      r38 = r7.useEffect;
      r9 = [];
      r9[0] = r39;
      r9[1] = r8;
      r8 = make29621(r6);
      r8 = Reflect.apply(r38, r3, [r8, r9]);
      r8 = r14[11];
      r8 = Reflect.apply(r72, r3, [r8]);
      r9 = r8.useAgentTeam;
      r79 = r50.agentTeam;
      r77 = !r36;
      r82 = void 0;
      r81 = r73;
      r80 = r20;
      r78 = r34;
      r76 = r48;
      r44 = Reflect.apply(r9, r82, [r81, r80, r79, r78, r77, r76]);
      r8 = r14[12];
      r8 = Reflect.apply(r72, r3, [r8]);
      r9 = r8.useChatOpeners;
      r36 = {sourceKind: "remote", deviceId: null, sessionId: null, sessionTitle: null, messageId: "", role: "assistant", deviceName: null};
      r8 = r14[13];
      r8 = Reflect.apply(r72, r3, [r8]);
      r38 = r8.sessionDeviceId;
      r8 = r73.session;
      r8 = Reflect.apply(r38, r3, [r8]);
      r36.deviceId = r8;
      r36.sessionId = r20;
      r38 = r19;
      if (!(r38)) {
        r38 = r30;
      }
      r8 = {bookmarkSource: null, api: null, sessionId: null, title: null, t: null, notice: null, onOpenSubagent: null, teamParentAvailable: null};
      r36.sessionTitle = r38;
      r36.deviceName = r37;
      r8.bookmarkSource = r36;
      r8.api = r73;
      r8.sessionId = r20;
      r8.title = r19;
      r8.t = r74;
      r8.notice = r28;
      r8.onOpenSubagent = r35;
      r35 = r44.parentAvailable;
      r8.teamParentAvailable = r35;
      r8 = Reflect.apply(r9, r3, [r8]);
      r43 = r8.openTeamMember;
      r42 = r8.openWorkflowMember;
      r41 = r8.openTask;
      r40 = r8.fetchDeliverableForCard;
      r39 = r8.fetchDocAssetForCard;
      r38 = r8.openChatFileLink;
      r37 = r8.openExtension;
      r8 = r14[14];
      r8 = Reflect.apply(r72, r3, [r8]);
      r9 = r8.useChatTurnStatsRefresh;
      r8 = {sessionId: null, running: null, pendingApproval: null, pendingQuestion: null, refreshStats: null, visible: true};
      r8.sessionId = r20;
      r8.running = r34;
      r8.pendingApproval = r33;
      r8.pendingQuestion = r32;
      r8.refreshStats = r48;
      r8 = Reflect.apply(r9, r3, [r8]);
      r8 = r14[15];
      r8 = Reflect.apply(r72, r3, [r8]);
      r9 = r8.useChatCwdAndPresets;
      r8 = {api: null, sessionId: null, summaryCwd: null, forwardedKey: null, chatReady: null, messagesLength: null, newSession: null, t: null};
      r8.api = r73;
      r8.sessionId = r20;
      r8.summaryCwd = r31;
      r8.forwardedKey = r18;
      r8.chatReady = r17;
      r1 = 0;
      if (r22) {
        r1 = 1;
      }
      r8.messagesLength = r1;
      r8.newSession = r25;
      r8.t = r74;
      r36 = Reflect.apply(r9, r3, [r8]);
      r35 = r36.cwd;
      r6[12] = r35;
      r34 = r36.presetSelected;
      r33 = r36.presetMenuAnchor;
      r32 = r36.setPresetMenuAnchor;
      r8 = r14[16];
      r8 = Reflect.apply(r72, r3, [r8]);
      r9 = r8.useChatMessageActions;
      r8 = {api: null, sessionId: null, initialTitle: null, onForkedSession: null, notice: null, confirm: null, t: null, draftKey: null, getAttachments: null, messages: null, recordFork: null, writeDraft: null, setAttachments: null, provenance: null};
      r8.api = r73;
      r8.sessionId = r20;
      r8.initialTitle = r30;
      r8.onForkedSession = r29;
      r8.notice = r28;
      r8.confirm = r27;
      r8.t = r74;
      r8.draftKey = r26;
      r8.getAttachments = r16;
      r8.messages = r15;
      r8.recordFork = r13;
      r8.writeDraft = r12;
      r8.setAttachments = r11;
      r8.provenance = r10;
      r8 = Reflect.apply(r9, r3, [r8]);
      r13 = r8.handleForkFromMessage;
      r12 = r8.handleAskSelection;
      r11 = r8.handleRewriteSelection;
      r10 = r8.handlePinSelection;
      r9 = r8.handleRetryImage;
      r8 = r8.handleResendFailed;
      r15 = r14[17];
      r15 = Reflect.apply(r72, r3, [r15]);
      r16 = r15.useChatPageWarmup;
      r15 = {api: null, sessionId: null, chatReady: null, newSession: null, historySettled: null, contentSettled: null, messagesLength: null, onReady: null};
      r15.api = r73;
      r15.sessionId = r20;
      r15.chatReady = r17;
      r15.newSession = r25;
      r15.historySettled = r24;
      r15.contentSettled = r23;
      r0 = 0;
      if (r22) {
        r0 = 1;
      }
      r15.messagesLength = r0;
      r15.onReady = r21;
      r15 = Reflect.apply(r16, r3, [r15]);
      r15 = r14[18];
      r15 = Reflect.apply(r72, r3, [r15]);
      r16 = r15.useChatComposerMenus;
      r15 = {api: null, sessionId: null, fallbackCwd: null, t: null};
      r15.api = r73;
      r15.sessionId = r20;
      r21 = void 0;
      if (!(r20)) {
        r21 = r35;
      }
      r15.fallbackCwd = r21;
      r15.t = r74;
      r15 = Reflect.apply(r16, r3, [r15]);
      r31 = r15.commandCatalog;
      r30 = r15.skillCatalog;
      r29 = r15.mentionResult;
      r28 = r15.mentionLoading;
      r27 = r15.handleMentionQuery;
      r26 = r15.launcherOpen;
      r25 = r15.setLauncherOpen;
      r24 = r15.commandsOpen;
      r23 = r15.setCommandsOpen;
      r22 = r15.busySendOpen;
      r21 = r15.setBusySendOpen;
      r15 = r14[19];
      r15 = Reflect.apply(r72, r3, [r15]);
      r16 = r15.useChatPermission;
      r15 = {api: null, sessionId: null, title: null, forwardedKey: null, hostedPermission: null, hostedPlanMode: null, refreshStats: null, chatReady: null, t: null};
      r15.api = r73;
      r15.sessionId = r20;
      r15.title = r19;
      r15.forwardedKey = r18;
      r18 = r50.permissions;
      r15.hostedPermission = r18;
      r18 = r50.planMode;
      r15.hostedPlanMode = r18;
      r15.refreshStats = r48;
      r15.chatReady = r17;
      r15.t = r74;
      r15 = Reflect.apply(r16, r3, [r15]);
      r20 = r15.permissionPending;
      r19 = r15.permission;
      r18 = r15.permissionError;
      r17 = r15.changePermission;
      r16 = r15.planMode;
      r15 = r15.exitPlanMode;
      r14 = r14[20];
      r14 = Reflect.apply(r72, r3, [r14]);
      r72 = r14.useGlobalPermissionDefault;
      r14 = {api: null, enabled: null, t: null};
      r14.api = r73;
      r14.enabled = r75;
      r14.t = r74;
      r14 = Reflect.apply(r72, r3, [r14]);
      r72 = r7.useCallback;
      r7 = [];
      r7[0] = r73;
      r6 = make29622(r6);
      r7 = Reflect.apply(r72, r3, [r6, r7]);
      r6 = {modelChrome: null, currentModelIdentity: null, liveModelLabel: null, effortLabel: null, modelRoutable: null, setModelError: null, modelOpen: null, setModelOpen: null, setModelPane: null, openModelPicker: null, liveModelBadge: null, liveModelBadgeTone: null, chipEffortColor: null, takeoverKind: null, submitQuestion: null, submitApproval: null, pendingPlanReview: null, planReviewBusy: null, answerPlanReview: null, shareExport: null, pendingAutoSendRef: null, sessionStats: null, goal: null, refreshStats: null, shownGoal: null, goalActionError: null, handleGoalAction: null, agentTeam: null, openTeamMember: null, openWorkflowMember: null, openTask: null, fetchDeliverableForCard: null, fetchDocAssetForCard: null, openChatFileLink: null, openExtension: null, presets: null, cwd: null, presetSelected: null, presetMenuAnchor: null, setPresetMenuAnchor: null, commandCatalog: null, skillCatalog: null, mentionResult: null, mentionLoading: null, handleMentionQuery: null, launcherOpen: null, setLauncherOpen: null, commandsOpen: null, setCommandsOpen: null, busySendOpen: null, setBusySendOpen: null, permissionPending: null, permission: null, permissionError: null, changePermission: null, planMode: null, exitPlanMode: null, globalPermission: null, handleForkFromMessage: null, handleAskSelection: null, handleRewriteSelection: null, handlePinSelection: null, handleRetryImage: null, handleResendFailed: null, messageExtras: null};
      r6.modelChrome = r71;
      r6.currentModelIdentity = r70;
      r6.liveModelLabel = r69;
      r6.effortLabel = r68;
      r6.modelRoutable = r67;
      r6.setModelError = r66;
      r6.modelOpen = r65;
      r6.setModelOpen = r64;
      r6.setModelPane = r63;
      r6.openModelPicker = r62;
      r6.liveModelBadge = r61;
      r6.liveModelBadgeTone = r60;
      r6.chipEffortColor = r59;
      r6.takeoverKind = r58;
      r6.submitQuestion = r57;
      r6.submitApproval = r56;
      r6.pendingPlanReview = r55;
      r6.planReviewBusy = r54;
      r6.answerPlanReview = r53;
      r6.shareExport = r52;
      r6.pendingAutoSendRef = r51;
      r6.sessionStats = r50;
      r6.goal = r49;
      r6.refreshStats = r48;
      r6.shownGoal = r47;
      r6.goalActionError = r46;
      r6.handleGoalAction = r45;
      r6.agentTeam = r44;
      r6.openTeamMember = r43;
      r6.openWorkflowMember = r42;
      r6.openTask = r41;
      r6.fetchDeliverableForCard = r40;
      r6.fetchDocAssetForCard = r39;
      r6.openChatFileLink = r38;
      r6.openExtension = r37;
      r6.presets = r36;
      r6.cwd = r35;
      r6.presetSelected = r34;
      r6.presetMenuAnchor = r33;
      r6.setPresetMenuAnchor = r32;
      r6.commandCatalog = r31;
      r6.skillCatalog = r30;
      r6.mentionResult = r29;
      r6.mentionLoading = r28;
      r6.handleMentionQuery = r27;
      r6.launcherOpen = r26;
      r6.setLauncherOpen = r25;
      r6.commandsOpen = r24;
      r6.setCommandsOpen = r23;
      r6.busySendOpen = r22;
      r6.setBusySendOpen = r21;
      r6.permissionPending = r20;
      r6.permission = r19;
      r6.permissionError = r18;
      r6.changePermission = r17;
      r6.planMode = r16;
      r6.exitPlanMode = r15;
      r6.globalPermission = r14;
      r6.handleForkFromMessage = r13;
      r6.handleAskSelection = r12;
      r6.handleRewriteSelection = r11;
      r6.handlePinSelection = r10;
      r6.handleRetryImage = r9;
      r6.handleResendFailed = r8;
      r6.messageExtras = r7;
      return r6;
    }, env);
  }

  // F29617
  function make29617(env) {
    return H.capture(function fn29617() {
      var r0, r1, r2, r3, r4;
      r1 = env;
      r3 = r1[4];
      r2 = r3.currentProviderId;
      r1 = void 0;
      if (r2) {
        r2 = r3.currentModelId;
        r1 = void 0;
        if (r2) {
          r2 = {provider: null, model: null};
          r4 = r3.currentProviderId;
          r2.provider = r4;
          r3 = r3.currentModelId;
          r2.model = r3;
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F29618
  function make29618(env) {
    return H.capture(function fn29618() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[9];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = r2[6];
      r1 = false;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[7];
      r2 = "root";
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F29619
  function make29619(env) {
    return H.capture(function fn29619() {
      var r0, r1, r2, r3;
      r1 = env;
      r0 = {sessionTitle: null, projectPath: null, device: null, model: null};
      r2 = r1[3];
      r0.sessionTitle = r2;
      r2 = r1[12];
      if (!(r2)) {
        r2 = r1[1];
      }
      r0.projectPath = r2;
      r2 = r1[2];
      r0.device = r2;
      r1 = r1[5];
      r0.model = r1;
      return r0;
    }, env);
  }

  // F29620
  function make29620(env) {
    return H.capture(function fn29620() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_sessionModelSelection = value4.sessionModelSelection;
      const value5 = env[10];
      const get_modelSelection = value5.modelSelection;
      return get_sessionModelSelection(get_modelSelection);
    }, env);
  }

  // F29621
  function make29621(env) {
    return H.capture(function fn29621() {
      const value = env[8];
      const value2 = env[11];
      value(value2);
      return void 0;
    }, env);
  }

  // F29622
  function make29622(env) {
    return H.capture(function fn29622(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r2 = r6.role;
      r1 = "assistant";
      if (!(!(r2 === r1))) {
        r1 = r6.text;
        if (r1) {
          r2 = r6.text;
          r1 = r2.trim;
          r1 = Reflect.apply(r1, r2, []);
          if (r1) {
            r7 = env;
            r1 = {actions: null};
            r2 = env.p;
            r3 = r2[2];
            r5 = r3.default;
            r4 = r5.createElement;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[21];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.ReadAloudButton;
            r2 = {api: null, text: null};
            r7 = r7[0];
            r2.api = r7;
            r6 = r6.text;
            r2.text = r6;
            r2 = Reflect.apply(r4, r5, [r3, r2]);
            r1.actions = r2;
            return r1;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2915(void 0);
};
