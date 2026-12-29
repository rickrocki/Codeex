// Metro 2705 · ChatHeaderMenu
module.exports = function(H) {
  // F2706
  function make2706(env) {
    return H.capture(function module2705(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make17990(scope);
      scope[14] = make17991(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17989(scope);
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
      scope[8] = 128;
      scope[9] = 168;
      scope[10] = 280;
      scope[11] = 4;
      scope[12] = 8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {button: null, layer: null, panel: null, row: null, rowLabel: null, toggleLabel: null, toggleSwitch: null};
      const value17 = {width: null, height: null, alignItems: "center", justifyContent: "center"};
      const value18 = dependencies[12];
      const imported11 = metroRequire(value18);
      const get_TOP_BAR_CONTROL_SIZE = imported11.TOP_BAR_CONTROL_SIZE;
      value17.width = get_TOP_BAR_CONTROL_SIZE;
      const value19 = dependencies[12];
      const imported12 = metroRequire(value19);
      const get_TOP_BAR_CONTROL_SIZE2 = imported12.TOP_BAR_CONTROL_SIZE;
      value17.height = get_TOP_BAR_CONTROL_SIZE2;
      value16.button = value17;
      const value20 = {flex: 1};
      value16.layer = value20;
      const value21 = {position: "absolute", minWidth: 128, borderRadius: 12, borderCurve: "continuous", borderWidth: 1, paddingVertical: 4};
      value16.panel = value21;
      const value22 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, paddingHorizontal: 12};
      value16.row = value22;
      const value23 = {fontSize: 15, flexShrink: 1};
      value16.rowLabel = value23;
      const value24 = {flexShrink: 1};
      value16.toggleLabel = value24;
      const value25 = {marginLeft: "auto"};
      value16.toggleSwitch = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[15] = value26;
      return void 0;
    }, env);
  }

  // F17989 · ChatHeaderMenu
  function make17989(env) {
    return H.capture(function ChatHeaderMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, step;
      r8 = arg1;
      r2 = void 0;
      r35 = false;
      r25 = env;
      r28 = H.scope(env);
      r39 = r8.leadingAction;
      r28[0] = r39;
      r36 = null;
      r27 = void 0;
      r26 = r8.onBackHome;
      r28[3] = r26;
      r28[4] = r2;
      r28[5] = r2;
      r28[6] = r2;
      r28[7] = r2;
      r28[8] = r2;
      r28[9] = r2;
      r28[10] = r2;
      r28[11] = r2;
      r28[12] = r2;
      r28[13] = r2;
      r28[14] = r2;
      r31 = r25[0];
      r29 = r25[1];
      r8 = r29[8];
      r8 = Reflect.apply(r31, r2, [r8]);
      r8 = r8.useTheme;
      r8 = Reflect.apply(r8, r2, []);
      r33 = r8.colors;
      r8 = H.pilot.codeexAppearance;
      r33 = Reflect.apply(r8, r2, [r33]);
      r8 = r29[9];
      r8 = Reflect.apply(r31, r2, [r8]);
      r8 = r8.useT;
      r30 = Reflect.apply(r8, r2, []);
      r9 = r25[2];
      r8 = r9.useRef;
      r5 = null;
      r14 = Reflect.apply(r8, r2, [r5]);
      r28[4] = r14;
      r8 = r9.useRef;
      r21 = Reflect.apply(r8, r2, [r5]);
      r28[5] = r21;
      r8 = r9.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r28[6] = r8;
      r8 = r9.useState;
      r3 = false;
      r10 = Reflect.apply(r8, r2, [r3]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r3 = r12 === r2;
      r19 = void 0;
      if (!(r3)) {
        r19 = r10;
      }
      r28[7] = r19;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r2;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r28[8] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r9.useState;
      r10 = Reflect.apply(r8, r2, [r5]);
      r12 = r10;
      r8 = H.begin(r12);
      r10 = r12;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r11 = r8;
      r3 = r11 === r2;
      r11 = void 0;
      if (!(r3)) {
        r11 = r10;
      }
      r28[9] = r11;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r13 = r8;
        r4 = r13 === r2;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r12;
          r3 = r4;
        }
      }
      r28[10] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r9.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      if (r11) {
        r8.current = r11;
      }
      r20 = r11;
      if (!(!(r20 == r5))) {
        r20 = r8.current;
      }
      r8 = r25[3];
      r10 = [];
      r10[0] = r19;
      r10[1] = r20;
      r24 = H.pilot.codeexMenuMotion;
      r24 = Reflect.apply(r24, r2, [r9, r8, r10]);
      r12 = r9.useSyncExternalStore;
      r8 = r29[11];
      r8 = Reflect.apply(r31, r2, [r8]);
      r10 = r8.subscribeChatViewMode;
      r8 = r29[11];
      r8 = Reflect.apply(r31, r2, [r8]);
      r8 = r8.getChatViewMode;
      r34 = Reflect.apply(r12, r2, [r10, r8]);
      r28[11] = r34;
      r12 = r9.useCallback;
      r10 = [];
      r8 = make28494(r28);
      r8 = Reflect.apply(r12, r2, [r8, r10]);
      r28[12] = r8;
      r13 = r9.useCallback;
      r12 = [];
      r12[0] = r8;
      r10 = make28495(r28);
      r18 = Reflect.apply(r13, r2, [r10, r12]);
      r10 = r9.useEffect;
      r9 = [];
      r9[0] = r19;
      r9[1] = r11;
      r9[2] = r8;
      r8 = make28496(r28);
      r8 = Reflect.apply(r10, r2, [r8, r9]);
      r22 = make28498(r28);
      r28[13] = r22;
      r8 = make28499(r28);
      r28[14] = r8;
      r3 = !r36;
      r3 = !r3;
      if (!(r3)) {
        r3 = r25[8];
      } else {
        r3 = r25[9];
      }
      r4 = r20 == r5;
      r16 = void 0;
      if (!(r4)) {
        r8 = r20.layer;
        r16 = r8.width;
      }
      if (!(!(r16 == r5))) {
        r16 = 0;
      }
      r4 = r20 == r5;
      r8 = void 0;
      if (!(r4)) {
        r8 = r20.button;
      }
      r4 = !r8;
      r6 = !r4;
      if (r6) {
        r9 = r8.x;
        r10 = r8.width;
        r0 = 2;
        r1 = r10 / r0;
        r9 = r9 + r1;
        r0 = r16 / r0;
        r6 = r9 < r0;
      }
      r11 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r4 = r25[12];
      r0 = r16 - r3;
      r0 = r0 - r4;
      r13 = Reflect.apply(r9, r10, [r4, r0]);
      r42 = void 0;
      if (r8) {
        r42 = void 0;
        if (r6) {
          r12 = H.globalValue("Math");
          r10 = r12.min;
          r17 = H.globalValue("Math");
          r15 = r17.max;
          r9 = r8.x;
          r9 = Reflect.apply(r15, r17, [r4, r9]);
          r42 = Reflect.apply(r10, r12, [r9, r13]);
        }
      }
      r41 = void 0;
      if (r8) {
        r41 = void 0;
        if (!(r6)) {
          r12 = H.globalValue("Math");
          r10 = r12.min;
          r17 = H.globalValue("Math");
          r15 = r17.max;
          r23 = r8.x;
          r9 = r8.width;
          r9 = r23 + r9;
          r9 = r16 - r9;
          r9 = Reflect.apply(r15, r17, [r4, r9]);
          r41 = Reflect.apply(r10, r12, [r9, r13]);
        }
      }
      r38 = r3;
      if (r8) {
        r12 = H.globalValue("Math");
        r10 = r12.min;
        r7 = r25[10];
        r13 = H.globalValue("Math");
        r9 = r13.max;
        if (!(r6)) {
          r15 = r41;
          if (!(!(r15 == r5))) {
            r15 = 0;
          }
        } else {
          r17 = r42;
          if (!(!(r17 == r5))) {
            r17 = 0;
          }
          r15 = r17;
        }
        r15 = r16 - r15;
        r0 = r15 - r4;
        r9 = Reflect.apply(r9, r13, [r3, r0]);
        r38 = Reflect.apply(r10, r12, [r7, r9]);
      }
      if (!(r8)) {
        r9 = r29[12];
        r9 = Reflect.apply(r31, r2, [r9]);
        r9 = r9.TOP_BAR_CONTENT_HEIGHT;
        r9 = r4 + r9;
        r7 = r25[11];
        r40 = r9 + r7;
      } else {
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r12 = H.globalValue("Math");
        r11 = r12.min;
        r13 = r8.y;
        r8 = r8.height;
        r8 = r13 + r8;
        r7 = r25[11];
        r8 = r8 + r7;
        r7 = r20 == r5;
        r13 = void 0;
        if (!(r7)) {
          r15 = r20.layer;
          r13 = r15.height;
        }
        if (!(!(r13 == r5))) {
          r13 = 0;
        }
        r0 = 2;
        r0 = r13 / r0;
        r8 = Reflect.apply(r11, r12, [r8, r0]);
        r40 = Reflect.apply(r9, r10, [r4, r8]);
      }
      r13 = make28497(r28);
      r32 = r25[7];
      r10 = r32.jsxs;
      r9 = r32.Fragment;
      r12 = r32.jsx;
      r37 = r25[3];
      r11 = r37.TouchableOpacity;
      r8 = {ref: null, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 8, children: null};
      r8.ref = r14;
      r23 = r25[15];
      r14 = r23.button;
      r8.style = r14;
      r8.onPress = r13;
      r13 = "chat.header.menu";
      r13 = Reflect.apply(r30, r2, [r13]);
      r8.accessibilityLabel = r13;
      r15 = r32.jsx;
      r13 = r29[13];
      r13 = Reflect.apply(r31, r2, [r13]);
      r14 = r13.IconEllipsisOutline16;
      if (!(r19)) {
        r16 = r33.text;
      } else {
        r16 = r33.accent;
      }
      r13 = {size: 20, color: null};
      r13.color = r16;
      r13 = Reflect.apply(r15, r2, [r14, r13]);
      r8.children = r13;
      r8 = Reflect.apply(r12, r2, [r11, r8]);
      r11 = [];
      r11[0] = r8;
      r8 = r24.mounted;
      r12 = null;
      if (r8) {
        r14 = r32.jsx;
        r13 = r37.Modal;
        r8 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, statusBarTranslucent: true, children: null};
        r0 = true;
        r8.visible = r0;
        r8.onRequestClose = r22;
        r17 = r32.jsxs;
        r16 = r37.View;
        r15 = {ref: null, style: null, onLayout: null, pointerEvents: null, children: null};
        r15.ref = r21;
        r21 = r23.layer;
        r15.style = r21;
        r15.onLayout = r18;
        r18 = "none";
        if (r19) {
          r18 = "auto";
        }
        r15.pointerEvents = r18;
        r21 = H.pilot.codeexGlassHost;
        r15 = Reflect.apply(r21, r2, [r15]);
        r21 = r32.jsx;
        r19 = r37.TouchableOpacity;
        r18 = {activeOpacity: 1, style: null, onPress: null, importantForAccessibility: "no", accessibilityElementsHidden: true};
        r37 = r37.StyleSheet;
        r37 = r37.absoluteFill;
        r18.style = r37;
        r18.onPress = r22;
        r19 = Reflect.apply(r21, r2, [r19, r18]);
        r18 = [];
        r18[0] = r19;
        r19 = null;
        if (r20) {
          r22 = r32.jsxs;
          r20 = r25[3];
          r20 = r20.Animated;
          r21 = r20.View;
          r20 = {style: null, accessibilityViewIsModal: true, children: null};
          r37 = r23.panel;
          r23 = H.pilot.codeexMenuStyle;
          r37 = Reflect.apply(r23, r2, [r37]);
          r23 = [];
          r23[0] = r37;
          r37 = {left: null, right: null, top: null, minWidth: null, maxWidth: null, backgroundColor: null, borderColor: null};
          r37.left = r42;
          r37.right = r41;
          r37.top = r40;
          r37.minWidth = r3;
          r37.maxWidth = r38;
          r38 = r33.menuBg;
          r37.backgroundColor = r38;
          r38 = r33.menuBorder;
          r37.borderColor = r38;
          r23[1] = r37;
          r24 = r24.contentStyle;
          r23[2] = r24;
          r20.style = r23;
          r24 = null;
          if (r39) {
            r38 = r32.jsx;
            r37 = r25[13];
            r23 = {icon: null, label: null, onPress: null};
            r40 = r39.icon;
            r23.icon = r40;
            r39 = r39.label;
            r23.label = r39;
            r39 = make28500(r28);
            r23.onPress = r39;
            r24 = Reflect.apply(r38, r2, [r37, r23]);
          }
          r23 = [];
          r23[0] = r24;
          r37 = r32.jsx;
          r38 = r25[13];
          r39 = {icon: null, label: null, onPress: null};
          r40 = r29[13];
          r40 = Reflect.apply(r31, r2, [r40]);
          r40 = r40.IconFolderOutline18;
          r41 = {size: 18, color: null};
          r42 = r33.text;
          r41.color = r42;
          r40 = Reflect.apply(r37, r2, [r40, r41]);
          r39.icon = r40;
          r40 = "文件互传";
          r39.label = r40;
          r40 = r28[13];
          r41 = H.pilot.codeexTransferMenuAction;
          r40 = Reflect.apply(r41, r2, [r40]);
          r39.onPress = r40;
          r24 = Reflect.apply(r37, r2, [r38, r39]);
          r23[1] = r24;
          r24 = null;
          if (r26) {
            r27 = r32.jsx;
            r26 = r25[13];
            r25 = {icon: null, label: null, onPress: null};
            r32 = r32.jsx;
            r29 = r29[13];
            r29 = Reflect.apply(r31, r2, [r29]);
            r31 = r29.IconArrowLeftOutline18;
            r29 = {size: 18, color: null};
            r33 = r33.text;
            r29.color = r33;
            r29 = Reflect.apply(r32, r2, [r31, r29]);
            r25.icon = r29;
            r29 = "chat.header.backHome";
            r29 = Reflect.apply(r30, r2, [r29]);
            r25.label = r29;
            r28 = make28503(r28);
            r25.onPress = r28;
            r24 = Reflect.apply(r27, r2, [r26, r25]);
          }
          r23[2] = r24;
          r20.children = r23;
          r0 = H.pilot.codeexMenuPanel;
          r20 = Reflect.apply(r0, r2, [r20]);
          r19 = Reflect.apply(r22, r2, [r21, r20]);
        }
        r18[1] = r19;
        r15.children = r18;
        r15 = Reflect.apply(r17, r2, [r16, r15]);
        r8.children = r15;
        r12 = Reflect.apply(r14, r2, [r13, r8]);
      }
      r8 = {children: null};
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      return r8;
    }, env);
  }

  // F17990 · MenuRow
  function make17990(env) {
    return H.capture(function MenuRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r5 = arg1;
            r3 = r11[0];
            r2 = r11[1];
            r4 = r2[14];
            r1 = void 0;
            r4 = Reflect.apply(r3, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r5.icon;
            r7 = r5.label;
            r6 = r5.onPress;
            r2 = r2[8];
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r3 = r4[0];
            r2 = r5.text;
            if (!(r3 === r2)) { block = 95; continue; }
            r3 = r4[1];
            block = 153; continue;
          case 95:
            r2 = r11[15];
            r9 = r2.rowLabel;
            r2 = [];
            r2[0] = r9;
            r9 = {color: null};
            r10 = r5.text;
            r9.color = r10;
            r2[1] = r9;
            r5 = r5.text;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r3 = r2;
          case 153:
            r2 = r4[2];
            if (!(r2 === r7)) { block = 175; continue; }
            r2 = r4[3];
            if (!(r2 === r3)) { block = 175; continue; }
            r5 = r4[4];
            block = 241; continue;
          case 175:
            r2 = r11[7];
            r10 = r2.jsx;
            r2 = r11[6];
            r9 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r3;
            r2.children = r7;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r3;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 241:
            r2 = r4[5];
            if (!(r2 === r8)) { block = 279; continue; }
            r2 = r4[6];
            if (!(r2 === r7)) { block = 279; continue; }
            r2 = r4[7];
            if (!(r2 === r6)) { block = 279; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 279; continue; }
            r2 = r4[9];
            block = 389; continue;
          case 279:
            r3 = r11[7];
            r10 = r3.jsxs;
            r3 = r11[3];
            r9 = r3.TouchableOpacity;
            r3 = {style: null, activeOpacity: 0.6, onPress: null, accessibilityRole: "menuitem", accessibilityLabel: null, children: null};
            r11 = r11[15];
            r11 = r11.row;
            r3.style = r11;
            r3.onPress = r6;
            r3.accessibilityLabel = r7;
            r11 = [];
            r11[0] = r8;
            r11[1] = r5;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 389:
            return r2;
        }
      }
    }, env);
  }

  // F17991 · MenuToggleRow
  function make17991(env) {
    return H.capture(function MenuToggleRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r6 = arg1;
            r5 = r14[0];
            r2 = r14[1];
            r3 = r2[14];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 19;
            r4 = Reflect.apply(r3, r1, [r0]);
            r10 = r6.icon;
            r9 = r6.label;
            r11 = r6.hint;
            r3 = r6.value;
            r8 = r6.onToggle;
            r2 = r2[8];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r6 = r2.colors;
            r2 = r4[0];
            if (!(r2 === r3)) { block = 101; continue; }
            r7 = r4[1];
            block = 127; continue;
          case 101:
            r2 = {checked: null};
            r2.checked = r3;
            r0 = 0;
            r4[r0] = r3;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 127:
            r5 = r4[2];
            r2 = r6.text;
            if (!(r5 === r2)) { block = 146; continue; }
            r5 = r4[3];
            block = 215; continue;
          case 146:
            r12 = r14[15];
            r13 = r12.rowLabel;
            r2 = [];
            r2[0] = r13;
            r12 = r12.toggleLabel;
            r2[1] = r12;
            r12 = {color: null};
            r13 = r6.text;
            r12.color = r13;
            r2[2] = r12;
            r6 = r6.text;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r2;
            r5 = r2;
          case 215:
            r2 = r4[4];
            if (!(r2 === r9)) { block = 237; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 237; continue; }
            r6 = r4[6];
            block = 303; continue;
          case 237:
            r2 = r14[7];
            r13 = r2.jsx;
            r2 = r14[6];
            r12 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r5;
            r2.children = r9;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r6 = r2;
          case 303:
            r2 = r4[7];
            if (!(r2 === r9)) { block = 333; continue; }
            r2 = r4[8];
            if (!(r2 === r8)) { block = 333; continue; }
            r2 = r4[9];
            if (!(r2 === r3)) { block = 333; continue; }
            r5 = r4[10];
            block = 424; continue;
          case 333:
            r2 = r14[7];
            r13 = r2.jsx;
            r2 = r14[5];
            r12 = r2.default;
            r2 = {style: null, value: null, onValueChange: null, compact: true, accessibilityLabel: null};
            r15 = r14[15];
            r15 = r15.toggleSwitch;
            r2.style = r15;
            r2.value = r3;
            r2.onValueChange = r8;
            r2.accessibilityLabel = r9;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 7;
            r4[r0] = r9;
            r0 = 8;
            r4[r0] = r8;
            r0 = 9;
            r4[r0] = r3;
            r0 = 10;
            r4[r0] = r2;
            r5 = r2;
          case 424:
            r2 = r4[11];
            if (!(r2 === r11)) { block = 489; continue; }
            r2 = r4[12];
            if (!(r2 === r10)) { block = 489; continue; }
            r2 = r4[13];
            if (!(r2 === r9)) { block = 489; continue; }
            r2 = r4[14];
            if (!(r2 === r8)) { block = 489; continue; }
            r2 = r4[15];
            if (!(r2 === r7)) { block = 489; continue; }
            r2 = r4[16];
            if (!(r2 === r6)) { block = 489; continue; }
            r2 = r4[17];
            if (!(r2 === r5)) { block = 489; continue; }
            r2 = r4[18];
            block = 632; continue;
          case 489:
            r3 = r14[7];
            r13 = r3.jsxs;
            r3 = r14[3];
            r12 = r3.TouchableOpacity;
            r3 = {style: null, activeOpacity: 0.6, onPress: null, accessibilityRole: "switch", accessibilityLabel: null, accessibilityHint: null, accessibilityState: null, children: null};
            r14 = r14[15];
            r14 = r14.row;
            r3.style = r14;
            r3.onPress = r8;
            r3.accessibilityLabel = r9;
            r3.accessibilityHint = r11;
            r3.accessibilityState = r7;
            r14 = [];
            r14[0] = r10;
            r14[1] = r6;
            r14[2] = r5;
            r3.children = r14;
            r3 = Reflect.apply(r13, r1, [r12, r3]);
            r0 = 11;
            r4[r0] = r11;
            r0 = 12;
            r4[r0] = r10;
            r0 = 13;
            r4[r0] = r9;
            r0 = 14;
            r4[r0] = r8;
            r0 = 15;
            r4[r0] = r7;
            r0 = 16;
            r4[r0] = r6;
            r0 = 17;
            r4[r0] = r5;
            r0 = 18;
            r4[r0] = r3;
            r2 = r3;
          case 632:
            return r2;
        }
      }
    }, env);
  }

  // F28494
  function make28494(env) {
    return H.capture(function fn28494() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = H.scope(env);
            r3 = r2[4];
            r3 = r3.current;
            r2 = r2[5];
            r2 = r2.current;
            r1[0] = r2;
            if (!r3) { block = 34; continue; }
            if (r2) { block = 38; continue; }
          case 34:
            r0 = void 0;
            return r0;
          case 38:
            r2 = r3.measureInWindow;
            r1 = make34837(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28495
  function make28495(env) {
    return H.capture(function fn28495(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r3 = r3.nativeEvent;
      r3 = r3.layout;
      r6 = r3.width;
      r5 = r3.height;
      r0 = 0;
      if (!(!(r6 > r0))) {
        if (!(!(r5 > r0))) {
          r4 = r2[6];
          r3 = {width: null, height: null};
          r3.width = r6;
          r3.height = r5;
          r4.current = r3;
        }
      }
      r2 = r2[12];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F28496
  function make28496(env) {
    return H.capture(function fn28496() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[7];
      if (r3) {
        r2 = r2[9];
        if (!(r2)) {
          r2 = H.scope(env);
          r0 = 0;
          r2[0] = r0;
          r3 = globalThis;
          r4 = H.globalValue("requestAnimationFrame");
          r3 = make34838(r2);
          r2[2] = r3;
          r1 = void 0;
          r3 = Reflect.apply(r4, r1, [r3]);
          r2[1] = r3;
          r2 = make34839(r2);
          return r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28497 · open
  function make28497(env) {
    return H.capture(function open() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[8];
      r0 = true;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      r4 = r2[2];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.ensureLoaded;
        r3 = Reflect.apply(r3, r4, []);
      }
      r3 = globalThis;
      r3 = H.globalValue("requestAnimationFrame");
      r2 = r2[12];
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28498 · close
  function make28498(env) {
    return H.capture(function close() {
      const value = env[8];
      return value(false);
    }, env);
  }

  // F28499 · run
  function make28499(env) {
    return H.capture(function run(arg1) {
    }, env);
  }

  // F28500 · onPress
  function make28500(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[14];
      r2 = r3[0];
      r2 = r2.onPress;
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r4 = r3[13];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r3 = r3[8];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F28501 · onPress
  function make28501(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[14];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[13];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[8];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[11];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.setChatViewMode;
      r4 = r2[11];
      r2 = "web";
      if (!(!(r4 === r2))) {
        r2 = "native";
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F28502 · onPress
  function make28502(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[14];
      r2 = r3[1];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r4 = r3[13];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r3 = r3[8];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F28503 · onPress
  function make28503(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[14];
      r2 = r3[3];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r4 = r3[13];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r3 = r3[8];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F34837
  function make34837(env) {
    return H.capture(function fn34837(arg1, arg2, arg3, arg4) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = env[0];
      const get_measureInWindow = value.measureInWindow;
      const value2 = make37756(scope);
      Reflect.apply(get_measureInWindow, value, [value2]);
      return void 0;
    }, env);
  }

  // F34838 · retry
  function make34838(env) {
    return H.capture(function retry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = env.p;
      r4 = r4[12];
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, []);
      r3 = r5[0];
      r0 = 1;
      r1 = r3 + r0;
      r5[0] = r1;
      r0 = 6;
      if (!(!(r1 < r0))) {
        r4 = globalThis;
        r6 = H.globalValue("requestAnimationFrame");
        r4 = r5[2];
        r4 = Reflect.apply(r6, r2, [r4]);
        r5[1] = r4;
      }
      return r2;
    }, env);
  }

  // F34839
  function make34839(env) {
    return H.capture(function fn34839() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[1];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F37756
  function make37756(env) {
    return H.capture(function fn37756(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg3;
            r3 = env.p;
            r4 = r3[6];
            r5 = r4.current;
            r0 = 0;
            if (r7 > r0) { block = 46; continue; }
            r1 = null;
            r2 = r5 == r1;
            r4 = void 0;
            if (r2) { block = 37; continue; }
            r4 = r5.width;
          case 37:
            if (!(r4 == r1)) { block = 43; continue; }
            r4 = 0;
          case 43:
            r7 = r4;
          case 46:
            r6 = arg4;
            if (r6 > r0) { block = 78; continue; }
            r1 = null;
            r2 = r5 == r1;
            r4 = void 0;
            if (r2) { block = 69; continue; }
            r4 = r5.height;
          case 69:
            if (!(r4 == r1)) { block = 75; continue; }
            r4 = 0;
          case 75:
            r6 = r4;
          case 78:
            if (!(r7 > r0)) { block = 86; continue; }
            if (r6 > r0) { block = 90; continue; }
          case 86:
            r1 = void 0;
            return r1;
          case 90:
            r8 = env;
            r11 = arg1;
            r10 = arg2;
            r4 = r3[10];
            r3 = {button: null, layer: null};
            r5 = {x: null, y: null, width: null, height: null};
            r9 = r8[0];
            r9 = r9 - r11;
            r5.x = r9;
            r9 = r8[1];
            r9 = r9 - r10;
            r5.y = r9;
            r9 = r8[2];
            r5.width = r9;
            r8 = r8[3];
            r5.height = r8;
            r3.button = r5;
            r5 = {width: null, height: null};
            r5.width = r7;
            r5.height = r6;
            r3.layer = r5;
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            return r1;
        }
      }
    }, env);
  }

  return make2706(void 0);
};
