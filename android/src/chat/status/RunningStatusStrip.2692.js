// Metro 2692 · RunningStatusStrip
module.exports = function(H) {
  // F2693
  function make2693(env) {
    return H.capture(function module2692(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make17958(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[5];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[6];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[7];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const get_default6 = value4.default;
      const get_memo = get_default6.memo;
      const fn_RunningStatusStrip = make17959(scope);
      const value19 = Reflect.apply(get_memo, get_default6, [fn_RunningStatusStrip]);
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {strip: null, waitRow: null, waitText: null, divider: null};
      const value21 = {flexDirection: "column", alignSelf: "stretch", minWidth: 0};
      value20.strip = value21;
      const value22 = {flexDirection: "row", alignItems: "center", gap: 6, minWidth: 0, paddingHorizontal: 2, flexWrap: "wrap"};
      value20.waitRow = value22;
      const value23 = {fontSize: 12, lineHeight: 22};
      value20.waitText = value23;
      const value24 = {height: null, marginTop: 8, marginBottom: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value24.height = get_hairlineWidth;
      value20.divider = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[9] = value25;
      exports.default = value19;
      return void 0;
    }, env);
  }

  // F17958 · _temp
  function make17958(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_foregroundNow = value4.foregroundNow;
      return get_foregroundNow();
    }, env);
  }

  // F17959 · RunningStatusStrip
  function make17959(env) {
    return H.capture(function RunningStatusStrip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r44 = env;
            r50 = H.scope(env);
            r9 = arg1;
            r37 = r44[0];
            r36 = r44[1];
            r8 = r36[8];
            r2 = void 0;
            r8 = Reflect.apply(r37, r2, [r8]);
            r8 = r8.c;
            r0 = 111;
            r10 = Reflect.apply(r8, r2, [r0]);
            r8 = r9.running;
            r50[0] = r8;
            r17 = require('../turnClock').useChatStart(r44[2].default, arg1);
            r50[1] = r17;
            r12 = r9.covered;
            r14 = r9.steps;
            r22 = r9.processExpanded;
            r23 = r9.onToggleProcess;
            r34 = r9.api;
            r19 = r9.sessionId;
            r50[2] = r19;
            r30 = r9.deviceId;
            r50[3] = r30;
            r25 = r9.linkDown;
            r50[4] = r25;
            r35 = r9.address;
            r29 = r9.divider;
            r11 = r9.awaiting;
            r28 = r9.facts;
            r9 = r9.instant;
            r31 = false;
            if (r12 === r2) { block = 156; continue; }
            r31 = r12;
          case 156:
            r5 = null;
            r15 = null;
            if (r11 === r2) { block = 167; continue; }
            r15 = r11;
          case 167:
            r50[5] = r15;
            r26 = false;
            if (r9 === r2) { block = 180; continue; }
            r26 = r9;
          case 180:
            r9 = r36[9];
            r9 = Reflect.apply(r37, r2, [r9]);
            r9 = r9.useT;
            r13 = Reflect.apply(r9, r2, []);
            r50[6] = r13;
            r9 = r10[0];
            if (!(r9 === r19)) { block = 220; continue; }
            r20 = r10[1];
            r18 = r10[2];
            block = 256; continue;
          case 220:
            r9 = make28457(r50);
            r11 = make28458(r50);
            r0 = 0;
            r10[r0] = r19;
            r0 = 1;
            r10[r0] = r9;
            r0 = 2;
            r10[r0] = r11;
            r18 = r11;
            r20 = r9;
          case 256:
            r9 = r44[2];
            r16 = r9.default;
            r12 = r16.useSyncExternalStore;
            r11 = r36[10];
            r11 = Reflect.apply(r37, r2, [r11]);
            r11 = r11.subscribeStreamDrafts;
            r12 = Reflect.apply(r12, r16, [r11, r20, r18]);
            r11 = r10[3];
            if (!(r11 === r14)) { block = 307; continue; }
            r16 = r10[4];
            block = 335; continue;
          case 307:
            r11 = r14;
            if (!(r14 == r5)) { block = 318; continue; }
            r11 = [];
          case 318:
            r0 = 3;
            r10[r0] = r14;
            r0 = 4;
            r10[r0] = r11;
            r16 = r11;
          case 335:
            r11 = r10[5];
            if (!(r11 === r16)) { block = 357; continue; }
            r11 = r10[6];
            if (!(r11 === r12)) { block = 357; continue; }
            r27 = r10[7];
            block = 402; continue;
          case 357:
            r11 = r36[11];
            r11 = Reflect.apply(r37, r2, [r11]);
            r11 = r11.streamExecution;
            r11 = Reflect.apply(r11, r2, [r16, r12]);
            r0 = 5;
            r10[r0] = r16;
            r0 = 6;
            r10[r0] = r12;
            r0 = 7;
            r10[r0] = r11;
            r27 = r11;
          case 402:
            r16 = r27.toolAction;
            r11 = r10[8];
            if (!(r11 === r16)) { block = 430; continue; }
            r11 = r10[9];
            if (!(r11 === r13)) { block = 430; continue; }
            r12 = r10[10];
            block = 486; continue;
          case 430:
            r11 = "";
            if (!r16) { block = 462; continue; }
            r18 = r36[12];
            r18 = Reflect.apply(r37, r2, [r18]);
            r18 = r18.toolActionLabelKey;
            r18 = Reflect.apply(r18, r2, [r16]);
            r11 = Reflect.apply(r13, r2, [r18]);
          case 462:
            r0 = 8;
            r10[r0] = r16;
            r0 = 9;
            r10[r0] = r13;
            r0 = 10;
            r10[r0] = r11;
            r12 = r11;
          case 486:
            r11 = r36[13];
            r11 = Reflect.apply(r37, r2, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r2, []);
            r32 = r11.colors;
            r11 = H.pilot.codeexAppearance;
            r32 = Reflect.apply(r11, r2, [r32]);
            r11 = r10[11];
            if (!(r11 === r30)) { block = 549; continue; }
            r11 = r10[12];
            if (!(r11 === r19)) { block = 549; continue; }
            r21 = r10[13];
            r20 = r10[14];
            r18 = r10[15];
            block = 608; continue;
          case 549:
            r24 = make28459(r50);
            r11 = make28460(r50);
            r16 = make28461(r50);
            r0 = 11;
            r10[r0] = r30;
            r0 = 12;
            r10[r0] = r19;
            r0 = 13;
            r10[r0] = r11;
            r0 = 14;
            r10[r0] = r16;
            r0 = 15;
            r10[r0] = r24;
            r18 = r24;
            r20 = r16;
            r21 = r11;
          case 608:
            r16 = r9.default;
            r11 = r16.useSyncExternalStore;
            r16 = Reflect.apply(r11, r16, [r18, r21, r20]);
            r50[7] = r16;
            r11 = r36[15];
            r11 = Reflect.apply(r37, r2, [r11]);
            r20 = r11.useRetryFeedback;
            r18 = globalThis;
            r11 = H.globalValue("HermesInternal");
            r21 = r11.concat;
            r11 = ":";
            r38 = "";
            r11 = Reflect.apply(r21, r38, [r30, r11, r19]);
            r11 = Reflect.apply(r20, r2, [r11]);
            r21 = r11.pending;
            r50[8] = r21;
            r33 = r11.begin;
            r50[9] = r33;
            r43 = r11.finish;
            r50[10] = r43;
            r40 = r11.cancel;
            r50[11] = r40;
            r20 = r9.default;
            r11 = r20.useRef;
            r0 = 0;
            r11 = Reflect.apply(r11, r20, [r0]);
            r50[12] = r11;
            r20 = r9.default;
            r11 = r20.useRef;
            r11 = Reflect.apply(r11, r20, [r0]);
            r50[13] = r11;
            r11 = r10[16];
            if (!(r11 === r40)) { block = 829; continue; }
            r11 = r10[17];
            if (!(r11 === r43)) { block = 829; continue; }
            r11 = r10[18];
            if (!(r11 === r25)) { block = 829; continue; }
            r11 = r10[19];
            if (!(r11 === r21)) { block = 829; continue; }
            r11 = r10[20];
            if (!(r11 === r8)) { block = 829; continue; }
            r20 = r10[21];
            r11 = r16.lastFrameAt;
            if (!(r20 === r11)) { block = 829; continue; }
            r11 = r10[22];
            if (!(r11 === r13)) { block = 829; continue; }
            r39 = r10[23];
            r24 = r10[24];
            block = 947; continue;
          case 829:
            r11 = make28462(r50);
            r41 = r16.lastFrameAt;
            r20 = [];
            r20[0] = r41;
            r20[1] = r21;
            r20[2] = r25;
            r20[3] = r8;
            r20[4] = r43;
            r20[5] = r40;
            r20[6] = r13;
            r1 = 16;
            r10[r1] = r40;
            r1 = 17;
            r10[r1] = r43;
            r1 = 18;
            r10[r1] = r25;
            r1 = 19;
            r10[r1] = r21;
            r1 = 20;
            r10[r1] = r8;
            r40 = r16.lastFrameAt;
            r1 = 21;
            r10[r1] = r40;
            r1 = 22;
            r10[r1] = r13;
            r1 = 23;
            r10[r1] = r11;
            r1 = 24;
            r10[r1] = r20;
            r24 = r20;
            r39 = r11;
          case 947:
            r20 = r9.default;
            r11 = r20.useEffect;
            r11 = Reflect.apply(r11, r20, [r39, r24]);
            r24 = r9.default;
            r20 = r24.useState;
            r11 = r44[10];
            r20 = Reflect.apply(r20, r24, [r11]);
            r39 = r20;
            r11 = H.begin(r39);
            r20 = r39;
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r24 = r11;
            r6 = r24 === r2;
            r24 = void 0;
            if (r6) { block = 1010; continue; }
            r24 = r20;
          case 1010:
            r50[14] = r24;
            r20 = void 0;
            if (r6) { block = 1044; continue; }
            step = H.next(r11); if (step) { r39 = step.value; } else { r11 = r39 = void 0; };
            r40 = r11;
            r4 = r40 === r2;
            r20 = void 0;
            r6 = r4;
            if (r4) { block = 1044; continue; }
            r20 = r39;
            r6 = r4;
          case 1044:
            r50[15] = r20;
            if (r6) { block = 1054; continue; }
            H.close(r11, false);
          case 1054:
            r11 = r10[25];
            if (!(r11 === r30)) { block = 1076; continue; }
            r41 = r10[26];
            r40 = r10[27];
            r39 = r10[28];
            block = 1128; continue;
          case 1076:
            r11 = make28463(r50);
            r20 = make28464(r50);
            r42 = make28465(r50);
            r1 = 25;
            r10[r1] = r30;
            r1 = 26;
            r10[r1] = r11;
            r1 = 27;
            r10[r1] = r20;
            r1 = 28;
            r10[r1] = r42;
            r39 = r42;
            r40 = r20;
            r41 = r11;
          case 1128:
            r20 = r9.default;
            r11 = r20.useSyncExternalStore;
            r20 = Reflect.apply(r11, r20, [r41, r40, r39]);
            r11 = r36[17];
            r11 = Reflect.apply(r37, r2, [r11]);
            r11 = r11.useChatPageLive;
            r42 = Reflect.apply(r11, r2, []);
            r50[16] = r42;
            r11 = r36[18];
            r11 = Reflect.apply(r37, r2, [r11]);
            r11 = r11.useStreamFrozen;
            r45 = Reflect.apply(r11, r2, []);
            r50[17] = r45;
            r11 = r10[29];
            if (!(r11 === r45)) { block = 1226; continue; }
            r11 = r10[30];
            if (!(r11 === r42)) { block = 1226; continue; }
            r11 = r10[31];
            if (!(r11 === r8)) { block = 1226; continue; }
            r41 = r10[32];
            r40 = r10[33];
            block = 1288; continue;
          case 1226:
            r11 = make28466(r50);
            r39 = [];
            r39[0] = r8;
            r39[1] = r45;
            r39[2] = r42;
            r1 = 29;
            r10[r1] = r45;
            r1 = 30;
            r10[r1] = r42;
            r1 = 31;
            r10[r1] = r8;
            r1 = 32;
            r10[r1] = r11;
            r1 = 33;
            r10[r1] = r39;
            r40 = r39;
            r41 = r11;
          case 1288:
            r39 = r9.default;
            r11 = r39.useEffect;
            r11 = Reflect.apply(r11, r39, [r41, r40]);
            r39 = r9.default;
            r11 = r39.useRef;
            r6 = true;
            r11 = Reflect.apply(r11, r39, [r6]);
            r50[18] = r11;
            r11 = r10[34];
            if (!(r11 === r42)) { block = 1343; continue; }
            r41 = r10[35];
            r40 = r10[36];
            block = 1383; continue;
          case 1343:
            r11 = make28467(r50);
            r39 = [];
            r39[0] = r42;
            r1 = 34;
            r10[r1] = r42;
            r1 = 35;
            r10[r1] = r11;
            r1 = 36;
            r10[r1] = r39;
            r40 = r39;
            r41 = r11;
          case 1383:
            r39 = r9.default;
            r11 = r39.useEffect;
            r11 = Reflect.apply(r11, r39, [r41, r40]);
            r11 = r10[37];
            if (!(r11 === r43)) { block = 1447; continue; }
            r11 = r10[38];
            if (!(r11 === r24)) { block = 1447; continue; }
            r11 = r10[39];
            if (!(r11 === r21)) { block = 1447; continue; }
            r39 = r10[40];
            r11 = r16.lastFrameAt;
            if (!(r39 === r11)) { block = 1447; continue; }
            r41 = r10[41];
            r40 = r10[42];
            block = 1532; continue;
          case 1447:
            r11 = make28468(r50);
            r39 = [];
            r39[0] = r24;
            r39[1] = r21;
            r45 = r16.lastFrameAt;
            r39[2] = r45;
            r39[3] = r43;
            r1 = 37;
            r10[r1] = r43;
            r1 = 38;
            r10[r1] = r24;
            r1 = 39;
            r10[r1] = r21;
            r43 = r16.lastFrameAt;
            r1 = 40;
            r10[r1] = r43;
            r1 = 41;
            r10[r1] = r11;
            r1 = 42;
            r10[r1] = r39;
            r40 = r39;
            r41 = r11;
          case 1532:
            r39 = r9.default;
            r11 = r39.useEffect;
            r11 = Reflect.apply(r11, r39, [r41, r40]);
            r11 = r16.lastFrameAt;
            if (r11 > r0) { block = 1566; continue; }
            r11 = r16.turnStartedAt;
            block = 1572; continue;
          case 1566:
            r11 = r16.lastFrameAt;
          case 1572:
            r39 = H.pilot.codeexProgressTime;
            r11 = Reflect.apply(r39, r2, [r34, r19, r11]);
            r6 = r11 > r0;
            r41 = 0;
            if (!r6) { block = 1614; continue; }
            r40 = H.globalValue("Math");
            r39 = r40.max;
            r11 = r24 - r11;
            r41 = Reflect.apply(r39, r40, [r0, r11]);
          case 1614:
            r11 = r16.unconfirmed;
            r50[19] = r11;
            r4 = !r11;
            if (r11) { block = 1633; continue; }
            r4 = !r25;
          case 1633:
            if (!r4) { block = 1655; continue; }
            r39 = r36[14];
            r39 = Reflect.apply(r37, r2, [r39]);
            r39 = r39.STREAM_STALLED_MS;
            r4 = r41 >= r39;
          case 1655:
            r6 = r12 !== r38;
            r3 = r4;
            if (!r3) { block = 1668; continue; }
            r3 = !r6;
          case 1668:
            if (!r3) { block = 1680; continue; }
            r38 = r27.thinking;
            r3 = !r38;
          case 1680:
            r50[20] = r3;
            r39 = H.globalValue("Math");
            r38 = r39.max;
            r40 = H.globalValue("Math");
            r18 = r40.floor;
            r1 = 1000;
            r1 = r41 / r1;
            r18 = Reflect.apply(r18, r40, [r1]);
            r1 = 1;
            r18 = Reflect.apply(r38, r39, [r1, r18]);
            r38 = r10[43];
            if (!(r38 === r30)) { block = 1815; continue; }
            r38 = r10[44];
            if (!(r38 === r25)) { block = 1815; continue; }
            r38 = r10[45];
            if (!(r38 === r42)) { block = 1815; continue; }
            r38 = r10[46];
            if (!(r38 === r8)) { block = 1815; continue; }
            r38 = r10[47];
            if (!(r38 === r19)) { block = 1815; continue; }
            r38 = r10[48];
            if (!(r38 === r3)) { block = 1815; continue; }
            r38 = r10[49];
            if (!(r38 === r17)) { block = 1815; continue; }
            r38 = r10[50];
            if (!(r38 === r13)) { block = 1815; continue; }
            r38 = r10[51];
            if (!(r38 === r11)) { block = 1815; continue; }
            r41 = r10[52];
            r40 = r10[53];
            block = 1943; continue;
          case 1815:
            r38 = make28469(r50);
            r39 = [];
            r39[0] = r30;
            r39[1] = r19;
            r39[2] = r17;
            r39[3] = r8;
            r39[4] = r3;
            r39[5] = r11;
            r39[6] = r25;
            r39[7] = r42;
            r39[8] = r13;
            r1 = 43;
            r10[r1] = r30;
            r1 = 44;
            r10[r1] = r25;
            r1 = 45;
            r10[r1] = r42;
            r1 = 46;
            r10[r1] = r8;
            r1 = 47;
            r10[r1] = r19;
            r1 = 48;
            r10[r1] = r3;
            r1 = 49;
            r10[r1] = r17;
            r1 = 50;
            r10[r1] = r13;
            r1 = 51;
            r10[r1] = r11;
            r1 = 52;
            r10[r1] = r38;
            r1 = 53;
            r10[r1] = r39;
            r40 = r39;
            r41 = r38;
          case 1943:
            r39 = r9.default;
            r38 = r39.useEffect;
            r38 = Reflect.apply(r38, r39, [r41, r40]);
            r38 = r10[54];
            if (!(r38 === r30)) { block = 1985; continue; }
            r38 = r10[55];
            if (!(r38 === r19)) { block = 1985; continue; }
            r41 = r10[56];
            r40 = r10[57];
            block = 2036; continue;
          case 1985:
            r38 = make28470(r50);
            r39 = [];
            r39[0] = r30;
            r39[1] = r19;
            r1 = 54;
            r10[r1] = r30;
            r1 = 55;
            r10[r1] = r19;
            r1 = 56;
            r10[r1] = r38;
            r1 = 57;
            r10[r1] = r39;
            r40 = r39;
            r41 = r38;
          case 2036:
            r39 = r9.default;
            r38 = r39.useEffect;
            r38 = Reflect.apply(r38, r39, [r41, r40]);
            r38 = r10[58];
            if (!(r38 === r15)) { block = 2094; continue; }
            r38 = r10[59];
            if (!(r38 === r42)) { block = 2094; continue; }
            r38 = r10[60];
            if (!(r38 === r8)) { block = 2094; continue; }
            r38 = r10[61];
            if (!(r38 === r13)) { block = 2094; continue; }
            r40 = r10[62];
            r39 = r10[63];
            block = 2167; continue;
          case 2094:
            r38 = make28471(r50);
            r41 = [];
            r41[0] = r15;
            r41[1] = r8;
            r41[2] = r42;
            r41[3] = r13;
            r1 = 58;
            r10[r1] = r15;
            r1 = 59;
            r10[r1] = r42;
            r1 = 60;
            r10[r1] = r8;
            r1 = 61;
            r10[r1] = r13;
            r1 = 62;
            r10[r1] = r38;
            r1 = 63;
            r10[r1] = r41;
            r39 = r41;
            r40 = r38;
          case 2167:
            r38 = r9.default;
            r9 = r38.useEffect;
            r9 = Reflect.apply(r9, r38, [r40, r39]);
            if (r8) { block = 2277; continue; }
            if (r15) { block = 2191; continue; }
            return r5;
          case 2191:
            r8 = r10[64];
            if (!(r8 === r15)) { block = 2213; continue; }
            r8 = r10[65];
            if (!(r8 === r29)) { block = 2213; continue; }
            r8 = r10[66];
            block = 2275; continue;
          case 2213:
            r9 = r44[8];
            r39 = r9.jsx;
            r9 = r44[7];
            r38 = r9.default;
            r9 = {phase: null, divider: null};
            r9.phase = r15;
            r9.divider = r29;
            r9 = Reflect.apply(r39, r2, [r38, r9]);
            r1 = 64;
            r10[r1] = r15;
            r1 = 65;
            r10[r1] = r29;
            r1 = 66;
            r10[r1] = r9;
            r8 = r9;
          case 2275:
            return r8;
          case 2277:
            r3 = r14 == r5;
            r15 = void 0;
            if (r3) { block = 2291; continue; }
            r15 = r14.length;
          case 2291:
            if (!(r15 == r5)) { block = 2297; continue; }
            r15 = 0;
          case 2297:
            r8 = r10[67];
            if (!(r8 === r35)) { block = 2588; continue; }
            r8 = r10[68];
            if (!(r8 === r34)) { block = 2588; continue; }
            r8 = r10[69];
            if (!(r8 === r33)) { block = 2588; continue; }
            r8 = r10[70];
            if (!(r8 === r32)) { block = 2588; continue; }
            r8 = r10[71];
            if (!(r8 === r31)) { block = 2588; continue; }
            r8 = r10[72];
            if (!(r8 === r30)) { block = 2588; continue; }
            r8 = r10[73];
            if (!(r8 === r29)) { block = 2588; continue; }
            r9 = r10[74];
            r8 = r27.thinking;
            if (!(r9 === r8)) { block = 2588; continue; }
            r9 = r10[75];
            r3 = r28 == r5;
            r8 = void 0;
            if (r3) { block = 2410; continue; }
            r8 = r28.modelTrail;
          case 2410:
            if (!(r9 === r8)) { block = 2588; continue; }
            r8 = r10[76];
            if (!(r8 === r26)) { block = 2588; continue; }
            r8 = r10[77];
            if (!(r8 === r25)) { block = 2588; continue; }
            r8 = r10[78];
            if (!(r8 === r24)) { block = 2588; continue; }
            r8 = r10[79];
            if (!(r8 === r23)) { block = 2588; continue; }
            r8 = r10[80];
            if (!(r8 === r22)) { block = 2588; continue; }
            r8 = r10[81];
            if (!(r8 === r4)) { block = 2588; continue; }
            r8 = r10[82];
            if (!(r8 === r21)) { block = 2588; continue; }
            r8 = r10[83];
            if (!(r8 === r20)) { block = 2588; continue; }
            r8 = r10[84];
            if (!(r8 === r19)) { block = 2588; continue; }
            r8 = r10[85];
            if (!(r8 === r18)) { block = 2588; continue; }
            r8 = r10[86];
            if (!(r8 === r17)) { block = 2588; continue; }
            r9 = r10[87];
            r8 = r16.lastFrameAt;
            if (!(r9 === r8)) { block = 2588; continue; }
            r8 = r10[88];
            if (!(r8 === r15)) { block = 2588; continue; }
            r8 = r10[89];
            if (!(r8 === r14)) { block = 2588; continue; }
            r8 = r10[90];
            if (!(r8 === r13)) { block = 2588; continue; }
            r8 = r10[91];
            if (!(r8 === r12)) { block = 2588; continue; }
            r8 = r10[92];
            if (!(r8 === r6)) { block = 2588; continue; }
            r8 = r10[93];
            if (!(r8 === r11)) { block = 2588; continue; }
            r8 = r10[94];
            block = 4349; continue;
          case 2588:
            r52 = null;
            if (r25) { block = 2626; continue; }
            r9 = r36[16];
            r9 = Reflect.apply(r37, r2, [r9]);
            r9 = r9.routeSwitchLabel;
            r52 = Reflect.apply(r9, r2, [r20, r24]);
            r9 = H.pilot.codeexRunningSwitch;
            r52 = Reflect.apply(r9, r2, [r34, r19, r52]);
          case 2626:
            r3 = r15 > r0;
            r9 = r10[95];
            if (!(r9 === r14)) { block = 2644; continue; }
            r39 = r10[96];
            block = 2672; continue;
          case 2644:
            r9 = r14;
            if (!(r9 == r5)) { block = 2655; continue; }
            r9 = [];
          case 2655:
            r0 = 95;
            r10[r0] = r14;
            r0 = 96;
            r10[r0] = r9;
            r39 = r9;
          case 2672:
            r9 = r10[97];
            if (!(r9 === r35)) { block = 2726; continue; }
            r9 = r10[98];
            if (!(r9 === r34)) { block = 2726; continue; }
            r9 = r10[99];
            if (!(r9 === r23)) { block = 2726; continue; }
            r9 = r10[100];
            if (!(r9 === r22)) { block = 2726; continue; }
            r9 = r10[101];
            if (!(r9 === r19)) { block = 2726; continue; }
            r9 = r10[102];
            if (!(r9 === r39)) { block = 2726; continue; }
            r38 = r10[103];
            block = 2836; continue;
          case 2726:
            r9 = r44[8];
            r41 = r9.jsx;
            r9 = r44[5];
            r40 = r9.default;
            r9 = {steps: null, expanded: null, onToggle: null, api: null, sessionId: null, address: null};
            r9.steps = r39;
            r9.expanded = r22;
            r9.onToggle = r23;
            r9.api = r34;
            r9.sessionId = r19;
            r9.address = r35;
            r9 = Reflect.apply(r41, r2, [r40, r9]);
            r0 = 97;
            r10[r0] = r35;
            r0 = 98;
            r10[r0] = r34;
            r0 = 99;
            r10[r0] = r23;
            r0 = 100;
            r10[r0] = r22;
            r0 = 101;
            r10[r0] = r19;
            r0 = 102;
            r10[r0] = r39;
            r0 = 103;
            r10[r0] = r9;
            r38 = r9;
          case 2836:
            r9 = r10[104];
            if (!(r9 === r26)) { block = 2866; continue; }
            r9 = r10[105];
            if (!(r9 === r3)) { block = 2866; continue; }
            r9 = r10[106];
            if (!(r9 === r38)) { block = 2866; continue; }
            r40 = r10[107];
            block = 2949; continue;
          case 2866:
            r9 = r44[8];
            r41 = r9.jsx;
            r9 = r36[21];
            r9 = Reflect.apply(r37, r2, [r9]);
            r39 = r9.SpringFold;
            r9 = {open: null, instant: null, children: null};
            r9.open = r3;
            r9.instant = r26;
            r9.children = r38;
            r9 = Reflect.apply(r41, r2, [r39, r9]);
            r0 = 104;
            r10[r0] = r26;
            r0 = 105;
            r10[r0] = r3;
            r0 = 106;
            r10[r0] = r38;
            r0 = 107;
            r10[r0] = r9;
            r40 = r9;
          case 2949:
            r38 = r10[108];
            r3 = r28 == r5;
            r9 = void 0;
            if (r3) { block = 2968; continue; }
            r9 = r28.modelTrail;
          case 2968:
            if (!(r38 === r9)) { block = 2986; continue; }
            r9 = r10[109];
            if (!(r9 === r22)) { block = 2986; continue; }
            r39 = r10[110];
            block = 3085; continue;
          case 2986:
            r9 = null;
            if (!r22) { block = 3046; continue; }
            r38 = r44[8];
            r38 = r38.jsx;
            r36 = r36[22];
            r36 = Reflect.apply(r37, r2, [r36]);
            r37 = r36.TurnModelTrail;
            r3 = r28 == r5;
            r41 = void 0;
            if (r3) { block = 3030; continue; }
            r41 = r28.modelTrail;
          case 3030:
            r36 = {modelTrail: null};
            r36.modelTrail = r41;
            r9 = Reflect.apply(r38, r2, [r37, r36]);
          case 3046:
            r3 = r28 == r5;
            r36 = void 0;
            if (r3) { block = 3061; continue; }
            r36 = r28.modelTrail;
          case 3061:
            r0 = 108;
            r10[r0] = r36;
            r0 = 109;
            r10[r0] = r22;
            r0 = 110;
            r10[r0] = r9;
            r39 = r9;
          case 3085:
            r45 = r44[8];
            r37 = r45.jsxs;
            r43 = r44[3];
            r36 = r43.View;
            r9 = {style: null, children: null};
            r47 = r44[9];
            r38 = r47.strip;
            r9.style = r38;
            r38 = [];
            r38[0] = r40;
            r38[1] = r39;
            if (r11) { block = 3921; continue; }
            if (!r4) { block = 3632; continue; }
            r39 = r27.thinking;
            if (r39) { block = 3632; continue; }
            r41 = r45.jsxs;
            r40 = r43.View;
            r39 = {style: null, children: null};
            r42 = r47.strip;
            r39.style = r42;
            r46 = null;
            if (!r29) { block = 3249; continue; }
            r49 = r45.jsx;
            r48 = r43.View;
            r42 = {style: null};
            r53 = r47.divider;
            r51 = [];
            r51[0] = r53;
            r53 = {backgroundColor: null};
            r54 = r32.border;
            r53.backgroundColor = r54;
            r51[1] = r53;
            r42.style = r51;
            r46 = Reflect.apply(r49, r2, [r48, r42]);
          case 3249:
            r42 = [];
            r42[0] = r46;
            if (r6) { block = 3522; continue; }
            r49 = r45.jsxs;
            r48 = r43.Pressable;
            r46 = {accessibilityRole: "button", disabled: null, accessibilityState: null, onPress: null, style: null, children: null};
            r46.disabled = r21;
            r51 = {busy: null, disabled: null};
            r51.busy = r21;
            r51.disabled = r21;
            r46.accessibilityState = r51;
            r50 = make28472(r50);
            r46.onPress = r50;
            r50 = r47.waitRow;
            r46.style = r50;
            r54 = r45.jsx;
            r51 = r44[6];
            r53 = r51.default;
            r50 = {style: null, children: null};
            r56 = r47.waitText;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r32.textMuted;
            r56.color = r57;
            r55[1] = r56;
            r50.style = r55;
            r56 = {seconds: null};
            r56.seconds = r18;
            r55 = "chat.deepDiving.stalled";
            r55 = Reflect.apply(r13, r2, [r55, r56]);
            r50.children = r55;
            r53 = Reflect.apply(r54, r2, [r53, r50]);
            r50 = [];
            r50[0] = r53;
            r54 = r45.jsx;
            r53 = r51.default;
            r51 = {style: null, children: null};
            r56 = r47.waitText;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r32.deepDiving;
            r56.color = r57;
            r55[1] = r56;
            r51.style = r55;
            if (r21) { block = 3487; continue; }
            r55 = "chat.deepDiving.reconnect";
            r55 = Reflect.apply(r13, r2, [r55]);
            block = 3496; continue;
          case 3487:
            r56 = "common.retrying";
            r55 = Reflect.apply(r13, r2, [r56]);
          case 3496:
            r51.children = r55;
            r51 = Reflect.apply(r54, r2, [r53, r51]);
            r50[1] = r51;
            r46.children = r50;
            r46 = Reflect.apply(r49, r2, [r48, r46]);
            block = 3613; continue;
          case 3522:
            r50 = r45.jsx;
            r48 = r44[6];
            r49 = r48.default;
            r48 = {style: null, children: null};
            r53 = r47.waitText;
            r51 = [];
            r51[0] = r53;
            r53 = {color: null};
            r54 = r32.textMuted;
            r53.color = r54;
            r51[1] = r53;
            r48.style = r51;
            r53 = {action: null, seconds: null};
            r53.action = r12;
            r53.seconds = r18;
            r51 = "chat.deepDiving.running";
            r51 = Reflect.apply(r13, r2, [r51, r53]);
            r48.children = r51;
            r46 = Reflect.apply(r50, r2, [r49, r48]);
          case 3613:
            r42[1] = r46;
            r39.children = r42;
            r39 = Reflect.apply(r41, r2, [r40, r39]);
            block = 3916; continue;
          case 3632:
            if (r52) { block = 3699; continue; }
            r42 = r45.jsx;
            r40 = r44[4];
            r41 = r40.default;
            r46 = null;
            if (r31) { block = 3666; continue; }
            r40 = r17;
            if (!(r40 == r5)) { block = 3663; continue; }
            r40 = null;
          case 3663:
            r46 = r40;
          case 3666:
            r40 = {startAt: null, action: null, divider: null};
            r40.startAt = r46;
            r40.action = r12;
            r40.divider = r29;
            r40 = Reflect.apply(r42, r2, [r41, r40]);
            block = 3913; continue;
          case 3699:
            r46 = r45.jsxs;
            r42 = r43.View;
            r41 = {style: null, children: null};
            r48 = r47.strip;
            r41.style = r48;
            r49 = null;
            if (!r29) { block = 3789; continue; }
            r51 = r45.jsx;
            r50 = r43.View;
            r48 = {style: null};
            r54 = r47.divider;
            r53 = [];
            r53[0] = r54;
            r54 = {backgroundColor: null};
            r55 = r32.border;
            r54.backgroundColor = r55;
            r53[1] = r54;
            r48.style = r53;
            r49 = Reflect.apply(r51, r2, [r50, r48]);
          case 3789:
            r48 = [];
            r48[0] = r49;
            r51 = r45.jsx;
            r49 = r44[6];
            r50 = r49.default;
            r49 = {style: null, children: null};
            r54 = r47.waitText;
            r53 = [];
            r53[0] = r54;
            r54 = {color: null};
            r55 = r32.textMuted;
            r54.color = r55;
            r53[1] = r54;
            r49.style = r53;
            r53 = {attempt: null, total: null};
            r54 = r52.attempt;
            r53.attempt = r54;
            r52 = r52.total;
            r53.total = r52;
            r52 = "chat.deepDiving.switching";
            r52 = Reflect.apply(r13, r2, [r52, r53]);
            r49.children = r52;
            r49 = Reflect.apply(r51, r2, [r50, r49]);
            r48[1] = r49;
            r41.children = r48;
            r40 = Reflect.apply(r46, r2, [r42, r41]);
          case 3913:
            r39 = r40;
          case 3916:
            block = 4109; continue;
          case 3921:
            r42 = r45.jsxs;
            r41 = r43.View;
            r40 = {style: null, children: null};
            r46 = r47.strip;
            r40.style = r46;
            r46 = null;
            if (!r29) { block = 4011; continue; }
            r49 = r45.jsx;
            r48 = r43.View;
            r43 = {style: null};
            r51 = r47.divider;
            r50 = [];
            r50[0] = r51;
            r51 = {backgroundColor: null};
            r52 = r32.border;
            r51.backgroundColor = r52;
            r50[1] = r51;
            r43.style = r50;
            r46 = Reflect.apply(r49, r2, [r48, r43]);
          case 4011:
            r43 = [];
            r43[0] = r46;
            r46 = r45.jsx;
            r44 = r44[6];
            r45 = r44.default;
            r44 = {style: null, children: null};
            r48 = r47.waitText;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r49 = r32.textMuted;
            r48.color = r49;
            r47[1] = r48;
            r44.style = r47;
            r47 = "chat.deepDiving.unconfirmed";
            r47 = Reflect.apply(r13, r2, [r47]);
            r44.children = r47;
            r44 = Reflect.apply(r46, r2, [r45, r44]);
            r43[1] = r44;
            r40.children = r43;
            r39 = Reflect.apply(r42, r2, [r41, r40]);
          case 4109:
            r38[2] = r39;
            r9.children = r38;
            r9 = Reflect.apply(r37, r2, [r36, r9]);
            r0 = 67;
            r10[r0] = r35;
            r0 = 68;
            r10[r0] = r34;
            r0 = 69;
            r10[r0] = r33;
            r0 = 70;
            r10[r0] = r32;
            r0 = 71;
            r10[r0] = r31;
            r0 = 72;
            r10[r0] = r30;
            r0 = 73;
            r10[r0] = r29;
            r27 = r27.thinking;
            r0 = 74;
            r10[r0] = r27;
            r5 = r28 == r5;
            r27 = void 0;
            if (r5) { block = 4200; continue; }
            r27 = r28.modelTrail;
          case 4200:
            r0 = 75;
            r10[r0] = r27;
            r0 = 76;
            r10[r0] = r26;
            r0 = 77;
            r10[r0] = r25;
            r0 = 78;
            r10[r0] = r24;
            r0 = 79;
            r10[r0] = r23;
            r0 = 80;
            r10[r0] = r22;
            r0 = 81;
            r10[r0] = r4;
            r0 = 82;
            r10[r0] = r21;
            r0 = 83;
            r10[r0] = r20;
            r0 = 84;
            r10[r0] = r19;
            r0 = 85;
            r10[r0] = r18;
            r0 = 86;
            r10[r0] = r17;
            r16 = r16.lastFrameAt;
            r0 = 87;
            r10[r0] = r16;
            r0 = 88;
            r10[r0] = r15;
            r0 = 89;
            r10[r0] = r14;
            r0 = 90;
            r10[r0] = r13;
            r0 = 91;
            r10[r0] = r12;
            r0 = 92;
            r10[r0] = r6;
            r0 = 93;
            r10[r0] = r11;
            r0 = 94;
            r10[r0] = r9;
            r8 = r9;
          case 4349:
            return r8;
        }
      }
    }, env);
  }

  // F28457 · t4
  function make28457(env) {
    return H.capture(function t4() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_streamDraftToolCalls = value4.streamDraftToolCalls;
      const value5 = env[2];
      return get_streamDraftToolCalls(value5);
    }, env);
  }

  // F28458 · t5
  function make28458(env) {
    return H.capture(function t5() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_streamDraftToolCalls = value4.streamDraftToolCalls;
      const value5 = env[2];
      return get_streamDraftToolCalls(value5);
    }, env);
  }

  // F28459 · t9
  function make28459(env) {
    return H.capture(function t9(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_subscribeStreamStatus = value4.subscribeStreamStatus;
      const value5 = env[3];
      const value6 = env[2];
      return get_subscribeStreamStatus(value5, value6, arg1);
    }, env);
  }

  // F28460 · t10
  function make28460(env) {
    return H.capture(function t10() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_streamStatusOf = value4.streamStatusOf;
      const value5 = env[3];
      const value6 = env[2];
      return get_streamStatusOf(value5, value6);
    }, env);
  }

  // F28461 · t11
  function make28461(env) {
    return H.capture(function t11() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_streamStatusOf = value4.streamStatusOf;
      const value5 = env[3];
      const value6 = env[2];
      return get_streamStatusOf(value5, value6);
    }, env);
  }

  // F28462 · t12
  function make28462(env) {
    return H.capture(function t12() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[8];
            if (r3) { block = 14; continue; }
            r0 = void 0;
            return r0;
          case 14:
            r3 = r2[4];
            if (r3) { block = 92; continue; }
            r3 = r2[7];
            r4 = r3.lastFrameAt;
            r3 = r2[12];
            r3 = r3.current;
            if (r4 > r3) { block = 63; continue; }
            r3 = r2[0];
            if (r3) { block = 105; continue; }
            r3 = r2[11];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
            block = 105; continue;
          case 63:
            r4 = r2[10];
            r5 = r2[6];
            r3 = "common.retryRecovered";
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r0 = true;
            r3 = Reflect.apply(r4, r1, [r0, r3]);
            block = 105; continue;
          case 92:
            r2 = r2[10];
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 105:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28463 · t14
  function make28463(env) {
    return H.capture(function t14(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_subscribeRouteSwitch = value4.subscribeRouteSwitch;
      const value5 = env[3];
      return get_subscribeRouteSwitch(value5, arg1);
    }, env);
  }

  // F28464 · t15
  function make28464(env) {
    return H.capture(function t15() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_routeSwitchOf = value4.routeSwitchOf;
      const value5 = env[3];
      return get_routeSwitchOf(value5);
    }, env);
  }

  // F28465 · t16
  function make28465(env) {
    return H.capture(function t16() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_routeSwitchOf = value4.routeSwitchOf;
      const value5 = env[3];
      return get_routeSwitchOf(value5);
    }, env);
  }

  // F28466 · t17
  function make28466(env) {
    return H.capture(function t17() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[0];
      if (r2) {
        r2 = r3[17];
        if (!(r2)) {
          r2 = r3[16];
          if (r2) {
            r2 = H.scope(env);
            r4 = globalThis;
            r4 = H.globalValue("setInterval");
            r0 = 1000;
            r1 = void 0;
            r3 = make34812(r3);
            r3 = Reflect.apply(r4, r1, [r3, r0]);
            r2[0] = r3;
            r2 = make34813(r2);
            return r2;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28467 · t19
  function make28467(env) {
    return H.capture(function t19() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[18];
      r3 = r1.current;
      if (!(r3)) {
        r3 = r2[16];
        if (r3) {
          r3 = r2[15];
          r2 = env.p;
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[14];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.foregroundNow;
          r2 = Reflect.apply(r2, r0, []);
          r2 = Reflect.apply(r3, r0, [r2]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28468 · t21
  function make28468(env) {
    return H.capture(function t21() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[8];
      if (r3) {
        r4 = r2[14];
        r3 = r2[13];
        r3 = r3.current;
        r4 = r4 - r3;
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[14];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.STREAM_STALLED_MS;
        if (!(!(r4 >= r3))) {
          r3 = r2[7];
          r4 = r3.lastFrameAt;
          r3 = r2[12];
          r3 = r3.current;
          if (!(!(r4 <= r3))) {
            r2 = r2[10];
            r1 = false;
            r2 = Reflect.apply(r2, r0, [r1]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28469 · t23
  function make28469(env) {
    return H.capture(function t23() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r2 = env.p;
      r5 = r2[0];
      r3 = r2[1];
      r2 = r3[19];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r9 = r2.noteChatAnnounce;
      r8 = r4[3];
      r7 = r4[2];
      r6 = r4[1];
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = null;
      }
      r2 = {running: null, stalled: null, unconfirmed: null, linkDown: null};
      r10 = r4[0];
      r2.running = r10;
      r1 = r4[20];
      r2.stalled = r1;
      r10 = r4[19];
      r2.unconfirmed = r10;
      r10 = r4[4];
      r2.linkDown = r10;
      r15 = void 0;
      r14 = r8;
      r13 = r7;
      r12 = r6;
      r11 = r2;
      r2 = Reflect.apply(r9, r15, [r14, r13, r12, r11]);
      if (r2) {
        r6 = r4[16];
        if (r6) {
          r3 = r3[20];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.announceForScreenReader;
          r4 = r4[6];
          r2 = r2.key;
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r3, r0, [r2]);
        }
      }
      return r0;
    }, env);
  }

  // F28470 · t25
  function make28470(env) {
    return H.capture(function t25() {
      return make34814(env);
    }, env);
  }

  // F28471 · t27
  function make28471(env) {
    return H.capture(function t27() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r5 = r1[5];
      if (r5) {
        r2 = r1[0];
        if (!(r2)) {
          r2 = r1[16];
          if (r2) {
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[20];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.announceForScreenReader;
            r3 = r1[6];
            r1 = "chat.bubble.sentA11y";
            r4 = "sending";
            if (!(!(r5 === r4))) {
              r1 = "chat.bubble.sendingA11y";
            }
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28472 · onPress
  function make28472(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[9];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        return r0;
      }
      r3 = r1[12];
      r2 = r1[7];
      r2 = r2.lastFrameAt;
      r3.current = r2;
      r5 = r1[13];
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[14];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.foregroundNow;
      r4 = Reflect.apply(r4, r0, []);
      r5.current = r4;
      r2 = r2[14];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.requestStreamReconnect;
      r2 = r1[3];
      r1 = r1[2];
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F34812
  function make34812(env) {
    return H.capture(function fn34812() {
      const value = env[15];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[14];
      const value5 = value2(value4);
      const get_foregroundNow = value5.foregroundNow;
      const value6 = get_foregroundNow();
      return value(value6);
    }, env);
  }

  // F34813
  function make34813(env) {
    return H.capture(function fn34813() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      return global_clearInterval(value);
    }, env);
  }

  // F34814
  function make34814(env) {
    return H.capture(function fn34814() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_resetChatAnnounce = value4.resetChatAnnounce;
      const value5 = env[3];
      const value6 = env[2];
      return get_resetChatAnnounce(value5, value6);
    }, env);
  }

  return make2693(void 0);
};
