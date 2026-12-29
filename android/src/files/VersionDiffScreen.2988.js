// Metro 2988 · VersionDiffScreen
module.exports = function(H) {
  // F2989
  function make2989(env) {
    return H.capture(function module2988(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make19103(scope);
      scope[7] = make19104(void 0);
      scope[8] = make19105(scope);
      scope[9] = make19106(void 0);
      scope[10] = make19107(scope);
      scope[11] = make19108(scope);
      scope[12] = make19109(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VersionDiffScreen = make19102(scope);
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {body: null, summary: null, summaryText: null, note: null, pickerRow: null, pills: null, versionPills: null, layoutPills: null, pill: null, pillText: null, edgeZone: null};
      const value11 = {flex: 1};
      value10.body = value11;
      const value12 = {paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: null, gap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.borderBottomWidth = get_hairlineWidth;
      value10.summary = value12;
      const value13 = {fontSize: 11, lineHeight: 16};
      value10.summaryText = value13;
      const value14 = {fontSize: 11, lineHeight: 16};
      value10.note = value14;
      const value15 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value15.borderBottomWidth = get_hairlineWidth2;
      value10.pickerRow = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 6};
      value10.pills = value16;
      const value17 = {flex: 1, minWidth: 0};
      value10.versionPills = value17;
      const value18 = {flexShrink: 0, flexWrap: "nowrap"};
      value10.layoutPills = value18;
      const value19 = {flexShrink: 0, height: 28, minWidth: 44, paddingHorizontal: 8, borderRadius: 8, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value19.borderWidth = get_hairlineWidth3;
      value10.pill = value19;
      const value20 = {fontSize: 11, lineHeight: 16};
      value10.pillText = value20;
      const value21 = {position: "absolute", left: 0, top: 0, bottom: 0, width: 28};
      value10.edgeZone = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[13] = value22;
      return void 0;
    }, env);
  }

  // F19102 · VersionDiffScreen
  function make19102(env) {
    return H.capture(function VersionDiffScreen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r12 = r5[0];
            r7 = r5[1];
            r4 = r7[6];
            r2 = void 0;
            r4 = Reflect.apply(r12, r2, [r4]);
            r4 = r4.c;
            r0 = 10;
            r6 = Reflect.apply(r4, r2, [r0]);
            r4 = r5[2];
            r9 = r4.useState;
            r8 = r7[7];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.getVersionDiff;
            r9 = Reflect.apply(r9, r2, [r8]);
            r11 = r9;
            r8 = H.begin(r11);
            r9 = r11;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r10 = r8;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 92; continue; }
            r10 = r9;
          case 92:
            r9 = void 0;
            if (r1) { block = 122; continue; }
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r13 = r8;
            r3 = r13 === r2;
            r9 = void 0;
            r1 = r3;
            if (r3) { block = 122; continue; }
            r9 = r11;
            r1 = r3;
          case 122:
            r13 = H.scope(env);
            r13[0] = r9;
            if (r1) { block = 135; continue; }
            H.close(r8, false);
          case 135:
            r9 = r4.useState;
            r8 = r7[7];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.getVersionDiffRevision;
            r9 = Reflect.apply(r9, r2, [r8]);
            r14 = r9;
            r8 = H.begin(r14);
            r9 = r14;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r11 = r8;
            r1 = r11 === r2;
            r11 = void 0;
            if (r1) { block = 188; continue; }
            r11 = r9;
          case 188:
            r9 = void 0;
            if (r1) { block = 218; continue; }
            step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
            r15 = r8;
            r3 = r15 === r2;
            r9 = void 0;
            r1 = r3;
            if (r3) { block = 218; continue; }
            r9 = r14;
            r1 = r3;
          case 218:
            r13[1] = r9;
            if (r1) { block = 228; continue; }
            H.close(r8, false);
          case 228:
            r9 = r4.useState;
            r8 = r7[8];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.getVersionCompare;
            r8 = Reflect.apply(r9, r2, [r8]);
            r15 = r8;
            r9 = H.begin(r15);
            r8 = r15;
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r8 = r9;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 281; continue; }
            r8 = r14;
          case 281:
            r14 = void 0;
            if (r1) { block = 311; continue; }
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r16 = r9;
            r3 = r16 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 311; continue; }
            r14 = r15;
            r1 = r3;
          case 311:
            r13[2] = r14;
            if (r1) { block = 321; continue; }
            H.close(r9, false);
          case 321:
            r9 = r4.useState;
            r7 = r7[8];
            r7 = Reflect.apply(r12, r2, [r7]);
            r7 = r7.getVersionCompareRevision;
            r7 = Reflect.apply(r9, r2, [r7]);
            r14 = r7;
            r9 = H.begin(r14);
            r7 = r14;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r7 = r9;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 374; continue; }
            r7 = r12;
          case 374:
            r12 = void 0;
            if (r1) { block = 404; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r15 = r9;
            r3 = r15 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 404; continue; }
            r12 = r14;
            r1 = r3;
          case 404:
            r13[3] = r12;
            if (r1) { block = 414; continue; }
            H.close(r9, false);
          case 414:
            r14 = r6[0];
            r9 = globalThis;
            r16 = H.globalValue("Symbol");
            r12 = r16.for;
            r15 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r12, r16, [r15]);
            if (r14 === r12) { block = 454; continue; }
            r16 = r6[0];
            r14 = r6[1];
            block = 482; continue;
          case 454:
            r12 = make30050(r13);
            r17 = [];
            r0 = 0;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r17;
            r14 = r17;
            r16 = r12;
          case 482:
            r12 = r4.useEffect;
            r12 = Reflect.apply(r12, r2, [r16, r14]);
            r12 = r6[2];
            r14 = H.globalValue("Symbol");
            r9 = r14.for;
            r9 = Reflect.apply(r9, r14, [r15]);
            if (r12 === r9) { block = 527; continue; }
            r12 = r6[2];
            r9 = r6[3];
            block = 556; continue;
          case 527:
            r13 = make30051(r13);
            r14 = [];
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r14;
            r9 = r14;
            r12 = r13;
          case 556:
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r2, [r12, r9]);
            r1 = null;
            if (!(r8 === r1)) { block = 654; continue; }
            r4 = r6[7];
            if (!(r4 === r11)) { block = 595; continue; }
            r4 = r6[8];
            if (!(r4 === r10)) { block = 595; continue; }
            r4 = r6[9];
            block = 652; continue;
          case 595:
            r9 = r5[5];
            r13 = r9.jsx;
            r12 = r5[6];
            r9 = {view: null, revision: null};
            r9.view = r10;
            r9.revision = r11;
            r9 = Reflect.apply(r13, r2, [r12, r9]);
            r0 = 7;
            r6[r0] = r11;
            r0 = 8;
            r6[r0] = r10;
            r0 = 9;
            r6[r0] = r9;
            r4 = r9;
          case 652:
            return r4;
          case 654:
            r4 = r6[4];
            if (!(r4 === r8)) { block = 676; continue; }
            r4 = r6[5];
            if (!(r4 === r7)) { block = 676; continue; }
            r4 = r6[6];
            block = 733; continue;
          case 676:
            r9 = r5[5];
            r10 = r9.jsx;
            r9 = r5[8];
            r5 = {view: null, revision: null};
            r5.view = r8;
            r5.revision = r7;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 4;
            r6[r0] = r8;
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r5;
            r4 = r5;
          case 733:
            return r4;
        }
      }
    }, env);
  }

  // F19103 · DeliveredDiffScreen
  function make19103(env) {
    return H.capture(function DeliveredDiffScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r9 = arg1;
            r19 = r7[0];
            r6 = r7[1];
            r8 = r6[6];
            r2 = void 0;
            r8 = Reflect.apply(r19, r2, [r8]);
            r8 = r8.c;
            r0 = 59;
            r8 = Reflect.apply(r8, r2, [r0]);
            r20 = r9.view;
            r22 = r9.revision;
            r9 = r6[9];
            r9 = Reflect.apply(r19, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r35 = r9.colors;
            r9 = r6[10];
            r9 = Reflect.apply(r19, r2, [r9]);
            r9 = r9.useT;
            r34 = Reflect.apply(r9, r2, []);
            r9 = r6[11];
            r9 = Reflect.apply(r19, r2, [r9]);
            r10 = r9.useHardwareBack;
            r9 = void 0;
            if (!r20) { block = 126; continue; }
            r11 = r6[7];
            r11 = Reflect.apply(r19, r2, [r11]);
            r9 = r11.closeVersionDiff;
          case 126:
            r9 = Reflect.apply(r10, r2, [r9]);
            r9 = r6[12];
            r9 = Reflect.apply(r19, r2, [r9]);
            r11 = r9.useEdgeBackGesture;
            r10 = void 0;
            if (!r20) { block = 166; continue; }
            r9 = r6[7];
            r9 = Reflect.apply(r19, r2, [r9]);
            r10 = r9.closeVersionDiff;
          case 166:
            r9 = r6[12];
            r9 = Reflect.apply(r19, r2, [r9]);
            r9 = r9.EDGE_BACK_DISCRETE;
            r12 = Reflect.apply(r11, r2, [r10, r9]);
            if (r20) { block = 194; continue; }
            r4 = null;
            return r4;
          case 194:
            r23 = r20.result;
            r10 = r8[0];
            r9 = r35.border;
            if (!(r10 === r9)) { block = 374; continue; }
            r10 = r8[1];
            r9 = r35.textMuted;
            if (!(r10 === r9)) { block = 374; continue; }
            r10 = r8[2];
            r9 = r35.textSecondary;
            if (!(r10 === r9)) { block = 374; continue; }
            r10 = r8[3];
            r9 = r23.additions;
            if (!(r10 === r9)) { block = 374; continue; }
            r10 = r8[4];
            r9 = r23.deletions;
            if (!(r10 === r9)) { block = 374; continue; }
            r10 = r8[5];
            r9 = r23.hunks;
            if (!(r10 === r9)) { block = 374; continue; }
            r10 = r8[6];
            r9 = r23.tooLarge;
            if (!(r10 === r9)) { block = 374; continue; }
            r9 = r8[7];
            if (!(r9 === r34)) { block = 374; continue; }
            r10 = r8[8];
            r9 = r20.title;
            if (!(r10 === r9)) { block = 374; continue; }
            r26 = r8[9];
            r18 = r8[10];
            r13 = r8[11];
            r25 = r8[12];
            r24 = r8[13];
            r17 = r8[14];
            r16 = r8[15];
            r11 = r8[16];
            r10 = r8[17];
            r9 = r8[18];
            r21 = r8[19];
            block = 1273; continue;
          case 374:
            r27 = r23.hunks;
            r15 = r27.reduce;
            r14 = r7[7];
            r0 = 0;
            r39 = Reflect.apply(r15, r27, [r14, r0]);
            r14 = r23.hunks;
            r29 = r14.length;
            r14 = r6[13];
            r14 = Reflect.apply(r19, r2, [r14]);
            r27 = r14.ShellOverlay;
            r32 = r20.title;
            r14 = r6[7];
            r14 = Reflect.apply(r19, r2, [r14]);
            r33 = r14.closeVersionDiff;
            r14 = r7[3];
            r15 = r14.View;
            r40 = r7[13];
            r31 = r40.body;
            r14 = r14.View;
            r30 = r8[20];
            r28 = r35.border;
            if (!(r30 === r28)) { block = 486; continue; }
            r28 = r8[21];
            block = 540; continue;
          case 486:
            r36 = r40.summary;
            r30 = [];
            r30[0] = r36;
            r36 = {borderBottomColor: null};
            r37 = r35.border;
            r36.borderBottomColor = r37;
            r30[1] = r36;
            r36 = r35.border;
            r1 = 20;
            r8[r1] = r36;
            r1 = 21;
            r8[r1] = r30;
            r28 = r30;
          case 540:
            r36 = r8[22];
            r30 = r35.textSecondary;
            if (!(r36 === r30)) { block = 559; continue; }
            r37 = r8[23];
            block = 614; continue;
          case 559:
            r36 = r40.summaryText;
            r30 = [];
            r30[0] = r36;
            r36 = {color: null};
            r38 = r35.textSecondary;
            r36.color = r38;
            r30[1] = r36;
            r36 = r35.textSecondary;
            r1 = 22;
            r8[r1] = r36;
            r1 = 23;
            r8[r1] = r30;
            r37 = r30;
          case 614:
            r5 = r29 === r0;
            r30 = r8[24];
            r29 = r23.additions;
            if (!(r30 === r29)) { block = 685; continue; }
            r30 = r8[25];
            r29 = r23.deletions;
            if (!(r30 === r29)) { block = 685; continue; }
            r30 = r8[26];
            r29 = r23.tooLarge;
            if (!(r30 === r29)) { block = 685; continue; }
            r29 = r8[27];
            if (!(r29 === r34)) { block = 685; continue; }
            r29 = r8[28];
            if (!(r29 === r5)) { block = 685; continue; }
            r36 = r8[29];
            block = 818; continue;
          case 685:
            r29 = r23.tooLarge;
            if (r29) { block = 746; continue; }
            if (r5) { block = 735; continue; }
            r30 = {add: null, del: null};
            r29 = r23.additions;
            r30.add = r29;
            r29 = r23.deletions;
            r30.del = r29;
            r29 = "versions.diff.summary";
            r29 = Reflect.apply(r34, r2, [r29, r30]);
            block = 744; continue;
          case 735:
            r30 = "versions.diff.unchanged";
            r29 = Reflect.apply(r34, r2, [r30]);
          case 744:
            block = 755; continue;
          case 746:
            r30 = "versions.diff.tooLarge";
            r29 = Reflect.apply(r34, r2, [r30]);
          case 755:
            r30 = r23.additions;
            r1 = 24;
            r8[r1] = r30;
            r30 = r23.deletions;
            r1 = 25;
            r8[r1] = r30;
            r30 = r23.tooLarge;
            r1 = 26;
            r8[r1] = r30;
            r1 = 27;
            r8[r1] = r34;
            r1 = 28;
            r8[r1] = r5;
            r1 = 29;
            r8[r1] = r29;
            r36 = r29;
          case 818:
            r29 = r8[30];
            if (!(r29 === r37)) { block = 840; continue; }
            r29 = r8[31];
            if (!(r29 === r36)) { block = 840; continue; }
            r29 = r8[32];
            block = 902; continue;
          case 840:
            r30 = r7[5];
            r41 = r30.jsx;
            r30 = r7[4];
            r38 = r30.default;
            r30 = {style: null, children: null};
            r30.style = r37;
            r30.children = r36;
            r30 = Reflect.apply(r41, r2, [r38, r30]);
            r1 = 30;
            r8[r1] = r37;
            r1 = 31;
            r8[r1] = r36;
            r1 = 32;
            r8[r1] = r30;
            r29 = r30;
          case 902:
            r36 = r23.tooLarge;
            r30 = null;
            if (r36) { block = 1058; continue; }
            r30 = null;
            if (r5) { block = 1058; continue; }
            r36 = r6[14];
            r36 = Reflect.apply(r19, r2, [r36]);
            r36 = r36.DIFF_MAX_LINES;
            r4 = r39 > r36;
            r30 = null;
            if (!r4) { block = 1058; continue; }
            r36 = r7[5];
            r38 = r36.jsx;
            r36 = r7[4];
            r37 = r36.default;
            r36 = {style: null, children: null};
            r41 = r40.note;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r35.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r36.style = r40;
            r40 = {shown: null, total: null};
            r41 = r6[14];
            r41 = Reflect.apply(r19, r2, [r41]);
            r41 = r41.DIFF_MAX_LINES;
            r40.shown = r41;
            r40.total = r39;
            r39 = "versions.diff.truncated";
            r39 = Reflect.apply(r34, r2, [r39, r40]);
            r36.children = r39;
            r30 = Reflect.apply(r38, r2, [r37, r36]);
          case 1058:
            r36 = r35.border;
            r8[r0] = r36;
            r36 = r35.textMuted;
            r0 = 1;
            r8[r0] = r36;
            r35 = r35.textSecondary;
            r0 = 2;
            r8[r0] = r35;
            r35 = r23.additions;
            r0 = 3;
            r8[r0] = r35;
            r35 = r23.deletions;
            r0 = 4;
            r8[r0] = r35;
            r35 = r23.hunks;
            r0 = 5;
            r8[r0] = r35;
            r35 = r23.tooLarge;
            r0 = 6;
            r8[r0] = r35;
            r0 = 7;
            r8[r0] = r34;
            r34 = r20.title;
            r0 = 8;
            r8[r0] = r34;
            r0 = 9;
            r8[r0] = r14;
            r0 = 10;
            r8[r0] = r15;
            r0 = 11;
            r8[r0] = r27;
            r0 = 12;
            r8[r0] = r28;
            r0 = 13;
            r8[r0] = r29;
            r0 = 14;
            r8[r0] = r30;
            r0 = 15;
            r8[r0] = r31;
            r0 = 16;
            r4 = true;
            r8[r0] = r4;
            r0 = 17;
            r8[r0] = r32;
            r0 = 18;
            r8[r0] = r33;
            r0 = 19;
            r8[r0] = r5;
            r17 = r30;
            r21 = r5;
            r9 = r33;
            r10 = r32;
            r11 = true;
            r16 = r31;
            r24 = r29;
            r25 = r28;
            r13 = r27;
            r18 = r15;
            r26 = r14;
          case 1273:
            r14 = r8[33];
            if (!(r14 === r26)) { block = 1311; continue; }
            r14 = r8[34];
            if (!(r14 === r25)) { block = 1311; continue; }
            r14 = r8[35];
            if (!(r14 === r24)) { block = 1311; continue; }
            r14 = r8[36];
            if (!(r14 === r17)) { block = 1311; continue; }
            r15 = r8[37];
            block = 1390; continue;
          case 1311:
            r14 = r7[5];
            r27 = r14.jsxs;
            r14 = {style: null, children: null};
            r14.style = r25;
            r28 = [];
            r28[0] = r24;
            r28[1] = r17;
            r14.children = r28;
            r14 = Reflect.apply(r27, r2, [r26, r14]);
            r0 = 33;
            r8[r0] = r26;
            r0 = 34;
            r8[r0] = r25;
            r0 = 35;
            r8[r0] = r24;
            r0 = 36;
            r8[r0] = r17;
            r0 = 37;
            r8[r0] = r14;
            r15 = r14;
          case 1390:
            r17 = r8[38];
            r14 = r23.hunks;
            if (!(r17 === r14)) { block = 1457; continue; }
            r14 = r8[39];
            if (!(r14 === r22)) { block = 1457; continue; }
            r14 = r8[40];
            if (!(r14 === r21)) { block = 1457; continue; }
            r17 = r8[41];
            r14 = r20.afterLabel;
            if (!(r17 === r14)) { block = 1457; continue; }
            r17 = r8[42];
            r14 = r20.beforeLabel;
            if (!(r17 === r14)) { block = 1457; continue; }
            r14 = r8[43];
            block = 1621; continue;
          case 1457:
            r17 = null;
            if (r21) { block = 1558; continue; }
            r24 = r7[5];
            r26 = r24.jsx;
            r24 = r6[14];
            r24 = Reflect.apply(r19, r2, [r24]);
            r25 = r24.DiffScroller;
            r24 = {hunks: null, resetKey: null};
            r27 = r23.hunks;
            r24.hunks = r27;
            r45 = r20.beforeLabel;
            r43 = r20.afterLabel;
            r27 = globalThis;
            r27 = H.globalValue("HermesInternal");
            r29 = r27.concat;
            r28 = ":";
            r48 = "";
            r47 = r22;
            r46 = r28;
            r44 = r28;
            r27 = Reflect.apply(r29, r48, [r47, r46, r45, r44, r43]);
            r24.resetKey = r27;
            r17 = Reflect.apply(r26, r2, [r25, r24]);
          case 1558:
            r23 = r23.hunks;
            r0 = 38;
            r8[r0] = r23;
            r0 = 39;
            r8[r0] = r22;
            r0 = 40;
            r8[r0] = r21;
            r21 = r20.afterLabel;
            r0 = 41;
            r8[r0] = r21;
            r20 = r20.beforeLabel;
            r0 = 42;
            r8[r0] = r20;
            r0 = 43;
            r8[r0] = r17;
            r14 = r17;
          case 1621:
            r20 = r8[44];
            r17 = globalThis;
            r22 = H.globalValue("Symbol");
            r21 = r22.for;
            r17 = "react.memo_cache_sentinel";
            r17 = Reflect.apply(r21, r22, [r17]);
            if (r20 === r17) { block = 1657; continue; }
            r21 = r8[44];
            block = 1711; continue;
          case 1657:
            r17 = r7[5];
            r22 = r17.jsx;
            r17 = r7[3];
            r20 = r17.View;
            r17 = {style: null};
            r23 = r7[13];
            r23 = r23.edgeZone;
            r17.style = r23;
            r17 = Reflect.apply(r22, r2, [r20, r17]);
            r0 = 44;
            r8[r0] = r17;
            r21 = r17;
          case 1711:
            r17 = r8[45];
            if (!(r17 === r12)) { block = 1725; continue; }
            r17 = r8[46];
            block = 1786; continue;
          case 1725:
            r20 = r7[5];
            r20 = r20.jsx;
            r6 = r6[15];
            r6 = Reflect.apply(r19, r2, [r6]);
            r19 = r6.GestureDetector;
            r6 = {gesture: null, children: null};
            r6.gesture = r12;
            r6.children = r21;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r0 = 45;
            r8[r0] = r12;
            r0 = 46;
            r8[r0] = r6;
            r17 = r6;
          case 1786:
            r6 = r8[47];
            if (!(r6 === r18)) { block = 1832; continue; }
            r6 = r8[48];
            if (!(r6 === r17)) { block = 1832; continue; }
            r6 = r8[49];
            if (!(r6 === r16)) { block = 1832; continue; }
            r6 = r8[50];
            if (!(r6 === r15)) { block = 1832; continue; }
            r6 = r8[51];
            if (!(r6 === r14)) { block = 1832; continue; }
            r12 = r8[52];
            block = 1922; continue;
          case 1832:
            r6 = r7[5];
            r19 = r6.jsxs;
            r6 = {style: null, children: null};
            r6.style = r16;
            r20 = [];
            r20[0] = r15;
            r20[1] = r14;
            r20[2] = r17;
            r6.children = r20;
            r6 = Reflect.apply(r19, r2, [r18, r6]);
            r0 = 47;
            r8[r0] = r18;
            r0 = 48;
            r8[r0] = r17;
            r0 = 49;
            r8[r0] = r16;
            r0 = 50;
            r8[r0] = r15;
            r0 = 51;
            r8[r0] = r14;
            r0 = 52;
            r8[r0] = r6;
            r12 = r6;
          case 1922:
            r6 = r8[53];
            if (!(r6 === r13)) { block = 1968; continue; }
            r6 = r8[54];
            if (!(r6 === r12)) { block = 1968; continue; }
            r6 = r8[55];
            if (!(r6 === r11)) { block = 1968; continue; }
            r6 = r8[56];
            if (!(r6 === r10)) { block = 1968; continue; }
            r6 = r8[57];
            if (!(r6 === r9)) { block = 1968; continue; }
            r6 = r8[58];
            block = 2054; continue;
          case 1968:
            r7 = r7[5];
            r14 = r7.jsx;
            r7 = {visible: null, title: null, onBack: null, children: null};
            r7.visible = r11;
            r7.title = r10;
            r7.onBack = r9;
            r7.children = r12;
            r7 = Reflect.apply(r14, r2, [r13, r7]);
            r0 = 53;
            r8[r0] = r13;
            r0 = 54;
            r8[r0] = r12;
            r0 = 55;
            r8[r0] = r11;
            r0 = 56;
            r8[r0] = r10;
            r0 = 57;
            r8[r0] = r9;
            r0 = 58;
            r8[r0] = r7;
            r6 = r7;
          case 2054:
            return r6;
        }
      }
    }, env);
  }

  // F19104 · _temp
  function make19104(env) {
    return H.capture(function _temp(arg1, arg2) {
      const get_lines = arg2.lines;
      const get_length = get_lines.length;
      return arg1 + get_length;
    }, env);
  }

  // F19105 · GitCompareScreen
  function make19105(env) {
    return H.capture(function GitCompareScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r33 = H.scope(null);
            r10 = arg1;
            r21 = r8[0];
            r7 = r8[1];
            r9 = r7[6];
            r3 = void 0;
            r9 = Reflect.apply(r21, r3, [r9]);
            r9 = r9.c;
            r0 = 77;
            r9 = Reflect.apply(r9, r3, [r0]);
            r22 = r10.view;
            r25 = r10.revision;
            r10 = r7[9];
            r10 = Reflect.apply(r21, r3, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r3, []);
            r17 = r10.colors;
            r10 = r7[10];
            r10 = Reflect.apply(r21, r3, [r10]);
            r10 = r10.useT;
            r24 = Reflect.apply(r10, r3, []);
            r33[0] = r24;
            r10 = r7[11];
            r10 = Reflect.apply(r21, r3, [r10]);
            r11 = r10.useHardwareBack;
            r10 = r7[8];
            r10 = Reflect.apply(r21, r3, [r10]);
            r10 = r10.closeVersionCompare;
            r10 = Reflect.apply(r11, r3, [r10]);
            r10 = r7[12];
            r10 = Reflect.apply(r21, r3, [r10]);
            r12 = r10.useEdgeBackGesture;
            r10 = r7[8];
            r10 = Reflect.apply(r21, r3, [r10]);
            r11 = r10.closeVersionCompare;
            r10 = r7[12];
            r10 = Reflect.apply(r21, r3, [r10]);
            r10 = r10.EDGE_BACK_DISCRETE;
            r13 = Reflect.apply(r12, r3, [r11, r10]);
            r26 = r22.result;
            r11 = r9[0];
            r10 = r17.border;
            if (!(r11 === r10)) { block = 313; continue; }
            r11 = r9[1];
            r10 = r17.textMuted;
            if (!(r11 === r10)) { block = 313; continue; }
            r11 = r9[2];
            r10 = r17.textSecondary;
            if (!(r11 === r10)) { block = 313; continue; }
            r10 = r9[3];
            if (!(r10 === r26)) { block = 313; continue; }
            r10 = r9[4];
            if (!(r10 === r24)) { block = 313; continue; }
            r10 = r9[5];
            if (!(r10 === r22)) { block = 313; continue; }
            r31 = r9[6];
            r20 = r9[7];
            r14 = r9[8];
            r28 = r9[9];
            r27 = r9[10];
            r30 = r9[11];
            r29 = r9[12];
            r19 = r9[13];
            r16 = r9[14];
            r12 = r9[15];
            r11 = r9[16];
            r10 = r9[17];
            r23 = r9[18];
            block = 1799; continue;
          case 313:
            r2 = 0;
            r45 = 0;
            if (r26 === r3) { block = 343; continue; }
            r32 = r26.hunks;
            r18 = r32.reduce;
            r15 = r8[9];
            r45 = Reflect.apply(r18, r32, [r15, r2]);
          case 343:
            r5 = r26 !== r3;
            if (!r5) { block = 365; continue; }
            r15 = r26.hunks;
            r15 = r15.length;
            r5 = r15 === r2;
          case 365:
            r15 = globalThis;
            r34 = H.globalValue("Math");
            r32 = r34.min;
            r18 = r22.versions;
            r18 = r18.length;
            r0 = 1;
            r1 = r18 - r0;
            r36 = H.globalValue("Math");
            r35 = r36.max;
            r18 = r22.selected;
            r18 = Reflect.apply(r35, r36, [r2, r18]);
            r32 = Reflect.apply(r32, r34, [r1, r18]);
            r18 = r9[19];
            if (!(r18 === r32)) { block = 460; continue; }
            r18 = r9[20];
            if (!(r18 === r24)) { block = 460; continue; }
            r34 = r9[21];
            r18 = r22.versions;
            if (!(r34 === r18)) { block = 460; continue; }
            r35 = r9[22];
            block = 551; continue;
          case 460:
            if (r32 > r2) { block = 475; continue; }
            r18 = "notes.versions.beforeSide";
            r18 = Reflect.apply(r24, r3, [r18]);
            block = 514; continue;
          case 475:
            r36 = {n: null};
            r34 = r22.versions;
            r1 = r32 - r0;
            r34 = r34[r1];
            r34 = r34.version;
            r36.n = r34;
            r34 = "notes.versions.beforeLabel";
            r18 = Reflect.apply(r24, r3, [r34, r36]);
          case 514:
            r1 = 19;
            r9[r1] = r32;
            r1 = 20;
            r9[r1] = r24;
            r34 = r22.versions;
            r1 = 21;
            r9[r1] = r34;
            r1 = 22;
            r9[r1] = r18;
            r35 = r18;
          case 551:
            r18 = r22.versions;
            r18 = r18[r32];
            r6 = null;
            r4 = r18 == r6;
            r32 = void 0;
            if (r4) { block = 577; continue; }
            r32 = r18.version;
          case 577:
            if (!(r32 == r6)) { block = 583; continue; }
            r32 = 0;
          case 583:
            r18 = r9[23];
            if (!(r18 === r24)) { block = 605; continue; }
            r18 = r9[24];
            if (!(r18 === r32)) { block = 605; continue; }
            r34 = r9[25];
            block = 649; continue;
          case 605:
            r36 = {n: null};
            r36.n = r32;
            r18 = "notes.versions.afterLabel";
            r18 = Reflect.apply(r24, r3, [r18, r36]);
            r1 = 23;
            r9[r1] = r24;
            r1 = 24;
            r9[r1] = r32;
            r1 = 25;
            r9[r1] = r18;
            r34 = r18;
          case 649:
            r18 = r7[13];
            r18 = Reflect.apply(r21, r3, [r18]);
            r32 = r18.ShellOverlay;
            r18 = r9[26];
            if (!(r18 === r24)) { block = 689; continue; }
            r18 = r9[27];
            if (!(r18 === r22)) { block = 689; continue; }
            r40 = r9[28];
            block = 943; continue;
          case 689:
            r36 = H.globalValue("Math");
            r18 = r36.min;
            r37 = r22.versions;
            r37 = r37.length;
            r1 = r37 - r0;
            r38 = H.globalValue("Math");
            r37 = r38.max;
            r15 = r22.selected;
            r15 = Reflect.apply(r37, r38, [r2, r15]);
            r38 = Reflect.apply(r18, r36, [r1, r15]);
            r15 = r22.versions;
            r15 = r15[r38];
            if (r15 === r3) { block = 889; continue; }
            r18 = r15.hash;
            r37 = "";
            if (r18 === r37) { block = 782; continue; }
            r15 = r15.shortHash;
            block = 791; continue;
          case 782:
            r18 = "notes.versions.working";
            r15 = Reflect.apply(r24, r3, [r18]);
          case 791:
            r4 = r38 > r2;
            r18 = void 0;
            if (!r4) { block = 814; continue; }
            r36 = r22.versions;
            r1 = r38 - r0;
            r18 = r36[r1];
          case 814:
            if (r18 === r3) { block = 836; continue; }
            r36 = r18.hash;
            if (r36 === r37) { block = 836; continue; }
            r36 = r18.shortHash;
            block = 845; continue;
          case 836:
            r18 = "notes.versions.beforeSide";
            r36 = Reflect.apply(r24, r3, [r18]);
          case 845:
            r18 = {name: null, from: null, to: null};
            r37 = r22.target;
            r37 = r37.name;
            r18.name = r37;
            r18.from = r36;
            r18.to = r15;
            r15 = "notes.versions.title";
            r15 = Reflect.apply(r24, r3, [r15, r18]);
            block = 919; continue;
          case 889:
            r36 = {name: null};
            r18 = r22.target;
            r18 = r18.name;
            r36.name = r18;
            r18 = "notes.versions.titlePlain";
            r15 = Reflect.apply(r24, r3, [r18, r36]);
          case 919:
            r1 = 26;
            r9[r1] = r24;
            r1 = 27;
            r9[r1] = r22;
            r1 = 28;
            r9[r1] = r15;
            r40 = r15;
          case 943:
            r15 = r7[8];
            r15 = Reflect.apply(r21, r3, [r15]);
            r41 = r15.closeVersionCompare;
            r15 = r8[3];
            r18 = r15.View;
            r46 = r8[13];
            r39 = r46.body;
            r15 = r15.View;
            r37 = r9[29];
            r36 = r17.border;
            if (!(r37 === r36)) { block = 1000; continue; }
            r36 = r9[30];
            block = 1054; continue;
          case 1000:
            r38 = r46.summary;
            r37 = [];
            r37[0] = r38;
            r38 = {borderBottomColor: null};
            r42 = r17.border;
            r38.borderBottomColor = r42;
            r37[1] = r38;
            r38 = r17.border;
            r1 = 29;
            r9[r1] = r38;
            r1 = 30;
            r9[r1] = r37;
            r36 = r37;
          case 1054:
            r38 = r9[31];
            r37 = r17.textSecondary;
            if (!(r38 === r37)) { block = 1073; continue; }
            r43 = r9[32];
            block = 1128; continue;
          case 1073:
            r38 = r46.summaryText;
            r37 = [];
            r37[0] = r38;
            r38 = {color: null};
            r42 = r17.textSecondary;
            r38.color = r42;
            r37[1] = r38;
            r38 = r17.textSecondary;
            r1 = 31;
            r9[r1] = r38;
            r1 = 32;
            r9[r1] = r37;
            r43 = r37;
          case 1128:
            r37 = r9[33];
            if (!(r37 === r24)) { block = 1153; continue; }
            r37 = r9[34];
            if (!(r37 === r22)) { block = 1153; continue; }
            r42 = r9[35];
            block = 1373; continue;
          case 1153:
            r38 = r22.status;
            r37 = "loading";
            if (r37 === r38) { block = 1340; continue; }
            r37 = "no-repo";
            if (r37 === r38) { block = 1329; continue; }
            r37 = "no-versions";
            if (r37 === r38) { block = 1318; continue; }
            r37 = "binary";
            if (r37 === r38) { block = 1307; continue; }
            r37 = "error";
            if (r37 === r38) { block = 1296; continue; }
            r37 = r22.result;
            if (r37 === r3) { block = 1285; continue; }
            r38 = r37.hunks;
            r38 = r38.length;
            if (r38 === r2) { block = 1274; continue; }
            r38 = {add: null, del: null};
            r44 = r37.additions;
            r38.add = r44;
            r37 = r37.deletions;
            r38.del = r37;
            r37 = "versions.diff.summary";
            r37 = Reflect.apply(r24, r3, [r37, r38]);
            block = 1349; continue;
          case 1274:
            r38 = "versions.diff.unchanged";
            r37 = Reflect.apply(r24, r3, [r38]);
            block = 1349; continue;
          case 1285:
            r38 = "notes.versions.loading";
            r37 = Reflect.apply(r24, r3, [r38]);
            block = 1349; continue;
          case 1296:
            r38 = "notes.versions.failed";
            r37 = Reflect.apply(r24, r3, [r38]);
            block = 1349; continue;
          case 1307:
            r38 = "notes.versions.binary";
            r37 = Reflect.apply(r24, r3, [r38]);
            block = 1349; continue;
          case 1318:
            r38 = "notes.versions.none";
            r37 = Reflect.apply(r24, r3, [r38]);
            block = 1349; continue;
          case 1329:
            r38 = "notes.versions.noRepo";
            r37 = Reflect.apply(r24, r3, [r38]);
            block = 1349; continue;
          case 1340:
            r38 = "notes.versions.loading";
            r37 = Reflect.apply(r24, r3, [r38]);
          case 1349:
            r1 = 33;
            r9[r1] = r24;
            r1 = 34;
            r9[r1] = r22;
            r1 = 35;
            r9[r1] = r37;
            r42 = r37;
          case 1373:
            r37 = r9[36];
            if (!(r37 === r43)) { block = 1395; continue; }
            r37 = r9[37];
            if (!(r37 === r42)) { block = 1395; continue; }
            r37 = r9[38];
            block = 1457; continue;
          case 1395:
            r38 = r8[5];
            r47 = r38.jsx;
            r38 = r8[4];
            r44 = r38.default;
            r38 = {style: null, children: null};
            r38.style = r43;
            r38.children = r42;
            r38 = Reflect.apply(r47, r3, [r44, r38]);
            r1 = 36;
            r9[r1] = r43;
            r1 = 37;
            r9[r1] = r42;
            r1 = 38;
            r9[r1] = r38;
            r37 = r38;
          case 1457:
            r43 = r22.status;
            r42 = "ready";
            r38 = null;
            if (!(r43 === r42)) { block = 1617; continue; }
            r38 = null;
            if (r5) { block = 1617; continue; }
            r42 = r7[14];
            r42 = Reflect.apply(r21, r3, [r42]);
            r42 = r42.DIFF_MAX_LINES;
            r4 = r45 > r42;
            r38 = null;
            if (!r4) { block = 1617; continue; }
            r42 = r8[5];
            r44 = r42.jsx;
            r42 = r8[4];
            r43 = r42.default;
            r42 = {style: null, children: null};
            r47 = r46.note;
            r46 = [];
            r46[0] = r47;
            r47 = {color: null};
            r48 = r17.textMuted;
            r47.color = r48;
            r46[1] = r47;
            r42.style = r46;
            r46 = {shown: null, total: null};
            r47 = r7[14];
            r47 = Reflect.apply(r21, r3, [r47]);
            r47 = r47.DIFF_MAX_LINES;
            r46.shown = r47;
            r46.total = r45;
            r45 = "versions.diff.truncated";
            r45 = Reflect.apply(r24, r3, [r45, r46]);
            r42.children = r45;
            r38 = Reflect.apply(r44, r3, [r43, r42]);
          case 1617:
            r42 = r17.border;
            r9[r2] = r42;
            r42 = r17.textMuted;
            r9[r0] = r42;
            r42 = r17.textSecondary;
            r0 = 2;
            r9[r0] = r42;
            r0 = 3;
            r9[r0] = r26;
            r0 = 4;
            r9[r0] = r24;
            r0 = 5;
            r9[r0] = r22;
            r0 = 6;
            r9[r0] = r15;
            r0 = 7;
            r9[r0] = r18;
            r0 = 8;
            r9[r0] = r32;
            r0 = 9;
            r9[r0] = r34;
            r0 = 10;
            r9[r0] = r35;
            r0 = 11;
            r9[r0] = r36;
            r0 = 12;
            r9[r0] = r37;
            r0 = 13;
            r9[r0] = r38;
            r0 = 14;
            r9[r0] = r39;
            r0 = 15;
            r4 = true;
            r9[r0] = r4;
            r0 = 16;
            r9[r0] = r40;
            r0 = 17;
            r9[r0] = r41;
            r0 = 18;
            r9[r0] = r5;
            r19 = r38;
            r23 = r5;
            r10 = r41;
            r11 = r40;
            r12 = true;
            r16 = r39;
            r29 = r37;
            r30 = r36;
            r27 = r35;
            r28 = r34;
            r14 = r32;
            r20 = r18;
            r31 = r15;
          case 1799:
            r18 = r9[39];
            r15 = r17.textMuted;
            if (!(r18 === r15)) { block = 1847; continue; }
            r18 = r9[40];
            r15 = r22.detail;
            if (!(r18 === r15)) { block = 1847; continue; }
            r18 = r9[41];
            r15 = r22.status;
            if (!(r18 === r15)) { block = 1847; continue; }
            r18 = r9[42];
            block = 1998; continue;
          case 1847:
            r34 = r22.status;
            r32 = "error";
            r15 = null;
            if (!(r34 === r32)) { block = 1952; continue; }
            r32 = r22.detail;
            r15 = null;
            if (!r32) { block = 1952; continue; }
            r32 = r8[5];
            r35 = r32.jsx;
            r32 = r8[4];
            r34 = r32.default;
            r32 = {style: null, children: null};
            r36 = r8[13];
            r37 = r36.note;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r17.textMuted;
            r37.color = r38;
            r36[1] = r37;
            r32.style = r36;
            r36 = r22.detail;
            r32.children = r36;
            r15 = Reflect.apply(r35, r3, [r34, r32]);
          case 1952:
            r17 = r17.textMuted;
            r0 = 39;
            r9[r0] = r17;
            r17 = r22.detail;
            r0 = 40;
            r9[r0] = r17;
            r17 = r22.status;
            r0 = 41;
            r9[r0] = r17;
            r0 = 42;
            r9[r0] = r15;
            r18 = r15;
          case 1998:
            r15 = r9[43];
            if (!(r15 === r31)) { block = 2044; continue; }
            r15 = r9[44];
            if (!(r15 === r30)) { block = 2044; continue; }
            r15 = r9[45];
            if (!(r15 === r29)) { block = 2044; continue; }
            r15 = r9[46];
            if (!(r15 === r19)) { block = 2044; continue; }
            r15 = r9[47];
            if (!(r15 === r18)) { block = 2044; continue; }
            r15 = r9[48];
            block = 2134; continue;
          case 2044:
            r17 = r8[5];
            r32 = r17.jsxs;
            r17 = {style: null, children: null};
            r17.style = r30;
            r34 = [];
            r34[0] = r29;
            r34[1] = r19;
            r34[2] = r18;
            r17.children = r34;
            r17 = Reflect.apply(r32, r3, [r31, r17]);
            r0 = 43;
            r9[r0] = r31;
            r0 = 44;
            r9[r0] = r30;
            r0 = 45;
            r9[r0] = r29;
            r0 = 46;
            r9[r0] = r19;
            r0 = 47;
            r9[r0] = r18;
            r0 = 48;
            r9[r0] = r17;
            r15 = r17;
          case 2134:
            r17 = r9[49];
            if (!(r17 === r22)) { block = 2148; continue; }
            r19 = r9[50];
            block = 2194; continue;
          case 2148:
            r17 = r8[5];
            r29 = r17.jsx;
            r18 = r8[10];
            r17 = {view: null};
            r17.view = r22;
            r17 = Reflect.apply(r29, r3, [r18, r17]);
            r0 = 49;
            r9[r0] = r22;
            r0 = 50;
            r9[r0] = r17;
            r19 = r17;
          case 2194:
            r17 = r9[51];
            if (!(r17 === r28)) { block = 2291; continue; }
            r17 = r9[52];
            if (!(r17 === r27)) { block = 2291; continue; }
            r17 = r9[53];
            if (!(r17 === r26)) { block = 2291; continue; }
            r17 = r9[54];
            if (!(r17 === r25)) { block = 2291; continue; }
            r17 = r9[55];
            if (!(r17 === r24)) { block = 2291; continue; }
            r17 = r9[56];
            if (!(r17 === r23)) { block = 2291; continue; }
            r18 = r9[57];
            r17 = r22.layout;
            if (!(r18 === r17)) { block = 2291; continue; }
            r18 = r9[58];
            r17 = r22.selected;
            if (!(r18 === r17)) { block = 2291; continue; }
            r18 = r9[59];
            r17 = r22.status;
            if (!(r18 === r17)) { block = 2291; continue; }
            r18 = r9[60];
            block = 2658; continue;
          case 2291:
            r30 = r22.status;
            r29 = "ready";
            r17 = null;
            if (!(r30 === r29)) { block = 2569; continue; }
            r17 = null;
            if (r26 === r3) { block = 2569; continue; }
            r17 = null;
            if (r23) { block = 2569; continue; }
            r30 = r22.layout;
            r29 = "split";
            if (r30 === r29) { block = 2450; continue; }
            r29 = r8[5];
            r31 = r29.jsx;
            r29 = r7[14];
            r29 = Reflect.apply(r21, r3, [r29]);
            r30 = r29.DiffScroller;
            r29 = {hunks: null, resetKey: null, truncatedLabel: null};
            r32 = r26.hunks;
            r29.hunks = r32;
            r51 = r22.selected;
            r49 = r22.layout;
            r32 = globalThis;
            r32 = H.globalValue("HermesInternal");
            r35 = r32.concat;
            r34 = ":";
            r54 = "";
            r53 = r25;
            r52 = r34;
            r50 = r34;
            r32 = Reflect.apply(r35, r54, [r53, r52, r51, r50, r49]);
            r29.resetKey = r32;
            r32 = make30053(r33);
            r29.truncatedLabel = r32;
            r29 = Reflect.apply(r31, r3, [r30, r29]);
            block = 2566; continue;
          case 2450:
            r30 = r8[5];
            r32 = r30.jsx;
            r30 = r7[14];
            r30 = Reflect.apply(r21, r3, [r30]);
            r31 = r30.DiffSplitScroller;
            r30 = {hunks: null, beforeLabel: null, afterLabel: null, resetKey: null, truncatedLabel: null};
            r34 = r26.hunks;
            r30.hunks = r34;
            r30.beforeLabel = r27;
            r30.afterLabel = r28;
            r51 = r22.selected;
            r49 = r22.layout;
            r34 = globalThis;
            r34 = H.globalValue("HermesInternal");
            r36 = r34.concat;
            r35 = ":";
            r54 = "";
            r53 = r25;
            r52 = r35;
            r50 = r35;
            r34 = Reflect.apply(r36, r54, [r53, r52, r51, r50, r49]);
            r30.resetKey = r34;
            r33 = make30052(r33);
            r30.truncatedLabel = r33;
            r29 = Reflect.apply(r32, r3, [r31, r30]);
          case 2566:
            r17 = r29;
          case 2569:
            r0 = 51;
            r9[r0] = r28;
            r0 = 52;
            r9[r0] = r27;
            r0 = 53;
            r9[r0] = r26;
            r0 = 54;
            r9[r0] = r25;
            r0 = 55;
            r9[r0] = r24;
            r0 = 56;
            r9[r0] = r23;
            r23 = r22.layout;
            r0 = 57;
            r9[r0] = r23;
            r23 = r22.selected;
            r0 = 58;
            r9[r0] = r23;
            r22 = r22.status;
            r0 = 59;
            r9[r0] = r22;
            r0 = 60;
            r9[r0] = r17;
            r18 = r17;
          case 2658:
            r22 = r9[61];
            r17 = globalThis;
            r24 = H.globalValue("Symbol");
            r23 = r24.for;
            r17 = "react.memo_cache_sentinel";
            r17 = Reflect.apply(r23, r24, [r17]);
            if (r22 === r17) { block = 2694; continue; }
            r23 = r9[61];
            block = 2748; continue;
          case 2694:
            r17 = r8[5];
            r24 = r17.jsx;
            r17 = r8[3];
            r22 = r17.View;
            r17 = {style: null};
            r25 = r8[13];
            r25 = r25.edgeZone;
            r17.style = r25;
            r17 = Reflect.apply(r24, r3, [r22, r17]);
            r0 = 61;
            r9[r0] = r17;
            r23 = r17;
          case 2748:
            r17 = r9[62];
            if (!(r17 === r13)) { block = 2762; continue; }
            r17 = r9[63];
            block = 2823; continue;
          case 2762:
            r22 = r8[5];
            r22 = r22.jsx;
            r7 = r7[15];
            r7 = Reflect.apply(r21, r3, [r7]);
            r21 = r7.GestureDetector;
            r7 = {gesture: null, children: null};
            r7.gesture = r13;
            r7.children = r23;
            r7 = Reflect.apply(r22, r3, [r21, r7]);
            r0 = 62;
            r9[r0] = r13;
            r0 = 63;
            r9[r0] = r7;
            r17 = r7;
          case 2823:
            r7 = r9[64];
            if (!(r7 === r20)) { block = 2877; continue; }
            r7 = r9[65];
            if (!(r7 === r19)) { block = 2877; continue; }
            r7 = r9[66];
            if (!(r7 === r18)) { block = 2877; continue; }
            r7 = r9[67];
            if (!(r7 === r17)) { block = 2877; continue; }
            r7 = r9[68];
            if (!(r7 === r16)) { block = 2877; continue; }
            r7 = r9[69];
            if (!(r7 === r15)) { block = 2877; continue; }
            r13 = r9[70];
            block = 2978; continue;
          case 2877:
            r7 = r8[5];
            r21 = r7.jsxs;
            r7 = {style: null, children: null};
            r7.style = r16;
            r22 = [];
            r22[0] = r15;
            r22[1] = r19;
            r22[2] = r18;
            r22[3] = r17;
            r7.children = r22;
            r7 = Reflect.apply(r21, r3, [r20, r7]);
            r0 = 64;
            r9[r0] = r20;
            r0 = 65;
            r9[r0] = r19;
            r0 = 66;
            r9[r0] = r18;
            r0 = 67;
            r9[r0] = r17;
            r0 = 68;
            r9[r0] = r16;
            r0 = 69;
            r9[r0] = r15;
            r0 = 70;
            r9[r0] = r7;
            r13 = r7;
          case 2978:
            r7 = r9[71];
            if (!(r7 === r14)) { block = 3024; continue; }
            r7 = r9[72];
            if (!(r7 === r13)) { block = 3024; continue; }
            r7 = r9[73];
            if (!(r7 === r12)) { block = 3024; continue; }
            r7 = r9[74];
            if (!(r7 === r11)) { block = 3024; continue; }
            r7 = r9[75];
            if (!(r7 === r10)) { block = 3024; continue; }
            r7 = r9[76];
            block = 3110; continue;
          case 3024:
            r8 = r8[5];
            r15 = r8.jsx;
            r8 = {visible: null, title: null, onBack: null, children: null};
            r8.visible = r12;
            r8.title = r11;
            r8.onBack = r10;
            r8.children = r13;
            r8 = Reflect.apply(r15, r3, [r14, r8]);
            r0 = 71;
            r9[r0] = r14;
            r0 = 72;
            r9[r0] = r13;
            r0 = 73;
            r9[r0] = r12;
            r0 = 74;
            r9[r0] = r11;
            r0 = 75;
            r9[r0] = r10;
            r0 = 76;
            r9[r0] = r8;
            r7 = r8;
          case 3110:
            return r7;
        }
      }
    }, env);
  }

  // F19106 · _temp2
  function make19106(env) {
    return H.capture(function _temp2(arg1, arg2) {
      const get_lines = arg2.lines;
      const get_length = get_lines.length;
      return arg1 + get_length;
    }, env);
  }

  // F19107 · VersionPicker
  function make19107(env) {
    return H.capture(function VersionPicker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = H.scope(env);
            r8 = r4[0];
            r7 = r4[1];
            r3 = r7[6];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.c;
            r0 = 61;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r9 = r3.view;
            r6[0] = r9;
            r3 = r7[9];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r3 = r3.colors;
            r6[1] = r3;
            r7 = r7[10];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.useT;
            r7 = Reflect.apply(r7, r1, []);
            r6[2] = r7;
            r8 = r9.versions;
            r8 = r8.length;
            r0 = 0;
            if (r8 === r0) { block = 1941; continue; }
            r10 = r5[0];
            r8 = r3.border;
            if (!(r10 === r8)) { block = 139; continue; }
            r8 = r5[1];
            block = 195; continue;
          case 139:
            r10 = r4[13];
            r11 = r10.pickerRow;
            r10 = [];
            r10[0] = r11;
            r11 = {borderBottomColor: null};
            r12 = r3.border;
            r11.borderBottomColor = r12;
            r10[1] = r11;
            r11 = r3.border;
            r5[r0] = r11;
            r0 = 1;
            r5[r0] = r10;
            r8 = r10;
          case 195:
            r11 = r5[2];
            r10 = r3.accent;
            if (!(r11 === r10)) { block = 278; continue; }
            r11 = r5[3];
            r10 = r3.border;
            if (!(r11 === r10)) { block = 278; continue; }
            r11 = r5[4];
            r10 = r3.text;
            if (!(r11 === r10)) { block = 278; continue; }
            r10 = r5[5];
            if (!(r10 === r7)) { block = 278; continue; }
            r11 = r5[6];
            r10 = r9.selected;
            if (!(r11 === r10)) { block = 278; continue; }
            r11 = r5[7];
            r10 = r9.versions;
            if (!(r11 === r10)) { block = 278; continue; }
            r11 = r5[8];
            block = 508; continue;
          case 278:
            r12 = r5[9];
            r10 = r3.accent;
            if (!(r12 === r10)) { block = 344; continue; }
            r12 = r5[10];
            r10 = r3.border;
            if (!(r12 === r10)) { block = 344; continue; }
            r12 = r5[11];
            r10 = r3.text;
            if (!(r12 === r10)) { block = 344; continue; }
            r10 = r5[12];
            if (!(r10 === r7)) { block = 344; continue; }
            r12 = r5[13];
            r10 = r9.selected;
            if (!(r12 === r10)) { block = 344; continue; }
            r12 = r5[14];
            block = 414; continue;
          case 344:
            r6 = make30054(r6);
            r10 = r3.accent;
            r0 = 9;
            r5[r0] = r10;
            r10 = r3.border;
            r0 = 10;
            r5[r0] = r10;
            r10 = r3.text;
            r0 = 11;
            r5[r0] = r10;
            r0 = 12;
            r5[r0] = r7;
            r10 = r9.selected;
            r0 = 13;
            r5[r0] = r10;
            r0 = 14;
            r5[r0] = r6;
            r12 = r6;
          case 414:
            r10 = r9.versions;
            r6 = r10.map;
            r6 = Reflect.apply(r6, r10, [r12]);
            r10 = r3.accent;
            r0 = 2;
            r5[r0] = r10;
            r10 = r3.border;
            r0 = 3;
            r5[r0] = r10;
            r10 = r3.text;
            r0 = 4;
            r5[r0] = r10;
            r0 = 5;
            r5[r0] = r7;
            r10 = r9.selected;
            r0 = 6;
            r5[r0] = r10;
            r10 = r9.versions;
            r0 = 7;
            r5[r0] = r10;
            r0 = 8;
            r5[r0] = r6;
            r11 = r6;
          case 508:
            r6 = r5[15];
            if (!(r6 === r11)) { block = 522; continue; }
            r6 = r5[16];
            block = 602; continue;
          case 522:
            r10 = r4[5];
            r13 = r10.jsx;
            r10 = r4[3];
            r12 = r10.ScrollView;
            r10 = {horizontal: true, style: null, contentContainerStyle: null, showsHorizontalScrollIndicator: false, children: null};
            r14 = r4[13];
            r15 = r14.versionPills;
            r10.style = r15;
            r14 = r14.pills;
            r10.contentContainerStyle = r14;
            r10.children = r11;
            r10 = Reflect.apply(r13, r1, [r12, r10]);
            r0 = 15;
            r5[r0] = r11;
            r0 = 16;
            r5[r0] = r10;
            r6 = r10;
          case 602:
            r11 = r5[17];
            r10 = globalThis;
            r13 = H.globalValue("Symbol");
            r12 = r13.for;
            r10 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r12, r13, [r10]);
            if (r11 === r10) { block = 638; continue; }
            r13 = r5[17];
            block = 676; continue;
          case 638:
            r11 = r4[13];
            r12 = r11.pills;
            r10 = [];
            r10[0] = r12;
            r11 = r11.layoutPills;
            r10[1] = r11;
            r0 = 17;
            r5[r0] = r10;
            r13 = r10;
          case 676:
            r10 = r9.layout;
            r11 = "unified";
            r2 = r10 === r11;
            r10 = r5[18];
            if (!(r10 === r2)) { block = 706; continue; }
            r15 = r5[19];
            block = 733; continue;
          case 706:
            r10 = {selected: null};
            r10.selected = r2;
            r0 = 18;
            r5[r0] = r2;
            r0 = 19;
            r5[r0] = r10;
            r15 = r10;
          case 733:
            r10 = r5[20];
            if (!(r10 === r7)) { block = 747; continue; }
            r14 = r5[21];
            block = 773; continue;
          case 747:
            r10 = "notes.versions.unified";
            r10 = Reflect.apply(r7, r1, [r10]);
            r0 = 20;
            r5[r0] = r7;
            r0 = 21;
            r5[r0] = r10;
            r14 = r10;
          case 773:
            r10 = r9.layout;
            if (r10 === r11) { block = 790; continue; }
            r16 = r3.border;
            block = 795; continue;
          case 790:
            r16 = r3.accent;
          case 795:
            r10 = r5[22];
            if (!(r10 === r16)) { block = 809; continue; }
            r12 = r5[23];
            block = 858; continue;
          case 809:
            r10 = r4[13];
            r17 = r10.pill;
            r10 = [];
            r10[0] = r17;
            r17 = {borderColor: null};
            r17.borderColor = r16;
            r10[1] = r17;
            r0 = 22;
            r5[r0] = r16;
            r0 = 23;
            r5[r0] = r10;
            r12 = r10;
          case 858:
            r10 = r9.layout;
            if (r10 === r11) { block = 875; continue; }
            r11 = r3.text;
            block = 880; continue;
          case 875:
            r11 = r3.accent;
          case 880:
            r10 = r5[24];
            if (!(r10 === r11)) { block = 894; continue; }
            r17 = r5[25];
            block = 943; continue;
          case 894:
            r10 = r4[13];
            r16 = r10.pillText;
            r10 = [];
            r10[0] = r16;
            r16 = {color: null};
            r16.color = r11;
            r10[1] = r16;
            r0 = 24;
            r5[r0] = r11;
            r0 = 25;
            r5[r0] = r10;
            r17 = r10;
          case 943:
            r10 = r5[26];
            if (!(r10 === r7)) { block = 957; continue; }
            r11 = r5[27];
            block = 983; continue;
          case 957:
            r10 = "notes.versions.unified";
            r10 = Reflect.apply(r7, r1, [r10]);
            r0 = 26;
            r5[r0] = r7;
            r0 = 27;
            r5[r0] = r10;
            r11 = r10;
          case 983:
            r10 = r5[28];
            if (!(r10 === r17)) { block = 1005; continue; }
            r10 = r5[29];
            if (!(r10 === r11)) { block = 1005; continue; }
            r16 = r5[30];
            block = 1071; continue;
          case 1005:
            r10 = r4[5];
            r19 = r10.jsx;
            r10 = r4[4];
            r18 = r10.default;
            r10 = {style: null, numberOfLines: 1, children: null};
            r10.style = r17;
            r10.children = r11;
            r10 = Reflect.apply(r19, r1, [r18, r10]);
            r0 = 28;
            r5[r0] = r17;
            r0 = 29;
            r5[r0] = r11;
            r0 = 30;
            r5[r0] = r10;
            r16 = r10;
          case 1071:
            r10 = r5[31];
            if (!(r10 === r16)) { block = 1109; continue; }
            r10 = r5[32];
            if (!(r10 === r15)) { block = 1109; continue; }
            r10 = r5[33];
            if (!(r10 === r14)) { block = 1109; continue; }
            r10 = r5[34];
            if (!(r10 === r12)) { block = 1109; continue; }
            r10 = r5[35];
            block = 1205; continue;
          case 1109:
            r11 = r4[5];
            r18 = r11.jsx;
            r11 = r4[3];
            r17 = r11.Pressable;
            r11 = {onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, children: null};
            r19 = r4[12];
            r11.onPress = r19;
            r11.accessibilityState = r15;
            r11.accessibilityLabel = r14;
            r11.style = r12;
            r11.children = r16;
            r11 = Reflect.apply(r18, r1, [r17, r11]);
            r0 = 31;
            r5[r0] = r16;
            r0 = 32;
            r5[r0] = r15;
            r0 = 33;
            r5[r0] = r14;
            r0 = 34;
            r5[r0] = r12;
            r0 = 35;
            r5[r0] = r11;
            r10 = r11;
          case 1205:
            r11 = r9.layout;
            r15 = "split";
            r2 = r11 === r15;
            r11 = r5[36];
            if (!(r11 === r2)) { block = 1233; continue; }
            r14 = r5[37];
            block = 1260; continue;
          case 1233:
            r11 = {selected: null};
            r11.selected = r2;
            r0 = 36;
            r5[r0] = r2;
            r0 = 37;
            r5[r0] = r11;
            r14 = r11;
          case 1260:
            r11 = r5[38];
            if (!(r11 === r7)) { block = 1274; continue; }
            r12 = r5[39];
            block = 1300; continue;
          case 1274:
            r11 = "notes.versions.split";
            r11 = Reflect.apply(r7, r1, [r11]);
            r0 = 38;
            r5[r0] = r7;
            r0 = 39;
            r5[r0] = r11;
            r12 = r11;
          case 1300:
            r11 = r9.layout;
            if (r11 === r15) { block = 1317; continue; }
            r17 = r3.border;
            block = 1322; continue;
          case 1317:
            r17 = r3.accent;
          case 1322:
            r11 = r5[40];
            if (!(r11 === r17)) { block = 1336; continue; }
            r11 = r5[41];
            block = 1385; continue;
          case 1336:
            r16 = r4[13];
            r18 = r16.pill;
            r16 = [];
            r16[0] = r18;
            r18 = {borderColor: null};
            r18.borderColor = r17;
            r16[1] = r18;
            r0 = 40;
            r5[r0] = r17;
            r0 = 41;
            r5[r0] = r16;
            r11 = r16;
          case 1385:
            r9 = r9.layout;
            if (r9 === r15) { block = 1402; continue; }
            r9 = r3.text;
            block = 1407; continue;
          case 1402:
            r9 = r3.accent;
          case 1407:
            r3 = r5[42];
            if (!(r3 === r9)) { block = 1421; continue; }
            r15 = r5[43];
            block = 1470; continue;
          case 1421:
            r3 = r4[13];
            r16 = r3.pillText;
            r3 = [];
            r3[0] = r16;
            r16 = {color: null};
            r16.color = r9;
            r3[1] = r16;
            r0 = 42;
            r5[r0] = r9;
            r0 = 43;
            r5[r0] = r3;
            r15 = r3;
          case 1470:
            r3 = r5[44];
            if (!(r3 === r7)) { block = 1484; continue; }
            r9 = r5[45];
            block = 1510; continue;
          case 1484:
            r3 = "notes.versions.split";
            r3 = Reflect.apply(r7, r1, [r3]);
            r0 = 44;
            r5[r0] = r7;
            r0 = 45;
            r5[r0] = r3;
            r9 = r3;
          case 1510:
            r3 = r5[46];
            if (!(r3 === r15)) { block = 1532; continue; }
            r3 = r5[47];
            if (!(r3 === r9)) { block = 1532; continue; }
            r7 = r5[48];
            block = 1598; continue;
          case 1532:
            r3 = r4[5];
            r17 = r3.jsx;
            r3 = r4[4];
            r16 = r3.default;
            r3 = {style: null, numberOfLines: 1, children: null};
            r3.style = r15;
            r3.children = r9;
            r3 = Reflect.apply(r17, r1, [r16, r3]);
            r0 = 46;
            r5[r0] = r15;
            r0 = 47;
            r5[r0] = r9;
            r0 = 48;
            r5[r0] = r3;
            r7 = r3;
          case 1598:
            r3 = r5[49];
            if (!(r3 === r14)) { block = 1636; continue; }
            r3 = r5[50];
            if (!(r3 === r12)) { block = 1636; continue; }
            r3 = r5[51];
            if (!(r3 === r11)) { block = 1636; continue; }
            r3 = r5[52];
            if (!(r3 === r7)) { block = 1636; continue; }
            r9 = r5[53];
            block = 1732; continue;
          case 1636:
            r3 = r4[5];
            r16 = r3.jsx;
            r3 = r4[3];
            r15 = r3.Pressable;
            r3 = {onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, children: null};
            r17 = r4[11];
            r3.onPress = r17;
            r3.accessibilityState = r14;
            r3.accessibilityLabel = r12;
            r3.style = r11;
            r3.children = r7;
            r3 = Reflect.apply(r16, r1, [r15, r3]);
            r0 = 49;
            r5[r0] = r14;
            r0 = 50;
            r5[r0] = r12;
            r0 = 51;
            r5[r0] = r11;
            r0 = 52;
            r5[r0] = r7;
            r0 = 53;
            r5[r0] = r3;
            r9 = r3;
          case 1732:
            r3 = r5[54];
            if (!(r3 === r10)) { block = 1754; continue; }
            r3 = r5[55];
            if (!(r3 === r9)) { block = 1754; continue; }
            r7 = r5[56];
            block = 1828; continue;
          case 1754:
            r3 = r4[5];
            r12 = r3.jsxs;
            r3 = r4[3];
            r11 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r13;
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 54;
            r5[r0] = r10;
            r0 = 55;
            r5[r0] = r9;
            r0 = 56;
            r5[r0] = r3;
            r7 = r3;
          case 1828:
            r3 = r5[57];
            if (!(r3 === r8)) { block = 1858; continue; }
            r3 = r5[58];
            if (!(r3 === r7)) { block = 1858; continue; }
            r3 = r5[59];
            if (!(r3 === r6)) { block = 1858; continue; }
            r3 = r5[60];
            block = 1939; continue;
          case 1858:
            r9 = r4[5];
            r10 = r9.jsxs;
            r4 = r4[3];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r8;
            r11 = [];
            r11[0] = r6;
            r11[1] = r7;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 57;
            r5[r0] = r8;
            r0 = 58;
            r5[r0] = r7;
            r0 = 59;
            r5[r0] = r6;
            r0 = 60;
            r5[r0] = r4;
            r3 = r4;
          case 1939:
            return r3;
          case 1941:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F19108 · _temp4
  function make19108(env) {
    return H.capture(function _temp4() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_setVersionCompareLayout = value4.setVersionCompareLayout;
      return get_setVersionCompareLayout("split");
    }, env);
  }

  // F19109 · _temp3
  function make19109(env) {
    return H.capture(function _temp3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_setVersionCompareLayout = value4.setVersionCompareLayout;
      return get_setVersionCompareLayout("unified");
    }, env);
  }

  // F30050 · t0
  function make30050(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_subscribeVersionDiff = value4.subscribeVersionDiff;
      const value5 = make35681(env);
      return get_subscribeVersionDiff(value5);
    }, env);
  }

  // F30051 · t2
  function make30051(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_subscribeVersionCompare = value4.subscribeVersionCompare;
      const value5 = make35682(env);
      return get_subscribeVersionCompare(value5);
    }, env);
  }

  // F30052 · truncatedLabel
  function make30052(env) {
    return H.capture(function truncatedLabel(arg1, arg2) {
      const value = env[0];
      const value2 = {shown: null, total: null};
      value2.shown = arg1;
      value2.total = arg2;
      return value("versions.diff.truncated", value2);
    }, env);
  }

  // F30053 · truncatedLabel
  function make30053(env) {
    return H.capture(function truncatedLabel(arg1, arg2) {
      const value = env[0];
      const value2 = {shown: null, total: null};
      value2.shown = arg1;
      value2.total = arg2;
      return value("versions.diff.truncated", value2);
    }, env);
  }

  // F30054 · _t9
  function make30054(env) {
    return H.capture(function _t9(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r7 = env.p;
      r8 = H.scope(r7);
      r2 = arg1;
      r4 = arg2;
      r8[0] = r4;
      r3 = r6[0];
      r3 = r3.selected;
      r0 = r4 === r3;
      r9 = r7[5];
      r5 = r9.jsx;
      r3 = r7[3];
      r4 = r3.Pressable;
      r3 = {onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, children: null};
      r8 = make35683(r8);
      r3.onPress = r8;
      r8 = {selected: null};
      r8.selected = r0;
      r3.accessibilityState = r8;
      r10 = r2.hash;
      r8 = "";
      if (!(r10 === r8)) {
        r11 = r6[2];
        r12 = {n: null, hash: null};
        r10 = r2.version;
        r12.n = r10;
        r10 = r2.shortHash;
        r12.hash = r10;
        r10 = "notes.versions.pick";
        r1 = void 0;
        r10 = Reflect.apply(r11, r1, [r10, r12]);
        r12 = r11;
      } else {
        r13 = r6[2];
        r14 = {n: null};
        r11 = r2.version;
        r14.n = r11;
        r11 = "notes.versions.pickWorking";
        r1 = void 0;
        r10 = Reflect.apply(r13, r1, [r11, r14]);
        r12 = r13;
      }
      r3.accessibilityLabel = r10;
      r10 = r7[13];
      r13 = r10.pill;
      r11 = [];
      r11[0] = r13;
      r15 = r6[1];
      if (!(r0)) {
        r14 = r15.border;
        r6 = r15;
      } else {
        r14 = r15.accent;
        r6 = r15;
      }
      r13 = {borderColor: null};
      r13.borderColor = r14;
      r11[1] = r13;
      r3.style = r11;
      r9 = r9.jsx;
      r7 = r7[4];
      r7 = r7.default;
      r11 = r10.pillText;
      r10 = [];
      r10[0] = r11;
      if (!(r0)) {
        r13 = r6.text;
      } else {
        r13 = r6.accent;
      }
      r6 = {style: null, children: null};
      r11 = {color: null};
      r11.color = r13;
      r10[1] = r11;
      r6.style = r10;
      r11 = {n: null};
      r10 = r2.version;
      r11.n = r10;
      r10 = "notes.versions.pill";
      r0 = void 0;
      r10 = Reflect.apply(r12, r0, [r10, r11]);
      r6.children = r10;
      r6 = Reflect.apply(r9, r0, [r7, r6]);
      r3.children = r6;
      r6 = r2.hash;
      r7 = "working";
      if (!(r6 === r8)) {
        r7 = r2.hash;
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r2 = "git-version-";
      r2 = Reflect.apply(r6, r2, [r7]);
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F35681
  function make35681(env) {
    return H.capture(function fn35681(arg1) {
      const value = env[0];
      value(arg1);
      const value2 = env[1];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[7];
      const value6 = value3(value5);
      const get_getVersionDiffRevision = value6.getVersionDiffRevision;
      const value7 = get_getVersionDiffRevision();
      value2(value7);
      return void 0;
    }, env);
  }

  // F35682
  function make35682(env) {
    return H.capture(function fn35682(arg1) {
      const value = env[2];
      value(arg1);
      const value2 = env[3];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[8];
      const value6 = value3(value5);
      const get_getVersionCompareRevision = value6.getVersionCompareRevision;
      const value7 = get_getVersionCompareRevision();
      value2(value7);
      return void 0;
    }, env);
  }

  // F35683 · onPress
  function make35683(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_selectVersion = value4.selectVersion;
      const value5 = env[0];
      get_selectVersion(value5);
      return void 0;
    }, env);
  }

  return make2989(void 0);
};
