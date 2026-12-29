// Metro 1780 · readSubagentCapabilities
module.exports = function(H) {
  // F1781
  function make1781(env) {
    return H.capture(function module1780(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make12266(scope);
      const fn_readSubagentCapabilities = make12273(void 0);
      scope[15] = fn_readSubagentCapabilities;
      scope[17] = make12279(void 0);
      scope[18] = make12280(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ACTIVITY_LABELS = void 0;
      exports.SUBAGENT_CONTINUE_HINT = void 0;
      exports.SUBAGENT_DOCK_TITLE = void 0;
      exports.SUBAGENT_EMPTY_HINT = void 0;
      exports.SUBAGENT_LIST_MAX = void 0;
      exports.SUBAGENT_MODEL_LABEL = void 0;
      exports.SUBAGENT_MODE_ONESHOT = void 0;
      exports.SUBAGENT_MODE_UNKNOWN = void 0;
      exports.SUBAGENT_ONESHOT_BODY = void 0;
      exports.SUBAGENT_ONESHOT_TITLE = void 0;
      exports.SUBAGENT_READONLY_BODY = void 0;
      exports.SUBAGENT_READONLY_TITLE = void 0;
      exports.SUBAGENT_UNKNOWN_BODY = void 0;
      exports.readSubagentCapabilities = fn_readSubagentCapabilities;
      exports.readSubagentList = make12278(scope);
      exports.sourceSubagentText = void 0;
      exports.subagentAllowsImages = make12271(void 0);
      exports.subagentAllowsSteer = make12272(void 0);
      exports.subagentCanContinue = make12269(void 0);
      exports.subagentChildCount = make12263(void 0);
      exports.subagentComposerModelLabel = make12275(scope);
      exports.subagentCountText = make12264(scope);
      exports.subagentDeliveryError = make12274(void 0);
      exports.subagentDiagnosticText = make12259(scope);
      exports.subagentDockTitle = void 0;
      exports.subagentDotState = make12260(void 0);
      exports.subagentEmptyHint = void 0;
      exports.subagentErrorText = make12281(scope);
      exports.subagentInterruptErrorText = make12277(scope);
      exports.subagentLabel = make12257(void 0);
      exports.subagentModelLabel = void 0;
      exports.subagentNeedsPolling = make12265(void 0);
      exports.subagentOneshotBody = void 0;
      exports.subagentOneshotTitle = void 0;
      exports.subagentOpenable = make12261(void 0);
      exports.subagentPromptErrorText = make12276(scope);
      exports.subagentReadonlyBody = void 0;
      exports.subagentReadonlyNotice = make12268(scope);
      exports.subagentReadonlyReason = make12267(scope);
      exports.subagentReadonlyTitle = void 0;
      exports.subagentRouteMissing = make12282(void 0);
      exports.subagentRunningCount = make12262(void 0);
      exports.subagentSecondary = make12258(scope);
      exports.subagentTargetAvailable = make12270(void 0);
      exports.subagentUnknownBody = void 0;
      const fn_sourceSubagentText = make12283(scope);
      scope[2] = fn_sourceSubagentText;
      exports.sourceSubagentText = fn_sourceSubagentText;
      exports.SUBAGENT_LIST_MAX = 2000;
      scope[3] = 2000;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_translate = imported.translate;
      const value3 = {};
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const get_SOURCE_LANGUAGE = imported2.SOURCE_LANGUAGE;
      const value5 = {};
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      const get_MESSAGES = imported3.MESSAGES;
      const value7 = dependencies[1];
      const imported4 = metroRequire(value7);
      const get_SOURCE_LANGUAGE2 = imported4.SOURCE_LANGUAGE;
      const value8 = get_MESSAGES[get_SOURCE_LANGUAGE2];
      H.spread(value5, value8);
      const value9 = dependencies[3];
      const imported5 = metroRequire(value9);
      const get_MESSAGES2 = imported5.MESSAGES;
      const value10 = dependencies[1];
      const imported6 = metroRequire(value10);
      const get_SOURCE_LANGUAGE3 = imported6.SOURCE_LANGUAGE;
      const value11 = get_MESSAGES2[get_SOURCE_LANGUAGE3];
      H.spread(value5, value11);
      H.own(value3, get_SOURCE_LANGUAGE, value5, true);
      const value12 = dependencies[1];
      const imported7 = metroRequire(value12);
      const get_SOURCE_LANGUAGE4 = imported7.SOURCE_LANGUAGE;
      const value13 = get_translate(value3, get_SOURCE_LANGUAGE4, "misc.subagent.dockTitle", void 0);
      exports.SUBAGENT_DOCK_TITLE = value13;
      exports.subagentDockTitle = make12284(scope);
      exports.SUBAGENT_MODE_ONESHOT = "one-shot";
      scope[4] = "one-shot";
      exports.SUBAGENT_MODE_UNKNOWN = "unknown";
      scope[5] = "unknown";
      const value14 = {external: "agentTeamSchedule.external", "one-shot": "misc.subagent.mode.oneShot", continuable: "misc.subagent.mode.continuable", unknown: "misc.subagent.mode.unknown"};
      scope[6] = value14;
      const value15 = {running: "misc.subagent.activity.running", inactive: "misc.subagent.activity.inactive"};
      scope[7] = value15;
      const value16 = {corrupt: "misc.subagent.diagnostic.corrupt", unsupported: "misc.subagent.diagnostic.unsupported", unavailable: "misc.subagent.diagnostic.unavailable"};
      scope[8] = value16;
      const value17 = {running: null, inactive: null};
      const get_running = value15.running;
      const value18 = dependencies[0];
      const imported8 = metroRequire(value18);
      const get_translate2 = imported8.translate;
      const value19 = {};
      const value20 = dependencies[1];
      const imported9 = metroRequire(value20);
      const get_SOURCE_LANGUAGE5 = imported9.SOURCE_LANGUAGE;
      const value21 = {};
      const value22 = dependencies[2];
      const imported10 = metroRequire(value22);
      const get_MESSAGES3 = imported10.MESSAGES;
      const value23 = dependencies[1];
      const imported11 = metroRequire(value23);
      const get_SOURCE_LANGUAGE6 = imported11.SOURCE_LANGUAGE;
      const value24 = get_MESSAGES3[get_SOURCE_LANGUAGE6];
      H.spread(value21, value24);
      const value25 = dependencies[3];
      const imported12 = metroRequire(value25);
      const get_MESSAGES4 = imported12.MESSAGES;
      const value26 = dependencies[1];
      const imported13 = metroRequire(value26);
      const get_SOURCE_LANGUAGE7 = imported13.SOURCE_LANGUAGE;
      const value27 = get_MESSAGES4[get_SOURCE_LANGUAGE7];
      H.spread(value21, value27);
      H.own(value19, get_SOURCE_LANGUAGE5, value21, true);
      const value28 = dependencies[1];
      const imported14 = metroRequire(value28);
      const get_SOURCE_LANGUAGE8 = imported14.SOURCE_LANGUAGE;
      const value29 = get_translate2(value19, get_SOURCE_LANGUAGE8, get_running, void 0);
      value17.running = value29;
      const get_inactive = value15.inactive;
      const value30 = dependencies[0];
      const imported15 = metroRequire(value30);
      const get_translate3 = imported15.translate;
      const value31 = {};
      const value32 = dependencies[1];
      const imported16 = metroRequire(value32);
      const get_SOURCE_LANGUAGE9 = imported16.SOURCE_LANGUAGE;
      const value33 = {};
      const value34 = dependencies[2];
      const imported17 = metroRequire(value34);
      const get_MESSAGES5 = imported17.MESSAGES;
      const value35 = dependencies[1];
      const imported18 = metroRequire(value35);
      const get_SOURCE_LANGUAGE10 = imported18.SOURCE_LANGUAGE;
      const value36 = get_MESSAGES5[get_SOURCE_LANGUAGE10];
      H.spread(value33, value36);
      const value37 = dependencies[3];
      const imported19 = metroRequire(value37);
      const get_MESSAGES6 = imported19.MESSAGES;
      const value38 = dependencies[1];
      const imported20 = metroRequire(value38);
      const get_SOURCE_LANGUAGE11 = imported20.SOURCE_LANGUAGE;
      const value39 = get_MESSAGES6[get_SOURCE_LANGUAGE11];
      H.spread(value33, value39);
      H.own(value31, get_SOURCE_LANGUAGE9, value33, true);
      const value40 = dependencies[1];
      const imported21 = metroRequire(value40);
      const get_SOURCE_LANGUAGE12 = imported21.SOURCE_LANGUAGE;
      const value41 = get_translate3(value31, get_SOURCE_LANGUAGE12, get_inactive, void 0);
      value17.inactive = value41;
      exports.ACTIVITY_LABELS = value17;
      const value42 = dependencies[0];
      const imported22 = metroRequire(value42);
      const get_translate4 = imported22.translate;
      const value43 = {};
      const value44 = dependencies[1];
      const imported23 = metroRequire(value44);
      const get_SOURCE_LANGUAGE13 = imported23.SOURCE_LANGUAGE;
      const value45 = {};
      const value46 = dependencies[2];
      const imported24 = metroRequire(value46);
      const get_MESSAGES7 = imported24.MESSAGES;
      const value47 = dependencies[1];
      const imported25 = metroRequire(value47);
      const get_SOURCE_LANGUAGE14 = imported25.SOURCE_LANGUAGE;
      const value48 = get_MESSAGES7[get_SOURCE_LANGUAGE14];
      H.spread(value45, value48);
      const value49 = dependencies[3];
      const imported26 = metroRequire(value49);
      const get_MESSAGES8 = imported26.MESSAGES;
      const value50 = dependencies[1];
      const imported27 = metroRequire(value50);
      const get_SOURCE_LANGUAGE15 = imported27.SOURCE_LANGUAGE;
      const value51 = get_MESSAGES8[get_SOURCE_LANGUAGE15];
      H.spread(value45, value51);
      H.own(value43, get_SOURCE_LANGUAGE13, value45, true);
      const value52 = dependencies[1];
      const imported28 = metroRequire(value52);
      const get_SOURCE_LANGUAGE16 = imported28.SOURCE_LANGUAGE;
      const value53 = get_translate4(value43, get_SOURCE_LANGUAGE16, "misc.subagent.readonly.title", void 0);
      exports.SUBAGENT_READONLY_TITLE = value53;
      const value54 = dependencies[0];
      const imported29 = metroRequire(value54);
      const get_translate5 = imported29.translate;
      const value55 = {};
      const value56 = dependencies[1];
      const imported30 = metroRequire(value56);
      const get_SOURCE_LANGUAGE17 = imported30.SOURCE_LANGUAGE;
      const value57 = {};
      const value58 = dependencies[2];
      const imported31 = metroRequire(value58);
      const get_MESSAGES9 = imported31.MESSAGES;
      const value59 = dependencies[1];
      const imported32 = metroRequire(value59);
      const get_SOURCE_LANGUAGE18 = imported32.SOURCE_LANGUAGE;
      const value60 = get_MESSAGES9[get_SOURCE_LANGUAGE18];
      H.spread(value57, value60);
      const value61 = dependencies[3];
      const imported33 = metroRequire(value61);
      const get_MESSAGES10 = imported33.MESSAGES;
      const value62 = dependencies[1];
      const imported34 = metroRequire(value62);
      const get_SOURCE_LANGUAGE19 = imported34.SOURCE_LANGUAGE;
      const value63 = get_MESSAGES10[get_SOURCE_LANGUAGE19];
      H.spread(value57, value63);
      H.own(value55, get_SOURCE_LANGUAGE17, value57, true);
      const value64 = dependencies[1];
      const imported35 = metroRequire(value64);
      const get_SOURCE_LANGUAGE20 = imported35.SOURCE_LANGUAGE;
      const value65 = get_translate5(value55, get_SOURCE_LANGUAGE20, "misc.subagent.readonly.body", void 0);
      exports.SUBAGENT_READONLY_BODY = value65;
      const value66 = dependencies[0];
      const imported36 = metroRequire(value66);
      const get_translate6 = imported36.translate;
      const value67 = {};
      const value68 = dependencies[1];
      const imported37 = metroRequire(value68);
      const get_SOURCE_LANGUAGE21 = imported37.SOURCE_LANGUAGE;
      const value69 = {};
      const value70 = dependencies[2];
      const imported38 = metroRequire(value70);
      const get_MESSAGES11 = imported38.MESSAGES;
      const value71 = dependencies[1];
      const imported39 = metroRequire(value71);
      const get_SOURCE_LANGUAGE22 = imported39.SOURCE_LANGUAGE;
      const value72 = get_MESSAGES11[get_SOURCE_LANGUAGE22];
      H.spread(value69, value72);
      const value73 = dependencies[3];
      const imported40 = metroRequire(value73);
      const get_MESSAGES12 = imported40.MESSAGES;
      const value74 = dependencies[1];
      const imported41 = metroRequire(value74);
      const get_SOURCE_LANGUAGE23 = imported41.SOURCE_LANGUAGE;
      const value75 = get_MESSAGES12[get_SOURCE_LANGUAGE23];
      H.spread(value69, value75);
      H.own(value67, get_SOURCE_LANGUAGE21, value69, true);
      const value76 = dependencies[1];
      const imported42 = metroRequire(value76);
      const get_SOURCE_LANGUAGE24 = imported42.SOURCE_LANGUAGE;
      const value77 = get_translate6(value67, get_SOURCE_LANGUAGE24, "misc.subagent.oneshot.title", void 0);
      exports.SUBAGENT_ONESHOT_TITLE = value77;
      const value78 = dependencies[0];
      const imported43 = metroRequire(value78);
      const get_translate7 = imported43.translate;
      const value79 = {};
      const value80 = dependencies[1];
      const imported44 = metroRequire(value80);
      const get_SOURCE_LANGUAGE25 = imported44.SOURCE_LANGUAGE;
      const value81 = {};
      const value82 = dependencies[2];
      const imported45 = metroRequire(value82);
      const get_MESSAGES13 = imported45.MESSAGES;
      const value83 = dependencies[1];
      const imported46 = metroRequire(value83);
      const get_SOURCE_LANGUAGE26 = imported46.SOURCE_LANGUAGE;
      const value84 = get_MESSAGES13[get_SOURCE_LANGUAGE26];
      H.spread(value81, value84);
      const value85 = dependencies[3];
      const imported47 = metroRequire(value85);
      const get_MESSAGES14 = imported47.MESSAGES;
      const value86 = dependencies[1];
      const imported48 = metroRequire(value86);
      const get_SOURCE_LANGUAGE27 = imported48.SOURCE_LANGUAGE;
      const value87 = get_MESSAGES14[get_SOURCE_LANGUAGE27];
      H.spread(value81, value87);
      H.own(value79, get_SOURCE_LANGUAGE25, value81, true);
      const value88 = dependencies[1];
      const imported49 = metroRequire(value88);
      const get_SOURCE_LANGUAGE28 = imported49.SOURCE_LANGUAGE;
      const value89 = get_translate7(value79, get_SOURCE_LANGUAGE28, "misc.subagent.oneshot.body", void 0);
      exports.SUBAGENT_ONESHOT_BODY = value89;
      const value90 = dependencies[0];
      const imported50 = metroRequire(value90);
      const get_translate8 = imported50.translate;
      const value91 = {};
      const value92 = dependencies[1];
      const imported51 = metroRequire(value92);
      const get_SOURCE_LANGUAGE29 = imported51.SOURCE_LANGUAGE;
      const value93 = {};
      const value94 = dependencies[2];
      const imported52 = metroRequire(value94);
      const get_MESSAGES15 = imported52.MESSAGES;
      const value95 = dependencies[1];
      const imported53 = metroRequire(value95);
      const get_SOURCE_LANGUAGE30 = imported53.SOURCE_LANGUAGE;
      const value96 = get_MESSAGES15[get_SOURCE_LANGUAGE30];
      H.spread(value93, value96);
      const value97 = dependencies[3];
      const imported54 = metroRequire(value97);
      const get_MESSAGES16 = imported54.MESSAGES;
      const value98 = dependencies[1];
      const imported55 = metroRequire(value98);
      const get_SOURCE_LANGUAGE31 = imported55.SOURCE_LANGUAGE;
      const value99 = get_MESSAGES16[get_SOURCE_LANGUAGE31];
      H.spread(value93, value99);
      H.own(value91, get_SOURCE_LANGUAGE29, value93, true);
      const value100 = dependencies[1];
      const imported56 = metroRequire(value100);
      const get_SOURCE_LANGUAGE32 = imported56.SOURCE_LANGUAGE;
      const value101 = get_translate8(value91, get_SOURCE_LANGUAGE32, "misc.subagent.unknown.body", void 0);
      exports.SUBAGENT_UNKNOWN_BODY = value101;
      const fn_subagentReadonlyTitle = make12285(scope);
      scope[9] = fn_subagentReadonlyTitle;
      exports.subagentReadonlyTitle = fn_subagentReadonlyTitle;
      const fn_subagentReadonlyBody = make12286(scope);
      scope[10] = fn_subagentReadonlyBody;
      exports.subagentReadonlyBody = fn_subagentReadonlyBody;
      const fn_subagentOneshotTitle = make12287(scope);
      scope[11] = fn_subagentOneshotTitle;
      exports.subagentOneshotTitle = fn_subagentOneshotTitle;
      const fn_subagentOneshotBody = make12288(scope);
      scope[12] = fn_subagentOneshotBody;
      exports.subagentOneshotBody = fn_subagentOneshotBody;
      const fn_subagentUnknownBody = make12289(scope);
      scope[13] = fn_subagentUnknownBody;
      exports.subagentUnknownBody = fn_subagentUnknownBody;
      const value102 = dependencies[0];
      const imported57 = metroRequire(value102);
      const get_translate9 = imported57.translate;
      const value103 = {};
      const value104 = dependencies[1];
      const imported58 = metroRequire(value104);
      const get_SOURCE_LANGUAGE33 = imported58.SOURCE_LANGUAGE;
      const value105 = {};
      const value106 = dependencies[2];
      const imported59 = metroRequire(value106);
      const get_MESSAGES17 = imported59.MESSAGES;
      const value107 = dependencies[1];
      const imported60 = metroRequire(value107);
      const get_SOURCE_LANGUAGE34 = imported60.SOURCE_LANGUAGE;
      const value108 = get_MESSAGES17[get_SOURCE_LANGUAGE34];
      H.spread(value105, value108);
      const value109 = dependencies[3];
      const imported61 = metroRequire(value109);
      const get_MESSAGES18 = imported61.MESSAGES;
      const value110 = dependencies[1];
      const imported62 = metroRequire(value110);
      const get_SOURCE_LANGUAGE35 = imported62.SOURCE_LANGUAGE;
      const value111 = get_MESSAGES18[get_SOURCE_LANGUAGE35];
      H.spread(value105, value111);
      H.own(value103, get_SOURCE_LANGUAGE33, value105, true);
      const value112 = dependencies[1];
      const imported63 = metroRequire(value112);
      const get_SOURCE_LANGUAGE36 = imported63.SOURCE_LANGUAGE;
      const value113 = get_translate9(value103, get_SOURCE_LANGUAGE36, "misc.subagent.empty", void 0);
      exports.SUBAGENT_EMPTY_HINT = value113;
      exports.subagentEmptyHint = make12290(scope);
      const value114 = dependencies[0];
      const imported64 = metroRequire(value114);
      const get_translate10 = imported64.translate;
      const value115 = {};
      const value116 = dependencies[1];
      const imported65 = metroRequire(value116);
      const get_SOURCE_LANGUAGE37 = imported65.SOURCE_LANGUAGE;
      const value117 = {};
      const value118 = dependencies[2];
      const imported66 = metroRequire(value118);
      const get_MESSAGES19 = imported66.MESSAGES;
      const value119 = dependencies[1];
      const imported67 = metroRequire(value119);
      const get_SOURCE_LANGUAGE38 = imported67.SOURCE_LANGUAGE;
      const value120 = get_MESSAGES19[get_SOURCE_LANGUAGE38];
      H.spread(value117, value120);
      const value121 = dependencies[3];
      const imported68 = metroRequire(value121);
      const get_MESSAGES20 = imported68.MESSAGES;
      const value122 = dependencies[1];
      const imported69 = metroRequire(value122);
      const get_SOURCE_LANGUAGE39 = imported69.SOURCE_LANGUAGE;
      const value123 = get_MESSAGES20[get_SOURCE_LANGUAGE39];
      H.spread(value117, value123);
      H.own(value115, get_SOURCE_LANGUAGE37, value117, true);
      const value124 = dependencies[1];
      const imported70 = metroRequire(value124);
      const get_SOURCE_LANGUAGE40 = imported70.SOURCE_LANGUAGE;
      const value125 = get_translate10(value115, get_SOURCE_LANGUAGE40, "misc.subagent.continueHint", void 0);
      exports.SUBAGENT_CONTINUE_HINT = value125;
      const value126 = dependencies[0];
      const imported71 = metroRequire(value126);
      const get_translate11 = imported71.translate;
      const value127 = {};
      const value128 = dependencies[1];
      const imported72 = metroRequire(value128);
      const get_SOURCE_LANGUAGE41 = imported72.SOURCE_LANGUAGE;
      const value129 = {};
      const value130 = dependencies[2];
      const imported73 = metroRequire(value130);
      const get_MESSAGES21 = imported73.MESSAGES;
      const value131 = dependencies[1];
      const imported74 = metroRequire(value131);
      const get_SOURCE_LANGUAGE42 = imported74.SOURCE_LANGUAGE;
      const value132 = get_MESSAGES21[get_SOURCE_LANGUAGE42];
      H.spread(value129, value132);
      const value133 = dependencies[3];
      const imported75 = metroRequire(value133);
      const get_MESSAGES22 = imported75.MESSAGES;
      const value134 = dependencies[1];
      const imported76 = metroRequire(value134);
      const get_SOURCE_LANGUAGE43 = imported76.SOURCE_LANGUAGE;
      const value135 = get_MESSAGES22[get_SOURCE_LANGUAGE43];
      H.spread(value129, value135);
      H.own(value127, get_SOURCE_LANGUAGE41, value129, true);
      const value136 = dependencies[1];
      const imported77 = metroRequire(value136);
      const get_SOURCE_LANGUAGE44 = imported77.SOURCE_LANGUAGE;
      const value137 = get_translate11(value127, get_SOURCE_LANGUAGE44, "misc.subagent.modelLabel", void 0);
      exports.SUBAGENT_MODEL_LABEL = value137;
      const fn_subagentModelLabel = make12291(scope);
      scope[16] = fn_subagentModelLabel;
      exports.subagentModelLabel = fn_subagentModelLabel;
      return void 0;
    }, env);
  }

  // F12257 · subagentLabel
  function make12257(env) {
    return H.capture(function subagentLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r2 = r0.kind;
      r1 = "child";
      if (!(!(r2 === r1))) {
        r3 = r0.name;
        r2 = "";
        r1 = r2;
        if (!(!(typeof r3 === "string"))) {
          r4 = r0.name;
          r3 = r4.trim;
          r1 = Reflect.apply(r3, r4, []);
        }
        r3 = r0.label;
        if (!(!(typeof r3 === "string"))) {
          r4 = r0.label;
          r3 = r4.trim;
          r2 = Reflect.apply(r3, r4, []);
        }
        if (!(r1)) {
          r1 = r2;
        }
        if (!(r1)) {
          r1 = r0.id;
        }
        return r1;
      }
      r0 = r0.id;
      return r0;
    }, env);
  }

  // F12258 · subagentSecondary
  function make12258(env) {
    return H.capture(function subagentSecondary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = arguments[1];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = r3[2];
      }
      r2 = arg1;
      r5 = r2.kind;
      r4 = "child";
      if (!(!(r5 === r4))) {
        r5 = r3[6];
        r4 = r2.mode;
        r7 = r5[r4];
        r5 = r3[7];
        r4 = r2.activity;
        r6 = r5[r4];
        r4 = "";
        r5 = r4;
        if (!(r7 === r0)) {
          r5 = Reflect.apply(r1, r0, [r7]);
        }
        if (!(r6 === r0)) {
          r4 = Reflect.apply(r1, r0, [r6]);
        }
        r6 = [];
        r6[0] = r5;
        r6[1] = r4;
        r5 = r6.filter;
        r4 = make23648(r0);
        r6 = Reflect.apply(r5, r6, [r4]);
        r5 = r6.join;
        r4 = " · ";
        r4 = Reflect.apply(r5, r6, [r4]);
        return r4;
      }
      r4 = r1;
      if (!(!(r4 === r0))) {
        r4 = r3[2];
      }
      r6 = r2.kind;
      r1 = "";
      r5 = "diagnostic";
      if (!(!(r6 === r5))) {
        r3 = r3[8];
        r2 = r2.reason;
        r2 = r3[r2];
        if (!(r2 === r0)) {
          r2 = Reflect.apply(r4, r0, [r2]);
        } else {
          r3 = "misc.subagent.diagnostic.unavailable";
          r2 = Reflect.apply(r4, r0, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F12259 · subagentDiagnosticText
  function make12259(env) {
    return H.capture(function subagentDiagnosticText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r2[2];
      }
      r1 = arg1;
      r5 = r1.kind;
      r4 = "diagnostic";
      if (!(!(r5 === r4))) {
        r2 = r2[8];
        r1 = r1.reason;
        r1 = r2[r1];
        if (!(r1 === r0)) {
          r1 = Reflect.apply(r3, r0, [r1]);
        } else {
          r2 = "misc.subagent.diagnostic.unavailable";
          r1 = Reflect.apply(r3, r0, [r2]);
        }
        return r1;
      }
      r1 = "";
      return r1;
    }, env);
  }

  // F12260 · subagentDotState
  function make12260(env) {
    return H.capture(function subagentDotState(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.kind;
      r1 = "diagnostic";
      if (!(!(r2 === r1))) {
        r1 = "error";
        return r1;
      }
      r2 = r0.activity;
      r0 = "idle";
      r1 = "running";
      if (!(!(r2 === r1))) {
        r0 = "ongoing";
      }
      return r0;
    }, env);
  }

  // F12261 · subagentOpenable
  function make12261(env) {
    return H.capture(function subagentOpenable(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "child";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.mode;
        r2 = "external";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F12262 · subagentRunningCount
  function make12262(env) {
    return H.capture(function subagentRunningCount(arg1) {
      const get_filter = arg1.filter;
      const value = make23649(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      return value2.length;
    }, env);
  }

  // F12263 · subagentChildCount
  function make12263(env) {
    return H.capture(function subagentChildCount(arg1) {
      const get_filter = arg1.filter;
      const value = make23650(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      return value2.length;
    }, env);
  }

  // F12264 · subagentCountText
  function make12264(env) {
    return H.capture(function subagentCountText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r2 = env;
        r4 = r2[2];
      }
      r6 = arg1;
      r3 = r6.filter;
      r2 = make23650(r1);
      r2 = Reflect.apply(r3, r6, [r2]);
      r2 = r2.length;
      r5 = r6.filter;
      r3 = make23649(r1);
      r3 = Reflect.apply(r5, r6, [r3]);
      r3 = r3.length;
      r0 = 0;
      if (!(r3 === r0)) {
        if (!(r3 === r2)) {
          r5 = {count: null, running: null};
          r5.count = r2;
          r5.running = r3;
          r3 = "misc.subagent.countPartial";
          r3 = Reflect.apply(r4, r1, [r3, r5]);
          return r3;
        }
        r5 = {count: null};
        r5.count = r2;
        r3 = "misc.subagent.countRunning";
        r3 = Reflect.apply(r4, r1, [r3, r5]);
        return r3;
      }
      r3 = {count: null};
      r3.count = r2;
      r2 = "misc.subagent.count";
      r2 = Reflect.apply(r4, r1, [r2, r3]);
      return r2;
    }, env);
  }

  // F12265 · subagentNeedsPolling
  function make12265(env) {
    return H.capture(function subagentNeedsPolling(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg2;
      if (!(r2)) {
        r5 = arg1;
        r4 = r5.filter;
        r1 = void 0;
        r3 = make23649(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
        r3 = r3.length;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F12266 · readonlyFor
  function make12266(env) {
    return H.capture(function readonlyFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2[2];
      }
      r5 = arg1;
      r3 = "external";
      if (!(r5 === r3)) {
        r3 = r2[4];
        if (!(r5 === r3)) {
          r3 = r2[5];
          if (!(r5 === r3)) {
            r3 = arg2;
            if (!(r3)) {
              r3 = r2[9];
              if (!(typeof r3 === "function")) {
                r7 = "Trying to call a non-function";
                r3 = H.invalid(r7);
              }
              r1 = r4 !== r0;
              r6 = r4;
              if (!(r1)) {
                r6 = r2[2];
              }
              r3 = {title: null, body: null};
              r5 = "misc.subagent.readonly.title";
              r5 = Reflect.apply(r6, r0, [r5]);
              r3.title = r5;
              r5 = r2[10];
              if (!(typeof r5 === "function")) {
                r7 = "Trying to call a non-function";
                r5 = H.invalid(r7);
              }
              r6 = r4;
              if (!(r1)) {
                r6 = r2[2];
              }
              r5 = "misc.subagent.readonly.body";
              r5 = Reflect.apply(r6, r0, [r5]);
              r3.body = r5;
              return r3;
            }
            r1 = null;
            return r1;
          }
          r3 = r2[9];
          if (!(typeof r3 === "function")) {
            r7 = "Trying to call a non-function";
            r3 = H.invalid(r7);
          }
          r1 = r4 !== r0;
          r6 = r4;
          if (!(r1)) {
            r6 = r2[2];
          }
          r3 = {title: null, body: null};
          r5 = "misc.subagent.readonly.title";
          r5 = Reflect.apply(r6, r0, [r5]);
          r3.title = r5;
          r5 = r2[13];
          if (!(typeof r5 === "function")) {
            r7 = "Trying to call a non-function";
            r5 = H.invalid(r7);
          }
          r6 = r4;
          if (!(r1)) {
            r6 = r2[2];
          }
          r5 = "misc.subagent.unknown.body";
          r5 = Reflect.apply(r6, r0, [r5]);
          r3.body = r5;
          return r3;
        }
        r3 = r2[11];
        if (!(typeof r3 === "function")) {
          r7 = "Trying to call a non-function";
          r3 = H.invalid(r7);
        }
        r1 = r4 !== r0;
        r6 = r4;
        if (!(r1)) {
          r6 = r2[2];
        }
        r3 = {title: null, body: null};
        r5 = "misc.subagent.oneshot.title";
        r5 = Reflect.apply(r6, r0, [r5]);
        r3.title = r5;
        r5 = r2[12];
        if (!(typeof r5 === "function")) {
          r7 = "Trying to call a non-function";
          r5 = H.invalid(r7);
        }
        r6 = r4;
        if (!(r1)) {
          r6 = r2[2];
        }
        r5 = "misc.subagent.oneshot.body";
        r5 = Reflect.apply(r6, r0, [r5]);
        r3.body = r5;
        return r3;
      }
      r3 = r2[9];
      if (!(typeof r3 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r5 = r4;
      if (!(!(r5 === r0))) {
        r5 = r2[2];
      }
      r2 = {title: null, body: null};
      r3 = "misc.subagent.readonly.title";
      r3 = Reflect.apply(r5, r0, [r3]);
      r2.title = r3;
      r3 = "agentTeamSchedule.externalReadonly";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.body = r3;
      return r2;
    }, env);
  }

  // F12267 · subagentReadonlyReason
  function make12267(env) {
    return H.capture(function subagentReadonlyReason(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = arguments[2];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = r3[2];
      }
      r2 = arg1;
      r6 = r2.kind;
      r4 = "child";
      if (!(!(r6 === r4))) {
        r4 = arg2;
        r6 = r2.targetAvailable;
        if (!(r6 === r0)) {
          r6 = r2.targetAvailable;
          r1 = true;
          r4 = r6 === r1;
        }
        r3 = r3[14];
        r2 = r2.mode;
        r2 = Reflect.apply(r3, r0, [r2, r4, r5]);
        return r2;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F12268 · subagentReadonlyNotice
  function make12268(env) {
    return H.capture(function subagentReadonlyNotice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arguments[1];
            r1 = void 0;
            if (!(r4 === r1)) { block = 16; continue; }
            r4 = r3[2];
          case 16:
            r2 = arg1;
            r6 = r3[14];
            r5 = r2.mode;
            r3 = r2.rootAvailable;
            if (r3 === r1) { block = 52; continue; }
            r7 = r2.rootAvailable;
            r0 = true;
            r3 = false;
            if (!(r7 === r0)) { block = 106; continue; }
          case 52:
            r7 = r2.targetAvailable;
            if (!(r7 === r1)) { block = 94; continue; }
            r7 = r2.rootAvailable;
            if (!(r7 === r1)) { block = 80; continue; }
            r3 = r2.parentAvailable;
            block = 106; continue;
          case 80:
            r7 = r2.rootAvailable;
            r0 = true;
            r3 = r7 === r0;
            block = 106; continue;
          case 94:
            r7 = r2.targetAvailable;
            r0 = true;
            r3 = r7 === r0;
          case 106:
            r3 = Reflect.apply(r6, r1, [r5, r3, r4]);
            if (!r3) { block = 151; continue; }
            r6 = r2.mode;
            r5 = "continuable";
            if (!(r6 === r5)) { block = 151; continue; }
            r5 = r2.targetAvailable;
            if (!(r5 === r1)) { block = 153; continue; }
            r2 = r2.rootAvailable;
            if (!(r2 === r1)) { block = 153; continue; }
          case 151:
            return r3;
          case 153:
            r2 = {};
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            r3 = "agentTeamSchedule.targetUnavailable";
            r3 = Reflect.apply(r4, r1, [r3]);
            H.own(r2, "body", r3);
            return r2;
        }
      }
    }, env);
  }

  // F12269 · subagentCanContinue
  function make12269(env) {
    return H.capture(function subagentCanContinue(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.mode;
            r2 = "continuable";
            r2 = r3 === r2;
            if (!r2) { block = 104; continue; }
            r3 = r4.rootAvailable;
            r0 = void 0;
            if (r3 === r0) { block = 47; continue; }
            r5 = r4.rootAvailable;
            r1 = true;
            r3 = false;
            if (!(r5 === r1)) { block = 101; continue; }
          case 47:
            r5 = r4.targetAvailable;
            if (!(r5 === r0)) { block = 89; continue; }
            r5 = r4.rootAvailable;
            if (!(r5 === r0)) { block = 75; continue; }
            r3 = r4.parentAvailable;
            block = 101; continue;
          case 75:
            r5 = r4.rootAvailable;
            r0 = true;
            r3 = r5 === r0;
            block = 101; continue;
          case 89:
            r4 = r4.targetAvailable;
            r0 = true;
            r3 = r4 === r0;
          case 101:
            r2 = r3;
          case 104:
            return r2;
        }
      }
    }, env);
  }

  // F12270 · subagentTargetAvailable
  function make12270(env) {
    return H.capture(function subagentTargetAvailable(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.rootAvailable;
            r0 = void 0;
            if (r3 === r0) { block = 27; continue; }
            r3 = r2.rootAvailable;
            r1 = true;
            if (!(r3 === r1)) { block = 83; continue; }
          case 27:
            r3 = r2.targetAvailable;
            if (!(r3 === r0)) { block = 69; continue; }
            r3 = r2.rootAvailable;
            if (!(r3 === r0)) { block = 55; continue; }
            r3 = r2.parentAvailable;
            return r3;
          case 55:
            r3 = r2.rootAvailable;
            r0 = true;
            r0 = r3 === r0;
            return r0;
          case 69:
            r2 = r2.targetAvailable;
            r0 = true;
            r0 = r2 === r0;
            return r0;
          case 83:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F12271 · subagentAllowsImages
  function make12271(env) {
    return H.capture(function subagentAllowsImages(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.mode;
            r2 = "continuable";
            r2 = r4 === r2;
            if (!r2) { block = 104; continue; }
            r4 = r3.rootAvailable;
            r0 = void 0;
            if (r4 === r0) { block = 47; continue; }
            r5 = r3.rootAvailable;
            r1 = true;
            r4 = false;
            if (!(r5 === r1)) { block = 101; continue; }
          case 47:
            r5 = r3.targetAvailable;
            if (!(r5 === r0)) { block = 89; continue; }
            r5 = r3.rootAvailable;
            if (!(r5 === r0)) { block = 75; continue; }
            r4 = r3.parentAvailable;
            block = 101; continue;
          case 75:
            r5 = r3.rootAvailable;
            r0 = true;
            r4 = r5 === r0;
            block = 101; continue;
          case 89:
            r5 = r3.targetAvailable;
            r0 = true;
            r4 = r5 === r0;
          case 101:
            r2 = r4;
          case 104:
            if (!r2) { block = 136; continue; }
            r4 = r3.capabilities;
            r0 = null;
            r0 = r4 == r0;
            r3 = void 0;
            if (r0) { block = 130; continue; }
            r3 = r4.images;
          case 130:
            r0 = true;
            r2 = r3 === r0;
          case 136:
            return r2;
        }
      }
    }, env);
  }

  // F12272 · subagentAllowsSteer
  function make12272(env) {
    return H.capture(function subagentAllowsSteer(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.mode;
            r2 = "continuable";
            r2 = r4 === r2;
            if (!r2) { block = 104; continue; }
            r4 = r3.rootAvailable;
            r0 = void 0;
            if (r4 === r0) { block = 47; continue; }
            r5 = r3.rootAvailable;
            r1 = true;
            r4 = false;
            if (!(r5 === r1)) { block = 101; continue; }
          case 47:
            r5 = r3.targetAvailable;
            if (!(r5 === r0)) { block = 89; continue; }
            r5 = r3.rootAvailable;
            if (!(r5 === r0)) { block = 75; continue; }
            r4 = r3.parentAvailable;
            block = 101; continue;
          case 75:
            r5 = r3.rootAvailable;
            r0 = true;
            r4 = r5 === r0;
            block = 101; continue;
          case 89:
            r5 = r3.targetAvailable;
            r0 = true;
            r4 = r5 === r0;
          case 101:
            r2 = r4;
          case 104:
            if (!r2) { block = 136; continue; }
            r5 = r3.capabilities;
            r0 = null;
            r0 = r5 == r0;
            r4 = void 0;
            if (r0) { block = 130; continue; }
            r4 = r5.delivery;
          case 130:
            r0 = true;
            r2 = r4 === r0;
          case 136:
            if (!r2) { block = 168; continue; }
            r4 = r3.capabilities;
            r0 = null;
            r0 = r4 == r0;
            r3 = void 0;
            if (r0) { block = 162; continue; }
            r3 = r4.steer;
          case 162:
            r0 = true;
            r2 = r3 === r0;
          case 168:
            return r2;
        }
      }
    }, env);
  }

  // F12273 · readSubagentCapabilities
  function make12273(env) {
    return H.capture(function readSubagentCapabilities(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r1 = globalThis;
          r2 = H.globalValue("Array");
          r1 = r2.isArray;
          r1 = Reflect.apply(r1, r2, [r3]);
          if (!(r1)) {
            r1 = r3.images;
            r4 = null;
            if (!(!(typeof r1 === "boolean"))) {
              r4 = r1;
            }
            r1 = {images: null, delivery: null, queue: null, steer: null};
            r1.images = r4;
            r5 = r3.delivery;
            r4 = null;
            if (!(!(typeof r5 === "boolean"))) {
              r4 = r5;
            }
            r1.delivery = r4;
            r4 = r3.queue;
            r0 = true;
            r0 = r4 === r0;
            r1.queue = r0;
            r3 = r3.steer;
            r2 = null;
            if (!(!(typeof r3 === "boolean"))) {
              r2 = r3;
            }
            r1.steer = r2;
            return r1;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12274 · subagentDeliveryError
  function make12274(env) {
    return H.capture(function subagentDeliveryError(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r0 = null;
      r2 = r3 == r0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.code;
      }
      r4 = "agent-busy";
      if (!(!(r5 === r4))) {
        r2 = r3 == r0;
        r4 = void 0;
        if (!(r2)) {
          r3 = r3.details;
          r0 = r3 == r0;
          r4 = void 0;
          if (!(r0)) {
            r4 = r3.reason;
          }
        }
        r3 = "use subagent delivery for this child session";
        r0 = r4 === r3;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F12275 · subagentComposerModelLabel
  function make12275(env) {
    return H.capture(function subagentComposerModelLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arguments[2];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r1[2];
      }
      r3 = arg1;
      if (!(r3)) {
        r3 = arg2;
        return r3;
      }
      r3 = r1[16];
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      if (!(!(r2 === r0))) {
        r2 = r1[2];
      }
      r1 = "misc.subagent.modelLabel";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12276 · subagentPromptErrorText
  function make12276(env) {
    return H.capture(function subagentPromptErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arguments[1];
            r1 = void 0;
            if (!(r4 === r1)) { block = 16; continue; }
            r4 = r3[2];
          case 16:
            r6 = arg1;
            r0 = null;
            r2 = r6 == r0;
            r8 = void 0;
            if (r2) { block = 35; continue; }
            r8 = r6.code;
          case 35:
            r2 = r6 == r0;
            r5 = void 0;
            if (r2) { block = 49; continue; }
            r5 = r6.message;
          case 49:
            if (!(typeof r5 === "string")) { block = 60; continue; }
            if (r5) { block = 69; continue; }
          case 60:
            r7 = "misc.subagent.error.unknown";
            r5 = Reflect.apply(r4, r1, [r7]);
          case 69:
            r2 = r6 == r0;
            r9 = void 0;
            if (r2) { block = 98; continue; }
            r7 = r6.details;
            r2 = r7 == r0;
            r9 = void 0;
            if (r2) { block = 98; continue; }
            r9 = r7.reason;
          case 98:
            r7 = "SUBAGENT_IMAGE_UNSUPPORTED";
            if (r9 === r7) { block = 368; continue; }
            r7 = "attachment-error";
            if (r8 === r7) { block = 368; continue; }
            r7 = "subagent-parent-unavailable";
            if (r8 === r7) { block = 324; continue; }
            r7 = "subagent-not-found";
            if (r8 === r7) { block = 302; continue; }
            r7 = "subagent-unauthorized";
            if (r8 === r7) { block = 302; continue; }
            r7 = "bad-request";
            if (r8 === r7) { block = 280; continue; }
            r7 = "unauthorized";
            if (r8 === r7) { block = 269; continue; }
            r0 = r6 == r0;
            r7 = void 0;
            if (r0) { block = 197; continue; }
            r7 = r6.code;
          case 197:
            r6 = "http-404";
            r0 = r7 === r6;
            if (r0) { block = 220; continue; }
            r6 = "not-found";
            r0 = r7 === r6;
          case 220:
            if (r0) { block = 233; continue; }
            r6 = "host-unsupported";
            r0 = r7 === r6;
          case 233:
            if (r0) { block = 258; continue; }
            r7 = {message: null};
            r7.message = r5;
            r6 = "misc.subagent.error.sendFailed";
            r6 = Reflect.apply(r4, r1, [r6, r7]);
            return r6;
          case 258:
            r6 = "misc.subagent.error.noContinueRoute";
            r6 = Reflect.apply(r4, r1, [r6]);
            return r6;
          case 269:
            r6 = "misc.subagent.error.unauthorized";
            r6 = Reflect.apply(r4, r1, [r6]);
            return r6;
          case 280:
            r7 = {message: null};
            r7.message = r5;
            r6 = "misc.subagent.error.badRequest";
            r6 = Reflect.apply(r4, r1, [r6, r7]);
            return r6;
          case 302:
            r6 = {message: null};
            r6.message = r5;
            r5 = "misc.subagent.error.notYours";
            r5 = Reflect.apply(r4, r1, [r5, r6]);
            return r5;
          case 324:
            r5 = r3[10];
            if (typeof r5 === "function") { block = 346; continue; }
            r11 = "Trying to call a non-function";
            r5 = H.invalid(r11);
          case 346:
            r5 = r4;
            if (!(r5 === r1)) { block = 357; continue; }
            r5 = r3[2];
          case 357:
            r3 = "misc.subagent.readonly.body";
            r3 = Reflect.apply(r5, r1, [r3]);
            return r3;
          case 368:
            r3 = "misc.subagent.error.imageUnsupported";
            r3 = Reflect.apply(r4, r1, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F12277 · subagentInterruptErrorText
  function make12277(env) {
    return H.capture(function subagentInterruptErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[1];
            r1 = void 0;
            if (!(r5 === r1)) { block = 16; continue; }
            r3 = env;
            r5 = r3[2];
          case 16:
            r4 = arg1;
            r0 = null;
            r2 = r4 == r0;
            r7 = void 0;
            if (r2) { block = 35; continue; }
            r7 = r4.code;
          case 35:
            r2 = r4 == r0;
            r3 = void 0;
            if (r2) { block = 49; continue; }
            r3 = r4.message;
          case 49:
            if (!(typeof r3 === "string")) { block = 60; continue; }
            if (r3) { block = 69; continue; }
          case 60:
            r6 = "misc.subagent.error.unknown";
            r3 = Reflect.apply(r5, r1, [r6]);
          case 69:
            r6 = "subagent-unauthorized";
            if (r7 === r6) { block = 186; continue; }
            r6 = "unauthorized";
            if (r7 === r6) { block = 175; continue; }
            r0 = r4 == r0;
            r6 = void 0;
            if (r0) { block = 103; continue; }
            r6 = r4.code;
          case 103:
            r4 = "http-404";
            r0 = r6 === r4;
            if (r0) { block = 126; continue; }
            r4 = "not-found";
            r0 = r6 === r4;
          case 126:
            if (r0) { block = 139; continue; }
            r4 = "host-unsupported";
            r0 = r6 === r4;
          case 139:
            if (r0) { block = 164; continue; }
            r6 = {message: null};
            r6.message = r3;
            r4 = "misc.subagent.error.interruptFailed";
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            return r4;
          case 164:
            r4 = "misc.subagent.error.noInterruptRoute";
            r4 = Reflect.apply(r5, r1, [r4]);
            return r4;
          case 175:
            r4 = "misc.subagent.error.unauthorized";
            r4 = Reflect.apply(r5, r1, [r4]);
            return r4;
          case 186:
            r4 = {message: null};
            r4.message = r3;
            r3 = "misc.subagent.error.notYours";
            r3 = Reflect.apply(r5, r1, [r3, r4]);
            return r3;
        }
      }
    }, env);
  }

  // F12278 · readSubagentList
  function make12278(env) {
    return H.capture(function readSubagentList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r1 = void 0;
              r10 = void 0;
              if (!r0) { block = 18; continue; }
              if (typeof r0 === "object") { block = 20; continue; }
            case 18:
              handler = -1;
              r0 = {};
            case 20:
              handler = -1;
              r9 = env;
              r4 = r0.parentAvailable;
              r3 = r9[17];
              r2 = r0.rootSessionId;
              r6 = Reflect.apply(r3, r1, [r2]);
              r3 = r0.rootAvailable;
              r2 = null;
              if (r3 === r2) { block = 72; continue; }
              r3 = r0.rootAvailable;
              r2 = void 0;
              if (!(typeof r3 === "boolean")) { block = 78; continue; }
            case 72:
              handler = -1;
              r2 = r0.rootAvailable;
            case 78:
              handler = -1;
              r5 = r9[15];
              r3 = r0.capabilities;
              r3 = Reflect.apply(r5, r1, [r3]);
              r5 = [];
              r7 = globalThis;
              r8 = H.globalValue("Set");
              r11 = void 0;
              r16 = r11;
              r8 = Reflect.construct(r8, []);
              r8 = H.isObject(r8) ? r8 : r11;
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r7 = r0.entries;
              r7 = Reflect.apply(r11, r12, [r7]);
              if (r7) { block = 150; continue; }
              r11 = [];
              block = 155; continue;
            case 150:
              handler = -1;
              r11 = r0.entries;
            case 155:
              handler = -1;
              r0 = r11;
              r7 = H.begin(r0);
            case 161:
              handler = -1;
              r11 = r0;
              step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
              r11 = r7;
              if (r11 === r1) { block = 271; continue; }
              handler = 264;
              r11 = r9[18];
              r11 = Reflect.apply(r11, r1, [r12]);
              r10 = r11;
              if (!r11) { block = 262; continue; }
              r12 = r8.has;
              r11 = r10;
              r11 = r11.id;
              r11 = Reflect.apply(r12, r8, [r11]);
              if (r11) { block = 262; continue; }
              r13 = r8.add;
              r12 = r10;
              r11 = r12.id;
              r11 = Reflect.apply(r13, r8, [r11]);
              r11 = r5.push;
              r11 = Reflect.apply(r11, r5, [r12]);
              r12 = r5.length;
              r11 = r9[3];
              if (r12 >= r11) { block = 254; continue; }
              block = 161; continue;
            case 254:
              handler = -1;
              r11 = r7;
              H.close(r11, false);
              block = 271; continue;
            case 262:
              handler = 264;
              block = 161; continue;
            case 264:
              handler = -1;
              r0 = caught;
              H.close(r7, true);
              throw r0;
            case 271:
              handler = -1;
              r0 = true;
              r4 = r4 === r0;
              r0 = {entries: null, parentAvailable: null};
              r0.entries = r5;
              r0.parentAvailable = r4;
              if (r6) { block = 298; continue; }
              r4 = {};
              block = 311; continue;
            case 298:
              handler = -1;
              r5 = {rootSessionId: null};
              r5.rootSessionId = r6;
              r4 = r5;
            case 311:
              handler = -1;
              r15 = r0;
              r14 = r4;
              r4 = H.spread(r15, r14);
              if (r2 === r1) { block = 337; continue; }
              r1 = {rootAvailable: null};
              r1.rootAvailable = r2;
              block = 339; continue;
            case 337:
              handler = -1;
              r1 = {};
            case 339:
              handler = -1;
              r15 = r0;
              r14 = r1;
              r1 = H.spread(r15, r14);
              if (r3) { block = 356; continue; }
              r1 = {};
              block = 369; continue;
            case 356:
              handler = -1;
              r2 = {capabilities: null};
              r2.capabilities = r3;
              r1 = r2;
            case 369:
              handler = -1;
              r15 = r0;
              r14 = r1;
              r1 = H.spread(r15, r14);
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

  // F12279 · cleanText
  function make12279(env) {
    return H.capture(function cleanText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F12280 · readSubagentEntry
  function make12280(env) {
    return H.capture(function readSubagentEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 609; continue; }
            if (!(typeof r4 === "object")) { block = 609; continue; }
            r2 = globalThis;
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r4]);
            if (r3) { block = 609; continue; }
            r6 = H.scope(env);
            r6[0] = r4;
            r7 = r4.id;
            r8 = "";
            r5 = r8;
            if (!(typeof r7 === "string")) { block = 77; continue; }
            r3 = r7.trim;
            r5 = Reflect.apply(r3, r7, []);
          case 77:
            if (r5) { block = 84; continue; }
            r1 = null;
            return r1;
          case 84:
            r3 = {};
            r9 = H.globalValue("Object");
            r7 = r9.fromEntries;
            r11 = ["name", "description", "parentId", "parentSessionId", "path"];
            r10 = r11.flatMap;
            r6 = make23651(r6);
            r6 = Reflect.apply(r10, r11, [r6]);
            r12 = Reflect.apply(r7, r9, [r6]);
            r13 = r3;
            r6 = H.spread(r13, r12);
            r6 = r4.depth;
            if (!(typeof r6 === "number")) { block = 188; continue; }
            r7 = H.globalValue("Number");
            r6 = r7.isSafeInteger;
            r2 = r4.depth;
            r2 = Reflect.apply(r6, r7, [r2]);
            if (!r2) { block = 188; continue; }
            r2 = r4.depth;
            r0 = 0;
            if (r2 >= r0) { block = 192; continue; }
          case 188:
            r2 = {};
            block = 211; continue;
          case 192:
            r6 = {depth: null};
            r7 = r4.depth;
            r6.depth = r7;
            r2 = r6;
          case 211:
            r13 = r3;
            r12 = r2;
            r2 = H.spread(r13, r12);
            r2 = r4.targetAvailable;
            r1 = null;
            if (r2 === r1) { block = 251; continue; }
            r2 = r4.targetAvailable;
            if (typeof r2 === "boolean") { block = 251; continue; }
            r2 = {};
            block = 270; continue;
          case 251:
            r6 = {targetAvailable: null};
            r7 = r4.targetAvailable;
            r6.targetAvailable = r7;
            r2 = r6;
          case 270:
            r13 = r3;
            r12 = r2;
            r2 = H.spread(r13, r12);
            r6 = r4.kind;
            r2 = "diagnostic";
            if (r6 === r2) { block = 531; continue; }
            r6 = r4.kind;
            r2 = "child";
            if (!(r6 === r2)) { block = 529; continue; }
            r6 = r4.mode;
            r2 = "one-shot";
            if (r6 === r2) { block = 371; continue; }
            r6 = r4.mode;
            r2 = "continuable";
            if (r6 === r2) { block = 371; continue; }
            r6 = r4.mode;
            r2 = "unknown";
            if (r6 === r2) { block = 371; continue; }
            r6 = r4.mode;
            r2 = "external";
            if (!(r6 === r2)) { block = 527; continue; }
          case 371:
            r6 = r4.activity;
            r2 = "running";
            if (r6 === r2) { block = 402; continue; }
            r6 = r4.activity;
            r2 = "inactive";
            if (!(r6 === r2)) { block = 525; continue; }
          case 402:
            r2 = r4.hasChildren;
            if (!(typeof r2 === "boolean")) { block = 523; continue; }
            r6 = r4.label;
            if (!(typeof r6 === "string")) { block = 438; continue; }
            r2 = r6.trim;
            r8 = Reflect.apply(r2, r6, []);
          case 438:
            r2 = {kind: "child", id: null, mode: null, activity: null, hasChildren: null};
            r2.id = r5;
            r6 = r4.mode;
            r2.mode = r6;
            r6 = r4.activity;
            r2.activity = r6;
            r6 = r4.hasChildren;
            r2.hasChildren = r6;
            if (r8) { block = 488; continue; }
            r6 = {};
            block = 501; continue;
          case 488:
            r7 = {label: null};
            r7.label = r8;
            r6 = r7;
          case 501:
            r13 = r2;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r13 = r2;
            r12 = r3;
            r6 = H.spread(r13, r12);
            return r2;
          case 523:
            return r1;
          case 525:
            return r1;
          case 527:
            return r1;
          case 529:
            return r1;
          case 531:
            r6 = r4.reason;
            r2 = "corrupt";
            if (r6 === r2) { block = 572; continue; }
            r6 = r4.reason;
            r2 = "unsupported";
            if (r6 === r2) { block = 572; continue; }
            r6 = r4.reason;
            r2 = "unavailable";
            if (!(r6 === r2)) { block = 607; continue; }
          case 572:
            r2 = {kind: "diagnostic", id: null, reason: null};
            r2.id = r5;
            r4 = r4.reason;
            r2.reason = r4;
            r13 = r2;
            r12 = r3;
            r3 = H.spread(r13, r12);
            return r2;
          case 607:
            return r1;
          case 609:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F12281 · subagentErrorText
  function make12281(env) {
    return H.capture(function subagentErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[1];
            r1 = void 0;
            if (!(r5 === r1)) { block = 16; continue; }
            r3 = env;
            r5 = r3[2];
          case 16:
            r4 = arg1;
            r0 = null;
            r2 = r4 == r0;
            r7 = void 0;
            if (r2) { block = 35; continue; }
            r7 = r4.code;
          case 35:
            r2 = r4 == r0;
            r3 = void 0;
            if (r2) { block = 49; continue; }
            r3 = r4.message;
          case 49:
            if (!(typeof r3 === "string")) { block = 60; continue; }
            if (r3) { block = 69; continue; }
          case 60:
            r6 = "misc.subagent.error.unknown";
            r3 = Reflect.apply(r5, r1, [r6]);
          case 69:
            r6 = "bad-request";
            if (r7 === r6) { block = 186; continue; }
            r6 = "unauthorized";
            if (r7 === r6) { block = 175; continue; }
            r0 = r4 == r0;
            r6 = void 0;
            if (r0) { block = 103; continue; }
            r6 = r4.code;
          case 103:
            r4 = "http-404";
            r0 = r6 === r4;
            if (r0) { block = 126; continue; }
            r4 = "not-found";
            r0 = r6 === r4;
          case 126:
            if (r0) { block = 139; continue; }
            r4 = "host-unsupported";
            r0 = r6 === r4;
          case 139:
            if (r0) { block = 164; continue; }
            r6 = {message: null};
            r6.message = r3;
            r4 = "misc.subagent.error.readFailed";
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            return r4;
          case 164:
            r4 = "misc.subagent.error.noRoute";
            r4 = Reflect.apply(r5, r1, [r4]);
            return r4;
          case 175:
            r4 = "misc.subagent.error.unauthorized";
            r4 = Reflect.apply(r5, r1, [r4]);
            return r4;
          case 186:
            r4 = {message: null};
            r4.message = r3;
            r3 = "misc.subagent.error.readBadRequest";
            r3 = Reflect.apply(r5, r1, [r3, r4]);
            return r3;
        }
      }
    }, env);
  }

  // F12282 · subagentRouteMissing
  function make12282(env) {
    return H.capture(function subagentRouteMissing(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.code;
      }
      r2 = "http-404";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "not-found";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "host-unsupported";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12283 · sourceSubagentText
  function make12283(env) {
    return H.capture(function sourceSubagentText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = {};
      const value6 = value2[1];
      const value7 = value(value6);
      const get_SOURCE_LANGUAGE = value7.SOURCE_LANGUAGE;
      const value8 = {};
      const value9 = value2[2];
      const value10 = value(value9);
      const get_MESSAGES = value10.MESSAGES;
      const value11 = value2[1];
      const value12 = value(value11);
      const get_SOURCE_LANGUAGE2 = value12.SOURCE_LANGUAGE;
      const value13 = get_MESSAGES[get_SOURCE_LANGUAGE2];
      H.spread(value8, value13);
      const value14 = value2[3];
      const value15 = value(value14);
      const get_MESSAGES2 = value15.MESSAGES;
      const value16 = value2[1];
      const value17 = value(value16);
      const get_SOURCE_LANGUAGE3 = value17.SOURCE_LANGUAGE;
      const value18 = get_MESSAGES2[get_SOURCE_LANGUAGE3];
      H.spread(value8, value18);
      H.own(value5, get_SOURCE_LANGUAGE, value8, true);
      const value19 = value2[1];
      const value20 = value(value19);
      const get_SOURCE_LANGUAGE4 = value20.SOURCE_LANGUAGE;
      return get_translate(value5, get_SOURCE_LANGUAGE4, arg1, arg2);
    }, env);
  }

  // F12284 · subagentDockTitle
  function make12284(env) {
    return H.capture(function subagentDockTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.dockTitle";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12285 · subagentReadonlyTitle
  function make12285(env) {
    return H.capture(function subagentReadonlyTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.readonly.title";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12286 · subagentReadonlyBody
  function make12286(env) {
    return H.capture(function subagentReadonlyBody() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.readonly.body";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12287 · subagentOneshotTitle
  function make12287(env) {
    return H.capture(function subagentOneshotTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.oneshot.title";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12288 · subagentOneshotBody
  function make12288(env) {
    return H.capture(function subagentOneshotBody() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.oneshot.body";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12289 · subagentUnknownBody
  function make12289(env) {
    return H.capture(function subagentUnknownBody() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.unknown.body";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12290 · subagentEmptyHint
  function make12290(env) {
    return H.capture(function subagentEmptyHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.empty";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12291 · subagentModelLabel
  function make12291(env) {
    return H.capture(function subagentModelLabel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.subagent.modelLabel";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F23648
  function make23648(env) {
    return H.capture(function fn23648(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F23649
  function make23649(env) {
    return H.capture(function fn23649(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "child";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.activity;
        r2 = "running";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F23650
  function make23650(env) {
    return H.capture(function fn23650(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "child";
    }, env);
  }

  // F23651
  function make23651(env) {
    return H.capture(function fn23651(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = env;
      r0 = r0[0];
      r2 = r0[r3];
      r1 = "";
      if (!(!(typeof r2 === "string"))) {
        r0 = r2.trim;
        r1 = Reflect.apply(r0, r2, []);
      }
      if (!(r1)) {
        r0 = [];
      } else {
        r2 = [];
        r2[0] = r3;
        r2[1] = r1;
        r1 = [];
        r1[0] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make1781(void 0);
};
