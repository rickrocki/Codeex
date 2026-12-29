// Metro 2790 · DrawerHeaderActions
module.exports = function(H) {
  // F2791
  function make2791(env) {
    return H.capture(function module2790(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make18322(scope);
      scope[12] = make18323(scope);
      scope[13] = make18324(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerHeaderActions = make18325(scope);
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
      scope[9] = 24;
      scope[10] = 24;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {root: null, iconButton: null, fieldHost: null, field: null, fieldOpen: null, fieldIcon: null, inputRow: null, input: null, clearButton: null, allChip: null, allChipText: null, filterButton: null};
      const value20 = {flexDirection: "row", alignItems: "center", gap: 2, flexShrink: 0, marginRight: 2, marginLeft: "auto"};
      value19.root = value20;
      const value21 = {width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center"};
      value19.iconButton = value21;
      const value22 = {flex: 1, height: 28};
      value19.fieldHost = value22;
      const value23 = {position: "absolute", top: 0, bottom: 0, flexDirection: "row", alignItems: "center", borderWidth: null, borderRadius: 8, paddingRight: 2, overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value23.borderWidth = get_hairlineWidth;
      value19.field = value23;
      const value24 = {flex: 1, flexDirection: "row", alignItems: "center", height: 28, borderWidth: null, borderRadius: 8, paddingRight: 2, overflow: "hidden"};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value24.borderWidth = get_hairlineWidth2;
      value19.fieldOpen = value24;
      const value25 = {width: 24, alignItems: "center", justifyContent: "center"};
      value19.fieldIcon = value25;
      const value26 = {flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center"};
      value19.inputRow = value26;
      const value27 = {flex: 1, minWidth: 0, height: 28, padding: 0, fontSize: 13, lineHeight: 18};
      value19.input = value27;
      const value28 = {width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center"};
      value19.clearButton = value28;
      const value29 = {height: 24, borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 6, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value29.borderWidth = get_hairlineWidth3;
      value19.allChip = value29;
      const value30 = {fontSize: 11, lineHeight: 16};
      value19.allChipText = value30;
      const value31 = {width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center"};
      value19.filterButton = value31;
      const value32 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[14] = value32;
      return void 0;
    }, env);
  }

  // F18322 · IconSearch14
  function make18322(env) {
    return H.capture(function IconSearch14(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[9];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 7;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.size;
            r9 = r5.color;
            r7 = 14;
            if (r2 === r1) { block = 58; continue; }
            r7 = r2;
          case 58:
            r2 = r4[0];
            if (!(r2 === r9)) { block = 76; continue; }
            r6 = r4[1];
            r5 = r4[2];
            block = 170; continue;
          case 76:
            r10 = r3[8];
            r12 = r10.jsx;
            r8 = r3[7];
            r11 = r8.Path;
            r2 = {fill: null, d: "M11.894845 6.647401C11.894845 3.725463 9.534486 1.356779 6.623219 1.35657C3.711786 1.35657 1.351635 3.725338 1.351635 6.647401C1.351843 9.569296 3.711911 11.938273 6.623219 11.938273C9.534361 11.938064 11.894637 9.569171 11.894845 6.647401ZM13.245462 6.647401C13.245254 10.317935 10.280401 13.293613 6.623219 13.293821C2.965871 13.293821 0.000204 10.31806 0 6.647401C0 2.976574 2.965746 0 6.623219 0C10.280526 0.000205 13.245462 2.9767 13.245462 6.647401Z"};
            r2.fill = r9;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r11 = r10.jsx;
            r10 = r8.Path;
            r8 = {fill: null, d: "M16.000417 15.041079L15.044449 16.000433L11.530434 12.473588L12.486298 11.514234L16.000417 15.041079Z"};
            r8.fill = r9;
            r8 = Reflect.apply(r11, r1, [r10, r8]);
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r2;
            r0 = 2;
            r4[r0] = r8;
            r5 = r8;
            r6 = r2;
          case 170:
            r2 = r4[3];
            if (!(r2 === r7)) { block = 200; continue; }
            r2 = r4[4];
            if (!(r2 === r6)) { block = 200; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 200; continue; }
            r2 = r4[6];
            block = 289; continue;
          case 200:
            r8 = r3[8];
            r9 = r8.jsxs;
            r3 = r3[7];
            r8 = r3.default;
            r3 = {width: null, height: null, viewBox: "0 0 16 16", fill: "none", children: null};
            r3.width = r7;
            r3.height = r7;
            r10 = [];
            r10[0] = r6;
            r10[1] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r3;
            r2 = r3;
          case 289:
            return r2;
        }
      }
    }, env);
  }

  // F18323 · IconFilter14
  function make18323(env) {
    return H.capture(function IconFilter14(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[9];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 5;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.size;
            r7 = r5.color;
            r6 = 14;
            if (r2 === r1) { block = 58; continue; }
            r6 = r2;
          case 58:
            r2 = r4[0];
            if (!(r2 === r7)) { block = 72; continue; }
            r5 = r4[1];
            block = 126; continue;
          case 72:
            r2 = r3[8];
            r9 = r2.jsx;
            r2 = r3[7];
            r8 = r2.Path;
            r2 = {fill: null, d: "M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"};
            r2.fill = r7;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 126:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 148; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 148; continue; }
            r2 = r4[4];
            block = 218; continue;
          case 148:
            r7 = r3[8];
            r8 = r7.jsx;
            r3 = r3[7];
            r7 = r3.default;
            r3 = {width: null, height: null, viewBox: "0 0 24 24", fill: "none", children: null};
            r3.width = r6;
            r3.height = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 218:
            return r2;
        }
      }
    }, env);
  }

  // F18324 · IconViewOptions14
  function make18324(env) {
    return H.capture(function IconViewOptions14(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[9];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 5;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.size;
            r7 = r5.color;
            r6 = 14;
            if (r2 === r1) { block = 58; continue; }
            r6 = r2;
          case 58:
            r2 = r4[0];
            if (!(r2 === r7)) { block = 72; continue; }
            r5 = r4[1];
            block = 126; continue;
          case 72:
            r2 = r3[8];
            r9 = r2.jsx;
            r2 = r3[7];
            r8 = r2.Path;
            r2 = {fill: null, transform: "translate(1.292 1.3)", d: H.text[53]};
            r2.fill = r7;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 126:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 148; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 148; continue; }
            r2 = r4[4];
            block = 218; continue;
          case 148:
            r7 = r3[8];
            r8 = r7.jsx;
            r3 = r3[7];
            r7 = r3.default;
            r3 = {width: null, height: null, viewBox: "0 0 16 16", fill: "none", children: null};
            r3.width = r6;
            r3.height = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 218:
            return r2;
        }
      }
    }, env);
  }

  // F18325 · DrawerHeaderActions
  function make18325(env) {
    return H.capture(function DrawerHeaderActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      r20 = env;
      r11 = H.scope(env);
      r8 = arg1;
      r7 = r8.palette;
      r11[0] = r7;
      r19 = r8.rowWidth;
      r6 = r8.chrome;
      r11[1] = r6;
      r23 = r8.onGoHome;
      r2 = void 0;
      r11[2] = r2;
      r11[3] = r2;
      r11[4] = r2;
      r11[5] = r2;
      r11[6] = r2;
      r11[7] = r2;
      r11[8] = r2;
      r11[9] = r2;
      r11[10] = r2;
      r30 = r20[0];
      r28 = r20[1];
      r8 = r28[10];
      r8 = Reflect.apply(r30, r2, [r8]);
      r8 = r8.useT;
      r29 = Reflect.apply(r8, r2, []);
      r10 = r20[2];
      r8 = r10.useRef;
      r4 = null;
      r26 = Reflect.apply(r8, r2, [r4]);
      r11[2] = r26;
      r8 = r10.useRef;
      r27 = Reflect.apply(r8, r2, [r4]);
      r11[3] = r27;
      r8 = r10.useRef;
      r16 = Reflect.apply(r8, r2, [r4]);
      r11[4] = r16;
      r12 = r10.useRef;
      r9 = r20[3];
      r8 = r9.Animated;
      r8 = r8.Value;
      r13 = void 0;
      r0 = 0;
      r38 = r13;
      r37 = 0;
      r8 = Reflect.construct(r8, [r37]);
      r8 = H.isObject(r8) ? r8 : r13;
      r8 = Reflect.apply(r12, r2, [r8]);
      r8 = r8.current;
      r11[5] = r8;
      r13 = r10.useRef;
      r12 = r9.Animated;
      r12 = r12.Value;
      r14 = void 0;
      r38 = r14;
      r37 = 0;
      r12 = Reflect.construct(r12, [r37]);
      r12 = H.isObject(r12) ? r12 : r14;
      r12 = Reflect.apply(r13, r2, [r12]);
      r25 = r12.current;
      r11[6] = r25;
      r12 = r28[11];
      r12 = Reflect.apply(r30, r2, [r12]);
      r12 = r12.useReduceMotionPreference;
      r12 = Reflect.apply(r12, r2, []);
      r11[7] = r12;
      r13 = r10.useState;
      r14 = Reflect.apply(r13, r2, [r4]);
      r17 = r14;
      r13 = H.begin(r17);
      r14 = r17;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r15 = r13;
      r3 = r15 === r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r14;
      }
      r11[8] = r15;
      r14 = void 0;
      if (!(r3)) {
        step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
        r18 = r13;
        r5 = r18 === r2;
        r14 = void 0;
        r3 = r5;
        if (!(r5)) {
          r14 = r17;
          r3 = r5;
        }
      }
      r11[9] = r14;
      if (!(r3)) {
        H.close(r13, false);
      }
      r17 = r10.useEffect;
      r13 = r6.searchPhase;
      r14 = [];
      r14[0] = r13;
      r14[1] = r8;
      r13 = make29019(r11);
      r13 = Reflect.apply(r17, r2, [r13, r14]);
      r17 = r10.useEffect;
      r13 = r6.searchPhase;
      r14 = [];
      r14[0] = r13;
      r14[1] = r15;
      r14[2] = r8;
      r14[3] = r25;
      r14[4] = r12;
      r13 = make29020(r11);
      r13 = Reflect.apply(r17, r2, [r13, r14]);
      r14 = r10.useEffect;
      r17 = r6.searchPhase;
      r13 = [];
      r13[0] = r17;
      r13[1] = r8;
      r13[2] = r25;
      r13[3] = r12;
      r12 = make29021(r11);
      r12 = Reflect.apply(r14, r2, [r12, r13]);
      r14 = r10.useEffect;
      r12 = r6.searchPhase;
      r13 = [];
      r13[0] = r12;
      r12 = make29022(r11);
      r12 = Reflect.apply(r14, r2, [r12, r13]);
      r13 = r10.useRef;
      r12 = r6.refocusTick;
      r12 = Reflect.apply(r13, r2, [r12]);
      r11[10] = r12;
      r14 = r10.useEffect;
      r12 = r6.refocusTick;
      r13 = [];
      r13[0] = r12;
      r12 = r6.searchPhase;
      r13[1] = r12;
      r12 = make29023(r11);
      r12 = Reflect.apply(r14, r2, [r12, r13]);
      r13 = r10.useEffect;
      r10 = r6.searchPhase;
      r12 = [];
      r12[0] = r10;
      r10 = make29024(r11);
      r10 = Reflect.apply(r13, r2, [r10, r12]);
      r12 = r6.searchPhase;
      r10 = "expanding";
      if (!(r12 === r10)) {
        r12 = r6.searchPhase;
        r10 = "open";
        if (!(r12 === r10)) {
          r12 = r6.searchPhase;
          r10 = "closing";
          if (!(r12 === r10)) {
            r22 = r20[8];
            r13 = r22.jsxs;
            r12 = r9.View;
            r10 = {style: null, accessibilityLabel: null, children: null};
            r14 = r20[14];
            r17 = r14.root;
            r14 = [];
            r14[0] = r17;
            r17 = {maxWidth: null};
            r1 = 2;
            r1 = r19 / r1;
            r17.maxWidth = r1;
            r14[1] = r17;
            r10.style = r14;
            r14 = "drawer.tools.a11y";
            r14 = Reflect.apply(r29, r2, [r14]);
            r10.accessibilityLabel = r14;
            r17 = null;
            if (r23) {
              r21 = r22.jsx;
              r14 = r20[4];
              r18 = r14.default;
              r14 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
              r24 = "drawer.newChat.a11y";
              r24 = Reflect.apply(r29, r2, [r24]);
              r14.accessibilityLabel = r24;
              r24 = make29028(r11);
              r14.style = r24;
              r14.onPress = r23;
              r31 = r22.jsx;
              r23 = r28[15];
              r23 = Reflect.apply(r30, r2, [r23]);
              r24 = r23.IconNewChatOutline16;
              r23 = {size: 14, color: null};
              r32 = r7.secondary;
              r23.color = r32;
              r23 = Reflect.apply(r31, r2, [r24, r23]);
              r14.children = r23;
              r17 = Reflect.apply(r21, r2, [r18, r14]);
            }
            r24 = make29017(r11);
            r14 = [];
            r14[0] = r17;
            r23 = r22.jsx;
            r17 = r20[4];
            r21 = r17.default;
            r18 = {ref: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPressIn: null, onPress: null, children: null};
            r18.ref = r27;
            r27 = "drawer.search.a11y";
            r27 = Reflect.apply(r29, r2, [r27]);
            r18.accessibilityLabel = r27;
            r27 = make29029(r11);
            r18.style = r27;
            r18.onPressIn = r24;
            r24 = r6.openSearch;
            r18.onPress = r24;
            r31 = r22.jsx;
            r27 = r20[11];
            r24 = {color: null};
            r32 = r7.secondary;
            r24.color = r32;
            r24 = Reflect.apply(r31, r2, [r27, r24]);
            r18.children = r24;
            r18 = Reflect.apply(r23, r2, [r21, r18]);
            r14[1] = r18;
            r21 = r22.jsx;
            r18 = r17.default;
            r17 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r23 = "drawer.viewOptions.title";
            r23 = Reflect.apply(r29, r2, [r23]);
            r17.accessibilityLabel = r23;
            r23 = make29030(r11);
            r17.style = r23;
            r23 = make29031(r11);
            r17.onPress = r23;
            r24 = r22.jsx;
            r23 = r20[13];
            r22 = {color: null};
            r27 = r7.secondary;
            r22.color = r27;
            r22 = Reflect.apply(r24, r2, [r23, r22]);
            r17.children = r22;
            r17 = Reflect.apply(r21, r2, [r18, r17]);
            r14[2] = r17;
            r10.children = r14;
            r10 = Reflect.apply(r13, r2, [r12, r10]);
            return r10;
          }
        }
      }
      r10 = r20[8];
      r17 = r10.jsxs;
      r14 = r10.Fragment;
      r21 = r10.jsx;
      r18 = r9.View;
      r12 = {style: null, children: null};
      r13 = r20[14];
      r22 = r13.fieldIcon;
      r12.style = r22;
      r24 = r10.jsx;
      r23 = r20[11];
      r22 = {color: null};
      r27 = r7.secondary;
      r22.color = r27;
      r22 = Reflect.apply(r24, r2, [r23, r22]);
      r12.children = r22;
      r12 = Reflect.apply(r21, r2, [r18, r12]);
      r18 = [];
      r18[0] = r12;
      r23 = r10.jsxs;
      r12 = r9.Animated;
      r22 = r12.View;
      r21 = {style: null, children: null};
      r24 = r13.inputRow;
      r12 = [];
      r12[0] = r24;
      r24 = {opacity: null};
      r24.opacity = r25;
      r12[1] = r24;
      r21.style = r12;
      r25 = r10.jsx;
      r12 = r20[5];
      r24 = r12.default;
      r12 = {ref: null, style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, returnKeyType: "search", onSubmitEditing: null, accessibilityLabel: null, underlineColorAndroid: "transparent"};
      r12.ref = r26;
      r27 = r13.input;
      r26 = [];
      r26[0] = r27;
      r27 = {color: null};
      r31 = r7.primary;
      r27.color = r31;
      r26[1] = r27;
      r12.style = r26;
      r26 = r6.query;
      r12.value = r26;
      r26 = r6.setQuery;
      r12.onChangeText = r26;
      r26 = "drawer.search.placeholder";
      r26 = Reflect.apply(r29, r2, [r26]);
      r12.placeholder = r26;
      r26 = r7.tertiary;
      r12.placeholderTextColor = r26;
      r26 = r6.submitSearch;
      r12.onSubmitEditing = r26;
      r26 = "drawer.search.a11y";
      r26 = Reflect.apply(r29, r2, [r26]);
      r12.accessibilityLabel = r26;
      r12 = Reflect.apply(r25, r2, [r24, r12]);
      r24 = [];
      r24[0] = r12;
      r27 = r10.jsx;
      r25 = r20[4];
      r26 = r25.default;
      r12 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
      r31 = "drawer.search.clear";
      r31 = Reflect.apply(r29, r2, [r31]);
      r12.accessibilityLabel = r31;
      r31 = make29025(r11);
      r12.style = r31;
      r31 = r6.closeSearch;
      r12.onPress = r31;
      r31 = r10.jsx;
      r28 = r28[15];
      r28 = Reflect.apply(r30, r2, [r28]);
      r30 = r28.IconCloseOutline16;
      r28 = {size: 14, color: null};
      r32 = r7.secondary;
      r28.color = r32;
      r28 = Reflect.apply(r31, r2, [r30, r28]);
      r12.children = r28;
      r12 = Reflect.apply(r27, r2, [r26, r12]);
      r24[1] = r12;
      r12 = r6.searchScope;
      r27 = r12.kind;
      r12 = "all";
      r26 = null;
      if (!(r27 === r12)) {
        r28 = r10.jsx;
        r27 = r25.default;
        r12 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
        r30 = "drawer.searchScope.clear";
        r30 = Reflect.apply(r29, r2, [r30]);
        r12.accessibilityLabel = r30;
        r30 = make29026(r11);
        r12.style = r30;
        r30 = r6.clearSearchScope;
        r12.onPress = r30;
        r32 = r10.jsx;
        r30 = r20[6];
        r31 = r30.default;
        r30 = {style: null, numberOfLines: 1, children: null};
        r34 = r13.allChipText;
        r33 = [];
        r33[0] = r34;
        r34 = {color: null};
        r35 = r7.secondary;
        r34.color = r35;
        r33[1] = r34;
        r30.style = r33;
        r33 = "drawer.searchScope.allShort";
        r33 = Reflect.apply(r29, r2, [r33]);
        r30.children = r33;
        r30 = Reflect.apply(r32, r2, [r31, r30]);
        r12.children = r30;
        r26 = Reflect.apply(r28, r2, [r27, r12]);
      }
      r12 = {children: null};
      r24[2] = r26;
      r27 = r10.jsx;
      r26 = r25.default;
      r25 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, style: null, onPress: null, children: null};
      r28 = "drawer.searchScope.a11y";
      r28 = Reflect.apply(r29, r2, [r28]);
      r25.accessibilityLabel = r28;
      r28 = {expanded: null};
      r29 = r6.searchFilterOpen;
      r28.expanded = r29;
      r25.accessibilityState = r28;
      r28 = make29027(r11);
      r25.style = r28;
      r28 = r6.openSearchFilter;
      r25.onPress = r28;
      r30 = r10.jsx;
      r29 = r20[12];
      r28 = {color: null};
      r31 = r7.secondary;
      r28.color = r31;
      r28 = Reflect.apply(r30, r2, [r29, r28]);
      r25.children = r28;
      r25 = Reflect.apply(r27, r2, [r26, r25]);
      r24[3] = r25;
      r21.children = r24;
      r21 = Reflect.apply(r23, r2, [r22, r21]);
      r18[1] = r21;
      r12.children = r18;
      r12 = Reflect.apply(r17, r2, [r14, r12]);
      r14 = {borderColor: null};
      r7 = r7.border;
      r14.borderColor = r7;
      r7 = r6.searchPhase;
      r6 = "open";
      if (!(r7 === r6)) {
        r7 = r8.interpolate;
        r6 = {inputRange: null, outputRange: null};
        r17 = [0, 1];
        r6.inputRange = r17;
        r3 = r20[9];
        r17 = [];
        r17[0] = r3;
        r3 = r15 == r4;
        r18 = void 0;
        if (!(r3)) {
          r18 = r15.width;
        }
        if (!(!(r18 == r4))) {
          r3 = r20[10];
          r18 = r19 - r3;
        }
        r17[1] = r18;
        r6.outputRange = r17;
        r21 = Reflect.apply(r7, r8, [r6]);
        r7 = r8.interpolate;
        r6 = {inputRange: null, outputRange: null};
        r17 = [0, 1];
        r6.inputRange = r17;
        r3 = r15 == r4;
        r18 = void 0;
        if (!(r3)) {
          r18 = r15.left;
        }
        if (!(!(r18 == r4))) {
          r18 = 0;
        }
        r11 = make29018(r11);
        r17 = [];
        r17[0] = r18;
        r17[1] = r0;
        r6.outputRange = r17;
        r20 = Reflect.apply(r7, r8, [r6]);
        r8 = r10.jsx;
        r7 = r9.View;
        r6 = {ref: null, style: null, onLayout: null, accessibilityRole: "search", children: null};
        r6.ref = r16;
        r16 = r13.fieldHost;
        r6.style = r16;
        r6.onLayout = r11;
        r11 = null;
        if (r15) {
          r17 = r10.jsx;
          r15 = r9.Animated;
          r16 = r15.View;
          r15 = {style: null, children: null};
          r19 = r13.field;
          r18 = [];
          r18[0] = r19;
          r18[1] = r14;
          r19 = {width: null, left: null};
          r19.width = r21;
          r19.left = r20;
          r18[2] = r19;
          r15.style = r18;
          r15.children = r12;
          r11 = Reflect.apply(r17, r2, [r16, r15]);
        }
        r6.children = r11;
        r6 = Reflect.apply(r8, r2, [r7, r6]);
        return r6;
      }
      r8 = r10.jsx;
      r7 = r9.View;
      r6 = {style: null, accessibilityRole: "search", children: null};
      r11 = r13.fieldHost;
      r6.style = r11;
      r11 = r10.jsx;
      r10 = r9.View;
      r9 = {style: null, children: null};
      r15 = r13.fieldOpen;
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r9.style = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F29017 · measureAnchor
  function make29017(env) {
    return H.capture(function measureAnchor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[3];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make35109(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29018 · measureHost
  function make29018(env) {
    return H.capture(function measureHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[4];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make35110(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29019
  function make29019(env) {
    return H.capture(function fn29019() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[1];
      r5 = r4.searchPhase;
      r4 = "idle";
      if (!(!(r5 === r4))) {
        r5 = r3[5];
        r4 = r5.setValue;
        r0 = 0;
        r4 = Reflect.apply(r4, r5, [r0]);
        r3 = r3[9];
        r2 = null;
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29020
  function make29020(env) {
    return H.capture(function fn29020() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = r3[1];
      r5 = r4.searchPhase;
      r4 = "expanding";
      if (!(!(r5 === r4))) {
        r4 = r3[8];
        if (r4) {
          r5 = r3[5];
          r4 = r5.setValue;
          r0 = 0;
          r4 = Reflect.apply(r4, r5, [r0]);
          r4 = r3[6];
          r6 = r4.setValue;
          r6 = Reflect.apply(r6, r4, [r0]);
          r3 = r3[7];
          r2 = false;
          if (!(!(r3 === r2))) {
            r11 = env.p;
            r8 = r11[3];
            r7 = r8.Animated;
            r6 = r7.parallel;
            r10 = r8.Animated;
            r9 = r10.spring;
            r3 = {toValue: 1};
            r12 = r11[0];
            r11 = r11[1];
            r13 = r11[12];
            r1 = void 0;
            r13 = Reflect.apply(r12, r1, [r13]);
            r13 = r13.SPRING;
            r14 = r13.swift;
            r15 = r3;
            r13 = H.spread(r15, r14);
            H.own(r3, "useNativeDriver", r2);
            r9 = Reflect.apply(r9, r10, [r5, r3]);
            r3 = [];
            r3[0] = r9;
            r10 = r8.Animated;
            r9 = r10.spring;
            r8 = {toValue: 1};
            r11 = r11[12];
            r11 = Reflect.apply(r12, r1, [r11]);
            r11 = r11.SPRING;
            r14 = r11.swift;
            r15 = r8;
            r11 = H.spread(r15, r14);
            r2 = true;
            H.own(r8, "useNativeDriver", r2);
            r8 = Reflect.apply(r9, r10, [r4, r8]);
            r3[1] = r8;
            r6 = Reflect.apply(r6, r7, [r3]);
            r3 = r6.start;
            r3 = Reflect.apply(r3, r6, []);
            return r1;
          }
          r3 = r5.setValue;
          r0 = 1;
          r3 = Reflect.apply(r3, r5, [r0]);
          r3 = r4.setValue;
          r3 = Reflect.apply(r3, r4, [r0]);
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29021
  function make29021(env) {
    return H.capture(function fn29021() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = r3[1];
      r5 = r4.searchPhase;
      r4 = "closing";
      if (!(!(r5 === r4))) {
        r4 = r3[7];
        r2 = false;
        if (!(!(r4 === r2))) {
          r11 = env.p;
          r7 = r11[3];
          r6 = r7.Animated;
          r5 = r6.parallel;
          r10 = r7.Animated;
          r9 = r10.spring;
          r8 = r3[5];
          r4 = {toValue: 0};
          r12 = r11[0];
          r11 = r11[1];
          r13 = r11[12];
          r1 = void 0;
          r13 = Reflect.apply(r12, r1, [r13]);
          r13 = r13.SPRING;
          r14 = r13.swift;
          r15 = r4;
          r13 = H.spread(r15, r14);
          H.own(r4, "useNativeDriver", r2);
          r8 = Reflect.apply(r9, r10, [r8, r4]);
          r4 = [];
          r4[0] = r8;
          r10 = r7.Animated;
          r9 = r10.spring;
          r8 = r3[6];
          r7 = {toValue: 0};
          r11 = r11[12];
          r11 = Reflect.apply(r12, r1, [r11]);
          r11 = r11.SPRING;
          r14 = r11.swift;
          r15 = r7;
          r11 = H.spread(r15, r14);
          r2 = true;
          H.own(r7, "useNativeDriver", r2);
          r7 = Reflect.apply(r9, r10, [r8, r7]);
          r4[1] = r7;
          r5 = Reflect.apply(r5, r6, [r4]);
          r4 = r5.start;
          r4 = Reflect.apply(r4, r5, []);
          return r1;
        }
        r5 = r3[5];
        r4 = r5.setValue;
        r0 = 0;
        r4 = Reflect.apply(r4, r5, [r0]);
        r4 = r3[6];
        r3 = r4.setValue;
        r3 = Reflect.apply(r3, r4, [r0]);
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29022
  function make29022(env) {
    return H.capture(function fn29022() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[1];
      r3 = r1.searchPhase;
      r1 = "open";
      if (!(!(r3 === r1))) {
        r1 = H.scope(env);
        r3 = globalThis;
        r4 = H.globalValue("setTimeout");
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[13];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.DRAWER_SEARCH_FOCUS_DELAY_MS;
        r2 = make35111(r2);
        r2 = Reflect.apply(r4, r0, [r2, r3]);
        r1[0] = r2;
        r1 = make35112(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29023
  function make29023(env) {
    return H.capture(function fn29023() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[1];
      r5 = r1.refocusTick;
      r4 = r2[10];
      r3 = r4.current;
      if (!(r5 === r3)) {
        r3 = r1.refocusTick;
        r4.current = r3;
        r3 = r1.searchPhase;
        r1 = "open";
        if (!(!(r3 === r1))) {
          r1 = H.scope(env);
          r3 = globalThis;
          r4 = H.globalValue("setTimeout");
          r3 = env.p;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[13];
          r0 = void 0;
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DRAWER_SEARCH_FOCUS_DELAY_MS;
          r2 = make35113(r2);
          r2 = Reflect.apply(r4, r0, [r2, r3]);
          r1[0] = r2;
          r1 = make35114(r1);
          return r1;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29024
  function make29024(env) {
    return H.capture(function fn29024() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[1];
      r2 = r1.searchPhase;
      r1 = "idle";
      if (!(r2 === r1)) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[14];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.claimKeyboard;
        r1 = Reflect.apply(r1, r0, []);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29025 · style
  function make29025(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[14];
      r2 = r0.clearButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29026 · style
  function make29026(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[14];
      r2 = r0.allChip;
      r0 = [];
      r0[0] = r2;
      r2 = {borderColor: null};
      r3 = env;
      r3 = r3[0];
      r4 = r3.border;
      r2.borderColor = r4;
      r0[1] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F29027 · style
  function make29027(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[14];
      r2 = r0.filterButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29028 · style
  function make29028(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[14];
      r2 = r0.iconButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29029 · style
  function make29029(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[14];
      r2 = r0.iconButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29030 · style
  function make29030(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[14];
      r2 = r0.iconButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29031 · onPress
  function make29031(env) {
    return H.capture(function onPress(arg1) {
      const value = env[1];
      const get_openViewOptions = value.openViewOptions;
      const value2 = {x: null, y: null};
      const get_nativeEvent = arg1.nativeEvent;
      const get_pageX = get_nativeEvent.pageX;
      value2.x = get_pageX;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_pageY = get_nativeEvent2.pageY;
      value2.y = get_pageY;
      return Reflect.apply(get_openViewOptions, value, [value2]);
    }, env);
  }

  // F35109
  function make35109(env) {
    return H.capture(function fn35109(arg1, arg2, arg3) {
      const value = env[1];
      const get_noteSearchAnchor = value.noteSearchAnchor;
      const value2 = arg3 / 2;
      const value3 = arg1 + value2;
      Reflect.apply(get_noteSearchAnchor, value, [value3]);
      return void 0;
    }, env);
  }

  // F35110
  function make35110(env) {
    return H.capture(function fn35110(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r6 = arg3;
      r5 = r4[1];
      r11 = r5.searchAnchor;
      r3 = null;
      if (!(r11 == r3)) {
        r10 = arg1;
        r5 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r9 = H.globalValue("Math");
        r5 = r9.min;
        r12 = env.p;
        r3 = r12[9];
        r1 = r6 - r3;
        r10 = r11 - r10;
        r0 = 12;
        r0 = r10 - r0;
        r5 = Reflect.apply(r5, r9, [r1, r0]);
        r0 = 0;
        r7 = Reflect.apply(r7, r8, [r0, r5]);
      } else {
        r5 = globalThis;
        r8 = H.globalValue("Math");
        r5 = r8.max;
        r0 = 2;
        r2 = r6 / r0;
        r1 = 0;
        r0 = 12;
        r0 = r2 - r0;
        r7 = Reflect.apply(r5, r8, [r1, r0]);
      }
      r5 = r4[9];
      r4 = {left: null, width: null};
      r4.left = r7;
      r4.width = r6;
      r3 = void 0;
      r4 = Reflect.apply(r5, r3, [r4]);
      return r3;
    }, env);
  }

  // F35111
  function make35111(env) {
    return H.capture(function fn35111() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[2];
      r3 = r1.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.focus;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F35112
  function make35112(env) {
    return H.capture(function fn35112() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F35113
  function make35113(env) {
    return H.capture(function fn35113() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[2];
      r3 = r1.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.focus;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F35114
  function make35114(env) {
    return H.capture(function fn35114() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make2791(void 0);
};
