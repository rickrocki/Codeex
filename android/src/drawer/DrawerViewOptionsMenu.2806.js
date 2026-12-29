// Metro 2806 · DrawerViewOptionsMenu
module.exports = function(H) {
  // F2807
  function make2807(env) {
    return H.capture(function module2806(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerViewOptionsMenu = make18369(scope);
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = 120;
      scope[9] = 200;
      scope[10] = 12;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {panel: null, labelRow: null, labelText: null, row: null, rowText: null, separator: null};
      const value17 = {position: "absolute", minWidth: 120, borderRadius: 12, borderCurve: "continuous", borderWidth: 1, paddingVertical: 6};
      value16.panel = value17;
      const value18 = {height: 28, justifyContent: "center", paddingHorizontal: 12};
      value16.labelRow = value18;
      const value19 = {fontSize: 12, lineHeight: 16};
      value16.labelText = value19;
      const value20 = {height: 36, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 12, borderRadius: 8, marginHorizontal: 4};
      value16.row = value20;
      const value21 = {fontSize: 14, lineHeight: 20};
      value16.rowText = value21;
      const value22 = {height: null, marginVertical: 4, marginHorizontal: 12};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.height = get_hairlineWidth;
      value16.separator = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[11] = value23;
      return void 0;
    }, env);
  }

  // F18369 · DrawerViewOptionsMenu
  function make18369(env) {
    return H.capture(function DrawerViewOptionsMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      r16 = env;
      r22 = H.scope(env);
      r6 = arg1;
      r25 = r6.colors;
      r22[0] = r25;
      r35 = r6.palette;
      r22[1] = r35;
      r6 = r6.chrome;
      r1 = void 0;
      r22[2] = r1;
      r22[3] = r1;
      r22[4] = r1;
      r22[5] = r1;
      r22[6] = r1;
      r22[7] = r1;
      r22[8] = r1;
      r22[9] = r1;
      r22[10] = r1;
      r22[11] = r1;
      r22[12] = r1;
      r22[13] = r1;
      r22[14] = r1;
      r22[15] = r1;
      r22[16] = r1;
      r22[17] = r1;
      r22[18] = r1;
      r22[19] = r1;
      r11 = r16[0];
      r8 = r16[1];
      r7 = r8[8];
      r7 = Reflect.apply(r11, r1, [r7]);
      r7 = r7.useT;
      r24 = Reflect.apply(r7, r1, []);
      r7 = r8[9];
      r7 = Reflect.apply(r11, r1, [r7]);
      r7 = r7.useArchivedView;
      r18 = Reflect.apply(r7, r1, []);
      r18 = false;
      r22[2] = r18;
      r10 = r6.viewOptionsPoint;
      r22[3] = r10;
      r27 = r6.orderBy;
      r19 = r6.groupMode;
      r22[4] = r19;
      r13 = r6.closeViewOptions;
      r22[5] = r13;
      r7 = r6.pickOrderBy;
      r22[6] = r7;
      r6 = r6.pickGroupMode;
      r22[7] = r6;
      r6 = r8[10];
      r6 = Reflect.apply(r11, r1, [r6]);
      r6 = r6.useWindowSize;
      r6 = Reflect.apply(r6, r1, []);
      r22[8] = r6;
      r6 = r8[11];
      r6 = Reflect.apply(r11, r1, [r6]);
      r6 = r6.useSafeAreaInsets;
      r6 = Reflect.apply(r6, r1, []);
      r22[9] = r6;
      r7 = r16[2];
      r6 = r7.useRef;
      r4 = null;
      r9 = Reflect.apply(r6, r1, [r4]);
      r22[10] = r9;
      r6 = r7.useRef;
      r6 = Reflect.apply(r6, r1, [r4]);
      r22[11] = r6;
      r6 = r7.useState;
      r12 = Reflect.apply(r6, r1, [r4]);
      r15 = r12;
      r6 = H.begin(r15);
      r12 = r15;
      step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
      r14 = r6;
      r3 = r14 === r1;
      r14 = void 0;
      if (!(r3)) {
        r14 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r17 = r6;
        r2 = r17 === r1;
        r12 = void 0;
        r3 = r2;
        if (!(r2)) {
          r12 = r15;
          r3 = r2;
        }
      }
      r22[12] = r12;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r7.useRef;
      r6 = Reflect.apply(r6, r1, [r4]);
      r12 = r7.useRef;
      r12 = Reflect.apply(r12, r1, [r4]);
      r22[13] = r12;
      r12 = r7.useRef;
      r0 = 0;
      r12 = Reflect.apply(r12, r1, [r0]);
      r22[14] = r12;
      r12 = r7.useRef;
      r3 = false;
      r12 = Reflect.apply(r12, r1, [r3]);
      r22[15] = r12;
      r17 = r7.useMemo;
      r15 = [];
      r15[0] = r18;
      r15[1] = r19;
      r12 = make29123(r22);
      r12 = Reflect.apply(r17, r1, [r12, r15]);
      r22[16] = r12;
      r23 = "";
      r17 = r23;
      if (r10) {
        r21 = r10.x;
        r20 = r10.y;
        r12 = globalThis;
        r12 = H.globalValue("HermesInternal");
        r15 = r12.concat;
        r12 = ":";
        r17 = Reflect.apply(r15, r23, [r21, r12, r20]);
      }
      r22[17] = r17;
      r20 = r7.useMemo;
      r15 = [];
      r15[0] = r10;
      r12 = make29124(r22);
      r20 = Reflect.apply(r20, r1, [r12, r15]);
      r12 = r20;
      if (r14) {
        r15 = r14.key;
        r12 = r20;
        if (!(!(r15 === r17))) {
          r12 = r14.box;
        }
      }
      if (r12) {
        r6.current = r12;
      }
      r2 = !r10;
      r2 = !r2;
      if (r2) {
        r5 = !r12;
        r2 = !r5;
      }
      r22[18] = r2;
      r8 = r8[13];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = r8.useMenuPresence;
      r21 = Reflect.apply(r8, r1, [r2]);
      r11 = r7.useEffect;
      r8 = [];
      r8[0] = r10;
      r7 = make29125(r22);
      r7 = Reflect.apply(r11, r1, [r7, r8]);
      r23 = r6.current;
      r22[19] = r23;
      r30 = r16[7];
      r8 = r30.jsx;
      r26 = r16[3];
      r7 = r26.View;
      r6 = {ref: null, style: null, pointerEvents: null, children: null};
      r6.ref = r9;
      r9 = r26.StyleSheet;
      r9 = r9.absoluteFill;
      r6.style = r9;
      r17 = "none";
      r9 = r17;
      if (r10) {
        r9 = "auto";
      }
      r6.pointerEvents = r9;
      r10 = r21.mounted;
      r9 = null;
      if (r10) {
        r9 = null;
        if (r23) {
          r12 = r30.jsx;
          r11 = r26.TouchableOpacity;
          r10 = {activeOpacity: 1, style: null, onPress: null, importantForAccessibility: "no", accessibilityElementsHidden: true, children: null};
          r14 = r26.StyleSheet;
          r14 = r14.absoluteFill;
          r10.style = r14;
          r10.onPress = r13;
          r15 = r30.jsxs;
          r13 = r16[4];
          r13 = r13.default;
          r14 = r13.View;
          r13 = {style: null, pointerEvents: null, accessibilityRole: "menu", accessibilityLabel: null, onLayout: null, children: null};
          r33 = r16[11];
          r28 = r33.panel;
          r20 = [];
          r20[0] = r28;
          r20[1] = r23;
          r23 = {backgroundColor: null, borderColor: null};
          r28 = r25.menuBg;
          r23.backgroundColor = r28;
          r25 = r25.menuBorder;
          r23.borderColor = r25;
          r20[2] = r23;
          r21 = r21.contentStyle;
          r20[3] = r21;
          r13.style = r20;
          if (r2) {
            r17 = "auto";
          }
          r25 = make29126(r22);
          r13.pointerEvents = r17;
          r17 = "drawer.viewOptions.title";
          r17 = Reflect.apply(r24, r1, [r17]);
          r13.accessibilityLabel = r17;
          r17 = make29127(r22);
          r13.onLayout = r17;
          r17 = "drawer.viewOptions.groupBy";
          r31 = Reflect.apply(r24, r1, [r17]);
          r21 = r30.jsx;
          r20 = r26.View;
          r17 = {style: null, children: null};
          r23 = r33.labelRow;
          r17.style = r23;
          r29 = r30.jsx;
          r23 = r16[5];
          r28 = r23.default;
          r16 = {style: null, children: null};
          r34 = r33.labelText;
          r32 = [];
          r32[0] = r34;
          r34 = {color: null};
          r36 = r35.tertiary;
          r34.color = r36;
          r32[1] = r34;
          r16.style = r32;
          r16.children = r31;
          r16 = Reflect.apply(r29, r1, [r28, r16]);
          r17.children = r16;
          r16 = "group-by";
          r17 = Reflect.apply(r21, r1, [r20, r17, r16]);
          r16 = [];
          r16[0] = r17;
          r17 = "drawer.view.workspaces";
          r39 = Reflect.apply(r24, r1, [r17]);
          r40 = "group-workspace";
          r37 = make29128(r22);
          r28 = "workspace";
          r38 = r19 === r28;
          r41 = void 0;
          r17 = Reflect.apply(r25, r41, [r40, r39, r38, r37]);
          r16[1] = r17;
          r17 = "drawer.viewOptions.group.tree";
          r39 = Reflect.apply(r24, r1, [r17]);
          r40 = "group-workspace-tree";
          r37 = make29129(r22);
          r28 = "workspace-tree";
          r38 = r19 === r28;
          r41 = void 0;
          r17 = Reflect.apply(r25, r41, [r40, r39, r38, r37]);
          r16[2] = r17;
          r17 = "drawer.view.sessions";
          r39 = Reflect.apply(r24, r1, [r17]);
          r17 = "sessions";
          r2 = r19 === r17;
          r40 = "group-sessions";
          r37 = make29130(r22);
          r41 = void 0;
          r38 = r2;
          r17 = Reflect.apply(r25, r41, [r40, r39, r38, r37]);
          r16[3] = r17;
          r17 = null;
          if (!(r18)) {
            r17 = null;
            if (!(r2)) {
              r20 = r30.jsxs;
              r19 = r30.Fragment;
              r18 = {children: null};
              r21 = "drawer.select.enter";
              r39 = Reflect.apply(r24, r1, [r21]);
              r40 = "multi-select";
              r37 = make29131(r22);
              r41 = void 0;
              r38 = false;
              r28 = Reflect.apply(r25, r41, [r40, r39, r38, r37]);
              r21 = [];
              r21[0] = r28;
              r31 = r30.jsx;
              r29 = r26.View;
              r28 = {style: null};
              r34 = r33.separator;
              r32 = [];
              r32[0] = r34;
              r34 = {backgroundColor: null};
              r36 = r35.border;
              r34.backgroundColor = r36;
              r32[1] = r34;
              r28.style = r32;
              r28 = Reflect.apply(r31, r1, [r29, r28]);
              r21[1] = r28;
              r28 = "drawer.viewOptions.orderBy";
              r32 = Reflect.apply(r24, r1, [r28]);
              r29 = r30.jsx;
              r28 = r26.View;
              r26 = {style: null, children: null};
              r31 = r33.labelRow;
              r26.style = r31;
              r31 = r30.jsx;
              r30 = r23.default;
              r23 = {style: null, children: null};
              r34 = r33.labelText;
              r33 = [];
              r33[0] = r34;
              r34 = {color: null};
              r35 = r35.tertiary;
              r34.color = r35;
              r33[1] = r34;
              r23.style = r33;
              r23.children = r32;
              r23 = Reflect.apply(r31, r1, [r30, r23]);
              r26.children = r23;
              r23 = "order-by";
              r23 = Reflect.apply(r29, r1, [r28, r26, r23]);
              r21[2] = r23;
              r23 = "drawer.viewOptions.order.manual";
              r39 = Reflect.apply(r24, r1, [r23]);
              r40 = "order-manual";
              r37 = make29132(r22);
              r29 = "manual";
              r38 = r27 === r29;
              r41 = void 0;
              r23 = Reflect.apply(r25, r41, [r40, r39, r38, r37]);
              r21[3] = r23;
              r23 = "drawer.viewOptions.order.updated";
              r39 = Reflect.apply(r24, r1, [r23]);
              r40 = "order-updated";
              r37 = make29133(r22);
              r26 = "updated";
              r38 = r27 === r26;
              r41 = void 0;
              r22 = Reflect.apply(r25, r41, [r40, r39, r38, r37]);
              r21[4] = r22;
              r18.children = r21;
              r17 = Reflect.apply(r20, r1, [r19, r18]);
            }
          }
          r16[4] = r17;
          r13.children = r16;
          r13 = Reflect.apply(r15, r1, [r14, r13]);
          r10.children = r13;
          r9 = Reflect.apply(r12, r1, [r11, r10]);
        }
      }
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F29123
  function make29123(env) {
    return H.capture(function fn29123() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[2];
      if (!(r2)) {
        r2 = r1[4];
        r1 = "sessions";
        if (!(r2 === r1)) {
          r0 = 289;
          return r0;
        }
      }
      r0 = 148;
      return r0;
    }, env);
  }

  // F29124
  function make29124(env) {
    return H.capture(function fn29124() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = env;
      r5 = r7[3];
      r0 = null;
      if (!(r5)) {
        return r0;
      }
      r2 = r7[13];
      r4 = r2.current;
      if (!(!(r4 == r0))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[12];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        r3 = r2.recallMenuLayer;
        r2 = r7[8];
        r4 = Reflect.apply(r3, r1, [r2]);
      }
      if (!(!(r4 == r0))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[12];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r8 = r2.menuLayerRectEstimate;
        r2 = r7[8];
        r6 = r2.width;
        r3 = r2.height;
        r2 = r7[9];
        r2 = r2.top;
        r4 = Reflect.apply(r8, r0, [r6, r3, r2]);
      }
      r6 = env.p;
      r3 = r6[0];
      r2 = r6[1];
      r2 = r2[12];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.menuBoxForPoint;
      r2 = {topGap: null, minWidth: null, maxWidth: null, height: null};
      r1 = r6[10];
      r2.topGap = r1;
      r1 = r6[8];
      r2.minWidth = r1;
      r1 = r6[9];
      r2.maxWidth = r1;
      r6 = r7[14];
      r6 = r6.current;
      if (!(r6)) {
        r6 = r7[16];
      }
      r2.height = r6;
      r2 = Reflect.apply(r3, r0, [r5, r4, r2]);
      return r2;
    }, env);
  }

  // F29125
  function make29125(env) {
    return H.capture(function fn29125() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = r3[3];
      r5 = r3[11];
      if (!(r4)) {
        r1 = null;
        r5.current = r1;
        r2 = r3[12];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r2 = H.scope(env);
      r5.current = r4;
      r5 = r3[15];
      r0 = false;
      r5.current = r0;
      r8 = r4.x;
      r7 = r4.y;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = ":";
      r4 = "";
      r4 = Reflect.apply(r6, r4, [r8, r5, r7]);
      r2[0] = r4;
      r3 = r3[10];
      r4 = r3.current;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.measureInWindow;
        r2 = make35139(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29126 · row
  function make29126(env) {
    return H.capture(function row(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = env;
      r8 = arg3;
      r1 = env.p;
      r7 = r1[7];
      r4 = r7.jsxs;
      r2 = r1[6];
      r3 = r2.default;
      r2 = {style: null, activeOpacity: 0.6, onPress: null, accessibilityRole: "menuitem", accessibilityState: null, children: null};
      r11 = r1[11];
      r5 = r11.row;
      r2.style = r5;
      r5 = arg4;
      r2.onPress = r5;
      r5 = {selected: null};
      r5.selected = r8;
      r2.accessibilityState = r5;
      r10 = r7.jsx;
      r5 = r1[5];
      r6 = r5.default;
      r5 = {style: null, numberOfLines: 1, children: null};
      r12 = r11.rowText;
      r11 = [];
      r11[0] = r12;
      r12 = {color: null};
      r13 = r9[0];
      r13 = r13.text;
      r12.color = r13;
      r11[1] = r12;
      r5.style = r11;
      r11 = arg2;
      r5.children = r11;
      r0 = void 0;
      r6 = Reflect.apply(r10, r0, [r6, r5]);
      r5 = [];
      r5[0] = r6;
      r6 = null;
      if (r8) {
        r8 = r7.jsx;
        r7 = r1[0];
        r1 = r1[1];
        r1 = r1[14];
        r1 = Reflect.apply(r7, r0, [r1]);
        r7 = r1.IconCheckOutline16;
        r1 = {size: 14, color: null};
        r9 = r9[1];
        r9 = r9.primary;
        r1.color = r9;
        r6 = Reflect.apply(r8, r0, [r7, r1]);
      }
      r1 = arg1;
      r5[1] = r6;
      r2.children = r5;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F29127 · onLayout
  function make29127(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r3 = r3.nativeEvent;
            r3 = r3.layout;
            r10 = r3.height;
            r0 = 0;
            if (r10 > r0) { block = 29; continue; }
            r1 = void 0;
            return r1;
          case 29:
            r6 = env;
            r3 = r6[14];
            r3.current = r10;
            r1 = r6[18];
            if (!r1) { block = 228; continue; }
            r3 = r6[15];
            r4 = r3.current;
            if (r4) { block = 228; continue; }
            r4 = r6[11];
            r9 = r4.current;
            r4 = r6[13];
            r8 = r4.current;
            if (!r9) { block = 98; continue; }
            if (!r8) { block = 98; continue; }
            r4 = r6[19];
            if (r4) { block = 102; continue; }
          case 98:
            r1 = void 0;
            return r1;
          case 102:
            r11 = env.p;
            r7 = r11[0];
            r5 = r11[1];
            r5 = r5[12];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r7 = r5.menuBoxForPoint;
            r5 = {topGap: null, minWidth: null, maxWidth: null, height: null};
            r2 = r11[10];
            r5.topGap = r2;
            r2 = r11[8];
            r5.minWidth = r2;
            r2 = r11[9];
            r5.maxWidth = r2;
            r5.height = r10;
            r5 = Reflect.apply(r7, r1, [r9, r8, r5]);
            r7 = r5.top;
            r4 = r4.top;
            if (r7 === r4) { block = 226; continue; }
            r2 = true;
            r3.current = r2;
            r4 = r6[12];
            r3 = {key: null, box: null};
            r6 = r6[17];
            r3.key = r6;
            r3.box = r5;
            r3 = Reflect.apply(r4, r1, [r3]);
            return r1;
          case 226:
            return r1;
          case 228:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29128
  function make29128(env) {
    return H.capture(function fn29128() {
      const value = env[7];
      return value("workspace");
    }, env);
  }

  // F29129
  function make29129(env) {
    return H.capture(function fn29129() {
      const value = env[7];
      return value("workspace-tree");
    }, env);
  }

  // F29130
  function make29130(env) {
    return H.capture(function fn29130() {
      const value = env[7];
      return value("sessions");
    }, env);
  }

  // F29131
  function make29131(env) {
    return H.capture(function fn29131() {
      const value = env[5];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[15];
      const value5 = value2(value4);
      const get_enterDrawerSelection = value5.enterDrawerSelection;
      get_enterDrawerSelection();
      return void 0;
    }, env);
  }

  // F29132
  function make29132(env) {
    return H.capture(function fn29132() {
      const value = env[6];
      return value("manual");
    }, env);
  }

  // F29133
  function make29133(env) {
    return H.capture(function fn29133() {
      const value = env[6];
      return value("updated");
    }, env);
  }

  // F35139
  function make35139(env) {
    return H.capture(function fn35139(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = env.p;
      r2 = r9[11];
      r2 = r2.current;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r5 = arg1;
      r4 = arg2;
      r3 = arg3;
      r2 = arg4;
      r7 = {x: null, y: null, width: null, height: null};
      r7.x = r5;
      r7.y = r4;
      r7.width = r3;
      r7.height = r2;
      r8 = env.p.p;
      r5 = r8[0];
      r4 = r8[1];
      r2 = r4[12];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.menuLayerFitsPoint;
      r6 = r9[3];
      r2 = Reflect.apply(r2, r0, [r7, r6]);
      if (!(r2)) {
        return r0;
      }
      r10 = env;
      r2 = r9[13];
      r2.current = r7;
      r2 = r4[12];
      r2 = Reflect.apply(r5, r0, [r2]);
      r3 = r2.rememberMenuLayer;
      r2 = r9[8];
      r2 = Reflect.apply(r3, r0, [r7, r2]);
      r3 = r9[12];
      r2 = {key: null, box: null};
      r10 = r10[0];
      r2.key = r10;
      r4 = r4[12];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.menuBoxForPoint;
      r4 = {topGap: null, minWidth: null, maxWidth: null, height: null};
      r1 = r8[10];
      r4.topGap = r1;
      r1 = r8[8];
      r4.minWidth = r1;
      r1 = r8[9];
      r4.maxWidth = r1;
      r8 = r9[14];
      r8 = r8.current;
      if (!(r8)) {
        r8 = r9[16];
      }
      r4.height = r8;
      r4 = Reflect.apply(r5, r0, [r6, r7, r4]);
      r2.box = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  return make2807(void 0);
};
