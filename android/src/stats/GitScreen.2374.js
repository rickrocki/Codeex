// Metro 2374 · GitScreen
module.exports = function(H) {
  // F2375
  function make2375(env) {
    return H.capture(function module2374(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make16446(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16445(scope);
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
      const value9 = dependencies[2];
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
      const value19 = {DIRTY: "git.code.DIRTY", NOTHING_STAGED: "git.code.NOTHING_STAGED", EMPTY_MESSAGE: "git.code.EMPTY_MESSAGE", CONFLICT: "git.code.CONFLICT", DETACHED: "git.code.DETACHED", NOT_FOUND: "git.code.NOT_FOUND", GIT_UNAVAILABLE: "git.code.GIT_UNAVAILABLE", NO_UPSTREAM: "git.code.NO_UPSTREAM", REJECTED: "git.code.REJECTED", AUTH_FAILED: "git.code.AUTH_FAILED", REMOTE_UNAVAILABLE: "git.code.REMOTE_UNAVAILABLE", LLM_UNAVAILABLE: "git.code.LLM_UNAVAILABLE", LLM_FAILED: "git.code.LLM_FAILED", NOTHING_TO_COMMIT: "git.code.NOTHING_TO_COMMIT", TIMEOUT: "git.code.TIMEOUT", WORKSPACE_UNAVAILABLE: "git.code.WORKSPACE_UNAVAILABLE", JSON_BODY_REQUIRED: "git.code.JSON_BODY_REQUIRED"};
      scope[9] = value19;
      const value20 = [];
      const value21 = {key: "overview", labelKey: "git.tab.overview"};
      value20[0] = value21;
      const value22 = {key: "changes", labelKey: "git.tab.changes"};
      value20[1] = value22;
      const value23 = {key: "history", labelKey: "git.tab.history"};
      value20[2] = value23;
      const value24 = {key: "branches", labelKey: "git.tab.branches"};
      value20[3] = value24;
      scope[10] = value20;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value25 = {body: null, tabs: null, tab: null, tabInner: null, tabLabel: null, tabLabelActive: null, tabUnderline: null, pane: null, paneFill: null, statusWrap: null, statusFooter: null};
      const value26 = {flex: 1};
      value25.body = value26;
      const value27 = {flexDirection: "row", borderBottomWidth: null, paddingHorizontal: 8};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value27.borderBottomWidth = get_hairlineWidth;
      value25.tabs = value27;
      const value28 = {flex: 1, alignItems: "center", paddingTop: 8, paddingBottom: 6};
      value25.tab = value28;
      const value29 = {alignItems: "center", gap: 4};
      value25.tabInner = value29;
      const value30 = {fontSize: 13, lineHeight: 18};
      value25.tabLabel = value30;
      const value31 = {fontWeight: "600"};
      value25.tabLabelActive = value31;
      const value32 = {width: 22, height: 2, borderRadius: 1};
      value25.tabUnderline = value32;
      const value33 = {flex: 1};
      value25.pane = value33;
      const value34 = {flex: 1};
      value25.paneFill = value34;
      const value35 = {flex: 1};
      value25.statusWrap = value35;
      const value36 = {alignItems: "center", paddingBottom: 18};
      value25.statusFooter = value36;
      const value37 = Reflect.apply(get_create, get_StyleSheet, [value25]);
      scope[11] = value37;
      const value38 = {code: "(function GitScreenTsx1(){let[progress]=this.__closure;return{opacity:Math.min(1,Math.max(0,progress.value)),transform:[{scaleX:Math.max(0,progress.value)}]};})"};
      scope[12] = value38;
      return void 0;
    }, env);
  }

  // F16445 · GitScreen
  function make16445(env) {
    return H.capture(function GitScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r27 = H.scope(env);
            r7 = arg1;
            r9 = r7.target;
            r27[0] = r9;
            r69 = r7.api;
            r27[1] = r69;
            r33 = r7.onBack;
            r2 = void 0;
            r27[2] = r2;
            r27[3] = r2;
            r27[4] = r2;
            r27[5] = r2;
            r27[6] = r2;
            r27[7] = r2;
            r27[8] = r2;
            r27[9] = r2;
            r27[10] = r2;
            r27[11] = r2;
            r27[12] = r2;
            r27[13] = r2;
            r27[14] = r2;
            r27[15] = r2;
            r27[16] = r2;
            r27[17] = r2;
            r27[18] = r2;
            r27[19] = r2;
            r27[20] = r2;
            r27[21] = r2;
            r27[22] = r2;
            r27[23] = r2;
            r27[24] = r2;
            r27[25] = r2;
            r27[26] = r2;
            r27[27] = r2;
            r27[28] = r2;
            r27[29] = r2;
            r27[30] = r2;
            r27[31] = r2;
            r27[32] = r2;
            r27[33] = r2;
            r27[34] = r2;
            r27[35] = r2;
            r27[36] = r2;
            r27[37] = r2;
            r27[38] = r2;
            r27[39] = r2;
            r27[40] = r2;
            r27[41] = r2;
            r27[42] = r2;
            r27[43] = r2;
            r27[44] = r2;
            r27[45] = r2;
            r27[46] = r2;
            r23 = r15[0];
            r22 = r15[1];
            r7 = r22[9];
            r7 = Reflect.apply(r23, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r32 = r7.colors;
            r27[2] = r32;
            r7 = r22[10];
            r7 = Reflect.apply(r23, r2, [r7]);
            r7 = r7.useT;
            r41 = Reflect.apply(r7, r2, []);
            r27[3] = r41;
            r8 = r15[3];
            r10 = r8.useState;
            r7 = {kind: "loading"};
            r10 = Reflect.apply(r10, r2, [r7]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r4 = r12 === r2;
            r34 = void 0;
            if (r4) { block = 324; continue; }
            r34 = r10;
          case 324:
            r10 = void 0;
            if (r4) { block = 354; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r10 = void 0;
            r4 = r3;
            if (r3) { block = 354; continue; }
            r10 = r11;
            r4 = r3;
          case 354:
            r27[4] = r10;
            if (r4) { block = 364; continue; }
            H.close(r7, false);
          case 364:
            r7 = r8.useState;
            r3 = false;
            r10 = Reflect.apply(r7, r2, [r3]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r4 = r12 === r2;
            r59 = void 0;
            if (r4) { block = 404; continue; }
            r59 = r10;
          case 404:
            r27[5] = r59;
            r10 = void 0;
            if (r4) { block = 438; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r10 = void 0;
            r4 = r5;
            if (r5) { block = 438; continue; }
            r10 = r11;
            r4 = r5;
          case 438:
            r27[6] = r10;
            if (r4) { block = 448; continue; }
            H.close(r7, false);
          case 448:
            r7 = r8.useState;
            r10 = Reflect.apply(r7, r2, [r3]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r4 = r12 === r2;
            r61 = void 0;
            if (r4) { block = 486; continue; }
            r61 = r10;
          case 486:
            r27[7] = r61;
            r10 = void 0;
            if (r4) { block = 520; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r10 = void 0;
            r4 = r5;
            if (r5) { block = 520; continue; }
            r10 = r11;
            r4 = r5;
          case 520:
            r27[8] = r10;
            if (r4) { block = 530; continue; }
            H.close(r7, false);
          case 530:
            r7 = r8.useState;
            r10 = Reflect.apply(r7, r2, [r3]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r4 = r12 === r2;
            r44 = void 0;
            if (r4) { block = 568; continue; }
            r44 = r10;
          case 568:
            r10 = void 0;
            if (r4) { block = 598; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r10 = void 0;
            r4 = r5;
            if (r5) { block = 598; continue; }
            r10 = r11;
            r4 = r5;
          case 598:
            r27[9] = r10;
            if (r4) { block = 608; continue; }
            H.close(r7, false);
          case 608:
            r7 = r8.useRef;
            r7 = Reflect.apply(r7, r2, [r3]);
            r27[10] = r7;
            r10 = r8.useState;
            r7 = make26990(r27);
            r10 = Reflect.apply(r10, r2, [r7]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r4 = r12 === r2;
            r58 = void 0;
            if (r4) { block = 665; continue; }
            r58 = r10;
          case 665:
            r27[11] = r58;
            r10 = void 0;
            if (r4) { block = 699; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r10 = void 0;
            r4 = r5;
            if (r5) { block = 699; continue; }
            r10 = r11;
            r4 = r5;
          case 699:
            r27[12] = r10;
            if (r4) { block = 709; continue; }
            H.close(r7, false);
          case 709:
            r7 = r8.useRef;
            r4 = null;
            r7 = Reflect.apply(r7, r2, [r4]);
            r27[13] = r7;
            r7 = r8.useState;
            r10 = Reflect.apply(r7, r2, [r4]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r54 = void 0;
            if (r5) { block = 763; continue; }
            r54 = r10;
          case 763:
            r27[14] = r54;
            r10 = void 0;
            if (r5) { block = 797; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r6 = r12 === r2;
            r10 = void 0;
            r5 = r6;
            if (r6) { block = 797; continue; }
            r10 = r11;
            r5 = r6;
          case 797:
            r27[15] = r10;
            if (r5) { block = 807; continue; }
            H.close(r7, false);
          case 807:
            r7 = r8.useState;
            r10 = Reflect.apply(r7, r2, [r4]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r55 = void 0;
            if (r5) { block = 845; continue; }
            r55 = r10;
          case 845:
            r10 = void 0;
            if (r5) { block = 875; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r6 = r12 === r2;
            r10 = void 0;
            r5 = r6;
            if (r6) { block = 875; continue; }
            r10 = r11;
            r5 = r6;
          case 875:
            r27[16] = r10;
            if (r5) { block = 885; continue; }
            H.close(r7, false);
          case 885:
            r7 = r8.useState;
            r10 = Reflect.apply(r7, r2, [r3]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r56 = void 0;
            if (r5) { block = 923; continue; }
            r56 = r10;
          case 923:
            r27[17] = r56;
            r10 = void 0;
            if (r5) { block = 957; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r6 = r12 === r2;
            r10 = void 0;
            r5 = r6;
            if (r6) { block = 957; continue; }
            r10 = r11;
            r5 = r6;
          case 957:
            r27[18] = r10;
            if (r5) { block = 967; continue; }
            H.close(r7, false);
          case 967:
            r10 = r8.useState;
            r7 = make26991(r27);
            r10 = Reflect.apply(r10, r2, [r7]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r71 = void 0;
            if (r5) { block = 1010; continue; }
            r71 = r10;
          case 1010:
            r10 = void 0;
            if (r5) { block = 1040; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r6 = r12 === r2;
            r10 = void 0;
            r5 = r6;
            if (r6) { block = 1040; continue; }
            r10 = r11;
            r5 = r6;
          case 1040:
            r27[19] = r10;
            if (r5) { block = 1050; continue; }
            H.close(r7, false);
          case 1050:
            r7 = r8.useState;
            r10 = Reflect.apply(r7, r2, [r3]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r48 = void 0;
            if (r3) { block = 1088; continue; }
            r48 = r10;
          case 1088:
            r27[20] = r48;
            r10 = void 0;
            if (r3) { block = 1122; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r10 = void 0;
            r3 = r5;
            if (r5) { block = 1122; continue; }
            r10 = r11;
            r3 = r5;
          case 1122:
            r27[21] = r10;
            if (r3) { block = 1132; continue; }
            H.close(r7, false);
          case 1132:
            r7 = r8.useState;
            r0 = 0;
            r10 = Reflect.apply(r7, r2, [r0]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r43 = void 0;
            if (r3) { block = 1172; continue; }
            r43 = r10;
          case 1172:
            r10 = void 0;
            if (r3) { block = 1202; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r10 = void 0;
            r3 = r5;
            if (r5) { block = 1202; continue; }
            r10 = r11;
            r3 = r5;
          case 1202:
            r27[22] = r10;
            if (r3) { block = 1212; continue; }
            H.close(r7, false);
          case 1212:
            r10 = r8.useState;
            r7 = r9.repo;
            if (r7) { block = 1230; continue; }
            r7 = "";
          case 1230:
            r10 = Reflect.apply(r10, r2, [r7]);
            r12 = r10;
            r7 = H.begin(r12);
            r10 = r12;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r10 = r7;
            r3 = r10 === r2;
            r10 = void 0;
            if (r3) { block = 1263; continue; }
            r10 = r11;
          case 1263:
            r27[23] = r10;
            r11 = void 0;
            if (r3) { block = 1297; continue; }
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r13 = r7;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 1297; continue; }
            r11 = r12;
            r3 = r5;
          case 1297:
            r27[24] = r11;
            if (r3) { block = 1307; continue; }
            H.close(r7, false);
          case 1307:
            r7 = r8.useState;
            r39 = "overview";
            r11 = Reflect.apply(r7, r2, [r39]);
            r12 = r11;
            r7 = H.begin(r12);
            r11 = r12;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r13 = r7;
            r3 = r13 === r2;
            r36 = void 0;
            if (r3) { block = 1349; continue; }
            r36 = r11;
          case 1349:
            r27[25] = r36;
            r11 = void 0;
            if (r3) { block = 1383; continue; }
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r13 = r7;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 1383; continue; }
            r11 = r12;
            r3 = r5;
          case 1383:
            r27[26] = r11;
            if (r3) { block = 1393; continue; }
            H.close(r7, false);
          case 1393:
            r7 = r8.useState;
            r11 = Reflect.apply(r7, r2, [r4]);
            r12 = r11;
            r7 = H.begin(r12);
            r11 = r12;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r13 = r7;
            r3 = r13 === r2;
            r28 = void 0;
            if (r3) { block = 1431; continue; }
            r28 = r11;
          case 1431:
            r11 = void 0;
            if (r3) { block = 1461; continue; }
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r13 = r7;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 1461; continue; }
            r11 = r12;
            r3 = r5;
          case 1461:
            r27[27] = r11;
            if (r3) { block = 1471; continue; }
            H.close(r7, false);
          case 1471:
            r11 = r8.useState;
            r7 = {};
            r11 = Reflect.apply(r11, r2, [r7]);
            r12 = r11;
            r7 = H.begin(r12);
            r11 = r12;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r13 = r7;
            r3 = r13 === r2;
            r29 = void 0;
            if (r3) { block = 1511; continue; }
            r29 = r11;
          case 1511:
            r27[28] = r29;
            r11 = void 0;
            if (r3) { block = 1545; continue; }
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r13 = r7;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 1545; continue; }
            r11 = r12;
            r3 = r5;
          case 1545:
            r27[29] = r11;
            if (r3) { block = 1555; continue; }
            H.close(r7, false);
          case 1555:
            r11 = r8.useRef;
            r26 = globalThis;
            r7 = H.globalValue("Map");
            r12 = void 0;
            r77 = r12;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r12;
            r7 = Reflect.apply(r11, r2, [r7]);
            r27[30] = r7;
            r7 = r8.useRef;
            r7 = Reflect.apply(r7, r2, [r0]);
            r27[31] = r7;
            r7 = r34.kind;
            r72 = "ready";
            r49 = null;
            if (!(r7 === r72)) { block = 1627; continue; }
            r49 = r34.repo;
          case 1627:
            r27[32] = r49;
            r3 = r49 == r4;
            r30 = void 0;
            if (r3) { block = 1646; continue; }
            r30 = r49.repos;
          case 1646:
            if (!(r30 == r4)) { block = 1654; continue; }
            r30 = [];
          case 1654:
            r7 = r30.length;
            r17 = r10;
            if (!(r7 > r0)) { block = 1733; continue; }
            r11 = r30.some;
            r7 = make26992(r27);
            r7 = Reflect.apply(r11, r30, [r7]);
            r17 = r10;
            if (r7) { block = 1733; continue; }
            r10 = r30.find;
            r7 = make26993(r2);
            r10 = Reflect.apply(r10, r30, [r7]);
            r3 = r10 == r4;
            r7 = void 0;
            if (r3) { block = 1717; continue; }
            r7 = r10.root;
          case 1717:
            if (r7) { block = 1730; continue; }
            r10 = r30[0];
            r7 = r10.root;
          case 1730:
            r17 = r7;
          case 1733:
            r27[33] = r17;
            r11 = r8.useMemo;
            r10 = [];
            r10[0] = r9;
            r10[1] = r17;
            r7 = make26994(r27);
            r20 = Reflect.apply(r11, r2, [r7, r10]);
            r27[34] = r20;
            r7 = r8.useRef;
            r7 = Reflect.apply(r7, r2, [r20]);
            r27[35] = r7;
            r7.current = r20;
            r7 = r20.workspaceId;
            r68 = void 0;
            if (!r7) { block = 1861; continue; }
            r7 = {workspaceId: null};
            r10 = r20.workspaceId;
            r7.workspaceId = r10;
            r10 = r20.repo;
            if (r10) { block = 1829; continue; }
            r10 = {};
            block = 1848; continue;
          case 1829:
            r11 = {repo: null};
            r12 = r20.repo;
            r11.repo = r12;
            r10 = r11;
          case 1848:
            r76 = r7;
            r75 = r10;
            r10 = H.spread(r76, r75);
            r68 = r7;
          case 1861:
            r7 = r22[13];
            r7 = Reflect.apply(r23, r2, [r7]);
            r7 = r7.useRetryFeedback;
            r7 = Reflect.apply(r7, r2, []);
            r31 = r7.pending;
            r7 = r7.run;
            r27[36] = r7;
            r12 = r8.useCallback;
            r7 = H.scope(r27);
            r7[0] = r2;
            r10 = r15[2];
            r13 = r10.default;
            r11 = make33985(r7);
            r11 = Reflect.apply(r13, r2, [r11]);
            r7[0] = r11;
            r11 = [];
            r11[0] = r69;
            r11[1] = r41;
            r7 = make33986(r7);
            r13 = Reflect.apply(r12, r2, [r7, r11]);
            r27[37] = r13;
            r12 = r8.useCallback;
            r7 = H.scope(r27);
            r7[0] = r2;
            r14 = r10.default;
            r11 = make33987(r7);
            r11 = Reflect.apply(r14, r2, [r11]);
            r7[0] = r11;
            r11 = [];
            r11[0] = r69;
            r11[1] = r41;
            r11[2] = r13;
            r7 = make33988(r7);
            r7 = Reflect.apply(r12, r2, [r7, r11]);
            r27[38] = r7;
            r13 = r8.useEffect;
            r12 = [];
            r11 = make26995(r27);
            r11 = Reflect.apply(r13, r2, [r11, r12]);
            r13 = r8.useCallback;
            r12 = [];
            r12[0] = r48;
            r12[1] = r7;
            r11 = make26996(r27);
            r47 = Reflect.apply(r13, r2, [r11, r12]);
            r12 = r8.useCallback;
            r11 = [];
            r11[0] = r17;
            r11[1] = r9;
            r11[2] = r7;
            r9 = make26997(r27);
            r16 = Reflect.apply(r12, r2, [r9, r11]);
            r12 = r8.useCallback;
            r11 = [];
            r9 = make26998(r27);
            r9 = Reflect.apply(r12, r2, [r9, r11]);
            r27[39] = r9;
            r13 = r8.useCallback;
            r12 = [];
            r12[0] = r41;
            r11 = make26999(r27);
            r12 = Reflect.apply(r13, r2, [r11, r12]);
            r27[40] = r12;
            r14 = r8.useCallback;
            r13 = [];
            r11 = make27000(r27);
            r25 = Reflect.apply(r14, r2, [r11, r13]);
            r13 = r33;
            if (!r28) { block = 2188; continue; }
            r13 = r25;
          case 2188:
            r11 = r22[16];
            r11 = Reflect.apply(r23, r2, [r11]);
            r11 = r11.useHardwareBack;
            r11 = Reflect.apply(r11, r2, [r13]);
            r11 = r22[17];
            r11 = Reflect.apply(r23, r2, [r11]);
            r14 = r11.useEdgeBackGesture;
            r13 = void 0;
            if (r28) { block = 2231; continue; }
            r13 = r33;
          case 2231:
            r11 = r22[17];
            r11 = Reflect.apply(r23, r2, [r11]);
            r11 = r11.EDGE_BACK_SLIDE;
            r13 = Reflect.apply(r14, r2, [r13, r11]);
            r14 = r8.useCallback;
            r11 = [];
            r11[0] = r49;
            r11[1] = r9;
            r11[2] = r12;
            r9 = make27001(r27);
            r9 = Reflect.apply(r14, r2, [r9, r11]);
            r27[41] = r9;
            r18 = r8.useCallback;
            r14 = [];
            r14[0] = r69;
            r14[1] = r20;
            r14[2] = r9;
            r14[3] = r41;
            r11 = make27002(r27);
            r66 = Reflect.apply(r18, r2, [r11, r14]);
            r18 = r8.useCallback;
            r14 = [];
            r14[0] = r41;
            r11 = make27003(r27);
            r65 = Reflect.apply(r18, r2, [r11, r14]);
            r18 = r8.useCallback;
            r14 = [];
            r14[0] = r69;
            r14[1] = r20;
            r14[2] = r9;
            r14[3] = r41;
            r11 = make27004(r27);
            r64 = Reflect.apply(r18, r2, [r11, r14]);
            r14 = r8.useCallback;
            r11 = [];
            r11[0] = r69;
            r11[1] = r20;
            r11[2] = r9;
            r11[3] = r41;
            r9 = make27005(r27);
            r63 = Reflect.apply(r14, r2, [r9, r11]);
            r14 = r8.useCallback;
            r9 = H.scope(r27);
            r9[0] = r2;
            r18 = r10.default;
            r11 = make33999(r9);
            r11 = Reflect.apply(r18, r2, [r11]);
            r9[0] = r11;
            r11 = [];
            r11[0] = r69;
            r11[1] = r20;
            r11[2] = r7;
            r11[3] = r12;
            r11[4] = r41;
            r9 = make34000(r9);
            r18 = Reflect.apply(r14, r2, [r9, r11]);
            r27[42] = r18;
            r14 = r8.useCallback;
            r11 = [];
            r11[0] = r49;
            r11[1] = r18;
            r9 = make27006(r27);
            r46 = Reflect.apply(r14, r2, [r9, r11]);
            r14 = r8.useCallback;
            r9 = H.scope(r27);
            r9[0] = r2;
            r19 = r10.default;
            r11 = make34001(r9);
            r11 = Reflect.apply(r19, r2, [r11]);
            r9[0] = r11;
            r11 = [];
            r11[0] = r49;
            r11[1] = r18;
            r11[2] = r41;
            r9 = make34002(r9);
            r45 = Reflect.apply(r14, r2, [r9, r11]);
            r14 = r8.useCallback;
            r9 = H.scope(r27);
            r9[0] = r2;
            r18 = r10.default;
            r11 = make34003(r9);
            r11 = Reflect.apply(r18, r2, [r11]);
            r9[0] = r11;
            r11 = [];
            r11[0] = r69;
            r11[1] = r61;
            r11[2] = r20;
            r11[3] = r49;
            r11[4] = r7;
            r11[5] = r12;
            r11[6] = r41;
            r9 = make34004(r9);
            r62 = Reflect.apply(r14, r2, [r9, r11]);
            r11 = r8.useCallback;
            r9 = [];
            r9[0] = r69;
            r9[1] = r59;
            r9[2] = r20;
            r9[3] = r7;
            r9[4] = r12;
            r9[5] = r41;
            r7 = make27007(r27);
            r60 = Reflect.apply(r11, r2, [r7, r9]);
            r11 = r8.useCallback;
            r9 = r10.default;
            r7 = make27008(r27);
            r9 = Reflect.apply(r9, r2, [r7]);
            r7 = [];
            r7[0] = r69;
            r7[1] = r54;
            r14 = r20.deviceId;
            r7[2] = r14;
            r53 = Reflect.apply(r11, r2, [r9, r7]);
            r11 = r8.useCallback;
            r7 = r20.deviceId;
            r9 = [];
            r9[0] = r7;
            r7 = make27009(r27);
            r14 = Reflect.apply(r11, r2, [r7, r9]);
            r27[43] = r14;
            r11 = r8.useEffect;
            r9 = [];
            r9[0] = r14;
            r7 = make27010(r27);
            r7 = Reflect.apply(r11, r2, [r7, r9]);
            r11 = r8.useCallback;
            r7 = r20.deviceId;
            r9 = [];
            r9[0] = r7;
            r7 = make27011(r27);
            r52 = Reflect.apply(r11, r2, [r7, r9]);
            r27[44] = r52;
            r11 = r8.useCallback;
            r9 = r10.default;
            r7 = make27012(r27);
            r9 = Reflect.apply(r9, r2, [r7]);
            r7 = [];
            r7[0] = r69;
            r7[1] = r56;
            r7[2] = r58;
            r7[3] = r14;
            r7[4] = r52;
            r7[5] = r20;
            r7[6] = r12;
            r7[7] = r41;
            r57 = Reflect.apply(r11, r2, [r9, r7]);
            r11 = r8.useCallback;
            r7 = H.scope(r27);
            r7[0] = r2;
            r14 = r10.default;
            r9 = make34009(r7);
            r9 = Reflect.apply(r14, r2, [r9]);
            r7[0] = r9;
            r9 = [];
            r9[0] = r69;
            r9[1] = r20;
            r9[2] = r29;
            r9[3] = r12;
            r9[4] = r41;
            r7 = make34010(r7);
            r7 = Reflect.apply(r11, r2, [r7, r9]);
            r27[45] = r7;
            r14 = r8.useCallback;
            r11 = [];
            r11[0] = r49;
            r11[1] = r7;
            r9 = make27013(r27);
            r67 = Reflect.apply(r14, r2, [r9, r11]);
            r14 = r8.useCallback;
            r11 = [];
            r11[0] = r7;
            r9 = make27014(r27);
            r51 = Reflect.apply(r14, r2, [r9, r11]);
            r11 = r8.useCallback;
            r9 = H.scope(r27);
            r9[0] = r2;
            r14 = r10.default;
            r10 = make34013(r9);
            r10 = Reflect.apply(r14, r2, [r10]);
            r9[0] = r10;
            r10 = [];
            r10[0] = r69;
            r10[1] = r20;
            r10[2] = r12;
            r10[3] = r41;
            r9 = make34014(r9);
            r50 = Reflect.apply(r11, r2, [r9, r10]);
            r9 = r8.useCallback;
            r8 = [];
            r8[0] = r7;
            r7 = make27015(r27);
            r7 = Reflect.apply(r9, r2, [r7, r8]);
            r27[46] = r7;
            r8 = r15[8];
            r12 = r8.jsxs;
            if (r49) { block = 3520; continue; }
            r9 = r15[4];
            r11 = r9.View;
            r7 = {style: null, children: null};
            r10 = r15[11];
            r14 = r10.statusWrap;
            r7.style = r14;
            r19 = r34.kind;
            r14 = "loading";
            r18 = null;
            if (!(r19 === r14)) { block = 3229; continue; }
            r21 = r8.jsx;
            r14 = r22[20];
            r14 = Reflect.apply(r23, r2, [r14]);
            r19 = r14.GitLoadingState;
            r14 = {label: null};
            r24 = "git.loading.repo";
            r24 = Reflect.apply(r41, r2, [r24]);
            r14.label = r24;
            r18 = Reflect.apply(r21, r2, [r19, r14]);
          case 3229:
            r14 = [];
            r14[0] = r18;
            r21 = r34.kind;
            r19 = "error";
            r18 = null;
            if (!(r21 === r19)) { block = 3358; continue; }
            r24 = r8.jsx;
            r19 = r22[28];
            r19 = Reflect.apply(r23, r2, [r19]);
            r21 = r19.FailureView;
            r19 = {size: "page", title: null, message: null, actions: null};
            r35 = "git.error.loadRepo";
            r35 = Reflect.apply(r41, r2, [r35]);
            r19.title = r35;
            r35 = r34.message;
            r19.message = r35;
            r37 = {label: null, busy: null, onPress: null};
            r35 = "git.action.retry";
            r35 = Reflect.apply(r41, r2, [r35]);
            r37.label = r35;
            r37.busy = r31;
            r35 = make27018(r27);
            r37.onPress = r35;
            r35 = [];
            r35[0] = r37;
            r19.actions = r35;
            r18 = Reflect.apply(r24, r2, [r21, r19]);
          case 3358:
            r14[1] = r18;
            r21 = r34.kind;
            r19 = "unavailable";
            r18 = null;
            if (!(r21 === r19)) { block = 3483; continue; }
            r24 = r8.jsx;
            r19 = r22[28];
            r19 = Reflect.apply(r23, r2, [r19]);
            r21 = r19.FailureView;
            r19 = {size: "page", tone: "info", title: null, message: null, actions: null};
            r35 = "git.error.repoNotFound";
            r35 = Reflect.apply(r41, r2, [r35]);
            r19.title = r35;
            r34 = r34.reason;
            r19.message = r34;
            r34 = {label: null, busy: null, onPress: null};
            r35 = "git.action.retry";
            r35 = Reflect.apply(r41, r2, [r35]);
            r34.label = r35;
            r34.busy = r31;
            r31 = make27019(r27);
            r34.onPress = r31;
            r31 = [];
            r31[0] = r34;
            r19.actions = r31;
            r18 = Reflect.apply(r24, r2, [r21, r19]);
          case 3483:
            r14[2] = r18;
            r7.children = r14;
            r38 = Reflect.apply(r12, r2, [r11, r7]);
            r37 = r10;
            r34 = r9;
            r24 = r8;
            r21 = r37;
            r18 = r34;
            r19 = r24;
            block = 4384; continue;
          case 3520:
            r11 = r8.Fragment;
            r7 = r30.length;
            r1 = 1;
            r3 = r7 > r1;
            r7 = null;
            if (!r3) { block = 3600; continue; }
            r14 = r8.jsx;
            r9 = r22[22];
            r9 = Reflect.apply(r23, r2, [r9]);
            r10 = r9.GitRepoPicker;
            r9 = {repos: null, current: null, truncated: null, onSelect: null};
            r9.repos = r30;
            r9.current = r17;
            r17 = r49.reposTruncated;
            r9.truncated = r17;
            r9.onSelect = r16;
            r7 = Reflect.apply(r14, r2, [r10, r9]);
          case 3600:
            r14 = [];
            r14[0] = r7;
            r17 = r8.jsx;
            r9 = r15[4];
            r16 = r9.View;
            r7 = {style: null, children: null};
            r10 = r15[11];
            r31 = r10.tabs;
            r30 = [];
            r30[0] = r31;
            r31 = {borderBottomColor: null};
            r32 = r32.border;
            r31.borderBottomColor = r32;
            r30[1] = r31;
            r7.style = r30;
            r32 = r15[10];
            r31 = r32.map;
            r30 = make27016(r27);
            r30 = Reflect.apply(r31, r32, [r30]);
            r7.children = r30;
            r7 = Reflect.apply(r17, r2, [r16, r7]);
            r14[1] = r7;
            r30 = r8.jsx;
            r17 = r9.View;
            r16 = {style: null, children: null};
            r7 = r10.pane;
            r16.style = r7;
            r35 = r8.jsxs;
            r7 = r22[23];
            r7 = Reflect.apply(r23, r2, [r7]);
            r32 = r7.SpringMount;
            r31 = {fromX: 8, style: null, exiting: null, children: null};
            r7 = r10.paneFill;
            r31.style = r7;
            r7 = r15[5];
            r40 = r7.FadeOut;
            r7 = r40.duration;
            r1 = 140;
            r7 = Reflect.apply(r7, r40, [r1]);
            r31.exiting = r7;
            r7 = null;
            if (!(r36 === r39)) { block = 3931; continue; }
            r42 = r8.jsx;
            r39 = r22[24];
            r39 = Reflect.apply(r23, r2, [r39]);
            r40 = r39.GitOverviewPane;
            r39 = r71.kind;
            r70 = null;
            if (!(r39 === r72)) { block = 3841; continue; }
            r70 = r71.overview;
          case 3841:
            r39 = {overview: null, loading: null, error: null, refreshing: null, onRefresh: null, onRetry: null, api: null, prTarget: null, prRefreshSignal: null};
            r39.overview = r70;
            r72 = r71.kind;
            r70 = "loading";
            r3 = r72 === r70;
            r39.loading = r3;
            r73 = r71.kind;
            r72 = "error";
            r70 = null;
            if (!(r73 === r72)) { block = 3892; continue; }
            r70 = r71.message;
          case 3892:
            r39.error = r70;
            r39.refreshing = r48;
            r39.onRefresh = r47;
            r70 = make27017(r27);
            r39.onRetry = r70;
            r39.api = r69;
            r39.prTarget = r68;
            r39.prRefreshSignal = r43;
            r7 = Reflect.apply(r42, r2, [r40, r39]);
          case 3931:
            r39 = [];
            r39[0] = r7;
            r40 = "changes";
            r7 = null;
            if (!(r36 === r40)) { block = 4163; continue; }
            r43 = r8.jsx;
            r40 = r22[25];
            r40 = Reflect.apply(r23, r2, [r40]);
            r42 = r40.GitChangesPane;
            r40 = {files: null, branch: null, ahead: null, behind: null, refreshing: null, onRefresh: null, onOpenFile: null, onToggleStage: null, onDiscard: null, onStageAll: null, onUnstageAll: null, onCommit: null, committing: null, onPush: null, pushing: null, switching: null, onGenerateMessage: null, generating: null, aiModel: null, aiModelLabel: null, aiModels: null, aiModelsError: null, onOpenAiModels: null, onPickAiModel: null, branches: null, onCheckout: null};
            r68 = r49.files;
            r40.files = r68;
            r68 = r49.branch;
            r40.branch = r68;
            r68 = r49.ahead;
            r40.ahead = r68;
            r68 = r49.behind;
            r40.behind = r68;
            r40.refreshing = r48;
            r40.onRefresh = r47;
            r40.onOpenFile = r67;
            r40.onToggleStage = r66;
            r40.onDiscard = r65;
            r40.onStageAll = r64;
            r40.onUnstageAll = r63;
            r40.onCommit = r62;
            r40.committing = r61;
            r40.onPush = r60;
            r40.pushing = r59;
            r40.switching = r44;
            r40.onGenerateMessage = r57;
            r40.generating = r56;
            r40.aiModel = r58;
            r56 = r22[18];
            r56 = Reflect.apply(r23, r2, [r56]);
            r57 = r56.aiCommitModelLabel;
            r56 = r54;
            if (r56) { block = 4107; continue; }
            r56 = [];
          case 4107:
            r56 = Reflect.apply(r57, r2, [r56, r58]);
            r40.aiModelLabel = r56;
            r40.aiModels = r54;
            r54 = null;
            if (!r55) { block = 4131; continue; }
            r54 = Reflect.apply(r41, r2, [r55]);
          case 4131:
            r40.aiModelsError = r54;
            r40.onOpenAiModels = r53;
            r40.onPickAiModel = r52;
            r52 = r49.branches;
            r40.branches = r52;
            r40.onCheckout = r46;
            r7 = Reflect.apply(r43, r2, [r42, r40]);
          case 4163:
            r39[1] = r7;
            r40 = "history";
            r7 = null;
            if (!(r36 === r40)) { block = 4241; continue; }
            r43 = r8.jsx;
            r40 = r22[26];
            r40 = Reflect.apply(r23, r2, [r40]);
            r42 = r40.GitHistoryPane;
            r40 = {commits: null, refreshing: null, onRefresh: null, onOpenFile: null, onLoadFiles: null};
            r52 = r49.commits;
            r40.commits = r52;
            r40.refreshing = r48;
            r40.onRefresh = r47;
            r40.onOpenFile = r51;
            r40.onLoadFiles = r50;
            r7 = Reflect.apply(r43, r2, [r42, r40]);
          case 4241:
            r39[2] = r7;
            r7 = "branches";
            r40 = null;
            if (!(r36 === r7)) { block = 4321; continue; }
            r43 = r8.jsx;
            r7 = r22[27];
            r7 = Reflect.apply(r23, r2, [r7]);
            r42 = r7.GitBranchesPane;
            r7 = {branches: null, refreshing: null, onRefresh: null, onCheckout: null, onCreate: null, switching: null};
            r49 = r49.branches;
            r7.branches = r49;
            r7.refreshing = r48;
            r7.onRefresh = r47;
            r7.onCheckout = r46;
            r7.onCreate = r45;
            r7.switching = r44;
            r40 = Reflect.apply(r43, r2, [r42, r7]);
          case 4321:
            r7 = {children: null};
            r39[3] = r40;
            r31.children = r39;
            r31 = Reflect.apply(r35, r2, [r32, r31, r36]);
            r16.children = r31;
            r16 = Reflect.apply(r30, r2, [r17, r16]);
            r14[2] = r16;
            r7.children = r14;
            r38 = Reflect.apply(r12, r2, [r11, r7]);
            r37 = r10;
            r34 = r9;
            r24 = r8;
            r21 = r37;
            r18 = r34;
            r19 = r24;
          case 4384:
            r9 = r19.jsxs;
            r8 = r18.View;
            r7 = {style: null, children: null};
            r10 = r21.body;
            r7.style = r10;
            r12 = r19.jsx;
            r10 = r22[29];
            r10 = Reflect.apply(r23, r2, [r10]);
            r11 = r10.GestureDetector;
            r10 = {gesture: null, children: null};
            r10.gesture = r13;
            r16 = r19.jsx;
            r14 = r18.View;
            r13 = {style: null, collapsable: false, children: null};
            r17 = r21.body;
            r13.style = r17;
            r32 = r19.jsx;
            r15 = r15[6];
            r30 = r15.default;
            r17 = {title: null, onBack: null, children: null};
            r36 = r20.name;
            r31 = H.globalValue("HermesInternal");
            r35 = r31.concat;
            r31 = "Git · ";
            r35 = Reflect.apply(r35, r31, [r36]);
            r17.title = r35;
            r17.onBack = r33;
            r36 = r19.jsx;
            r35 = r18.View;
            r33 = {style: null, children: null};
            r39 = r21.body;
            r33.style = r39;
            r33.children = r38;
            r33 = Reflect.apply(r36, r2, [r35, r33]);
            r17.children = r33;
            r17 = Reflect.apply(r32, r2, [r30, r17]);
            r13.children = r17;
            r13 = Reflect.apply(r16, r2, [r14, r13]);
            r10.children = r13;
            r11 = Reflect.apply(r12, r2, [r11, r10]);
            r10 = [];
            r10[0] = r11;
            r11 = null;
            if (!r28) { block = 5252; continue; }
            r14 = r19.jsx;
            r12 = r22[30];
            r12 = Reflect.apply(r23, r2, [r12]);
            r13 = r12.PageSlideLayer;
            r12 = {onBack: null, children: null};
            r12.onBack = r25;
            r17 = r19.jsx;
            r16 = r15.default;
            r15 = {title: null, children: null};
            r30 = r20.name;
            r20 = H.globalValue("HermesInternal");
            r20 = r20.concat;
            r20 = Reflect.apply(r20, r31, [r30]);
            r15.title = r20;
            r20 = r19.jsx;
            r19 = r18.View;
            r18 = {style: null, children: null};
            r21 = r21.body;
            r18.style = r21;
            r21 = null;
            if (!r28) { block = 5222; continue; }
            r31 = r28.list;
            r30 = r28.index;
            r31 = r31[r30];
            r30 = r28.commit;
            r3 = r30 == r4;
            r35 = void 0;
            if (r3) { block = 4748; continue; }
            r35 = r30.hash;
          case 4748:
            if (r35) { block = 4755; continue; }
            r35 = "work";
          case 4755:
            r33 = r31.path;
            r26 = H.globalValue("HermesInternal");
            r32 = r26.concat;
            r30 = ":";
            r26 = "";
            r26 = Reflect.apply(r32, r26, [r35, r30, r33]);
            r30 = r29[r26];
            if (r30) { block = 4991; continue; }
            r26 = r31.binary;
            if (r26) { block = 4991; continue; }
            r32 = r24.jsxs;
            r29 = r34.View;
            r26 = {style: null, children: null};
            r33 = r37.statusWrap;
            r26.style = r33;
            r36 = r24.jsx;
            r33 = r22[20];
            r33 = Reflect.apply(r23, r2, [r33]);
            r35 = r33.GitLoadingState;
            r33 = {label: null};
            r38 = "git.loading.diff";
            r38 = Reflect.apply(r41, r2, [r38]);
            r33.label = r38;
            r35 = Reflect.apply(r36, r2, [r35, r33]);
            r33 = [];
            r33[0] = r35;
            r36 = r24.jsx;
            r35 = r34.View;
            r34 = {style: null, children: null};
            r37 = r37.statusFooter;
            r34.style = r37;
            r39 = r24.jsx;
            r37 = r22[20];
            r37 = Reflect.apply(r23, r2, [r37]);
            r38 = r37.GitTextAction;
            r37 = {label: null, onPress: null};
            r40 = "git.action.backToList";
            r40 = Reflect.apply(r41, r2, [r40]);
            r37.label = r40;
            r37.onPress = r25;
            r37 = Reflect.apply(r39, r2, [r38, r37]);
            r34.children = r37;
            r34 = Reflect.apply(r36, r2, [r35, r34]);
            r33[1] = r34;
            r26.children = r33;
            r21 = Reflect.apply(r32, r2, [r29, r26]);
            block = 5222; continue;
          case 4991:
            r26 = r31;
            if (!r30) { block = 5080; continue; }
            r29 = {};
            r76 = r29;
            r75 = r31;
            r32 = H.spread(r76, r75);
            r32 = r30.hunks;
            H.own(r29, "hunks", r32);
            r32 = r30.binary;
            H.own(r29, "binary", r32);
            r32 = r30.additions;
            if (!(r32 == r4)) { block = 5049; continue; }
            r32 = r31.additions;
          case 5049:
            H.own(r29, "additions", r32);
            r30 = r30.deletions;
            if (!(r30 == r4)) { block = 5071; continue; }
            r30 = r31.deletions;
          case 5071:
            H.own(r29, "deletions", r30);
            r26 = r29;
          case 5080:
            r24 = r24.jsx;
            r22 = r22[21];
            r22 = Reflect.apply(r23, r2, [r22]);
            r23 = r22.GitDiffPane;
            r22 = {file: null, position: null, onPrevious: null, onNext: null, onBack: null};
            r22.file = r26;
            r26 = {index: null, total: null};
            r29 = r28.index;
            r26.index = r29;
            r29 = r28.list;
            r29 = r29.length;
            r26.total = r29;
            r22.position = r26;
            r26 = r28.index;
            r4 = r26 > r0;
            r26 = void 0;
            if (!r4) { block = 5167; continue; }
            r26 = make34016(r27);
          case 5167:
            r22.onPrevious = r26;
            r26 = r28.index;
            r28 = r28.list;
            r28 = r28.length;
            r0 = 1;
            r0 = r28 - r0;
            r4 = r26 < r0;
            r26 = void 0;
            if (!r4) { block = 5208; continue; }
            r26 = make34017(r27);
          case 5208:
            r22.onNext = r26;
            r22.onBack = r25;
            r21 = Reflect.apply(r24, r2, [r23, r22]);
          case 5222:
            r18.children = r21;
            r18 = Reflect.apply(r20, r2, [r19, r18]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r2, [r16, r15]);
            r12.children = r15;
            r11 = Reflect.apply(r14, r2, [r13, r12]);
          case 5252:
            r10[1] = r11;
            r7.children = r10;
            r7 = Reflect.apply(r9, r2, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F16446 · TabUnderline
  function make16446(env) {
    return H.capture(function TabUnderline(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r9 = H.scope(env);
            r10 = arg1;
            r7 = r13[0];
            r6 = r13[1];
            r8 = r6[31];
            r3 = void 0;
            r8 = Reflect.apply(r7, r3, [r8]);
            r8 = r8.c;
            r0 = 10;
            r8 = Reflect.apply(r8, r3, [r0]);
            r16 = r10.active;
            r9[0] = r16;
            r11 = r10.color;
            r6 = r6[32];
            r6 = Reflect.apply(r7, r3, [r6]);
            r6 = r6.useReduceMotionPreference;
            r15 = Reflect.apply(r6, r3, []);
            r9[1] = r15;
            r7 = r13[5];
            r6 = r7.useSharedValue;
            r0 = 0;
            r1 = 0;
            if (!r16) { block = 98; continue; }
            r1 = 1;
          case 98:
            r6 = Reflect.apply(r6, r3, [r1]);
            r9[2] = r6;
            r10 = r8[0];
            if (!(r10 === r16)) { block = 141; continue; }
            r10 = r8[1];
            if (!(r10 === r6)) { block = 141; continue; }
            r10 = r8[2];
            if (!(r10 === r15)) { block = 141; continue; }
            r12 = r8[3];
            r10 = r8[4];
            block = 200; continue;
          case 141:
            r9 = make27020(r9);
            r14 = [];
            r14[0] = r16;
            r14[1] = r15;
            r14[2] = r6;
            r8[r0] = r16;
            r0 = 1;
            r8[r0] = r6;
            r0 = 2;
            r8[r0] = r15;
            r0 = 3;
            r8[r0] = r9;
            r0 = 4;
            r8[r0] = r14;
            r10 = r14;
            r12 = r9;
          case 200:
            r9 = r13[3];
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r3, [r12, r10]);
            r9 = r7.useAnimatedStyle;
            r12 = r13[12];
            r10 = [];
            r10[0] = r12;
            r10[1] = r6;
            r6 = H.scope(null);
            r6[0] = r3;
            r15 = r10;
            r12 = H.begin(r15);
            r10 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r10 = r12;
            r4 = r10 === r3;
            r10 = void 0;
            if (r4) { block = 275; continue; }
            r10 = r14;
          case 275:
            r14 = void 0;
            if (r4) { block = 305; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r5 = r16 === r3;
            r14 = void 0;
            r4 = r5;
            if (r5) { block = 305; continue; }
            r14 = r15;
            r4 = r5;
          case 305:
            r6[0] = r14;
            if (r4) { block = 315; continue; }
            H.close(r12, false);
          case 315:
            r6 = make34022(r6);
            r12 = [];
            r12[0] = r14;
            r6.__closure = r12;
            r0 = 16829775410814.0;
            r6.__workletHash = r0;
            r6.__initData = r10;
            r10 = Reflect.apply(r9, r3, [r6]);
            r6 = r8[5];
            if (!(r6 === r11)) { block = 375; continue; }
            r9 = r8[6];
            block = 402; continue;
          case 375:
            r6 = {backgroundColor: null};
            r6.backgroundColor = r11;
            r0 = 5;
            r8[r0] = r11;
            r0 = 6;
            r8[r0] = r6;
            r9 = r6;
          case 402:
            r6 = r8[7];
            if (!(r6 === r10)) { block = 424; continue; }
            r6 = r8[8];
            if (!(r6 === r9)) { block = 424; continue; }
            r6 = r8[9];
            block = 509; continue;
          case 424:
            r11 = r13[8];
            r12 = r11.jsx;
            r7 = r7.default;
            r11 = r7.View;
            r7 = {style: null};
            r13 = r13[11];
            r14 = r13.tabUnderline;
            r13 = [];
            r13[0] = r14;
            r13[1] = r9;
            r13[2] = r10;
            r7.style = r13;
            r7 = Reflect.apply(r12, r3, [r11, r7]);
            r0 = 7;
            r8[r0] = r10;
            r0 = 8;
            r8[r0] = r9;
            r0 = 9;
            r8[r0] = r7;
            r6 = r7;
          case 509:
            return r6;
        }
      }
    }, env);
  }

  // F26987
  function make26987(env) {
    return H.capture(function fn26987(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = r2.path;
      r0 = env;
      r1 = r0[0];
      r3 = r1.path;
      r0 = r2;
      if (!(!(r4 === r3))) {
        r3 = r2.stage;
        r1 = r1.stage;
        r0 = r2;
        if (!(!(r3 === r1))) {
          r1 = {};
          r6 = r1;
          r5 = r2;
          r3 = H.spread(r6, r5);
          r3 = r2.stage;
          r2 = "staged";
          if (!(!(r3 === r2))) {
            r2 = "unstaged";
          }
          H.own(r1, "stage", r2);
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F26988
  function make26988(env) {
    return H.capture(function fn26988(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = env;
      r1 = r0[0];
      r0 = "stage";
      if (!(r1 === r0)) {
        r2 = r3.stage;
        r1 = "staged";
        r0 = r3;
        if (!(!(r2 === r1))) {
          r1 = {};
          r5 = r1;
          r4 = r3;
          r2 = H.spread(r5, r4);
          r2 = "unstaged";
          H.own(r1, "stage", r2);
          r0 = r1;
        }
        return r0;
      }
      r1 = r3.stage;
      r2 = "staged";
      r0 = r3;
      if (!(r1 === r2)) {
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        H.own(r1, "stage", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F26989
  function make26989(env) {
    return H.capture(function fn26989(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = r1.stage;
      r4 = r1.path;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r1 = "";
      r3 = Reflect.apply(r3, r1, [r5, r2, r4]);
      r1 = env;
      r2 = r1[0];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F26990
  function make26990(env) {
    return H.capture(function fn26990() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[11];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.cachedAiCommitModel;
      r1 = env;
      r1 = r1[0];
      r1 = r1.deviceId;
      if (!(r1)) {
        r1 = "";
      }
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F26991
  function make26991(env) {
    return H.capture(function fn26991() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[12];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.cachedGitOverview;
      r1 = env;
      r1 = r1[0];
      r3 = Reflect.apply(r2, r0, [r1]);
      if (!(r3)) {
        r1 = {kind: "loading"};
      } else {
        r2 = {kind: "ready", overview: null};
        r2.overview = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F26992
  function make26992(env) {
    return H.capture(function fn26992(arg1) {
      const get_root = arg1.root;
      const value = env[23];
      return get_root === value;
    }, env);
  }

  // F26993
  function make26993(env) {
    return H.capture(function fn26993(arg1) {
      return arg1.main;
    }, env);
  }

  // F26994
  function make26994(env) {
    return H.capture(function fn26994() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = {};
      r4 = r1[0];
      r5 = r0;
      r2 = H.spread(r5, r4);
      r3 = r1[33];
      if (!(r3)) {
        r1 = {};
      } else {
        r2 = {repo: null};
        r2.repo = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  // F26995
  function make26995(env) {
    return H.capture(function fn26995() {
      const value = env[38];
      value("initial");
      return void 0;
    }, env);
  }

  // F26996
  function make26996(env) {
    return H.capture(function fn26996() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[20];
      r0 = void 0;
      if (!(r3)) {
        r3 = r2[21];
        r1 = true;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = env.p;
        r3 = r3[2];
        r3 = r3.default;
        r2 = make33989(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F26997
  function make26997(env) {
    return H.capture(function fn26997(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      if (r6) {
        r3 = env;
        r4 = r3[33];
        if (!(r6 === r4)) {
          r5 = r3[31];
          r4 = r5.current;
          r0 = 1;
          r4 = r4 + r0;
          r5.current = r4;
          r5 = r3[35];
          r4 = {};
          r7 = r3[0];
          r10 = r4;
          r9 = r7;
          r8 = H.spread(r10, r9);
          H.own(r4, "repo", r6);
          r5.current = r4;
          r4 = r3[24];
          r1 = void 0;
          r4 = Reflect.apply(r4, r1, [r6]);
          r4 = r3[27];
          r2 = null;
          r4 = Reflect.apply(r4, r1, [r2]);
          r5 = r3[29];
          r4 = {};
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = r3[30];
          r5 = r4.current;
          r4 = r5.clear;
          r4 = Reflect.apply(r4, r5, []);
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[12];
          r4 = Reflect.apply(r5, r1, [r4]);
          r5 = r4.cachedGitOverview;
          r4 = {};
          r10 = r4;
          r9 = r7;
          r7 = H.spread(r10, r9);
          H.own(r4, "repo", r6);
          r7 = Reflect.apply(r5, r1, [r4]);
          r5 = r3[19];
          if (!(r7)) {
            r4 = {kind: "loading"};
          } else {
            r6 = {kind: "ready", overview: null};
            r6.overview = r7;
            r4 = r6;
          }
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = r3[38];
          r3 = "initial";
          r3 = Reflect.apply(r4, r1, [r3]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26998
  function make26998(env) {
    return H.capture(function fn26998(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[4];
      const value2 = make33990(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F26999
  function make26999(env) {
    return H.capture(function fn26999(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r1 = "";
      r4 = r1;
      if (r6) {
        r4 = r1;
        if (!(!(typeof r6 === "object"))) {
          r2 = "code";
          r0 = r2 in r6;
          r4 = r1;
          if (r0) {
            r1 = globalThis;
            r2 = H.globalValue("String");
            r1 = r6.code;
            r0 = void 0;
            r4 = Reflect.apply(r2, r0, [r1]);
          }
        }
      }
      r2 = env;
      r1 = env.p;
      r3 = r1[9];
      r4 = r3[r4];
      if (!(r4)) {
        r5 = r1[0];
        r3 = r1[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.errMsg;
        r3 = r2[3];
        r3 = Reflect.apply(r5, r0, [r6, r3]);
        if (!(r3)) {
          r3 = arg2;
        }
      } else {
        r2 = r2[3];
        r0 = void 0;
        r3 = Reflect.apply(r2, r0, [r4]);
      }
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[14];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.showToast;
      r1 = {text: null, tone: "warn"};
      r1.text = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F27000
  function make27000(env) {
    return H.capture(function fn27000() {
      const value = env[27];
      value(null);
      return void 0;
    }, env);
  }

  // F27001
  function make27001(env) {
    return H.capture(function fn27001(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = H.scope(env);
      r6 = arg1;
      r4[0] = r6;
      r6 = arg2;
      r4[1] = r6;
      r6 = arg3;
      r4[2] = r6;
      r7 = r5[32];
      r2 = null;
      r3 = r7 == r2;
      r1 = void 0;
      r6 = void 0;
      if (!(r3)) {
        r6 = r7.files;
      }
      if (!(!(r6 == r2))) {
        r6 = [];
      }
      r4[3] = r6;
      r7 = r5[31];
      r6 = r7.current;
      r0 = 1;
      r6 = r6 + r0;
      r4[4] = r6;
      r7.current = r6;
      r6 = r5[39];
      r5 = make33991(r4);
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = env.p;
      r5 = r5[2];
      r5 = r5.default;
      r4 = make33992(r4);
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = Reflect.apply(r4, r1, []);
      return r1;
    }, env);
  }

  // F27002
  function make27002(env) {
    return H.capture(function fn27002(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[41];
      const value2 = env[3];
      const value3 = value2("git.fail.stage");
      const value4 = make33994(scope);
      const value5 = make33993(scope);
      value(value5, value4, value3);
      return void 0;
    }, env);
  }

  // F27003
  function make27003(env) {
    return H.capture(function fn27003(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[3];
      const value7 = {path: null};
      const get_path = arg1.path;
      value7.path = get_path;
      const value8 = value6("git.action.discardNotWired", value7);
      value5.text = value8;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  // F27004
  function make27004(env) {
    return H.capture(function fn27004() {
      const value = env[41];
      const value2 = env[3];
      const value3 = value2("git.fail.stageAll");
      const value4 = make33996(env);
      const get_p = env.p;
      const value5 = make33995(get_p);
      value(value5, value4, value3);
      return void 0;
    }, env);
  }

  // F27005
  function make27005(env) {
    return H.capture(function fn27005() {
      const value = env[41];
      const value2 = env[3];
      const value3 = value2("git.fail.unstageAll");
      const value4 = make33998(env);
      const get_p = env.p;
      const value5 = make33997(get_p);
      value(value5, value4, value3);
      return void 0;
    }, env);
  }

  // F27006
  function make27006(env) {
    return H.capture(function fn27006(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[32];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.branch;
      }
      r3 = arg1;
      if (!(r4 === r3)) {
        r2 = r2[42];
        r1 = false;
        r2 = Reflect.apply(r2, r0, [r3, r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F27007
  function make27007(env) {
    return H.capture(function fn27007() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[5];
      r0 = void 0;
      if (!(r3)) {
        r3 = r2[6];
        r1 = true;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = env.p;
        r3 = r3[2];
        r3 = r3.default;
        r2 = make34005(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F27008
  function make27008(env) {
    return H.capture(function fn27008() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      const value2 = H.generator(make34006(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27009
  function make27009(env) {
    return H.capture(function fn27009() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[13];
      r3 = r1.current;
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[11];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.loadAiCommitModel;
        r2 = r2[34];
        r2 = r2.deviceId;
        if (!(r2)) {
          r2 = "";
        }
        r2 = Reflect.apply(r3, r0, [r2]);
        r1.current = r2;
      }
      r1 = r1.current;
      return r1;
    }, env);
  }

  // F27010
  function make27010(env) {
    return H.capture(function fn27010() {
      const value = env[43];
      const value2 = value();
      const get_then = value2.then;
      const value3 = make34007(env);
      Reflect.apply(get_then, value2, [value3]);
      return void 0;
    }, env);
  }

  // F27011
  function make27011(env) {
    return H.capture(function fn27011(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r2 = r1[12];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[11];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.saveAiCommitModel;
      r1 = r1[34];
      r1 = r1.deviceId;
      if (!(r1)) {
        r1 = "";
      }
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      return r0;
    }, env);
  }

  // F27012
  function make27012(env) {
    return H.capture(function fn27012() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34008(scope));
    }, env);
  }

  // F27013
  function make27013(env) {
    return H.capture(function fn27013(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r6 = H.scope(null);
      r5 = arg1;
      r6[0] = r5;
      r7 = env.p;
      r8 = r7[0];
      r7 = r7[1];
      r7 = r7[19];
      r1 = void 0;
      r7 = Reflect.apply(r8, r1, [r7]);
      r8 = r7.gitChangeList;
      r9 = r4[32];
      r2 = null;
      r3 = r9 == r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r9.files;
      }
      if (!(!(r7 == r2))) {
        r7 = [];
      }
      r9 = Reflect.apply(r8, r1, [r7]);
      r7 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r10 = r9.findIndex;
      r6 = make34011(r6);
      r6 = Reflect.apply(r10, r9, [r6]);
      r0 = 0;
      r8 = Reflect.apply(r7, r8, [r0, r6]);
      r7 = r4[27];
      r6 = {kind: "diff", list: null, index: null};
      r6.list = r9;
      r6.index = r8;
      r6 = Reflect.apply(r7, r1, [r6]);
      r4 = r4[45];
      r4 = Reflect.apply(r4, r1, [r5]);
      return r1;
    }, env);
  }

  // F27014
  function make27014(env) {
    return H.capture(function fn27014(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(null);
            r2 = arg1;
            r4 = arg2;
            r5[0] = r4;
            r6 = r3[30];
            r8 = r6.current;
            r7 = r8.get;
            r6 = r2.hash;
            r7 = Reflect.apply(r7, r8, [r6]);
            if (!r7) { block = 58; continue; }
            r6 = r7.length;
            r0 = 0;
            if (r6 > r0) { block = 64; continue; }
          case 58:
            r7 = r2.files;
          case 64:
            r6 = globalThis;
            r8 = H.globalValue("Math");
            r6 = r8.max;
            r9 = r7.findIndex;
            r5 = make34012(r5);
            r5 = Reflect.apply(r9, r7, [r5]);
            r0 = 0;
            r8 = Reflect.apply(r6, r8, [r0, r5]);
            r6 = r3[27];
            r5 = r7.length;
            r9 = r7;
            if (r5 > r0) { block = 128; continue; }
            r5 = [];
            r5[0] = r4;
            r9 = r5;
          case 128:
            r5 = {kind: "diff", list: null, index: null, commit: null};
            r5.list = r9;
            r7 = r7.length;
            r1 = r7 > r0;
            r7 = 0;
            if (!r1) { block = 159; continue; }
            r7 = r8;
          case 159:
            r5.index = r7;
            r5.commit = r2;
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r3 = r3[45];
            r2 = r2.hash;
            r2 = Reflect.apply(r3, r1, [r4, r2]);
            return r1;
        }
      }
    }, env);
  }

  // F27015
  function make27015(env) {
    return H.capture(function fn27015(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[27];
      const value2 = make34015(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F27016
  function make27016(env) {
    return H.capture(function fn27016(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r16 = env;
      r7 = H.scope(env);
      r2 = arg1;
      r7[0] = r2;
      r4 = r2.key;
      r3 = r16[25];
      r6 = r2.key;
      r18 = "";
      r5 = "changes";
      r13 = r18;
      if (!(!(r6 === r5))) {
        r6 = r16[32];
        r5 = r6.files;
        r8 = r5.length;
        r5 = r18;
        if (r8) {
          r6 = r6.files;
          r9 = r6.length;
          r6 = globalThis;
          r6 = H.globalValue("HermesInternal");
          r8 = r6.concat;
          r6 = " ";
          r5 = Reflect.apply(r8, r6, [r9]);
        }
        r13 = r5;
      }
      r1 = r4 === r3;
      r4 = r16[3];
      r3 = r2.labelKey;
      r0 = void 0;
      r17 = Reflect.apply(r4, r0, [r3]);
      r10 = env.p;
      r11 = r10[8];
      r5 = r11.jsx;
      r6 = r10[4];
      r4 = r6.Pressable;
      r3 = {accessibilityRole: "tab", accessibilityState: null, accessibilityLabel: null, onPress: null, style: null, children: null};
      r8 = {selected: null};
      r8.selected = r1;
      r3.accessibilityState = r8;
      r15 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r8 = r8.concat;
      r8 = Reflect.apply(r8, r18, [r17, r13]);
      r3.accessibilityLabel = r8;
      r7 = make34018(r7);
      r3.onPress = r7;
      r9 = r10[11];
      r7 = r9.tab;
      r3.style = r7;
      r8 = r11.jsxs;
      r7 = r6.View;
      r6 = {style: null, children: null};
      r12 = r9.tabInner;
      r6.style = r12;
      r14 = r11.jsx;
      r12 = r10[7];
      r12 = r12.default;
      r20 = r9.tabLabel;
      r19 = [];
      r19[0] = r20;
      r22 = r16[2];
      r16 = r13;
      if (!(r1)) {
        r21 = r22.textMuted;
        r13 = r22;
      } else {
        r21 = r22.text;
        r13 = r22;
      }
      r20 = {color: null};
      r20.color = r21;
      r19[1] = r20;
      r20 = null;
      if (r1) {
        r20 = r9.tabLabelActive;
      }
      r9 = {style: null, children: null};
      r19[2] = r20;
      r9.style = r19;
      r15 = H.globalValue("HermesInternal");
      r15 = r15.concat;
      r15 = Reflect.apply(r15, r18, [r17, r16]);
      r9.children = r15;
      r12 = Reflect.apply(r14, r0, [r12, r9]);
      r9 = [];
      r9[0] = r12;
      r12 = r11.jsx;
      r11 = r10[13];
      r10 = {active: null, color: null};
      r10.active = r1;
      r13 = r13.accent;
      r10.color = r13;
      r10 = Reflect.apply(r12, r0, [r11, r10]);
      r9[1] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.key;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F27017 · onRetry
  function make27017(env) {
    return H.capture(function onRetry() {
      const value = env[36];
      const value2 = make34019(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F27018 · onPress
  function make27018(env) {
    return H.capture(function onPress() {
      const value = env[36];
      const value2 = make34020(env);
      return value(value2);
    }, env);
  }

  // F27019 · onPress
  function make27019(env) {
    return H.capture(function onPress() {
      const value = env[36];
      const value2 = make34021(env);
      return value(value2);
    }, env);
  }

  // F27020 · t1
  function make27020(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r4 = r7[2];
      r3 = r7[1];
      r2 = false;
      if (!(r3 === r2)) {
        r5 = r7[0];
        r3 = 0;
        if (r5) {
          r3 = 1;
        }
      } else {
        r5 = env.p;
        r6 = r5[5];
        r6 = r6.withSpring;
        r7 = r7[0];
        r0 = 0;
        if (r7) {
          r0 = 1;
        }
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[33];
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r5.SPRING;
        r5 = r5.control;
        r3 = Reflect.apply(r6, r2, [r0, r5]);
      }
      r4.value = r3;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F33985
  function make33985(env) {
    return H.capture(function fn33985(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make37383(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33986
  function make33986(env) {
    return H.capture(function fn33986(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33987
  function make33987(env) {
    return H.capture(function fn33987(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make37384(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33988
  function make33988(env) {
    return H.capture(function fn33988(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33989
  function make33989(env) {
    return H.capture(function fn33989() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37385(scope));
    }, env);
  }

  // F33990
  function make33990(env) {
    return H.capture(function fn33990(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r4 = r3.kind;
      r2 = "ready";
      r1 = r3;
      if (!(!(r4 === r2))) {
        r4 = env;
        r2 = {kind: "ready", repo: null};
        r4 = r4[0];
        r3 = r3.repo;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.repo = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F33991
  function make33991(env) {
    return H.capture(function fn33991(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_files = arg1.files;
      const value3 = value2(get_files);
      H.own(value, "files", value3);
      return value;
    }, env);
  }

  // F33992
  function make33992(env) {
    return H.capture(function fn33992() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37386(scope));
    }, env);
  }

  // F33993
  function make33993(env) {
    return H.capture(function fn33993(arg1) {
      const value = env[0];
      const scope = H.scope(null);
      scope[0] = value;
      const get_map = arg1.map;
      const value2 = make26987(scope);
      const value3 = Reflect.apply(get_map, arg1, [value2]);
      const scope2 = H.scope(null);
      scope2[0] = void 0;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope2[0] = value5;
      const get_filter = value3.filter;
      const value6 = make26989(scope2);
      return Reflect.apply(get_filter, value3, [value6]);
    }, env);
  }

  // F33994
  function make33994(env) {
    return H.capture(function fn33994() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_changeStaging = value5.changeStaging;
      const get_p = env.p;
      const value6 = get_p[1];
      const value7 = get_p[34];
      const value8 = env[0];
      return get_changeStaging(value6, value7, value8);
    }, env);
  }

  // F33995
  function make33995(env) {
    return H.capture(function fn33995(arg1) {
      const scope = H.scope(null);
      scope[0] = "stage";
      const get_map = arg1.map;
      const value = make26988(scope);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const scope2 = H.scope(null);
      scope2[0] = void 0;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope2[0] = value4;
      const get_filter = value2.filter;
      const value5 = make26989(scope2);
      return Reflect.apply(get_filter, value2, [value5]);
    }, env);
  }

  // F33996
  function make33996(env) {
    return H.capture(function fn33996() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_changeStagingAll = value4.changeStagingAll;
      const value5 = env[1];
      const value6 = env[34];
      return get_changeStagingAll(value5, value6, "stage");
    }, env);
  }

  // F33997
  function make33997(env) {
    return H.capture(function fn33997(arg1) {
      const scope = H.scope(null);
      scope[0] = "unstage";
      const get_map = arg1.map;
      const value = make26988(scope);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const scope2 = H.scope(null);
      scope2[0] = void 0;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope2[0] = value4;
      const get_filter = value2.filter;
      const value5 = make26989(scope2);
      return Reflect.apply(get_filter, value2, [value5]);
    }, env);
  }

  // F33998
  function make33998(env) {
    return H.capture(function fn33998() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_changeStagingAll = value4.changeStagingAll;
      const value5 = env[1];
      const value6 = env[34];
      return get_changeStagingAll(value5, value6, "unstage");
    }, env);
  }

  // F33999
  function make33999(env) {
    return H.capture(function fn33999(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37387(scope));
    }, env);
  }

  // F34000
  function make34000(env) {
    return H.capture(function fn34000(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34001
  function make34001(env) {
    return H.capture(function fn34001(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make37388(scope));
    }, env);
  }

  // F34002
  function make34002(env) {
    return H.capture(function fn34002(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34003
  function make34003(env) {
    return H.capture(function fn34003(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37389(scope));
    }, env);
  }

  // F34004
  function make34004(env) {
    return H.capture(function fn34004(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34005
  function make34005(env) {
    return H.capture(function fn34005() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37390(scope));
    }, env);
  }

  // F34006 · ?anon_0_
  function make34006(env) {
    return H.capture(function fn34006() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 1192; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r19 = 4;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r15 = env.p;
              r14 = 6;
              r13 = 5;
              r12 = "";
              r11 = 7;
              r10 = null;
              r9 = "git.fail.noModels";
              r8 = "git.fail.catalog";
              if (r6 === r7) { block = 1158; continue; }
            case 75:
              handler = 1117;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r18 === r6) { block = 1010; continue; }
              if (r5 === r6) { block = 771; continue; }
              if (r4 === r6) { block = 695; continue; }
              if (r7 === r6) { block = 672; continue; }
              if (r19 === r6) { block = 590; continue; }
              if (r13 === r6) { block = 429; continue; }
              if (r14 === r6) { block = 226; continue; }
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r6 = r1[1];
              r20 = r1[2];
              r6[4] = r0;
              r22 = r20[15];
              r21 = r6[4];
              if (r21) { block = 167; continue; }
              r21 = [];
            case 167:
              handler = 1117;
              r21 = Reflect.apply(r22, r17, [r21]);
              r20 = r20[16];
              r21 = r6[4];
              r6 = r8;
              if (!r21) { block = 188; continue; }
              r6 = null;
            case 188:
              handler = 1117;
              r6 = Reflect.apply(r20, r17, [r6]);
              block = 378; continue;
            case 198:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 217:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 226:
              handler = 1117;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 397; continue; }
              r6 = r1[1];
              r20 = r1[2];
              r21 = r0.items;
              r6[3] = r21;
              r22 = r20[15];
              r21 = r6[3];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r20[16];
              r6 = r6[3];
              r6 = r6.length;
              r20 = null;
              if (!(r6 === r18)) { block = 292; continue; }
              r20 = r9;
            case 292:
              handler = 1117;
              r6 = r1[1];
              r20 = Reflect.apply(r21, r17, [r20]);
              r6 = r6[3];
              r6 = r6.length;
              if (!(r6 > r18)) { block = 374; continue; }
              r6 = r1[2];
              r20 = r6.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[11];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.saveAiCommitCatalog;
              r6 = r6[34];
              r20 = r6.deviceId;
              if (r20) { block = 360; continue; }
              r20 = r12;
            case 360:
              handler = 1117;
              r6 = r1[1];
              r6 = r6[3];
              r6 = Reflect.apply(r21, r17, [r20, r6]);
            case 374:
              handler = 1117;
              r1[3] = r18;
            case 378:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 397:
              handler = 1117;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 420:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 429:
              handler = 1117;
              if (r3 === r5) { block = 581; continue; }
              if (r3 === r4) { block = 558; continue; }
              r6 = r1[1];
              r20 = r0.items;
              r6[2] = r20;
              r6 = r6[2];
              r6 = r6.length;
              if (!(r6 > r18)) { block = 552; continue; }
              r20 = r1[1];
              r6 = r1[2];
              r21 = r6[15];
              r20 = r20[2];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r6[16];
              r20 = Reflect.apply(r20, r17, [r10]);
              r20 = r6.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[11];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.saveAiCommitCatalog;
              r6 = r6[34];
              r20 = r6.deviceId;
              if (r20) { block = 538; continue; }
              r20 = r12;
            case 538:
              handler = 1117;
              r6 = r1[1];
              r6 = r6[2];
              r6 = Reflect.apply(r21, r17, [r20, r6]);
            case 552:
              handler = 1117;
              r1[3] = r18;
              block = 676; continue;
            case 558:
              handler = 1117;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 581:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 590:
              handler = 1117;
              r6 = r1[2];
              r1[3] = r18;
              r20 = r6.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[11];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.loadAiCommitCatalog;
              r6 = r6[34];
              r6 = r6.deviceId;
              if (r6) { block = 640; continue; }
              r6 = r12;
            case 640:
              handler = 1117;
              r20 = Reflect.apply(r20, r17, [r6]);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 672:
              handler = 1117;
              r1[3] = r18;
            case 676:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 695:
              handler = 1117;
              if (r3 === r5) { block = 762; continue; }
              if (r3 === r4) { block = 743; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r20 = r6[1];
              if (!r20) { block = 870; continue; }
              r20 = r1[2];
              r20 = r20[15];
              r6 = r6[1];
              r6 = Reflect.apply(r20, r17, [r6]);
              block = 870; continue;
            case 743:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 762:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 771:
              handler = 1117;
              if (r3 === r5) { block = 1001; continue; }
              if (r3 === r4) { block = 982; continue; }
              r6 = r1[2];
              r20 = r6[14];
              if (r20) { block = 870; continue; }
              r20 = r6.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[11];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.loadAiCommitCatalog;
              r6 = r6[34];
              r6 = r6.deviceId;
              if (r6) { block = 838; continue; }
              r6 = r12;
            case 838:
              handler = 1117;
              r20 = Reflect.apply(r20, r17, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 870:
              handler = 1117;
              r6 = r1[2];
              r20 = r6[14];
              if (!r20) { block = 937; continue; }
              r20 = r1[1];
              r20 = r20[0];
              if (r20) { block = 937; continue; }
              r1[3] = r5;
              r21 = r6[1];
              r20 = r21.llmModels;
              r21 = Reflect.apply(r20, r21, []);
              r1[4] = r13;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 937:
              handler = 1117;
              r1[3] = r4;
              r20 = r6[1];
              r6 = r20.llmModels;
              r20 = Reflect.apply(r6, r20, []);
              r1[4] = r14;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 982:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1001:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1010:
              handler = 1117;
              if (r3 === r5) { block = 1108; continue; }
              if (r3 === r4) { block = 1089; continue; }
              r1[2] = r15;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r17;
              r20 = r1[0];
              if (!(r20 === r17)) { block = 1046; continue; }
              r20 = false;
            case 1046:
              handler = 1117;
              r6[0] = r20;
              r6[1] = r17;
              r6[2] = r17;
              r6[3] = r17;
              r6[4] = r17;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1089:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1108:
              handler = 1117;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1117:
              handler = -1;
              r6 = caught;
              r20 = r1[3];
              if (r18 === r20) { block = 1149; continue; }
              if (r5 === r20) { block = 1140; continue; }
              r1[4] = r19;
              block = 75; continue;
            case 1140:
              handler = -1;
              r1[4] = r7;
              block = 75; continue;
            case 1149:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1158:
              handler = -1;
              if (r3 === r5) { block = 1190; continue; }
              if (r3 === r4) { block = 1178; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1178:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1190:
              handler = -1;
              throw r0;
            case 1192:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34007
  function make34007(env) {
    return H.capture(function fn34007(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[12];
      const value2 = make37391(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F34008 · ?anon_0_
  function make34008(env) {
    return H.capture(function fn34008() {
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
              if (r0 === r4) { block = 1147; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r19 = 4;
              r18 = 5;
              r5 = 1;
              r17 = 0;
              r16 = true;
              r15 = void 0;
              r14 = 6;
              r13 = "git.fail.noModels";
              r12 = "";
              r11 = env.p;
              r10 = "git.fail.catalog";
              r9 = false;
              r8 = "git.fail.aiMessage";
              if (r20 === r7) { block = 1113; continue; }
            case 78:
              handler = 1052;
              r2 = r4;
              r1[5] = r4;
              r20 = r1[4];
              if (r17 === r20) { block = 612; continue; }
              if (r5 === r20) { block = 536; continue; }
              if (r4 === r20) { block = 459; continue; }
              if (r7 === r20) { block = 309; continue; }
              if (r19 === r20) { block = 283; continue; }
              if (r18 === r20) { block = 217; continue; }
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 172; continue; }
              r1[3] = r17;
              r20 = r1[1];
              r20 = r20[18];
              r20 = Reflect.apply(r20, r15, [r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 172:
              handler = 1052;
              r1[3] = r17;
              r20 = r1[1];
              r20 = r20[18];
              r20 = Reflect.apply(r20, r15, [r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 208:
              handler = 1052;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 217:
              handler = 1052;
              r20 = r1[1];
              r22 = r1[2];
              r6 = r22;
              r1[3] = r4;
              r21 = r20[40];
              r20 = r20[3];
              r20 = Reflect.apply(r20, r15, [r8]);
              r20 = Reflect.apply(r21, r15, [r22, r20]);
              r1[3] = r17;
              r20 = r1[1];
              r20 = r20[18];
              r20 = Reflect.apply(r20, r15, [r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 283:
              handler = 1052;
              r21 = r1[1];
              r20 = r1[2];
              r6 = r20;
              r1[3] = r17;
              r21 = r21[18];
              r21 = Reflect.apply(r21, r15, [r9]);
              throw r20;
            case 309:
              handler = 1052;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 427; continue; }
              r20 = r1[0];
              r21 = r1[1];
              r22 = r0.items;
              r20[1] = r22;
              r23 = r21[15];
              r22 = r20[1];
              r22 = Reflect.apply(r23, r15, [r22]);
              r21 = r21.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[18];
              r21 = Reflect.apply(r22, r15, [r21]);
              r22 = r21.defaultAiCommitModel;
              r21 = r20[1];
              r21 = Reflect.apply(r22, r15, [r21]);
              r20[0] = r21;
              r20 = r20[0];
              if (!r20) { block = 418; continue; }
              r20 = r1[0];
              r21 = r1[1];
              r21 = r21[44];
              r20 = r20[0];
              r20 = Reflect.apply(r21, r15, [r20]);
            case 418:
              handler = 1052;
              r1[3] = r17;
              block = 818; continue;
            case 427:
              handler = 1052;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 450:
              handler = 1052;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 459:
              handler = 1052;
              r22 = r1[1];
              r1[3] = r17;
              r20 = r22.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[14];
              r20 = Reflect.apply(r21, r15, [r20]);
              r21 = r20.showToast;
              r20 = {text: null, tone: "warn"};
              r22 = r22[3];
              r22 = Reflect.apply(r22, r15, [r10]);
              r20.text = r22;
              r20 = Reflect.apply(r21, r15, [r20]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 536:
              handler = 1052;
              if (r3 === r5) { block = 603; continue; }
              if (r3 === r4) { block = 584; continue; }
              r20 = r1[0];
              r20[0] = r0;
              r21 = r20[0];
              if (!r21) { block = 758; continue; }
              r21 = r1[1];
              r21 = r21[12];
              r20 = r20[0];
              r20 = Reflect.apply(r21, r15, [r20]);
              block = 758; continue;
            case 584:
              handler = 1052;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 603:
              handler = 1052;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 612:
              handler = 1052;
              if (r3 === r5) { block = 1043; continue; }
              if (r3 === r4) { block = 1024; continue; }
              r1[1] = r11;
              r20 = H.scope(null);
              r1[0] = r20;
              r20[0] = r15;
              r20[1] = r15;
              r21 = r11[17];
              if (r21) { block = 1009; continue; }
              r21 = r11[11];
              r20[0] = r21;
              r20 = r20[0];
              if (r20) { block = 758; continue; }
              r20 = r11.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[11];
              r20 = Reflect.apply(r21, r15, [r20]);
              r21 = r20.aiCommitModelReady;
              r20 = r11[34];
              r20 = r20.deviceId;
              if (r20) { block = 715; continue; }
              r20 = r12;
            case 715:
              handler = 1052;
              r20 = Reflect.apply(r21, r15, [r20]);
              if (r20) { block = 758; continue; }
              r20 = r11[43];
              r21 = Reflect.apply(r20, r15, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 758:
              handler = 1052;
              r20 = r1[0];
              r20 = r20[0];
              if (r20) { block = 818; continue; }
              r20 = r1[1];
              r1[3] = r5;
              r21 = r20[1];
              r20 = r21.llmModels;
              r21 = Reflect.apply(r20, r21, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 818:
              handler = 1052;
              r20 = r1[0];
              r21 = r20[0];
              r20 = r1[1];
              if (r21) { block = 902; continue; }
              r21 = r20.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r15, [r21]);
              r22 = r21.showToast;
              r21 = {text: null, tone: "warn"};
              r23 = r20[3];
              r23 = Reflect.apply(r23, r15, [r13]);
              r21.text = r23;
              r21 = Reflect.apply(r22, r15, [r21]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 902:
              handler = 1052;
              r20 = r20[18];
              r20 = Reflect.apply(r20, r15, [r16]);
              r20 = r1[0];
              r21 = r1[1];
              r1[3] = r7;
              r22 = r21.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[12];
              r22 = Reflect.apply(r23, r15, [r22]);
              r24 = r22.generateCommitMessage;
              r28 = r21[1];
              r27 = r21[34];
              r21 = r20[0];
              r26 = r21.provider;
              r20 = r20[0];
              r25 = r20.model;
              r29 = void 0;
              r21 = Reflect.apply(r24, r29, [r28, r27, r26, r25]);
              r1[4] = r14;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1009:
              handler = 1052;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 1024:
              handler = 1052;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1043:
              handler = 1052;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1052:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[2] = r20;
              r20 = r1[3];
              if (r17 === r20) { block = 1104; continue; }
              if (r5 === r20) { block = 1095; continue; }
              if (r4 === r20) { block = 1086; continue; }
              r1[4] = r18;
              block = 78; continue;
            case 1086:
              handler = -1;
              r1[4] = r19;
              block = 78; continue;
            case 1095:
              handler = -1;
              r1[4] = r4;
              block = 78; continue;
            case 1104:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1113:
              handler = -1;
              if (r3 === r5) { block = 1145; continue; }
              if (r3 === r4) { block = 1133; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1133:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1145:
              handler = -1;
              throw r0;
            case 1147:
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

  // F34009
  function make34009(env) {
    return H.capture(function fn34009(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37392(scope));
    }, env);
  }

  // F34010
  function make34010(env) {
    return H.capture(function fn34010(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34011
  function make34011(env) {
    return H.capture(function fn34011(arg1) {
      const get_path = arg1.path;
      const value = env[0];
      const get_path2 = value.path;
      return get_path === get_path2;
    }, env);
  }

  // F34012
  function make34012(env) {
    return H.capture(function fn34012(arg1) {
      const get_path = arg1.path;
      const value = env[0];
      const get_path2 = value.path;
      return get_path === get_path2;
    }, env);
  }

  // F34013
  function make34013(env) {
    return H.capture(function fn34013(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37393(scope));
    }, env);
  }

  // F34014
  function make34014(env) {
    return H.capture(function fn34014(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34015
  function make34015(env) {
    return H.capture(function fn34015(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      if (r3) {
        r5 = r3.kind;
        r4 = "diff";
        if (!(!(r5 === r4))) {
          r4 = env;
          r5 = r3.index;
          r4 = r4[0];
          r5 = r5 + r4;
          r0 = 0;
          if (!(r5 < r0)) {
            r4 = r3.list;
            r4 = r4.length;
            if (!(r5 >= r4)) {
              r4 = env.p;
              r7 = r4[45];
              r4 = r3.list;
              r6 = r4[r5];
              r8 = r3.commit;
              r1 = null;
              r2 = r8 == r1;
              r1 = void 0;
              r4 = void 0;
              if (!(r2)) {
                r4 = r8.hash;
              }
              r4 = Reflect.apply(r7, r1, [r6, r4]);
              r4 = {};
              r10 = r4;
              r9 = r3;
              r6 = H.spread(r10, r9);
              H.own(r4, "index", r5);
              return r4;
            }
          }
          return r3;
        }
      }
      return r3;
    }, env);
  }

  // F34016
  function make34016(env) {
    return H.capture(function fn34016() {
      const value = env[46];
      const value2 = -1;
      return value(value2);
    }, env);
  }

  // F34017
  function make34017(env) {
    return H.capture(function fn34017() {
      const value = env[46];
      return value(1);
    }, env);
  }

  // F34018 · onPress
  function make34018(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[26];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  // F34019
  function make34019(env) {
    return H.capture(function fn34019() {
      const value = env[37];
      return value(true, false);
    }, env);
  }

  // F34020
  function make34020(env) {
    return H.capture(function fn34020() {
      const value = env[38];
      return value("initial");
    }, env);
  }

  // F34021
  function make34021(env) {
    return H.capture(function fn34021() {
      const value = env[38];
      return value("initial");
    }, env);
  }

  // F34022 · GitScreenTsx1
  function make34022(env) {
    return H.capture(function GitScreenTsx1() {
      const value = {opacity: null, transform: null};
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = Reflect.apply(get_max, global_Math2, [0, get_value]);
      const value4 = Reflect.apply(get_min, global_Math, [1, value3]);
      value.opacity = value4;
      const value5 = {scaleX: null};
      const global_Math3 = H.globalValue("Math");
      const get_max2 = global_Math3.max;
      const get_value2 = value2.value;
      const value6 = Reflect.apply(get_max2, global_Math3, [0, get_value2]);
      value5.scaleX = value6;
      const value7 = [];
      value7[0] = value5;
      value.transform = value7;
      return value;
    }, env);
  }

  // F37383 · ?anon_0_
  function make37383(env) {
    return H.capture(function fn37383(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 671; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 634; continue; }
              handler = 623;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 508; continue; }
              r5 = 1;
              if (r5 === r7) { block = 352; continue; }
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 324; continue; }
              r7 = r1[2];
              r7[3] = r0;
              r7 = r7[3];
              r8 = r7.kind;
              r7 = "ready";
              if (r8 === r7) { block = 262; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r10 = r8[19];
              r9 = void 0;
              r8 = make38546(r7);
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[0];
              if (!r7) { block = 243; continue; }
              r10 = r1[2];
              r7 = r10[1];
              if (!r7) { block = 243; continue; }
              r11 = r1[3];
              r7 = r11.p.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[14];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.showToast;
              r7 = {text: null, tone: "warn"};
              r11 = r11.p;
              r12 = r11[3];
              r11 = {message: null};
              r10 = r10[3];
              r10 = r10.message;
              r11.message = r10;
              r10 = "git.error.overviewRefresh";
              r10 = Reflect.apply(r12, r9, [r10, r11]);
              r7.text = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 243:
              handler = 623;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 262:
              handler = 623;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r9 = r8[19];
              r8 = {kind: "ready", overview: null};
              r7 = r7[3];
              r7 = r7.overview;
              r8.overview = r7;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 324:
              handler = 623;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 343:
              handler = 623;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 352:
              handler = 623;
              if (r3 === r5) { block = 499; continue; }
              if (r3 === r4) { block = 480; continue; }
              r8 = r1[2];
              r9 = r1[3];
              r7 = r9.p;
              r10 = r7[35];
              r10 = r10.current;
              r8[2] = r10;
              r11 = r7[19];
              r12 = void 0;
              r10 = make38545(r12);
              r10 = Reflect.apply(r11, r12, [r10]);
              r9 = r9.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[12];
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.loadGitOverview;
              r16 = r7[1];
              r15 = r8[2];
              r14 = r8[0];
              r13 = r7[3];
              r17 = void 0;
              r7 = Reflect.apply(r11, r17, [r16, r15, r14, r13]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 480:
              handler = 623;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 499:
              handler = 623;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 508:
              handler = 623;
              r5 = 1;
              if (r3 === r5) { block = 614; continue; }
              if (r3 === r4) { block = 595; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 560; continue; }
              r9 = true;
            case 560:
              handler = 623;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 595:
              handler = 623;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 614:
              handler = 623;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 623:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 634:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 669; continue; }
              if (r3 === r4) { block = 657; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 657:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 669:
              handler = -1;
              throw r0;
            case 671:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37384 · ?anon_0_
  function make37384(env) {
    return H.capture(function fn37384(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 839; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 802; continue; }
              handler = 791;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 672; continue; }
              r5 = 1;
              if (r5 === r7) { block = 485; continue; }
              if (r4 === r7) { block = 124; continue; }
              if (r3 === r5) { block = 115; continue; }
              if (r3 === r4) { block = 96; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 96:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 115:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 124:
              handler = 791;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 457; continue; }
              r7 = r1[2];
              r7[3] = r0;
              r7 = r7[3];
              r8 = r7.kind;
              r7 = "ready";
              if (r8 === r7) { block = 390; continue; }
              r7 = r1[2];
              r9 = r7[0];
              r8 = "refresh";
              if (r9 === r8) { block = 235; continue; }
              r8 = r1[3];
              r8 = r8.p;
              r11 = r8[4];
              r9 = r7[3];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r8[27];
              r8 = null;
              r8 = Reflect.apply(r9, r10, [r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: false, done: true};
              return r8;
            case 235:
              handler = 791;
              r7 = r7[3];
              r8 = r7.kind;
              r7 = "error";
              if (r8 === r7) { block = 267; continue; }
              r7 = r1[2];
              r7 = r7[3];
              r7 = r7.reason;
              block = 280; continue;
            case 267:
              handler = 791;
              r8 = r1[2];
              r8 = r8[3];
              r7 = r8.message;
            case 280:
              handler = 791;
              r10 = r1[2];
              r11 = r1[3];
              r10[4] = r7;
              r7 = r11.p.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[14];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.showToast;
              r7 = {text: null, tone: "warn"};
              r11 = r11.p;
              r12 = r11[3];
              r11 = {message: null};
              r10 = r10[4];
              r11.message = r10;
              r10 = "git.error.refresh";
              r10 = Reflect.apply(r12, r9, [r10, r11]);
              r7.text = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 390:
              handler = 791;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r11 = r8[4];
              r10 = r7[3];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r8 = r8[37];
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 457:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 476:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 485:
              handler = 791;
              if (r3 === r5) { block = 663; continue; }
              if (r3 === r4) { block = 644; continue; }
              r7 = r1[2];
              r8 = r7[0];
              r7 = "initial";
              if (!(r8 === r7)) { block = 544; continue; }
              r7 = r1[3];
              r7 = r7.p;
              r9 = r7[4];
              r8 = void 0;
              r7 = {kind: "loading"};
              r7 = Reflect.apply(r9, r8, [r7]);
            case 544:
              handler = 791;
              r8 = r1[2];
              r9 = r1[3];
              r7 = r9.p;
              r10 = r7[35];
              r10 = r10.current;
              r8[2] = r10;
              r9 = r9.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[12];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.loadGitRepo;
              r9 = r7[1];
              r8 = r8[2];
              r7 = r7[3];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 644:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 663:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 672:
              handler = 791;
              r5 = 1;
              if (r3 === r5) { block = 782; continue; }
              if (r3 === r4) { block = 763; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 724; continue; }
              r9 = false;
            case 724:
              handler = 791;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 763:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 782:
              handler = 791;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 791:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 802:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 837; continue; }
              if (r3 === r4) { block = 825; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 825:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 837:
              handler = -1;
              throw r0;
            case 839:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37385 · ?anon_0_
  function make37385(env) {
    return H.capture(function fn37385() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 390; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = true;
              r10 = "refresh";
              r9 = void 0;
              r8 = false;
              if (r14 === r7) { block = 356; continue; }
            case 57:
              handler = 321;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 236; continue; }
              if (r5 === r14) { block = 196; continue; }
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 137; continue; }
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14[21];
              r15 = Reflect.apply(r15, r9, [r8]);
              r15 = r14[22];
              r14 = make38547(r9);
              r14 = Reflect.apply(r15, r9, [r14]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 137:
              handler = 321;
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14[21];
              r15 = Reflect.apply(r15, r9, [r8]);
              r15 = r14[22];
              r14 = make38547(r9);
              r14 = Reflect.apply(r15, r9, [r14]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 187:
              handler = 321;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 196:
              handler = 321;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r16 = r15[21];
              r16 = Reflect.apply(r16, r9, [r8]);
              r16 = r15[22];
              r15 = make38547(r9);
              r15 = Reflect.apply(r16, r9, [r15]);
              throw r14;
            case 236:
              handler = 321;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r1[1] = r12;
              r1[0] = r12;
              r1[3] = r5;
              r14 = r12[38];
              r15 = Reflect.apply(r14, r9, [r10, r11]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 293:
              handler = 321;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 312:
              handler = 321;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 321:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 347; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 347:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 356:
              handler = -1;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 376; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 376:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 388:
              handler = -1;
              throw r0;
            case 390:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37386 · ?anon_0_
  function make37386(env) {
    return H.capture(function fn37386() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 491; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 457; continue; }
            case 49:
              handler = 422;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[4];
              if (r10 === r11) { block = 328; continue; }
              if (r5 === r11) { block = 205; continue; }
              if (r3 === r5) { block = 196; continue; }
              if (r3 === r4) { block = 173; continue; }
              r12 = r1[0];
              r11 = r1[1];
              r12[0] = r0;
              r12 = r11.p;
              r12 = r12[31];
              r12 = r12.current;
              r11 = r11[4];
              if (!(r12 === r11)) { block = 150; continue; }
              r11 = r1[0];
              r12 = r1[1];
              r12 = r12.p;
              r12 = r12[39];
              r11 = make38548(r11);
              r11 = Reflect.apply(r12, r8, [r11]);
              r1[3] = r10;
              block = 309; continue;
            case 150:
              handler = 422;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 173:
              handler = 422;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 196:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 205:
              handler = 422;
              r13 = r1[0];
              r11 = r1[1];
              r12 = r1[2];
              r6 = r12;
              r1[3] = r10;
              r13[1] = r12;
              r12 = r11.p;
              r12 = r12[31];
              r12 = r12.current;
              r11 = r11[4];
              if (!(r12 === r11)) { block = 279; continue; }
              r11 = r1[0];
              r12 = r1[1];
              r12 = r12.p;
              r12 = r12[39];
              r11 = r11.p;
              r11 = make38549(r11);
              r11 = Reflect.apply(r12, r8, [r11]);
            case 279:
              handler = 422;
              r12 = r1[0];
              r11 = r1[1];
              r13 = r11.p;
              r13 = r13[40];
              r12 = r12[1];
              r11 = r11[2];
              r11 = Reflect.apply(r13, r8, [r12, r11]);
            case 309:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 328:
              handler = 422;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 394; continue; }
              r1[1] = r9;
              r11 = H.scope(r9);
              r1[0] = r11;
              r11[0] = r8;
              r1[3] = r5;
              r11 = r9[1];
              r12 = Reflect.apply(r11, r8, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 394:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 413:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 422:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 448; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 448:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 457:
              handler = -1;
              if (r3 === r5) { block = 489; continue; }
              if (r3 === r4) { block = 477; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 477:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 489:
              handler = -1;
              throw r0;
            case 491:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37387 · ?anon_0_
  function make37387(env) {
    return H.capture(function fn37387(arg1, arg2) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 878; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = true;
              r17 = void 0;
              r16 = env.p;
              r15 = r16.p;
              r14 = false;
              r13 = "git.fail.createBranch";
              r12 = "git.fail.switchBranch";
              r11 = "refresh";
              r10 = 4;
              r9 = "git.branch.created";
              r8 = "git.branch.switched";
              if (r20 === r7) { block = 844; continue; }
            case 80:
              handler = 796;
              r2 = r4;
              r1[7] = r4;
              r20 = r1[6];
              if (r19 === r20) { block = 596; continue; }
              if (r5 === r20) { block = 556; continue; }
              if (r4 === r20) { block = 450; continue; }
              if (r7 === r20) { block = 229; continue; }
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 170; continue; }
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[10];
              r21.current = r14;
              r20 = r20[9];
              r20 = Reflect.apply(r20, r17, [r14]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: true, done: true};
              return r20;
            case 170:
              handler = 796;
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[10];
              r21.current = r14;
              r20 = r20[9];
              r20 = Reflect.apply(r20, r17, [r14]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 220:
              handler = 796;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 229:
              handler = 796;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 391; continue; }
              r20 = r1[2];
              r21 = r1[3];
              r21 = r21.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.showToast;
              r23 = r20[1];
              r24 = r1[2];
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[3];
              r20 = {name: null};
              r24 = r24[0];
              r20.name = r24;
              if (r23) { block = 322; continue; }
              r23 = Reflect.apply(r21, r17, [r8, r20]);
              block = 328; continue;
            case 322:
              handler = 796;
              r23 = Reflect.apply(r21, r17, [r9, r20]);
            case 328:
              handler = 796;
              r21 = {text: null, tone: "success"};
              r20 = r1[3];
              r21.text = r23;
              r21 = Reflect.apply(r22, r17, [r21]);
              r20 = r20.p;
              r20 = r20[38];
              r21 = Reflect.apply(r20, r17, [r11]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 391:
              handler = 796;
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[10];
              r21.current = r14;
              r20 = r20[9];
              r20 = Reflect.apply(r20, r17, [r14]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 441:
              handler = 796;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 450:
              handler = 796;
              r20 = r1[2];
              r21 = r1[3];
              r22 = r1[4];
              r6 = r22;
              r1[5] = r5;
              r23 = r21.p;
              r21 = r23[40];
              r20 = r20[1];
              r23 = r23[3];
              if (r20) { block = 495; continue; }
              r20 = Reflect.apply(r23, r17, [r12]);
              block = 500; continue;
            case 495:
              handler = 796;
              r20 = Reflect.apply(r23, r17, [r13]);
            case 500:
              handler = 796;
              r20 = Reflect.apply(r21, r17, [r22, r20]);
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[10];
              r21.current = r14;
              r20 = r20[9];
              r20 = Reflect.apply(r20, r17, [r14]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: false, done: true};
              return r20;
            case 556:
              handler = 796;
              r21 = r1[3];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r19;
              r21 = r21.p;
              r22 = r21[10];
              r22.current = r14;
              r21 = r21[9];
              r21 = Reflect.apply(r21, r17, [r14]);
              throw r20;
            case 596:
              handler = 796;
              if (r3 === r5) { block = 787; continue; }
              if (r3 === r4) { block = 768; continue; }
              r1[3] = r16;
              r20 = H.scope(null);
              r1[2] = r20;
              r24 = r1[0];
              r20[0] = r24;
              r23 = r1[1];
              r20[1] = r23;
              r20 = r15[10];
              r20 = r20.current;
              if (r20) { block = 749; continue; }
              r20 = r15[10];
              r20.current = r18;
              r20 = r15[9];
              r20 = Reflect.apply(r20, r17, [r18]);
              r1[5] = r4;
              r20 = r16.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[12];
              r20 = Reflect.apply(r21, r17, [r20]);
              r22 = r20.checkoutBranch;
              r28 = r15[1];
              r27 = r15[34];
              r29 = void 0;
              r26 = r24;
              r25 = r23;
              r21 = Reflect.apply(r22, r29, [r28, r27, r26, r25]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 749:
              handler = 796;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: false, done: true};
              return r20;
            case 768:
              handler = 796;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 787:
              handler = 796;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 796:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[4] = r20;
              r20 = r1[5];
              if (r19 === r20) { block = 835; continue; }
              if (r5 === r20) { block = 826; continue; }
              r1[6] = r4;
              block = 80; continue;
            case 826:
              handler = -1;
              r1[6] = r5;
              block = 80; continue;
            case 835:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 844:
              handler = -1;
              if (r3 === r5) { block = 876; continue; }
              if (r3 === r4) { block = 864; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 864:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 876:
              handler = -1;
              throw r0;
            case 878:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F37388 · ?anon_0_
  function make37388(env) {
    return H.capture(function fn37388(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 283; continue; }
              handler = 272;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r5 = env.p;
              r11 = H.scope(null);
              r9 = r1[0];
              r11[0] = r9;
              r10 = r5.p;
              r12 = r10[32];
              r7 = null;
              r13 = r12 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r13) { block = 122; continue; }
              r13 = r12.branches;
              r12 = r13.some;
              r11 = make38550(r11);
              r7 = Reflect.apply(r12, r13, [r11]);
            case 122:
              handler = 272;
              if (r7) { block = 156; continue; }
              r11 = r10[42];
              r7 = true;
              r11 = Reflect.apply(r11, r8, [r9, r7]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r11;
              return r7;
            case 156:
              handler = 272;
              r5 = r5.p.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[14];
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.showToast;
              r5 = {text: null, tone: "warn"};
              r11 = r10[3];
              r10 = {name: null};
              r10.name = r9;
              r9 = "git.branch.exists";
              r9 = Reflect.apply(r11, r8, [r9, r10]);
              r5.text = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 244:
              handler = 272;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 263:
              handler = 272;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 272:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 283:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37389 · ?anon_0_
  function make37389(env) {
    return H.capture(function fn37389(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1092; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = void 0;
              r18 = 4;
              r17 = "stage";
              r16 = null;
              r15 = true;
              r14 = "git.commit.emptyMessage";
              r13 = env.p;
              r12 = false;
              r11 = "git.fail.commit";
              r10 = "git.commit.done";
              r9 = "refresh";
              r8 = 5;
              if (r21 === r7) { block = 1058; continue; }
            case 81:
              handler = 1010;
              r2 = r4;
              r1[6] = r4;
              r21 = r1[5];
              if (r20 === r21) { block = 575; continue; }
              if (r5 === r21) { block = 545; continue; }
              if (r4 === r21) { block = 467; continue; }
              if (r7 === r21) { block = 407; continue; }
              if (r18 === r21) { block = 217; continue; }
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 168; continue; }
              r1[4] = r20;
              r21 = r1[2];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r19, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: true, done: true};
              return r21;
            case 168:
              handler = 1010;
              r1[4] = r20;
              r21 = r1[2];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r19, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 208:
              handler = 1010;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 217:
              handler = 1010;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 358; continue; }
              r26 = r1[1];
              r21 = r1[2];
              r26[1] = r0;
              r22 = r21.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[14];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.showToast;
              r22 = {text: null, tone: "success"};
              r21 = r21.p;
              r25 = r21[3];
              r24 = {hash: null};
              r26 = r26[1];
              r26 = r26.shortHash;
              r24.hash = r26;
              r24 = Reflect.apply(r25, r19, [r10, r24]);
              r22.text = r24;
              r22 = Reflect.apply(r23, r19, [r22]);
              r21 = r21[38];
              r22 = Reflect.apply(r21, r19, [r9]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 358:
              handler = 1010;
              r1[4] = r20;
              r21 = r1[2];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r19, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 398:
              handler = 1010;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 407:
              handler = 1010;
              if (r3 === r5) { block = 458; continue; }
              if (!(r3 === r4)) { block = 878; continue; }
              r1[4] = r20;
              r21 = r1[2];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r19, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 458:
              handler = 1010;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 467:
              handler = 1010;
              r21 = r1[2];
              r23 = r1[3];
              r6 = r23;
              r1[4] = r5;
              r21 = r21.p;
              r22 = r21[40];
              r21 = r21[3];
              r21 = Reflect.apply(r21, r19, [r11]);
              r21 = Reflect.apply(r22, r19, [r23, r21]);
              r1[4] = r20;
              r21 = r1[2];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r19, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: false, done: true};
              return r21;
            case 545:
              handler = 1010;
              r22 = r1[2];
              r21 = r1[3];
              r6 = r21;
              r1[4] = r20;
              r22 = r22.p;
              r22 = r22[8];
              r22 = Reflect.apply(r22, r19, [r12]);
              throw r21;
            case 575:
              handler = 1010;
              if (r3 === r5) { block = 1001; continue; }
              if (r3 === r4) { block = 982; continue; }
              r1[2] = r13;
              r21 = H.scope(null);
              r1[1] = r21;
              r22 = r1[0];
              r21[0] = r22;
              r21[1] = r19;
              r21 = r22.trim;
              r21 = Reflect.apply(r21, r22, []);
              if (r21) { block = 704; continue; }
              r21 = r13.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r19, [r21]);
              r22 = r21.showToast;
              r21 = {text: null, tone: "warn"};
              r23 = r13.p;
              r23 = r23[3];
              r23 = Reflect.apply(r23, r19, [r14]);
              r21.text = r23;
              r21 = Reflect.apply(r22, r19, [r21]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: false, done: true};
              return r21;
            case 704:
              handler = 1010;
              r21 = r13.p;
              r22 = r21[7];
              if (r22) { block = 963; continue; }
              r22 = r21[8];
              r22 = Reflect.apply(r22, r19, [r15]);
              r1[4] = r4;
              r24 = r21[32];
              r22 = r24 == r16;
              r25 = void 0;
              if (r22) { block = 750; continue; }
              r25 = r24.files;
            case 750:
              handler = 1010;
              if (r25) { block = 757; continue; }
              r25 = [];
            case 757:
              handler = 1010;
              r23 = r25.some;
              r22 = make38551(r19);
              r23 = Reflect.apply(r23, r25, [r22]);
              r25 = r24 == r16;
              r22 = void 0;
              if (r25) { block = 787; continue; }
              r22 = r24.files;
            case 787:
              handler = 1010;
              if (r22) { block = 794; continue; }
              r22 = [];
            case 794:
              handler = 1010;
              r22 = r22.length;
              r22 = r22 > r20;
              if (r23) { block = 878; continue; }
              if (!r22) { block = 878; continue; }
              r22 = r13.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[12];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.changeStagingAll;
              r22 = r21[1];
              r21 = r21[34];
              r22 = Reflect.apply(r23, r19, [r22, r21, r17]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 878:
              handler = 1010;
              r21 = r1[1];
              r22 = r1[2];
              r23 = r22.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[12];
              r23 = Reflect.apply(r24, r19, [r23]);
              r24 = r23.commitChanges;
              r22 = r22.p;
              r23 = r22[1];
              r22 = r22[34];
              r21 = r21[0];
              r22 = Reflect.apply(r24, r19, [r23, r22, r21]);
              r1[5] = r18;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 963:
              handler = 1010;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: false, done: true};
              return r21;
            case 982:
              handler = 1010;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1001:
              handler = 1010;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1010:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[3] = r21;
              r21 = r1[4];
              if (r20 === r21) { block = 1049; continue; }
              if (r5 === r21) { block = 1040; continue; }
              r1[5] = r4;
              block = 81; continue;
            case 1040:
              handler = -1;
              r1[5] = r5;
              block = 81; continue;
            case 1049:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1058:
              handler = -1;
              if (r3 === r5) { block = 1090; continue; }
              if (r3 === r4) { block = 1078; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1078:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1090:
              handler = -1;
              throw r0;
            case 1092:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37390 · ?anon_0_
  function make37390(env) {
    return H.capture(function fn37390() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 604; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = r15.p;
              r13 = void 0;
              r12 = false;
              r11 = "git.fail.push";
              r10 = "git.push.done";
              r9 = "refresh";
              r8 = 4;
              if (r17 === r7) { block = 570; continue; }
            case 70:
              handler = 522;
              r2 = r4;
              r1[4] = r4;
              r17 = r1[1];
              if (r16 === r17) { block = 414; continue; }
              if (r5 === r17) { block = 388; continue; }
              if (r4 === r17) { block = 318; continue; }
              if (r7 === r17) { block = 168; continue; }
              if (r3 === r5) { block = 159; continue; }
              if (r3 === r4) { block = 123; continue; }
              r1[3] = r5;
              block = 352; continue;
            case 123:
              handler = 522;
              r1[3] = r16;
              r17 = r1[0];
              r17 = r17[6];
              r17 = Reflect.apply(r17, r13, [r12]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 159:
              handler = 522;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 168:
              handler = 522;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 273; continue; }
              r17 = r1[0];
              r18 = r17.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[14];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.showToast;
              r18 = {text: null, tone: "success"};
              r20 = r17[3];
              r20 = Reflect.apply(r20, r13, [r10]);
              r18.text = r20;
              r18 = Reflect.apply(r19, r13, [r18]);
              r17 = r17[38];
              r18 = Reflect.apply(r17, r13, [r9]);
              r1[1] = r8;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 273:
              handler = 522;
              r1[3] = r16;
              r17 = r1[0];
              r17 = r17[6];
              r17 = Reflect.apply(r17, r13, [r12]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 309:
              handler = 522;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 318:
              handler = 522;
              r17 = r1[0];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r5;
              r18 = r17[40];
              r17 = r17[3];
              r17 = Reflect.apply(r17, r13, [r11]);
              r17 = Reflect.apply(r18, r13, [r19, r17]);
            case 352:
              handler = 522;
              r1[3] = r16;
              r17 = r1[0];
              r17 = r17[6];
              r17 = Reflect.apply(r17, r13, [r12]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 388:
              handler = 522;
              r18 = r1[0];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r13, [r12]);
              throw r17;
            case 414:
              handler = 522;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 494; continue; }
              r1[0] = r15;
              r1[3] = r4;
              r18 = r14[0];
              r17 = r14[1];
              r17 = r17[12];
              r17 = Reflect.apply(r18, r13, [r17]);
              r19 = r17.pushBranch;
              r18 = r15[1];
              r17 = r15[34];
              r18 = Reflect.apply(r19, r13, [r18, r17]);
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 494:
              handler = 522;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 513:
              handler = 522;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 522:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 561; continue; }
              if (r5 === r17) { block = 552; continue; }
              r1[1] = r4;
              block = 70; continue;
            case 552:
              handler = -1;
              r1[1] = r5;
              block = 70; continue;
            case 561:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 570:
              handler = -1;
              if (r3 === r5) { block = 602; continue; }
              if (r3 === r4) { block = 590; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 590:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 602:
              handler = -1;
              throw r0;
            case 604:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37391
  function make37391(env) {
    return H.capture(function fn37391(arg1) {
      var r0, r1;
      r0 = arg1;
      if (!(r0)) {
        r1 = env;
        r0 = r1[0];
      }
      return r0;
    }, env);
  }

  // F37392 · ?anon_0_
  function make37392(env) {
    return H.capture(function fn37392(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 554; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = globalThis;
              r13 = ":";
              r12 = "";
              r11 = "work";
              r10 = env.p;
              r9 = "git.fail.loadDiff";
              r8 = null;
              if (r17 === r7) { block = 520; continue; }
            case 69:
              handler = 485;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 240; continue; }
              if (r5 === r17) { block = 174; continue; }
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 142; continue; }
              r17 = r1[2];
              r17[1] = r0;
              r18 = r17[1];
              if (!r18) { block = 136; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[29];
              r17 = make38552(r17);
              r17 = Reflect.apply(r18, r15, [r17]);
            case 136:
              handler = 485;
              r1[5] = r16;
              block = 221; continue;
            case 142:
              handler = 485;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 165:
              handler = 485;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 174:
              handler = 485;
              r17 = r1[3];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r16;
              r17 = r17.p;
              r19 = r17[40];
              r18 = r17[3];
              r18 = Reflect.apply(r18, r15, [r9]);
              r18 = Reflect.apply(r19, r15, [r20, r18]);
              r17 = r17[27];
              r17 = Reflect.apply(r17, r15, [r8]);
            case 221:
              handler = 485;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 240:
              handler = 485;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 457; continue; }
              r1[3] = r10;
              r17 = H.scope(null);
              r1[2] = r17;
              r22 = r1[0];
              r21 = r1[1];
              r17[0] = r15;
              r17[1] = r15;
              r20 = r21;
              if (r20) { block = 293; continue; }
              r20 = r11;
            case 293:
              handler = 485;
              r19 = r22.path;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r19 = Reflect.apply(r18, r12, [r20, r13, r19]);
              r17[0] = r19;
              r17 = r10.p;
              r18 = r17[28];
              r18 = r18[r19];
              if (r18) { block = 438; continue; }
              r1[5] = r5;
              r18 = r10.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[12];
              r18 = Reflect.apply(r19, r15, [r18]);
              r20 = r18.loadFileDiff;
              r27 = r17[1];
              r26 = r17[34];
              r17 = {path: null, stage: null};
              r23 = r22.path;
              r17.path = r23;
              r22 = r22.stage;
              r17.stage = r22;
              r28 = void 0;
              r25 = r17;
              r24 = r21;
              r18 = Reflect.apply(r20, r28, [r27, r26, r25, r24]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 438:
              handler = 485;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 457:
              handler = 485;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 476:
              handler = 485;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 485:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 511; continue; }
              r1[6] = r5;
              block = 69; continue;
            case 511:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 520:
              handler = -1;
              if (r3 === r5) { block = 552; continue; }
              if (r3 === r4) { block = 540; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 540:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 552:
              handler = -1;
              throw r0;
            case 554:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37393 · ?anon_0_
  function make37393(env) {
    return H.capture(function fn37393(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 520; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = "git.fail.loadCommitFiles";
              if (r13 === r7) { block = 486; continue; }
            case 57:
              handler = 451;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 257; continue; }
              if (r5 === r13) { block = 196; continue; }
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 164; continue; }
              r13 = r1[1];
              r14 = r1[2];
              r13[1] = r0;
              r14 = r14.p;
              r14 = r14[30];
              r17 = r14.current;
              r16 = r17.set;
              r14 = r13[0];
              r15 = r14.hash;
              r14 = r13[1];
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              r14 = r13[1];
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 164:
              handler = 451;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 187:
              handler = 451;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 196:
              handler = 451;
              r13 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r12;
              r13 = r13.p;
              r14 = r13[40];
              r13 = r13[3];
              r13 = Reflect.apply(r13, r11, [r8]);
              r13 = Reflect.apply(r14, r11, [r15, r13]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = [];
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 257:
              handler = 451;
              if (r3 === r5) { block = 442; continue; }
              if (r3 === r4) { block = 423; continue; }
              r1[2] = r10;
              r14 = H.scope(null);
              r1[1] = r14;
              r13 = r1[0];
              r14[0] = r13;
              r14[1] = r11;
              r14 = r9[30];
              r16 = r14.current;
              r15 = r16.get;
              r14 = r13.hash;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 404; continue; }
              r1[4] = r5;
              r15 = r10.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[12];
              r15 = Reflect.apply(r16, r11, [r15]);
              r17 = r15.loadCommitFiles;
              r16 = r9[1];
              r15 = r9[34];
              r13 = r13.hash;
              r15 = Reflect.apply(r17, r11, [r16, r15, r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r15;
              return r13;
            case 404:
              handler = 451;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 423:
              handler = 451;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 442:
              handler = 451;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 451:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 477; continue; }
              r1[5] = r5;
              block = 57; continue;
            case 477:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 486:
              handler = -1;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 506; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 506:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 518:
              handler = -1;
              throw r0;
            case 520:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F38545
  function make38545(env) {
    return H.capture(function fn38545(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.kind;
      r1 = "ready";
      if (!(r2 === r1)) {
        r0 = {kind: "loading"};
      }
      return r0;
    }, env);
  }

  // F38546
  function make38546(env) {
    return H.capture(function fn38546(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.kind;
      r1 = "ready";
      if (!(r2 === r1)) {
        r2 = env;
        r1 = {kind: "error", message: null};
        r2 = r2[3];
        r2 = r2.message;
        r1.message = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38547
  function make38547(env) {
    return H.capture(function fn38547(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F38548
  function make38548(env) {
    return H.capture(function fn38548(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "files", value2);
      return value;
    }, env);
  }

  // F38549
  function make38549(env) {
    return H.capture(function fn38549(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[3];
      H.own(value, "files", value2);
      return value;
    }, env);
  }

  // F38550
  function make38550(env) {
    return H.capture(function fn38550(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = r3.remote;
      r0 = !r2;
      if (!(r2)) {
        r2 = env;
        r3 = r3.name;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F38551
  function make38551(env) {
    return H.capture(function fn38551(arg1) {
      const get_stage = arg1.stage;
      return get_stage === "staged";
    }, env);
  }

  // F38552
  function make38552(env) {
    return H.capture(function fn38552(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = env[1];
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  return make2375(void 0);
};
