// Metro 2904 · WorkflowDock
module.exports = function(H) {
  // F2905
  function make2905(env) {
    return H.capture(function module2904(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make18733(scope);
      scope[8] = make18734(void 0);
      scope[9] = make18735(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18736(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {runsStack: null, row: null, inlineTitle: null, count: null, phaseList: null, phaseHeader: null, phaseTitle: null, phaseMeta: null, phaseStatus: null, memberList: null, memberRow: null, memberLabel: null, memberStatus: null, empty: null};
      const value14 = {flex: 1, flexDirection: "column", gap: null};
      const value15 = dependencies[12];
      const imported9 = metroRequire(value15);
      const get_DOCK_GAP = imported9.DOCK_GAP;
      value14.gap = get_DOCK_GAP;
      value13.runsStack = value14;
      const value16 = {flex: 1};
      value13.row = value16;
      const value17 = {flex: 1, minWidth: 0};
      value13.inlineTitle = value17;
      const value18 = {fontSize: 12, lineHeight: 18};
      value13.count = value18;
      const value19 = {paddingTop: 4, paddingLeft: 12, paddingRight: 28, paddingBottom: 4, gap: 2};
      value13.phaseList = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 6, minHeight: 32, borderRadius: 6, paddingHorizontal: 4, paddingVertical: 4};
      value13.phaseHeader = value20;
      const value21 = {flex: 1, minWidth: 0, fontSize: 12, lineHeight: 20};
      value13.phaseTitle = value21;
      const value22 = {flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 0};
      value13.phaseMeta = value22;
      const value23 = {fontSize: 12, lineHeight: 20};
      value13.phaseStatus = value23;
      const value24 = {paddingLeft: 12, paddingBottom: 4, gap: 2};
      value13.memberList = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 32, borderRadius: 6, paddingHorizontal: 4, paddingVertical: 4};
      value13.memberRow = value25;
      const value26 = {fontSize: 13, lineHeight: 24};
      value13.memberLabel = value26;
      const value27 = {fontSize: 12, lineHeight: 20, textAlign: "right"};
      value13.memberStatus = value27;
      const value28 = {fontSize: 12, lineHeight: 20, paddingTop: 4, paddingLeft: 12, paddingBottom: 6};
      value13.empty = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[10] = value29;
      return void 0;
    }, env);
  }

  // F18733 · WorkflowRunRow
  function make18733(env) {
    return H.capture(function WorkflowRunRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r24 = H.scope(env);
            r10 = arg1;
            r16 = r8[0];
            r7 = r8[1];
            r9 = r7[7];
            r3 = void 0;
            r9 = Reflect.apply(r16, r3, [r9]);
            r9 = r9.c;
            r0 = 99;
            r9 = Reflect.apply(r9, r3, [r0]);
            r18 = r10.run;
            r24[0] = r18;
            r20 = r10.onOpenMember;
            r24[1] = r20;
            r10 = r7[8];
            r10 = Reflect.apply(r16, r3, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r3, []);
            r21 = r10.colors;
            r24[2] = r21;
            r10 = r7[9];
            r10 = Reflect.apply(r16, r3, [r10]);
            r10 = r10.useT;
            r17 = Reflect.apply(r10, r3, []);
            r24[3] = r17;
            r10 = r7[10];
            r10 = Reflect.apply(r16, r3, [r10]);
            r10 = r10.useReduceMotionPreference;
            r10 = Reflect.apply(r10, r3, []);
            r4 = false;
            r6 = r10 === r4;
            r24[4] = r6;
            r10 = r8[3];
            r11 = r10.useState;
            r12 = Reflect.apply(r11, r3, [r4]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r14 = r11;
            r4 = r14 === r3;
            r15 = void 0;
            if (r4) { block = 181; continue; }
            r15 = r12;
          case 181:
            r12 = void 0;
            if (r4) { block = 211; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r14 = r11;
            r5 = r14 === r3;
            r12 = void 0;
            r4 = r5;
            if (r5) { block = 211; continue; }
            r12 = r13;
            r4 = r5;
          case 211:
            r24[5] = r12;
            if (r4) { block = 221; continue; }
            H.close(r11, false);
          case 221:
            r12 = r9[0];
            r38 = globalThis;
            r13 = H.globalValue("Symbol");
            r11 = r13.for;
            r39 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r11, r13, [r39]);
            if (r12 === r11) { block = 257; continue; }
            r11 = r9[0];
            block = 268; continue;
          case 257:
            r12 = {};
            r0 = 0;
            r9[r0] = r12;
            r11 = r12;
          case 268:
            r10 = r10.useState;
            r11 = Reflect.apply(r10, r3, [r11]);
            r12 = r11;
            r10 = H.begin(r12);
            r11 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r13 = r10;
            r4 = r13 === r3;
            r19 = void 0;
            if (r4) { block = 306; continue; }
            r19 = r11;
          case 306:
            r24[6] = r19;
            r11 = void 0;
            if (r4) { block = 340; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r5 = r13 === r3;
            r11 = void 0;
            r4 = r5;
            if (r5) { block = 340; continue; }
            r11 = r12;
            r4 = r5;
          case 340:
            r24[7] = r11;
            if (r4) { block = 350; continue; }
            H.close(r10, false);
          case 350:
            r10 = r9[1];
            if (!(r10 === r21)) { block = 451; continue; }
            r10 = r9[2];
            if (!(r10 === r15)) { block = 451; continue; }
            r10 = r9[3];
            if (!(r10 === r18)) { block = 451; continue; }
            r10 = r9[4];
            if (!(r10 === r17)) { block = 451; continue; }
            r35 = r9[5];
            r32 = r9[6];
            r13 = r9[7];
            r10 = r9[8];
            r31 = r9[9];
            r30 = r9[10];
            r12 = r9[11];
            r33 = r9[12];
            r28 = r9[13];
            r14 = r9[14];
            r27 = r9[15];
            r26 = r9[16];
            r25 = r9[17];
            r23 = r9[18];
            r22 = r9[19];
            r29 = r9[20];
            block = 1925; continue;
          case 451:
            r11 = r7[11];
            r11 = Reflect.apply(r16, r3, [r11]);
            r11 = r11.workflowRunningCount;
            r52 = Reflect.apply(r11, r3, [r18]);
            r11 = r9[21];
            if (!(r11 === r21)) { block = 498; continue; }
            r34 = r9[22];
            r11 = r18.status;
            if (!(r34 === r11)) { block = 498; continue; }
            r49 = r9[23];
            block = 609; continue;
          case 498:
            r36 = r18.status;
            r11 = "running";
            if (r11 === r36) { block = 575; continue; }
            r11 = "completed";
            if (r11 === r36) { block = 567; continue; }
            r11 = "failed";
            if (r11 === r36) { block = 560; continue; }
            r11 = "cancelled";
            if (r11 === r36) { block = 553; continue; }
            r34 = "interrupted";
            r11 = void 0;
            if (!(r34 === r36)) { block = 580; continue; }
            r11 = r21.warn;
            block = 580; continue;
          case 553:
            r11 = r21.textMuted;
            block = 580; continue;
          case 560:
            r11 = r21.error;
            block = 580; continue;
          case 567:
            r11 = r21.success;
            block = 580; continue;
          case 575:
            r11 = r21.accent;
          case 580:
            r0 = 21;
            r9[r0] = r21;
            r34 = r18.status;
            r0 = 22;
            r9[r0] = r34;
            r0 = 23;
            r9[r0] = r11;
            r49 = r11;
          case 609:
            r36 = r18.phases;
            r34 = r36.reduce;
            r11 = r8[9];
            r0 = 0;
            r37 = Reflect.apply(r34, r36, [r11, r0]);
            r34 = r9[24];
            r36 = H.globalValue("Symbol");
            r11 = r36.for;
            r11 = Reflect.apply(r11, r36, [r39]);
            if (r34 === r11) { block = 663; continue; }
            r48 = r9[24];
            block = 678; continue;
          case 663:
            r11 = make29578(r24);
            r1 = 24;
            r9[r1] = r11;
            r48 = r11;
          case 678:
            r11 = r8[4];
            r36 = r11.View;
            r39 = r9[25];
            r34 = r21.border;
            if (!(r39 === r34)) { block = 719; continue; }
            r39 = r9[26];
            r34 = r21.surface;
            if (!(r39 === r34)) { block = 719; continue; }
            r40 = r9[27];
            block = 823; continue;
          case 719:
            r34 = r7[12];
            r34 = Reflect.apply(r16, r3, [r34]);
            r34 = r34.dockStyles;
            r39 = r34.panel;
            r34 = [];
            r34[0] = r39;
            r39 = r8[10];
            r39 = r39.row;
            r34[1] = r39;
            r39 = {borderColor: null, backgroundColor: null};
            r41 = r21.border;
            r39.borderColor = r41;
            r41 = r21.surface;
            r39.backgroundColor = r41;
            r34[2] = r39;
            r39 = r21.border;
            r1 = 25;
            r9[r1] = r39;
            r39 = r21.surface;
            r1 = 26;
            r9[r1] = r39;
            r1 = 27;
            r9[r1] = r34;
            r40 = r34;
          case 823:
            r34 = r8[2];
            r34 = r34.default;
            r41 = r9[28];
            r39 = r21.surface;
            if (!(r41 === r39)) { block = 851; continue; }
            r44 = r9[29];
            block = 878; continue;
          case 851:
            r39 = make29579(r24);
            r41 = r21.surface;
            r1 = 28;
            r9[r1] = r41;
            r1 = 29;
            r9[r1] = r39;
            r44 = r39;
          case 878:
            r39 = r9[30];
            if (!(r39 === r15)) { block = 892; continue; }
            r46 = r9[31];
            block = 919; continue;
          case 892:
            r39 = {expanded: null};
            r39.expanded = r15;
            r1 = 30;
            r9[r1] = r15;
            r1 = 31;
            r9[r1] = r39;
            r46 = r39;
          case 919:
            r47 = r18.name;
            r41 = r9[32];
            r39 = r18.status;
            if (!(r41 === r39)) { block = 951; continue; }
            r39 = r9[33];
            if (!(r39 === r17)) { block = 951; continue; }
            r45 = r9[34];
            block = 1006; continue;
          case 951:
            r39 = r7[11];
            r39 = Reflect.apply(r16, r3, [r39]);
            r41 = r39.workflowStatusLabel;
            r39 = r18.status;
            r39 = Reflect.apply(r41, r3, [r39, r17]);
            r41 = r18.status;
            r1 = 32;
            r9[r1] = r41;
            r1 = 33;
            r9[r1] = r17;
            r1 = 34;
            r9[r1] = r39;
            r45 = r39;
          case 1006:
            r39 = r9[35];
            if (!(r39 === r18)) { block = 1028; continue; }
            r39 = r9[36];
            if (!(r39 === r17)) { block = 1028; continue; }
            r43 = r9[37];
            block = 1073; continue;
          case 1028:
            r39 = r7[11];
            r39 = Reflect.apply(r16, r3, [r39]);
            r39 = r39.workflowMemberCount;
            r39 = Reflect.apply(r39, r3, [r18, r17]);
            r1 = 35;
            r9[r1] = r18;
            r1 = 36;
            r9[r1] = r17;
            r1 = 37;
            r9[r1] = r39;
            r43 = r39;
          case 1073:
            r38 = H.globalValue("HermesInternal");
            r42 = r38.concat;
            r57 = "，";
            r59 = "：";
            r61 = "";
            r60 = r47;
            r58 = r45;
            r56 = r43;
            r47 = Reflect.apply(r42, r61, [r60, r59, r58, r57, r56]);
            r38 = r9[38];
            if (!(r38 === r49)) { block = 1125; continue; }
            r38 = r9[39];
            block = 1182; continue;
          case 1125:
            r39 = r8[6];
            r42 = r39.jsx;
            r39 = r7[12];
            r39 = Reflect.apply(r16, r3, [r39]);
            r41 = r39.DockStatusDot;
            r39 = {color: null};
            r39.color = r49;
            r39 = Reflect.apply(r42, r3, [r41, r39]);
            r1 = 38;
            r9[r1] = r49;
            r1 = 39;
            r9[r1] = r39;
            r38 = r39;
          case 1182:
            r41 = r9[40];
            r39 = r21.text;
            if (!(r41 === r39)) { block = 1201; continue; }
            r42 = r9[41];
            block = 1284; continue;
          case 1201:
            r39 = r7[12];
            r39 = Reflect.apply(r16, r3, [r39]);
            r39 = r39.dockStyles;
            r41 = r39.title;
            r39 = [];
            r39[0] = r41;
            r41 = r8[10];
            r41 = r41.inlineTitle;
            r39[1] = r41;
            r41 = {color: null};
            r43 = r21.text;
            r41.color = r43;
            r39[2] = r41;
            r41 = r21.text;
            r1 = 40;
            r9[r1] = r41;
            r1 = 41;
            r9[r1] = r39;
            r42 = r39;
          case 1284:
            r41 = r9[42];
            r39 = r18.name;
            if (!(r41 === r39)) { block = 1311; continue; }
            r39 = r9[43];
            if (!(r39 === r42)) { block = 1311; continue; }
            r39 = r9[44];
            block = 1387; continue;
          case 1311:
            r41 = r8[6];
            r45 = r41.jsx;
            r41 = r8[5];
            r43 = r41.default;
            r41 = {style: null, numberOfLines: 1, children: null};
            r41.style = r42;
            r50 = r18.name;
            r41.children = r50;
            r41 = Reflect.apply(r45, r3, [r43, r41]);
            r43 = r18.name;
            r1 = 42;
            r9[r1] = r43;
            r1 = 43;
            r9[r1] = r42;
            r1 = 44;
            r9[r1] = r41;
            r39 = r41;
          case 1387:
            r11 = r11.View;
            r53 = r8[10];
            r41 = r53.phaseMeta;
            r43 = r9[45];
            r42 = r21.textMuted;
            if (!(r43 === r42)) { block = 1421; continue; }
            r50 = r9[46];
            block = 1475; continue;
          case 1421:
            r43 = r53.count;
            r42 = [];
            r42[0] = r43;
            r43 = {color: null};
            r45 = r21.textMuted;
            r43.color = r45;
            r42[1] = r43;
            r43 = r21.textMuted;
            r1 = 45;
            r9[r1] = r43;
            r1 = 46;
            r9[r1] = r42;
            r50 = r42;
          case 1475:
            r42 = r9[47];
            if (!(r42 === r18)) { block = 1497; continue; }
            r42 = r9[48];
            if (!(r42 === r17)) { block = 1497; continue; }
            r45 = r9[49];
            block = 1542; continue;
          case 1497:
            r42 = r7[11];
            r42 = Reflect.apply(r16, r3, [r42]);
            r42 = r42.workflowMemberCount;
            r42 = Reflect.apply(r42, r3, [r18, r17]);
            r1 = 47;
            r9[r1] = r18;
            r1 = 48;
            r9[r1] = r17;
            r1 = 49;
            r9[r1] = r42;
            r45 = r42;
          case 1542:
            r42 = r9[50];
            if (!(r42 === r50)) { block = 1564; continue; }
            r42 = r9[51];
            if (!(r42 === r45)) { block = 1564; continue; }
            r42 = r9[52];
            block = 1630; continue;
          case 1564:
            r43 = r8[6];
            r54 = r43.jsx;
            r43 = r8[5];
            r51 = r43.default;
            r43 = {style: null, numberOfLines: 1, children: null};
            r43.style = r50;
            r43.children = r45;
            r43 = Reflect.apply(r54, r3, [r51, r43]);
            r1 = 50;
            r9[r1] = r50;
            r1 = 51;
            r9[r1] = r45;
            r1 = 52;
            r9[r1] = r43;
            r42 = r43;
          case 1630:
            r4 = r52 > r0;
            r43 = null;
            if (!r4) { block = 1733; continue; }
            r45 = r8[6];
            r51 = r45.jsx;
            r45 = r8[5];
            r50 = r45.default;
            r45 = {style: null, numberOfLines: 1, children: null};
            r54 = r53.count;
            r53 = [];
            r53[0] = r54;
            r54 = {color: null};
            r55 = r21.accent;
            r54.color = r55;
            r53[1] = r54;
            r45.style = r53;
            r53 = {count: null};
            r53.count = r52;
            r52 = "chat.workflow.phaseHasRunning";
            r52 = Reflect.apply(r17, r3, [r52, r53]);
            r45.children = r52;
            r43 = Reflect.apply(r51, r3, [r50, r45]);
          case 1733:
            r0 = 1;
            r9[r0] = r21;
            r0 = 2;
            r9[r0] = r15;
            r0 = 3;
            r9[r0] = r18;
            r0 = 4;
            r9[r0] = r17;
            r0 = 5;
            r9[r0] = r11;
            r0 = 6;
            r9[r0] = r34;
            r0 = 7;
            r9[r0] = r36;
            r0 = 8;
            r9[r0] = r37;
            r0 = 9;
            r9[r0] = r38;
            r0 = 10;
            r9[r0] = r39;
            r0 = 11;
            r9[r0] = r40;
            r0 = 12;
            r9[r0] = r41;
            r0 = 13;
            r9[r0] = r42;
            r0 = 14;
            r9[r0] = r43;
            r0 = 15;
            r9[r0] = r44;
            r0 = 16;
            r45 = "button";
            r9[r0] = r45;
            r0 = 17;
            r9[r0] = r46;
            r0 = 18;
            r9[r0] = r47;
            r0 = 19;
            r9[r0] = r48;
            r0 = 20;
            r9[r0] = r49;
            r14 = r43;
            r29 = r49;
            r22 = r48;
            r23 = r47;
            r25 = r46;
            r26 = r45;
            r27 = r44;
            r28 = r42;
            r33 = r41;
            r12 = r40;
            r30 = r39;
            r31 = r38;
            r10 = r37;
            r13 = r36;
            r32 = r34;
            r35 = r11;
          case 1925:
            r11 = r9[53];
            if (!(r11 === r29)) { block = 1939; continue; }
            r36 = r9[54];
            block = 1987; continue;
          case 1939:
            r11 = r8[10];
            r34 = r11.count;
            r11 = [];
            r11[0] = r34;
            r34 = {color: null};
            r34.color = r29;
            r11[1] = r34;
            r0 = 53;
            r9[r0] = r29;
            r0 = 54;
            r9[r0] = r11;
            r36 = r11;
          case 1987:
            r29 = r9[55];
            r11 = r18.status;
            if (!(r29 === r11)) { block = 2014; continue; }
            r11 = r9[56];
            if (!(r11 === r17)) { block = 2014; continue; }
            r29 = r9[57];
            block = 2069; continue;
          case 2014:
            r11 = r7[11];
            r11 = Reflect.apply(r16, r3, [r11]);
            r34 = r11.workflowStatusLabel;
            r11 = r18.status;
            r11 = Reflect.apply(r34, r3, [r11, r17]);
            r34 = r18.status;
            r0 = 55;
            r9[r0] = r34;
            r0 = 56;
            r9[r0] = r17;
            r0 = 57;
            r9[r0] = r11;
            r29 = r11;
          case 2069:
            r11 = r9[58];
            if (!(r11 === r36)) { block = 2091; continue; }
            r11 = r9[59];
            if (!(r11 === r29)) { block = 2091; continue; }
            r34 = r9[60];
            block = 2157; continue;
          case 2091:
            r11 = r8[6];
            r38 = r11.jsx;
            r11 = r8[5];
            r37 = r11.default;
            r11 = {style: null, numberOfLines: 1, children: null};
            r11.style = r36;
            r11.children = r29;
            r11 = Reflect.apply(r38, r3, [r37, r11]);
            r0 = 58;
            r9[r0] = r36;
            r0 = 59;
            r9[r0] = r29;
            r0 = 60;
            r9[r0] = r11;
            r34 = r11;
          case 2157:
            r11 = r9[61];
            if (!(r11 === r35)) { block = 2203; continue; }
            r11 = r9[62];
            if (!(r11 === r34)) { block = 2203; continue; }
            r11 = r9[63];
            if (!(r11 === r33)) { block = 2203; continue; }
            r11 = r9[64];
            if (!(r11 === r28)) { block = 2203; continue; }
            r11 = r9[65];
            if (!(r11 === r14)) { block = 2203; continue; }
            r29 = r9[66];
            block = 2293; continue;
          case 2203:
            r11 = r8[6];
            r36 = r11.jsxs;
            r11 = {style: null, children: null};
            r11.style = r33;
            r37 = [];
            r37[0] = r28;
            r37[1] = r14;
            r37[2] = r34;
            r11.children = r37;
            r11 = Reflect.apply(r36, r3, [r35, r11]);
            r0 = 61;
            r9[r0] = r35;
            r0 = 62;
            r9[r0] = r34;
            r0 = 63;
            r9[r0] = r33;
            r0 = 64;
            r9[r0] = r28;
            r0 = 65;
            r9[r0] = r14;
            r0 = 66;
            r9[r0] = r11;
            r29 = r11;
          case 2293:
            r0 = 0;
            r2 = 0;
            if (!r15) { block = 2303; continue; }
            r2 = 90;
          case 2303:
            r14 = r9[67];
            r11 = r21.textMuted;
            if (!(r14 === r11)) { block = 2322; continue; }
            r14 = r9[68];
            block = 2393; continue;
          case 2322:
            r11 = r8[6];
            r33 = r11.jsx;
            r11 = r7[13];
            r11 = Reflect.apply(r16, r3, [r11]);
            r28 = r11.IconChevronRightOutline14;
            r11 = {size: 14, color: null};
            r34 = r21.textMuted;
            r11.color = r34;
            r11 = Reflect.apply(r33, r3, [r28, r11]);
            r28 = r21.textMuted;
            r1 = 67;
            r9[r1] = r28;
            r1 = 68;
            r9[r1] = r11;
            r14 = r11;
          case 2393:
            r11 = r9[69];
            if (!(r11 === r2)) { block = 2415; continue; }
            r11 = r9[70];
            if (!(r11 === r14)) { block = 2415; continue; }
            r28 = r9[71];
            block = 2483; continue;
          case 2415:
            r11 = r8[6];
            r34 = r11.jsx;
            r11 = r7[14];
            r11 = Reflect.apply(r16, r3, [r11]);
            r33 = r11.SpringRotate;
            r11 = {degrees: null, children: null};
            r11.degrees = r2;
            r11.children = r14;
            r11 = Reflect.apply(r34, r3, [r33, r11]);
            r1 = 69;
            r9[r1] = r2;
            r1 = 70;
            r9[r1] = r14;
            r1 = 71;
            r9[r1] = r11;
            r28 = r11;
          case 2483:
            r11 = r9[72];
            if (!(r11 === r32)) { block = 2572; continue; }
            r11 = r9[73];
            if (!(r11 === r31)) { block = 2572; continue; }
            r11 = r9[74];
            if (!(r11 === r30)) { block = 2572; continue; }
            r11 = r9[75];
            if (!(r11 === r29)) { block = 2572; continue; }
            r11 = r9[76];
            if (!(r11 === r28)) { block = 2572; continue; }
            r11 = r9[77];
            if (!(r11 === r27)) { block = 2572; continue; }
            r11 = r9[78];
            if (!(r11 === r26)) { block = 2572; continue; }
            r11 = r9[79];
            if (!(r11 === r25)) { block = 2572; continue; }
            r11 = r9[80];
            if (!(r11 === r23)) { block = 2572; continue; }
            r11 = r9[81];
            if (!(r11 === r22)) { block = 2572; continue; }
            r11 = r9[82];
            block = 2721; continue;
          case 2572:
            r14 = r8[6];
            r33 = r14.jsxs;
            r14 = {style: null, accessibilityRole: null, accessibilityState: null, accessibilityLabel: null, onPress: null, children: null};
            r14.style = r27;
            r14.accessibilityRole = r26;
            r14.accessibilityState = r25;
            r14.accessibilityLabel = r23;
            r14.onPress = r22;
            r34 = [];
            r34[0] = r31;
            r34[1] = r30;
            r34[2] = r29;
            r34[3] = r28;
            r14.children = r34;
            r14 = Reflect.apply(r33, r3, [r32, r14]);
            r1 = 72;
            r9[r1] = r32;
            r1 = 73;
            r9[r1] = r31;
            r1 = 74;
            r9[r1] = r30;
            r1 = 75;
            r9[r1] = r29;
            r1 = 76;
            r9[r1] = r28;
            r1 = 77;
            r9[r1] = r27;
            r1 = 78;
            r9[r1] = r26;
            r1 = 79;
            r9[r1] = r25;
            r1 = 80;
            r9[r1] = r23;
            r1 = 81;
            r9[r1] = r22;
            r1 = 82;
            r9[r1] = r14;
            r11 = r14;
          case 2721:
            if (!r15) { block = 2728; continue; }
            r15 = r10 > r0;
          case 2728:
            r10 = r9[83];
            if (!(r10 === r6)) { block = 2785; continue; }
            r10 = r9[84];
            if (!(r10 === r21)) { block = 2785; continue; }
            r10 = r9[85];
            if (!(r10 === r20)) { block = 2785; continue; }
            r10 = r9[86];
            if (!(r10 === r19)) { block = 2785; continue; }
            r10 = r9[87];
            if (!(r10 === r18)) { block = 2785; continue; }
            r10 = r9[88];
            if (!(r10 === r17)) { block = 2785; continue; }
            r14 = r9[89];
            block = 3007; continue;
          case 2785:
            r10 = r18.phases;
            r10 = r10.length;
            if (r10 === r0) { block = 2871; continue; }
            r10 = r8[6];
            r23 = r10.jsx;
            r10 = r8[4];
            r22 = r10.View;
            r10 = {style: null, children: null};
            r25 = r8[10];
            r25 = r25.phaseList;
            r10.style = r25;
            r26 = r18.phases;
            r25 = r26.map;
            r24 = make29580(r24);
            r24 = Reflect.apply(r25, r26, [r24]);
            r10.children = r24;
            r10 = Reflect.apply(r23, r3, [r22, r10]);
            block = 2955; continue;
          case 2871:
            r22 = r8[6];
            r24 = r22.jsx;
            r22 = r8[5];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r8[10];
            r26 = r25.empty;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r21.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "chat.workflow.noMembers";
            r25 = Reflect.apply(r17, r3, [r25]);
            r22.children = r25;
            r10 = Reflect.apply(r24, r3, [r23, r22]);
          case 2955:
            r0 = 83;
            r9[r0] = r6;
            r0 = 84;
            r9[r0] = r21;
            r0 = 85;
            r9[r0] = r20;
            r0 = 86;
            r9[r0] = r19;
            r0 = 87;
            r9[r0] = r18;
            r0 = 88;
            r9[r0] = r17;
            r0 = 89;
            r9[r0] = r10;
            r14 = r10;
          case 3007:
            r10 = r9[90];
            if (!(r10 === r6)) { block = 3037; continue; }
            r10 = r9[91];
            if (!(r10 === r15)) { block = 3037; continue; }
            r10 = r9[92];
            if (!(r10 === r14)) { block = 3037; continue; }
            r10 = r9[93];
            block = 3120; continue;
          case 3037:
            r17 = r8[6];
            r17 = r17.jsx;
            r7 = r7[15];
            r7 = Reflect.apply(r16, r3, [r7]);
            r16 = r7.CollapsibleSection;
            r7 = {expanded: null, animate: null, children: null};
            r7.expanded = r15;
            r7.animate = r6;
            r7.children = r14;
            r7 = Reflect.apply(r17, r3, [r16, r7]);
            r0 = 90;
            r9[r0] = r6;
            r0 = 91;
            r9[r0] = r15;
            r0 = 92;
            r9[r0] = r14;
            r0 = 93;
            r9[r0] = r7;
            r10 = r7;
          case 3120:
            r7 = r9[94];
            if (!(r7 === r13)) { block = 3158; continue; }
            r7 = r9[95];
            if (!(r7 === r12)) { block = 3158; continue; }
            r7 = r9[96];
            if (!(r7 === r11)) { block = 3158; continue; }
            r7 = r9[97];
            if (!(r7 === r10)) { block = 3158; continue; }
            r7 = r9[98];
            block = 3237; continue;
          case 3158:
            r8 = r8[6];
            r14 = r8.jsxs;
            r8 = {style: null, children: null};
            r8.style = r12;
            r15 = [];
            r15[0] = r11;
            r15[1] = r10;
            r8.children = r15;
            r8 = Reflect.apply(r14, r3, [r13, r8]);
            r0 = 94;
            r9[r0] = r13;
            r0 = 95;
            r9[r0] = r12;
            r0 = 96;
            r9[r0] = r11;
            r0 = 97;
            r9[r0] = r10;
            r0 = 98;
            r9[r0] = r8;
            r7 = r8;
          case 3237:
            return r7;
        }
      }
    }, env);
  }

  // F18734 · _temp2
  function make18734(env) {
    return H.capture(function _temp2(arg1) {
      return !arg1;
    }, env);
  }

  // F18735 · _temp
  function make18735(env) {
    return H.capture(function _temp(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = arg2;
      r3 = r3.members;
      r1 = null;
      r2 = r3 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r3.length;
      }
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r3 = arg1;
      r3 = r3 + r4;
      return r3;
    }, env);
  }

  // F18736 · WorkflowDock
  function make18736(env) {
    return H.capture(function WorkflowDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r22 = H.scope(env);
            r3 = arg1;
            r23 = r5[0];
            r21 = r5[1];
            r4 = r21[7];
            r2 = void 0;
            r4 = Reflect.apply(r23, r2, [r4]);
            r4 = r4.c;
            r0 = 18;
            r6 = Reflect.apply(r4, r2, [r0]);
            r17 = r3.runs;
            r18 = r3.onOpenMember;
            r22[0] = r18;
            r3 = r6[0];
            if (!(r3 === r18)) { block = 102; continue; }
            r3 = r6[1];
            if (!(r3 === r17)) { block = 102; continue; }
            r12 = r6[2];
            r9 = r6[3];
            r11 = r6[4];
            r10 = r6[5];
            r8 = r6[6];
            r3 = r6[7];
            block = 351; continue;
          case 102:
            r4 = globalThis;
            r13 = H.globalValue("Symbol");
            r7 = r13.for;
            r4 = "react.early_return_sentinel";
            r24 = Reflect.apply(r7, r13, [r4]);
            r7 = r17.filter;
            r4 = r21[11];
            r4 = Reflect.apply(r23, r2, [r4]);
            r4 = r4.workflowHasContent;
            r26 = Reflect.apply(r7, r17, [r4]);
            r19 = r26.length;
            r0 = 0;
            r16 = null;
            r15 = void 0;
            r14 = void 0;
            r13 = void 0;
            r7 = void 0;
            r4 = void 0;
            if (r19 === r0) { block = 280; continue; }
            r19 = r5[4];
            r20 = r19.View;
            r21 = r21[12];
            r21 = Reflect.apply(r23, r2, [r21]);
            r21 = r21.dockStyles;
            r23 = r21.dock;
            r19 = r19.View;
            r21 = r5[10];
            r21 = r21.runsStack;
            r25 = r6[8];
            if (!(r25 === r18)) { block = 233; continue; }
            r25 = r6[9];
            block = 255; continue;
          case 233:
            r22 = make29581(r22);
            r1 = 8;
            r6[r1] = r18;
            r1 = 9;
            r6[r1] = r22;
            r25 = r22;
          case 255:
            r22 = r26.map;
            r14 = Reflect.apply(r22, r26, [r25]);
            r16 = r24;
            r15 = r23;
            r13 = r21;
            r7 = r20;
            r4 = r19;
          case 280:
            r6[r0] = r18;
            r0 = 1;
            r6[r0] = r17;
            r0 = 2;
            r6[r0] = r4;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r13;
            r0 = 5;
            r6[r0] = r14;
            r0 = 6;
            r6[r0] = r15;
            r0 = 7;
            r6[r0] = r16;
            r3 = r16;
            r8 = r15;
            r10 = r14;
            r11 = r13;
            r9 = r7;
            r12 = r4;
          case 351:
            r4 = globalThis;
            r13 = H.globalValue("Symbol");
            r7 = r13.for;
            r4 = "react.early_return_sentinel";
            r4 = Reflect.apply(r7, r13, [r4]);
            if (!(r3 === r4)) { block = 564; continue; }
            r4 = r6[10];
            if (!(r4 === r12)) { block = 412; continue; }
            r4 = r6[11];
            if (!(r4 === r11)) { block = 412; continue; }
            r4 = r6[12];
            if (!(r4 === r10)) { block = 412; continue; }
            r7 = r6[13];
            block = 472; continue;
          case 412:
            r4 = r5[6];
            r13 = r4.jsx;
            r4 = {style: null, children: null};
            r4.style = r11;
            r4.children = r10;
            r4 = Reflect.apply(r13, r2, [r12, r4]);
            r0 = 10;
            r6[r0] = r12;
            r0 = 11;
            r6[r0] = r11;
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r4;
            r7 = r4;
          case 472:
            r4 = r6[14];
            if (!(r4 === r9)) { block = 502; continue; }
            r4 = r6[15];
            if (!(r4 === r8)) { block = 502; continue; }
            r4 = r6[16];
            if (!(r4 === r7)) { block = 502; continue; }
            r4 = r6[17];
            block = 562; continue;
          case 502:
            r5 = r5[6];
            r10 = r5.jsx;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 14;
            r6[r0] = r9;
            r0 = 15;
            r6[r0] = r8;
            r0 = 16;
            r6[r0] = r7;
            r0 = 17;
            r6[r0] = r5;
            r4 = r5;
          case 562:
            return r4;
          case 564:
            return r3;
        }
      }
    }, env);
  }

  // F29576
  function make29576(env) {
    return H.capture(function fn29576(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.status;
      r3 = "failed";
      r0 = r4 === r3;
      if (!(r0)) {
        r4 = r2.status;
        r3 = "cancelled";
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r3 = r2.status;
        r2 = "interrupted";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F29577
  function make29577(env) {
    return H.capture(function fn29577(arg1) {
      const get_status = arg1.status;
      return get_status === "running";
    }, env);
  }

  // F29578 · _t2
  function make29578(env) {
    return H.capture(function _t2() {
      const value = env[5];
      const get_p = env.p;
      const value2 = get_p[8];
      value(value2);
      const value3 = env[7];
      const value4 = {};
      value3(value4);
      return void 0;
    }, env);
  }

  // F29579 · t5
  function make29579(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r4 = r1[0];
      r3 = r1[1];
      r1 = r3[12];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.dockStyles;
      r5 = r1.header;
      r1 = [];
      r1[0] = r5;
      r3 = r3[12];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.dockStyles;
      r3 = r3.stackedHeader;
      r1[1] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.surface;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F29580
  function make29580(env) {
    return H.capture(function fn29580(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      r16 = env;
      r6 = H.scope(env);
      r5 = arg1;
      r6[0] = r5;
      r8 = r16[6];
      r7 = r5.key;
      r15 = r8[r7];
      r3 = null;
      if (!(!(r15 == r3))) {
        r15 = false;
      }
      r6[1] = r15;
      r8 = r5.members;
      if (!(!(r8 == r3))) {
        r8 = [];
      }
      r9 = r8.some;
      r3 = void 0;
      r7 = make29576(r3);
      r7 = Reflect.apply(r9, r8, [r7]);
      r28 = "abnormal";
      r9 = r8;
      r29 = r28;
      if (!(r7)) {
        r8 = r9.some;
        r7 = make29577(r3);
        r7 = Reflect.apply(r8, r9, [r7]);
        r29 = "clean";
        if (r7) {
          r29 = "running";
        }
      }
      r17 = env.p;
      r14 = r17[6];
      r8 = r14.jsxs;
      r13 = r17[4];
      r7 = r13.View;
      r12 = r14.jsxs;
      r9 = r17[2];
      r11 = r9.default;
      r9 = {style: null, accessibilityRole: "button", accessibilityState: null, onPress: null, children: null};
      r10 = make35375(r16);
      r9.style = r10;
      r10 = {expanded: null};
      r10.expanded = r15;
      r9.accessibilityState = r10;
      r6 = make35376(r6);
      r9.onPress = r6;
      r20 = r14.jsx;
      r10 = r17[0];
      r6 = r17[1];
      r18 = r6[14];
      r18 = Reflect.apply(r10, r3, [r18]);
      r19 = r18.SpringRotate;
      r1 = 0;
      r0 = 0;
      if (r15) {
        r0 = 90;
      }
      r18 = {degrees: null, children: null};
      r18.degrees = r0;
      r24 = r14.jsx;
      r21 = r6[13];
      r21 = Reflect.apply(r10, r3, [r21]);
      r22 = r21.IconChevronRightOutline14;
      r21 = {size: 14, color: null};
      r23 = r16[2];
      r25 = r23.textMuted;
      r21.color = r25;
      r21 = Reflect.apply(r24, r3, [r22, r21]);
      r18.children = r21;
      r19 = Reflect.apply(r20, r3, [r19, r18]);
      r18 = [];
      r18[0] = r19;
      r21 = r14.jsx;
      r24 = r17[5];
      r20 = r24.default;
      r19 = {style: null, numberOfLines: 1, children: null};
      r17 = r17[10];
      r25 = r17.phaseTitle;
      r22 = [];
      r22[0] = r25;
      r25 = {color: null};
      r26 = r23.textSecondary;
      r25.color = r26;
      r22[1] = r25;
      r19.style = r22;
      r22 = r6[11];
      r22 = Reflect.apply(r10, r3, [r22]);
      r25 = r22.workflowPhaseLabel;
      r22 = r5.phase;
      r27 = r16[3];
      r22 = Reflect.apply(r25, r3, [r22, r27]);
      r19.children = r22;
      r19 = Reflect.apply(r21, r3, [r20, r19]);
      r18[1] = r19;
      r21 = r14.jsxs;
      r20 = r13.View;
      r19 = {style: null, children: null};
      r22 = r17.phaseMeta;
      r19.style = r22;
      r26 = r14.jsx;
      r25 = r24.default;
      r22 = {style: null, numberOfLines: 1, children: null};
      r31 = r17.count;
      r30 = [];
      r30[0] = r31;
      r31 = {color: null};
      r32 = r23.textMuted;
      r31.color = r32;
      r30[1] = r31;
      r22.style = r30;
      r30 = r6[11];
      r30 = Reflect.apply(r10, r3, [r30]);
      r31 = r30.workflowMemberCount;
      r30 = {};
      r34 = r16[0];
      r35 = r30;
      r32 = H.spread(r35, r34);
      r32 = [];
      r32[0] = r5;
      H.own(r30, "phases", r32);
      r30 = Reflect.apply(r31, r3, [r30, r27]);
      r22.children = r30;
      r25 = Reflect.apply(r26, r3, [r25, r22]);
      r22 = [];
      r22[0] = r25;
      r25 = r14.jsx;
      r24 = r24.default;
      r30 = r17.phaseStatus;
      r26 = [];
      r26[0] = r30;
      if (!(r29 === r28)) {
        r28 = "running";
        if (!(r29 === r28)) {
          r29 = r23.textMuted;
        } else {
          r29 = r23.accent;
        }
      } else {
        r29 = r23.error;
      }
      r23 = {style: null, numberOfLines: 1, children: null};
      r28 = {color: null};
      r28.color = r29;
      r26[1] = r28;
      r23.style = r26;
      r26 = r6[11];
      r26 = Reflect.apply(r10, r3, [r26]);
      r26 = r26.workflowPhaseSummary;
      r26 = Reflect.apply(r26, r3, [r5, r27]);
      r23.children = r26;
      r23 = Reflect.apply(r25, r3, [r24, r23]);
      r22[1] = r23;
      r19.children = r22;
      r19 = Reflect.apply(r21, r3, [r20, r19]);
      r18[2] = r19;
      r9.children = r18;
      r11 = Reflect.apply(r12, r3, [r11, r9]);
      r9 = [];
      r9[0] = r11;
      r12 = r14.jsx;
      r6 = r6[15];
      r6 = Reflect.apply(r10, r3, [r6]);
      r11 = r6.CollapsibleSection;
      if (r15) {
        r6 = r5.members;
        r6 = r6.length;
        r15 = r6 > r1;
      }
      r6 = {children: null};
      r10 = {expanded: null, animate: null, children: null};
      r10.expanded = r15;
      r4 = r16[4];
      r10.animate = r4;
      r15 = r14.jsx;
      r14 = r13.View;
      r13 = {style: null, children: null};
      r17 = r17.memberList;
      r13.style = r17;
      r18 = r5.members;
      r17 = r18.map;
      r16 = make35377(r16);
      r16 = Reflect.apply(r17, r18, [r16]);
      r13.children = r16;
      r13 = Reflect.apply(r15, r3, [r14, r13]);
      r10.children = r13;
      r10 = Reflect.apply(r12, r3, [r11, r10]);
      r9[1] = r10;
      r6.children = r9;
      r5 = r5.key;
      r5 = Reflect.apply(r8, r3, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F29581 · _t9
  function make29581(env) {
    return H.capture(function _t9(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[7];
      const value3 = {run: null, onOpenMember: null};
      value3.run = arg1;
      const value4 = env[0];
      value3.onOpenMember = value4;
      const get_id = arg1.id;
      return get_jsx(value2, value3, get_id);
    }, env);
  }

  // F35375 · style
  function make35375(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[10];
      r2 = r0.phaseHeader;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[2];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35376 · onPress
  function make35376(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = make37917(env);
      return value(value2);
    }, env);
  }

  // F35377
  function make35377(env) {
    return H.capture(function fn35377(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r8 = H.scope(env);
            r3 = arg1;
            r8[0] = r3;
            r4 = env.p;
            r19 = r4[0];
            r18 = r4[1];
            r5 = r18[11];
            r0 = void 0;
            r5 = Reflect.apply(r19, r0, [r5]);
            r5 = r5.workflowMemberLabel;
            r11 = r10[3];
            r9 = Reflect.apply(r5, r0, [r3, r11]);
            r8[1] = r9;
            r6 = r3.childId;
            r5 = "";
            r1 = r6 !== r5;
            if (!r1) { block = 80; continue; }
            r5 = r10[1];
            r1 = r5 !== r0;
          case 80:
            r6 = r4[6];
            r13 = r6.jsxs;
            r12 = r6.Fragment;
            r14 = r6.jsx;
            r5 = r18[12];
            r5 = Reflect.apply(r19, r0, [r5]);
            r7 = r5.DockStatusDot;
            r16 = r3.status;
            r22 = r10[2];
            r5 = "running";
            if (r5 === r16) { block = 195; continue; }
            r5 = "completed";
            if (r5 === r16) { block = 187; continue; }
            r5 = "failed";
            if (r5 === r16) { block = 180; continue; }
            r5 = "cancelled";
            if (r5 === r16) { block = 173; continue; }
            r5 = "interrupted";
            r15 = void 0;
            if (!(r5 === r16)) { block = 200; continue; }
            r15 = r22.warn;
            block = 200; continue;
          case 173:
            r15 = r22.textMuted;
            block = 200; continue;
          case 180:
            r15 = r22.error;
            block = 200; continue;
          case 187:
            r15 = r22.success;
            block = 200; continue;
          case 195:
            r15 = r22.accent;
          case 200:
            r5 = {color: null};
            r5.color = r15;
            r5 = Reflect.apply(r14, r0, [r7, r5]);
            r14 = [];
            r14[0] = r5;
            r20 = r6.jsx;
            r15 = r4[5];
            r17 = r15.default;
            r5 = r4[10];
            r7 = r5.memberLabel;
            r21 = [];
            r21[0] = r7;
            r7 = r5.inlineTitle;
            r21[1] = r7;
            if (r1) { block = 276; continue; }
            r24 = r22.textSecondary;
            block = 281; continue;
          case 276:
            r24 = r22.accent;
          case 281:
            r7 = {children: null};
            r16 = {style: null, numberOfLines: 1, children: null};
            r23 = {color: null};
            r23.color = r24;
            r21[2] = r23;
            r16.style = r21;
            r16.children = r9;
            r16 = Reflect.apply(r20, r0, [r17, r16]);
            r14[1] = r16;
            r17 = r6.jsx;
            r16 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r21 = r5.memberStatus;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r22.textSecondary;
            r21.color = r22;
            r20[1] = r21;
            r15.style = r20;
            r18 = r18[11];
            r18 = Reflect.apply(r19, r0, [r18]);
            r19 = r18.workflowStatusLabel;
            r18 = r3.status;
            r18 = Reflect.apply(r19, r0, [r18, r11]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r0, [r16, r15]);
            r14[2] = r15;
            r7.children = r14;
            r7 = Reflect.apply(r13, r0, [r12, r7]);
            r6 = r6.jsx;
            if (r1) { block = 487; continue; }
            r12 = r4[4];
            r13 = r12.View;
            r12 = {style: null, children: null};
            r5 = r5.memberRow;
            r12.style = r5;
            r12.children = r7;
            r5 = r3.seq;
            r5 = Reflect.apply(r6, r0, [r13, r12, r5]);
            return r5;
          case 487:
            r4 = r4[2];
            r5 = r4.default;
            r4 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r10 = make37918(r10);
            r4.style = r10;
            r10 = {name: null};
            r10.name = r9;
            r9 = "chat.workflow.openMember";
            r9 = Reflect.apply(r11, r0, [r9, r10]);
            r4.accessibilityLabel = r9;
            r8 = make37919(r8);
            r4.onPress = r8;
            r4.children = r7;
            r3 = r3.seq;
            r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F37917
  function make37917(env) {
    return H.capture(function fn37917(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_key = value2.key;
      const value3 = env[1];
      const value4 = !value3;
      H.own(value, get_key, value4, true);
      return value;
    }, env);
  }

  // F37918 · style
  function make37918(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[10];
      r2 = r0.memberRow;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[2];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F37919 · onPress
  function make37919(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const get_childId = value2.childId;
      const value3 = env[1];
      return value(get_childId, value3);
    }, env);
  }

  return make2905(void 0);
};
