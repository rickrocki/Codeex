// Metro 1123 · isBinaryResponsePath
module.exports = function(H) {
  // F1124
  function make1124(env) {
    return H.capture(function module1123(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SECONDARY_READ_COOLDOWN_MS = void 0;
      exports.isBinaryResponsePath = make8323(scope);
      exports.isProbePath = make8324(scope);
      exports.isSecondaryReadPath = make8325(scope);
      exports.noteSecondaryReadFailure = make8327(scope);
      exports.requestPriorityOf = make8328(scope);
      exports.secondaryReadGate = make8326(scope);
      const global_Set = H.globalValue("Set");
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_PATH = imported.PATH;
      const get_sessionFile = get_PATH.sessionFile;
      const value3 = [];
      value3[0] = get_sessionFile;
      const value4 = dependencies[0];
      const imported2 = metroRequire(value4);
      const get_PATH2 = imported2.PATH;
      const get_fileRead = get_PATH2.fileRead;
      value3[1] = get_fileRead;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_PATH3 = imported3.PATH;
      const get_sessionLog = get_PATH3.sessionLog;
      value3[2] = get_sessionLog;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_PATH4 = imported4.PATH;
      const get_sessionArchive = get_PATH4.sessionArchive;
      value3[3] = get_sessionArchive;
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_PATH5 = imported5.PATH;
      const get_artifacts = get_PATH5.artifacts;
      value3[4] = get_artifacts;
      const value8 = Reflect.construct(global_Set, [value3]);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[2] = value9;
      const global_Set2 = H.globalValue("Set");
      const value10 = dependencies[0];
      const imported6 = metroRequire(value10);
      const get_PATH6 = imported6.PATH;
      const get_health = get_PATH6.health;
      const value11 = [];
      value11[0] = get_health;
      const value12 = dependencies[0];
      const imported7 = metroRequire(value12);
      const get_PATH7 = imported7.PATH;
      const get_status = get_PATH7.status;
      value11[1] = get_status;
      const value13 = Reflect.construct(global_Set2, [value11]);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[3] = value14;
      const global_Set3 = H.globalValue("Set");
      const value15 = dependencies[0];
      const imported8 = metroRequire(value15);
      const get_PATH8 = imported8.PATH;
      const get_send = get_PATH8.send;
      const value16 = [];
      value16[0] = get_send;
      const value17 = dependencies[0];
      const imported9 = metroRequire(value17);
      const get_PATH9 = imported9.PATH;
      const get_session = get_PATH9.session;
      value16[1] = get_session;
      const value18 = dependencies[0];
      const imported10 = metroRequire(value18);
      const get_PATH10 = imported10.PATH;
      const get_new = get_PATH10.new;
      value16[2] = get_new;
      const value19 = dependencies[0];
      const imported11 = metroRequire(value19);
      const get_PATH11 = imported11.PATH;
      const get_stop = get_PATH11.stop;
      value16[3] = get_stop;
      const value20 = dependencies[0];
      const imported12 = metroRequire(value20);
      const get_PATH12 = imported12.PATH;
      const get_messages = get_PATH12.messages;
      value16[4] = get_messages;
      const value21 = dependencies[0];
      const imported13 = metroRequire(value21);
      const get_PATH13 = imported13.PATH;
      const get_sessionHead = get_PATH13.sessionHead;
      value16[5] = get_sessionHead;
      const value22 = dependencies[0];
      const imported14 = metroRequire(value22);
      const get_PATH14 = imported14.PATH;
      const get_sessionAttachment = get_PATH14.sessionAttachment;
      value16[6] = get_sessionAttachment;
      const value23 = dependencies[0];
      const imported15 = metroRequire(value23);
      const get_PATH15 = imported15.PATH;
      const get_sessionFile2 = get_PATH15.sessionFile;
      value16[7] = get_sessionFile2;
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_PATH16 = imported16.PATH;
      const get_fileRead2 = get_PATH16.fileRead;
      value16[8] = get_fileRead2;
      const value25 = dependencies[0];
      const imported17 = metroRequire(value25);
      const get_PATH17 = imported17.PATH;
      const get_sessionStep = get_PATH17.sessionStep;
      value16[9] = get_sessionStep;
      const value26 = dependencies[0];
      const imported18 = metroRequire(value26);
      const get_PATH18 = imported18.PATH;
      const get_sessionRunTimeline = get_PATH18.sessionRunTimeline;
      value16[10] = get_sessionRunTimeline;
      const value27 = dependencies[0];
      const imported19 = metroRequire(value27);
      const get_PATH19 = imported19.PATH;
      const get_sessionStopSummary = get_PATH19.sessionStopSummary;
      value16[11] = get_sessionStopSummary;
      const value28 = dependencies[0];
      const imported20 = metroRequire(value28);
      const get_PATH20 = imported20.PATH;
      const get_sessionAnswerSources = get_PATH20.sessionAnswerSources;
      value16[12] = get_sessionAnswerSources;
      const value29 = dependencies[0];
      const imported21 = metroRequire(value29);
      const get_PATH21 = imported21.PATH;
      const get_sessionDelivery = get_PATH21.sessionDelivery;
      value16[13] = get_sessionDelivery;
      const value30 = dependencies[0];
      const imported22 = metroRequire(value30);
      const get_PATH22 = imported22.PATH;
      const get_fork = get_PATH22.fork;
      value16[14] = get_fork;
      const value31 = dependencies[0];
      const imported23 = metroRequire(value31);
      const get_PATH23 = imported23.PATH;
      const get_rename = get_PATH23.rename;
      value16[15] = get_rename;
      const value32 = dependencies[0];
      const imported24 = metroRequire(value32);
      const get_PATH24 = imported24.PATH;
      const get_sessionRead = get_PATH24.sessionRead;
      value16[16] = get_sessionRead;
      const value33 = dependencies[0];
      const imported25 = metroRequire(value33);
      const get_PATH25 = imported25.PATH;
      const get_goal = get_PATH25.goal;
      value16[17] = get_goal;
      const value34 = dependencies[0];
      const imported26 = metroRequire(value34);
      const get_PATH26 = imported26.PATH;
      const get_queueUpdate = get_PATH26.queueUpdate;
      value16[18] = get_queueUpdate;
      const value35 = dependencies[0];
      const imported27 = metroRequire(value35);
      const get_PATH27 = imported27.PATH;
      const get_jobsCancel = get_PATH27.jobsCancel;
      value16[19] = get_jobsCancel;
      const value36 = dependencies[0];
      const imported28 = metroRequire(value36);
      const get_PATH28 = imported28.PATH;
      const get_questionRespond = get_PATH28.questionRespond;
      value16[20] = get_questionRespond;
      const value37 = dependencies[0];
      const imported29 = metroRequire(value37);
      const get_PATH29 = imported29.PATH;
      const get_approvalRespond = get_PATH29.approvalRespond;
      value16[21] = get_approvalRespond;
      const value38 = dependencies[0];
      const imported30 = metroRequire(value38);
      const get_PATH30 = imported30.PATH;
      const get_actionCardAct = get_PATH30.actionCardAct;
      value16[22] = get_actionCardAct;
      const value39 = dependencies[0];
      const imported31 = metroRequire(value39);
      const get_PATH31 = imported31.PATH;
      const get_subagentsPrompt = get_PATH31.subagentsPrompt;
      value16[23] = get_subagentsPrompt;
      const value40 = dependencies[0];
      const imported32 = metroRequire(value40);
      const get_PATH32 = imported32.PATH;
      const get_subagentsInterrupt = get_PATH32.subagentsInterrupt;
      value16[24] = get_subagentsInterrupt;
      const value41 = dependencies[0];
      const imported33 = metroRequire(value41);
      const get_PATH33 = imported33.PATH;
      const get_pair = get_PATH33.pair;
      value16[25] = get_pair;
      const value42 = dependencies[0];
      const imported34 = metroRequire(value42);
      const get_PATH34 = imported34.PATH;
      const get_hostWeb = get_PATH34.hostWeb;
      value16[26] = get_hostWeb;
      const value43 = dependencies[0];
      const imported35 = metroRequire(value43);
      const get_PATH35 = imported35.PATH;
      const get_uploadBegin = get_PATH35.uploadBegin;
      value16[27] = get_uploadBegin;
      const value44 = dependencies[0];
      const imported36 = metroRequire(value44);
      const get_PATH36 = imported36.PATH;
      const get_uploadChunk = get_PATH36.uploadChunk;
      value16[28] = get_uploadChunk;
      const value45 = dependencies[0];
      const imported37 = metroRequire(value45);
      const get_PATH37 = imported37.PATH;
      const get_uploadFinish = get_PATH37.uploadFinish;
      value16[29] = get_uploadFinish;
      const value46 = dependencies[0];
      const imported38 = metroRequire(value46);
      const get_PATH38 = imported38.PATH;
      const get_uploadAbort = get_PATH38.uploadAbort;
      value16[30] = get_uploadAbort;
      const value47 = dependencies[0];
      const imported39 = metroRequire(value47);
      const get_PATH39 = imported39.PATH;
      const get_workspacePinSession = get_PATH39.workspacePinSession;
      value16[31] = get_workspacePinSession;
      const value48 = dependencies[0];
      const imported40 = metroRequire(value48);
      const get_PATH40 = imported40.PATH;
      const get_workspaceUnpinSession = get_PATH40.workspaceUnpinSession;
      value16[32] = get_workspaceUnpinSession;
      const value49 = dependencies[0];
      const imported41 = metroRequire(value49);
      const get_PATH41 = imported41.PATH;
      const get_workspaceMove = get_PATH41.workspaceMove;
      value16[33] = get_workspaceMove;
      const value50 = dependencies[0];
      const imported42 = metroRequire(value50);
      const get_PATH42 = imported42.PATH;
      const get_workspaceMoveSession = get_PATH42.workspaceMoveSession;
      value16[34] = get_workspaceMoveSession;
      const value51 = dependencies[0];
      const imported43 = metroRequire(value51);
      const get_PATH43 = imported43.PATH;
      const get_workspaceCreate = get_PATH43.workspaceCreate;
      value16[35] = get_workspaceCreate;
      const value52 = dependencies[0];
      const imported44 = metroRequire(value52);
      const get_PATH44 = imported44.PATH;
      const get_workspaceRename = get_PATH44.workspaceRename;
      value16[36] = get_workspaceRename;
      const value53 = dependencies[0];
      const imported45 = metroRequire(value53);
      const get_PATH45 = imported45.PATH;
      const get_workspaceDelete = get_PATH45.workspaceDelete;
      value16[37] = get_workspaceDelete;
      const value54 = dependencies[0];
      const imported46 = metroRequire(value54);
      const get_PATH46 = imported46.PATH;
      const get_workspaceArchiveSession = get_PATH46.workspaceArchiveSession;
      value16[38] = get_workspaceArchiveSession;
      const value55 = dependencies[0];
      const imported47 = metroRequire(value55);
      const get_PATH47 = imported47.PATH;
      const get_workspaceUnarchiveSession = get_PATH47.workspaceUnarchiveSession;
      value16[39] = get_workspaceUnarchiveSession;
      const value56 = dependencies[0];
      const imported48 = metroRequire(value56);
      const get_PATH48 = imported48.PATH;
      const get_workspaceClearArchived = get_PATH48.workspaceClearArchived;
      value16[40] = get_workspaceClearArchived;
      const value57 = dependencies[0];
      const imported49 = metroRequire(value57);
      const get_PATH49 = imported49.PATH;
      const get_fileCreate = get_PATH49.fileCreate;
      value16[41] = get_fileCreate;
      const value58 = dependencies[0];
      const imported50 = metroRequire(value58);
      const get_PATH50 = imported50.PATH;
      const get_fileDelete = get_PATH50.fileDelete;
      value16[42] = get_fileDelete;
      const value59 = dependencies[0];
      const imported51 = metroRequire(value59);
      const get_PATH51 = imported51.PATH;
      const get_fileRename = get_PATH51.fileRename;
      value16[43] = get_fileRename;
      const value60 = dependencies[0];
      const imported52 = metroRequire(value60);
      const get_PATH52 = imported52.PATH;
      const get_gitStage = get_PATH52.gitStage;
      value16[44] = get_gitStage;
      const value61 = dependencies[0];
      const imported53 = metroRequire(value61);
      const get_PATH53 = imported53.PATH;
      const get_gitUnstage = get_PATH53.gitUnstage;
      value16[45] = get_gitUnstage;
      const value62 = dependencies[0];
      const imported54 = metroRequire(value62);
      const get_PATH54 = imported54.PATH;
      const get_gitCommit = get_PATH54.gitCommit;
      value16[46] = get_gitCommit;
      const value63 = dependencies[0];
      const imported55 = metroRequire(value63);
      const get_PATH55 = imported55.PATH;
      const get_gitCheckout = get_PATH55.gitCheckout;
      value16[47] = get_gitCheckout;
      const value64 = dependencies[0];
      const imported56 = metroRequire(value64);
      const get_PATH56 = imported56.PATH;
      const get_gitPush = get_PATH56.gitPush;
      value16[48] = get_gitPush;
      const value65 = dependencies[0];
      const imported57 = metroRequire(value65);
      const get_PATH57 = imported57.PATH;
      const get_gitPrReady = get_PATH57.gitPrReady;
      value16[49] = get_gitPrReady;
      const value66 = dependencies[0];
      const imported58 = metroRequire(value66);
      const get_PATH58 = imported58.PATH;
      const get_gitPrMerge = get_PATH58.gitPrMerge;
      value16[50] = get_gitPrMerge;
      const value67 = dependencies[0];
      const imported59 = metroRequire(value67);
      const get_PATH59 = imported59.PATH;
      const get_gitCommitMessage = get_PATH59.gitCommitMessage;
      value16[51] = get_gitCommitMessage;
      const value68 = dependencies[0];
      const imported60 = metroRequire(value68);
      const get_PATH60 = imported60.PATH;
      const get_scheduleCreate = get_PATH60.scheduleCreate;
      value16[52] = get_scheduleCreate;
      const value69 = dependencies[0];
      const imported61 = metroRequire(value69);
      const get_PATH61 = imported61.PATH;
      const get_scheduleUpdate = get_PATH61.scheduleUpdate;
      value16[53] = get_scheduleUpdate;
      const value70 = dependencies[0];
      const imported62 = metroRequire(value70);
      const get_PATH62 = imported62.PATH;
      const get_schedulePause = get_PATH62.schedulePause;
      value16[54] = get_schedulePause;
      const value71 = dependencies[0];
      const imported63 = metroRequire(value71);
      const get_PATH63 = imported63.PATH;
      const get_scheduleResume = get_PATH63.scheduleResume;
      value16[55] = get_scheduleResume;
      const value72 = dependencies[0];
      const imported64 = metroRequire(value72);
      const get_PATH64 = imported64.PATH;
      const get_scheduleRun = get_PATH64.scheduleRun;
      value16[56] = get_scheduleRun;
      const value73 = dependencies[0];
      const imported65 = metroRequire(value73);
      const get_PATH65 = imported65.PATH;
      const get_scheduleDelete = get_PATH65.scheduleDelete;
      value16[57] = get_scheduleDelete;
      const value74 = dependencies[0];
      const imported66 = metroRequire(value74);
      const get_PATH66 = imported66.PATH;
      const get_deviceCredentialRevoke = get_PATH66.deviceCredentialRevoke;
      value16[58] = get_deviceCredentialRevoke;
      const value75 = dependencies[0];
      const imported67 = metroRequire(value75);
      const get_PATH67 = imported67.PATH;
      const get_health2 = get_PATH67.health;
      value16[59] = get_health2;
      const value76 = dependencies[0];
      const imported68 = metroRequire(value76);
      const get_PATH68 = imported68.PATH;
      const get_status2 = get_PATH68.status;
      value16[60] = get_status2;
      const value77 = Reflect.construct(global_Set3, [value16]);
      const value78 = H.isObject(value77) ? value77 : void 0;
      scope[4] = value78;
      const global_Set4 = H.globalValue("Set");
      const value79 = dependencies[0];
      const imported69 = metroRequire(value79);
      const get_PATH69 = imported69.PATH;
      const get_monitor = get_PATH69.monitor;
      const value80 = [];
      value80[0] = get_monitor;
      const value81 = dependencies[0];
      const imported70 = metroRequire(value81);
      const get_PATH70 = imported70.PATH;
      const get_subagents = get_PATH70.subagents;
      value80[1] = get_subagents;
      const value82 = dependencies[0];
      const imported71 = metroRequire(value82);
      const get_PATH71 = imported71.PATH;
      const get_extensionCards = get_PATH71.extensionCards;
      value80[2] = get_extensionCards;
      const value83 = dependencies[0];
      const imported72 = metroRequire(value83);
      const get_PATH72 = imported72.PATH;
      const get_scheduleList = get_PATH72.scheduleList;
      value80[3] = get_scheduleList;
      const value84 = dependencies[0];
      const imported73 = metroRequire(value84);
      const get_PATH73 = imported73.PATH;
      const get_gitWorktreeState = get_PATH73.gitWorktreeState;
      value80[4] = get_gitWorktreeState;
      const value85 = dependencies[0];
      const imported74 = metroRequire(value85);
      const get_PATH74 = imported74.PATH;
      const get_voiceSpeakCapabilities = get_PATH74.voiceSpeakCapabilities;
      value80[5] = get_voiceSpeakCapabilities;
      const value86 = dependencies[0];
      const imported75 = metroRequire(value86);
      const get_PATH75 = imported75.PATH;
      const get_sessions = get_PATH75.sessions;
      value80[6] = get_sessions;
      const value87 = Reflect.construct(global_Set4, [value80]);
      const value88 = H.isObject(value87) ? value87 : void 0;
      scope[5] = value88;
      exports.SECONDARY_READ_COOLDOWN_MS = 8000;
      scope[6] = 8000;
      scope[7] = 128;
      const global_Map = H.globalValue("Map");
      const value89 = Reflect.construct(global_Map, []);
      const value90 = H.isObject(value89) ? value89 : void 0;
      scope[8] = value90;
      return void 0;
    }, env);
  }

  // F8323 · isBinaryResponsePath
  function make8323(env) {
    return H.capture(function isBinaryResponsePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg1;
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("^https?:\\/\\/[^/]+", "i");
      r4 = Reflect.apply(r4, r5, [r2, r3]);
      r3 = r4.split;
      r2 = "?";
      r2 = Reflect.apply(r3, r4, [r2]);
      r5 = r2[0];
      r4 = r5.startsWith;
      r6 = r1[0];
      r2 = r1[1];
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.API_BASE;
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r5;
      if (r4) {
        r4 = r5.slice;
        r2 = r2[0];
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.API_BASE;
        r2 = r2.length;
        r3 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = r1[2];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8324 · isProbePath
  function make8324(env) {
    return H.capture(function isProbePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg1;
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("^https?:\\/\\/[^/]+", "i");
      r4 = Reflect.apply(r4, r5, [r2, r3]);
      r3 = r4.split;
      r2 = "?";
      r2 = Reflect.apply(r3, r4, [r2]);
      r5 = r2[0];
      r4 = r5.startsWith;
      r6 = r1[0];
      r2 = r1[1];
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.API_BASE;
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r5;
      if (r4) {
        r4 = r5.slice;
        r2 = r2[0];
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.API_BASE;
        r2 = r2.length;
        r3 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = r1[3];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8325 · isSecondaryReadPath
  function make8325(env) {
    return H.capture(function isSecondaryReadPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg1;
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("^https?:\\/\\/[^/]+", "i");
      r4 = Reflect.apply(r4, r5, [r2, r3]);
      r3 = r4.split;
      r2 = "?";
      r2 = Reflect.apply(r3, r4, [r2]);
      r5 = r2[0];
      r4 = r5.startsWith;
      r6 = r1[0];
      r2 = r1[1];
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.API_BASE;
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r5;
      if (r4) {
        r4 = r5.slice;
        r2 = r2[0];
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.API_BASE;
        r2 = r2.length;
        r3 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = r1[5];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8326 · secondaryReadGate
  function make8326(env) {
    return H.capture(function secondaryReadGate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = env;
      r6 = arg2;
      r4 = r6.replace;
      r8 = "";
      r2 = new RegExp("^https?:\\/\\/[^/]+", "i");
      r4 = Reflect.apply(r4, r6, [r2, r8]);
      r2 = r4.split;
      r5 = "?";
      r2 = Reflect.apply(r2, r4, [r5]);
      r10 = r2[0];
      r4 = r10.startsWith;
      r13 = r3[0];
      r9 = r3[1];
      r2 = r9[0];
      r0 = void 0;
      r2 = Reflect.apply(r13, r0, [r2]);
      r2 = r2.API_BASE;
      r2 = Reflect.apply(r4, r10, [r2]);
      r7 = r10;
      if (r2) {
        r4 = r10.slice;
        r2 = r9[0];
        r2 = Reflect.apply(r13, r0, [r2]);
        r2 = r2.API_BASE;
        r2 = r2.length;
        r7 = Reflect.apply(r4, r10, [r2]);
      }
      r4 = r3[5];
      r2 = r4.has;
      r2 = Reflect.apply(r2, r4, [r7]);
      if (r2) {
        r2 = arg3;
        r1 = null;
        r1 = r2 == r1;
        r11 = void 0;
        if (!(r1)) {
          r11 = r2.priority;
        }
        r4 = "user";
        r2 = r11;
        if (!(r11 === r4)) {
          r7 = "sync";
          r2 = r11;
          if (!(r11 === r7)) {
            r10 = "idle";
            r2 = r11;
            if (!(r2 === r10)) {
              r11 = r6.replace;
              r10 = new RegExp("^https?:\\/\\/[^/]+", "i");
              r11 = Reflect.apply(r11, r6, [r10, r8]);
              r10 = r11.split;
              r10 = Reflect.apply(r10, r11, [r5]);
              r12 = r10[0];
              r11 = r12.startsWith;
              r10 = r9[0];
              r10 = Reflect.apply(r13, r0, [r10]);
              r10 = r10.API_BASE;
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r12;
              if (r10) {
                r10 = r12.slice;
                r9 = r9[0];
                r9 = Reflect.apply(r13, r0, [r9]);
                r9 = r9.API_BASE;
                r9 = r9.length;
                r11 = Reflect.apply(r10, r12, [r9]);
              }
              r10 = r3[4];
              r9 = r10.has;
              r9 = Reflect.apply(r9, r10, [r11]);
              if (r9) {
                r7 = r4;
              }
              r2 = r7;
            }
          }
        }
        if (!(r2 === r4)) {
          r7 = arg1;
          r4 = r6.replace;
          r2 = new RegExp("^https?:\\/\\/[^/]+", "i");
          r4 = Reflect.apply(r4, r6, [r2, r8]);
          r2 = r4.split;
          r2 = Reflect.apply(r2, r4, [r5]);
          r6 = r2[0];
          r2 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r5 = r4.concat;
          r4 = "|";
          r4 = Reflect.apply(r5, r8, [r7, r4, r6]);
          r3 = r3[8];
          r5 = r3.get;
          r5 = Reflect.apply(r5, r3, [r4]);
          if (!(r5 === r0)) {
            r6 = H.globalValue("Date");
            r2 = r6.now;
            r2 = Reflect.apply(r2, r6, []);
            if (!(r2 < r5)) {
              r2 = r3.delete;
              r2 = Reflect.apply(r2, r3, [r4]);
              r0 = false;
              return r0;
            }
            r0 = true;
            return r0;
          }
          r0 = false;
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F8327 · noteSecondaryReadFailure
  function make8327(env) {
    return H.capture(function noteSecondaryReadFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r7 = arg2;
      r3 = r7.replace;
      r9 = "";
      r2 = new RegExp("^https?:\\/\\/[^/]+", "i");
      r3 = Reflect.apply(r3, r7, [r2, r9]);
      r2 = r3.split;
      r4 = "?";
      r2 = Reflect.apply(r2, r3, [r4]);
      r8 = r2[0];
      r5 = r8.startsWith;
      r10 = r6[0];
      r2 = r6[1];
      r3 = r2[0];
      r1 = void 0;
      r3 = Reflect.apply(r10, r1, [r3]);
      r3 = r3.API_BASE;
      r3 = Reflect.apply(r5, r8, [r3]);
      r5 = r8;
      if (r3) {
        r3 = r8.slice;
        r2 = r2[0];
        r2 = Reflect.apply(r10, r1, [r2]);
        r2 = r2.API_BASE;
        r2 = r2.length;
        r5 = Reflect.apply(r3, r8, [r2]);
      }
      r3 = r6[5];
      r2 = r3.has;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (!(r2)) {
        return r1;
      }
      r5 = r6[8];
      r2 = r5.size;
      r0 = r6[7];
      if (!(!(r2 >= r0))) {
        r2 = r5.clear;
        r2 = Reflect.apply(r2, r5, []);
      }
      r8 = arg1;
      r3 = r7.replace;
      r2 = new RegExp("^https?:\\/\\/[^/]+", "i");
      r3 = Reflect.apply(r3, r7, [r2, r9]);
      r2 = r3.split;
      r2 = Reflect.apply(r2, r3, [r4]);
      r7 = r2[0];
      r2 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r4 = r3.concat;
      r3 = "|";
      r4 = Reflect.apply(r4, r9, [r8, r3, r7]);
      r3 = r5.set;
      r7 = H.globalValue("Date");
      r2 = r7.now;
      r2 = Reflect.apply(r2, r7, []);
      r0 = r6[6];
      r2 = r2 + r0;
      r2 = Reflect.apply(r3, r5, [r4, r2]);
      return r1;
    }, env);
  }

  // F8328 · requestPriorityOf
  function make8328(env) {
    return H.capture(function requestPriorityOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arg2;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.priority;
      }
      r4 = "user";
      if (!(r2 === r4)) {
        r3 = "sync";
        if (!(r2 === r3)) {
          r5 = "idle";
          if (!(r2 === r5)) {
            r5 = env;
            r9 = arg1;
            r8 = r9.replace;
            r7 = "";
            r6 = new RegExp("^https?:\\/\\/[^/]+", "i");
            r8 = Reflect.apply(r8, r9, [r6, r7]);
            r7 = r8.split;
            r6 = "?";
            r6 = Reflect.apply(r7, r8, [r6]);
            r9 = r6[0];
            r8 = r9.startsWith;
            r10 = r5[0];
            r6 = r5[1];
            r7 = r6[0];
            r7 = Reflect.apply(r10, r0, [r7]);
            r7 = r7.API_BASE;
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = r9;
            if (r8) {
              r8 = r9.slice;
              r6 = r6[0];
              r6 = Reflect.apply(r10, r0, [r6]);
              r6 = r6.API_BASE;
              r6 = r6.length;
              r7 = Reflect.apply(r8, r9, [r6]);
            }
            r6 = r5[4];
            r5 = r6.has;
            r5 = Reflect.apply(r5, r6, [r7]);
            if (r5) {
              r3 = r4;
            }
            return r3;
          }
        }
      }
      return r2;
    }, env);
  }

  return make1124(void 0);
};
