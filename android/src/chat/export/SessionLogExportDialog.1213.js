// Metro 1213 · SessionLogExportDialog
module.exports = function(H) {
  // F1214
  function make1214(env) {
    return H.capture(function module1213(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make9266(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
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
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {backdrop: null, card: null, title: null, message: null, contents: null, progressWrap: null, progressTrack: null, progressFill: null, statusRow: null, statusText: null, statusPercent: null, logBox: null, logScroll: null, logContent: null, logLine: null, switchRow: null, switchAction: null, actions: null, action: null};
      const value20 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value19.backdrop = value20;
      const value21 = {width: "100%", maxWidth: 360, maxHeight: "88%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12};
      value19.card = value21;
      const value22 = {fontSize: 16, fontWeight: "700", textAlign: "center"};
      value19.title = value22;
      const value23 = {fontSize: 13, lineHeight: 19, textAlign: "left", marginTop: 6};
      value19.message = value23;
      const value24 = {fontSize: 11, lineHeight: 16, textAlign: "left", marginTop: 4};
      value19.contents = value24;
      const value25 = {marginTop: 16};
      value19.progressWrap = value25;
      const value26 = {height: 8, borderRadius: 4, overflow: "hidden"};
      value19.progressTrack = value26;
      const value27 = {height: 8, borderRadius: 4};
      value19.progressFill = value27;
      const value28 = {flexDirection: "row", alignItems: "flex-start", gap: 8, marginTop: 8};
      value19.statusRow = value28;
      const value29 = {flex: 1, fontSize: 12, lineHeight: 17};
      value19.statusText = value29;
      const value30 = {fontSize: 12, fontVariant: null};
      const value31 = ["tabular-nums"];
      value30.fontVariant = value31;
      value19.statusPercent = value30;
      const value32 = {marginTop: 12, borderRadius: 10, borderWidth: null, overflow: "hidden", flexShrink: 1};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value32.borderWidth = get_hairlineWidth;
      value19.logBox = value32;
      const value33 = {maxHeight: 124, minHeight: 64};
      value19.logScroll = value33;
      const value34 = {paddingHorizontal: 12, paddingVertical: 10, gap: 4};
      value19.logContent = value34;
      const value35 = {fontSize: 11, lineHeight: 16, fontFamily: null};
      const value36 = dependencies[22];
      const imported13 = metroRequire(value36);
      const get_monoFamilyFor = imported13.monoFamilyFor;
      const value37 = get_monoFamilyFor("android", "monospace");
      value35.fontFamily = value37;
      value19.logLine = value35;
      const value38 = {marginTop: 14, alignItems: "center"};
      value19.switchRow = value38;
      const value39 = {minWidth: 0};
      value19.switchAction = value39;
      const value40 = {flexDirection: "row", justifyContent: "flex-end", gap: 8, marginTop: 18};
      value19.actions = value40;
      const value41 = {minWidth: 76};
      value19.action = value41;
      const value42 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[9] = value42;
      return void 0;
    }, env);
  }

  // F9266 · SessionLogExportDialog
  function make9266(env) {
    return H.capture(function SessionLogExportDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = env;
            r29 = H.scope(env);
            r9 = arg1;
            r21 = r9.visible;
            r29[0] = r21;
            r18 = r9.sessionId;
            r29[1] = r18;
            r20 = r9.target;
            r29[2] = r20;
            r38 = r9.sourceContext;
            r29[3] = r38;
            r36 = r9.imageContext;
            r29[4] = r36;
            r22 = r9.fetchPage;
            r29[5] = r22;
            r26 = r9.sessionTitle;
            r39 = r9.provenance;
            r17 = r9.onSaved;
            r29[6] = r17;
            r35 = r9.onClose;
            r3 = void 0;
            r29[7] = r3;
            r29[8] = r3;
            r29[9] = r3;
            r29[10] = r3;
            r29[11] = r3;
            r29[12] = r3;
            r29[13] = r3;
            r29[14] = r3;
            r29[15] = r3;
            r29[16] = r3;
            r29[17] = r3;
            r29[18] = r3;
            r29[19] = r3;
            r29[20] = r3;
            r29[21] = r3;
            r29[22] = r3;
            r29[23] = r3;
            r29[24] = r3;
            r29[25] = r3;
            r29[26] = r3;
            r29[27] = r3;
            r29[28] = r3;
            r29[29] = r3;
            r29[30] = r3;
            r29[31] = r3;
            r29[32] = r3;
            r29[33] = r3;
            r29[34] = r3;
            r29[35] = r3;
            r29[36] = r3;
            r33 = r23[0];
            r24 = r23[1];
            r9 = r24[9];
            r9 = Reflect.apply(r33, r3, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r3, []);
            r37 = r9.colors;
            r29[7] = r37;
            r9 = r24[10];
            r9 = Reflect.apply(r33, r3, [r9]);
            r9 = r9.useT;
            r31 = Reflect.apply(r9, r3, []);
            r29[8] = r31;
            r9 = r24[11];
            r9 = Reflect.apply(r33, r3, [r9]);
            r9 = r9.useRetryFeedback;
            r9 = Reflect.apply(r9, r3, [r18]);
            r30 = r9.pending;
            r10 = r9.begin;
            r29[9] = r10;
            r15 = r9.finish;
            r29[10] = r15;
            r14 = r23[3];
            r11 = r14.useMemo;
            r10 = [];
            r10[0] = r18;
            r9 = make21920(r29);
            r9 = Reflect.apply(r11, r3, [r9, r10]);
            r29[11] = r9;
            r11 = r14.useMemo;
            r10 = [];
            r10[0] = r9;
            r10[1] = r31;
            r9 = make21921(r29);
            r10 = Reflect.apply(r11, r3, [r9, r10]);
            r29[12] = r10;
            r9 = r10.length;
            r0 = 1;
            r2 = r9 - r0;
            r29[13] = r2;
            r12 = r14.useMemo;
            r11 = [];
            r11[0] = r31;
            r9 = make21922(r29);
            r16 = Reflect.apply(r12, r3, [r9, r11]);
            r29[14] = r16;
            r9 = r24[14];
            r9 = Reflect.apply(r33, r3, [r9]);
            r9 = r9.canSaveLocalFiles;
            r32 = Reflect.apply(r9, r3, []);
            r9 = r14.useState;
            r1 = 0;
            r11 = Reflect.apply(r9, r3, [r1]);
            r12 = r11;
            r9 = H.begin(r12);
            r11 = r12;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r13 = r9;
            r4 = r13 === r3;
            r28 = void 0;
            if (r4) { block = 485; continue; }
            r28 = r11;
          case 485:
            r11 = void 0;
            if (r4) { block = 515; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r5 = r13 === r3;
            r11 = void 0;
            r4 = r5;
            if (r5) { block = 515; continue; }
            r11 = r12;
            r4 = r5;
          case 515:
            r29[15] = r11;
            if (r4) { block = 525; continue; }
            H.close(r9, false);
          case 525:
            r9 = r14.useState;
            r11 = "log";
            r9 = Reflect.apply(r9, r3, [r11]);
            r19 = r9;
            r12 = H.begin(r19);
            r9 = r19;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r9 = r12;
            r4 = r9 === r3;
            r9 = void 0;
            if (r4) { block = 567; continue; }
            r9 = r13;
          case 567:
            r29[16] = r9;
            r13 = void 0;
            if (r4) { block = 601; continue; }
            step = H.next(r12); if (step) { r19 = step.value; } else { r12 = r19 = void 0; };
            r25 = r12;
            r5 = r25 === r3;
            r13 = void 0;
            r4 = r5;
            if (r5) { block = 601; continue; }
            r13 = r19;
            r4 = r5;
          case 601:
            r29[17] = r13;
            if (r4) { block = 611; continue; }
            H.close(r12, false);
          case 611:
            r12 = r14.useState;
            r7 = null;
            r13 = Reflect.apply(r12, r3, [r7]);
            r25 = r13;
            r12 = H.begin(r25);
            r13 = r25;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r19 = void 0;
            if (r4) { block = 651; continue; }
            r19 = r13;
          case 651:
            r29[18] = r19;
            r13 = void 0;
            if (r4) { block = 685; continue; }
            step = H.next(r12); if (step) { r25 = step.value; } else { r12 = r25 = void 0; };
            r27 = r12;
            r5 = r27 === r3;
            r13 = void 0;
            r4 = r5;
            if (r5) { block = 685; continue; }
            r13 = r25;
            r4 = r5;
          case 685:
            r29[19] = r13;
            if (r4) { block = 695; continue; }
            H.close(r12, false);
          case 695:
            r13 = r14.useState;
            r12 = "running";
            r13 = Reflect.apply(r13, r3, [r12]);
            r25 = r13;
            r12 = H.begin(r25);
            r13 = r25;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r27 = r12;
            r4 = r27 === r3;
            r34 = void 0;
            if (r4) { block = 737; continue; }
            r34 = r13;
          case 737:
            r29[20] = r34;
            r13 = void 0;
            if (r4) { block = 771; continue; }
            step = H.next(r12); if (step) { r25 = step.value; } else { r12 = r25 = void 0; };
            r27 = r12;
            r5 = r27 === r3;
            r13 = void 0;
            r4 = r5;
            if (r5) { block = 771; continue; }
            r13 = r25;
            r4 = r5;
          case 771:
            r29[21] = r13;
            if (r4) { block = 781; continue; }
            H.close(r12, false);
          case 781:
            r12 = r14.useState;
            r12 = Reflect.apply(r12, r3, [r1]);
            r27 = r12;
            r13 = H.begin(r27);
            r12 = r27;
            step = H.next(r13); if (step) { r25 = step.value; } else { r13 = r25 = void 0; };
            r12 = r13;
            r4 = r12 === r3;
            r12 = void 0;
            if (r4) { block = 819; continue; }
            r12 = r25;
          case 819:
            r29[22] = r12;
            r25 = void 0;
            if (r4) { block = 853; continue; }
            step = H.next(r13); if (step) { r27 = step.value; } else { r13 = r27 = void 0; };
            r40 = r13;
            r5 = r40 === r3;
            r25 = void 0;
            r4 = r5;
            if (r5) { block = 853; continue; }
            r25 = r27;
            r4 = r5;
          case 853:
            r29[23] = r25;
            if (r4) { block = 863; continue; }
            H.close(r13, false);
          case 863:
            r25 = r14.useState;
            r13 = [];
            r25 = Reflect.apply(r25, r3, [r13]);
            r27 = r25;
            r13 = H.begin(r27);
            r25 = r27;
            step = H.next(r13); if (step) { r25 = step.value; } else { r13 = r25 = void 0; };
            r40 = r13;
            r4 = r40 === r3;
            r40 = void 0;
            if (r4) { block = 905; continue; }
            r40 = r25;
          case 905:
            r29[24] = r40;
            r25 = void 0;
            if (r4) { block = 939; continue; }
            step = H.next(r13); if (step) { r27 = step.value; } else { r13 = r27 = void 0; };
            r41 = r13;
            r5 = r41 === r3;
            r25 = void 0;
            r4 = r5;
            if (r5) { block = 939; continue; }
            r25 = r27;
            r4 = r5;
          case 939:
            r29[25] = r25;
            if (r4) { block = 949; continue; }
            H.close(r13, false);
          case 949:
            r13 = r14.useState;
            r13 = Reflect.apply(r13, r3, [r7]);
            r41 = r13;
            r25 = H.begin(r41);
            r13 = r41;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r13 = r25;
            r4 = r13 === r3;
            r13 = void 0;
            if (r4) { block = 987; continue; }
            r13 = r27;
          case 987:
            r29[26] = r13;
            r27 = void 0;
            if (r4) { block = 1021; continue; }
            step = H.next(r25); if (step) { r41 = step.value; } else { r25 = r41 = void 0; };
            r42 = r25;
            r5 = r42 === r3;
            r27 = void 0;
            r4 = r5;
            if (r5) { block = 1021; continue; }
            r27 = r41;
            r4 = r5;
          case 1021:
            r29[27] = r27;
            if (r4) { block = 1031; continue; }
            H.close(r25, false);
          case 1031:
            r25 = r14.useState;
            r50 = "";
            r27 = Reflect.apply(r25, r3, [r50]);
            r41 = r27;
            r25 = H.begin(r41);
            r27 = r41;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r42 = r25;
            r4 = r42 === r3;
            r45 = void 0;
            if (r4) { block = 1073; continue; }
            r45 = r27;
          case 1073:
            r27 = void 0;
            if (r4) { block = 1103; continue; }
            step = H.next(r25); if (step) { r41 = step.value; } else { r25 = r41 = void 0; };
            r42 = r25;
            r5 = r42 === r3;
            r27 = void 0;
            r4 = r5;
            if (r5) { block = 1103; continue; }
            r27 = r41;
            r4 = r5;
          case 1103:
            r29[28] = r27;
            if (r4) { block = 1113; continue; }
            H.close(r25, false);
          case 1113:
            r25 = r14.useState;
            r4 = false;
            r25 = Reflect.apply(r25, r3, [r4]);
            r42 = r25;
            r27 = H.begin(r42);
            r25 = r42;
            step = H.next(r27); if (step) { r41 = step.value; } else { r27 = r41 = void 0; };
            r25 = r27;
            r4 = r25 === r3;
            r25 = void 0;
            if (r4) { block = 1153; continue; }
            r25 = r41;
          case 1153:
            r29[29] = r25;
            r41 = void 0;
            if (r4) { block = 1187; continue; }
            step = H.next(r27); if (step) { r42 = step.value; } else { r27 = r42 = void 0; };
            r43 = r27;
            r5 = r43 === r3;
            r41 = void 0;
            r4 = r5;
            if (r5) { block = 1187; continue; }
            r41 = r42;
            r4 = r5;
          case 1187:
            r29[30] = r41;
            if (r4) { block = 1197; continue; }
            H.close(r27, false);
          case 1197:
            r27 = r14.useRef;
            r27 = Reflect.apply(r27, r3, [r1]);
            r29[31] = r27;
            r27 = r14.useRef;
            r27 = Reflect.apply(r27, r3, [r7]);
            r29[32] = r27;
            r42 = r14.useCallback;
            r41 = [];
            r27 = make21923(r29);
            r27 = Reflect.apply(r42, r3, [r27, r41]);
            r29[33] = r27;
            r42 = r14.useEffect;
            r41 = [];
            r41[0] = r21;
            r41[1] = r20;
            r41[2] = r18;
            r41[3] = r10;
            r41[4] = r2;
            r41[5] = r28;
            r41[6] = r27;
            r41[7] = r31;
            r41[8] = r9;
            r20 = make21924(r29);
            r20 = Reflect.apply(r42, r3, [r20, r41]);
            r20 = r14.useRef;
            r20 = Reflect.apply(r20, r3, [r39]);
            r29[34] = r20;
            r20.current = r39;
            r20 = r14.useRef;
            r20 = Reflect.apply(r20, r3, [r26]);
            r29[35] = r20;
            r20.current = r26;
            r26 = r14.useEffect;
            r20 = [];
            r20[0] = r21;
            r20[1] = r9;
            r20[2] = r22;
            r20[3] = r38;
            r20[4] = r36;
            r20[5] = r28;
            r20[6] = r27;
            r20[7] = r31;
            r20[8] = r16;
            r16 = make21925(r29);
            r16 = Reflect.apply(r26, r3, [r16, r20]);
            r26 = r14.useEffect;
            r20 = [];
            r20[0] = r34;
            r20[1] = r12;
            r20[2] = r2;
            r20[3] = r13;
            r20[4] = r9;
            r16 = make21926(r29);
            r16 = Reflect.apply(r26, r3, [r16, r20]);
            r20 = r14.useEffect;
            r16 = [];
            r16[0] = r34;
            r16[1] = r15;
            r15 = make21927(r29);
            r15 = Reflect.apply(r20, r3, [r15, r16]);
            r16 = r14.useCallback;
            r14 = r23[2];
            r15 = r14.default;
            r14 = make21928(r29);
            r15 = Reflect.apply(r15, r3, [r14]);
            r14 = [];
            r14[0] = r13;
            r14[1] = r19;
            r14[2] = r9;
            r14[3] = r25;
            r14[4] = r18;
            r14[5] = r17;
            r14[6] = r31;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            r29[36] = r14;
            r14 = "failed";
            r4 = r34 === r14;
            if (r4) { block = 1703; continue; }
            r14 = "markdown";
            if (r9 === r14) { block = 1622; continue; }
            r14 = "ready";
            if (r34 === r14) { block = 1594; continue; }
            if (!(r12 >= r2)) { block = 1583; continue; }
            if (r13) { block = 1583; continue; }
            r13 = "logExport.preparing";
            r13 = Reflect.apply(r31, r3, [r13]);
            block = 1592; continue;
          case 1583:
            r14 = r10[r12];
            r13 = r14.text;
          case 1592:
            block = 1620; continue;
          case 1594:
            if (r32) { block = 1608; continue; }
            r14 = "logExport.noSaveSupport";
            r14 = Reflect.apply(r31, r3, [r14]);
            block = 1617; continue;
          case 1608:
            r15 = r10[r2];
            r14 = r15.text;
          case 1617:
            r13 = r14;
          case 1620:
            block = 1700; continue;
          case 1622:
            r14 = "ready";
            if (r34 === r14) { block = 1671; continue; }
            r15 = {pages: null};
            r14 = globalThis;
            r16 = H.globalValue("Math");
            r14 = r16.max;
            r14 = Reflect.apply(r14, r16, [r12, r0]);
            r15.pages = r14;
            r14 = "logExport.markdownFetching";
            r14 = Reflect.apply(r31, r3, [r14, r15]);
            block = 1697; continue;
          case 1671:
            if (r32) { block = 1685; continue; }
            r15 = "logExport.noSaveSupport";
            r15 = Reflect.apply(r31, r3, [r15]);
            block = 1694; continue;
          case 1685:
            r16 = "logExport.markdownReady";
            r15 = Reflect.apply(r31, r3, [r16]);
          case 1694:
            r14 = r15;
          case 1697:
            r13 = r14;
          case 1700:
            r45 = r13;
          case 1703:
            r6 = r4;
            if (r6) { block = 1726; continue; }
            r13 = "ready";
            r5 = r34 === r13;
            if (!r5) { block = 1723; continue; }
            r5 = !r32;
          case 1723:
            r6 = r5;
          case 1726:
            r5 = r9 === r11;
            if (r5) { block = 1775; continue; }
            r47 = 100;
            r9 = "ready";
            if (r34 === r9) { block = 1773; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Math");
            r9 = r11.min;
            r0 = 10;
            r1 = r12 * r0;
            r0 = 95;
            r47 = Reflect.apply(r9, r11, [r0, r1]);
          case 1773:
            block = 1804; continue;
          case 1775:
            r9 = globalThis;
            r11 = H.globalValue("Math");
            r9 = r11.min;
            r9 = Reflect.apply(r9, r11, [r12, r2]);
            r9 = r10[r9];
            r47 = r9.percent;
          case 1804:
            r9 = r24[20];
            r9 = Reflect.apply(r33, r3, [r9]);
            r10 = r9.useSpringPresence;
            r9 = {fromScale: 0.96};
            r27 = Reflect.apply(r10, r3, [r21, r9]);
            r9 = r27.mounted;
            if (r9) { block = 1846; continue; }
            return r7;
          case 1846:
            r26 = r23[8];
            r11 = r26.jsx;
            r20 = r23[4];
            r10 = r20.Modal;
            r9 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r9.visible = r21;
            r9.onRequestClose = r35;
            r14 = r26.jsxs;
            r13 = r20.View;
            r12 = {style: null, children: null};
            r28 = r23[9];
            r15 = r28.backdrop;
            r12.style = r15;
            r18 = r26.jsx;
            r16 = r23[5];
            r15 = r16.default;
            r17 = r15.View;
            r15 = {style: null, pointerEvents: null, children: null};
            r19 = r20.StyleSheet;
            r36 = r19.absoluteFill;
            r19 = [];
            r19[0] = r36;
            r36 = r27.backdropStyle;
            r19[1] = r36;
            r15.style = r19;
            r19 = "none";
            r36 = r19;
            if (!r21) { block = 1989; continue; }
            r36 = "auto";
          case 1989:
            r15.pointerEvents = r36;
            r36 = r26.jsx;
            r24 = r24[21];
            r24 = Reflect.apply(r33, r3, [r24]);
            r33 = r24.ModalBackdrop;
            r24 = {onDismiss: null, accessibilityLabel: null};
            r24.onDismiss = r35;
            r38 = "logExport.closeA11y";
            r38 = Reflect.apply(r31, r3, [r38]);
            r24.accessibilityLabel = r38;
            r24 = Reflect.apply(r36, r3, [r33, r24]);
            r15.children = r24;
            r17 = Reflect.apply(r18, r3, [r17, r15]);
            r15 = [];
            r15[0] = r17;
            r18 = r26.jsxs;
            r16 = r16.default;
            r17 = r16.View;
            r16 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r33 = r28.card;
            r24 = [];
            r24[0] = r33;
            r33 = {backgroundColor: null};
            r36 = r37.menuBg;
            r33.backgroundColor = r36;
            r24[1] = r33;
            r27 = r27.contentStyle;
            r24[2] = r27;
            r16.style = r24;
            if (!r21) { block = 2139; continue; }
            r19 = "auto";
          case 2139:
            r16.pointerEvents = r19;
            r24 = r26.jsx;
            r42 = r23[7];
            r21 = r42.default;
            r19 = {style: null, accessibilityRole: "header", children: null};
            r33 = r28.title;
            r27 = [];
            r27[0] = r33;
            r33 = {color: null};
            r36 = r37.text;
            r33.color = r36;
            r27[1] = r33;
            r19.style = r27;
            r27 = "logExport.mdDialogTitle";
            if (!r5) { block = 2214; continue; }
            r27 = "logExport.title";
          case 2214:
            r27 = Reflect.apply(r31, r3, [r27]);
            r19.children = r27;
            r21 = Reflect.apply(r24, r3, [r21, r19]);
            r19 = [];
            r19[0] = r21;
            r27 = r26.jsx;
            r24 = r42.default;
            r21 = {style: null, children: null};
            r36 = r28.message;
            r33 = [];
            r33[0] = r36;
            r36 = {color: null};
            r38 = r37.textSecondary;
            r36.color = r38;
            r33[1] = r36;
            r21.style = r33;
            r33 = "logExport.mdBody";
            if (!r5) { block = 2300; continue; }
            r33 = "logExport.body";
          case 2300:
            r33 = Reflect.apply(r31, r3, [r33]);
            r21.children = r33;
            r21 = Reflect.apply(r27, r3, [r24, r21]);
            r19[1] = r21;
            r27 = r26.jsx;
            r24 = r42.default;
            r21 = {style: null, children: null};
            r36 = r28.contents;
            r33 = [];
            r33[0] = r36;
            r36 = {color: null};
            r38 = r37.textMuted;
            r36.color = r38;
            r33[1] = r36;
            r21.style = r33;
            r33 = "logExport.contentsMd";
            if (!r5) { block = 2383; continue; }
            r33 = "logExport.contentsLog";
          case 2383:
            r33 = Reflect.apply(r31, r3, [r33]);
            r21.children = r33;
            r21 = Reflect.apply(r27, r3, [r24, r21]);
            r19[2] = r21;
            r27 = r26.jsx;
            r24 = r42.default;
            r21 = {style: null, children: null};
            r36 = r28.contents;
            r33 = [];
            r33[0] = r36;
            r36 = {color: null};
            r38 = r37.textMuted;
            r36.color = r38;
            r33[1] = r36;
            r21.style = r33;
            r33 = "sharenote.exportMarkdown";
            if (!r5) { block = 2466; continue; }
            r33 = "sharenote.exportLog";
          case 2466:
            r33 = Reflect.apply(r31, r3, [r33]);
            r21.children = r33;
            r21 = Reflect.apply(r27, r3, [r24, r21]);
            r19[3] = r21;
            r27 = r26.jsxs;
            r24 = r20.View;
            r21 = {style: null, accessibilityRole: "progressbar", accessibilityValue: null, children: null};
            r33 = r28.progressWrap;
            r21.style = r33;
            r33 = {min: 0, max: 100, now: null};
            r33.now = r47;
            r21.accessibilityValue = r33;
            r38 = r26.jsx;
            r36 = r20.View;
            r33 = {style: null, children: null};
            r41 = r28.progressTrack;
            r39 = [];
            r39[0] = r41;
            r41 = {backgroundColor: null};
            r43 = r37.sunkenBg;
            r41.backgroundColor = r43;
            r39[1] = r41;
            r33.style = r39;
            r43 = r26.jsx;
            r41 = r20.View;
            r39 = {style: null};
            r46 = r28.progressFill;
            r44 = [];
            r44[0] = r46;
            r48 = {width: null, backgroundColor: null};
            r46 = globalThis;
            r46 = H.globalValue("HermesInternal");
            r49 = r46.concat;
            r46 = "%";
            r49 = Reflect.apply(r49, r50, [r47, r46]);
            r48.width = r49;
            r49 = r37.primary;
            r48.backgroundColor = r49;
            r44[1] = r48;
            r39.style = r44;
            r39 = Reflect.apply(r43, r3, [r41, r39]);
            r33.children = r39;
            r36 = Reflect.apply(r38, r3, [r36, r33]);
            r33 = [];
            r33[0] = r36;
            r39 = r26.jsxs;
            r38 = r20.View;
            r36 = {style: null, children: null};
            r41 = r28.statusRow;
            r36.style = r41;
            r44 = r26.jsx;
            r43 = r42.default;
            r41 = r28.statusText;
            r48 = [];
            r48[0] = r41;
            if (r6) { block = 2753; continue; }
            r50 = r37.textSecondary;
            block = 2758; continue;
          case 2753:
            r50 = r37.error;
          case 2758:
            r41 = {style: null, numberOfLines: 2, children: null};
            r49 = {color: null};
            r49.color = r50;
            r48[1] = r49;
            r41.style = r48;
            r41.children = r45;
            r43 = Reflect.apply(r44, r3, [r43, r41]);
            r41 = [];
            r41[0] = r43;
            r44 = r26.jsxs;
            r43 = r42.default;
            r42 = {style: null, children: null};
            r48 = r28.statusPercent;
            r45 = [];
            r45[0] = r48;
            r48 = {color: null};
            r49 = r37.textMuted;
            r48.color = r49;
            r45[1] = r48;
            r42.style = r45;
            r45 = [];
            r45[0] = r47;
            r45[1] = r46;
            r42.children = r45;
            r42 = Reflect.apply(r44, r3, [r43, r42]);
            r41[1] = r42;
            r36.children = r41;
            r36 = Reflect.apply(r39, r3, [r38, r36]);
            r33[1] = r36;
            r21.children = r33;
            r21 = Reflect.apply(r27, r3, [r24, r21]);
            r19[4] = r21;
            r27 = r26.jsx;
            r24 = r20.View;
            r21 = {style: null, children: null};
            r36 = r28.logBox;
            r33 = [];
            r33[0] = r36;
            r36 = {backgroundColor: null, borderColor: null};
            r38 = r37.sunkenBg;
            r36.backgroundColor = r38;
            r37 = r37.border;
            r36.borderColor = r37;
            r33[1] = r36;
            r21.style = r33;
            r37 = r26.jsx;
            r36 = r20.ScrollView;
            r33 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r38 = r28.logScroll;
            r33.style = r38;
            r38 = r28.logContent;
            r33.contentContainerStyle = r38;
            r39 = r40.map;
            r38 = make21929(r29);
            r38 = Reflect.apply(r39, r40, [r38]);
            r33.children = r38;
            r33 = Reflect.apply(r37, r3, [r36, r33]);
            r21.children = r33;
            r21 = Reflect.apply(r27, r3, [r24, r21]);
            r19[5] = r21;
            r21 = null;
            if (!r22) { block = 3164; continue; }
            r27 = r26.jsx;
            r24 = r20.View;
            r22 = {style: null, children: null};
            r33 = r28.switchRow;
            r22.style = r33;
            r37 = r26.jsx;
            r33 = r23[6];
            r36 = r33.default;
            r38 = "logExport.switchToLog";
            if (!r5) { block = 3110; continue; }
            r38 = "logExport.switchToMarkdown";
          case 3110:
            r33 = {title: null, variant: "ghost", onPress: null, style: null};
            r38 = Reflect.apply(r31, r3, [r38]);
            r33.title = r38;
            r38 = make21930(r29);
            r33.onPress = r38;
            r38 = r28.switchAction;
            r33.style = r38;
            r33 = Reflect.apply(r37, r3, [r36, r33]);
            r22.children = r33;
            r21 = Reflect.apply(r27, r3, [r24, r22]);
          case 3164:
            r19[6] = r21;
            r22 = r26.jsxs;
            r21 = r20.View;
            r20 = {style: null, children: null};
            r24 = r28.actions;
            r20.style = r24;
            r33 = r26.jsx;
            r24 = r23[6];
            r27 = r24.default;
            if (r4) { block = 3222; continue; }
            r23 = "host.cancel";
            r36 = Reflect.apply(r31, r3, [r23]);
            block = 3231; continue;
          case 3222:
            r23 = "presets.close";
            r36 = Reflect.apply(r31, r3, [r23]);
          case 3231:
            r23 = {title: null, variant: "ghost", onPress: null, style: null};
            r23.title = r36;
            r23.onPress = r35;
            r35 = r28.action;
            r23.style = r35;
            r27 = Reflect.apply(r33, r3, [r27, r23]);
            r23 = [];
            r23[0] = r27;
            r27 = r26.jsx;
            r26 = r24.default;
            if (r4) { block = 3356; continue; }
            r24 = {title: null, variant: "primary", disabled: null, loading: null, onPress: null, style: null};
            r33 = "logExport.save";
            r33 = Reflect.apply(r31, r3, [r33]);
            r24.title = r33;
            r33 = "ready";
            r4 = r34 !== r33;
            if (r4) { block = 3322; continue; }
            r4 = !r32;
          case 3322:
            r24.disabled = r4;
            r24.loading = r25;
            r25 = make21932(r29);
            r24.onPress = r25;
            r25 = r28.action;
            r24.style = r25;
            r24 = Reflect.apply(r27, r3, [r26, r24]);
            block = 3420; continue;
          case 3356:
            r25 = {title: null, variant: "primary", loading: null, loadingTitle: null, onPress: null, style: null};
            r32 = "host.home.retry";
            r32 = Reflect.apply(r31, r3, [r32]);
            r25.title = r32;
            r25.loading = r30;
            r30 = "common.retrying";
            r30 = Reflect.apply(r31, r3, [r30]);
            r25.loadingTitle = r30;
            r29 = make21931(r29);
            r25.onPress = r29;
            r28 = r28.action;
            r25.style = r28;
            r24 = Reflect.apply(r27, r3, [r26, r25]);
          case 3420:
            r23[1] = r24;
            r20.children = r23;
            r20 = Reflect.apply(r22, r3, [r21, r20]);
            r19[7] = r20;
            r16.children = r19;
            r16 = Reflect.apply(r18, r3, [r17, r16]);
            r15[1] = r16;
            r12.children = r15;
            r12 = Reflect.apply(r14, r3, [r13, r12]);
            r9.children = r12;
            r9 = Reflect.apply(r11, r3, [r10, r9]);
            return r9;
        }
      }
    }, env);
  }

  // F21920
  function make21920(env) {
    return H.capture(function fn21920() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_sessionLogFileName = value4.sessionLogFileName;
      const value5 = env[1];
      return get_sessionLogFileName(value5);
    }, env);
  }

  // F21921
  function make21921(env) {
    return H.capture(function fn21921() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_sessionLogExportStages = value4.sessionLogExportStages;
      const value5 = env[11];
      const value6 = env[8];
      return get_sessionLogExportStages(value5, value6);
    }, env);
  }

  // F21922
  function make21922(env) {
    return H.capture(function fn21922() {
      const value = {title: null, exportedAt: null, incomplete: null, user: null, assistant: null, tool: null, image: null, imageLost: null, sources: null, sourcesIncomplete: null, imageSummary: null, imageBudget: null, structural: null};
      const value2 = env[8];
      const value3 = value2("logExport.mdTitle");
      value.title = value3;
      const value4 = value2("logExport.mdExportedAt");
      value.exportedAt = value4;
      const value5 = value2("logExport.mdIncomplete");
      value.incomplete = value5;
      const value6 = value2("logExport.mdUser");
      value.user = value6;
      const value7 = value2("logExport.mdAssistant");
      value.assistant = value7;
      const value8 = value2("logExport.mdTool");
      value.tool = value8;
      const value9 = value2("logExport.mdImage");
      value.image = value9;
      const value10 = value2("logExport.mdImageLost");
      value.imageLost = value10;
      const value11 = value2("chat.sources.title");
      value.sources = value11;
      const value12 = value2("logExport.mdSourcesIncomplete");
      value.sourcesIncomplete = value12;
      const value13 = value2("logExport.mdImageSummary");
      value.imageSummary = value13;
      const value14 = value2("logExport.mdImageBudget");
      value.imageBudget = value14;
      const value15 = {compaction: null, retry: null, "turn-error": null, "turn-aborted": null, "max-tokens": null, command: null};
      const value16 = value2("logExport.mdCompaction");
      value15.compaction = value16;
      const value17 = value2("logExport.mdRetry");
      value15.retry = value17;
      const value18 = value2("logExport.mdTurnError");
      value15["turn-error"] = value18;
      const value19 = value2("logExport.mdTurnAborted");
      value15["turn-aborted"] = value19;
      const value20 = value2("logExport.mdMaxTokens");
      value15["max-tokens"] = value20;
      const value21 = value2("logExport.mdCommand");
      value15.command = value21;
      value.structural = value15;
      return value;
    }, env);
  }

  // F21923
  function make21923(env) {
    return H.capture(function fn21923() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[32];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearInterval");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21924
  function make21924(env) {
    return H.capture(function fn21924() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r5 = r4[0];
      if (r5) {
        r5 = r4[2];
        if (r5) {
          r6 = r4[16];
          r5 = "log";
          if (!(!(r6 === r5))) {
            r5 = H.scope(env);
            r7 = r4[31];
            r6 = r7.current;
            r6 = H.inc(r6);
            r7.current = r6;
            r5[0] = r6;
            r7 = r4[21];
            r6 = "running";
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r4[23];
            r0 = 0;
            r6 = Reflect.apply(r6, r2, [r0]);
            r9 = r4[25];
            r8 = globalThis;
            r6 = H.globalValue("Date");
            r7 = void 0;
            r16 = r7;
            r6 = Reflect.construct(r6, []);
            r7 = H.isObject(r6) ? r6 : r7;
            r6 = r7.toTimeString;
            r7 = Reflect.apply(r6, r7, []);
            r6 = r7.slice;
            r1 = 8;
            r12 = Reflect.apply(r6, r7, [r0, r1]);
            r6 = r4[12];
            r6 = r6[0];
            r11 = r6.line;
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r6 = " ";
            r7 = "";
            r10 = Reflect.apply(r10, r7, [r12, r6, r11]);
            r6 = [];
            r6[0] = r10;
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r4[27];
            r3 = null;
            r6 = Reflect.apply(r6, r2, [r3]);
            r6 = r4[28];
            r6 = Reflect.apply(r6, r2, [r7]);
            r6 = r4[30];
            r3 = false;
            r6 = Reflect.apply(r6, r2, [r3]);
            r7 = env.p;
            r6 = r7[2];
            r9 = r6.default;
            r6 = make31370(r5);
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = Reflect.apply(r6, r2, []);
            r5[1] = r0;
            r6 = r4[32];
            r8 = H.globalValue("setInterval");
            r9 = r7[0];
            r7 = r7[1];
            r7 = r7[13];
            r7 = Reflect.apply(r9, r2, [r7]);
            r7 = r7.SESSION_LOG_EXPORT_STAGE_MS;
            r5 = make31371(r5);
            r5 = Reflect.apply(r8, r2, [r5, r7]);
            r6.current = r5;
            r4 = r4[33];
            return r4;
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21925
  function make21925(env) {
    return H.capture(function fn21925() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r5 = r4[0];
      if (r5) {
        r6 = r4[16];
        r5 = "markdown";
        if (!(!(r6 === r5))) {
          r5 = r4[5];
          if (r5) {
            r5 = H.scope(env);
            r7 = r4[31];
            r6 = r7.current;
            r6 = H.inc(r6);
            r7.current = r6;
            r5[0] = r6;
            r6 = r4[33];
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, []);
            r7 = r4[21];
            r6 = "running";
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r4[19];
            r3 = null;
            r6 = Reflect.apply(r6, r2, [r3]);
            r6 = r4[28];
            r11 = "";
            r6 = Reflect.apply(r6, r2, [r11]);
            r6 = r4[30];
            r3 = false;
            r6 = Reflect.apply(r6, r2, [r3]);
            r6 = r4[23];
            r0 = 0;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = r4[25];
            r6 = globalThis;
            r8 = H.globalValue("Date");
            r9 = void 0;
            r15 = r9;
            r8 = Reflect.construct(r8, []);
            r9 = H.isObject(r8) ? r8 : r9;
            r8 = r9.toTimeString;
            r9 = Reflect.apply(r8, r9, []);
            r8 = r9.slice;
            r1 = 8;
            r10 = Reflect.apply(r8, r9, [r0, r1]);
            r9 = r4[8];
            r8 = "logExport.markdownStart";
            r9 = Reflect.apply(r9, r2, [r8]);
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r6 = " ";
            r8 = Reflect.apply(r8, r11, [r10, r6, r9]);
            r6 = [];
            r6[0] = r8;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = env.p;
            r6 = r6[2];
            r6 = r6.default;
            r5 = make31372(r5);
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = Reflect.apply(r5, r2, []);
            r4 = make31373(r4);
            return r4;
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21926
  function make21926(env) {
    return H.capture(function fn21926() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[16];
      r2 = "log";
      if (!(!(r3 === r2))) {
        r3 = r1[20];
        r2 = "running";
        if (!(!(r3 === r2))) {
          r2 = r1[22];
          r0 = r1[13];
          if (!(!(r2 >= r0))) {
            r2 = r1[26];
            if (r2) {
              r2 = r1[21];
              r1 = "ready";
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
            }
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21927
  function make21927(env) {
    return H.capture(function fn21927() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[20];
      r3 = "ready";
      if (!(!(r4 === r3))) {
        r3 = r2[10];
        r1 = true;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r3 = "failed";
      if (!(!(r4 === r3))) {
        r2 = r2[10];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21928
  function make21928(env) {
    return H.capture(function fn21928() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31374(scope));
    }, env);
  }

  // F21929
  function make21929(env) {
    return H.capture(function fn21929(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r9 = arg2;
      r2 = env.p;
      r4 = r2[8];
      r5 = r4.jsx;
      r4 = r2[7];
      r4 = r4.default;
      r2 = r2[9];
      r6 = r2.logLine;
      r2 = [];
      r2[0] = r6;
      r6 = r3[24];
      r6 = r6.length;
      r0 = 1;
      r0 = r6 - r0;
      if (!(r9 === r0)) {
        r6 = r3[7];
        r7 = r6.textMuted;
      } else {
        r3 = r3[7];
        r7 = r3.text;
      }
      r8 = arg1;
      r3 = {style: null, children: null};
      r6 = {color: null};
      r6.color = r7;
      r2[1] = r6;
      r3.style = r2;
      r3.children = r8;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r7 = r2.concat;
      r6 = "-";
      r2 = "";
      r2 = Reflect.apply(r7, r2, [r9, r6, r8]);
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F21930 · onPress
  function make21930(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[17];
      r4 = r1[16];
      r2 = "log";
      if (!(!(r4 === r2))) {
        r2 = "markdown";
      }
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r1[15];
      r1 = make31375(r0);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F21931 · onPress
  function make21931(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[9];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r3 = r1[21];
        r2 = "running";
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r1[15];
        r1 = make31376(r0);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F21932 · onPress
  function make21932(env) {
    return H.capture(function onPress() {
      const value = env[36];
      value();
      return void 0;
    }, env);
  }

  // F31370
  function make31370(env) {
    return H.capture(function fn31370() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36346(scope));
    }, env);
  }

  // F31371
  function make31371(env) {
    return H.capture(function fn31371() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r7 = r5[0];
      r4 = env.p;
      r6 = r4[31];
      r6 = r6.current;
      if (!(!(r7 === r6))) {
        r1 = r5[1];
        r0 = 1;
        r0 = r1 + r0;
        r5[1] = r0;
        r6 = r4[23];
        r1 = void 0;
        r6 = Reflect.apply(r6, r1, [r0]);
        r7 = r4[25];
        r6 = make36347(r5);
        r6 = Reflect.apply(r7, r1, [r6]);
        r2 = r5[1];
        r3 = r4[13];
        if (!(!(r2 >= r3))) {
          r4 = r4[33];
          r4 = Reflect.apply(r4, r1, []);
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31372
  function make31372(env) {
    return H.capture(function fn31372() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36348(scope));
    }, env);
  }

  // F31373
  function make31373(env) {
    return H.capture(function fn31373() {
      const value = env[31];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      const value3 = env[33];
      value3();
      return void 0;
    }, env);
  }

  // F31374 · ?anon_0_
  function make31374(env) {
    return H.capture(function fn31374() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1210; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = 4;
              r14 = false;
              r13 = true;
              r12 = "markdown";
              r11 = globalThis;
              r10 = "log";
              r9 = env.p;
              r8 = "failed";
              if (r18 === r7) { block = 1176; continue; }
            case 70:
              handler = 1128;
              r2 = r4;
              r1[5] = r4;
              r18 = r1[4];
              if (r17 === r18) { block = 711; continue; }
              if (r5 === r18) { block = 660; continue; }
              if (r4 === r18) { block = 428; continue; }
              if (r7 === r18) { block = 194; continue; }
              if (r3 === r5) { block = 185; continue; }
              if (r3 === r4) { block = 124; continue; }
              r19 = r1[0];
              r19[2] = r0;
              block = 219; continue;
            case 124:
              handler = 1128;
              r1[3] = r17;
              r20 = r1[0];
              r18 = r1[1];
              r20 = r20[0];
              r18 = r18[31];
              r18 = r18.current;
              if (!(r20 === r18)) { block = 166; continue; }
              r18 = r1[1];
              r18 = r18[30];
              r18 = Reflect.apply(r18, r16, [r14]);
            case 166:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 185:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 194:
              handler = 1128;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 358; continue; }
              r18 = r1[0];
              r18[2] = r0;
              r19 = r18;
            case 219:
              handler = 1128;
              r18 = r1[1];
              r19 = r19[0];
              r18 = r18[31];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 297; continue; }
              r18 = r1[0];
              r20 = r18[2];
              r19 = r1[1];
              if (r20) { block = 275; continue; }
              r21 = r19[25];
              r20 = r18.p;
              r20 = make36349(r20);
              r20 = Reflect.apply(r21, r16, [r20]);
              block = 288; continue;
            case 275:
              handler = 1128;
              r19 = r19[6];
              r18 = r18[1];
              r18 = Reflect.apply(r19, r16, [r18]);
            case 288:
              handler = 1128;
              r1[3] = r5;
              block = 538; continue;
            case 297:
              handler = 1128;
              r1[3] = r17;
              r19 = r1[0];
              r18 = r1[1];
              r19 = r19[0];
              r18 = r18[31];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 339; continue; }
              r18 = r1[1];
              r18 = r18[30];
              r18 = Reflect.apply(r18, r16, [r14]);
            case 339:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 358:
              handler = 1128;
              r1[3] = r17;
              r19 = r1[0];
              r18 = r1[1];
              r19 = r19[0];
              r18 = r18[31];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 400; continue; }
              r18 = r1[1];
              r18 = r18[30];
              r18 = Reflect.apply(r18, r16, [r14]);
            case 400:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 419:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 428:
              handler = 1128;
              r19 = r1[0];
              r18 = r1[1];
              r20 = r1[2];
              r6 = r20;
              r1[3] = r5;
              r19[3] = r20;
              r19 = r19[0];
              r18 = r18[31];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 599; continue; }
              r19 = r1[0];
              r18 = r1[1];
              r20 = r18[28];
              r21 = r18.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r21.errMsg;
              r21 = r19[3];
              r19 = r18[8];
              r19 = Reflect.apply(r22, r16, [r21, r19]);
              r19 = Reflect.apply(r20, r16, [r19]);
              r18 = r18[21];
              r18 = Reflect.apply(r18, r16, [r8]);
            case 538:
              handler = 1128;
              r1[3] = r17;
              r19 = r1[0];
              r18 = r1[1];
              r19 = r19[0];
              r18 = r18[31];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 580; continue; }
              r18 = r1[1];
              r18 = r18[30];
              r18 = Reflect.apply(r18, r16, [r14]);
            case 580:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 599:
              handler = 1128;
              r1[3] = r17;
              r19 = r1[0];
              r18 = r1[1];
              r19 = r19[0];
              r18 = r18[31];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 641; continue; }
              r18 = r1[1];
              r18 = r18[30];
              r18 = Reflect.apply(r18, r16, [r14]);
            case 641:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 660:
              handler = 1128;
              r20 = r1[0];
              r19 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r17;
              r20 = r20[0];
              r19 = r19[31];
              r19 = r19.current;
              if (!(r20 === r19)) { block = 709; continue; }
              r19 = r1[1];
              r19 = r19[30];
              r19 = Reflect.apply(r19, r16, [r14]);
            case 709:
              handler = 1128;
              throw r18;
            case 711:
              handler = 1128;
              if (r3 === r5) { block = 1119; continue; }
              if (r3 === r4) { block = 1100; continue; }
              r1[1] = r9;
              r24 = H.scope(r9);
              r1[0] = r24;
              r24[0] = r16;
              r24[1] = r16;
              r24[2] = r16;
              r18 = r9[29];
              if (r18) { block = 1081; continue; }
              r18 = r9[31];
              r23 = r18.current;
              r24[0] = r23;
              r22 = r9[26];
              r20 = r9[18];
              r18 = r9.p;
              r21 = r18[0];
              r19 = r18[1];
              r19 = r19[19];
              r19 = Reflect.apply(r21, r16, [r19]);
              r25 = r19.sessionMarkdownFileName;
              r21 = r9[1];
              r26 = H.globalValue("Date");
              r19 = r26.now;
              r19 = Reflect.apply(r19, r26, []);
              r19 = Reflect.apply(r25, r16, [r21, r19]);
              r21 = r9[16];
              if (!(r21 === r10)) { block = 865; continue; }
              if (r22) { block = 865; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 865:
              handler = 1128;
              r21 = r21 === r12;
              if (!r21) { block = 894; continue; }
              if (r20) { block = 894; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 894:
              handler = 1128;
              if (r21) { block = 902; continue; }
              r19 = r22.name;
            case 902:
              handler = 1128;
              r24[1] = r19;
              r24 = r9[30];
              r24 = Reflect.apply(r24, r16, [r13]);
              r1[3] = r4;
              if (r21) { block = 1025; continue; }
              if (r22) { block = 970; continue; }
              r1[3] = r17;
              r21 = r9[31];
              r21 = r21.current;
              if (!(r23 === r21)) { block = 951; continue; }
              r21 = r9[30];
              r21 = Reflect.apply(r21, r16, [r14]);
            case 951:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 970:
              handler = 1128;
              r23 = r18[0];
              r21 = r18[1];
              r21 = r21[12];
              r21 = Reflect.apply(r23, r16, [r21]);
              r21 = r21.saveSessionLogToPhone;
              r22 = Reflect.apply(r21, r16, [r22]);
              r1[4] = r15;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1025:
              handler = 1128;
              r21 = r18[0];
              r18 = r18[1];
              r18 = r18[12];
              r18 = Reflect.apply(r21, r16, [r18]);
              r18 = r18.saveMarkdownToPhone;
              r19 = Reflect.apply(r18, r16, [r19, r20]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1081:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1100:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1119:
              handler = 1128;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1128:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[2] = r18;
              r18 = r1[3];
              if (r17 === r18) { block = 1167; continue; }
              if (r5 === r18) { block = 1158; continue; }
              r1[4] = r4;
              block = 70; continue;
            case 1158:
              handler = -1;
              r1[4] = r5;
              block = 70; continue;
            case 1167:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1176:
              handler = -1;
              if (r3 === r5) { block = 1208; continue; }
              if (r3 === r4) { block = 1196; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1196:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1208:
              handler = -1;
              throw r0;
            case 1210:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31375
  function make31375(env) {
    return H.capture(function fn31375(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F31376
  function make31376(env) {
    return H.capture(function fn31376(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F36346 · ?anon_0_
  function make36346(env) {
    return H.capture(function fn36346() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 568; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = r12.p.p;
              r9 = r12.p;
              r8 = "failed";
              if (r14 === r7) { block = 534; continue; }
            case 61:
              handler = 499;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 377; continue; }
              if (r5 === r14) { block = 216; continue; }
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 184; continue; }
              r15 = r1[0];
              r14 = r1[1];
              r15[0] = r0;
              r15 = r14[0];
              r14 = r14.p;
              r14 = r14[31];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 161; continue; }
              r14 = r1[0];
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[27];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r11, [r14]);
              r1[3] = r13;
              block = 339; continue;
            case 161:
              handler = 499;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 184:
              handler = 499;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 207:
              handler = 499;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 216:
              handler = 499;
              r16 = r1[0];
              r14 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r13;
              r16[1] = r15;
              r15 = r14[0];
              r14 = r14.p;
              r14 = r14[31];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 358; continue; }
              r15 = r1[0];
              r17 = r1[1];
              r14 = r17.p;
              r16 = r14[33];
              r16 = Reflect.apply(r16, r11, []);
              r16 = r14[28];
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[15];
              r17 = Reflect.apply(r18, r11, [r17]);
              r18 = r17.errMsg;
              r17 = r15[1];
              r15 = r14[8];
              r15 = Reflect.apply(r18, r11, [r17, r15]);
              r15 = Reflect.apply(r16, r11, [r15]);
              r14 = r14[21];
              r14 = Reflect.apply(r14, r11, [r8]);
            case 339:
              handler = 499;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 358:
              handler = 499;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 377:
              handler = 499;
              if (r3 === r5) { block = 490; continue; }
              if (r3 === r4) { block = 471; continue; }
              r1[1] = r12;
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r11;
              r1[3] = r5;
              r15 = r10[0];
              r14 = r10[1];
              r14 = r14[12];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.fetchSessionLog;
              r15 = r9[2];
              r14 = r9[1];
              r15 = Reflect.apply(r16, r11, [r15, r14]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 471:
              handler = 499;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 490:
              handler = 499;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 499:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 525; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 525:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 534:
              handler = -1;
              if (r3 === r5) { block = 566; continue; }
              if (r3 === r4) { block = 554; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 554:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 566:
              handler = -1;
              throw r0;
            case 568:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36347
  function make36347(env) {
    return H.capture(function fn36347(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const global_Date = H.globalValue("Date");
      const value3 = Reflect.construct(global_Date, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_toTimeString = value4.toTimeString;
      const value5 = Reflect.apply(get_toTimeString, value4, []);
      const get_slice = value5.slice;
      const value6 = Reflect.apply(get_slice, value5, [0, 8]);
      const get_p = env.p;
      const value7 = get_p[12];
      const value8 = env[1];
      const value9 = value7[value8];
      const get_line = value9.line;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value10 = Reflect.apply(get_concat, "", [value6, " ", get_line]);
      H.own(value, value2, value10, true);
      return value;
    }, env);
  }

  // F36348 · ?anon_0_
  function make36348(env) {
    return H.capture(function fn36348() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1325; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p.p;
              r12 = r15.p;
              r11 = "failed";
              r10 = 4;
              r9 = "ready";
              r8 = globalThis;
              if (r17 === r7) { block = 1291; continue; }
            case 70:
              handler = 1256;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 1099; continue; }
              if (r5 === r17) { block = 946; continue; }
              if (r4 === r17) { block = 720; continue; }
              if (r7 === r17) { block = 512; continue; }
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 480; continue; }
              r17 = r1[0];
              r17[3] = r0;
              r17 = r17[1];
              r17 = Reflect.apply(r17, r14, []);
              if (r17) { block = 165; continue; }
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 165:
              handler = 1256;
              r17 = r1[0];
              r18 = r1[1];
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r19 = Reflect.apply(r19, r20, []);
              r17[4] = r19;
              r19 = r18.p.p;
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[18];
              r20 = Reflect.apply(r21, r14, [r20]);
              r22 = r20.exportHeaderLine;
              r18 = r18.p;
              r20 = r18[34];
              r21 = r20.current;
              r23 = r19[0];
              r20 = r19[1];
              r20 = r20[19];
              r20 = Reflect.apply(r23, r14, [r20]);
              r23 = r20.formatStamp;
              r20 = r17[4];
              r20 = Reflect.apply(r23, r14, [r20]);
              r20 = Reflect.apply(r22, r14, [r21, r20]);
              r17[5] = r20;
              r20 = r18[19];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[19];
              r19 = Reflect.apply(r21, r14, [r19]);
              r23 = r19.sessionMarkdown;
              r19 = r17[0];
              r22 = r19.items;
              r21 = r18[14];
              r19 = {title: null};
              r18 = r18[35];
              r18 = r18.current;
              r19.title = r18;
              r17 = r17[5];
              if (r17) { block = 344; continue; }
              r24 = {};
              block = 365; continue;
            case 344:
              handler = 1256;
              r18 = r1[0];
              r17 = {header: null};
              r18 = r18[5];
              r17.header = r18;
              r24 = r17;
            case 365:
              handler = 1256;
              r18 = r1[0];
              r17 = r1[1];
              r28 = r19;
              r27 = r24;
              r24 = H.spread(r28, r27);
              r24 = r18[4];
              H.own(r19, "exportedAt", r24);
              r24 = r18[0];
              r24 = r24.complete;
              r24 = !r24;
              H.own(r19, "incomplete", r24);
              r24 = r18[2];
              H.own(r19, "answerSources", r24);
              r24 = r18[3];
              H.own(r19, "imageExport", r24);
              r19 = Reflect.apply(r23, r14, [r22, r21, r19]);
              r19 = Reflect.apply(r20, r14, [r19]);
              r17 = r17.p;
              r19 = r17[25];
              r18 = make38202(r18);
              r18 = Reflect.apply(r19, r14, [r18]);
              r17 = r17[21];
              r17 = Reflect.apply(r17, r14, [r9]);
              r1[3] = r16;
              block = 1061; continue;
            case 480:
              handler = 1256;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 503:
              handler = 1256;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 512:
              handler = 1256;
              if (r3 === r5) { block = 711; continue; }
              if (r3 === r4) { block = 688; continue; }
              r17 = r1[0];
              r17[2] = r0;
              r17 = r17[1];
              r17 = Reflect.apply(r17, r14, []);
              if (r17) { block = 568; continue; }
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 568:
              handler = 1256;
              r17 = r1[0];
              r18 = r1[1];
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[17];
              r19 = Reflect.apply(r20, r14, [r19]);
              r21 = r19.embedSessionImages;
              r19 = r17[0];
              r28 = r19.items;
              r18 = r18.p;
              r27 = r18[4];
              r18 = {missing: null, overBudget: null};
              r22 = r17.p.p;
              r23 = make38200(r22);
              r18.missing = r23;
              r22 = make38201(r22);
              r18.overBudget = r22;
              r25 = r17[1];
              r29 = void 0;
              r26 = r18;
              r18 = Reflect.apply(r21, r29, [r28, r27, r26, r25]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 688:
              handler = 1256;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 711:
              handler = 1256;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 720:
              handler = 1256;
              if (r3 === r5) { block = 937; continue; }
              if (r3 === r4) { block = 914; continue; }
              r18 = r1[0];
              r17 = r1[1];
              r18[0] = r0;
              r18 = r17[0];
              r17 = r17.p;
              r17 = r17[31];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 891; continue; }
              r17 = r1[0];
              r19 = r1[1];
              r18 = r17.p;
              r18 = make38198(r18);
              r17[1] = r18;
              r18 = r19.p;
              r21 = r18[25];
              r20 = r17.p.p;
              r20 = make38199(r20);
              r20 = Reflect.apply(r21, r14, [r20]);
              r19 = r19.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[16];
              r19 = Reflect.apply(r20, r14, [r19]);
              r20 = r19.fetchSessionAnswerSources;
              r19 = r17[0];
              r19 = r19.items;
              r18 = r18[3];
              r17 = r17[1];
              r18 = Reflect.apply(r20, r14, [r19, r18, r17]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 891:
              handler = 1256;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 914:
              handler = 1256;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 937:
              handler = 1256;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 946:
              handler = 1256;
              r19 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r16;
              r19[6] = r18;
              r18 = r17[0];
              r17 = r17.p;
              r17 = r17[31];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 1080; continue; }
              r18 = r1[0];
              r20 = r1[1];
              r17 = r20.p;
              r19 = r17[28];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[15];
              r20 = Reflect.apply(r21, r14, [r20]);
              r21 = r20.errMsg;
              r20 = r18[6];
              r18 = r17[8];
              r18 = Reflect.apply(r21, r14, [r20, r18]);
              r18 = Reflect.apply(r19, r14, [r18]);
              r17 = r17[21];
              r17 = Reflect.apply(r17, r14, [r11]);
            case 1061:
              handler = 1256;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1080:
              handler = 1256;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1099:
              handler = 1256;
              if (r3 === r5) { block = 1247; continue; }
              if (r3 === r4) { block = 1228; continue; }
              r1[1] = r15;
              r17 = H.scope(r15);
              r1[0] = r17;
              r17[0] = r14;
              r17[1] = r14;
              r17[2] = r14;
              r17[3] = r14;
              r17[4] = r14;
              r17[5] = r14;
              r1[3] = r5;
              r18 = r13[0];
              r17 = r13[1];
              r17 = r17[12];
              r17 = Reflect.apply(r18, r14, [r17]);
              r19 = r17.fetchSessionHistory;
              r18 = r12[5];
              r17 = {onPage: null};
              r20 = make38197(r15);
              r17.onPage = r20;
              r18 = Reflect.apply(r19, r14, [r18, r17]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1228:
              handler = 1256;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1247:
              handler = 1256;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1256:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 1282; continue; }
              r1[4] = r5;
              block = 70; continue;
            case 1282:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1291:
              handler = -1;
              if (r3 === r5) { block = 1323; continue; }
              if (r3 === r4) { block = 1311; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1311:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1323:
              handler = -1;
              throw r0;
            case 1325:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36349
  function make36349(env) {
    return H.capture(function fn36349(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const global_Date = H.globalValue("Date");
      const value3 = Reflect.construct(global_Date, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_toTimeString = value4.toTimeString;
      const value5 = Reflect.apply(get_toTimeString, value4, []);
      const get_slice = value5.slice;
      const value6 = Reflect.apply(get_slice, value5, [0, 8]);
      const value7 = env[8];
      const value8 = value7("logExport.cancelled");
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "", [value6, " ", value8]);
      H.own(value, value2, value9, true);
      return value;
    }, env);
  }

  // F38197 · onPage
  function make38197(env) {
    return H.capture(function onPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r1 = H.scope(r2);
      r3 = arg1;
      r4 = r3.pages;
      r1[0] = r4;
      r3 = r3.count;
      r1[1] = r3;
      r3 = env;
      r5 = r3[0];
      r3 = r2[31];
      r3 = r3.current;
      if (!(!(r5 === r3))) {
        r3 = r2[23];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r4]);
        r2 = r2[25];
        r1 = make38847(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38198 · active
  function make38198(env) {
    return H.capture(function active() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[31];
      const get_current = value2.current;
      return value === get_current;
    }, env);
  }

  // F38199
  function make38199(env) {
    return H.capture(function fn38199(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const global_Date = H.globalValue("Date");
      const value3 = Reflect.construct(global_Date, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_toTimeString = value4.toTimeString;
      const value5 = Reflect.apply(get_toTimeString, value4, []);
      const get_slice = value5.slice;
      const value6 = Reflect.apply(get_slice, value5, [0, 8]);
      const value7 = env[8];
      const value8 = value7("logExport.markdownMaterials");
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "", [value6, " ", value8]);
      H.own(value, value2, value9, true);
      return value;
    }, env);
  }

  // F38200 · missing
  function make38200(env) {
    return H.capture(function missing(arg1) {
      const value = env[8];
      const value2 = {name: null};
      value2.name = arg1;
      return value("logExport.mdImageMissing", value2);
    }, env);
  }

  // F38201 · overBudget
  function make38201(env) {
    return H.capture(function overBudget(arg1) {
      const value = env[8];
      const value2 = {name: null};
      value2.name = arg1;
      return value("logExport.mdImageOverBudget", value2);
    }, env);
  }

  // F38202
  function make38202(env) {
    return H.capture(function fn38202(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r10 = env;
      r4 = [];
      r0 = 0;
      r12 = arg1;
      r13 = r4;
      r11 = 0;
      r2 = H.append(r13, r12, r11);
      r5 = globalThis;
      r6 = H.globalValue("Date");
      r7 = void 0;
      r14 = r7;
      r6 = Reflect.construct(r6, []);
      r7 = H.isObject(r6) ? r6 : r7;
      r6 = r7.toTimeString;
      r7 = Reflect.apply(r6, r7, []);
      r6 = r7.slice;
      r1 = 8;
      r9 = Reflect.apply(r6, r7, [r0, r1]);
      r6 = env.p.p;
      r8 = r6[8];
      r6 = r10[0];
      r6 = r6.complete;
      r7 = "logExport.markdownPartial";
      if (r6) {
        r7 = "logExport.markdownDone";
      }
      r6 = {count: null};
      r10 = r10[0];
      r10 = r10.items;
      r10 = r10.length;
      r6.count = r10;
      r3 = void 0;
      r8 = Reflect.apply(r8, r3, [r7, r6]);
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = " ";
      r5 = "";
      r5 = Reflect.apply(r7, r5, [r9, r6, r8]);
      H.own(r4, r2, r5, true);
      return r4;
    }, env);
  }

  // F38847
  function make38847(env) {
    return H.capture(function fn38847(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const global_Date = H.globalValue("Date");
      const value3 = Reflect.construct(global_Date, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_toTimeString = value4.toTimeString;
      const value5 = Reflect.apply(get_toTimeString, value4, []);
      const get_slice = value5.slice;
      const value6 = Reflect.apply(get_slice, value5, [0, 8]);
      const get_p = env.p;
      const value7 = get_p[8];
      const value8 = {pages: null, count: null};
      const value9 = env[0];
      value8.pages = value9;
      const value10 = env[1];
      value8.count = value10;
      const value11 = value7("logExport.markdownPage", value8);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value12 = Reflect.apply(get_concat, "", [value6, " ", value11]);
      H.own(value, value2, value12, true);
      return value;
    }, env);
  }

  return make1214(void 0);
};
