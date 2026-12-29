// Metro 2807 · DrawerSearchScopeSheet
module.exports = function(H) {
  // F2808
  function make2808(env) {
    return H.capture(function module2807(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerSearchScopeSheet = make18371(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[3];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 54;
      const get_memo = value4.memo;
      const fn_ScopeRowView = make18370(scope);
      const value19 = get_memo(fn_ScopeRowView);
      scope[10] = value19;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {root: null, sheet: null, head: null, title: null, close: null, allRow: null, allText: null, tabs: null, tab: null, tabText: null, searchBox: null, searchInput: null, searchClear: null, list: null, row: null, rowTexts: null, rowName: null, rowSub: null, empty: null, emptyText: null};
      const value21 = {flex: 1, justifyContent: "flex-end"};
      value20.root = value21;
      const value22 = {width: "100%", borderTopWidth: null, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderCurve: "continuous", paddingTop: 8, overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.borderTopWidth = get_hairlineWidth;
      value20.sheet = value22;
      const value23 = {height: 40, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 12};
      value20.head = value23;
      const value24 = {fontSize: 15, fontWeight: "700"};
      value20.title = value24;
      const value25 = {width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center"};
      value20.close = value25;
      const value26 = {height: 54, marginHorizontal: 4, paddingHorizontal: 12, borderRadius: 8, flexDirection: "row", alignItems: "center", justifyContent: "space-between"};
      value20.allRow = value26;
      const value27 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 20};
      value20.allText = value27;
      const value28 = {marginHorizontal: 12, marginBottom: 8, padding: 2, borderRadius: 8, borderCurve: "continuous", flexDirection: "row"};
      value20.tabs = value28;
      const value29 = {flex: 1, height: 30, borderRadius: 6, borderCurve: "continuous", alignItems: "center", justifyContent: "center"};
      value20.tab = value29;
      const value30 = {fontSize: 13, lineHeight: 18};
      value20.tabText = value30;
      const value31 = {marginHorizontal: 12, borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12, flexDirection: "row", alignItems: "center"};
      value20.searchBox = value31;
      const value32 = {flex: 1, minWidth: 0, fontSize: 15, paddingVertical: 9};
      value20.searchInput = value32;
      const value33 = {width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center"};
      value20.searchClear = value33;
      const value34 = {flexShrink: 1};
      value20.list = value34;
      const value35 = {height: 54, paddingHorizontal: 16, borderBottomWidth: null, flexDirection: "row", alignItems: "center", gap: 8};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value35.borderBottomWidth = get_hairlineWidth2;
      value20.row = value35;
      const value36 = {flex: 1, minWidth: 0, gap: 2};
      value20.rowTexts = value36;
      const value37 = {fontSize: 14, lineHeight: 19};
      value20.rowName = value37;
      const value38 = {fontSize: 12, lineHeight: 16};
      value20.rowSub = value38;
      const value39 = {minHeight: 120, alignItems: "center", justifyContent: "center", paddingHorizontal: 32};
      value20.empty = value39;
      const value40 = {fontSize: 14, lineHeight: 20, textAlign: "center"};
      value20.emptyText = value40;
      const value41 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[11] = value41;
      return void 0;
    }, env);
  }

  // F18370 · ScopeRowView
  function make18370(env) {
    return H.capture(function ScopeRowView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r5 = arg1;
            r14 = r3[0];
            r13 = r3[1];
            r4 = r13[9];
            r1 = void 0;
            r4 = Reflect.apply(r14, r1, [r4]);
            r4 = r4.c;
            r0 = 26;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r5.option;
            r11 = r5.selected;
            r12 = r5.colors;
            r2[0] = r12;
            r9 = r5.onPick;
            r10 = r5.label;
            r7 = r4[0];
            r5 = r12.border;
            if (!(r7 === r5)) { block = 105; continue; }
            r7 = r4[1];
            r5 = r12.innerBlockBg;
            if (!(r7 === r5)) { block = 105; continue; }
            r8 = r4[2];
            block = 144; continue;
          case 105:
            r2 = make29134(r2);
            r5 = r12.border;
            r0 = 0;
            r4[r0] = r5;
            r5 = r12.innerBlockBg;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r2;
            r8 = r2;
          case 144:
            r2 = r4[3];
            if (!(r2 === r11)) { block = 158; continue; }
            r7 = r4[4];
            block = 185; continue;
          case 158:
            r2 = {selected: null};
            r2.selected = r11;
            r0 = 3;
            r4[r0] = r11;
            r0 = 4;
            r4[r0] = r2;
            r7 = r2;
          case 185:
            r5 = r4[5];
            r2 = r12.text;
            if (!(r5 === r2)) { block = 204; continue; }
            r5 = r4[6];
            block = 263; continue;
          case 204:
            r2 = r3[11];
            r15 = r2.rowName;
            r2 = [];
            r2[0] = r15;
            r15 = {color: null};
            r16 = r12.text;
            r15.color = r16;
            r2[1] = r15;
            r15 = r12.text;
            r0 = 5;
            r4[r0] = r15;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 263:
            r15 = r4[7];
            r2 = r6.name;
            if (!(r15 === r2)) { block = 290; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 290; continue; }
            r15 = r4[9];
            block = 366; continue;
          case 290:
            r2 = r3[8];
            r17 = r2.jsx;
            r2 = r3[6];
            r16 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r5;
            r18 = r6.name;
            r2.children = r18;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r16 = r6.name;
            r0 = 7;
            r4[r0] = r16;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r2;
            r15 = r2;
          case 366:
            r5 = r4[10];
            r2 = r12.textMuted;
            if (!(r5 === r2)) { block = 402; continue; }
            r5 = r4[11];
            r2 = r6.sub;
            if (!(r5 === r2)) { block = 402; continue; }
            r5 = r4[12];
            block = 533; continue;
          case 402:
            r16 = r6.sub;
            r2 = null;
            if (!r16) { block = 498; continue; }
            r16 = r3[8];
            r18 = r16.jsx;
            r16 = r3[6];
            r17 = r16.default;
            r16 = {style: null, numberOfLines: 1, children: null};
            r19 = r3[11];
            r20 = r19.rowSub;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r12.textMuted;
            r20.color = r21;
            r19[1] = r20;
            r16.style = r19;
            r19 = r6.sub;
            r16.children = r19;
            r2 = Reflect.apply(r18, r1, [r17, r16]);
          case 498:
            r16 = r12.textMuted;
            r0 = 10;
            r4[r0] = r16;
            r6 = r6.sub;
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r2;
            r5 = r2;
          case 533:
            r2 = r4[13];
            if (!(r2 === r15)) { block = 555; continue; }
            r2 = r4[14];
            if (!(r2 === r5)) { block = 555; continue; }
            r6 = r4[15];
            block = 639; continue;
          case 555:
            r2 = r3[8];
            r17 = r2.jsxs;
            r2 = r3[3];
            r16 = r2.View;
            r2 = {style: null, children: null};
            r18 = r3[11];
            r18 = r18.rowTexts;
            r2.style = r18;
            r18 = [];
            r18[0] = r15;
            r18[1] = r5;
            r2.children = r18;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r0 = 13;
            r4[r0] = r15;
            r0 = 14;
            r4[r0] = r5;
            r0 = 15;
            r4[r0] = r2;
            r6 = r2;
          case 639:
            r5 = r4[16];
            r2 = r12.primary;
            if (!(r5 === r2)) { block = 666; continue; }
            r2 = r4[17];
            if (!(r2 === r11)) { block = 666; continue; }
            r5 = r4[18];
            block = 749; continue;
          case 666:
            r2 = null;
            if (!r11) { block = 720; continue; }
            r15 = r3[8];
            r15 = r15.jsx;
            r13 = r13[10];
            r13 = Reflect.apply(r14, r1, [r13]);
            r14 = r13.IconCheckOutline16;
            r13 = {size: 16, color: null};
            r16 = r12.primary;
            r13.color = r16;
            r2 = Reflect.apply(r15, r1, [r14, r13]);
          case 720:
            r12 = r12.primary;
            r0 = 16;
            r4[r0] = r12;
            r0 = 17;
            r4[r0] = r11;
            r0 = 18;
            r4[r0] = r2;
            r5 = r2;
          case 749:
            r2 = r4[19];
            if (!(r2 === r10)) { block = 803; continue; }
            r2 = r4[20];
            if (!(r2 === r9)) { block = 803; continue; }
            r2 = r4[21];
            if (!(r2 === r8)) { block = 803; continue; }
            r2 = r4[22];
            if (!(r2 === r7)) { block = 803; continue; }
            r2 = r4[23];
            if (!(r2 === r6)) { block = 803; continue; }
            r2 = r4[24];
            if (!(r2 === r5)) { block = 803; continue; }
            r2 = r4[25];
            block = 921; continue;
          case 803:
            r11 = r3[8];
            r12 = r11.jsxs;
            r3 = r3[7];
            r11 = r3.default;
            r3 = {style: null, onPress: null, accessibilityRole: "menuitem", accessibilityState: null, accessibilityLabel: null, children: null};
            r3.style = r8;
            r3.onPress = r9;
            r3.accessibilityState = r7;
            r3.accessibilityLabel = r10;
            r13 = [];
            r13[0] = r6;
            r13[1] = r5;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 19;
            r4[r0] = r10;
            r0 = 20;
            r4[r0] = r9;
            r0 = 21;
            r4[r0] = r8;
            r0 = 22;
            r4[r0] = r7;
            r0 = 23;
            r4[r0] = r6;
            r0 = 24;
            r4[r0] = r5;
            r0 = 25;
            r4[r0] = r3;
            r2 = r3;
          case 921:
            return r2;
        }
      }
    }, env);
  }

  // F18371 · DrawerSearchScopeSheet
  function make18371(env) {
    return H.capture(function DrawerSearchScopeSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      r21 = env;
      r36 = H.scope(env);
      r6 = arg1;
      r7 = r6.chrome;
      r11 = r6.options;
      r36[0] = r11;
      r2 = void 0;
      r36[1] = r2;
      r36[2] = r2;
      r36[3] = r2;
      r36[4] = r2;
      r36[5] = r2;
      r36[6] = r2;
      r36[7] = r2;
      r36[8] = r2;
      r36[9] = r2;
      r36[10] = r2;
      r36[11] = r2;
      r36[12] = r2;
      r36[13] = r2;
      r36[14] = r2;
      r36[15] = r2;
      r35 = r21[0];
      r34 = r21[1];
      r6 = r34[11];
      r6 = Reflect.apply(r35, r2, [r6]);
      r6 = r6.useT;
      r30 = Reflect.apply(r6, r2, []);
      r36[1] = r30;
      r6 = r34[12];
      r6 = Reflect.apply(r35, r2, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r2, []);
      r32 = r6.colors;
      r36[2] = r32;
      r29 = r32.menuBg;
      r36[3] = r29;
      r27 = r32.menuBorder;
      r6 = r34[13];
      r6 = Reflect.apply(r35, r2, [r6]);
      r6 = r6.useSafeAreaInsets;
      r33 = Reflect.apply(r6, r2, []);
      r18 = r21[3];
      r6 = r18.useWindowDimensions;
      r6 = Reflect.apply(r6, r2, []);
      r10 = r6.height;
      r17 = r7.searchFilterOpen;
      r36[4] = r17;
      r28 = r7.searchScope;
      r36[5] = r28;
      r6 = r7.pickSearchScope;
      r36[6] = r6;
      r39 = r7.closeSearchFilter;
      r7 = r34[14];
      r7 = Reflect.apply(r35, r2, [r7]);
      r7 = r7.useMenuPresence;
      r25 = Reflect.apply(r7, r2, [r17]);
      r7 = r21[2];
      r12 = r7.useState;
      r14 = r28.kind;
      r9 = "device";
      r13 = "workspace";
      r8 = r9;
      if (!(!(r14 === r13))) {
        r8 = r13;
      }
      r8 = Reflect.apply(r12, r2, [r8]);
      r14 = r8;
      r12 = H.begin(r14);
      r8 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r8 = r12;
      r3 = r8 === r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r13;
      }
      r36[7] = r8;
      r13 = void 0;
      if (!(r3)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r4 = r15 === r2;
        r13 = void 0;
        r3 = r4;
        if (!(r4)) {
          r13 = r14;
          r3 = r4;
        }
      }
      r36[8] = r13;
      if (!(r3)) {
        H.close(r12, false);
      }
      r13 = r7.useState;
      r12 = "";
      r14 = Reflect.apply(r13, r2, [r12]);
      r13 = r14;
      r12 = H.begin(r13);
      r14 = r13;
      step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
      r15 = r12;
      r3 = r15 === r2;
      r31 = void 0;
      if (!(r3)) {
        r31 = r14;
      }
      r36[9] = r31;
      r38 = void 0;
      if (!(r3)) {
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r4 = r14 === r2;
        r38 = void 0;
        r3 = r4;
        if (!(r4)) {
          r38 = r13;
          r3 = r4;
        }
      }
      r36[10] = r38;
      if (!(r3)) {
        H.close(r12, false);
      }
      r12 = r34[15];
      r12 = Reflect.apply(r35, r2, [r12]);
      r13 = r12.runtimePlatform;
      r12 = "android";
      r13 = Reflect.apply(r13, r2, [r12]);
      r12 = "harmony";
      r3 = r13 === r12;
      r36[11] = r3;
      r12 = r7.useState;
      r1 = 0;
      r12 = Reflect.apply(r12, r2, [r1]);
      r15 = r12;
      r13 = H.begin(r15);
      r12 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r4 = r12 === r2;
      r12 = void 0;
      if (!(r4)) {
        r12 = r14;
      }
      r14 = void 0;
      if (!(r4)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r5 = r16 === r2;
        r14 = void 0;
        r4 = r5;
        if (!(r5)) {
          r14 = r15;
          r4 = r5;
        }
      }
      r36[12] = r14;
      if (!(r4)) {
        H.close(r13, false);
      }
      r15 = r7.useEffect;
      r14 = [];
      r14[0] = r3;
      r14[1] = r17;
      r13 = make29135(r36);
      r13 = Reflect.apply(r15, r2, [r13, r14]);
      r37 = 0;
      if (r3) {
        r37 = 0;
        if (r17) {
          r37 = r12;
        }
      }
      r14 = r7.useEffect;
      r13 = [];
      r13[0] = r17;
      r12 = make29136(r36);
      r12 = Reflect.apply(r14, r2, [r12, r13]);
      if (!(r8 === r9)) {
        r9 = r11.workspaces;
      } else {
        r9 = r11.devices;
      }
      r36[13] = r9;
      r12 = r7.useMemo;
      r11 = [];
      r11[0] = r9;
      r11[1] = r31;
      r9 = make29137(r36);
      r23 = Reflect.apply(r12, r2, [r9, r11]);
      r11 = r7.useCallback;
      r9 = [];
      r9[0] = r6;
      r9[1] = r8;
      r6 = make29138(r36);
      r6 = Reflect.apply(r11, r2, [r6, r9]);
      r36[14] = r6;
      r11 = r7.useCallback;
      r9 = [];
      r9[0] = r28;
      r9[1] = r8;
      r8 = make29139(r36);
      r9 = Reflect.apply(r11, r2, [r8, r9]);
      r36[15] = r9;
      r8 = r7.useCallback;
      r7 = [];
      r7[0] = r32;
      r7[1] = r9;
      r7[2] = r6;
      r6 = make29140(r36);
      r22 = Reflect.apply(r8, r2, [r6, r7]);
      r6 = r25.mounted;
      if (!(r6)) {
        r3 = null;
        return r3;
      }
      r6 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.min;
      r9 = H.globalValue("Math");
      r6 = r9.round;
      r0 = 0.72;
      r0 = r10 * r0;
      r6 = Reflect.apply(r6, r9, [r0]);
      r0 = 560;
      r6 = Reflect.apply(r7, r8, [r6, r0]);
      r41 = r6 - r37;
      r19 = r21[8];
      r8 = r19.jsx;
      r7 = r18.Modal;
      r6 = {visible: null, transparent: true, animationType: "none", onRequestClose: null, children: null};
      r6.visible = r17;
      r6.onRequestClose = r39;
      r11 = r19.jsxs;
      r10 = r18.KeyboardAvoidingView;
      r9 = {style: null, behavior: "height", children: null};
      r24 = r21[11];
      r12 = r24.root;
      r9.style = r12;
      r15 = r19.jsx;
      r13 = r21[4];
      r12 = r13.default;
      r14 = r12.View;
      r12 = {style: null, pointerEvents: null, children: null};
      r16 = r18.StyleSheet;
      r20 = r16.absoluteFill;
      r16 = [];
      r16[0] = r20;
      r20 = r25.backdropStyle;
      r16[1] = r20;
      r12.style = r16;
      r16 = "none";
      r20 = r16;
      if (r17) {
        r20 = "auto";
      }
      r12.pointerEvents = r20;
      r42 = r19.jsx;
      r20 = r34[17];
      r20 = Reflect.apply(r35, r2, [r20]);
      r26 = r20.ModalBackdrop;
      r20 = {onDismiss: null, accessibilityLabel: null};
      r20.onDismiss = r39;
      r40 = "misc.dialog.close";
      r43 = Reflect.apply(r30, r2, [r40]);
      r20.accessibilityLabel = r43;
      r20 = Reflect.apply(r42, r2, [r26, r20]);
      r12.children = r20;
      r14 = Reflect.apply(r15, r2, [r14, r12]);
      r12 = [];
      r12[0] = r14;
      r15 = r19.jsxs;
      r13 = r13.default;
      r14 = r13.View;
      r13 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
      r26 = r24.sheet;
      r20 = [];
      r20[0] = r26;
      r26 = {maxHeight: null, paddingBottom: null, backgroundColor: null, borderColor: null};
      r26.maxHeight = r41;
      r33 = r33.bottom;
      r0 = 8;
      r33 = r33 + r0;
      r33 = r33 + r37;
      r26.paddingBottom = r33;
      r26.backgroundColor = r29;
      r26.borderColor = r27;
      r20[1] = r26;
      r25 = r25.contentStyle;
      r20[2] = r25;
      r13.style = r20;
      if (r17) {
        r16 = "auto";
      }
      r13.pointerEvents = r16;
      r20 = r19.jsxs;
      r17 = r18.View;
      r16 = {style: null, children: null};
      r25 = r24.head;
      r16.style = r25;
      r29 = r19.jsx;
      r26 = r21[6];
      r27 = r26.default;
      r25 = {style: null, accessibilityRole: "header", children: null};
      r37 = r24.title;
      r33 = [];
      r33[0] = r37;
      r37 = {color: null};
      r41 = r32.text;
      r37.color = r41;
      r33[1] = r37;
      r25.style = r33;
      r33 = "drawer.searchScope.title";
      r33 = Reflect.apply(r30, r2, [r33]);
      r25.children = r33;
      r27 = Reflect.apply(r29, r2, [r27, r25]);
      r25 = [];
      r25[0] = r27;
      r37 = r19.jsx;
      r29 = r21[7];
      r33 = r29.default;
      r27 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
      r40 = Reflect.apply(r30, r2, [r40]);
      r27.accessibilityLabel = r40;
      r40 = make29141(r36);
      r27.style = r40;
      r27.onPress = r39;
      r41 = r19.jsx;
      r39 = r34[10];
      r39 = Reflect.apply(r35, r2, [r39]);
      r40 = r39.IconCloseOutline16;
      r39 = {size: 14, color: null};
      r42 = r32.textMuted;
      r39.color = r42;
      r39 = Reflect.apply(r41, r2, [r40, r39]);
      r27.children = r39;
      r27 = Reflect.apply(r37, r2, [r33, r27]);
      r25[1] = r27;
      r16.children = r25;
      r17 = Reflect.apply(r20, r2, [r17, r16]);
      r16 = [];
      r16[0] = r17;
      r25 = r19.jsxs;
      r20 = r29.default;
      r17 = {style: null, onPress: null, accessibilityRole: "menuitem", accessibilityState: null, children: null};
      r27 = make29142(r36);
      r17.style = r27;
      r27 = make29143(r36);
      r17.onPress = r27;
      r27 = {selected: null};
      r33 = r28.kind;
      r39 = "all";
      r3 = r33 === r39;
      r27.selected = r3;
      r17.accessibilityState = r27;
      r37 = r19.jsx;
      r33 = r26.default;
      r27 = {style: null, numberOfLines: 1, children: null};
      r41 = r24.allText;
      r40 = [];
      r40[0] = r41;
      r41 = {color: null};
      r42 = r32.text;
      r41.color = r42;
      r40[1] = r41;
      r27.style = r40;
      r40 = "drawer.searchScope.all";
      r40 = Reflect.apply(r30, r2, [r40]);
      r27.children = r40;
      r33 = Reflect.apply(r37, r2, [r33, r27]);
      r27 = [];
      r27[0] = r33;
      r37 = r28.kind;
      r33 = null;
      if (!(!(r37 === r39))) {
        r40 = r19.jsx;
        r37 = r34[10];
        r37 = Reflect.apply(r35, r2, [r37]);
        r39 = r37.IconCheckOutline16;
        r37 = {size: 16, color: null};
        r41 = r32.primary;
        r37.color = r41;
        r33 = Reflect.apply(r40, r2, [r39, r37]);
      }
      r27[1] = r33;
      r17.children = r27;
      r17 = Reflect.apply(r25, r2, [r20, r17]);
      r16[1] = r17;
      r25 = r19.jsx;
      r20 = r18.View;
      r17 = {style: null, children: null};
      r33 = r24.tabs;
      r27 = [];
      r27[0] = r33;
      r33 = {backgroundColor: null};
      r37 = r32.innerBlockBg;
      r33.backgroundColor = r37;
      r27[1] = r33;
      r17.style = r27;
      r37 = ["device", "workspace"];
      r33 = r37.map;
      r27 = make29144(r36);
      r27 = Reflect.apply(r33, r37, [r27]);
      r17.children = r27;
      r17 = Reflect.apply(r25, r2, [r20, r17]);
      r16[2] = r17;
      r25 = r19.jsxs;
      r20 = r18.View;
      r17 = {style: null, children: null};
      r33 = r24.searchBox;
      r27 = [];
      r27[0] = r33;
      r33 = {backgroundColor: null};
      r37 = r32.inputBg;
      r33.backgroundColor = r37;
      r27[1] = r33;
      r17.style = r27;
      r37 = r19.jsx;
      r27 = r21[5];
      r33 = r27.default;
      r27 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, returnKeyType: "search", accessibilityLabel: null, underlineColorAndroid: "transparent"};
      r40 = r24.searchInput;
      r39 = [];
      r39[0] = r40;
      r40 = {color: null};
      r41 = r32.text;
      r40.color = r41;
      r39[1] = r40;
      r27.style = r39;
      r27.value = r31;
      r27.onChangeText = r38;
      r38 = "drawer.searchScope.search";
      r39 = Reflect.apply(r30, r2, [r38]);
      r27.placeholder = r39;
      r39 = r32.placeholder;
      r27.placeholderTextColor = r39;
      r38 = Reflect.apply(r30, r2, [r38]);
      r27.accessibilityLabel = r38;
      r33 = Reflect.apply(r37, r2, [r33, r27]);
      r27 = [];
      r27[0] = r33;
      r28 = null;
      if (r31) {
        r33 = r19.jsx;
        r31 = r29.default;
        r29 = {hitSlop: 8, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r37 = make29145(r36);
        r29.style = r37;
        r36 = make29146(r36);
        r29.onPress = r36;
        r36 = "drawer.searchScope.clear";
        r36 = Reflect.apply(r30, r2, [r36]);
        r29.accessibilityLabel = r36;
        r36 = r19.jsx;
        r34 = r34[10];
        r34 = Reflect.apply(r35, r2, [r34]);
        r35 = r34.IconCloseOutline16;
        r34 = {size: 14, color: null};
        r37 = r32.textMuted;
        r34.color = r37;
        r34 = Reflect.apply(r36, r2, [r35, r34]);
        r29.children = r34;
        r28 = Reflect.apply(r33, r2, [r31, r29]);
      }
      r27[1] = r28;
      r17.children = r27;
      r17 = Reflect.apply(r25, r2, [r20, r17]);
      r16[3] = r17;
      r17 = r23.length;
      if (!(r17 > r1)) {
        r25 = r19.jsx;
        r20 = r18.View;
        r17 = {style: null, children: null};
        r27 = r24.empty;
        r17.style = r27;
        r28 = r19.jsx;
        r27 = r26.default;
        r26 = {style: null, children: null};
        r31 = r24.emptyText;
        r29 = [];
        r29[0] = r31;
        r31 = {color: null};
        r32 = r32.textMuted;
        r31.color = r32;
        r29[1] = r31;
        r26.style = r29;
        r29 = "drawer.searchScope.empty";
        r29 = Reflect.apply(r30, r2, [r29]);
        r26.children = r29;
        r26 = Reflect.apply(r28, r2, [r27, r26]);
        r17.children = r26;
        r17 = Reflect.apply(r25, r2, [r20, r17]);
      } else {
        r20 = r19.jsx;
        r19 = r18.FlatList;
        r18 = {style: null, data: null, keyExtractor: null, renderItem: null, getItemLayout: null, initialNumToRender: 14, maxToRenderPerBatch: 24, updateCellsBatchingPeriod: 40, windowSize: 7, removeClippedSubviews: true, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", showsVerticalScrollIndicator: false};
        r24 = r24.list;
        r18.style = r24;
        r18.data = r23;
        r23 = make29147(r2);
        r18.keyExtractor = r23;
        r18.renderItem = r22;
        r21 = make29148(r21);
        r18.getItemLayout = r21;
        r17 = Reflect.apply(r20, r2, [r19, r18]);
      }
      r16[4] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r2, [r14, r13]);
      r12[1] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F29134 · t1
  function make29134(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.row;
      r0 = [];
      r0[0] = r2;
      r2 = {borderBottomColor: null};
      r3 = env;
      r3 = r3[0];
      r4 = r3.border;
      r2.borderBottomColor = r4;
      r0[1] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3.innerBlockBg;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F29135
  function make29135(env) {
    return H.capture(function fn29135() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = r1[11];
            if (!r0) { block = 17; continue; }
            r2 = r1[4];
            if (r2) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[16];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.subscribeKeyboardDockSettled;
            r1 = make35140(r1);
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F29136
  function make29136(env) {
    return H.capture(function fn29136() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[4];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r1[8];
      r2 = r1[5];
      r5 = r2.kind;
      r2 = "device";
      r4 = "workspace";
      if (!(!(r5 === r4))) {
        r2 = r4;
      }
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r1[10];
      r1 = "";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29137
  function make29137(env) {
    return H.capture(function fn29137() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r0 = H.scope(null);
      r3 = r2[9];
      r1 = r3.trim;
      r3 = Reflect.apply(r1, r3, []);
      r1 = r3.toLowerCase;
      r1 = Reflect.apply(r1, r3, []);
      r0[0] = r1;
      r2 = r2[13];
      if (!(r1)) {
        return r2;
      }
      r1 = r2.filter;
      r0 = make35141(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F29138
  function make29138(env) {
    return H.capture(function fn29138(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r4 = r1[7];
      r2 = "device";
      if (!(r4 === r2)) {
        r4 = r1[6];
        r2 = {kind: "workspace", key: null, name: null, deviceName: null};
        r5 = r3.key;
        r2.key = r5;
        r5 = r3.name;
        r2.name = r5;
        r5 = r3.sub;
        r2.deviceName = r5;
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
      } else {
        r2 = r1[6];
        r1 = {kind: "device", deviceId: null, name: null};
        r4 = r3.key;
        r1.deviceId = r4;
        r3 = r3.name;
        r1.name = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29139
  function make29139(env) {
    return H.capture(function fn29139(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r4 = env;
      r3 = arg1;
      r5 = r4[7];
      r6 = "device";
      if (!(r5 === r6)) {
        r5 = r4[5];
        r8 = r5.kind;
        r7 = "workspace";
        r0 = r8 === r7;
        if (r0) {
          r7 = r5.key;
          r5 = r3.key;
          r0 = r7 === r5;
        }
      } else {
        r4 = r4[5];
        r5 = r4.kind;
        r1 = r5 === r6;
        if (r1) {
          r4 = r4.deviceId;
          r3 = r3.key;
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F29140
  function make29140(env) {
    return H.capture(function fn29140(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r4 = H.scope(env);
      r1 = arg1;
      r5 = r1.item;
      r4[0] = r5;
      r1 = env.p;
      r2 = r1[8];
      r3 = r2.jsx;
      r2 = r1[10];
      r1 = {option: null, selected: null, colors: null, onPick: null, label: null};
      r1.option = r5;
      r7 = r6[15];
      r0 = void 0;
      r7 = Reflect.apply(r7, r0, [r5]);
      r1.selected = r7;
      r6 = r6[2];
      r1.colors = r6;
      r4 = make35142(r4);
      r1.onPick = r4;
      r4 = r5.sub;
      r9 = r5.name;
      if (!(r4)) {
        r4 = r9;
      } else {
        r8 = r5.sub;
        r5 = globalThis;
        r5 = H.globalValue("HermesInternal");
        r7 = r5.concat;
        r6 = ", ";
        r5 = "";
        r4 = Reflect.apply(r7, r5, [r9, r6, r8]);
      }
      r1.label = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F29141 · style
  function make29141(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.close;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[2];
        r3 = r3.innerBlockBg;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29142 · style
  function make29142(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.allRow;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[2];
        r3 = r3.innerBlockBg;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29143 · onPress
  function make29143(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const value2 = {kind: "all"};
      return value(value2);
    }, env);
  }

  // F29144
  function make29144(env) {
    return H.capture(function fn29144(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r8 = env;
      r11 = H.scope(env);
      r7 = arg1;
      r11[0] = r7;
      r9 = env.p;
      r10 = r9[8];
      r6 = r10.jsx;
      r4 = r9[7];
      r5 = r4.default;
      r16 = r9[11];
      r4 = r16.tab;
      r12 = [];
      r12[0] = r4;
      r14 = r8[7];
      r1 = r14 === r7;
      r13 = r1;
      if (r13) {
        r4 = {backgroundColor: null};
        r15 = r8[3];
        r4.backgroundColor = r15;
        r13 = r4;
      }
      r4 = {style: null, onPress: null, accessibilityRole: "tab", accessibilityState: null, accessibilityLabel: null, children: null};
      r12[1] = r13;
      r4.style = r12;
      r11 = make35143(r11);
      r4.onPress = r11;
      r11 = {selected: null};
      r11.selected = r1;
      r4.accessibilityState = r11;
      r15 = r8[1];
      r13 = "device";
      r2 = r7 === r13;
      r11 = "drawer.searchScope.tab.workspace";
      r12 = r11;
      if (r2) {
        r12 = "drawer.searchScope.tab.device";
      }
      r0 = void 0;
      r20 = Reflect.apply(r15, r0, [r12]);
      r17 = "drawer.searchScope.workspaceCount";
      if (r2) {
        r17 = "drawer.searchScope.deviceCount";
      }
      r12 = globalThis;
      r19 = H.globalValue("String");
      r3 = r14 === r13;
      r21 = r8[0];
      if (!(r3)) {
        r13 = r21.workspaces;
        r18 = r13.length;
        r14 = r21;
      } else {
        r13 = r21.devices;
        r18 = r13.length;
        r14 = r21;
      }
      r13 = {count: null};
      r18 = Reflect.apply(r19, r0, [r18]);
      r13.count = r18;
      r19 = Reflect.apply(r15, r0, [r17, r13]);
      r13 = H.globalValue("HermesInternal");
      r18 = r13.concat;
      r13 = " ";
      r17 = "";
      r17 = Reflect.apply(r18, r17, [r20, r13, r19]);
      r4.accessibilityLabel = r17;
      r10 = r10.jsxs;
      r9 = r9[6];
      r9 = r9.default;
      r17 = r16.tabText;
      r16 = [];
      r16[0] = r17;
      r8 = r8[2];
      if (!(r1)) {
        r18 = r8.textMuted;
      } else {
        r18 = r8.text;
      }
      r8 = {style: null, numberOfLines: 1, children: null};
      r17 = {color: null};
      r17.color = r18;
      r16[1] = r17;
      r8.style = r16;
      if (r2) {
        r11 = "drawer.searchScope.tab.device";
      }
      r15 = Reflect.apply(r15, r0, [r11]);
      r11 = [];
      r11[0] = r15;
      r11[1] = r13;
      r13 = H.globalValue("String");
      if (!(r3)) {
        r12 = r14.workspaces;
        r12 = r12.length;
      } else {
        r14 = r14.devices;
        r12 = r14.length;
      }
      r12 = Reflect.apply(r13, r0, [r12]);
      r11[2] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r4.children = r8;
      r4 = Reflect.apply(r6, r0, [r5, r4, r7]);
      return r4;
    }, env);
  }

  // F29145 · style
  function make29145(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.searchClear;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[2];
        r3 = r3.innerBlockBg;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29146 · onPress
  function make29146(env) {
    return H.capture(function onPress() {
      const value = env[10];
      return value("");
    }, env);
  }

  // F29147 · keyExtractor
  function make29147(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.key;
    }, env);
  }

  // F29148 · getItemLayout
  function make29148(env) {
    return H.capture(function getItemLayout(arg1, arg2) {
      const value = {length: null, offset: null, index: null};
      const value2 = env[9];
      value.length = value2;
      const value3 = value2 * arg2;
      value.offset = value3;
      value.index = arg2;
      return value;
    }, env);
  }

  // F35140
  function make35140(env) {
    return H.capture(function fn35140(arg1) {
      const value = env[12];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_height = arg1.height;
      const value2 = Reflect.apply(get_max, global_Math, [0, get_height]);
      return value(value2);
    }, env);
  }

  // F35141
  function make35141(env) {
    return H.capture(function fn35141(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.name;
      r1 = r3.toLowerCase;
      r3 = Reflect.apply(r1, r3, []);
      r1 = r3.includes;
      r4 = env;
      r4 = r4[0];
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r3 = r2.sub;
        r0 = null;
        if (!(!(r3 == r0))) {
          r3 = "";
        }
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.includes;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F35142 · onPick
  function make35142(env) {
    return H.capture(function onPick() {
      const get_p = env.p;
      const value = get_p[14];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35143 · onPress
  function make35143(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2808(void 0);
};
