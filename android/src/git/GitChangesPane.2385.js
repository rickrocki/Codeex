// Metro 2385 · GitChangesPane
module.exports = function(H) {
  // F2386
  function make2386(env) {
    return H.capture(function module2385(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make16523(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitChangesPane = make16522(scope);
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
      const get_default6 = value7.default;
      const get_memo = get_default6.memo;
      const fn_ChangeGroupsMemo = make16524(scope);
      const value19 = Reflect.apply(get_memo, get_default6, [fn_ChangeGroupsMemo]);
      scope[9] = value19;
      const get_default7 = value7.default;
      const get_memo2 = get_default7.memo;
      const fn_ChangeRowMemo = make16525(scope);
      const value20 = Reflect.apply(get_memo2, get_default7, [fn_ChangeRowMemo]);
      scope[10] = value20;
      const value21 = {elevation: 20, shadowOpacity: 0.28, shadowRadius: 14};
      scope[12] = value21;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {root: null, content: null, branchChip: null, composerSpacer: null, menu: null, menuTitle: null, menuList: null, menuOption: null, optionGlyph: null, optionName: null, branchName: null, aheadBehind: null, pressed: null, composer: null, input: null, composerMeta: null, submitGroup: null, aiButton: null, aiMain: null, aiGear: null, generateText: null, menuHint: null, menuLoading: null, menuGroup: null, row: null, nameLine: null, name: null, dir: null, rowActions: null, iconButton: null};
      const value23 = {flex: 1};
      value22.root = value23;
      const value24 = {paddingBottom: 16, flexGrow: 1};
      value22.content = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 5, flexShrink: 1, minWidth: 0, maxWidth: "46%", paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8};
      value22.branchChip = value25;
      const value26 = {flex: 1};
      value22.composerSpacer = value26;
      const value27 = {position: "absolute", borderRadius: 10, paddingVertical: 4, paddingHorizontal: 4, maxHeight: 264, zIndex: 20, shadowColor: null, shadowOffset: null};
      const value28 = dependencies[17];
      const imported13 = metroRequire(value28);
      const get_ink = imported13.ink;
      const get_shadow = get_ink.shadow;
      value27.shadowColor = get_shadow;
      const value29 = {width: 0, height: 6};
      value27.shadowOffset = value29;
      H.spread(value27, value21);
      value22.menu = value27;
      const value30 = {fontSize: 11, fontWeight: "600", lineHeight: 15, paddingHorizontal: 10, paddingTop: 6, paddingBottom: 2};
      value22.menuTitle = value30;
      const value31 = {flexGrow: 0};
      value22.menuList = value31;
      const value32 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 10, paddingVertical: 9, borderRadius: 7};
      value22.menuOption = value32;
      const value33 = {width: 16, alignItems: "center"};
      value22.optionGlyph = value33;
      const value34 = {flex: 1, minWidth: 0, fontSize: 13.5, lineHeight: 18};
      value22.optionName = value34;
      const value35 = {flexShrink: 1, minWidth: 0, fontSize: 12, fontWeight: "600", lineHeight: 16};
      value22.branchName = value35;
      const value36 = {fontSize: 11, lineHeight: 15};
      value22.aheadBehind = value36;
      const value37 = {opacity: 0.8};
      value22.pressed = value37;
      const value38 = {gap: 8, paddingHorizontal: 14, paddingTop: 10, paddingBottom: 10, borderBottomWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value38.borderBottomWidth = get_hairlineWidth;
      value22.composer = value38;
      const value39 = {minHeight: 64, borderRadius: 10, borderWidth: null, paddingHorizontal: 10, paddingTop: 8, paddingBottom: 8, fontSize: 13.5, lineHeight: 19, textAlignVertical: "top"};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value39.borderWidth = get_hairlineWidth2;
      value22.input = value39;
      const value40 = {flexDirection: "row", alignItems: "center", gap: 8};
      value22.composerMeta = value40;
      const value41 = {flexDirection: "row", alignItems: "center", gap: 8};
      value22.submitGroup = value41;
      const value42 = {flexDirection: "row", alignItems: "center", height: 32, borderRadius: 8};
      value22.aiButton = value42;
      const value43 = {height: 32, paddingLeft: 10, paddingRight: 5, alignItems: "center", justifyContent: "center"};
      value22.aiMain = value43;
      const value44 = {height: 32, width: 24, alignItems: "center", justifyContent: "center"};
      value22.aiGear = value44;
      const value45 = {fontSize: 12.5, fontWeight: "700", lineHeight: 17, letterSpacing: 0.3};
      value22.generateText = value45;
      const value46 = {fontSize: 11.5, lineHeight: 16, paddingHorizontal: 10, paddingVertical: 8};
      value22.menuHint = value46;
      const value47 = {flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 8};
      value22.menuLoading = value47;
      const value48 = {fontSize: 10.5, fontWeight: "600", lineHeight: 15, paddingHorizontal: 10, paddingTop: 8, paddingBottom: 2};
      value22.menuGroup = value48;
      const value49 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 14, paddingVertical: 7, borderTopWidth: null};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value49.borderTopWidth = get_hairlineWidth3;
      value22.row = value49;
      const value50 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 18};
      value22.nameLine = value50;
      const value51 = {fontSize: 13, lineHeight: 18};
      value22.name = value51;
      const value52 = {fontSize: 11, lineHeight: 15};
      value22.dir = value52;
      const value53 = {flexDirection: "row", alignItems: "center", gap: 2, marginLeft: 2};
      value22.rowActions = value53;
      const value54 = {width: 28, height: 28, borderRadius: 7, alignItems: "center", justifyContent: "center"};
      value22.iconButton = value54;
      const value55 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[13] = value55;
      return void 0;
    }, env);
  }

  // F16522 · GitChangesPane
  function make16522(env) {
    return H.capture(function GitChangesPane(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r28 = H.scope(env);
            r6 = arg1;
            r13 = r6.files;
            r28[0] = r13;
            r19 = r6.branch;
            r28[1] = r19;
            r50 = r6.ahead;
            r65 = r6.behind;
            r42 = r6.refreshing;
            r23 = r6.onRefresh;
            r39 = r6.onOpenFile;
            r38 = r6.onToggleStage;
            r37 = r6.onDiscard;
            r25 = r6.onStageAll;
            r24 = r6.onUnstageAll;
            r7 = r6.onCommit;
            r28[2] = r7;
            r58 = r6.committing;
            r28[3] = r58;
            r56 = r6.onPush;
            r28[4] = r56;
            r55 = r6.pushing;
            r48 = r6.switching;
            r28[5] = r48;
            r61 = r6.onGenerateMessage;
            r28[6] = r61;
            r57 = r6.generating;
            r28[7] = r57;
            r7 = r6.aiModel;
            r28[8] = r7;
            r51 = r6.aiModelLabel;
            r33 = r6.aiModels;
            r28[9] = r33;
            r29 = r6.aiModelsError;
            r7 = r6.onOpenAiModels;
            r28[10] = r7;
            r7 = r6.onPickAiModel;
            r28[11] = r7;
            r34 = r6.branches;
            r28[12] = r34;
            r6 = r6.onCheckout;
            r28[13] = r6;
            r2 = void 0;
            r28[14] = r2;
            r28[15] = r2;
            r28[16] = r2;
            r28[17] = r2;
            r28[18] = r2;
            r28[19] = r2;
            r28[20] = r2;
            r28[21] = r2;
            r28[22] = r2;
            r28[23] = r2;
            r28[24] = r2;
            r28[25] = r2;
            r28[26] = r2;
            r28[27] = r2;
            r28[28] = r2;
            r15 = r16[0];
            r14 = r16[1];
            r6 = r14[9];
            r6 = Reflect.apply(r15, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r32 = r6.colors;
            r28[14] = r32;
            r6 = r14[10];
            r6 = Reflect.apply(r15, r2, [r6]);
            r6 = r6.useT;
            r36 = Reflect.apply(r6, r2, []);
            r28[15] = r36;
            r6 = r16[3];
            r8 = r6.useState;
            r7 = "";
            r9 = Reflect.apply(r8, r2, [r7]);
            r8 = r9;
            r7 = H.begin(r8);
            r9 = r8;
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r10 = r7;
            r4 = r10 === r2;
            r45 = void 0;
            if (r4) { block = 386; continue; }
            r45 = r9;
          case 386:
            r28[16] = r45;
            r44 = void 0;
            if (r4) { block = 420; continue; }
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r9 = r7;
            r3 = r9 === r2;
            r44 = void 0;
            r4 = r3;
            if (r3) { block = 420; continue; }
            r44 = r8;
            r4 = r3;
          case 420:
            r28[17] = r44;
            if (r4) { block = 430; continue; }
            H.close(r7, false);
          case 430:
            r7 = r6.useState;
            r4 = null;
            r8 = Reflect.apply(r7, r2, [r4]);
            r9 = r8;
            r7 = H.begin(r9);
            r8 = r9;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r10 = r7;
            r3 = r10 === r2;
            r31 = void 0;
            if (r3) { block = 470; continue; }
            r31 = r8;
          case 470:
            r28[18] = r31;
            r8 = void 0;
            if (r3) { block = 504; continue; }
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r10 = r7;
            r5 = r10 === r2;
            r8 = void 0;
            r3 = r5;
            if (r5) { block = 504; continue; }
            r8 = r9;
            r3 = r5;
          case 504:
            r28[19] = r8;
            if (r3) { block = 514; continue; }
            H.close(r7, false);
          case 514:
            r7 = r14[11];
            r7 = Reflect.apply(r15, r2, [r7]);
            r8 = r7.useScreenFadeShadowOff;
            r7 = r16[12];
            r20 = Reflect.apply(r8, r2, [r7]);
            r7 = r6.useState;
            r8 = Reflect.apply(r7, r2, [r4]);
            r9 = r8;
            r7 = H.begin(r9);
            r8 = r9;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r10 = r7;
            r3 = r10 === r2;
            r21 = void 0;
            if (r3) { block = 576; continue; }
            r21 = r8;
          case 576:
            r8 = void 0;
            if (r3) { block = 606; continue; }
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r10 = r7;
            r5 = r10 === r2;
            r8 = void 0;
            r3 = r5;
            if (r5) { block = 606; continue; }
            r8 = r9;
            r3 = r5;
          case 606:
            r28[20] = r8;
            if (r3) { block = 616; continue; }
            H.close(r7, false);
          case 616:
            r7 = r6.useRef;
            r26 = Reflect.apply(r7, r2, [r4]);
            r28[21] = r26;
            r7 = r6.useRef;
            r59 = Reflect.apply(r7, r2, [r4]);
            r28[22] = r59;
            r7 = r6.useRef;
            r9 = Reflect.apply(r7, r2, [r4]);
            r28[23] = r9;
            r7 = make27068(r28);
            r28[24] = r7;
            r18 = make27069(r28);
            r28[25] = r18;
            r7 = make27070(r28);
            r28[26] = r7;
            r10 = r6.useEffect;
            r8 = [];
            r8[0] = r31;
            r7 = make27071(r28);
            r7 = Reflect.apply(r10, r2, [r7, r8]);
            r8 = r6.useMemo;
            r7 = [];
            r7[0] = r13;
            r6 = make27072(r28);
            r41 = Reflect.apply(r8, r2, [r6, r7]);
            r68 = r41.unstaged;
            r40 = [];
            r0 = 0;
            r69 = r40;
            r67 = 0;
            r67 = H.append(r69, r68, r67);
            r68 = r41.untracked;
            r69 = r40;
            r1 = H.append(r69, r68, r67);
            r6 = r45.trim;
            r6 = Reflect.apply(r6, r45, []);
            r6 = r6.length;
            r3 = r6 > r0;
            if (!r3) { block = 797; continue; }
            r6 = r13.length;
            r3 = r6 > r0;
          case 797:
            r28[27] = r3;
            r49 = H.scope(r28);
            r49[0] = r2;
            r7 = r16[2];
            r8 = r7.default;
            r6 = make34057(r49);
            r6 = Reflect.apply(r8, r2, [r6]);
            r49[0] = r6;
            r6 = H.scope(r28);
            r6[0] = r2;
            r8 = r7.default;
            r7 = make34059(r6);
            r7 = Reflect.apply(r8, r2, [r7]);
            r6[0] = r7;
            r6 = make34060(r6);
            r28[28] = r6;
            r27 = r16[8];
            r8 = r27.jsxs;
            r35 = r16[4];
            r7 = r35.View;
            r6 = {ref: null, style: null, children: null};
            r6.ref = r9;
            r30 = r16[13];
            r9 = r30.root;
            r6.style = r9;
            r11 = r27.jsxs;
            r10 = r35.ScrollView;
            r9 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", refreshControl: null, children: null};
            r12 = r30.content;
            r9.contentContainerStyle = r12;
            r22 = r27.jsx;
            r17 = r35.RefreshControl;
            r12 = {refreshing: null, onRefresh: null, tintColor: null, colors: null};
            r12.refreshing = r42;
            r12.onRefresh = r23;
            r23 = r32.textSecondary;
            r12.tintColor = r23;
            r42 = r32.textSecondary;
            r23 = [];
            r23[0] = r42;
            r12.colors = r23;
            r12 = Reflect.apply(r22, r2, [r17, r12]);
            r9.refreshControl = r12;
            r22 = r27.jsxs;
            r17 = r35.View;
            r12 = {style: null, children: null};
            r42 = r30.composer;
            r23 = [];
            r23[0] = r42;
            r42 = {borderBottomColor: null};
            r43 = r32.border;
            r42.borderBottomColor = r43;
            r23[1] = r42;
            r12.style = r23;
            r43 = r27.jsx;
            r23 = r16[6];
            r42 = r23.default;
            r23 = {value: null, onChangeText: null, multiline: true, placeholder: null, placeholderTextColor: null, style: null, accessibilityLabel: null};
            r23.value = r45;
            r23.onChangeText = r44;
            r44 = "git.composer.placeholder";
            r45 = Reflect.apply(r36, r2, [r44]);
            r23.placeholder = r45;
            r45 = r32.placeholder;
            r23.placeholderTextColor = r45;
            r46 = r30.input;
            r45 = [];
            r45[0] = r46;
            r46 = {color: null, backgroundColor: null, borderColor: null};
            r47 = r32.text;
            r46.color = r47;
            r47 = r32.inputBg;
            r46.backgroundColor = r47;
            r47 = r32.border;
            r46.borderColor = r47;
            r45[1] = r46;
            r23.style = r45;
            r44 = Reflect.apply(r36, r2, [r44]);
            r23.accessibilityLabel = r44;
            r42 = Reflect.apply(r43, r2, [r42, r23]);
            r23 = [];
            r23[0] = r42;
            r44 = r27.jsxs;
            r43 = r35.View;
            r42 = {style: null, children: null};
            r45 = r30.composerMeta;
            r42.style = r45;
            r47 = r27.jsxs;
            r46 = r35.Pressable;
            r45 = {ref: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, style: null, children: null};
            r45.ref = r26;
            r52 = {branch: null};
            r52.branch = r19;
            r26 = "git.composer.branchA11y";
            r26 = Reflect.apply(r36, r2, [r26, r52]);
            r45.accessibilityLabel = r26;
            r26 = {disabled: null};
            r54 = globalThis;
            r52 = H.globalValue("Boolean");
            r52 = Reflect.apply(r52, r2, [r48]);
            r26.disabled = r52;
            r45.accessibilityState = r26;
            r26 = H.globalValue("Boolean");
            r26 = Reflect.apply(r26, r2, [r48]);
            r45.disabled = r26;
            r26 = make27073(r28);
            r45.onPress = r26;
            r26 = make27074(r28);
            r45.style = r26;
            r52 = r27.jsx;
            r26 = r14[13];
            r26 = Reflect.apply(r15, r2, [r26]);
            r48 = r26.IconBranchOutline16;
            r26 = {size: 13, color: null};
            r53 = r32.accent;
            r26.color = r53;
            r26 = Reflect.apply(r52, r2, [r48, r26]);
            r48 = [];
            r48[0] = r26;
            r60 = r27.jsx;
            r26 = r16[7];
            r53 = r26.default;
            r52 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r63 = r30.branchName;
            r62 = [];
            r62[0] = r63;
            r63 = {color: null};
            r64 = r32.text;
            r63.color = r64;
            r62[1] = r63;
            r52.style = r62;
            r52.children = r19;
            r52 = Reflect.apply(r60, r2, [r53, r52]);
            r48[1] = r52;
            r52 = null;
            if (!r50) { block = 1557; continue; }
            r62 = r27.jsx;
            r60 = r26.default;
            r53 = {style: null, children: null};
            r64 = r30.aheadBehind;
            r63 = [];
            r63[0] = r64;
            r64 = {color: null};
            r66 = r32.textMuted;
            r64.color = r66;
            r63[1] = r64;
            r53.style = r63;
            r63 = H.globalValue("HermesInternal");
            r64 = r63.concat;
            r63 = "↑";
            r63 = Reflect.apply(r64, r63, [r50]);
            r53.children = r63;
            r52 = Reflect.apply(r62, r2, [r60, r53]);
          case 1557:
            r48[2] = r52;
            r52 = null;
            if (!r65) { block = 1651; continue; }
            r62 = r27.jsx;
            r60 = r26.default;
            r53 = {style: null, children: null};
            r64 = r30.aheadBehind;
            r63 = [];
            r63[0] = r64;
            r64 = {color: null};
            r66 = r32.textMuted;
            r64.color = r66;
            r63[1] = r64;
            r53.style = r63;
            r63 = H.globalValue("HermesInternal");
            r64 = r63.concat;
            r63 = "↓";
            r63 = Reflect.apply(r64, r63, [r65]);
            r53.children = r63;
            r52 = Reflect.apply(r62, r2, [r60, r53]);
          case 1651:
            r48[3] = r52;
            r45.children = r48;
            r46 = Reflect.apply(r47, r2, [r46, r45]);
            r45 = [];
            r45[0] = r46;
            r48 = r27.jsx;
            r47 = r35.View;
            r46 = {style: null};
            r52 = r30.composerSpacer;
            r46.style = r52;
            r46 = Reflect.apply(r48, r2, [r47, r46]);
            r45[1] = r46;
            r48 = r27.jsxs;
            r47 = r35.View;
            r46 = {style: null, children: null};
            r53 = r30.aiButton;
            r52 = [];
            r52[0] = r53;
            r53 = {backgroundColor: null};
            r60 = r32.innerBlockBg;
            r53.backgroundColor = r60;
            r52[1] = r53;
            r46.style = r52;
            r53 = r27.jsx;
            r52 = r35.Pressable;
            if (r51) { block = 1787; continue; }
            r60 = "git.ai.writeA11yDefault";
            r60 = Reflect.apply(r36, r2, [r60]);
            block = 1807; continue;
          case 1787:
            r62 = {model: null};
            r62.model = r51;
            r51 = "git.ai.writeA11y";
            r60 = Reflect.apply(r36, r2, [r51, r62]);
          case 1807:
            r51 = {accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, hitSlop: 4, onPress: null, style: null, children: null};
            r51.accessibilityLabel = r60;
            r62 = !r61;
            if (!r61) { block = 1838; continue; }
            r60 = H.globalValue("Boolean");
            r62 = Reflect.apply(r60, r2, [r57]);
          case 1838:
            r60 = {disabled: null, busy: null};
            r60.disabled = r62;
            r62 = H.globalValue("Boolean");
            r62 = Reflect.apply(r62, r2, [r57]);
            r60.busy = r62;
            r51.accessibilityState = r60;
            r60 = !r61;
            if (!r61) { block = 1884; continue; }
            r61 = H.globalValue("Boolean");
            r60 = Reflect.apply(r61, r2, [r57]);
          case 1884:
            r51.disabled = r60;
            r60 = make27075(r28);
            r51.onPress = r60;
            r60 = make27076(r16);
            r51.style = r60;
            r62 = r27.jsx;
            if (r57) { block = 1983; continue; }
            r60 = r26.default;
            r57 = {style: null, children: null};
            r63 = r30.generateText;
            r61 = [];
            r61[0] = r63;
            r63 = {color: null};
            r64 = r32.accent;
            r63.color = r64;
            r61[1] = r63;
            r57.style = r61;
            r61 = "git.ai.writeLabel";
            r61 = Reflect.apply(r36, r2, [r61]);
            r57.children = r61;
            r57 = Reflect.apply(r62, r2, [r60, r57]);
            block = 2014; continue;
          case 1983:
            r61 = r35.ActivityIndicator;
            r60 = {size: "small", color: null};
            r63 = r32.accent;
            r60.color = r63;
            r57 = Reflect.apply(r62, r2, [r61, r60]);
          case 2014:
            r51.children = r57;
            r52 = Reflect.apply(r53, r2, [r52, r51]);
            r51 = [];
            r51[0] = r52;
            r57 = r27.jsx;
            r53 = r35.Pressable;
            r52 = {ref: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 4, onPress: null, style: null, children: null};
            r52.ref = r59;
            r59 = "git.ai.chooseA11y";
            r59 = Reflect.apply(r36, r2, [r59]);
            r52.accessibilityLabel = r59;
            r59 = make27077(r28);
            r52.onPress = r59;
            r59 = make27078(r16);
            r52.style = r59;
            r61 = r27.jsx;
            r59 = r14[13];
            r59 = Reflect.apply(r15, r2, [r59]);
            r60 = r59.IconSlidersOutline16;
            r59 = {size: 14, color: null};
            r62 = r32.textSecondary;
            r59.color = r62;
            r59 = Reflect.apply(r61, r2, [r60, r59]);
            r52.children = r59;
            r52 = Reflect.apply(r57, r2, [r53, r52]);
            r51[1] = r52;
            r46.children = r51;
            r46 = Reflect.apply(r48, r2, [r47, r46]);
            r45[2] = r46;
            r48 = r27.jsxs;
            r47 = r35.View;
            r46 = {style: null, children: null};
            r51 = r30.submitGroup;
            r46.style = r51;
            r51 = r13.length;
            if (r51 > r0) { block = 2201; continue; }
            r51 = null;
            if (!(r50 === r0)) { block = 2281; continue; }
          case 2201:
            r57 = make34058(r49);
            r53 = r27.jsx;
            r49 = r14[14];
            r49 = Reflect.apply(r15, r2, [r49]);
            r52 = r49.GitPrimaryButton;
            r49 = {label: null, onPress: null, disabled: null, busy: null};
            r59 = "git.action.commit";
            r59 = Reflect.apply(r36, r2, [r59]);
            r49.label = r59;
            r49.onPress = r57;
            r3 = !r3;
            r49.disabled = r3;
            r57 = H.globalValue("Boolean");
            r57 = Reflect.apply(r57, r2, [r58]);
            r49.busy = r57;
            r51 = Reflect.apply(r53, r2, [r52, r49]);
          case 2281:
            r49 = [];
            r49[0] = r51;
            r3 = r50 > r0;
            r50 = null;
            if (!r3) { block = 2378; continue; }
            r53 = r27.jsx;
            r51 = r14[14];
            r51 = Reflect.apply(r15, r2, [r51]);
            r52 = r51.GitPrimaryButton;
            r51 = {label: null, onPress: null, disabled: null, busy: null};
            r57 = "git.action.push";
            r57 = Reflect.apply(r36, r2, [r57]);
            r51.label = r57;
            r57 = make27079(r28);
            r51.onPress = r57;
            r3 = !r56;
            r51.disabled = r3;
            r54 = H.globalValue("Boolean");
            r54 = Reflect.apply(r54, r2, [r55]);
            r51.busy = r54;
            r50 = Reflect.apply(r53, r2, [r52, r51]);
          case 2378:
            r49[1] = r50;
            r46.children = r49;
            r46 = Reflect.apply(r48, r2, [r47, r46]);
            r45[3] = r46;
            r42.children = r45;
            r42 = Reflect.apply(r44, r2, [r43, r42]);
            r23[1] = r42;
            r12.children = r23;
            r17 = Reflect.apply(r22, r2, [r17, r12]);
            r12 = [];
            r12[0] = r17;
            r23 = r27.jsx;
            r22 = r16[9];
            r17 = {staged: null, changed: null, onOpenFile: null, onToggleStage: null, onDiscard: null, onStageAll: null, onUnstageAll: null};
            r41 = r41.staged;
            r17.staged = r41;
            r17.changed = r40;
            r17.onOpenFile = r39;
            r17.onToggleStage = r38;
            r17.onDiscard = r37;
            r17.onStageAll = r25;
            r17.onUnstageAll = r24;
            r17 = Reflect.apply(r23, r2, [r22, r17]);
            r12[1] = r17;
            r17 = r13.length;
            r13 = null;
            if (!(r17 === r0)) { block = 2571; continue; }
            r17 = r27.jsx;
            r14 = r14[14];
            r14 = Reflect.apply(r15, r2, [r14]);
            r15 = r14.GitEmptyState;
            r14 = {title: null, hint: null};
            r22 = "git.empty.cleanTitle";
            r22 = Reflect.apply(r36, r2, [r22]);
            r14.title = r22;
            r22 = {branch: null};
            r22.branch = r19;
            r19 = "git.empty.cleanHint";
            r19 = Reflect.apply(r36, r2, [r19, r22]);
            r14.hint = r19;
            r13 = Reflect.apply(r17, r2, [r15, r14]);
          case 2571:
            r12[2] = r13;
            r9.children = r12;
            r10 = Reflect.apply(r11, r2, [r10, r9]);
            r9 = [];
            r9[0] = r10;
            r10 = null;
            if (!r31) { block = 3363; continue; }
            r13 = r27.jsxs;
            r12 = r35.View;
            r11 = {style: null, children: null};
            r14 = r35.StyleSheet;
            r14 = r14.absoluteFill;
            r11.style = r14;
            r17 = r27.jsx;
            r15 = r35.Pressable;
            r14 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null};
            r19 = r35.StyleSheet;
            r19 = r19.absoluteFill;
            r14.style = r19;
            r14.onPress = r18;
            r18 = "branch";
            r3 = r31 === r18;
            if (r3) { block = 2693; continue; }
            r18 = "git.menu.closeModel";
            r18 = Reflect.apply(r36, r2, [r18]);
            block = 2702; continue;
          case 2693:
            r19 = "git.menu.closeBranch";
            r18 = Reflect.apply(r36, r2, [r19]);
          case 2702:
            r14.accessibilityLabel = r18;
            r15 = Reflect.apply(r17, r2, [r15, r14]);
            r14 = [];
            r14[0] = r15;
            r15 = null;
            if (!r21) { block = 3349; continue; }
            r18 = r27.jsxs;
            r16 = r16[5];
            r16 = r16.default;
            r17 = r16.View;
            r16 = {style: null, children: null};
            r22 = r30.menu;
            r19 = [];
            r19[0] = r22;
            r19[1] = r21;
            r21 = {backgroundColor: null};
            r22 = r32.menuBg;
            r21.backgroundColor = r22;
            r19[2] = r21;
            r19[3] = r20;
            r16.style = r19;
            r21 = r27.jsx;
            r20 = r26.default;
            r19 = {style: null, children: null};
            r23 = r30.menuTitle;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r32.textMuted;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            if (r3) { block = 2866; continue; }
            r22 = "git.menu.modelTitle";
            r22 = Reflect.apply(r36, r2, [r22]);
            block = 2875; continue;
          case 2866:
            r23 = "git.menu.branchTitle";
            r22 = Reflect.apply(r36, r2, [r23]);
          case 2875:
            r19.children = r22;
            r20 = Reflect.apply(r21, r2, [r20, r19]);
            r19 = [];
            r19[0] = r20;
            r22 = r27.jsxs;
            r21 = r35.ScrollView;
            r20 = {style: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
            r23 = r30.menuList;
            r20.style = r23;
            r24 = null;
            if (!r3) { block = 2959; continue; }
            r25 = r34.filter;
            r23 = make27080(r2);
            r34 = Reflect.apply(r25, r34, [r23]);
            r25 = r34.map;
            r23 = make27081(r28);
            r24 = Reflect.apply(r25, r34, [r23]);
          case 2959:
            r23 = [];
            r23[0] = r24;
            r25 = "ai";
            r24 = null;
            if (!(r31 === r25)) { block = 3321; continue; }
            if (r29) { block = 3255; continue; }
            if (r33) { block = 3152; continue; }
            r34 = r27.jsxs;
            r31 = r35.View;
            r25 = {style: null, children: null};
            r37 = r30.menuLoading;
            r25.style = r37;
            r38 = r27.jsx;
            r37 = r35.ActivityIndicator;
            r35 = {size: "small", color: null};
            r39 = r32.textMuted;
            r35.color = r39;
            r37 = Reflect.apply(r38, r2, [r37, r35]);
            r35 = [];
            r35[0] = r37;
            r39 = r27.jsx;
            r38 = r26.default;
            r37 = {style: null, children: null};
            r41 = r30.menuHint;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r32.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r37.style = r40;
            r40 = "git.menu.loadingModels";
            r40 = Reflect.apply(r36, r2, [r40]);
            r37.children = r40;
            r37 = Reflect.apply(r39, r2, [r38, r37]);
            r35[1] = r37;
            r25.children = r35;
            r25 = Reflect.apply(r34, r2, [r31, r25]);
            block = 3253; continue;
          case 3152:
            r31 = r33.length;
            if (r31 === r0) { block = 3178; continue; }
            r31 = r33.map;
            r28 = make27082(r28);
            r28 = Reflect.apply(r31, r33, [r28]);
            block = 3250; continue;
          case 3178:
            r34 = r27.jsx;
            r33 = r26.default;
            r31 = {style: null, children: null};
            r37 = r30.menuHint;
            r35 = [];
            r35[0] = r37;
            r37 = {color: null};
            r38 = r32.textMuted;
            r37.color = r38;
            r35[1] = r37;
            r31.style = r35;
            r35 = "git.menu.noModels";
            r35 = Reflect.apply(r36, r2, [r35]);
            r31.children = r35;
            r28 = Reflect.apply(r34, r2, [r33, r31]);
          case 3250:
            r25 = r28;
          case 3253:
            block = 3318; continue;
          case 3255:
            r28 = r27.jsx;
            r27 = r26.default;
            r26 = {style: null, children: null};
            r31 = r30.menuHint;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r32.error;
            r31.color = r32;
            r30[1] = r31;
            r26.style = r30;
            r26.children = r29;
            r25 = Reflect.apply(r28, r2, [r27, r26]);
          case 3318:
            r24 = r25;
          case 3321:
            r23[1] = r24;
            r20.children = r23;
            r20 = Reflect.apply(r22, r2, [r21, r20]);
            r19[1] = r20;
            r16.children = r19;
            r15 = Reflect.apply(r18, r2, [r17, r16]);
          case 3349:
            r14[1] = r15;
            r11.children = r14;
            r10 = Reflect.apply(r13, r2, [r12, r11]);
          case 3363:
            r9[1] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r2, [r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F16523 · IconAction
  function make16523(env) {
    return H.capture(function IconAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r9 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r4 = r5[16];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 9;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r9.label;
            r8 = r9.icon;
            r10 = r9.onPress;
            r2[0] = r10;
            r5 = r5[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r9 = r5.colors;
            r2[1] = r9;
            r5 = r4[0];
            if (!(r5 === r10)) { block = 101; continue; }
            r6 = r4[1];
            block = 122; continue;
          case 101:
            r5 = make27083(r2);
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r5;
            r6 = r5;
          case 122:
            r5 = r4[2];
            if (!(r5 === r9)) { block = 136; continue; }
            r5 = r4[3];
            block = 158; continue;
          case 136:
            r2 = make27084(r2);
            r0 = 2;
            r4[r0] = r9;
            r0 = 3;
            r4[r0] = r2;
            r5 = r2;
          case 158:
            r2 = r4[4];
            if (!(r2 === r8)) { block = 196; continue; }
            r2 = r4[5];
            if (!(r2 === r7)) { block = 196; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 196; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 196; continue; }
            r2 = r4[8];
            block = 284; continue;
          case 196:
            r9 = r3[8];
            r10 = r9.jsx;
            r3 = r3[4];
            r9 = r3.Pressable;
            r3 = {hitSlop: 6, accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
            r3.accessibilityLabel = r7;
            r3.onPress = r6;
            r3.style = r5;
            r3.children = r8;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 284:
            return r2;
        }
      }
    }, env);
  }

  // F16524 · ChangeGroupsMemo
  function make16524(env) {
    return H.capture(function ChangeGroupsMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r17 = H.scope(env);
            r2 = arg1;
            r21 = r3[0];
            r20 = r3[1];
            r4 = r20[16];
            r1 = void 0;
            r4 = Reflect.apply(r21, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.staged;
            r12 = r2.changed;
            r10 = r2.onOpenFile;
            r17[0] = r10;
            r8 = r2.onToggleStage;
            r17[1] = r8;
            r11 = r2.onDiscard;
            r17[2] = r11;
            r9 = r2.onStageAll;
            r13 = r2.onUnstageAll;
            r2 = r20[10];
            r2 = Reflect.apply(r21, r1, [r2]);
            r2 = r2.useT;
            r7 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r11)) { block = 170; continue; }
            r2 = r4[1];
            if (!(r2 === r10)) { block = 170; continue; }
            r2 = r4[2];
            if (!(r2 === r8)) { block = 170; continue; }
            r2 = r4[3];
            if (!(r2 === r13)) { block = 170; continue; }
            r2 = r4[4];
            if (!(r2 === r5)) { block = 170; continue; }
            r2 = r4[5];
            if (!(r2 === r7)) { block = 170; continue; }
            r6 = r4[6];
            block = 402; continue;
          case 170:
            r14 = r5.length;
            r2 = null;
            if (!r14) { block = 351; continue; }
            r23 = r3[8];
            r16 = r23.jsxs;
            r15 = r23.Fragment;
            r14 = {children: null};
            r22 = r23.jsx;
            r18 = r20[14];
            r18 = Reflect.apply(r21, r1, [r18]);
            r19 = r18.GitSectionHeader;
            r18 = {title: null, count: null, action: null};
            r24 = "git.section.staged";
            r24 = Reflect.apply(r7, r1, [r24]);
            r18.title = r24;
            r24 = r5.length;
            r18.count = r24;
            r25 = r23.jsx;
            r23 = r20[14];
            r23 = Reflect.apply(r21, r1, [r23]);
            r24 = r23.GitTextAction;
            r23 = {label: null, onPress: null};
            r26 = "git.action.unstageAll";
            r26 = Reflect.apply(r7, r1, [r26]);
            r23.label = r26;
            r23.onPress = r13;
            r23 = Reflect.apply(r25, r1, [r24, r23]);
            r18.action = r23;
            r19 = Reflect.apply(r22, r1, [r19, r18]);
            r18 = [];
            r18[0] = r19;
            r22 = r5.map;
            r19 = make27085(r17);
            r19 = Reflect.apply(r22, r5, [r19]);
            r18[1] = r19;
            r14.children = r18;
            r2 = Reflect.apply(r16, r1, [r15, r14]);
          case 351:
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r10;
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r13;
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r2;
            r6 = r2;
          case 402:
            r2 = r4[7];
            if (!(r2 === r12)) { block = 459; continue; }
            r2 = r4[8];
            if (!(r2 === r11)) { block = 459; continue; }
            r2 = r4[9];
            if (!(r2 === r10)) { block = 459; continue; }
            r2 = r4[10];
            if (!(r2 === r9)) { block = 459; continue; }
            r2 = r4[11];
            if (!(r2 === r8)) { block = 459; continue; }
            r2 = r4[12];
            if (!(r2 === r7)) { block = 459; continue; }
            r5 = r4[13];
            block = 692; continue;
          case 459:
            r13 = r12.length;
            r2 = null;
            if (!r13) { block = 640; continue; }
            r22 = r3[8];
            r15 = r22.jsxs;
            r14 = r22.Fragment;
            r13 = {children: null};
            r19 = r22.jsx;
            r16 = r20[14];
            r16 = Reflect.apply(r21, r1, [r16]);
            r18 = r16.GitSectionHeader;
            r16 = {title: null, count: null, action: null};
            r23 = "git.section.changed";
            r23 = Reflect.apply(r7, r1, [r23]);
            r16.title = r23;
            r23 = r12.length;
            r16.count = r23;
            r22 = r22.jsx;
            r20 = r20[14];
            r20 = Reflect.apply(r21, r1, [r20]);
            r21 = r20.GitTextAction;
            r20 = {label: null, onPress: null};
            r23 = "git.action.stageAll";
            r23 = Reflect.apply(r7, r1, [r23]);
            r20.label = r23;
            r20.onPress = r9;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r16.action = r20;
            r18 = Reflect.apply(r19, r1, [r18, r16]);
            r16 = [];
            r16[0] = r18;
            r18 = r12.map;
            r17 = make27086(r17);
            r17 = Reflect.apply(r18, r12, [r17]);
            r16[1] = r17;
            r13.children = r16;
            r2 = Reflect.apply(r15, r1, [r14, r13]);
          case 640:
            r0 = 7;
            r4[r0] = r12;
            r0 = 8;
            r4[r0] = r11;
            r0 = 9;
            r4[r0] = r10;
            r0 = 10;
            r4[r0] = r9;
            r0 = 11;
            r4[r0] = r8;
            r0 = 12;
            r4[r0] = r7;
            r0 = 13;
            r4[r0] = r2;
            r5 = r2;
          case 692:
            r2 = r4[14];
            if (!(r2 === r6)) { block = 714; continue; }
            r2 = r4[15];
            if (!(r2 === r5)) { block = 714; continue; }
            r2 = r4[16];
            block = 780; continue;
          case 714:
            r3 = r3[8];
            r8 = r3.jsxs;
            r7 = r3.Fragment;
            r3 = {children: null};
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 14;
            r4[r0] = r6;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r3;
            r2 = r3;
          case 780:
            return r2;
        }
      }
    }, env);
  }

  // F16525 · ChangeRowMemo
  function make16525(env) {
    return H.capture(function ChangeRowMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r7 = arg1;
            r19 = r5[0];
            r12 = r5[1];
            r6 = r12[16];
            r2 = void 0;
            r6 = Reflect.apply(r19, r2, [r6]);
            r6 = r6.c;
            r0 = 61;
            r6 = Reflect.apply(r6, r2, [r0]);
            r17 = r7.file;
            r4[0] = r17;
            r8 = r7.onOpenFile;
            r4[1] = r8;
            r13 = r7.onToggleStage;
            r4[2] = r13;
            r15 = r7.onDiscard;
            r4[3] = r15;
            r7 = r12[9];
            r7 = Reflect.apply(r19, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r18 = r7.colors;
            r4[4] = r18;
            r7 = r12[10];
            r7 = Reflect.apply(r19, r2, [r7]);
            r7 = r7.useT;
            r20 = Reflect.apply(r7, r2, []);
            r16 = r17.stage;
            r9 = r6[0];
            r7 = r17.path;
            if (!(r9 === r7)) { block = 151; continue; }
            r14 = r6[1];
            block = 257; continue;
          case 151:
            r10 = r17.path;
            r9 = r10.lastIndexOf;
            r7 = "/";
            r11 = Reflect.apply(r9, r10, [r7]);
            r0 = 0;
            if (r11 < r0) { block = 221; continue; }
            r7 = {name: null, dir: null};
            r21 = r10.slice;
            r1 = 1;
            r9 = r11 + r1;
            r9 = Reflect.apply(r21, r10, [r9]);
            r7.name = r9;
            r9 = r10.slice;
            r9 = Reflect.apply(r9, r10, [r0, r11]);
            r7.dir = r9;
            block = 238; continue;
          case 221:
            r9 = {name: null, dir: ""};
            r9.name = r10;
            r7 = r9;
          case 238:
            r9 = r17.path;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r7;
            r14 = r7;
          case 257:
            r9 = r6[2];
            r7 = r17.oldPath;
            if (!(r9 === r7)) { block = 298; continue; }
            r9 = r6[3];
            r7 = r17.path;
            if (!(r9 === r7)) { block = 298; continue; }
            r7 = r6[4];
            if (!(r7 === r20)) { block = 298; continue; }
            r11 = r6[5];
            block = 411; continue;
          case 298:
            r7 = r17.oldPath;
            if (r7) { block = 334; continue; }
            r9 = {path: null};
            r7 = r17.path;
            r9.path = r7;
            r7 = "git.a11y.change";
            r7 = Reflect.apply(r20, r2, [r7, r9]);
            block = 369; continue;
          case 334:
            r10 = {from: null, to: null};
            r9 = r17.oldPath;
            r10.from = r9;
            r9 = r17.path;
            r10.to = r9;
            r9 = "git.a11y.renamedChange";
            r7 = Reflect.apply(r20, r2, [r9, r10]);
          case 369:
            r9 = r17.oldPath;
            r0 = 2;
            r6[r0] = r9;
            r9 = r17.path;
            r0 = 3;
            r6[r0] = r9;
            r0 = 4;
            r6[r0] = r20;
            r0 = 5;
            r6[r0] = r7;
            r11 = r7;
          case 411:
            r7 = r6[6];
            if (!(r7 === r17)) { block = 433; continue; }
            r7 = r6[7];
            if (!(r7 === r8)) { block = 433; continue; }
            r10 = r6[8];
            block = 462; continue;
          case 433:
            r7 = make27087(r4);
            r0 = 6;
            r6[r0] = r17;
            r0 = 7;
            r6[r0] = r8;
            r0 = 8;
            r6[r0] = r7;
            r10 = r7;
          case 462:
            r8 = r6[9];
            r7 = r18.border;
            if (!(r8 === r7)) { block = 494; continue; }
            r8 = r6[10];
            r7 = r18.surface;
            if (!(r8 === r7)) { block = 494; continue; }
            r9 = r6[11];
            block = 533; continue;
          case 494:
            r7 = make27088(r4);
            r8 = r18.border;
            r0 = 9;
            r6[r0] = r8;
            r8 = r18.surface;
            r0 = 10;
            r6[r0] = r8;
            r0 = 11;
            r6[r0] = r7;
            r9 = r7;
          case 533:
            r8 = r6[12];
            r7 = r17.status;
            if (!(r8 === r7)) { block = 552; continue; }
            r8 = r6[13];
            block = 619; continue;
          case 552:
            r7 = r5[8];
            r22 = r7.jsx;
            r7 = r12[14];
            r7 = Reflect.apply(r19, r2, [r7]);
            r21 = r7.GitStatusBadge;
            r7 = {status: null};
            r23 = r17.status;
            r7.status = r23;
            r7 = Reflect.apply(r22, r2, [r21, r7]);
            r21 = r17.status;
            r0 = 12;
            r6[r0] = r21;
            r0 = 13;
            r6[r0] = r7;
            r8 = r7;
          case 619:
            r21 = r6[14];
            r7 = r18.text;
            if (!(r21 === r7)) { block = 638; continue; }
            r21 = r6[15];
            block = 696; continue;
          case 638:
            r7 = r5[13];
            r22 = r7.name;
            r7 = [];
            r7[0] = r22;
            r22 = {color: null};
            r23 = r18.text;
            r22.color = r23;
            r7[1] = r22;
            r22 = r18.text;
            r0 = 14;
            r6[r0] = r22;
            r0 = 15;
            r6[r0] = r7;
            r21 = r7;
          case 696:
            r7 = r6[16];
            if (!(r7 === r21)) { block = 723; continue; }
            r22 = r6[17];
            r7 = r14.name;
            if (!(r22 === r7)) { block = 723; continue; }
            r22 = r6[18];
            block = 795; continue;
          case 723:
            r7 = r5[8];
            r24 = r7.jsx;
            r7 = r5[7];
            r23 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r21;
            r25 = r14.name;
            r7.children = r25;
            r7 = Reflect.apply(r24, r2, [r23, r7]);
            r0 = 16;
            r6[r0] = r21;
            r21 = r14.name;
            r0 = 17;
            r6[r0] = r21;
            r0 = 18;
            r6[r0] = r7;
            r22 = r7;
          case 795:
            r21 = r6[19];
            r7 = r18.textMuted;
            if (!(r21 === r7)) { block = 831; continue; }
            r21 = r6[20];
            r7 = r14.dir;
            if (!(r21 === r7)) { block = 831; continue; }
            r21 = r6[21];
            block = 982; continue;
          case 831:
            r23 = r14.dir;
            r7 = null;
            if (!r23) { block = 947; continue; }
            r23 = r5[8];
            r25 = r23.jsx;
            r23 = r5[7];
            r24 = r23.default;
            r23 = {style: null, children: null};
            r26 = r5[13];
            r27 = r26.dir;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r18.textMuted;
            r27.color = r28;
            r26[1] = r27;
            r23.style = r26;
            r28 = r14.dir;
            r26 = globalThis;
            r26 = H.globalValue("HermesInternal");
            r27 = r26.concat;
            r26 = "  ";
            r26 = Reflect.apply(r27, r26, [r28]);
            r23.children = r26;
            r7 = Reflect.apply(r25, r2, [r24, r23]);
          case 947:
            r23 = r18.textMuted;
            r0 = 19;
            r6[r0] = r23;
            r14 = r14.dir;
            r0 = 20;
            r6[r0] = r14;
            r0 = 21;
            r6[r0] = r7;
            r21 = r7;
          case 982:
            r7 = r6[22];
            if (!(r7 === r22)) { block = 1004; continue; }
            r7 = r6[23];
            if (!(r7 === r21)) { block = 1004; continue; }
            r7 = r6[24];
            block = 1092; continue;
          case 1004:
            r14 = r5[8];
            r24 = r14.jsxs;
            r14 = r5[7];
            r23 = r14.default;
            r14 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r25 = r5[13];
            r25 = r25.nameLine;
            r14.style = r25;
            r25 = [];
            r25[0] = r22;
            r25[1] = r21;
            r14.children = r25;
            r14 = Reflect.apply(r24, r2, [r23, r14]);
            r0 = 22;
            r6[r0] = r22;
            r0 = 23;
            r6[r0] = r21;
            r0 = 24;
            r6[r0] = r14;
            r7 = r14;
          case 1092:
            r21 = r6[25];
            r14 = r17.path;
            if (!(r21 === r14)) { block = 1119; continue; }
            r14 = r6[26];
            if (!(r14 === r20)) { block = 1119; continue; }
            r23 = r6[27];
            block = 1173; continue;
          case 1119:
            r21 = {path: null};
            r14 = r17.path;
            r21.path = r14;
            r14 = "git.a11y.discardPath";
            r14 = Reflect.apply(r20, r2, [r14, r21]);
            r21 = r17.path;
            r0 = 25;
            r6[r0] = r21;
            r0 = 26;
            r6[r0] = r20;
            r0 = 27;
            r6[r0] = r14;
            r23 = r14;
          case 1173:
            r21 = r6[28];
            r14 = r18.textSecondary;
            if (!(r21 === r14)) { block = 1192; continue; }
            r22 = r6[29];
            block = 1263; continue;
          case 1192:
            r14 = r5[8];
            r24 = r14.jsx;
            r14 = r12[13];
            r14 = Reflect.apply(r19, r2, [r14]);
            r21 = r14.IconUndoOutline16;
            r14 = {size: 15, color: null};
            r25 = r18.textSecondary;
            r14.color = r25;
            r14 = Reflect.apply(r24, r2, [r21, r14]);
            r21 = r18.textSecondary;
            r0 = 28;
            r6[r0] = r21;
            r0 = 29;
            r6[r0] = r14;
            r22 = r14;
          case 1263:
            r14 = r6[30];
            if (!(r14 === r17)) { block = 1285; continue; }
            r14 = r6[31];
            if (!(r14 === r15)) { block = 1285; continue; }
            r21 = r6[32];
            block = 1314; continue;
          case 1285:
            r14 = make27089(r4);
            r0 = 30;
            r6[r0] = r17;
            r0 = 31;
            r6[r0] = r15;
            r0 = 32;
            r6[r0] = r14;
            r21 = r14;
          case 1314:
            r14 = r6[33];
            if (!(r14 === r23)) { block = 1344; continue; }
            r14 = r6[34];
            if (!(r14 === r22)) { block = 1344; continue; }
            r14 = r6[35];
            if (!(r14 === r21)) { block = 1344; continue; }
            r14 = r6[36];
            block = 1416; continue;
          case 1344:
            r15 = r5[8];
            r25 = r15.jsx;
            r24 = r5[11];
            r15 = {label: null, icon: null, onPress: null};
            r15.label = r23;
            r15.icon = r22;
            r15.onPress = r21;
            r15 = Reflect.apply(r25, r2, [r24, r15]);
            r0 = 33;
            r6[r0] = r23;
            r0 = 34;
            r6[r0] = r22;
            r0 = 35;
            r6[r0] = r21;
            r0 = 36;
            r6[r0] = r15;
            r14 = r15;
          case 1416:
            r15 = "staged";
            r3 = r16 === r15;
            r16 = r6[37];
            r15 = r17.path;
            if (!(r16 === r15)) { block = 1459; continue; }
            r15 = r6[38];
            if (!(r15 === r3)) { block = 1459; continue; }
            r15 = r6[39];
            if (!(r15 === r20)) { block = 1459; continue; }
            r16 = r6[40];
            block = 1535; continue;
          case 1459:
            r22 = {path: null};
            r15 = r17.path;
            r22.path = r15;
            if (r3) { block = 1489; continue; }
            r15 = "git.a11y.stagePath";
            r15 = Reflect.apply(r20, r2, [r15, r22]);
            block = 1499; continue;
          case 1489:
            r21 = "git.a11y.unstagePath";
            r15 = Reflect.apply(r20, r2, [r21, r22]);
          case 1499:
            r21 = r17.path;
            r0 = 37;
            r6[r0] = r21;
            r0 = 38;
            r6[r0] = r3;
            r0 = 39;
            r6[r0] = r20;
            r0 = 40;
            r6[r0] = r15;
            r16 = r15;
          case 1535:
            r20 = r6[41];
            r15 = r18.accent;
            if (!(r20 === r15)) { block = 1562; continue; }
            r15 = r6[42];
            if (!(r15 === r3)) { block = 1562; continue; }
            r15 = r6[43];
            block = 1676; continue;
          case 1562:
            r20 = r5[8];
            r21 = r20.jsx;
            r12 = r12[13];
            r19 = Reflect.apply(r19, r2, [r12]);
            if (r3) { block = 1616; continue; }
            r20 = r19.IconStageOutline16;
            r12 = {size: 15, color: null};
            r22 = r18.accent;
            r12.color = r22;
            r12 = Reflect.apply(r21, r2, [r20, r12]);
            block = 1647; continue;
          case 1616:
            r20 = r19.IconUnstageOutline16;
            r19 = {size: 15, color: null};
            r22 = r18.accent;
            r19.color = r22;
            r12 = Reflect.apply(r21, r2, [r20, r19]);
          case 1647:
            r18 = r18.accent;
            r0 = 41;
            r6[r0] = r18;
            r0 = 42;
            r6[r0] = r3;
            r0 = 43;
            r6[r0] = r12;
            r15 = r12;
          case 1676:
            r12 = r6[44];
            if (!(r12 === r17)) { block = 1698; continue; }
            r12 = r6[45];
            if (!(r12 === r13)) { block = 1698; continue; }
            r12 = r6[46];
            block = 1727; continue;
          case 1698:
            r4 = make27090(r4);
            r0 = 44;
            r6[r0] = r17;
            r0 = 45;
            r6[r0] = r13;
            r0 = 46;
            r6[r0] = r4;
            r12 = r4;
          case 1727:
            r4 = r6[47];
            if (!(r4 === r16)) { block = 1757; continue; }
            r4 = r6[48];
            if (!(r4 === r15)) { block = 1757; continue; }
            r4 = r6[49];
            if (!(r4 === r12)) { block = 1757; continue; }
            r13 = r6[50];
            block = 1829; continue;
          case 1757:
            r4 = r5[8];
            r18 = r4.jsx;
            r17 = r5[11];
            r4 = {label: null, icon: null, onPress: null};
            r4.label = r16;
            r4.icon = r15;
            r4.onPress = r12;
            r4 = Reflect.apply(r18, r2, [r17, r4]);
            r0 = 47;
            r6[r0] = r16;
            r0 = 48;
            r6[r0] = r15;
            r0 = 49;
            r6[r0] = r12;
            r0 = 50;
            r6[r0] = r4;
            r13 = r4;
          case 1829:
            r4 = r6[51];
            if (!(r4 === r14)) { block = 1851; continue; }
            r4 = r6[52];
            if (!(r4 === r13)) { block = 1851; continue; }
            r12 = r6[53];
            block = 1935; continue;
          case 1851:
            r4 = r5[8];
            r16 = r4.jsxs;
            r4 = r5[4];
            r15 = r4.View;
            r4 = {style: null, children: null};
            r17 = r5[13];
            r17 = r17.rowActions;
            r4.style = r17;
            r17 = [];
            r17[0] = r14;
            r17[1] = r13;
            r4.children = r17;
            r4 = Reflect.apply(r16, r2, [r15, r4]);
            r0 = 51;
            r6[r0] = r14;
            r0 = 52;
            r6[r0] = r13;
            r0 = 53;
            r6[r0] = r4;
            r12 = r4;
          case 1935:
            r4 = r6[54];
            if (!(r4 === r12)) { block = 1989; continue; }
            r4 = r6[55];
            if (!(r4 === r11)) { block = 1989; continue; }
            r4 = r6[56];
            if (!(r4 === r10)) { block = 1989; continue; }
            r4 = r6[57];
            if (!(r4 === r9)) { block = 1989; continue; }
            r4 = r6[58];
            if (!(r4 === r8)) { block = 1989; continue; }
            r4 = r6[59];
            if (!(r4 === r7)) { block = 1989; continue; }
            r4 = r6[60];
            block = 2107; continue;
          case 1989:
            r13 = r5[8];
            r14 = r13.jsxs;
            r5 = r5[4];
            r13 = r5.Pressable;
            r5 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
            r5.accessibilityLabel = r11;
            r5.onPress = r10;
            r5.style = r9;
            r15 = [];
            r15[0] = r8;
            r15[1] = r7;
            r15[2] = r12;
            r5.children = r15;
            r5 = Reflect.apply(r14, r2, [r13, r5]);
            r0 = 54;
            r6[r0] = r12;
            r0 = 55;
            r6[r0] = r11;
            r0 = 56;
            r6[r0] = r10;
            r0 = 57;
            r6[r0] = r9;
            r0 = 58;
            r6[r0] = r8;
            r0 = 59;
            r6[r0] = r7;
            r0 = 60;
            r6[r0] = r5;
            r4 = r5;
          case 2107:
            return r4;
        }
      }
    }, env);
  }

  // F27068 · openMenu
  function make27068(env) {
    return H.capture(function openMenu(arg1) {
    }, env);
  }

  // F27069 · closeMenu
  function make27069(env) {
    return H.capture(function closeMenu() {
      const value = env[19];
      value(null);
      const value2 = env[20];
      value2(null);
      return void 0;
    }, env);
  }

  // F27070 · toggleMenu
  function make27070(env) {
    return H.capture(function toggleMenu(arg1) {
    }, env);
  }

  // F27071
  function make27071(env) {
    return H.capture(function fn27071() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[18];
      if (r4) {
        r1 = r2[24];
        if (!(typeof r1 === "function")) {
          r5 = "Trying to call a non-function";
          r1 = H.invalid(r5);
        }
        r1 = H.scope(env);
        r1[0] = r4;
        r3 = "branch";
        if (!(r4 === r3)) {
          r3 = r2[22];
          r3 = r3.current;
        } else {
          r2 = r2[21];
          r3 = r2.current;
        }
        r0 = null;
        if (!(r3 == r0)) {
          r2 = r3.measureInWindow;
          r1 = make34056(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27072
  function make27072(env) {
    return H.capture(function fn27072() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_gitChangeGroups = value4.gitChangeGroups;
      const value5 = env[0];
      return get_gitChangeGroups(value5);
    }, env);
  }

  // F27073 · onPress
  function make27073(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[26];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[18];
      r4 = "branch";
      if (!(r3 === r4)) {
        r3 = r2[19];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r4]);
      } else {
        r3 = r2[25];
        if (!(typeof r3 === "function")) {
          r5 = "Trying to call a non-function";
          r3 = H.invalid(r5);
        }
        r3 = r2[19];
        r1 = null;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
        r2 = r2[20];
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27074 · style
  function make27074(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[13];
      r5 = r3.branchChip;
      r1 = [];
      r1[0] = r5;
      r5 = {backgroundColor: null};
      r6 = r4[14];
      r6 = r6.innerBlockBg;
      r5.backgroundColor = r6;
      r1[1] = r5;
      if (r2) {
        r4 = r4[5];
        r2 = !r4;
      }
      if (r2) {
        r2 = r3.pressed;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F27075 · onPress
  function make27075(env) {
    return H.capture(function onPress() {
      const value = env[28];
      value();
      return void 0;
    }, env);
  }

  // F27076 · style
  function make27076(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[13];
      r3 = r2.aiMain;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F27077 · onPress
  function make27077(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[26];
            if (typeof r3 === "function") { block = 25; continue; }
            r5 = "Trying to call a non-function";
            r3 = H.invalid(r5);
          case 25:
            r3 = r2[18];
            r4 = "ai";
            if (r3 === r4) { block = 66; continue; }
            r3 = r2[19];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
            r3 = r2[10];
            r1 = null;
            if (r3 == r1) { block = 110; continue; }
            r3 = Reflect.apply(r3, r0, []);
            block = 110; continue;
          case 66:
            r3 = r2[25];
            if (typeof r3 === "function") { block = 88; continue; }
            r5 = "Trying to call a non-function";
            r3 = H.invalid(r5);
          case 88:
            r3 = r2[19];
            r1 = null;
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
            r2 = r2[20];
            r2 = Reflect.apply(r2, r0, [r1]);
          case 110:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F27078 · style
  function make27078(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[13];
      r3 = r2.aiGear;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F27079 · onPress
  function make27079(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = env;
      r1 = r1[4];
      if (r1) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27080
  function make27080(env) {
    return H.capture(function fn27080(arg1) {
      const get_remote = arg1.remote;
      return !get_remote;
    }, env);
  }

  // F27081
  function make27081(env) {
    return H.capture(function fn27081(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r7 = env;
      r10 = H.scope(env);
      r2 = arg1;
      r10[0] = r2;
      r4 = r2.name;
      r3 = r7[1];
      r1 = r4 === r3;
      r10[1] = r1;
      r8 = env.p;
      r9 = r8[8];
      r5 = r9.jsxs;
      r6 = r8[4];
      r4 = r6.Pressable;
      r3 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, disabled: null, onPress: null, style: null, children: null};
      r13 = {selected: null, disabled: null};
      r13.selected = r1;
      r11 = globalThis;
      r14 = H.globalValue("Boolean");
      r12 = r7[5];
      r0 = void 0;
      r14 = Reflect.apply(r14, r0, [r12]);
      r13.disabled = r14;
      r3.accessibilityState = r13;
      r16 = r7[15];
      r15 = {name: null};
      r13 = r2.name;
      r15.name = r13;
      if (!(r1)) {
        r13 = "git.menu.switchBranch";
        r13 = Reflect.apply(r16, r0, [r13, r15]);
      } else {
        r14 = "git.menu.currentBranch";
        r13 = Reflect.apply(r16, r0, [r14, r15]);
      }
      r3.accessibilityLabel = r13;
      r11 = H.globalValue("Boolean");
      r11 = Reflect.apply(r11, r0, [r12]);
      r3.disabled = r11;
      r10 = make34061(r10);
      r3.onPress = r10;
      r10 = make34062(r7);
      r3.style = r10;
      r12 = r9.jsx;
      r11 = r6.View;
      r6 = {style: null, children: null};
      r10 = r8[13];
      r13 = r10.optionGlyph;
      r6.style = r13;
      r13 = null;
      if (r1) {
        r16 = r9.jsx;
        r15 = r8[0];
        r14 = r8[1];
        r14 = r14[13];
        r14 = Reflect.apply(r15, r0, [r14]);
        r15 = r14.IconCheckOutline16;
        r14 = {size: 14, color: null};
        r17 = r7[14];
        r17 = r17.accent;
        r14.color = r17;
        r13 = Reflect.apply(r16, r0, [r15, r14]);
      }
      r6.children = r13;
      r11 = Reflect.apply(r12, r0, [r11, r6]);
      r6 = [];
      r6[0] = r11;
      r9 = r9.jsx;
      r8 = r8[7];
      r8 = r8.default;
      r11 = r10.optionName;
      r10 = [];
      r10[0] = r11;
      r7 = r7[14];
      if (!(r1)) {
        r12 = r7.text;
      } else {
        r12 = r7.accent;
      }
      r7 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r7.style = r10;
      r10 = r2.name;
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.name;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F27082
  function make27082(env) {
    return H.capture(function fn27082(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[8];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {children: null};
      const get_jsx = value.jsx;
      const value4 = get_p[7];
      const get_default = value4.default;
      const value5 = {style: null, numberOfLines: 1, children: null};
      const value6 = get_p[13];
      const get_menuGroup = value6.menuGroup;
      const value7 = [];
      value7[0] = get_menuGroup;
      const value8 = {color: null};
      const value9 = env[14];
      const get_textMuted = value9.textMuted;
      value8.color = get_textMuted;
      value7[1] = value8;
      value5.style = value7;
      const get_displayName = arg1.displayName;
      value5.children = get_displayName;
      const value10 = get_jsx(get_default, value5);
      const value11 = [];
      value11[0] = value10;
      const get_models = arg1.models;
      const get_map = get_models.map;
      const value12 = make34063(scope);
      const value13 = Reflect.apply(get_map, get_models, [value12]);
      value11[1] = value13;
      value3.children = value11;
      const get_provider = arg1.provider;
      return get_jsxs(get_View, value3, get_provider);
    }, env);
  }

  // F27083 · t1
  function make27083(env) {
    return H.capture(function t1(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      Reflect.apply(get_stopPropagation, arg1, []);
      const value = env[0];
      value();
      return void 0;
    }, env);
  }

  // F27084 · t2
  function make27084(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[13];
      r2 = r0.iconButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.border;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F27085
  function make27085(env) {
    return H.capture(function fn27085(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[10];
      const value3 = {file: null, onOpenFile: null, onToggleStage: null, onDiscard: null};
      value3.file = arg1;
      const value4 = env[0];
      value3.onOpenFile = value4;
      const value5 = env[1];
      value3.onToggleStage = value5;
      const value6 = env[2];
      value3.onDiscard = value6;
      const get_path = arg1.path;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "staged:", [get_path]);
      return get_jsx(value2, value3, value7);
    }, env);
  }

  // F27086
  function make27086(env) {
    return H.capture(function fn27086(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[10];
      const value3 = {file: null, onOpenFile: null, onToggleStage: null, onDiscard: null};
      value3.file = arg1;
      const value4 = env[0];
      value3.onOpenFile = value4;
      const value5 = env[1];
      value3.onToggleStage = value5;
      const value6 = env[2];
      value3.onDiscard = value6;
      const get_stage = arg1.stage;
      const get_path = arg1.path;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [get_stage, ":", get_path]);
      return get_jsx(value2, value3, value7);
    }, env);
  }

  // F27087 · t3
  function make27087(env) {
    return H.capture(function t3() {
      const value = env[1];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F27088 · t4
  function make27088(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[13];
      r2 = r0.row;
      r0 = [];
      r0[0] = r2;
      r2 = {borderTopColor: null};
      r3 = env;
      r3 = r3[4];
      r4 = r3.border;
      r2.borderTopColor = r4;
      r0[1] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F27089 · t12
  function make27089(env) {
    return H.capture(function t12() {
      const value = env[3];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F27090 · t16
  function make27090(env) {
    return H.capture(function t16() {
      const value = env[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34056
  function make34056(env) {
    return H.capture(function fn34056(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = arg2;
      r1[1] = r2;
      r2 = arg3;
      r1[2] = r2;
      r2 = arg4;
      r1[3] = r2;
      r2 = env.p;
      r2 = r2[23];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make37400(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34057
  function make34057(env) {
    return H.capture(function fn34057() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37401(scope));
    }, env);
  }

  // F34058 · submit
  function make34058(env) {
    return H.capture(function submit() {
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

  // F34059
  function make34059(env) {
    return H.capture(function fn34059() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37402(scope));
    }, env);
  }

  // F34060 · runGenerate
  function make34060(env) {
    return H.capture(function runGenerate() {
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

  // F34061 · onPress
  function make34061(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env.p;
      r2 = r3[25];
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r2 = env;
      r4 = r3[19];
      r0 = null;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[20];
      r4 = Reflect.apply(r4, r1, [r0]);
      r0 = r2[1];
      if (!(r0)) {
        r3 = r3[13];
        r2 = r2[0];
        r2 = r2.name;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F34062 · style
  function make34062(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r1 = r1[13];
      r3 = r1.menuOption;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r3 = r4[5];
        r2 = !r3;
      }
      if (r2) {
        r3 = {backgroundColor: null};
        r4 = r4[14];
        r4 = r4.surface;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F34063
  function make34063(env) {
    return H.capture(function fn34063(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r6 = env;
      r11 = H.scope(env);
      r2 = arg1;
      r11[0] = r2;
      r8 = env.p;
      r4 = r8[8];
      r1 = false;
      if (r4) {
        r3 = env.p.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.aiCommitModelKey;
        r4 = Reflect.apply(r3, r0, [r4]);
        r3 = r6[0];
        r10 = r3.provider;
        r9 = r2.id;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r5 = ":";
        r3 = "";
        r3 = Reflect.apply(r7, r3, [r10, r5, r9]);
        r1 = r4 === r3;
      }
      r9 = env.p.p;
      r10 = r9[8];
      r5 = r10.jsxs;
      r7 = r9[4];
      r4 = r7.Pressable;
      r3 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, onPress: null, style: null, children: null};
      r12 = {selected: null};
      r12.selected = r1;
      r3.accessibilityState = r12;
      r14 = r8[15];
      r13 = {name: null};
      r12 = r2.name;
      r13.name = r12;
      r12 = "git.menu.useModel";
      r0 = void 0;
      r12 = Reflect.apply(r14, r0, [r12, r13]);
      r3.accessibilityLabel = r12;
      r11 = make37403(r11);
      r3.onPress = r11;
      r11 = make37404(r8);
      r3.style = r11;
      r13 = r10.jsx;
      r12 = r7.View;
      r7 = {style: null, children: null};
      r11 = r9[13];
      r14 = r11.optionGlyph;
      r7.style = r14;
      r14 = null;
      if (r1) {
        r17 = r10.jsx;
        r16 = r9[0];
        r15 = r9[1];
        r15 = r15[13];
        r15 = Reflect.apply(r16, r0, [r15]);
        r16 = r15.IconCheckOutline16;
        r15 = {size: 14, color: null};
        r18 = r8[14];
        r18 = r18.accent;
        r15.color = r18;
        r14 = Reflect.apply(r17, r0, [r16, r15]);
      }
      r7.children = r14;
      r12 = Reflect.apply(r13, r0, [r12, r7]);
      r7 = [];
      r7[0] = r12;
      r10 = r10.jsx;
      r9 = r9[7];
      r9 = r9.default;
      r12 = r11.optionName;
      r11 = [];
      r11[0] = r12;
      r8 = r8[14];
      if (!(r1)) {
        r13 = r8.text;
      } else {
        r13 = r8.accent;
      }
      r8 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      r12 = {color: null};
      r12.color = r13;
      r11[1] = r12;
      r8.style = r11;
      r11 = r2.name;
      r8.children = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r7[1] = r8;
      r3.children = r7;
      r6 = r6[0];
      r9 = r6.provider;
      r8 = r2.id;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r7 = r2.concat;
      r6 = ":";
      r2 = "";
      r2 = Reflect.apply(r7, r2, [r9, r6, r8]);
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F37400
  function make37400(env) {
    return H.capture(function fn37400(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r9 = env;
      r17 = arg3;
      r6 = env.p;
      r7 = r6[0];
      r6 = "branch";
      if (!(r7 === r6)) {
        r8 = globalThis;
        r11 = H.globalValue("Math");
        r10 = r11.min;
        r12 = H.globalValue("Math");
        r8 = r12.max;
        r1 = 24;
        r2 = r17 - r1;
        r1 = 220;
        r8 = Reflect.apply(r8, r12, [r1, r2]);
        r1 = 300;
        r8 = Reflect.apply(r10, r11, [r1, r8]);
      } else {
        r10 = globalThis;
        r12 = H.globalValue("Math");
        r11 = r12.min;
        r14 = H.globalValue("Math");
        r13 = r14.max;
        r10 = r9[2];
        r1 = 180;
        r10 = Reflect.apply(r13, r14, [r1, r10]);
        r1 = 240;
        r8 = Reflect.apply(r11, r12, [r1, r10]);
      }
      r18 = arg1;
      r14 = arg2;
      r10 = globalThis;
      r13 = H.globalValue("Math");
      r12 = r13.max;
      r2 = 12;
      r1 = r2 - r18;
      r16 = H.globalValue("Math");
      r15 = r16.min;
      r11 = r9[0];
      r11 = r11 - r18;
      r17 = r17 - r8;
      r0 = r17 - r2;
      r11 = Reflect.apply(r15, r16, [r11, r0]);
      r11 = Reflect.apply(r12, r13, [r1, r11]);
      r12 = r9[1];
      r13 = r12 - r14;
      r9 = r9[3];
      r9 = r13 + r9;
      r1 = 6;
      r9 = r9 + r1;
      if (!(r7 === r6)) {
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r16 = H.globalValue("Math");
        r15 = r16.max;
        r13 = env.p.p;
        r18 = r13[9];
        if (!(r18)) {
          r18 = [];
        }
        r17 = r18.reduce;
        r0 = 0;
        r5 = void 0;
        r13 = make38557(r5);
        r13 = Reflect.apply(r17, r18, [r13, r0]);
        r0 = 1;
        r13 = Reflect.apply(r15, r16, [r0, r13]);
        r0 = 36;
        r3 = r13 * r0;
        r4 = 360;
        r0 = 34;
        r0 = r0 + r3;
        r13 = Reflect.apply(r6, r7, [r4, r0]);
      } else {
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r17 = H.globalValue("Math");
        r16 = r17.max;
        r15 = env.p.p;
        r19 = r15[12];
        r18 = r19.filter;
        r5 = void 0;
        r15 = make38556(r5);
        r15 = Reflect.apply(r18, r19, [r15]);
        r15 = r15.length;
        r0 = 1;
        r15 = Reflect.apply(r16, r17, [r0, r15]);
        r0 = 36;
        r3 = r15 * r0;
        r4 = 264;
        r0 = 34;
        r0 = r0 + r3;
        r13 = Reflect.apply(r6, r7, [r4, r0]);
      }
      r15 = arg4;
      r6 = env.p.p;
      r7 = r6[20];
      r6 = {left: null, top: null, width: null};
      r6.left = r11;
      r11 = r9 + r13;
      r0 = r15 - r2;
      if (!(!(r11 > r0))) {
        r11 = H.globalValue("Math");
        r10 = r11.max;
        r12 = r12 - r14;
        r12 = r12 - r13;
        r1 = r12 - r1;
        r9 = Reflect.apply(r10, r11, [r2, r1]);
      }
      r6.top = r9;
      r6.width = r8;
      r5 = void 0;
      r6 = Reflect.apply(r7, r5, [r6]);
      return r5;
    }, env);
  }

  // F37401 · ?anon_0_
  function make37401(env) {
    return H.capture(function fn37401() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 351; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 314; continue; }
              handler = 303;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 152; continue; }
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              if (!r5) { block = 105; continue; }
              r5 = r1[1];
              r5 = r5.p;
              r8 = r5[17];
              r7 = "";
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
            case 105:
              handler = 303;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 124:
              handler = 303;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 143:
              handler = 303;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 152:
              handler = 303;
              r5 = 1;
              if (r3 === r5) { block = 294; continue; }
              if (r3 === r4) { block = 275; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r7.p;
              r8 = r7[27];
              if (!r8) { block = 256; continue; }
              r8 = r7[3];
              if (r8) { block = 256; continue; }
              r8 = r7[2];
              r10 = r7[16];
              r7 = r10.trim;
              r7 = Reflect.apply(r7, r10, []);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 256:
              handler = 303;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 275:
              handler = 303;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 294:
              handler = 303;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 303:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 314:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 349; continue; }
              if (r3 === r4) { block = 337; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 337:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 349:
              handler = -1;
              throw r0;
            case 351:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37402 · ?anon_0_
  function make37402(env) {
    return H.capture(function fn37402() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 330; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 293; continue; }
              handler = 282;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 152; continue; }
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r7 = r5[0];
              if (!r7) { block = 105; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[17];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
            case 105:
              handler = 282;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 124:
              handler = 282;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 143:
              handler = 282;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 152:
              handler = 282;
              r5 = 1;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9 = r7.p;
              r7 = r9[6];
              if (!r7) { block = 235; continue; }
              r9 = r9[7];
              if (r9) { block = 235; continue; }
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 235:
              handler = 282;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 254:
              handler = 282;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 273:
              handler = 282;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 282:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 293:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 316; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 316:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 328:
              handler = -1;
              throw r0;
            case 330:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37403 · onPress
  function make37403(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p.p;
      r3 = r2[25];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = r2[19];
      r1 = null;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[20];
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[11];
      if (!(r3 == r1)) {
        r4 = env;
        r2 = {provider: null, model: null};
        r5 = env.p;
        r5 = r5[0];
        r5 = r5.provider;
        r2.provider = r5;
        r4 = r4[0];
        r4 = r4.id;
        r2.model = r4;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F37404 · style
  function make37404(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[13];
      r2 = r0.menuOption;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[14];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F38556
  function make38556(env) {
    return H.capture(function fn38556(arg1) {
      const get_remote = arg1.remote;
      return !get_remote;
    }, env);
  }

  // F38557
  function make38557(env) {
    return H.capture(function fn38557(arg1, arg2) {
      const get_models = arg2.models;
      const get_length = get_models.length;
      return arg1 + get_length;
    }, env);
  }

  return make2386(void 0);
};
