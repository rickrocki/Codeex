// Metro 2030 · TableFullScreen
module.exports = function(H) {
  // F2031
  function make2031(env) {
    return H.capture(function module2030(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14362(scope);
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
      scope[7] = 2200;
      scope[8] = 12;
      scope[9] = 16;
      scope[10] = 32;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {root: null, bar: null, barTitle: null, barActions: null, barAction: null, body: null, bodyContent: null, row: null, cell: null, cellText: null, headText: null, note: null};
      const value14 = {flex: 1};
      value13.root = value14;
      const value15 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingBottom: 12, borderBottomWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderBottomWidth = get_hairlineWidth;
      value13.bar = value15;
      const value16 = {fontSize: 15, fontWeight: "600", flexShrink: 1};
      value13.barTitle = value16;
      const value17 = {flexDirection: "row", alignItems: "center", gap: 16};
      value13.barActions = value17;
      const value18 = {fontSize: 14};
      value13.barAction = value18;
      const value19 = {flex: 1};
      value13.body = value19;
      const value20 = {paddingTop: 16};
      value13.bodyContent = value20;
      const value21 = {flexDirection: "row", borderBottomWidth: null};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value21.borderBottomWidth = get_hairlineWidth2;
      value13.row = value21;
      const value22 = {paddingHorizontal: 14, paddingVertical: 10, borderRightWidth: null};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value22.borderRightWidth = get_hairlineWidth3;
      value13.cell = value22;
      const value23 = {fontSize: 14, lineHeight: 20};
      value13.cellText = value23;
      const value24 = {fontWeight: "600"};
      value13.headText = value24;
      const value25 = {fontSize: 13, marginTop: 14};
      value13.note = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[11] = value26;
      return void 0;
    }, env);
  }

  // F14362 · TableFullScreen
  function make14362(env) {
    return H.capture(function TableFullScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, step;
      r23 = env;
      r25 = H.scope(env);
      r4 = arg1;
      r7 = r4.visible;
      r25[0] = r7;
      r9 = r4.header;
      r25[1] = r9;
      r8 = r4.rows;
      r25[2] = r8;
      r5 = r4.theme;
      r25[3] = r5;
      r31 = r4.onClose;
      r0 = void 0;
      r25[4] = r0;
      r25[5] = r0;
      r25[6] = r0;
      r25[7] = r0;
      r25[8] = r0;
      r25[9] = r0;
      r25[10] = r0;
      r25[11] = r0;
      r25[12] = r0;
      r25[13] = r0;
      r25[14] = r0;
      r29 = r23[0];
      r28 = r23[1];
      r4 = r28[7];
      r4 = Reflect.apply(r29, r0, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r0, []);
      r22 = r4.colors;
      r25[4] = r22;
      r4 = r28[8];
      r4 = Reflect.apply(r29, r0, [r4]);
      r4 = r4.useT;
      r35 = Reflect.apply(r4, r0, []);
      r25[5] = r35;
      r4 = r28[9];
      r4 = Reflect.apply(r29, r0, [r4]);
      r4 = r4.useSafeAreaInsets;
      r18 = Reflect.apply(r4, r0, []);
      r4 = r23[3];
      r6 = r4.useState;
      r5 = "";
      r6 = Reflect.apply(r6, r0, [r5]);
      r10 = r6;
      r5 = H.begin(r10);
      r6 = r10;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r11 = r5;
      r1 = r11 === r0;
      r19 = void 0;
      if (!(r1)) {
        r19 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r11 = r5;
        r2 = r11 === r0;
        r6 = void 0;
        r1 = r2;
        if (!(r2)) {
          r6 = r10;
          r1 = r2;
        }
      }
      r25[6] = r6;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r4.useState;
      r1 = false;
      r6 = Reflect.apply(r5, r0, [r1]);
      r10 = r6;
      r5 = H.begin(r10);
      r6 = r10;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r11 = r5;
      r1 = r11 === r0;
      r33 = void 0;
      if (!(r1)) {
        r33 = r6;
      }
      r25[7] = r33;
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r11 = r5;
        r2 = r11 === r0;
        r6 = void 0;
        r1 = r2;
        if (!(r2)) {
          r6 = r10;
          r1 = r2;
        }
      }
      r25[8] = r6;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r4.useRef;
      r1 = null;
      r5 = Reflect.apply(r5, r0, [r1]);
      r25[9] = r5;
      r10 = r4.useMemo;
      r6 = [];
      r6[0] = r9;
      r6[1] = r8;
      r5 = make25112(r25);
      r27 = Reflect.apply(r10, r0, [r5, r6]);
      r25[10] = r27;
      r10 = r4.useMemo;
      r6 = [];
      r6[0] = r27;
      r5 = make25113(r25);
      r5 = Reflect.apply(r10, r0, [r5, r6]);
      r25[11] = r5;
      r10 = r4.useMemo;
      r6 = [];
      r6[0] = r27;
      r5 = r22.border;
      r6[1] = r5;
      r5 = r22.cardBg;
      r6[2] = r5;
      r5 = make25114(r25);
      r5 = Reflect.apply(r10, r0, [r5, r6]);
      r25[12] = r5;
      r10 = r4.useCallback;
      r6 = [];
      r5 = make25115(r25);
      r10 = Reflect.apply(r10, r0, [r5, r6]);
      r25[13] = r10;
      r11 = r4.useEffect;
      r6 = [];
      r5 = make25116(r25);
      r5 = Reflect.apply(r11, r0, [r5, r6]);
      r11 = r4.useEffect;
      r6 = [];
      r6[0] = r7;
      r5 = make25117(r25);
      r5 = Reflect.apply(r11, r0, [r5, r6]);
      r11 = r4.useCallback;
      r6 = [];
      r6[0] = r10;
      r6[1] = r9;
      r6[2] = r8;
      r6[3] = r35;
      r5 = make25118(r25);
      r34 = Reflect.apply(r11, r0, [r5, r6]);
      r6 = r4.useCallback;
      r4 = r23[2];
      r5 = r4.default;
      r4 = make25119(r25);
      r5 = Reflect.apply(r5, r0, [r4]);
      r4 = [];
      r4[0] = r33;
      r4[1] = r10;
      r4[2] = r9;
      r4[3] = r8;
      r4[4] = r35;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r25[14] = r4;
      r17 = r23[6];
      r6 = r17.jsx;
      r21 = r23[4];
      r5 = r21.Modal;
      r4 = {visible: null, animationType: "fade", onRequestClose: null, statusBarTranslucent: true, supportedOrientations: null, children: null};
      r4.visible = r7;
      r4.onRequestClose = r31;
      r7 = ["portrait", "landscape-left", "landscape-right"];
      r4.supportedOrientations = r7;
      r9 = r17.jsxs;
      r8 = r21.View;
      r7 = {style: null, children: null};
      r20 = r23[11];
      r11 = r20.root;
      r10 = [];
      r10[0] = r11;
      r11 = {backgroundColor: null};
      r12 = r22.background;
      r11.backgroundColor = r12;
      r10[1] = r11;
      r7.style = r10;
      r12 = r17.jsxs;
      r11 = r21.View;
      r10 = {style: null, children: null};
      r14 = r20.bar;
      r13 = [];
      r13[0] = r14;
      r14 = {borderBottomColor: null, paddingTop: null, paddingLeft: null, paddingRight: null};
      r15 = r22.border;
      r14.borderBottomColor = r15;
      r2 = r23[8];
      r15 = r18.top;
      r15 = r2 + r15;
      r14.paddingTop = r15;
      r2 = r23[9];
      r15 = r18.left;
      r15 = r2 + r15;
      r14.paddingLeft = r15;
      r15 = r18.right;
      r15 = r2 + r15;
      r14.paddingRight = r15;
      r13[1] = r14;
      r10.style = r13;
      r15 = r17.jsx;
      r16 = r23[5];
      r14 = r16.default;
      r13 = {style: null, numberOfLines: 1, children: null};
      r26 = r20.barTitle;
      r24 = [];
      r24[0] = r26;
      r26 = {color: null};
      r30 = r22.text;
      r26.color = r30;
      r24[1] = r26;
      r13.style = r24;
      r24 = "chat.table.title";
      r24 = Reflect.apply(r35, r0, [r24]);
      r13.children = r24;
      r14 = Reflect.apply(r15, r0, [r14, r13]);
      r13 = [];
      r13[0] = r14;
      r24 = r17.jsxs;
      r15 = r21.View;
      r14 = {style: null, children: null};
      r26 = r20.barActions;
      r14.style = r26;
      r32 = r17.jsx;
      r30 = r21.Pressable;
      r26 = {onPress: null, hitSlop: 8, accessibilityRole: "button", children: null};
      r26.onPress = r34;
      r37 = r17.jsx;
      r36 = r16.default;
      r34 = {style: null, children: null};
      r39 = r20.barAction;
      r38 = [];
      r38[0] = r39;
      r39 = {color: null};
      r40 = r22.primary;
      r39.color = r40;
      r38[1] = r39;
      r34.style = r38;
      r38 = "common.copy";
      r38 = Reflect.apply(r35, r0, [r38]);
      r34.children = r38;
      r34 = Reflect.apply(r37, r0, [r36, r34]);
      r26.children = r34;
      r30 = Reflect.apply(r32, r0, [r30, r26]);
      r26 = [];
      r26[0] = r30;
      r28 = r28[11];
      r28 = Reflect.apply(r29, r0, [r28]);
      r28 = r28.canSaveLocalFiles;
      r29 = Reflect.apply(r28, r0, []);
      r28 = null;
      if (r29) {
        r32 = r17.jsx;
        r30 = r21.Pressable;
        r29 = {onPress: null, disabled: null, hitSlop: 8, accessibilityRole: "button", children: null};
        r34 = make25120(r25);
        r29.onPress = r34;
        r29.disabled = r33;
        r36 = r17.jsx;
        r34 = r16.default;
        r38 = r20.barAction;
        r37 = [];
        r37[0] = r38;
        if (!(r33)) {
          r39 = r22.primary;
        } else {
          r39 = r22.textMuted;
        }
        r33 = {style: null, children: null};
        r38 = {color: null};
        r38.color = r39;
        r37[1] = r38;
        r33.style = r37;
        r37 = "chat.table.export";
        r37 = Reflect.apply(r35, r0, [r37]);
        r33.children = r37;
        r33 = Reflect.apply(r36, r0, [r34, r33]);
        r29.children = r33;
        r28 = Reflect.apply(r32, r0, [r30, r29]);
      }
      r26[1] = r28;
      r30 = r17.jsx;
      r29 = r21.Pressable;
      r28 = {onPress: null, hitSlop: 8, accessibilityRole: "button", children: null};
      r28.onPress = r31;
      r33 = r17.jsx;
      r32 = r16.default;
      r31 = {style: null, children: null};
      r36 = r20.barAction;
      r34 = [];
      r34[0] = r36;
      r36 = {color: null};
      r37 = r22.textMuted;
      r36.color = r37;
      r34[1] = r36;
      r31.style = r34;
      r34 = "common.close";
      r34 = Reflect.apply(r35, r0, [r34]);
      r31.children = r34;
      r31 = Reflect.apply(r33, r0, [r32, r31]);
      r28.children = r31;
      r28 = Reflect.apply(r30, r0, [r29, r28]);
      r26[2] = r28;
      r14.children = r26;
      r14 = Reflect.apply(r24, r0, [r15, r14]);
      r13[1] = r14;
      r10.children = r13;
      r11 = Reflect.apply(r12, r0, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r13 = r17.jsxs;
      r12 = r21.ScrollView;
      r11 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
      r14 = r20.body;
      r11.style = r14;
      r15 = r20.bodyContent;
      r14 = [];
      r14[0] = r15;
      r15 = {paddingBottom: null, paddingLeft: null, paddingRight: null};
      r3 = r23[10];
      r23 = r18.bottom;
      r23 = r3 + r23;
      r15.paddingBottom = r23;
      r23 = r18.left;
      r23 = r2 + r23;
      r15.paddingLeft = r23;
      r18 = r18.right;
      r18 = r2 + r18;
      r15.paddingRight = r18;
      r14[1] = r15;
      r11.contentContainerStyle = r14;
      r18 = r17.jsx;
      r15 = r21.ScrollView;
      r14 = {horizontal: true, showsHorizontalScrollIndicator: false, children: null};
      r24 = r17.jsx;
      r23 = r21.View;
      r21 = {children: null};
      r26 = r27.map;
      r25 = make25121(r25);
      r25 = Reflect.apply(r26, r27, [r25]);
      r21.children = r25;
      r21 = Reflect.apply(r24, r0, [r23, r21]);
      r14.children = r21;
      r15 = Reflect.apply(r18, r0, [r15, r14]);
      r14 = [];
      r14[0] = r15;
      r15 = null;
      if (r19) {
        r18 = r17.jsx;
        r17 = r16.default;
        r16 = {style: null, children: null};
        r21 = r20.note;
        r20 = [];
        r20[0] = r21;
        r21 = {color: null};
        r22 = r22.textMuted;
        r21.color = r22;
        r20[1] = r21;
        r16.style = r20;
        r16.children = r19;
        r15 = Reflect.apply(r18, r0, [r17, r16]);
      }
      r14[1] = r15;
      r11.children = r14;
      r11 = Reflect.apply(r13, r0, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F25112
  function make25112(env) {
    return H.capture(function fn25112() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_tableMatrix = value4.tableMatrix;
      const value5 = env[1];
      const value6 = env[2];
      return get_tableMatrix(value5, value6);
    }, env);
  }

  // F25113
  function make25113(env) {
    return H.capture(function fn25113() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_tableColumnWidths = value4.tableColumnWidths;
      const value5 = env[10];
      return get_tableColumnWidths(value5);
    }, env);
  }

  // F25114
  function make25114(env) {
    return H.capture(function fn25114() {
      const value = env[10];
      const get_map = value.map;
      const value2 = make32999(env);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F25115
  function make25115(env) {
    return H.capture(function fn25115(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[6];
      r0 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[9];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[7];
      r2 = make33000(r2);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F25116
  function make25116(env) {
    return H.capture(function fn25116() {
      return make33001(env);
    }, env);
  }

  // F25117
  function make25117(env) {
    return H.capture(function fn25117() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = r1[6];
      r1 = "";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F25118
  function make25118(env) {
    return H.capture(function fn25118() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              handler = 68;
              r1 = env.p;
              r2 = r1[4];
              r3 = r2.Clipboard;
              r2 = r3.setString;
              r4 = r1[0];
              r1 = r1[1];
              r1 = r1[10];
              r6 = void 0;
              r1 = Reflect.apply(r4, r6, [r1]);
              r5 = r1.tablePlainText;
              r4 = r0[1];
              r1 = r0[2];
              r1 = Reflect.apply(r5, r6, [r4, r1]);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 70; continue;
            case 68:
              handler = -1;
              r1 = caught;
            case 70:
              handler = -1;
              r2 = r0[13];
              r3 = r0[5];
              r1 = "common.copied";
              r0 = void 0;
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F25119
  function make25119(env) {
    return H.capture(function fn25119() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33002(scope));
    }, env);
  }

  // F25120 · onPress
  function make25120(env) {
    return H.capture(function onPress() {
      const value = env[14];
      value();
      return void 0;
    }, env);
  }

  // F25121
  function make25121(env) {
    return H.capture(function fn25121(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = env[12];
      const value5 = value4[arg2];
      value3.style = value5;
      const get_map = arg1.map;
      const value6 = make33003(scope);
      const value7 = Reflect.apply(get_map, arg1, [value6]);
      value3.children = value7;
      return get_jsx(get_View, value3, arg2);
    }, env);
  }

  // F32999
  function make32999(env) {
    return H.capture(function fn32999(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r1 = env.p;
      r1 = r1[11];
      r2 = r1.row;
      r1 = [];
      r1[0] = r2;
      r2 = {borderBottomColor: null, backgroundColor: null};
      r3 = env;
      r4 = r3[4];
      r3 = r4.border;
      r2.borderBottomColor = r3;
      r3 = "transparent";
      r0 = 0;
      r5 = arg2;
      if (!(!(r5 === r0))) {
        r3 = r4.cardBg;
      }
      r2.backgroundColor = r3;
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F33000
  function make33000(env) {
    return H.capture(function fn33000() {
      const value = env[6];
      return value("");
    }, env);
  }

  // F33001
  function make33001(env) {
    return H.capture(function fn33001() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[9];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33002 · ?anon_0_
  function make33002(env) {
    return H.capture(function fn33002() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 684; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = env.p;
              r10 = false;
              r9 = "chat.table.exported";
              r8 = "";
              if (r15 === r7) { block = 650; continue; }
            case 61:
              handler = 602;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 324; continue; }
              if (r5 === r15) { block = 298; continue; }
              if (r4 === r15) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 144; continue; }
              r15 = r1[0];
              r17 = r1[1];
              r15[0] = r0;
              r16 = r17[13];
              r18 = r15[0];
              r15 = r8;
              if (!r18) { block = 133; continue; }
              r17 = r17[5];
              r15 = Reflect.apply(r17, r12, [r9]);
            case 133:
              handler = 602;
              r15 = Reflect.apply(r16, r12, [r15]);
              r1[3] = r5;
              block = 262; continue;
            case 144:
              handler = 602;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15[8];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 180:
              handler = 602;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 189:
              handler = 602;
              r17 = r1[0];
              r15 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r5;
              r17[1] = r16;
              r16 = r15[13];
              r18 = r15.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[13];
              r18 = Reflect.apply(r19, r12, [r18]);
              r18 = r18.errMsg;
              r17 = r17[1];
              r15 = r15[5];
              r15 = Reflect.apply(r18, r12, [r17, r15]);
              r15 = Reflect.apply(r16, r12, [r15]);
            case 262:
              handler = 602;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15[8];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 298:
              handler = 602;
              r16 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16[8];
              r16 = Reflect.apply(r16, r12, [r10]);
              throw r15;
            case 324:
              handler = 602;
              if (r3 === r5) { block = 593; continue; }
              if (r3 === r4) { block = 574; continue; }
              r1[1] = r11;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r15 = r11[7];
              if (r15) { block = 555; continue; }
              r15 = r11[8];
              r15 = Reflect.apply(r15, r12, [r13]);
              r1[3] = r4;
              r15 = r11.p;
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[11];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r16.saveLocalFile;
              r18 = r15[0];
              r16 = r15[1];
              r16 = r16[10];
              r16 = Reflect.apply(r18, r12, [r16]);
              r16 = r16.TABLE_CSV_FILENAME;
              r19 = r15[0];
              r18 = r15[1];
              r18 = r18[12];
              r18 = Reflect.apply(r19, r12, [r18]);
              r18 = r18.bytesToBase64;
              r20 = r15[0];
              r19 = r15[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r12, [r19]);
              r19 = r19.utf8Bytes;
              r20 = r15[0];
              r15 = r15[1];
              r15 = r15[10];
              r15 = Reflect.apply(r20, r12, [r15]);
              r21 = r15.tableCsv;
              r20 = r11[1];
              r15 = r11[2];
              r15 = Reflect.apply(r21, r12, [r20, r15]);
              r15 = Reflect.apply(r19, r12, [r15]);
              r15 = Reflect.apply(r18, r12, [r15]);
              r16 = Reflect.apply(r17, r12, [r16, r15]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 555:
              handler = 602;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 574:
              handler = 602;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 593:
              handler = 602;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 602:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 641; continue; }
              if (r5 === r15) { block = 632; continue; }
              r1[4] = r4;
              block = 61; continue;
            case 632:
              handler = -1;
              r1[4] = r5;
              block = 61; continue;
            case 641:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 650:
              handler = -1;
              if (r3 === r5) { block = 682; continue; }
              if (r3 === r4) { block = 670; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 670:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 682:
              handler = -1;
              throw r0;
            case 684:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33003
  function make33003(env) {
    return H.capture(function fn33003(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = arg2;
      r8 = env.p.p;
      r2 = r8[6];
      r4 = r2.jsx;
      r2 = r8[4];
      r3 = r2.View;
      r2 = {style: null, children: null};
      r6 = r8[11];
      r7 = r6.cell;
      r9 = [];
      r9[0] = r7;
      r10 = {width: null, borderRightColor: null};
      r7 = env.p;
      r11 = r7[11];
      r11 = r11[r5];
      r10.width = r11;
      r11 = r7[4];
      r11 = r11.border;
      r10.borderRightColor = r11;
      r9[1] = r10;
      r2.style = r9;
      r9 = r8[0];
      r8 = r8[1];
      r8 = r8[14];
      r1 = void 0;
      r8 = Reflect.apply(r9, r1, [r8]);
      r10 = r8.renderBody;
      r9 = r7[3];
      r7 = env;
      r11 = r7[0];
      r7 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r12 = r7.concat;
      r8 = "-";
      r7 = "full";
      r8 = Reflect.apply(r12, r7, [r11, r8, r5]);
      r12 = r6.cellText;
      r7 = [];
      r7[0] = r12;
      r0 = 0;
      r11 = r11 === r0;
      if (r11) {
        r11 = r6.headText;
      }
      r17 = arg1;
      r7[1] = r11;
      r11 = {color: null};
      r12 = r9.text;
      r11.color = r12;
      r7[2] = r11;
      r13 = 14;
      r18 = void 0;
      r16 = r9;
      r15 = r8;
      r14 = r7;
      r6 = Reflect.apply(r10, r18, [r17, r16, r15, r14, r13]);
      r2.children = r6;
      r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
      return r2;
    }, env);
  }

  return make2031(void 0);
};
