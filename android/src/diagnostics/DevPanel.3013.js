// Metro 3013 · DevPanel
module.exports = function(H) {
  // F3014
  function make3014(env) {
    return H.capture(function module3013(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make19185(scope);
      scope[11] = make19187(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DevPanel = make19186(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      scope[7] = 8;
      scope[8] = 12;
      scope[9] = "dev-panel";
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {wrap: null, pill: null, pillText: null, panel: null, titleRow: null, title: null, titleActions: null, hint: null, chips: null, chip: null, chipText: null};
      const value14 = {position: "absolute", left: 8, alignItems: "flex-start", gap: 6};
      value13.wrap = value14;
      const value15 = {paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      value13.pill = value15;
      const value16 = {fontSize: 11};
      value13.pillText = value16;
      const value17 = {maxWidth: 320, padding: 10, borderRadius: 8, borderWidth: null, gap: 4};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value17.borderWidth = get_hairlineWidth2;
      value13.panel = value17;
      const value18 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8};
      value13.titleRow = value18;
      const value19 = {fontSize: 11, flexShrink: 1};
      value13.title = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 6};
      value13.titleActions = value20;
      const value21 = {fontSize: 9};
      value13.hint = value21;
      const value22 = {flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2};
      value13.chips = value22;
      const value23 = {paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, borderWidth: null};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value23.borderWidth = get_hairlineWidth3;
      value13.chip = value23;
      const value24 = {fontSize: 10};
      value13.chipText = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[12] = value25;
      return void 0;
    }, env);
  }

  // F19185 · reloadJs
  function make19185(env) {
    return H.capture(function reloadJs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[3];
              r1 = r1.NativeModules;
              r2 = r1.DevSettings;
              handler = 91;
              r3 = null;
              r5 = r2 == r3;
              r4 = void 0;
              if (r5) { block = 35; continue; }
              r4 = r2.reloadWithReason;
            case 35:
              handler = 91;
              if (r4) { block = 72; continue; }
              r3 = r2 == r3;
              r1 = void 0;
              if (r3) { block = 53; continue; }
              r1 = r2.reload;
            case 53:
              handler = 91;
              if (r1) { block = 58; continue; }
              block = 93; continue;
            case 58:
              handler = 91;
              r1 = r2.reload;
              r1 = Reflect.apply(r1, r2, []);
              handler = -1;
              r1 = true;
              return r1;
            case 72:
              handler = 91;
              r1 = r2.reloadWithReason;
              r0 = r0[9];
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              r0 = true;
              return r0;
            case 91:
              handler = -1;
              r0 = caught;
            case 93:
              handler = -1;
              r0 = false;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F19186 · DevPanel
  function make19186(env) {
    return H.capture(function DevPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      r3 = arg1;
      r29 = r3.guideOpen;
      r0 = void 0;
      if (!(!(r29 === r0))) {
        r29 = false;
      }
      r11 = env;
      r16 = H.scope(env);
      r26 = r3.onToggleGuide;
      r16[0] = r26;
      r16[1] = r0;
      r16[2] = r0;
      r16[3] = r0;
      r16[4] = r0;
      r16[5] = r0;
      r16[6] = r0;
      r16[7] = r0;
      r16[8] = r0;
      r16[9] = r0;
      r16[10] = r0;
      r16[11] = r0;
      r16[12] = r0;
      r16[13] = r0;
      r35 = r11[0];
      r34 = r11[1];
      r3 = r34[7];
      r3 = Reflect.apply(r35, r0, [r3]);
      r3 = r3.useTheme;
      r3 = Reflect.apply(r3, r0, []);
      r10 = r3.colors;
      r3 = r34[8];
      r3 = Reflect.apply(r35, r0, [r3]);
      r3 = r3.useSafeAreaInsets;
      r17 = Reflect.apply(r3, r0, []);
      r4 = r11[2];
      r3 = r4.useState;
      r1 = false;
      r5 = Reflect.apply(r3, r0, [r1]);
      r7 = r5;
      r3 = H.begin(r7);
      r5 = r7;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = r6 === r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r8 = r3;
        r2 = r8 === r0;
        r5 = void 0;
        r1 = r2;
        if (!(r2)) {
          r5 = r7;
          r1 = r2;
        }
      }
      r16[1] = r5;
      if (!(r1)) {
        H.close(r3, false);
      }
      r3 = r4.useState;
      r33 = "menu";
      r5 = Reflect.apply(r3, r0, [r33]);
      r7 = r5;
      r3 = H.begin(r7);
      r5 = r7;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r8 = r3;
      r1 = r8 === r0;
      r32 = void 0;
      if (!(r1)) {
        r32 = r5;
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r8 = r3;
        r2 = r8 === r0;
        r5 = void 0;
        r1 = r2;
        if (!(r2)) {
          r5 = r7;
          r1 = r2;
        }
      }
      r16[2] = r5;
      if (!(r1)) {
        H.close(r3, false);
      }
      r5 = r4.useState;
      r3 = make30333(r11);
      r5 = Reflect.apply(r5, r0, [r3]);
      r7 = r5;
      r3 = H.begin(r7);
      r5 = r7;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r8 = r3;
      r1 = r8 === r0;
      r15 = void 0;
      if (!(r1)) {
        r15 = r5;
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r8 = r3;
        r2 = r8 === r0;
        r5 = void 0;
        r1 = r2;
        if (!(r2)) {
          r5 = r7;
          r1 = r2;
        }
      }
      r16[3] = r5;
      if (!(r1)) {
        H.close(r3, false);
      }
      r7 = r4.useEffect;
      r5 = [];
      r3 = make30334(r16);
      r3 = Reflect.apply(r7, r0, [r3, r5]);
      r5 = r4.useState;
      r3 = "";
      r5 = Reflect.apply(r5, r0, [r3]);
      r7 = r5;
      r3 = H.begin(r7);
      r5 = r7;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r8 = r3;
      r1 = r8 === r0;
      r24 = void 0;
      if (!(r1)) {
        r24 = r5;
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r8 = r3;
        r2 = r8 === r0;
        r5 = void 0;
        r1 = r2;
        if (!(r2)) {
          r5 = r7;
          r1 = r2;
        }
      }
      r16[4] = r5;
      if (!(r1)) {
        H.close(r3, false);
      }
      r5 = r4.useState;
      r3 = make30336(r11);
      r5 = Reflect.apply(r5, r0, [r3]);
      r7 = r5;
      r3 = H.begin(r7);
      r5 = r7;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r8 = r3;
      r1 = r8 === r0;
      r38 = void 0;
      if (!(r1)) {
        r38 = r5;
      }
      r16[5] = r38;
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r8 = r3;
        r2 = r8 === r0;
        r5 = void 0;
        r1 = r2;
        if (!(r2)) {
          r5 = r7;
          r1 = r2;
        }
      }
      r16[6] = r5;
      if (!(r1)) {
        H.close(r3, false);
      }
      r3 = r34[12];
      r3 = Reflect.apply(r35, r0, [r3]);
      r3 = r3.useWindowSize;
      r3 = Reflect.apply(r3, r0, []);
      r16[7] = r3;
      r7 = r4.useRef;
      r5 = {x: 0, y: 0};
      r5 = Reflect.apply(r7, r0, [r5]);
      r16[8] = r5;
      r7 = r4.useRef;
      r5 = {x: 0, y: 0};
      r5 = Reflect.apply(r7, r0, [r5]);
      r16[9] = r5;
      r8 = r4.useRef;
      r7 = r11[3];
      r5 = r7.Animated;
      r5 = r5.ValueXY;
      r9 = void 0;
      r42 = r9;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r9;
      r5 = Reflect.apply(r8, r0, [r5]);
      r18 = r5.current;
      r16[10] = r18;
      r8 = r4.useRef;
      r5 = {width: 0, height: 0};
      r5 = Reflect.apply(r8, r0, [r5]);
      r16[11] = r5;
      r8 = r4.useRef;
      r5 = {width: 0, height: 0, top: 0, bottom: 0};
      r8 = Reflect.apply(r8, r0, [r5]);
      r16[12] = r8;
      r5 = {width: null, height: null, top: null, bottom: null};
      r9 = r3.width;
      r5.width = r9;
      r9 = r3.height;
      r5.height = r9;
      r9 = r17.top;
      r5.top = r9;
      r9 = r17.bottom;
      r5.bottom = r9;
      r8.current = r5;
      r8 = make30338(r16);
      r5 = r4.useRef;
      r5 = Reflect.apply(r5, r0, [r8]);
      r16[13] = r5;
      r5.current = r8;
      r9 = r4.useMemo;
      r8 = [];
      r8[0] = r18;
      r5 = make30339(r16);
      r9 = Reflect.apply(r9, r0, [r5, r8]);
      r5 = r4.useEffect;
      r8 = r3.width;
      r4 = [];
      r4[0] = r8;
      r3 = r3.height;
      r4[1] = r3;
      r3 = r17.top;
      r4[2] = r3;
      r3 = r17.bottom;
      r4[3] = r3;
      r4[4] = r18;
      r3 = make30341(r16);
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      r28 = "调试";
      r13 = r28;
      if (r15) {
        r13 = "调试 · 记录中";
      }
      r8 = make30340(r16);
      r12 = r11[6];
      r5 = r12.jsxs;
      r3 = r7.Animated;
      r4 = r3.View;
      r3 = {};
      r40 = r9.panHandlers;
      r41 = r3;
      r9 = H.spread(r41, r40);
      H.own(r3, "onLayout", r8);
      r14 = r11[12];
      r9 = r14.wrap;
      r8 = [];
      r8[0] = r9;
      r9 = {bottom: null};
      r1 = r11[7];
      r17 = r17.bottom;
      r17 = r1 + r17;
      r9.bottom = r17;
      r8[1] = r9;
      r9 = {transform: null};
      r17 = r18.getTranslateTransform;
      r17 = Reflect.apply(r17, r18, []);
      r9.transform = r17;
      r8[2] = r9;
      H.own(r3, "style", r8);
      r8 = null;
      if (r6) {
        r17 = r12.jsxs;
        r9 = r7.View;
        r6 = {style: null, children: null};
        r20 = r14.panel;
        r18 = [];
        r18[0] = r20;
        r20 = {backgroundColor: null, borderColor: null};
        r21 = r10.menuBg;
        r20.backgroundColor = r21;
        r21 = r10.border;
        r20.borderColor = r21;
        r18[1] = r20;
        r6.style = r18;
        r22 = r12.jsxs;
        r20 = r7.View;
        r18 = {style: null, children: null};
        r21 = r14.titleRow;
        r18.style = r21;
        r27 = r12.jsx;
        r21 = r11[4];
        r25 = r21.default;
        r23 = {style: null, children: null};
        r31 = r14.title;
        r30 = [];
        r30[0] = r31;
        r31 = {color: null};
        r36 = r10.text;
        r31.color = r36;
        r30[1] = r31;
        r23.style = r30;
        r30 = "action";
        r1 = r32 === r30;
        if (r1) {
          r28 = "操作记录";
        }
        r37 = make30335(r16);
        r23.children = r28;
        r25 = Reflect.apply(r27, r0, [r25, r23]);
        r23 = [];
        r23[0] = r25;
        r30 = r12.jsxs;
        r27 = r7.View;
        r25 = {style: null, children: null};
        r28 = r14.titleActions;
        r25.style = r28;
        r36 = r12.jsx;
        r28 = r11[11];
        r31 = {colors: null, label: "重载 JS", onPress: null};
        r31.colors = r10;
        r31.onPress = r37;
        r36 = Reflect.apply(r36, r0, [r28, r31]);
        r31 = [];
        r31[0] = r36;
        r34 = r34[10];
        r34 = Reflect.apply(r35, r0, [r34]);
        r34 = r34.devSupportSwitchSupported;
        r35 = Reflect.apply(r34, r0, []);
        r34 = null;
        if (r35) {
          r36 = r12.jsx;
          r35 = {colors: null, label: null, active: null, onPress: null};
          r35.colors = r10;
          r39 = "断开 Metro";
          if (r38) {
            r39 = "接回 Metro";
          }
          r37 = make30337(r16);
          r35.label = r39;
          r35.active = r38;
          r35.onPress = r37;
          r34 = Reflect.apply(r36, r0, [r28, r35]);
        }
        r31[1] = r34;
        r2 = r32 === r33;
        r32 = null;
        if (!(r2)) {
          r34 = r12.jsx;
          r33 = {colors: null, label: "返回", onPress: null};
          r33.colors = r10;
          r35 = make30342(r16);
          r33.onPress = r35;
          r32 = Reflect.apply(r34, r0, [r28, r33]);
        }
        r31[2] = r32;
        r25.children = r31;
        r25 = Reflect.apply(r30, r0, [r27, r25]);
        r23[1] = r25;
        r18.children = r23;
        r20 = Reflect.apply(r22, r0, [r20, r18]);
        r18 = [];
        r18[0] = r20;
        r20 = null;
        if (r24) {
          r23 = r12.jsx;
          r22 = r21.default;
          r21 = {style: null, children: null};
          r27 = r14.hint;
          r25 = [];
          r25[0] = r27;
          r27 = {color: null};
          r30 = r10.danger;
          r27.color = r30;
          r25[1] = r27;
          r21.style = r25;
          r21.children = r24;
          r20 = Reflect.apply(r23, r0, [r22, r21]);
        }
        r18[1] = r20;
        r20 = null;
        if (r2) {
          r23 = r12.jsxs;
          r22 = r7.View;
          r21 = {style: null, children: null};
          r24 = r14.chips;
          r21.style = r24;
          r25 = r12.jsx;
          r24 = {colors: null, label: "操作记录", onPress: null};
          r24.colors = r10;
          r27 = make30343(r16);
          r24.onPress = r27;
          r25 = Reflect.apply(r25, r0, [r28, r24]);
          r24 = [];
          r24[0] = r25;
          r25 = null;
          if (r26) {
            r27 = r12.jsx;
            r26 = {colors: null, label: null, active: null, onPress: null};
            r26.colors = r10;
            r30 = "引导页";
            if (r29) {
              r30 = "退出引导";
            }
            r26.label = r30;
            r26.active = r29;
            r29 = make30344(r16);
            r26.onPress = r29;
            r25 = Reflect.apply(r27, r0, [r28, r26]);
          }
          r24[1] = r25;
          r21.children = r24;
          r20 = Reflect.apply(r23, r0, [r22, r21]);
        }
        r18[2] = r20;
        r19 = null;
        if (r1) {
          r22 = r12.jsx;
          r20 = r11[5];
          r21 = r20.default;
          r20 = {colors: null, onStart: null};
          r20.colors = r10;
          r23 = make30345(r16);
          r20.onStart = r23;
          r19 = Reflect.apply(r22, r0, [r21, r20]);
        }
        r18[3] = r19;
        r6.children = r18;
        r8 = Reflect.apply(r17, r0, [r9, r6]);
      }
      r6 = [];
      r6[0] = r8;
      r9 = r12.jsx;
      r8 = r7.Pressable;
      r7 = {onPress: null, style: null, accessibilityRole: "button", accessibilityLabel: "开发调试面板", hitSlop: 6, children: null};
      r16 = make30346(r16);
      r7.onPress = r16;
      r17 = r14.pill;
      r16 = [];
      r16[0] = r17;
      r17 = {backgroundColor: null, borderColor: null};
      r18 = r10.menuBg;
      r17.backgroundColor = r18;
      if (!(r15)) {
        r18 = r10.border;
      } else {
        r18 = r10.danger;
      }
      r17.borderColor = r18;
      r16[1] = r17;
      r7.style = r16;
      r12 = r12.jsx;
      r11 = r11[4];
      r11 = r11.default;
      r16 = r14.pillText;
      r14 = [];
      r14[0] = r16;
      if (!(r15)) {
        r16 = r10.text;
      } else {
        r16 = r10.danger;
      }
      r10 = {style: null, children: null};
      r15 = {color: null};
      r15.color = r16;
      r14[1] = r15;
      r10.style = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r0, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[1] = r7;
      H.own(r3, "children", r6);
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F19187 · Chip
  function make19187(env) {
    return H.capture(function Chip(arg1) {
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
            r2 = r2[14];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 13;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.colors;
            r8 = r5.label;
            r6 = r5.active;
            r7 = r5.onPress;
            r5 = false;
            if (r6 === r1) { block = 68; continue; }
            r5 = r6;
          case 68:
            if (r5) { block = 78; continue; }
            r10 = r2.border;
            block = 83; continue;
          case 78:
            r10 = r2.primary;
          case 83:
            r9 = r4[0];
            r6 = r2.cardBg;
            if (!(r9 === r6)) { block = 110; continue; }
            r6 = r4[1];
            if (!(r6 === r10)) { block = 110; continue; }
            r6 = r4[2];
            block = 179; continue;
          case 110:
            r9 = r3[12];
            r11 = r9.chip;
            r9 = [];
            r9[0] = r11;
            r11 = {borderColor: null, backgroundColor: null};
            r11.borderColor = r10;
            r12 = r2.cardBg;
            r11.backgroundColor = r12;
            r9[1] = r11;
            r11 = r2.cardBg;
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r10;
            r0 = 2;
            r4[r0] = r9;
            r6 = r9;
          case 179:
            if (r5) { block = 189; continue; }
            r5 = r2.textSecondary;
            block = 194; continue;
          case 189:
            r5 = r2.primary;
          case 194:
            r2 = r4[3];
            if (!(r2 === r5)) { block = 208; continue; }
            r9 = r4[4];
            block = 257; continue;
          case 208:
            r2 = r3[12];
            r10 = r2.chipText;
            r2 = [];
            r2[0] = r10;
            r10 = {color: null};
            r10.color = r5;
            r2[1] = r10;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r2;
            r9 = r2;
          case 257:
            r2 = r4[5];
            if (!(r2 === r8)) { block = 279; continue; }
            r2 = r4[6];
            if (!(r2 === r9)) { block = 279; continue; }
            r5 = r4[7];
            block = 341; continue;
          case 279:
            r2 = r3[6];
            r11 = r2.jsx;
            r2 = r3[4];
            r10 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r9;
            r2.children = r8;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r9;
            r0 = 7;
            r4[r0] = r2;
            r5 = r2;
          case 341:
            r2 = r4[8];
            if (!(r2 === r8)) { block = 379; continue; }
            r2 = r4[9];
            if (!(r2 === r7)) { block = 379; continue; }
            r2 = r4[10];
            if (!(r2 === r6)) { block = 379; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 379; continue; }
            r2 = r4[12];
            block = 467; continue;
          case 379:
            r9 = r3[6];
            r10 = r9.jsx;
            r3 = r3[3];
            r9 = r3.Pressable;
            r3 = {onPress: null, hitSlop: 4, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r3.onPress = r7;
            r3.accessibilityLabel = r8;
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 8;
            r4[r0] = r8;
            r0 = 9;
            r4[r0] = r7;
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 467:
            return r2;
        }
      }
    }, env);
  }

  // F30333
  function make30333(env) {
    return H.capture(function fn30333() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_actionTraceActive = value4.actionTraceActive;
      return get_actionTraceActive();
    }, env);
  }

  // F30334
  function make30334(env) {
    return H.capture(function fn30334() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_subscribeActionTrace = value4.subscribeActionTrace;
      const value5 = make35831(env);
      return get_subscribeActionTrace(value5);
    }, env);
  }

  // F30335 · reload
  function make30335(env) {
    return H.capture(function reload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[5];
      if (!(r3)) {
        r3 = env.p;
        r3 = r3[10];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        if (!(r1)) {
          r4 = r2[4];
          r3 = "这个包里没有原生重载口，要重载只能重启 App。";
          r3 = Reflect.apply(r4, r0, [r3]);
        }
        return r0;
      }
      r3 = r2[4];
      r2 = "现在冻着，重载会从 Metro 拉回新的那份。要接着热更新先点「接回 Metro」。";
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F30336
  function make30336(env) {
    return H.capture(function fn30336() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_devSupportSkipped = value4.devSupportSkipped;
      return get_devSupportSkipped();
    }, env);
  }

  // F30337 · toggleDevSupport
  function make30337(env) {
    return H.capture(function toggleDevSupport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = r2[5];
      r4 = env.p;
      r6 = r4[0];
      r3 = r4[1];
      r3 = r3[10];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      if (!(r5)) {
        r5 = r3.disableLiveUpdates;
        r7 = Reflect.apply(r5, r0, []);
        r6 = r4[0];
        r5 = r4[1];
        r5 = r5[11];
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.stopDevMetroSupervisor;
        r5 = Reflect.apply(r5, r0, []);
        r5 = r2[6];
        r1 = true;
        r5 = Reflect.apply(r5, r0, [r1]);
        r6 = r2[4];
        r5 = "已断开：看护停了，这次不再自动重载；但热更新没掐到，改动仍可能进来。";
        if (r7) {
          r5 = "已断开：这一版 JS 就地冻住，改代码不会再进来（重开 App 才回到包内那份）。";
        }
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[10];
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.setDevSupportSkipped;
        r6 = Reflect.apply(r4, r0, [r1]);
        r5 = r6.catch;
        r4 = make35834(r0);
        r4 = Reflect.apply(r5, r6, [r4]);
        return r0;
      }
      r3 = r3.setDevSupportSkipped;
      r1 = false;
      r5 = Reflect.apply(r3, r0, [r1]);
      r4 = r5.then;
      r3 = make35832(r2);
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.catch;
      r2 = make35833(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F30338 · clampOffset
  function make30338(env) {
    return H.capture(function clampOffset(arg1) {
      const value = env[12];
      const get_current = value.current;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_width = get_current.width;
      const value2 = get_width - 16;
      const value3 = env[11];
      const get_current2 = value3.current;
      const get_width2 = get_current2.width;
      const value4 = value2 - get_width2;
      const value5 = Reflect.apply(get_max, global_Math, [0, value4]);
      const global_Math2 = H.globalValue("Math");
      const get_max2 = global_Math2.max;
      const get_height = get_current.height;
      const value6 = get_height - 16;
      const get_current3 = value3.current;
      const get_height2 = get_current3.height;
      const value7 = value6 - get_height2;
      const get_top = get_current.top;
      const value8 = value7 - get_top;
      const get_bottom = get_current.bottom;
      const value9 = value8 - get_bottom;
      const value10 = Reflect.apply(get_max2, global_Math2, [0, value9]);
      const value11 = {x: null, y: null};
      const global_Math3 = H.globalValue("Math");
      const get_min = global_Math3.min;
      const global_Math4 = H.globalValue("Math");
      const get_max3 = global_Math4.max;
      const get_x = arg1.x;
      const value12 = Reflect.apply(get_max3, global_Math4, [get_x, 0]);
      const value13 = Reflect.apply(get_min, global_Math3, [value12, value5]);
      value11.x = value13;
      const global_Math5 = H.globalValue("Math");
      const get_min2 = global_Math5.min;
      const global_Math6 = H.globalValue("Math");
      const get_max4 = global_Math6.max;
      const get_y = arg1.y;
      const value14 = -value10;
      const value15 = Reflect.apply(get_max4, global_Math6, [get_y, value14]);
      const value16 = Reflect.apply(get_min2, global_Math5, [value15, 0]);
      value11.y = value16;
      return value11;
    }, env);
  }

  // F30339
  function make30339(env) {
    return H.capture(function fn30339() {
      const get_p = env.p;
      const value = get_p[3];
      const get_PanResponder = value.PanResponder;
      const get_create = get_PanResponder.create;
      const value2 = {onStartShouldSetPanResponder: null, onMoveShouldSetPanResponderCapture: null, onPanResponderGrant: null, onPanResponderMove: null, onPanResponderTerminationRequest: null};
      value2.onStartShouldSetPanResponder = make35835(void 0);
      value2.onMoveShouldSetPanResponderCapture = make35836(get_p);
      value2.onPanResponderGrant = make35837(env);
      value2.onPanResponderMove = make35838(env);
      value2.onPanResponderTerminationRequest = make35839(void 0);
      return Reflect.apply(get_create, get_PanResponder, [value2]);
    }, env);
  }

  // F30340 · measure
  function make30340(env) {
    return H.capture(function measure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r2 = r2.nativeEvent;
            r2 = r2.layout;
            r6 = r2.width;
            r5 = r2.height;
            r0 = 0;
            if (!(r6 > r0)) { block = 34; continue; }
            if (r5 > r0) { block = 38; continue; }
          case 34:
            r1 = void 0;
            return r1;
          case 38:
            r2 = env;
            r4 = r2[11];
            r3 = r4.current;
            r3 = r3.width;
            if (!(r6 === r3)) { block = 73; continue; }
            r3 = r4.current;
            r3 = r3.height;
            if (r5 === r3) { block = 141; continue; }
          case 73:
            r3 = {width: null, height: null};
            r3.width = r6;
            r3.height = r5;
            r4.current = r3;
            r6 = r2[13];
            r5 = r6.current;
            r3 = r2[8];
            r4 = r3.current;
            r4 = Reflect.apply(r5, r6, [r4]);
            r3.current = r4;
            r3 = r2[10];
            r2 = r3.setValue;
            r2 = Reflect.apply(r2, r3, [r4]);
            r1 = void 0;
            return r1;
          case 141:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F30341
  function make30341(env) {
    return H.capture(function fn30341() {
      const value = env[13];
      const get_current = value.current;
      const value2 = env[8];
      const get_current2 = value2.current;
      const value3 = Reflect.apply(get_current, value, [get_current2]);
      value2.current = value3;
      const value4 = env[10];
      const get_setValue = value4.setValue;
      Reflect.apply(get_setValue, value4, [value3]);
      return void 0;
    }, env);
  }

  // F30342 · onPress
  function make30342(env) {
    return H.capture(function onPress() {
      const value = env[2];
      return value("menu");
    }, env);
  }

  // F30343 · onPress
  function make30343(env) {
    return H.capture(function onPress() {
      const value = env[2];
      return value("action");
    }, env);
  }

  // F30344 · onPress
  function make30344(env) {
    return H.capture(function onPress() {
      const value = env[1];
      value(false);
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F30345 · onStart
  function make30345(env) {
    return H.capture(function onStart(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_startActionTrace = value4.startActionTrace;
      const value5 = {device: null, screen: null, runtime: null, app: null};
      const global_String = H.globalValue("String");
      const value6 = get_p[3];
      const get_Platform = value6.Platform;
      const get_Version = get_Platform.Version;
      const value7 = global_String(get_Version);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "", ["android", " ", value7]);
      value5.device = value8;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value9 = env[7];
      const get_width = value9.width;
      const value10 = Reflect.apply(get_round, global_Math, [get_width]);
      const global_Math2 = H.globalValue("Math");
      const get_round2 = global_Math2.round;
      const get_height = value9.height;
      const value11 = Reflect.apply(get_round2, global_Math2, [get_height]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value12 = Reflect.apply(get_concat2, "", [value10, "×", value11]);
      value5.screen = value12;
      const value13 = value2[13];
      const value14 = value(value13);
      const get_RUNTIME_VERSION = value14.RUNTIME_VERSION;
      value5.runtime = get_RUNTIME_VERSION;
      const value15 = value2[13];
      const value16 = value(value15);
      const get_APP_VERSION = value16.APP_VERSION;
      const value17 = value2[13];
      const value18 = value(value17);
      const get_APP_BUILD_NUMBER = value18.APP_BUILD_NUMBER;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value19 = Reflect.apply(get_concat3, "", [get_APP_VERSION, " (", get_APP_BUILD_NUMBER, ")"]);
      value5.app = value19;
      get_startActionTrace(value5, arg1);
      const value20 = env[1];
      value20(false);
      return void 0;
    }, env);
  }

  // F30346 · onPress
  function make30346(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const value2 = make35840(void 0);
      return value(value2);
    }, env);
  }

  // F35831
  function make35831(env) {
    return H.capture(function fn35831() {
      const value = env[3];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_actionTraceActive = value5.actionTraceActive;
      const value6 = get_actionTraceActive();
      return value(value6);
    }, env);
  }

  // F35832
  function make35832(env) {
    return H.capture(function fn35832() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[6];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[10];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.restartForDevSupport;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r3 = r2[4];
        r2 = "已记为「连 Metro」，手动重启 App 后生效。";
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F35833
  function make35833(env) {
    return H.capture(function fn35833() {
      const value = env[4];
      return value("开关没写成，还是原来那个。");
    }, env);
  }

  // F35834
  function make35834(env) {
    return H.capture(function fn35834() {
      return void 0;
    }, env);
  }

  // F35835 · onStartShouldSetPanResponder
  function make35835(env) {
    return H.capture(function onStartShouldSetPanResponder() {
      return false;
    }, env);
  }

  // F35836 · onMoveShouldSetPanResponderCapture
  function make35836(env) {
    return H.capture(function onMoveShouldSetPanResponderCapture(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.abs;
      r4 = r2.dx;
      r4 = Reflect.apply(r5, r6, [r4]);
      r5 = env;
      r1 = r5[8];
      r0 = r4 > r1;
      if (!(r0)) {
        r4 = H.globalValue("Math");
        r3 = r4.abs;
        r2 = r2.dy;
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = r2 > r1;
      }
      return r0;
    }, env);
  }

  // F35837 · onPanResponderGrant
  function make35837(env) {
    return H.capture(function onPanResponderGrant() {
      const value = env[9];
      const value2 = {};
      const value3 = env[8];
      const get_current = value3.current;
      H.spread(value2, get_current);
      value.current = value2;
      return void 0;
    }, env);
  }

  // F35838 · onPanResponderMove
  function make35838(env) {
    return H.capture(function onPanResponderMove(arg1, arg2) {
      const value = env[13];
      const get_current = value.current;
      const value2 = {x: null, y: null};
      const value3 = env[9];
      const get_current2 = value3.current;
      const get_x = get_current2.x;
      const get_dx = arg2.dx;
      const value4 = get_x + get_dx;
      value2.x = value4;
      const get_current3 = value3.current;
      const get_y = get_current3.y;
      const get_dy = arg2.dy;
      const value5 = get_y + get_dy;
      value2.y = value5;
      const value6 = Reflect.apply(get_current, value, [value2]);
      const value7 = env[8];
      value7.current = value6;
      const value8 = env[10];
      const get_setValue = value8.setValue;
      Reflect.apply(get_setValue, value8, [value6]);
      return void 0;
    }, env);
  }

  // F35839 · onPanResponderTerminationRequest
  function make35839(env) {
    return H.capture(function onPanResponderTerminationRequest() {
      return false;
    }, env);
  }

  // F35840
  function make35840(env) {
    return H.capture(function fn35840(arg1) {
      return !arg1;
    }, env);
  }

  return make3014(void 0);
};
