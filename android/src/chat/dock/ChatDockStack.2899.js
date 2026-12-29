// Metro 2899 · ChatDockStack
module.exports = function(H) {
  // F2900
  function make2900(env) {
    return H.capture(function module2899(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatDockStack = make18725(scope);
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
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[7];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[8];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[9];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[10];
      const imported18 = metroRequire(value27);
      scope[11] = imported18;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value28 = {group: null};
      const value29 = {position: "absolute", left: 2, right: 2, top: 0, bottom: null, borderRadius: 16, borderCurve: "continuous"};
      const value30 = dependencies[16];
      const imported19 = metroRequire(value30);
      const get_DOCK_GAP = imported19.DOCK_GAP;
      value29.bottom = get_DOCK_GAP;
      value28.group = value29;
      const value31 = Reflect.apply(get_create, get_StyleSheet, [value28]);
      scope[12] = value31;
      return void 0;
    }, env);
  }

  // F18725 · ChatDockStack
  function make18725(env) {
    return H.capture(function ChatDockStack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = H.scope(null);
            r10 = arg1;
            r15 = r7[0];
            r14 = r7[1];
            r8 = r14[11];
            r1 = void 0;
            r8 = Reflect.apply(r15, r1, [r8]);
            r8 = r8.c;
            r0 = 86;
            r8 = Reflect.apply(r8, r1, [r0]);
            r22 = r10.api;
            r6[0] = r22;
            r12 = r10.sessionId;
            r6[1] = r12;
            r9 = r10.dock;
            r29 = r10.todos;
            r39 = r10.shownGoal;
            r45 = r10.goalActionError;
            r44 = r10.handleGoalAction;
            r40 = r10.jobs;
            r36 = r10.agentTeam;
            r18 = r10.running;
            r28 = r10.workflowRuns;
            r38 = r10.onOpenWorkflowMember;
            r32 = r10.onOpenTeamMember;
            r49 = r10.subagentAddress;
            r16 = r10.queuedDockItems;
            r21 = r10.dockQueue;
            r20 = r10.handleQueueAction;
            r19 = r10.handleQueueError;
            r10 = r14[12];
            r10 = Reflect.apply(r15, r1, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r1, []);
            r27 = r10.colors;
            r25 = r9.rowsAlive;
            r24 = r9.rowsClipStyle;
            r13 = r9.rowsFadeStyle;
            r31 = r9.onRowsBlockLayout;
            r17 = r9.reportDockColumnHeight;
            r6[2] = r17;
            r23 = r9.rowsMaxHeight;
            r6[3] = r23;
            r10 = r9.reportQueueDockHeight;
            r6[4] = r10;
            r9 = r7[2];
            r26 = r9.default;
            r11 = r26.useRef;
            r3 = null;
            r35 = Reflect.apply(r11, r26, [r3]);
            r6[5] = r35;
            r26 = r9.default;
            r11 = r26.useState;
            r5 = false;
            r26 = Reflect.apply(r11, r26, [r5]);
            r33 = r26;
            r11 = H.begin(r33);
            r26 = r33;
            step = H.next(r11); if (step) { r26 = step.value; } else { r11 = r26 = void 0; };
            r30 = r11;
            r2 = r30 === r1;
            r30 = void 0;
            if (r2) { block = 304; continue; }
            r30 = r26;
          case 304:
            r26 = void 0;
            if (r2) { block = 334; continue; }
            step = H.next(r11); if (step) { r33 = step.value; } else { r11 = r33 = void 0; };
            r34 = r11;
            r4 = r34 === r1;
            r26 = void 0;
            r2 = r4;
            if (r4) { block = 334; continue; }
            r26 = r33;
            r2 = r4;
          case 334:
            r6[6] = r26;
            if (r2) { block = 344; continue; }
            H.close(r11, false);
          case 344:
            r26 = r9.default;
            r11 = r26.useRef;
            r2 = true;
            r11 = Reflect.apply(r11, r26, [r2]);
            r6[7] = r11;
            r11 = r9.default;
            r9 = r11.useRef;
            r9 = Reflect.apply(r9, r11, [r5]);
            r6[8] = r9;
            r11 = r8[0];
            r9 = r36.team;
            if (!(r11 === r9)) { block = 467; continue; }
            r9 = r8[1];
            if (!(r9 === r40)) { block = 467; continue; }
            r9 = r8[2];
            if (!(r9 === r39)) { block = 467; continue; }
            r9 = r8[3];
            if (!(r9 === r49)) { block = 467; continue; }
            r9 = r8[4];
            if (!(r9 === r29)) { block = 467; continue; }
            r9 = r8[5];
            if (!(r9 === r28)) { block = 467; continue; }
            r43 = r8[6];
            r42 = r8[7];
            r33 = r8[8];
            r41 = r8[9];
            r37 = r8[10];
            r26 = r8[11];
            block = 691; continue;
          case 467:
            r9 = r14[13];
            r9 = Reflect.apply(r15, r1, [r9]);
            r11 = r9.dockRowsContent;
            r9 = {todos: null, goal: null, jobs: null, workflowRuns: null, team: null, subagentMode: null};
            r9.todos = r29;
            r9.goal = r39;
            r9.jobs = r40;
            r9.workflowRuns = r28;
            r34 = r36.team;
            r9.team = r34;
            r34 = globalThis;
            r34 = H.globalValue("Boolean");
            r34 = Reflect.apply(r34, r1, [r49]);
            r9.subagentMode = r34;
            r47 = Reflect.apply(r11, r1, [r9]);
            r46 = r47.todo;
            r9 = r47.goal;
            r11 = r47.jobs;
            r34 = r47.team;
            r48 = r14[13];
            r48 = Reflect.apply(r15, r1, [r48]);
            r48 = r48.dockRowsHaveAny;
            r48 = Reflect.apply(r48, r1, [r47]);
            r50 = r36.team;
            r0 = 0;
            r8[r0] = r50;
            r0 = 1;
            r8[r0] = r40;
            r0 = 2;
            r8[r0] = r39;
            r0 = 3;
            r8[r0] = r49;
            r0 = 4;
            r8[r0] = r29;
            r0 = 5;
            r8[r0] = r28;
            r0 = 6;
            r8[r0] = r9;
            r0 = 7;
            r8[r0] = r11;
            r0 = 8;
            r8[r0] = r34;
            r0 = 9;
            r8[r0] = r46;
            r0 = 10;
            r8[r0] = r47;
            r0 = 11;
            r8[r0] = r48;
            r26 = r48;
            r37 = r47;
            r41 = r46;
            r33 = r34;
            r42 = r11;
            r43 = r9;
          case 691:
            r9 = r8[12];
            if (!(r9 === r17)) { block = 705; continue; }
            r9 = r8[13];
            block = 727; continue;
          case 705:
            r11 = make29551(r6);
            r0 = 12;
            r8[r0] = r17;
            r0 = 13;
            r8[r0] = r11;
            r9 = r11;
          case 727:
            r11 = r8[14];
            if (!(r11 === r24)) { block = 741; continue; }
            r17 = r8[15];
            block = 790; continue;
          case 741:
            r11 = r14[14];
            r11 = Reflect.apply(r15, r1, [r11]);
            r11 = r11.styles;
            r34 = r11.dockRowsClip;
            r11 = [];
            r11[0] = r34;
            r11[1] = r24;
            r0 = 14;
            r8[r0] = r24;
            r0 = 15;
            r8[r0] = r11;
            r17 = r11;
          case 790:
            r11 = r8[16];
            if (!(r11 === r13)) { block = 804; continue; }
            r24 = r8[17];
            block = 853; continue;
          case 804:
            r11 = r14[14];
            r11 = Reflect.apply(r15, r1, [r11]);
            r11 = r11.styles;
            r34 = r11.dockRowsMeasure;
            r11 = [];
            r11[0] = r34;
            r11[1] = r13;
            r0 = 16;
            r8[r0] = r13;
            r0 = 17;
            r8[r0] = r11;
            r24 = r11;
          case 853:
            r11 = r8[18];
            if (!(r11 === r27)) { block = 883; continue; }
            r11 = r8[19];
            if (!(r11 === r26)) { block = 883; continue; }
            r11 = r8[20];
            if (!(r11 === r25)) { block = 883; continue; }
            r13 = r8[21];
            block = 999; continue;
          case 883:
            r11 = null;
            if (!r25) { block = 968; continue; }
            r11 = null;
            if (!r26) { block = 968; continue; }
            r34 = r7[11];
            r47 = r34.jsx;
            r34 = r7[3];
            r46 = r34.View;
            r34 = {pointerEvents: "none", style: null};
            r48 = r7[12];
            r49 = r48.group;
            r48 = [];
            r48[0] = r49;
            r49 = {backgroundColor: null};
            r50 = r27.surface;
            r49.backgroundColor = r50;
            r48[1] = r49;
            r34.style = r48;
            r11 = Reflect.apply(r47, r1, [r46, r34]);
          case 968:
            r0 = 18;
            r8[r0] = r27;
            r0 = 19;
            r8[r0] = r26;
            r0 = 20;
            r8[r0] = r25;
            r0 = 21;
            r8[r0] = r11;
            r13 = r11;
          case 999:
            r11 = r8[22];
            if (!(r11 === r23)) { block = 1013; continue; }
            r27 = r8[23];
            block = 1040; continue;
          case 1013:
            r11 = {maxHeight: null};
            r11.maxHeight = r23;
            r0 = 22;
            r8[r0] = r23;
            r0 = 23;
            r8[r0] = r11;
            r27 = r11;
          case 1040:
            r11 = r8[24];
            if (!(r11 === r23)) { block = 1054; continue; }
            r26 = r8[25];
            block = 1076; continue;
          case 1054:
            r11 = make29552(r6);
            r0 = 24;
            r8[r0] = r23;
            r0 = 25;
            r8[r0] = r11;
            r26 = r11;
          case 1076:
            r23 = r8[26];
            r11 = globalThis;
            r46 = H.globalValue("Symbol");
            r34 = r46.for;
            r11 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r34, r46, [r11]);
            if (r23 === r11) { block = 1112; continue; }
            r34 = r8[26];
            block = 1127; continue;
          case 1112:
            r11 = make29553(r6);
            r0 = 26;
            r8[r0] = r11;
            r34 = r11;
          case 1127:
            r11 = r8[27];
            if (!(r11 === r22)) { block = 1224; continue; }
            r11 = r8[28];
            if (!(r11 === r45)) { block = 1224; continue; }
            r11 = r8[29];
            if (!(r11 === r44)) { block = 1224; continue; }
            r11 = r8[30];
            if (!(r11 === r43)) { block = 1224; continue; }
            r11 = r8[31];
            if (!(r11 === r42)) { block = 1224; continue; }
            r11 = r8[32];
            if (!(r11 === r41)) { block = 1224; continue; }
            r11 = r8[33];
            if (!(r11 === r40)) { block = 1224; continue; }
            r11 = r8[34];
            if (!(r11 === r25)) { block = 1224; continue; }
            r11 = r8[35];
            if (!(r11 === r12)) { block = 1224; continue; }
            r11 = r8[36];
            if (!(r11 === r39)) { block = 1224; continue; }
            r11 = r8[37];
            if (!(r11 === r29)) { block = 1224; continue; }
            r23 = r8[38];
            block = 1623; continue;
          case 1224:
            r11 = null;
            if (!r25) { block = 1536; continue; }
            r53 = r7[11];
            r48 = r53.jsxs;
            r47 = r53.Fragment;
            r46 = null;
            if (!r41) { block = 1325; continue; }
            r51 = r53.jsx;
            r49 = r14[15];
            r49 = Reflect.apply(r15, r1, [r49]);
            r50 = r49.SpringPresence;
            r49 = {visible: null, fromY: 6, fromScale: 0.99, children: null};
            r49.visible = r41;
            r55 = r53.jsx;
            r52 = r7[5];
            r54 = r52.default;
            r52 = {todos: null};
            r52.todos = r29;
            r52 = Reflect.apply(r55, r1, [r54, r52]);
            r49.children = r52;
            r46 = Reflect.apply(r51, r1, [r50, r49]);
          case 1325:
            r49 = [];
            r49[0] = r46;
            r46 = null;
            if (!r43) { block = 1424; continue; }
            r52 = r53.jsx;
            r50 = r14[15];
            r50 = Reflect.apply(r15, r1, [r50]);
            r51 = r50.SpringPresence;
            r50 = {visible: null, fromY: 6, fromScale: 0.99, children: null};
            r50.visible = r43;
            r56 = r53.jsx;
            r54 = r7[6];
            r55 = r54.default;
            r54 = {goal: null, errorText: null, onAction: null};
            r54.goal = r39;
            r54.errorText = r45;
            r54.onAction = r44;
            r54 = Reflect.apply(r56, r1, [r55, r54]);
            r50.children = r54;
            r46 = Reflect.apply(r52, r1, [r51, r50]);
          case 1424:
            r49[1] = r46;
            r50 = null;
            if (!r42) { block = 1516; continue; }
            r52 = r53.jsx;
            r46 = r14[15];
            r46 = Reflect.apply(r15, r1, [r46]);
            r51 = r46.SpringPresence;
            r46 = {visible: null, fromY: 6, fromScale: 0.99, children: null};
            r46.visible = r42;
            r55 = r53.jsx;
            r53 = r7[7];
            r54 = r53.default;
            r53 = {jobs: null, onStop: null};
            r53.jobs = r40;
            r56 = make29554(r6);
            r53.onStop = r56;
            r53 = Reflect.apply(r55, r1, [r54, r53]);
            r46.children = r53;
            r50 = Reflect.apply(r52, r1, [r51, r46]);
          case 1516:
            r46 = {children: null};
            r49[2] = r50;
            r46.children = r49;
            r11 = Reflect.apply(r48, r1, [r47, r46]);
          case 1536:
            r0 = 27;
            r8[r0] = r22;
            r0 = 28;
            r8[r0] = r45;
            r0 = 29;
            r8[r0] = r44;
            r0 = 30;
            r8[r0] = r43;
            r0 = 31;
            r8[r0] = r42;
            r0 = 32;
            r8[r0] = r41;
            r0 = 33;
            r8[r0] = r40;
            r0 = 34;
            r8[r0] = r25;
            r0 = 35;
            r8[r0] = r12;
            r0 = 36;
            r8[r0] = r39;
            r0 = 37;
            r8[r0] = r29;
            r0 = 38;
            r8[r0] = r11;
            r23 = r11;
          case 1623:
            r11 = r8[39];
            if (!(r11 === r38)) { block = 1661; continue; }
            r11 = r8[40];
            if (!(r11 === r37)) { block = 1661; continue; }
            r11 = r8[41];
            if (!(r11 === r25)) { block = 1661; continue; }
            r11 = r8[42];
            if (!(r11 === r28)) { block = 1661; continue; }
            r29 = r8[43];
            block = 1753; continue;
          case 1661:
            r11 = null;
            if (!r25) { block = 1715; continue; }
            r39 = r37.workflow;
            r11 = null;
            if (!r39) { block = 1715; continue; }
            r39 = r7[11];
            r41 = r39.jsx;
            r39 = r7[8];
            r40 = r39.default;
            r39 = {runs: null, onOpenMember: null};
            r39.runs = r28;
            r39.onOpenMember = r38;
            r11 = Reflect.apply(r41, r1, [r40, r39]);
          case 1715:
            r0 = 39;
            r8[r0] = r38;
            r0 = 40;
            r8[r0] = r37;
            r0 = 41;
            r8[r0] = r25;
            r0 = 42;
            r8[r0] = r28;
            r0 = 43;
            r8[r0] = r11;
            r29 = r11;
          case 1753:
            r28 = r8[44];
            r11 = r36.team;
            if (!(r28 === r11)) { block = 1800; continue; }
            r11 = r8[45];
            if (!(r11 === r33)) { block = 1800; continue; }
            r11 = r8[46];
            if (!(r11 === r32)) { block = 1800; continue; }
            r11 = r8[47];
            if (!(r11 === r25)) { block = 1800; continue; }
            r28 = r8[48];
            block = 1945; continue;
          case 1800:
            r11 = null;
            if (!r25) { block = 1901; continue; }
            r37 = null;
            if (!r33) { block = 1898; continue; }
            r41 = r7[11];
            r40 = r41.jsx;
            r38 = r14[15];
            r38 = Reflect.apply(r15, r1, [r38]);
            r39 = r38.SpringPresence;
            r38 = {visible: null, fromY: 6, fromScale: 0.99, children: null};
            r38.visible = r33;
            r43 = r41.jsx;
            r41 = r7[9];
            r42 = r41.default;
            r41 = {team: null, onOpenMember: null};
            r44 = r36.team;
            r41.team = r44;
            r41.onOpenMember = r32;
            r41 = Reflect.apply(r43, r1, [r42, r41]);
            r38.children = r41;
            r37 = Reflect.apply(r40, r1, [r39, r38]);
          case 1898:
            r11 = r37;
          case 1901:
            r36 = r36.team;
            r0 = 44;
            r8[r0] = r36;
            r0 = 45;
            r8[r0] = r33;
            r0 = 46;
            r8[r0] = r32;
            r0 = 47;
            r8[r0] = r25;
            r0 = 48;
            r8[r0] = r11;
            r28 = r11;
          case 1945:
            r11 = r8[49];
            if (!(r11 === r31)) { block = 2010; continue; }
            r11 = r8[50];
            if (!(r11 === r30)) { block = 2010; continue; }
            r11 = r8[51];
            if (!(r11 === r29)) { block = 2010; continue; }
            r11 = r8[52];
            if (!(r11 === r28)) { block = 2010; continue; }
            r11 = r8[53];
            if (!(r11 === r27)) { block = 2010; continue; }
            r11 = r8[54];
            if (!(r11 === r26)) { block = 2010; continue; }
            r11 = r8[55];
            if (!(r11 === r23)) { block = 2010; continue; }
            r25 = r8[56];
            block = 2148; continue;
          case 2010:
            r11 = r7[11];
            r33 = r11.jsxs;
            r11 = r7[3];
            r32 = r11.ScrollView;
            r11 = {ref: null, style: null, scrollEnabled: null, onLayout: null, onContentSizeChange: null, onScroll: null, scrollEventThrottle: 16, showsVerticalScrollIndicator: false, children: null};
            r11.ref = r35;
            r11.style = r27;
            r11.scrollEnabled = r30;
            r11.onLayout = r31;
            r11.onContentSizeChange = r26;
            r11.onScroll = r34;
            r34 = [];
            r34[0] = r23;
            r34[1] = r29;
            r34[2] = r28;
            r11.children = r34;
            r11 = Reflect.apply(r33, r1, [r32, r11]);
            r0 = 49;
            r8[r0] = r31;
            r0 = 50;
            r8[r0] = r30;
            r0 = 51;
            r8[r0] = r29;
            r0 = 52;
            r8[r0] = r28;
            r0 = 53;
            r8[r0] = r27;
            r0 = 54;
            r8[r0] = r26;
            r0 = 55;
            r8[r0] = r23;
            r0 = 56;
            r8[r0] = r11;
            r25 = r11;
          case 2148:
            r11 = r8[57];
            if (!(r11 === r25)) { block = 2178; continue; }
            r11 = r8[58];
            if (!(r11 === r24)) { block = 2178; continue; }
            r11 = r8[59];
            if (!(r11 === r13)) { block = 2178; continue; }
            r23 = r8[60];
            block = 2268; continue;
          case 2178:
            r11 = r7[11];
            r27 = r11.jsxs;
            r11 = r7[4];
            r11 = r11.default;
            r26 = r11.View;
            r11 = {collapsable: false, style: null, children: null};
            r11.style = r24;
            r28 = [];
            r28[0] = r13;
            r28[1] = r25;
            r11.children = r28;
            r11 = Reflect.apply(r27, r1, [r26, r11]);
            r0 = 57;
            r8[r0] = r25;
            r0 = 58;
            r8[r0] = r24;
            r0 = 59;
            r8[r0] = r13;
            r0 = 60;
            r8[r0] = r11;
            r23 = r11;
          case 2268:
            r11 = r8[61];
            if (!(r11 === r23)) { block = 2290; continue; }
            r11 = r8[62];
            if (!(r11 === r17)) { block = 2290; continue; }
            r11 = r8[63];
            block = 2361; continue;
          case 2290:
            r13 = r7[11];
            r25 = r13.jsx;
            r13 = r7[4];
            r13 = r13.default;
            r24 = r13.View;
            r13 = {collapsable: false, style: null, children: null};
            r13.style = r17;
            r13.children = r23;
            r13 = Reflect.apply(r25, r1, [r24, r13]);
            r0 = 61;
            r8[r0] = r23;
            r0 = 62;
            r8[r0] = r17;
            r0 = 63;
            r8[r0] = r13;
            r11 = r13;
          case 2361:
            r13 = r8[64];
            if (!(r13 === r10)) { block = 2375; continue; }
            r13 = r8[65];
            block = 2397; continue;
          case 2375:
            r17 = make29555(r6);
            r0 = 64;
            r8[r0] = r10;
            r0 = 65;
            r8[r0] = r17;
            r13 = r17;
          case 2397:
            r17 = r8[66];
            if (!(r17 === r10)) { block = 2411; continue; }
            r17 = r8[67];
            block = 2433; continue;
          case 2411:
            r6 = make29556(r6);
            r0 = 66;
            r8[r0] = r10;
            r0 = 67;
            r8[r0] = r6;
            r17 = r6;
          case 2433:
            r6 = r8[68];
            if (!(r6 === r22)) { block = 2487; continue; }
            r6 = r8[69];
            if (!(r6 === r21)) { block = 2487; continue; }
            r6 = r8[70];
            if (!(r6 === r20)) { block = 2487; continue; }
            r6 = r8[71];
            if (!(r6 === r19)) { block = 2487; continue; }
            r6 = r8[72];
            if (!(r6 === r18)) { block = 2487; continue; }
            r6 = r8[73];
            if (!(r6 === r12)) { block = 2487; continue; }
            r10 = r8[74];
            block = 2597; continue;
          case 2487:
            r6 = r7[11];
            r24 = r6.jsx;
            r6 = r7[10];
            r23 = r6.default;
            r6 = {items: null, running: null, api: null, sessionId: null, onAction: null, onError: null};
            r6.items = r21;
            r6.running = r18;
            r6.api = r22;
            r6.sessionId = r12;
            r6.onAction = r20;
            r6.onError = r19;
            r6 = Reflect.apply(r24, r1, [r23, r6]);
            r0 = 68;
            r8[r0] = r22;
            r0 = 69;
            r8[r0] = r21;
            r0 = 70;
            r8[r0] = r20;
            r0 = 71;
            r8[r0] = r19;
            r0 = 72;
            r8[r0] = r18;
            r0 = 73;
            r8[r0] = r12;
            r0 = 74;
            r8[r0] = r6;
            r10 = r6;
          case 2597:
            r6 = r8[75];
            if (!(r6 === r17)) { block = 2619; continue; }
            r6 = r8[76];
            if (!(r6 === r10)) { block = 2619; continue; }
            r12 = r8[77];
            block = 2681; continue;
          case 2619:
            r6 = r7[11];
            r19 = r6.jsx;
            r6 = r7[3];
            r18 = r6.View;
            r6 = {onLayout: null, children: null};
            r6.onLayout = r17;
            r6.children = r10;
            r6 = Reflect.apply(r19, r1, [r18, r6]);
            r0 = 75;
            r8[r0] = r17;
            r0 = 76;
            r8[r0] = r10;
            r0 = 77;
            r8[r0] = r6;
            r12 = r6;
          case 2681:
            r6 = r8[78];
            if (!(r6 === r16)) { block = 2711; continue; }
            r6 = r8[79];
            if (!(r6 === r13)) { block = 2711; continue; }
            r6 = r8[80];
            if (!(r6 === r12)) { block = 2711; continue; }
            r10 = r8[81];
            block = 2794; continue;
          case 2711:
            r6 = r7[11];
            r18 = r6.jsx;
            r6 = r14[15];
            r6 = Reflect.apply(r15, r1, [r6]);
            r17 = r6.SpringPresence;
            r6 = {visible: null, fromY: 8, fromScale: 0.99, onHidden: null, children: null};
            r6.visible = r16;
            r6.onHidden = r13;
            r6.children = r12;
            r6 = Reflect.apply(r18, r1, [r17, r6]);
            r0 = 78;
            r8[r0] = r16;
            r0 = 79;
            r8[r0] = r13;
            r0 = 80;
            r8[r0] = r12;
            r0 = 81;
            r8[r0] = r6;
            r10 = r6;
          case 2794:
            r6 = r8[82];
            if (!(r6 === r11)) { block = 2824; continue; }
            r6 = r8[83];
            if (!(r6 === r10)) { block = 2824; continue; }
            r6 = r8[84];
            if (!(r6 === r9)) { block = 2824; continue; }
            r6 = r8[85];
            block = 2933; continue;
          case 2824:
            r12 = r7[11];
            r13 = r12.jsxs;
            r7 = r7[3];
            r12 = r7.View;
            r7 = {style: null, onLayout: null, children: null};
            r14 = r14[14];
            r14 = Reflect.apply(r15, r1, [r14]);
            r14 = r14.styles;
            r14 = r14.inputDock;
            r7.style = r14;
            r7.onLayout = r9;
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r7.children = r14;
            r7 = Reflect.apply(r13, r1, [r12, r7]);
            r0 = 82;
            r8[r0] = r11;
            r0 = 83;
            r8[r0] = r10;
            r0 = 84;
            r8[r0] = r9;
            r0 = 85;
            r8[r0] = r7;
            r6 = r7;
          case 2933:
            return r6;
        }
      }
    }, env);
  }

  // F29551 · t2
  function make29551(env) {
    return H.capture(function t2(arg1) {
      const value = env[2];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F29552 · t7
  function make29552(env) {
    return H.capture(function t7(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[3];
            r0 = 0.5;
            r6 = r5 + r0;
            r5 = arg2;
            r2 = r5 > r6;
            r1 = r2;
            if (!r1) { block = 46; continue; }
            r5 = r4[8];
            r5 = r5.current;
            r1 = !r5;
          case 46:
            r5 = r4[6];
            r3 = void 0;
            r5 = Reflect.apply(r5, r3, [r2]);
            r5 = r4[8];
            r5.current = r2;
            if (!r2) { block = 121; continue; }
            if (r1) { block = 85; continue; }
            r5 = r4[7];
            r5 = r5.current;
            if (!r5) { block = 121; continue; }
          case 85:
            r4 = r4[5];
            r6 = r4.current;
            r1 = null;
            if (r6 == r1) { block = 121; continue; }
            r5 = r6.scrollToEnd;
            r4 = {animated: false};
            r4 = Reflect.apply(r5, r6, [r4]);
          case 121:
            return r3;
        }
      }
    }, env);
  }

  // F29553 · t8
  function make29553(env) {
    return H.capture(function t8(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_contentOffset = get_nativeEvent.contentOffset;
      const get_contentSize = get_nativeEvent.contentSize;
      const get_layoutMeasurement = get_nativeEvent.layoutMeasurement;
      const get_height = get_contentSize.height;
      const get_y = get_contentOffset.y;
      const value = get_height - get_y;
      const get_height2 = get_layoutMeasurement.height;
      const value2 = value - get_height2;
      const value3 = env[7];
      const value4 = value2 <= 24;
      value3.current = value4;
      return void 0;
    }, env);
  }

  // F29554 · onStop
  function make29554(env) {
    return H.capture(function onStop(arg1) {
      const value = env[0];
      const get_cancelJob = value.cancelJob;
      const value2 = env[1];
      const get_id = arg1.id;
      return Reflect.apply(get_cancelJob, value, [value2, get_id]);
    }, env);
  }

  // F29555 · t15
  function make29555(env) {
    return H.capture(function t15() {
      const value = env[4];
      return value(0);
    }, env);
  }

  // F29556 · t16
  function make29556(env) {
    return H.capture(function t16(arg1) {
      const value = env[4];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  return make2900(void 0);
};
