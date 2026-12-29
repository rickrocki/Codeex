// Metro 2905 · AgentTeamDock
module.exports = function(H) {
  // F2906
  function make2906(env) {
    return H.capture(function module2905(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make18738(scope);
      scope[8] = make18739(void 0);
      scope[9] = make18740(void 0);
      scope[10] = make18741(void 0);
      scope[11] = make18742(scope);
      scope[12] = make18743(scope);
      scope[13] = make18744(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18737(scope);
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
      const value13 = {inlineTitle: null, hint: null, boardContent: null, filterRow: null, chip: null, chipText: null, group: null, groupHeader: null, groupTitle: null, groupCount: null, cards: null, card: null, cardLabel: null, cardDetail: null, taskList: null, taskRow: null, taskSubject: null, taskDetail: null};
      const value14 = {flex: 1, minWidth: 0};
      value13.inlineTitle = value14;
      const value15 = {fontSize: 11, lineHeight: 18};
      value13.hint = value15;
      const value16 = {paddingHorizontal: 12, paddingBottom: 8, gap: 10};
      value13.boardContent = value16;
      const value17 = {flexDirection: "row", alignItems: "center", gap: 6};
      value13.filterRow = value17;
      const value18 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 9, paddingVertical: 3};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderWidth = get_hairlineWidth;
      value13.chip = value18;
      const value19 = {fontSize: 11, lineHeight: 16};
      value13.chipText = value19;
      const value20 = {gap: 6};
      value13.group = value20;
      const value21 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8};
      value13.groupHeader = value21;
      const value22 = {flexGrow: 1, minWidth: 0, maxWidth: "100%", fontSize: 12, fontWeight: "500"};
      value13.groupTitle = value22;
      const value23 = {flexShrink: 1, maxWidth: "100%", fontSize: 11, fontVariant: null};
      const value24 = ["tabular-nums"];
      value23.fontVariant = value24;
      value13.groupCount = value23;
      const value25 = {flexDirection: "row", flexWrap: "wrap", gap: 6};
      value13.cards = value25;
      const value26 = {flexGrow: 1, flexDirection: "row", alignItems: "center", gap: 6, minHeight: 34, paddingHorizontal: 8, paddingVertical: 6, borderRadius: 8, borderWidth: null};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value26.borderWidth = get_hairlineWidth2;
      value13.card = value26;
      const value27 = {fontSize: 12, lineHeight: 16};
      value13.cardLabel = value27;
      const value28 = {fontSize: 10, lineHeight: 14};
      value13.cardDetail = value28;
      const value29 = {gap: 2};
      value13.taskList = value29;
      const value30 = {flexDirection: "row", alignItems: "center", gap: 6, minHeight: 28, paddingHorizontal: 2};
      value13.taskRow = value30;
      const value31 = {minWidth: 0, fontSize: 12, lineHeight: 16};
      value13.taskSubject = value31;
      const value32 = {fontSize: 10, lineHeight: 14};
      value13.taskDetail = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[14] = value33;
      return void 0;
    }, env);
  }

  // F18737 · AgentTeamDock
  function make18737(env) {
    return H.capture(function AgentTeamDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r43 = H.scope(env);
            r12 = arg1;
            r19 = r9[0];
            r8 = r9[1];
            r10 = r8[7];
            r4 = void 0;
            r10 = Reflect.apply(r19, r4, [r10]);
            r10 = r10.c;
            r1 = 115;
            r10 = Reflect.apply(r10, r4, [r1]);
            r11 = r12.team;
            r40 = r12.onOpenMember;
            r43[0] = r40;
            r34 = null;
            r37 = null;
            if (r11 === r4) { block = 68; continue; }
            r37 = r11;
          case 68:
            r11 = r9[3];
            r12 = r11.useState;
            r7 = false;
            r13 = Reflect.apply(r12, r4, [r7]);
            r14 = r13;
            r12 = H.begin(r14);
            r13 = r14;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r15 = r12;
            r5 = r15 === r4;
            r35 = void 0;
            if (r5) { block = 112; continue; }
            r35 = r13;
          case 112:
            r13 = void 0;
            if (r5) { block = 142; continue; }
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r15 = r12;
            r6 = r15 === r4;
            r13 = void 0;
            r5 = r6;
            if (r6) { block = 142; continue; }
            r13 = r14;
            r5 = r6;
          case 142:
            r43[1] = r13;
            if (r5) { block = 152; continue; }
            H.close(r12, false);
          case 152:
            r11 = r11.useState;
            r27 = "all";
            r12 = Reflect.apply(r11, r4, [r27]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r14 = r11;
            r5 = r14 === r4;
            r41 = void 0;
            if (r5) { block = 194; continue; }
            r41 = r12;
          case 194:
            r43[2] = r41;
            r12 = void 0;
            if (r5) { block = 228; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r14 = r11;
            r6 = r14 === r4;
            r12 = void 0;
            r5 = r6;
            if (r6) { block = 228; continue; }
            r12 = r13;
            r5 = r6;
          case 228:
            r43[3] = r12;
            if (r5) { block = 238; continue; }
            H.close(r11, false);
          case 238:
            r11 = r8[8];
            r11 = Reflect.apply(r19, r4, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r4, []);
            r42 = r11.colors;
            r43[4] = r42;
            r11 = r8[9];
            r11 = Reflect.apply(r19, r4, [r11]);
            r11 = r11.useT;
            r38 = Reflect.apply(r11, r4, []);
            r43[5] = r38;
            r11 = r8[10];
            r11 = Reflect.apply(r19, r4, [r11]);
            r11 = r11.useReduceMotionPreference;
            r39 = Reflect.apply(r11, r4, []);
            r11 = r8[11];
            r11 = Reflect.apply(r19, r4, [r11]);
            r11 = r11.teamHasContent;
            r11 = Reflect.apply(r11, r4, [r37]);
            if (r11) { block = 331; continue; }
            return r34;
          case 331:
            r12 = r10[0];
            r11 = r42.accent;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[1];
            r11 = r42.border;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[2];
            r11 = r42.error;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[3];
            r11 = r42.primary;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[4];
            r11 = r42.success;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[5];
            r11 = r42.surface;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[6];
            r11 = r42.text;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[7];
            r11 = r42.textMuted;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[8];
            r11 = r42.textSecondary;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[9];
            r11 = r42.warn;
            if (!(r12 === r11)) { block = 616; continue; }
            r12 = r10[10];
            r11 = r42.white;
            if (!(r12 === r11)) { block = 616; continue; }
            r11 = r10[11];
            if (!(r11 === r41)) { block = 616; continue; }
            r11 = r10[12];
            if (!(r11 === r40)) { block = 616; continue; }
            r11 = r10[13];
            if (!(r11 === r35)) { block = 616; continue; }
            r11 = r10[14];
            if (!(r11 === r39)) { block = 616; continue; }
            r11 = r10[15];
            if (!(r11 === r38)) { block = 616; continue; }
            r11 = r10[16];
            if (!(r11 === r37)) { block = 616; continue; }
            r25 = r10[17];
            r20 = r10[18];
            r17 = r10[19];
            r13 = r10[20];
            r16 = r10[21];
            r12 = r10[22];
            r24 = r10[23];
            r23 = r10[24];
            r22 = r10[25];
            r21 = r10[26];
            r15 = r10[27];
            r18 = r10[28];
            r11 = r10[29];
            r14 = r10[30];
            block = 3721; continue;
          case 616:
            r26 = r8[11];
            r26 = Reflect.apply(r19, r4, [r26]);
            r28 = r26.orderMembers;
            r26 = r37.members;
            r28 = Reflect.apply(r28, r4, [r26]);
            r26 = r8[11];
            r26 = Reflect.apply(r19, r4, [r26]);
            r29 = r26.orderTasks;
            r26 = r37.tasks;
            r52 = Reflect.apply(r29, r4, [r26]);
            r26 = r8[11];
            r26 = Reflect.apply(r19, r4, [r26]);
            r26 = r26.teamCounts;
            r58 = Reflect.apply(r26, r4, [r37]);
            r26 = r10[31];
            if (!(r26 === r38)) { block = 710; continue; }
            r26 = r10[32];
            if (!(r26 === r37)) { block = 710; continue; }
            r31 = r10[33];
            block = 755; continue;
          case 710:
            r26 = r8[11];
            r26 = Reflect.apply(r19, r4, [r26]);
            r26 = r26.teamSummary;
            r26 = Reflect.apply(r26, r4, [r37, r38]);
            r1 = 31;
            r10[r1] = r38;
            r1 = 32;
            r10[r1] = r37;
            r1 = 33;
            r10[r1] = r26;
            r31 = r26;
          case 755:
            r29 = r28.filter;
            r26 = r9[10];
            r26 = Reflect.apply(r29, r28, [r26]);
            r32 = r26.length;
            r29 = r28.filter;
            r26 = r9[9];
            r26 = Reflect.apply(r29, r28, [r26]);
            r30 = r26.length;
            r26 = r28.length;
            r3 = 0;
            if (r26 === r3) { block = 974; continue; }
            r29 = {key: "all", label: null, count: null};
            r26 = "common.all";
            r26 = Reflect.apply(r38, r4, [r26]);
            r29.label = r26;
            r26 = r28.length;
            r29.count = r26;
            r26 = [];
            r26[0] = r29;
            if (r32 > r3) { block = 857; continue; }
            r29 = [];
            block = 895; continue;
          case 857:
            r33 = {key: "running", label: null, count: null};
            r36 = "chat.todo.inProgress";
            r36 = Reflect.apply(r38, r4, [r36]);
            r33.label = r36;
            r33.count = r32;
            r32 = [];
            r32[0] = r33;
            r29 = r32;
          case 895:
            r61 = 1;
            r63 = r26;
            r62 = r29;
            r1 = H.append(r63, r62, r61);
            if (r30 > r3) { block = 918; continue; }
            r29 = [];
            block = 956; continue;
          case 918:
            r32 = {key: "completed", label: null, count: null};
            r33 = "chat.todo.completed";
            r33 = Reflect.apply(r38, r4, [r33]);
            r32.label = r33;
            r32.count = r30;
            r30 = [];
            r30[0] = r32;
            r29 = r30;
          case 956:
            r63 = r26;
            r62 = r29;
            r61 = r1;
            r1 = H.append(r63, r62, r61);
            r29 = r26;
            block = 978; continue;
          case 974:
            r29 = [];
          case 978:
            r26 = r29.length;
            r1 = 3;
            r5 = r26 >= r1;
            r30 = r29.some;
            r26 = make29582(r43);
            r26 = Reflect.apply(r30, r29, [r26]);
            r49 = r29;
            r29 = r27;
            if (!r26) { block = 1017; continue; }
            r29 = r41;
          case 1017:
            r43[6] = r29;
            r26 = r10[34];
            if (!(r26 === r29)) { block = 1035; continue; }
            r27 = r10[35];
            block = 1057; continue;
          case 1035:
            r26 = make29583(r43);
            r0 = 34;
            r10[r0] = r29;
            r0 = 35;
            r10[r0] = r26;
            r27 = r26;
          case 1057:
            r26 = r28.filter;
            r44 = Reflect.apply(r26, r28, [r27]);
            r26 = r10[36];
            if (!(r26 === r38)) { block = 1094; continue; }
            r27 = r10[37];
            r26 = r37.kind;
            if (!(r27 === r26)) { block = 1094; continue; }
            r30 = r10[38];
            block = 1178; continue;
          case 1094:
            r27 = r37.kind;
            r26 = "subagents";
            if (r27 === r26) { block = 1129; continue; }
            r26 = r8[11];
            r26 = Reflect.apply(r19, r4, [r26]);
            r26 = r26.teamTitle;
            r26 = Reflect.apply(r26, r4, [r38]);
            block = 1149; continue;
          case 1129:
            r27 = r8[12];
            r27 = Reflect.apply(r19, r4, [r27]);
            r27 = r27.subagentDockTitle;
            r26 = Reflect.apply(r27, r4, [r38]);
          case 1149:
            r0 = 36;
            r10[r0] = r38;
            r27 = r37.kind;
            r0 = 37;
            r10[r0] = r27;
            r0 = 38;
            r10[r0] = r26;
            r30 = r26;
          case 1178:
            r27 = r10[39];
            r26 = r42.accent;
            if (!(r27 === r26)) { block = 1251; continue; }
            r27 = r10[40];
            r26 = r42.error;
            if (!(r27 === r26)) { block = 1251; continue; }
            r27 = r10[41];
            r26 = r42.success;
            if (!(r27 === r26)) { block = 1251; continue; }
            r27 = r10[42];
            r26 = r42.textMuted;
            if (!(r27 === r26)) { block = 1251; continue; }
            r27 = r10[43];
            r26 = r42.warn;
            if (!(r27 === r26)) { block = 1251; continue; }
            r33 = r10[44];
            block = 1328; continue;
          case 1251:
            r26 = make29584(r43);
            r27 = r42.accent;
            r0 = 39;
            r10[r0] = r27;
            r27 = r42.error;
            r0 = 40;
            r10[r0] = r27;
            r27 = r42.success;
            r0 = 41;
            r10[r0] = r27;
            r27 = r42.textMuted;
            r0 = 42;
            r10[r0] = r27;
            r27 = r42.warn;
            r0 = 43;
            r10[r0] = r27;
            r0 = 44;
            r10[r0] = r26;
            r33 = r26;
          case 1328:
            r47 = r9[4];
            r27 = r47.View;
            r26 = r8[13];
            r26 = Reflect.apply(r19, r4, [r26]);
            r26 = r26.dockStyles;
            r29 = r26.dock;
            r26 = r47.View;
            r32 = r10[45];
            r28 = r42.border;
            if (!(r32 === r28)) { block = 1395; continue; }
            r32 = r10[46];
            r28 = r42.surface;
            if (!(r32 === r28)) { block = 1395; continue; }
            r36 = r10[47];
            block = 1486; continue;
          case 1395:
            r28 = r8[13];
            r28 = Reflect.apply(r19, r4, [r28]);
            r28 = r28.dockStyles;
            r32 = r28.panel;
            r28 = [];
            r28[0] = r32;
            r32 = {borderColor: null, backgroundColor: null};
            r45 = r42.border;
            r32.borderColor = r45;
            r45 = r42.surface;
            r32.backgroundColor = r45;
            r28[1] = r32;
            r32 = r42.border;
            r0 = 45;
            r10[r0] = r32;
            r32 = r42.surface;
            r0 = 46;
            r10[r0] = r32;
            r0 = 47;
            r10[r0] = r28;
            r36 = r28;
          case 1486:
            r45 = r10[48];
            r28 = globalThis;
            r46 = H.globalValue("Symbol");
            r32 = r46.for;
            r50 = "react.memo_cache_sentinel";
            r32 = Reflect.apply(r32, r46, [r50]);
            if (r45 === r32) { block = 1522; continue; }
            r54 = r10[48];
            block = 1586; continue;
          case 1522:
            r32 = r8[13];
            r32 = Reflect.apply(r19, r4, [r32]);
            r32 = r32.dockStyles;
            r45 = r32.header;
            r32 = [];
            r32[0] = r45;
            r45 = r8[13];
            r45 = Reflect.apply(r19, r4, [r45]);
            r45 = r45.dockStyles;
            r45 = r45.stackedHeader;
            r32[1] = r45;
            r0 = 48;
            r10[r0] = r32;
            r54 = r32;
          case 1586:
            r32 = H.globalValue("HermesInternal");
            r46 = r32.concat;
            r45 = "：";
            r32 = "";
            r48 = Reflect.apply(r46, r32, [r30, r45, r31]);
            r32 = r10[49];
            if (!(r32 === r35)) { block = 1628; continue; }
            r46 = r10[50];
            block = 1655; continue;
          case 1628:
            r32 = {expanded: null};
            r32.expanded = r35;
            r0 = 49;
            r10[r0] = r35;
            r0 = 50;
            r10[r0] = r32;
            r46 = r32;
          case 1655:
            r32 = r10[51];
            r45 = H.globalValue("Symbol");
            r28 = r45.for;
            r28 = Reflect.apply(r28, r45, [r50]);
            if (r32 === r28) { block = 1685; continue; }
            r53 = r10[51];
            block = 1700; continue;
          case 1685:
            r28 = make29585(r43);
            r0 = 51;
            r10[r0] = r28;
            r53 = r28;
          case 1700:
            r28 = r10[52];
            if (!(r28 === r33)) { block = 1722; continue; }
            r28 = r10[53];
            if (!(r28 === r37)) { block = 1722; continue; }
            r32 = r10[54];
            block = 1771; continue;
          case 1722:
            r28 = r8[11];
            r28 = Reflect.apply(r19, r4, [r28]);
            r28 = r28.teamDotState;
            r28 = Reflect.apply(r28, r4, [r37]);
            r28 = Reflect.apply(r33, r4, [r28]);
            r0 = 52;
            r10[r0] = r33;
            r0 = 53;
            r10[r0] = r37;
            r0 = 54;
            r10[r0] = r28;
            r32 = r28;
          case 1771:
            r28 = r10[55];
            if (!(r28 === r32)) { block = 1785; continue; }
            r45 = r10[56];
            block = 1842; continue;
          case 1785:
            r28 = r9[6];
            r50 = r28.jsx;
            r28 = r8[13];
            r28 = Reflect.apply(r19, r4, [r28]);
            r33 = r28.DockStatusDot;
            r28 = {color: null};
            r28.color = r32;
            r28 = Reflect.apply(r50, r4, [r33, r28]);
            r0 = 55;
            r10[r0] = r32;
            r0 = 56;
            r10[r0] = r28;
            r45 = r28;
          case 1842:
            r32 = r10[57];
            r28 = r42.text;
            if (!(r32 === r28)) { block = 1861; continue; }
            r32 = r10[58];
            block = 1944; continue;
          case 1861:
            r28 = r8[13];
            r28 = Reflect.apply(r19, r4, [r28]);
            r28 = r28.dockStyles;
            r33 = r28.title;
            r28 = [];
            r28[0] = r33;
            r33 = r9[14];
            r33 = r33.inlineTitle;
            r28[1] = r33;
            r33 = {color: null};
            r50 = r42.text;
            r33.color = r50;
            r28[2] = r33;
            r33 = r42.text;
            r0 = 57;
            r10[r0] = r33;
            r0 = 58;
            r10[r0] = r28;
            r32 = r28;
          case 1944:
            r28 = r10[59];
            if (!(r28 === r32)) { block = 1966; continue; }
            r28 = r10[60];
            if (!(r28 === r30)) { block = 1966; continue; }
            r33 = r10[61];
            block = 2032; continue;
          case 1966:
            r28 = r9[6];
            r51 = r28.jsx;
            r28 = r9[5];
            r50 = r28.default;
            r28 = {style: null, numberOfLines: 1, children: null};
            r28.style = r32;
            r28.children = r30;
            r28 = Reflect.apply(r51, r4, [r50, r28]);
            r0 = 59;
            r10[r0] = r32;
            r0 = 60;
            r10[r0] = r30;
            r0 = 61;
            r10[r0] = r28;
            r33 = r28;
          case 2032:
            r30 = r10[62];
            r28 = r42.textMuted;
            if (!(r30 === r28)) { block = 2051; continue; }
            r30 = r10[63];
            block = 2109; continue;
          case 2051:
            r28 = r9[14];
            r32 = r28.hint;
            r28 = [];
            r28[0] = r32;
            r32 = {color: null};
            r50 = r42.textMuted;
            r32.color = r50;
            r28[1] = r32;
            r32 = r42.textMuted;
            r0 = 62;
            r10[r0] = r32;
            r0 = 63;
            r10[r0] = r28;
            r30 = r28;
          case 2109:
            r28 = r10[64];
            if (!(r28 === r31)) { block = 2131; continue; }
            r28 = r10[65];
            if (!(r28 === r30)) { block = 2131; continue; }
            r32 = r10[66];
            block = 2197; continue;
          case 2131:
            r28 = r9[6];
            r51 = r28.jsx;
            r28 = r9[5];
            r50 = r28.default;
            r28 = {style: null, numberOfLines: 1, children: null};
            r28.style = r30;
            r28.children = r31;
            r28 = Reflect.apply(r51, r4, [r50, r28]);
            r0 = 64;
            r10[r0] = r31;
            r0 = 65;
            r10[r0] = r30;
            r0 = 66;
            r10[r0] = r28;
            r32 = r28;
          case 2197:
            r2 = 0;
            if (!r35) { block = 2205; continue; }
            r2 = 90;
          case 2205:
            r30 = r10[67];
            r28 = r42.textMuted;
            if (!(r30 === r28)) { block = 2224; continue; }
            r30 = r10[68];
            block = 2295; continue;
          case 2224:
            r28 = r9[6];
            r50 = r28.jsx;
            r28 = r8[14];
            r28 = Reflect.apply(r19, r4, [r28]);
            r31 = r28.IconChevronRightOutline14;
            r28 = {size: 14, color: null};
            r51 = r42.textMuted;
            r28.color = r51;
            r28 = Reflect.apply(r50, r4, [r31, r28]);
            r31 = r42.textMuted;
            r0 = 67;
            r10[r0] = r31;
            r0 = 68;
            r10[r0] = r28;
            r30 = r28;
          case 2295:
            r28 = r10[69];
            if (!(r28 === r2)) { block = 2317; continue; }
            r28 = r10[70];
            if (!(r28 === r30)) { block = 2317; continue; }
            r31 = r10[71];
            block = 2385; continue;
          case 2317:
            r28 = r9[6];
            r51 = r28.jsx;
            r28 = r8[15];
            r28 = Reflect.apply(r19, r4, [r28]);
            r50 = r28.SpringRotate;
            r28 = {degrees: null, children: null};
            r28.degrees = r2;
            r28.children = r30;
            r28 = Reflect.apply(r51, r4, [r50, r28]);
            r0 = 69;
            r10[r0] = r2;
            r0 = 70;
            r10[r0] = r30;
            r0 = 71;
            r10[r0] = r28;
            r31 = r28;
          case 2385:
            r28 = r10[72];
            if (!(r28 === r48)) { block = 2442; continue; }
            r28 = r10[73];
            if (!(r28 === r46)) { block = 2442; continue; }
            r28 = r10[74];
            if (!(r28 === r45)) { block = 2442; continue; }
            r28 = r10[75];
            if (!(r28 === r33)) { block = 2442; continue; }
            r28 = r10[76];
            if (!(r28 === r32)) { block = 2442; continue; }
            r28 = r10[77];
            if (!(r28 === r31)) { block = 2442; continue; }
            r28 = r10[78];
            block = 2568; continue;
          case 2442:
            r30 = r9[6];
            r51 = r30.jsxs;
            r30 = r9[2];
            r50 = r30.default;
            r30 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
            r30.style = r54;
            r30.accessibilityLabel = r48;
            r30.accessibilityState = r46;
            r30.onPress = r53;
            r53 = [];
            r53[0] = r45;
            r53[1] = r33;
            r53[2] = r32;
            r53[3] = r31;
            r30.children = r53;
            r30 = Reflect.apply(r51, r4, [r50, r30]);
            r0 = 72;
            r10[r0] = r48;
            r0 = 73;
            r10[r0] = r46;
            r0 = 74;
            r10[r0] = r45;
            r0 = 75;
            r10[r0] = r33;
            r0 = 76;
            r10[r0] = r32;
            r0 = 77;
            r10[r0] = r31;
            r0 = 78;
            r10[r0] = r30;
            r28 = r30;
          case 2568:
            r8 = r8[16];
            r8 = Reflect.apply(r19, r4, [r8]);
            r19 = r8.CollapsibleSection;
            r8 = r47.View;
            r50 = r9[14];
            r30 = r50.boardContent;
            r31 = null;
            if (!r5) { block = 2663; continue; }
            r32 = r9[6];
            r45 = r32.jsx;
            r33 = r47.ScrollView;
            r32 = {horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: null, children: null};
            r46 = r50.filterRow;
            r32.contentContainerStyle = r46;
            r48 = r49.map;
            r46 = make29586(r43);
            r46 = Reflect.apply(r48, r49, [r46]);
            r32.children = r46;
            r31 = Reflect.apply(r45, r4, [r33, r32]);
          case 2663:
            r32 = r10[79];
            if (!(r32 === r40)) { block = 2677; continue; }
            r33 = r10[80];
            block = 2699; continue;
          case 2677:
            r32 = make29587(r43);
            r0 = 79;
            r10[r0] = r40;
            r0 = 80;
            r10[r0] = r32;
            r33 = r32;
          case 2699:
            r32 = r44.map;
            r44 = Reflect.apply(r32, r44, [r33]);
            r32 = r10[81];
            if (!(r32 === r44)) { block = 2723; continue; }
            r32 = r10[82];
            block = 2780; continue;
          case 2723:
            r33 = r9[6];
            r46 = r33.jsx;
            r45 = r47.View;
            r33 = {style: null, children: null};
            r48 = r50.cards;
            r33.style = r48;
            r33.children = r44;
            r33 = Reflect.apply(r46, r4, [r45, r33]);
            r0 = 81;
            r10[r0] = r44;
            r0 = 82;
            r10[r0] = r33;
            r32 = r33;
          case 2780:
            r44 = r10[83];
            r33 = r37.diagnostics;
            if (!(r44 === r33)) { block = 2800; continue; }
            r44 = r10[84];
            block = 2837; continue;
          case 2800:
            r33 = r37.diagnostics;
            if (!(r33 == r34)) { block = 2814; continue; }
            r33 = [];
          case 2814:
            r45 = r37.diagnostics;
            r0 = 83;
            r10[r0] = r45;
            r0 = 84;
            r10[r0] = r33;
            r44 = r33;
          case 2837:
            r45 = r10[85];
            r33 = r42.error;
            if (!(r45 === r33)) { block = 2888; continue; }
            r45 = r10[86];
            r33 = r42.text;
            if (!(r45 === r33)) { block = 2888; continue; }
            r33 = r10[87];
            if (!(r33 === r38)) { block = 2888; continue; }
            r33 = r10[88];
            if (!(r33 === r44)) { block = 2888; continue; }
            r33 = r10[89];
            block = 3032; continue;
          case 2888:
            r46 = r10[90];
            r45 = r42.error;
            if (!(r46 === r45)) { block = 2928; continue; }
            r46 = r10[91];
            r45 = r42.text;
            if (!(r46 === r45)) { block = 2928; continue; }
            r45 = r10[92];
            if (!(r45 === r38)) { block = 2928; continue; }
            r45 = r10[93];
            block = 2974; continue;
          case 2928:
            r43 = make29588(r43);
            r46 = r42.error;
            r0 = 90;
            r10[r0] = r46;
            r46 = r42.text;
            r0 = 91;
            r10[r0] = r46;
            r0 = 92;
            r10[r0] = r38;
            r0 = 93;
            r10[r0] = r43;
            r45 = r43;
          case 2974:
            r43 = r44.map;
            r43 = Reflect.apply(r43, r44, [r45]);
            r45 = r42.error;
            r0 = 85;
            r10[r0] = r45;
            r45 = r42.text;
            r0 = 86;
            r10[r0] = r45;
            r0 = 87;
            r10[r0] = r38;
            r0 = 88;
            r10[r0] = r44;
            r0 = 89;
            r10[r0] = r43;
            r33 = r43;
          case 3032:
            r43 = r52.length;
            r5 = r43 > r3;
            r34 = null;
            if (!r5) { block = 3406; continue; }
            r48 = r9[6];
            r45 = r48.jsxs;
            r44 = r47.View;
            r43 = {style: null, children: null};
            r46 = r50.group;
            r43.style = r46;
            r51 = r48.jsxs;
            r49 = r47.View;
            r46 = {style: null, children: null};
            r53 = r50.groupHeader;
            r46.style = r53;
            r56 = r48.jsx;
            r54 = r9[5];
            r55 = r54.default;
            r53 = {style: null, numberOfLines: 1, children: null};
            r59 = r50.groupTitle;
            r57 = [];
            r57[0] = r59;
            r59 = {color: null};
            r60 = r42.textSecondary;
            r59.color = r60;
            r57[1] = r59;
            r53.style = r57;
            r57 = "chat.team.sharedTasks";
            r57 = Reflect.apply(r38, r4, [r57]);
            r53.children = r57;
            r55 = Reflect.apply(r56, r4, [r55, r53]);
            r53 = [];
            r53[0] = r55;
            r56 = r48.jsx;
            r55 = r54.default;
            r54 = {style: null, children: null};
            r59 = r50.groupCount;
            r57 = [];
            r57[0] = r59;
            r59 = {color: null};
            r60 = r42.textMuted;
            r59.color = r60;
            r57[1] = r59;
            r54.style = r57;
            r57 = r58.openTasks;
            if (r57 > r3) { block = 3284; continue; }
            r59 = {count: null};
            r57 = r58.tasks;
            r59.count = r57;
            r57 = "chat.team.totalTasks";
            r57 = Reflect.apply(r38, r4, [r57, r59]);
            block = 3310; continue;
          case 3284:
            r59 = {count: null};
            r58 = r58.openTasks;
            r59.count = r58;
            r58 = "chat.team.openTasks";
            r57 = Reflect.apply(r38, r4, [r58, r59]);
          case 3310:
            r54.children = r57;
            r54 = Reflect.apply(r56, r4, [r55, r54]);
            r53[1] = r54;
            r46.children = r53;
            r49 = Reflect.apply(r51, r4, [r49, r46]);
            r46 = [];
            r46[0] = r49;
            r49 = r48.jsx;
            r48 = r47.View;
            r47 = {style: null, children: null};
            r50 = r50.taskList;
            r47.style = r50;
            r51 = r52.map;
            r50 = r9[7];
            r50 = Reflect.apply(r51, r52, [r50]);
            r47.children = r50;
            r47 = Reflect.apply(r49, r4, [r48, r47]);
            r46[1] = r47;
            r43.children = r46;
            r34 = Reflect.apply(r45, r4, [r44, r43]);
          case 3406:
            r7 = r39 === r7;
            r43 = r42.accent;
            r10[r3] = r43;
            r43 = r42.border;
            r3 = 1;
            r10[r3] = r43;
            r43 = r42.error;
            r3 = 2;
            r10[r3] = r43;
            r43 = r42.primary;
            r10[r1] = r43;
            r43 = r42.success;
            r1 = 4;
            r10[r1] = r43;
            r43 = r42.surface;
            r1 = 5;
            r10[r1] = r43;
            r43 = r42.text;
            r1 = 6;
            r10[r1] = r43;
            r43 = r42.textMuted;
            r1 = 7;
            r10[r1] = r43;
            r43 = r42.textSecondary;
            r1 = 8;
            r10[r1] = r43;
            r43 = r42.warn;
            r1 = 9;
            r10[r1] = r43;
            r42 = r42.white;
            r1 = 10;
            r10[r1] = r42;
            r1 = 11;
            r10[r1] = r41;
            r1 = 12;
            r10[r1] = r40;
            r1 = 13;
            r10[r1] = r35;
            r1 = 14;
            r10[r1] = r39;
            r1 = 15;
            r10[r1] = r38;
            r1 = 16;
            r10[r1] = r37;
            r1 = 17;
            r10[r1] = r8;
            r1 = 18;
            r10[r1] = r19;
            r1 = 19;
            r10[r1] = r26;
            r1 = 20;
            r10[r1] = r27;
            r1 = 21;
            r10[r1] = r28;
            r1 = 22;
            r10[r1] = r29;
            r1 = 23;
            r10[r1] = r30;
            r1 = 24;
            r10[r1] = r31;
            r1 = 25;
            r10[r1] = r32;
            r1 = 26;
            r10[r1] = r33;
            r1 = 27;
            r10[r1] = r34;
            r1 = 28;
            r10[r1] = r35;
            r1 = 29;
            r10[r1] = r7;
            r1 = 30;
            r10[r1] = r36;
            r15 = r34;
            r14 = r36;
            r11 = r7;
            r18 = r35;
            r21 = r33;
            r22 = r32;
            r23 = r31;
            r24 = r30;
            r12 = r29;
            r16 = r28;
            r13 = r27;
            r17 = r26;
            r20 = r19;
            r25 = r8;
          case 3721:
            r8 = r10[94];
            if (!(r8 === r25)) { block = 3775; continue; }
            r8 = r10[95];
            if (!(r8 === r24)) { block = 3775; continue; }
            r8 = r10[96];
            if (!(r8 === r23)) { block = 3775; continue; }
            r8 = r10[97];
            if (!(r8 === r22)) { block = 3775; continue; }
            r8 = r10[98];
            if (!(r8 === r21)) { block = 3775; continue; }
            r8 = r10[99];
            if (!(r8 === r15)) { block = 3775; continue; }
            r19 = r10[100];
            block = 3876; continue;
          case 3775:
            r8 = r9[6];
            r26 = r8.jsxs;
            r8 = {style: null, children: null};
            r8.style = r24;
            r27 = [];
            r27[0] = r23;
            r27[1] = r22;
            r27[2] = r21;
            r27[3] = r15;
            r8.children = r27;
            r8 = Reflect.apply(r26, r4, [r25, r8]);
            r1 = 94;
            r10[r1] = r25;
            r1 = 95;
            r10[r1] = r24;
            r1 = 96;
            r10[r1] = r23;
            r1 = 97;
            r10[r1] = r22;
            r1 = 98;
            r10[r1] = r21;
            r1 = 99;
            r10[r1] = r15;
            r1 = 100;
            r10[r1] = r8;
            r19 = r8;
          case 3876:
            r8 = r10[101];
            if (!(r8 === r20)) { block = 3914; continue; }
            r8 = r10[102];
            if (!(r8 === r19)) { block = 3914; continue; }
            r8 = r10[103];
            if (!(r8 === r18)) { block = 3914; continue; }
            r8 = r10[104];
            if (!(r8 === r11)) { block = 3914; continue; }
            r15 = r10[105];
            block = 3989; continue;
          case 3914:
            r8 = r9[6];
            r21 = r8.jsx;
            r8 = {expanded: null, animate: null, children: null};
            r8.expanded = r18;
            r8.animate = r11;
            r8.children = r19;
            r8 = Reflect.apply(r21, r4, [r20, r8]);
            r1 = 101;
            r10[r1] = r20;
            r1 = 102;
            r10[r1] = r19;
            r1 = 103;
            r10[r1] = r18;
            r1 = 104;
            r10[r1] = r11;
            r1 = 105;
            r10[r1] = r8;
            r15 = r8;
          case 3989:
            r8 = r10[106];
            if (!(r8 === r17)) { block = 4027; continue; }
            r8 = r10[107];
            if (!(r8 === r16)) { block = 4027; continue; }
            r8 = r10[108];
            if (!(r8 === r15)) { block = 4027; continue; }
            r8 = r10[109];
            if (!(r8 === r14)) { block = 4027; continue; }
            r11 = r10[110];
            block = 4106; continue;
          case 4027:
            r8 = r9[6];
            r18 = r8.jsxs;
            r8 = {style: null, children: null};
            r8.style = r14;
            r19 = [];
            r19[0] = r16;
            r19[1] = r15;
            r8.children = r19;
            r8 = Reflect.apply(r18, r4, [r17, r8]);
            r1 = 106;
            r10[r1] = r17;
            r1 = 107;
            r10[r1] = r16;
            r1 = 108;
            r10[r1] = r15;
            r1 = 109;
            r10[r1] = r14;
            r1 = 110;
            r10[r1] = r8;
            r11 = r8;
          case 4106:
            r8 = r10[111];
            if (!(r8 === r13)) { block = 4136; continue; }
            r8 = r10[112];
            if (!(r8 === r12)) { block = 4136; continue; }
            r8 = r10[113];
            if (!(r8 === r11)) { block = 4136; continue; }
            r8 = r10[114];
            block = 4196; continue;
          case 4136:
            r9 = r9[6];
            r14 = r9.jsx;
            r9 = {style: null, children: null};
            r9.style = r12;
            r9.children = r11;
            r9 = Reflect.apply(r14, r4, [r13, r9]);
            r1 = 111;
            r10[r1] = r13;
            r1 = 112;
            r10[r1] = r12;
            r1 = 113;
            r10[r1] = r11;
            r1 = 114;
            r10[r1] = r9;
            r8 = r9;
          case 4196:
            return r8;
        }
      }
    }, env);
  }

  // F18738 · _temp4
  function make18738(env) {
    return H.capture(function _temp4(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_teamTaskDotState = value4.teamTaskDotState;
      const value5 = get_teamTaskDotState(arg1);
      const value6 = env[6];
      const get_jsx = value6.jsx;
      const value7 = env[13];
      const value8 = {task: null, state: null};
      value8.task = arg1;
      value8.state = value5;
      const get_id = arg1.id;
      return get_jsx(value7, value8, get_id);
    }, env);
  }

  // F18739 · _temp3
  function make18739(env) {
    return H.capture(function _temp3(arg1) {
      return !arg1;
    }, env);
  }

  // F18740 · _temp2
  function make18740(env) {
    return H.capture(function _temp2(arg1) {
      const get_status = arg1.status;
      return get_status === "completed";
    }, env);
  }

  // F18741 · _temp
  function make18741(env) {
    return H.capture(function _temp(arg1) {
      const get_status = arg1.status;
      return get_status === "running";
    }, env);
  }

  // F18742 · StatusMark
  function make18742(env) {
    return H.capture(function StatusMark(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r6 = r7[0];
      r3 = r7[1];
      r2 = r3[7];
      r1 = void 0;
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r2.c;
      r0 = 10;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r8 = r2.state;
      r2 = r3[8];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r2.useTheme;
      r2 = Reflect.apply(r2, r1, []);
      r5 = r2.colors;
      r2 = "ongoing";
      if (!(r2 === r8)) {
        r2 = "done";
        if (!(r2 === r8)) {
          r2 = "error";
          if (!(r2 === r8)) {
            r2 = "warning";
            if (!(r2 === r8)) {
              r8 = r4[8];
              r2 = r5.textMuted;
              if (!(!(r8 === r2))) {
                r2 = r4[9];
              } else {
                r8 = r7[6];
                r10 = r8.jsx;
                r8 = r3[14];
                r8 = Reflect.apply(r6, r1, [r8]);
                r9 = r8.IconStateInactiveOutline16;
                r8 = {color: null};
                r11 = r5.textMuted;
                r8.color = r11;
                r8 = Reflect.apply(r10, r1, [r9, r8]);
                r9 = r5.textMuted;
                r0 = 8;
                r4[r0] = r9;
                r0 = 9;
                r4[r0] = r8;
                r2 = r8;
              }
              return r2;
            }
            r8 = r4[6];
            r2 = r5.warn;
            if (!(!(r8 === r2))) {
              r2 = r4[7];
            } else {
              r8 = r7[6];
              r10 = r8.jsx;
              r8 = r3[14];
              r8 = Reflect.apply(r6, r1, [r8]);
              r9 = r8.IconStateAttentionFill16;
              r8 = {color: null};
              r11 = r5.warn;
              r8.color = r11;
              r8 = Reflect.apply(r10, r1, [r9, r8]);
              r9 = r5.warn;
              r0 = 6;
              r4[r0] = r9;
              r0 = 7;
              r4[r0] = r8;
              r2 = r8;
            }
            return r2;
          }
          r8 = r4[4];
          r2 = r5.error;
          if (!(!(r8 === r2))) {
            r2 = r4[5];
          } else {
            r8 = r7[6];
            r10 = r8.jsx;
            r8 = r3[14];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconStateFailedOutline16;
            r8 = {color: null};
            r11 = r5.error;
            r8.color = r11;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r9 = r5.error;
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r8;
            r2 = r8;
          }
          return r2;
        }
        r8 = r4[2];
        r2 = r5.success;
        if (!(!(r8 === r2))) {
          r2 = r4[3];
        } else {
          r8 = r7[6];
          r10 = r8.jsx;
          r8 = r3[14];
          r8 = Reflect.apply(r6, r1, [r8]);
          r9 = r8.IconStateDoneOutline16;
          r8 = {color: null};
          r11 = r5.success;
          r8.color = r11;
          r8 = Reflect.apply(r10, r1, [r9, r8]);
          r9 = r5.success;
          r0 = 2;
          r4[r0] = r9;
          r0 = 3;
          r4[r0] = r8;
          r2 = r8;
        }
        return r2;
      }
      r8 = r4[0];
      r2 = r5.accent;
      if (!(!(r8 === r2))) {
        r2 = r4[1];
      } else {
        r7 = r7[6];
        r7 = r7.jsx;
        r3 = r3[17];
        r3 = Reflect.apply(r6, r1, [r3]);
        r6 = r3.StatusGlyph;
        r3 = {kind: "running", color: null};
        r8 = r5.accent;
        r3.color = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r5 = r5.accent;
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18743 · MemberCard
  function make18743(env) {
    return H.capture(function MemberCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r18 = r4[0];
            r17 = r4[1];
            r5 = r17[7];
            r1 = void 0;
            r5 = Reflect.apply(r18, r1, [r5]);
            r5 = r5.c;
            r0 = 46;
            r5 = Reflect.apply(r5, r1, [r0]);
            r15 = r3.member;
            r11 = r3.state;
            r6 = r3.onPress;
            r3 = r17[8];
            r3 = Reflect.apply(r18, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r16 = r3.colors;
            r3 = r17[9];
            r3 = Reflect.apply(r18, r1, [r3]);
            r3 = r3.useT;
            r7 = Reflect.apply(r3, r1, []);
            r8 = r4[4];
            r3 = r8.useWindowDimensions;
            r3 = Reflect.apply(r3, r1, []);
            r3 = r3.width;
            r10 = r5[0];
            r9 = r15.error;
            if (!(r10 === r9)) { block = 167; continue; }
            r10 = r5[1];
            r9 = r15.mode;
            if (!(r10 === r9)) { block = 167; continue; }
            r10 = r5[2];
            r9 = r15.status;
            if (!(r10 === r9)) { block = 167; continue; }
            r9 = r5[3];
            if (!(r9 === r7)) { block = 167; continue; }
            r10 = r5[4];
            block = 288; continue;
          case 167:
            r9 = r15.error;
            r2 = null;
            if (!(r9 == r2)) { block = 236; continue; }
            r13 = r15.mode;
            r12 = "external";
            if (r13 === r12) { block = 224; continue; }
            r12 = r17[11];
            r12 = Reflect.apply(r18, r1, [r12]);
            r13 = r12.TEAM_MEMBER_STATUS_KEYS;
            r12 = r15.status;
            r12 = r13[r12];
            r12 = Reflect.apply(r7, r1, [r12]);
            block = 233; continue;
          case 224:
            r13 = "agentTeamSchedule.external";
            r12 = Reflect.apply(r7, r1, [r13]);
          case 233:
            r9 = r12;
          case 236:
            r12 = r15.error;
            r0 = 0;
            r5[r0] = r12;
            r12 = r15.mode;
            r0 = 1;
            r5[r0] = r12;
            r12 = r15.status;
            r0 = 2;
            r5[r0] = r12;
            r0 = 3;
            r5[r0] = r7;
            r0 = 4;
            r5[r0] = r9;
            r10 = r9;
          case 288:
            r12 = r5[5];
            r9 = r15.endedAt;
            if (!(r12 === r9)) { block = 335; continue; }
            r9 = r5[6];
            if (!(r9 === r11)) { block = 335; continue; }
            r9 = r5[7];
            if (!(r9 === r10)) { block = 335; continue; }
            r9 = r5[8];
            if (!(r9 === r7)) { block = 335; continue; }
            r19 = r5[9];
            block = 475; continue;
          case 335:
            r12 = "ongoing";
            r9 = r10;
            if (r11 === r12) { block = 431; continue; }
            r12 = r15.endedAt;
            r9 = r10;
            if (!r12) { block = 431; continue; }
            r12 = r17[18];
            r12 = Reflect.apply(r18, r1, [r12]);
            r20 = r12.relativeTimeLabel;
            r14 = r15.endedAt;
            r12 = globalThis;
            r21 = H.globalValue("Date");
            r13 = r21.now;
            r13 = Reflect.apply(r13, r21, []);
            r20 = Reflect.apply(r20, r1, [r14, r13, r7]);
            r12 = H.globalValue("HermesInternal");
            r14 = r12.concat;
            r13 = " · ";
            r12 = "";
            r9 = Reflect.apply(r14, r12, [r10, r13, r20]);
          case 431:
            r12 = r15.endedAt;
            r0 = 5;
            r5[r0] = r12;
            r0 = 6;
            r5[r0] = r11;
            r0 = 7;
            r5[r0] = r10;
            r0 = 8;
            r5[r0] = r7;
            r0 = 9;
            r5[r0] = r9;
            r19 = r9;
          case 475:
            if (r6) { block = 485; continue; }
            r14 = r8.View;
            block = 494; continue;
          case 485:
            r8 = r4[2];
            r14 = r8.default;
          case 494:
            r0 = 600;
            r2 = r3 >= r0;
            r8 = "100%";
            if (!r2) { block = 517; continue; }
            r8 = "48%";
          case 517:
            r9 = r5[10];
            r3 = r16.border;
            if (!(r9 === r3)) { block = 557; continue; }
            r9 = r5[11];
            r3 = r16.cardBg;
            if (!(r9 === r3)) { block = 557; continue; }
            r3 = r5[12];
            if (!(r3 === r8)) { block = 557; continue; }
            r10 = r5[13];
            block = 651; continue;
          case 557:
            r3 = r4[14];
            r9 = r3.card;
            r3 = [];
            r3[0] = r9;
            r9 = {flexBasis: null, borderColor: null, backgroundColor: null};
            r9.flexBasis = r8;
            r12 = r16.border;
            r9.borderColor = r12;
            r12 = r16.cardBg;
            r9.backgroundColor = r12;
            r3[1] = r9;
            r9 = r16.border;
            r0 = 10;
            r5[r0] = r9;
            r9 = r16.cardBg;
            r0 = 11;
            r5[r0] = r9;
            r0 = 12;
            r5[r0] = r8;
            r0 = 13;
            r5[r0] = r3;
            r10 = r3;
          case 651:
            r9 = void 0;
            if (!r6) { block = 660; continue; }
            r9 = "button";
          case 660:
            r3 = r5[14];
            if (!(r3 === r15)) { block = 693; continue; }
            r3 = r5[15];
            if (!(r3 === r6)) { block = 693; continue; }
            r3 = r5[16];
            if (!(r3 === r7)) { block = 693; continue; }
            r8 = r5[17];
            block = 845; continue;
          case 693:
            r3 = r17[11];
            r3 = Reflect.apply(r18, r1, [r3]);
            r3 = r3.teamMemberLabel;
            r12 = Reflect.apply(r3, r1, [r15, r7]);
            if (r6) { block = 794; continue; }
            r20 = [];
            r20[0] = r12;
            r3 = r15.description;
            r20[1] = r3;
            r13 = r15.hasChildren;
            r3 = "";
            if (!r13) { block = 756; continue; }
            r13 = "agentTeamSchedule.children";
            r3 = Reflect.apply(r7, r1, [r13]);
          case 756:
            r20[2] = r3;
            r13 = r20.filter;
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r20 = Reflect.apply(r13, r20, [r3]);
            r13 = r20.join;
            r3 = " · ";
            r3 = Reflect.apply(r13, r20, [r3]);
            block = 814; continue;
          case 794:
            r13 = {name: null};
            r13.name = r12;
            r12 = "chat.team.openMember";
            r3 = Reflect.apply(r7, r1, [r12, r13]);
          case 814:
            r0 = 14;
            r5[r0] = r15;
            r0 = 15;
            r5[r0] = r6;
            r0 = 16;
            r5[r0] = r7;
            r0 = 17;
            r5[r0] = r3;
            r8 = r3;
          case 845:
            r3 = r5[18];
            if (!(r3 === r6)) { block = 859; continue; }
            r7 = r5[19];
            block = 896; continue;
          case 859:
            if (r6) { block = 866; continue; }
            r3 = {};
            block = 879; continue;
          case 866:
            r12 = {onPress: null};
            r12.onPress = r6;
            r3 = r12;
          case 879:
            r0 = 18;
            r5[r0] = r6;
            r0 = 19;
            r5[r0] = r3;
            r7 = r3;
          case 896:
            r3 = r5[20];
            if (!(r3 === r11)) { block = 910; continue; }
            r6 = r5[21];
            block = 956; continue;
          case 910:
            r3 = r4[6];
            r13 = r3.jsx;
            r12 = r4[11];
            r3 = {state: null};
            r3.state = r11;
            r3 = Reflect.apply(r13, r1, [r12, r3]);
            r0 = 20;
            r5[r0] = r11;
            r0 = 21;
            r5[r0] = r3;
            r6 = r3;
          case 956:
            r11 = r5[22];
            r3 = r16.text;
            if (!(r11 === r3)) { block = 975; continue; }
            r11 = r5[23];
            block = 1044; continue;
          case 975:
            r12 = r4[14];
            r13 = r12.cardLabel;
            r3 = [];
            r3[0] = r13;
            r12 = r12.inlineTitle;
            r3[1] = r12;
            r12 = {color: null};
            r13 = r16.text;
            r12.color = r13;
            r3[2] = r12;
            r12 = r16.text;
            r0 = 22;
            r5[r0] = r12;
            r0 = 23;
            r5[r0] = r3;
            r11 = r3;
          case 1044:
            r12 = r15.title;
            if (r12) { block = 1057; continue; }
            r12 = r15.path;
          case 1057:
            if (r12) { block = 1065; continue; }
            r12 = r15.name;
          case 1065:
            r3 = r5[24];
            if (!(r3 === r12)) { block = 1087; continue; }
            r3 = r5[25];
            if (!(r3 === r11)) { block = 1087; continue; }
            r13 = r5[26];
            block = 1153; continue;
          case 1087:
            r3 = r4[6];
            r21 = r3.jsx;
            r3 = r4[5];
            r20 = r3.default;
            r3 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r3.style = r11;
            r3.children = r12;
            r3 = Reflect.apply(r21, r1, [r20, r3]);
            r0 = 24;
            r5[r0] = r12;
            r0 = 25;
            r5[r0] = r11;
            r0 = 26;
            r5[r0] = r3;
            r13 = r3;
          case 1153:
            r3 = r15.error;
            if (r3) { block = 1168; continue; }
            r12 = r16.textMuted;
            block = 1173; continue;
          case 1168:
            r12 = r16.error;
          case 1173:
            r3 = r5[27];
            if (!(r3 === r12)) { block = 1187; continue; }
            r11 = r5[28];
            block = 1236; continue;
          case 1187:
            r3 = r4[14];
            r20 = r3.cardDetail;
            r3 = [];
            r3[0] = r20;
            r20 = {color: null};
            r20.color = r12;
            r3[1] = r20;
            r0 = 27;
            r5[r0] = r12;
            r0 = 28;
            r5[r0] = r3;
            r11 = r3;
          case 1236:
            r3 = r5[29];
            if (!(r3 === r19)) { block = 1258; continue; }
            r3 = r5[30];
            if (!(r3 === r11)) { block = 1258; continue; }
            r12 = r5[31];
            block = 1324; continue;
          case 1258:
            r3 = r4[6];
            r21 = r3.jsx;
            r3 = r4[5];
            r20 = r3.default;
            r3 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r3.style = r11;
            r3.children = r19;
            r3 = Reflect.apply(r21, r1, [r20, r3]);
            r0 = 29;
            r5[r0] = r19;
            r0 = 30;
            r5[r0] = r11;
            r0 = 31;
            r5[r0] = r3;
            r12 = r3;
          case 1324:
            r11 = r5[32];
            r3 = r16.textMuted;
            if (!(r11 === r3)) { block = 1373; continue; }
            r11 = r5[33];
            r3 = r15.hasChildren;
            if (!(r11 === r3)) { block = 1373; continue; }
            r11 = r5[34];
            r3 = r15.mode;
            if (!(r11 === r3)) { block = 1373; continue; }
            r11 = r5[35];
            block = 1497; continue;
          case 1373:
            r19 = r15.hasChildren;
            r3 = null;
            if (!r19) { block = 1450; continue; }
            r20 = r15.mode;
            r19 = "external";
            r3 = null;
            if (r20 === r19) { block = 1450; continue; }
            r19 = r4[6];
            r19 = r19.jsx;
            r17 = r17[14];
            r17 = Reflect.apply(r18, r1, [r17]);
            r18 = r17.IconChevronRightOutline14;
            r17 = {size: 14, color: null};
            r20 = r16.textMuted;
            r17.color = r20;
            r3 = Reflect.apply(r19, r1, [r18, r17]);
          case 1450:
            r16 = r16.textMuted;
            r0 = 32;
            r5[r0] = r16;
            r16 = r15.hasChildren;
            r0 = 33;
            r5[r0] = r16;
            r15 = r15.mode;
            r0 = 34;
            r5[r0] = r15;
            r0 = 35;
            r5[r0] = r3;
            r11 = r3;
          case 1497:
            r3 = r5[36];
            if (!(r3 === r14)) { block = 1578; continue; }
            r3 = r5[37];
            if (!(r3 === r13)) { block = 1578; continue; }
            r3 = r5[38];
            if (!(r3 === r12)) { block = 1578; continue; }
            r3 = r5[39];
            if (!(r3 === r11)) { block = 1578; continue; }
            r3 = r5[40];
            if (!(r3 === r10)) { block = 1578; continue; }
            r3 = r5[41];
            if (!(r3 === r9)) { block = 1578; continue; }
            r3 = r5[42];
            if (!(r3 === r8)) { block = 1578; continue; }
            r3 = r5[43];
            if (!(r3 === r7)) { block = 1578; continue; }
            r3 = r5[44];
            if (!(r3 === r6)) { block = 1578; continue; }
            r3 = r5[45];
            block = 1724; continue;
          case 1578:
            r4 = r4[6];
            r15 = r4.jsxs;
            r4 = {style: null, accessibilityRole: null, accessibilityLabel: null};
            r4.style = r10;
            r4.accessibilityRole = r9;
            r4.accessibilityLabel = r8;
            r24 = r4;
            r23 = r7;
            r16 = H.spread(r24, r23);
            r16 = [];
            r16[0] = r6;
            r16[1] = r13;
            r16[2] = r12;
            r16[3] = r11;
            H.own(r4, "children", r16);
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 36;
            r5[r0] = r14;
            r0 = 37;
            r5[r0] = r13;
            r0 = 38;
            r5[r0] = r12;
            r0 = 39;
            r5[r0] = r11;
            r0 = 40;
            r5[r0] = r10;
            r0 = 41;
            r5[r0] = r9;
            r0 = 42;
            r5[r0] = r8;
            r0 = 43;
            r5[r0] = r7;
            r0 = 44;
            r5[r0] = r6;
            r0 = 45;
            r5[r0] = r4;
            r3 = r4;
          case 1724:
            return r3;
        }
      }
    }, env);
  }

  // F18744 · TaskRow
  function make18744(env) {
    return H.capture(function TaskRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r3 = arg1;
            r12 = r11[0];
            r2 = r11[1];
            r4 = r2[7];
            r1 = void 0;
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.c;
            r0 = 23;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r3.task;
            r6 = r3.state;
            r3 = r2[8];
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r13 = r3.colors;
            r3 = r2[9];
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.useT;
            r10 = Reflect.apply(r3, r1, []);
            r3 = r4[0];
            if (!(r3 === r10)) { block = 112; continue; }
            r3 = r4[1];
            if (!(r3 === r5)) { block = 112; continue; }
            r8 = r4[2];
            block = 156; continue;
          case 112:
            r3 = r2[11];
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.teamTaskLabel;
            r3 = Reflect.apply(r3, r1, [r5, r10]);
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r8 = r3;
          case 156:
            r3 = r4[3];
            if (!(r3 === r6)) { block = 170; continue; }
            r7 = r4[4];
            block = 216; continue;
          case 170:
            r3 = r11[6];
            r14 = r3.jsx;
            r9 = r11[11];
            r3 = {state: null};
            r3.state = r6;
            r3 = Reflect.apply(r14, r1, [r9, r3]);
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r3;
            r7 = r3;
          case 216:
            r6 = r5.status;
            r3 = "completed";
            if (r6 === r3) { block = 236; continue; }
            r6 = r13.text;
            block = 241; continue;
          case 236:
            r6 = r13.textMuted;
          case 241:
            r3 = r4[5];
            if (!(r3 === r6)) { block = 255; continue; }
            r9 = r4[6];
            block = 314; continue;
          case 255:
            r14 = r11[14];
            r15 = r14.taskSubject;
            r3 = [];
            r3[0] = r15;
            r14 = r14.inlineTitle;
            r3[1] = r14;
            r14 = {color: null};
            r14.color = r6;
            r3[2] = r14;
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r3;
            r9 = r3;
          case 314:
            r3 = r4[7];
            if (!(r3 === r9)) { block = 342; continue; }
            r6 = r4[8];
            r3 = r5.subject;
            if (!(r6 === r3)) { block = 342; continue; }
            r6 = r4[9];
            block = 420; continue;
          case 342:
            r3 = r11[6];
            r15 = r3.jsx;
            r3 = r11[5];
            r14 = r3.default;
            r3 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r3.style = r9;
            r16 = r5.subject;
            r3.children = r16;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 7;
            r4[r0] = r9;
            r9 = r5.subject;
            r0 = 8;
            r4[r0] = r9;
            r0 = 9;
            r4[r0] = r3;
            r6 = r3;
          case 420:
            r9 = r4[10];
            r3 = r13.textMuted;
            if (!(r9 === r3)) { block = 439; continue; }
            r9 = r4[11];
            block = 498; continue;
          case 439:
            r3 = r11[14];
            r14 = r3.taskDetail;
            r3 = [];
            r3[0] = r14;
            r14 = {color: null};
            r15 = r13.textMuted;
            r14.color = r15;
            r3[1] = r14;
            r13 = r13.textMuted;
            r0 = 10;
            r4[r0] = r13;
            r0 = 11;
            r4[r0] = r3;
            r9 = r3;
          case 498:
            r3 = r4[12];
            if (!(r3 === r10)) { block = 520; continue; }
            r3 = r4[13];
            if (!(r3 === r5)) { block = 520; continue; }
            r3 = r4[14];
            block = 565; continue;
          case 520:
            r2 = r2[11];
            r2 = Reflect.apply(r12, r1, [r2]);
            r2 = r2.teamTaskDetail;
            r2 = Reflect.apply(r2, r1, [r5, r10]);
            r0 = 12;
            r4[r0] = r10;
            r0 = 13;
            r4[r0] = r5;
            r0 = 14;
            r4[r0] = r2;
            r3 = r2;
          case 565:
            r2 = r4[15];
            if (!(r2 === r9)) { block = 587; continue; }
            r2 = r4[16];
            if (!(r2 === r3)) { block = 587; continue; }
            r5 = r4[17];
            block = 653; continue;
          case 587:
            r2 = r11[6];
            r12 = r2.jsx;
            r2 = r11[5];
            r10 = r2.default;
            r2 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r2.style = r9;
            r2.children = r3;
            r2 = Reflect.apply(r12, r1, [r10, r2]);
            r0 = 15;
            r4[r0] = r9;
            r0 = 16;
            r4[r0] = r3;
            r0 = 17;
            r4[r0] = r2;
            r5 = r2;
          case 653:
            r2 = r4[18];
            if (!(r2 === r8)) { block = 691; continue; }
            r2 = r4[19];
            if (!(r2 === r7)) { block = 691; continue; }
            r2 = r4[20];
            if (!(r2 === r6)) { block = 691; continue; }
            r2 = r4[21];
            if (!(r2 === r5)) { block = 691; continue; }
            r2 = r4[22];
            block = 801; continue;
          case 691:
            r3 = r11[6];
            r10 = r3.jsxs;
            r3 = r11[4];
            r9 = r3.View;
            r3 = {style: null, accessibilityLabel: null, children: null};
            r11 = r11[14];
            r11 = r11.taskRow;
            r3.style = r11;
            r3.accessibilityLabel = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r11[2] = r5;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 18;
            r4[r0] = r8;
            r0 = 19;
            r4[r0] = r7;
            r0 = 20;
            r4[r0] = r6;
            r0 = 21;
            r4[r0] = r5;
            r0 = 22;
            r4[r0] = r3;
            r2 = r3;
          case 801:
            return r2;
        }
      }
    }, env);
  }

  // F29582
  function make29582(env) {
    return H.capture(function fn29582(arg1) {
      const get_key = arg1.key;
      const value = env[2];
      return get_key === value;
    }, env);
  }

  // F29583 · _t2
  function make29583(env) {
    return H.capture(function _t2(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_memberMatchesFilter = value4.memberMatchesFilter;
      const value5 = env[6];
      return get_memberMatchesFilter(arg1, value5);
    }, env);
  }

  // F29584 · _t4
  function make29584(env) {
    return H.capture(function _t4(arg1) {
      var r0, r1, r2;
      r0 = env;
      r2 = arg1;
      r1 = "ongoing";
      if (!(r1 === r2)) {
        r1 = "warning";
        if (!(r1 === r2)) {
          r1 = "done";
          if (!(r1 === r2)) {
            r1 = "error";
            if (!(r1 === r2)) {
              r1 = r0[4];
              r1 = r1.textMuted;
              return r1;
            }
            r1 = r0[4];
            r1 = r1.error;
            return r1;
          }
          r1 = r0[4];
          r1 = r1.success;
          return r1;
        }
        r1 = r0[4];
        r1 = r1.warn;
        return r1;
      }
      r0 = r0[4];
      r0 = r0.accent;
      return r0;
    }, env);
  }

  // F29585 · t19
  function make29585(env) {
    return H.capture(function t19() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[8];
      return value(value2);
    }, env);
  }

  // F29586
  function make29586(env) {
    return H.capture(function fn29586(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r5 = env;
      r8 = H.scope(env);
      r1 = arg1;
      r8[0] = r1;
      r3 = r1.key;
      r2 = r5[6];
      r0 = r3 === r2;
      r6 = env.p;
      r7 = r6[6];
      r4 = r7.jsx;
      r2 = r6[2];
      r3 = r2.default;
      r2 = {feedbackDisabled: null, onPress: null, accessibilityRole: "button", accessibilityState: null, style: null, children: null};
      r2.feedbackDisabled = r0;
      r8 = make35378(r8);
      r2.onPress = r8;
      r8 = {selected: null};
      r8.selected = r0;
      r2.accessibilityState = r8;
      r8 = r6[14];
      r10 = r8.chip;
      r9 = [];
      r9[0] = r10;
      r12 = r5[4];
      if (!(r0)) {
        r11 = r12.border;
        r5 = r12;
      } else {
        r11 = r12.primary;
        r5 = r12;
      }
      r10 = {borderColor: null, backgroundColor: null};
      r10.borderColor = r11;
      r11 = "transparent";
      if (r0) {
        r11 = r5.primary;
      }
      r10.backgroundColor = r11;
      r9[1] = r10;
      r2.style = r9;
      r7 = r7.jsx;
      r6 = r6[5];
      r6 = r6.default;
      r9 = r8.chipText;
      r8 = [];
      r8[0] = r9;
      if (!(r0)) {
        r10 = r5.textSecondary;
      } else {
        r10 = r5.white;
      }
      r5 = {style: null, numberOfLines: 1, children: null};
      r9 = {color: null};
      r9.color = r10;
      r8[1] = r9;
      r5.style = r8;
      r12 = r1.label;
      r11 = r1.count;
      r8 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r9 = " ";
      r8 = "";
      r8 = Reflect.apply(r10, r8, [r12, r9, r11]);
      r5.children = r8;
      r0 = void 0;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F29587 · t29
  function make29587(env) {
    return H.capture(function t29(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r1 = arg1;
            r7[0] = r1;
            r2 = env.p;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[11];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.teamMemberDotState;
            r5 = Reflect.apply(r3, r0, [r1]);
            r3 = r2[6];
            r4 = r3.jsx;
            r3 = r2[12];
            r2 = {member: null, state: null};
            r2.member = r1;
            r2.state = r5;
            r5 = env;
            r5 = r5[0];
            if (!r5) { block = 110; continue; }
            r6 = r1.role;
            r5 = "teammate";
            if (!(r6 === r5)) { block = 110; continue; }
            r6 = r1.mode;
            r5 = "external";
            if (!(r6 === r5)) { block = 114; continue; }
          case 110:
            r5 = {};
            block = 132; continue;
          case 114:
            r6 = {onPress: null};
            r7 = make35379(r7);
            r6.onPress = r7;
            r5 = r6;
          case 132:
            r10 = r2;
            r9 = r5;
            r5 = H.spread(r10, r9);
            r1 = r1.id;
            r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F29588 · t32
  function make29588(env) {
    return H.capture(function t32(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r5 = arg1;
      r7 = env.p;
      r8 = r7[6];
      r4 = r8.jsxs;
      r1 = r7[4];
      r3 = r1.View;
      r2 = {style: null, accessibilityLabel: null, children: null};
      r13 = r7[14];
      r1 = r13.taskRow;
      r2.style = r1;
      r17 = r5.name;
      if (!(r17)) {
        r17 = r5.id;
      }
      r15 = env;
      r12 = r7[0];
      r10 = r7[1];
      r1 = r10[12];
      r0 = void 0;
      r1 = Reflect.apply(r12, r0, [r1]);
      r1 = r1.subagentDiagnosticText;
      r11 = r15[5];
      r16 = Reflect.apply(r1, r0, [r5, r11]);
      r1 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r14 = r6.concat;
      r9 = " · ";
      r6 = "";
      r6 = Reflect.apply(r14, r6, [r17, r9, r16]);
      r2.accessibilityLabel = r6;
      r14 = r8.jsx;
      r6 = r10[13];
      r6 = Reflect.apply(r12, r0, [r6]);
      r9 = r6.DockStatusDot;
      r6 = {color: null};
      r15 = r15[4];
      r16 = r15.error;
      r6.color = r16;
      r9 = Reflect.apply(r14, r0, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r16 = r8.jsx;
      r7 = r7[5];
      r14 = r7.default;
      r9 = {style: null, numberOfLines: 1, children: null};
      r18 = r13.taskSubject;
      r17 = [];
      r17[0] = r18;
      r18 = r13.inlineTitle;
      r17[1] = r18;
      r18 = {color: null};
      r19 = r15.text;
      r18.color = r19;
      r17[2] = r18;
      r9.style = r17;
      r17 = r5.path;
      if (!(r17)) {
        r17 = r5.name;
      }
      if (!(r17)) {
        r17 = r5.id;
      }
      r9.children = r17;
      r9 = Reflect.apply(r16, r0, [r14, r9]);
      r6[1] = r9;
      r9 = r8.jsx;
      r8 = r7.default;
      r7 = {style: null, numberOfLines: 1, children: null};
      r14 = r13.taskDetail;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r15 = r15.error;
      r14.color = r15;
      r13[1] = r14;
      r7.style = r13;
      r10 = r10[12];
      r10 = Reflect.apply(r12, r0, [r10]);
      r10 = r10.subagentDiagnosticText;
      r10 = Reflect.apply(r10, r0, [r5, r11]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[2] = r7;
      r2.children = r6;
      r6 = r5.id;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "diagnostic:";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F35378 · onPress
  function make35378(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  // F35379 · onPress
  function make35379(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2906(void 0);
};
