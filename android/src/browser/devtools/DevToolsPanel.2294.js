// Metro 2294 · DevToolsPanel
module.exports = function(H) {
  // F2295
  function make2295(env) {
    return H.capture(function module2294(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16122(scope);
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
      const value18 = dependencies[3];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[3];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[3];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[10];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[11];
      const imported18 = metroRequire(value27);
      scope[11] = imported18;
      const value28 = [];
      const value29 = {key: "console", label: "Console"};
      value28[0] = value29;
      const value30 = {key: "network", label: "Network"};
      value28[1] = value30;
      const value31 = {key: "storage", label: "Storage"};
      value28[2] = value31;
      const value32 = {key: "elements", label: "Elements"};
      value28[3] = value32;
      const value33 = {key: "viewport", label: "Viewport"};
      value28[4] = value33;
      scope[12] = value28;
      return void 0;
    }, env);
  }

  // F16122 · DevToolsPanel
  function make16122(env) {
    return H.capture(function DevToolsPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, step;
      r19 = H.scope(env);
      r5 = arg1;
      r7 = r5.visible;
      r19[0] = r7;
      r28 = r5.onClose;
      r25 = r5.viewport;
      r24 = r5.onViewportChange;
      r9 = r5.initialHeight;
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r9 = 320;
      }
      r15 = r5.bottomInset;
      if (!(!(r15 === r2))) {
        r15 = 0;
      }
      r13 = env;
      r19[1] = r2;
      r19[2] = r2;
      r19[3] = r2;
      r19[4] = r2;
      r19[5] = r2;
      r19[6] = r2;
      r19[7] = r2;
      r19[8] = r2;
      r19[9] = r2;
      r19[10] = r2;
      r19[11] = r2;
      r31 = r13[0];
      r30 = r13[1];
      r5 = r30[12];
      r5 = Reflect.apply(r31, r2, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r2, []);
      r35 = r5.colors;
      r19[1] = r35;
      r5 = r30[13];
      r5 = Reflect.apply(r31, r2, [r5]);
      r5 = r5.useT;
      r32 = Reflect.apply(r5, r2, []);
      r20 = r13[3];
      r5 = r20.useWindowDimensions;
      r5 = Reflect.apply(r5, r2, []);
      r18 = r5.height;
      r8 = r13[2];
      r11 = r8.useSyncExternalStore;
      r5 = r30[14];
      r5 = Reflect.apply(r31, r2, [r5]);
      r10 = r5.subscribeDevToolsTarget;
      r5 = r30[14];
      r5 = Reflect.apply(r31, r2, [r5]);
      r6 = r5.getDevToolsSnapshot;
      r5 = r30[14];
      r5 = Reflect.apply(r31, r2, [r5]);
      r5 = r5.getDevToolsSnapshot;
      r39 = Reflect.apply(r11, r2, [r10, r6, r5]);
      r19[2] = r39;
      r5 = r30[15];
      r5 = Reflect.apply(r31, r2, [r5]);
      r5 = r5.useDevToolsData;
      r5 = Reflect.apply(r5, r2, []);
      r6 = r8.useState;
      r27 = "console";
      r10 = Reflect.apply(r6, r2, [r27]);
      r11 = r10;
      r6 = H.begin(r11);
      r10 = r11;
      step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
      r12 = r6;
      r3 = r12 === r2;
      r26 = void 0;
      if (!(r3)) {
        r26 = r10;
      }
      r19[3] = r26;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r12 = r6;
        r4 = r12 === r2;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r19[4] = r10;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r8.useState;
      r3 = false;
      r10 = Reflect.apply(r6, r2, [r3]);
      r11 = r10;
      r6 = H.begin(r11);
      r10 = r11;
      step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
      r12 = r6;
      r3 = r12 === r2;
      r14 = void 0;
      if (!(r3)) {
        r14 = r10;
      }
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r12 = r6;
        r4 = r12 === r2;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r19[5] = r10;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r8.useState;
      r9 = Reflect.apply(r6, r2, [r9]);
      r10 = r9;
      r6 = H.begin(r10);
      r9 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r11 = r6;
      r3 = r11 === r2;
      r12 = void 0;
      if (!(r3)) {
        r12 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r11 = r6;
        r4 = r11 === r2;
        r9 = void 0;
        r3 = r4;
        if (!(r4)) {
          r9 = r10;
          r3 = r4;
        }
      }
      r19[6] = r9;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = globalThis;
      r16 = H.globalValue("Math");
      r11 = r16.max;
      r9 = r30[16];
      r9 = Reflect.apply(r31, r2, [r9]);
      r10 = r9.PANEL_MIN_HEIGHT;
      r17 = H.globalValue("Math");
      r9 = r17.round;
      r0 = 0.78;
      r0 = r18 * r0;
      r9 = Reflect.apply(r9, r17, [r0]);
      r9 = Reflect.apply(r11, r16, [r10, r9]);
      r19[7] = r9;
      r10 = r8.useRef;
      r10 = Reflect.apply(r10, r2, [r12]);
      r19[8] = r10;
      r10.current = r12;
      r10 = r8.useRef;
      r10 = Reflect.apply(r10, r2, [r14]);
      r19[9] = r10;
      r10.current = r14;
      r10 = r8.useRef;
      r1 = 0;
      r10 = Reflect.apply(r10, r2, [r1]);
      r19[10] = r10;
      r16 = r8.useMemo;
      r11 = [];
      r11[0] = r9;
      r10 = make26585(r19);
      r21 = Reflect.apply(r16, r2, [r10, r11]);
      r16 = r8.useEffect;
      r10 = r39.registered;
      r11 = [];
      r11[0] = r10;
      r10 = r39.tabId;
      r11[1] = r10;
      r11[2] = r7;
      r10 = make26586(r19);
      r10 = Reflect.apply(r16, r2, [r10, r11]);
      r11 = r8.useCallback;
      r10 = [];
      r8 = make26587(r19);
      r23 = Reflect.apply(r11, r2, [r8, r10]);
      if (!(r7)) {
        r3 = null;
        return r3;
      }
      if (!(r14)) {
        r8 = H.globalValue("Math");
        r7 = r8.min;
        r11 = H.globalValue("Math");
        r10 = r11.max;
        r6 = r30[16];
        r6 = Reflect.apply(r31, r2, [r6]);
        r6 = r6.PANEL_MIN_HEIGHT;
        r6 = Reflect.apply(r10, r11, [r6, r12]);
        r10 = Reflect.apply(r7, r8, [r9, r6]);
      } else {
        r6 = r30[16];
        r6 = Reflect.apply(r31, r2, [r6]);
        r10 = r6.PANEL_COLLAPSED_HEIGHT;
      }
      r6 = r39.registered;
      if (!(r6)) {
        r6 = "browser.devtools.panel.hintNoPage";
        r33 = Reflect.apply(r32, r2, [r6]);
      } else {
        r7 = r5.pageReady;
        r6 = null;
        if (!(r7)) {
          r7 = "browser.devtools.panel.hintNotReady";
          r6 = Reflect.apply(r32, r2, [r7]);
        }
        r33 = r6;
      }
      r5 = r5.errors;
      r5 = r5.length;
      r19[11] = r5;
      r22 = r13[11];
      r7 = r22.jsx;
      r6 = r20.View;
      r5 = {style: null, children: null};
      r8 = r30[16];
      r8 = Reflect.apply(r31, r2, [r8]);
      r8 = r8.panelStyles;
      r9 = r8.layer;
      r8 = [];
      r8[0] = r9;
      r9 = {height: null};
      r9.height = r10;
      r8[1] = r9;
      r5.style = r8;
      r10 = r22.jsxs;
      r9 = r20.View;
      r8 = {style: null, children: null};
      r11 = r30[16];
      r11 = Reflect.apply(r31, r2, [r11]);
      r11 = r11.panelStyles;
      r12 = r11.card;
      r11 = [];
      r11[0] = r12;
      r12 = {flex: 1, backgroundColor: null, borderColor: null, paddingBottom: null};
      r16 = r35.cardBg;
      r12.backgroundColor = r16;
      r16 = r35.border;
      r12.borderColor = r16;
      r12.paddingBottom = r15;
      r11[1] = r12;
      r8.style = r11;
      r15 = r22.jsxs;
      r12 = r20.View;
      r11 = {style: null, children: null};
      r16 = r30[16];
      r16 = Reflect.apply(r31, r2, [r16]);
      r16 = r16.panelStyles;
      r17 = r16.header;
      r16 = [];
      r16[0] = r17;
      r17 = {height: null};
      r18 = r30[16];
      r18 = Reflect.apply(r31, r2, [r18]);
      r18 = r18.PANEL_COLLAPSED_HEIGHT;
      r17.height = r18;
      r16[1] = r17;
      r11.style = r16;
      r18 = r22.jsx;
      r17 = r20.View;
      r16 = {};
      r43 = r21.panHandlers;
      r44 = r16;
      r21 = H.spread(r44, r43);
      r21 = r30[16];
      r21 = Reflect.apply(r31, r2, [r21]);
      r21 = r21.panelStyles;
      r29 = r21.grip;
      r21 = [];
      r21[0] = r29;
      r0 = 14;
      if (r14) {
        r0 = 0;
      }
      r29 = {height: null};
      r29.height = r0;
      r21[1] = r29;
      H.own(r16, "style", r21);
      r34 = r22.jsx;
      r29 = r20.View;
      r21 = {style: null};
      r36 = r30[16];
      r36 = Reflect.apply(r31, r2, [r36]);
      r36 = r36.panelStyles;
      r37 = r36.gripBar;
      r36 = [];
      r36[0] = r37;
      r37 = {backgroundColor: null};
      r38 = r35.border;
      r37.backgroundColor = r38;
      r36[1] = r37;
      r21.style = r36;
      r21 = Reflect.apply(r34, r2, [r29, r21]);
      H.own(r16, "children", r21);
      r17 = Reflect.apply(r18, r2, [r17, r16]);
      r16 = [];
      r16[0] = r17;
      r29 = r22.jsx;
      r17 = r13[5];
      r21 = r17.default;
      if (!(r14)) {
        r18 = "browser.devtools.panel.collapseA11y";
        r34 = Reflect.apply(r32, r2, [r18]);
      } else {
        r18 = "browser.devtools.panel.expandA11y";
        r34 = Reflect.apply(r32, r2, [r18]);
      }
      r18 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
      r18.accessibilityLabel = r34;
      r18.onPress = r23;
      r23 = r30[16];
      r23 = Reflect.apply(r31, r2, [r23]);
      r23 = r23.panelStyles;
      r34 = r23.headerAction;
      r23 = [];
      r23[0] = r34;
      r34 = {width: "auto", paddingHorizontal: 4};
      r23[1] = r34;
      r18.style = r23;
      r37 = r22.jsx;
      r23 = r13[4];
      r36 = r23.default;
      r34 = {style: null, children: null};
      r38 = r30[16];
      r38 = Reflect.apply(r31, r2, [r38]);
      r38 = r38.panelStyles;
      r40 = r38.buttonText;
      r38 = [];
      r38[0] = r40;
      r40 = {color: null};
      r41 = r35.textSecondary;
      r40.color = r41;
      r38[1] = r40;
      r34.style = r38;
      if (!(r14)) {
        r38 = "browser.devtools.panel.collapse";
        r38 = Reflect.apply(r32, r2, [r38]);
      } else {
        r40 = "browser.devtools.panel.expand";
        r38 = Reflect.apply(r32, r2, [r40]);
      }
      r34.children = r38;
      r34 = Reflect.apply(r37, r2, [r36, r34]);
      r18.children = r34;
      r18 = Reflect.apply(r29, r2, [r21, r18]);
      r16[1] = r18;
      r29 = r22.jsx;
      r21 = r23.default;
      r18 = {numberOfLines: 1, style: null, children: null};
      r34 = r30[16];
      r34 = Reflect.apply(r31, r2, [r34]);
      r34 = r34.panelStyles;
      r36 = r34.title;
      r34 = [];
      r34[0] = r36;
      r36 = {color: null};
      r37 = r35.text;
      r36.color = r37;
      r34[1] = r36;
      r18.style = r34;
      r34 = "browser.devtools.panel.title";
      r34 = Reflect.apply(r32, r2, [r34]);
      r18.children = r34;
      r18 = Reflect.apply(r29, r2, [r21, r18]);
      r16[2] = r18;
      r29 = r22.jsxs;
      r21 = r20.View;
      r18 = {style: null, children: null};
      r34 = r30[16];
      r34 = Reflect.apply(r31, r2, [r34]);
      r34 = r34.panelStyles;
      r34 = r34.row;
      r18.style = r34;
      r37 = r22.jsx;
      r36 = r20.View;
      r34 = r30[16];
      r34 = Reflect.apply(r31, r2, [r34]);
      r34 = r34.panelStyles;
      r34 = r34.statusDot;
      r38 = [];
      r38[0] = r34;
      r34 = r39.registered;
      if (!(r34)) {
        r41 = r35.textMuted;
      } else {
        r41 = r35.success;
      }
      r34 = {style: null};
      r40 = {backgroundColor: null};
      r40.backgroundColor = r41;
      r38[1] = r40;
      r34.style = r38;
      r36 = Reflect.apply(r37, r2, [r36, r34]);
      r34 = [];
      r34[0] = r36;
      r38 = r22.jsx;
      r37 = r23.default;
      r36 = r39.registered;
      if (!(r36)) {
        r41 = r35.textMuted;
      } else {
        r41 = r35.success;
      }
      r36 = {numberOfLines: 1, style: null, children: null};
      r40 = {fontSize: 10, color: null};
      r40.color = r41;
      r36.style = r40;
      r39 = r39.registered;
      if (!(r39)) {
        r39 = "browser.devtools.panel.statusIdle";
        r39 = Reflect.apply(r32, r2, [r39]);
      } else {
        r40 = "browser.devtools.panel.statusConnected";
        r39 = Reflect.apply(r32, r2, [r40]);
      }
      r36.children = r39;
      r36 = Reflect.apply(r38, r2, [r37, r36]);
      r34[1] = r36;
      r18.children = r34;
      r18 = Reflect.apply(r29, r2, [r21, r18]);
      r16[3] = r18;
      r21 = r22.jsx;
      r18 = r17.default;
      r17 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
      r29 = "browser.devtools.panel.closeA11y";
      r29 = Reflect.apply(r32, r2, [r29]);
      r17.accessibilityLabel = r29;
      r17.onPress = r28;
      r28 = r30[16];
      r28 = Reflect.apply(r31, r2, [r28]);
      r28 = r28.panelStyles;
      r28 = r28.headerAction;
      r17.style = r28;
      r29 = r22.jsx;
      r28 = r23.default;
      r23 = {style: null, children: "×"};
      r32 = {fontSize: 15, color: null};
      r34 = r35.textSecondary;
      r32.color = r34;
      r23.style = r32;
      r23 = Reflect.apply(r29, r2, [r28, r23]);
      r17.children = r23;
      r17 = Reflect.apply(r21, r2, [r18, r17]);
      r16[4] = r17;
      r11.children = r16;
      r12 = Reflect.apply(r15, r2, [r12, r11]);
      r11 = [];
      r11[0] = r12;
      r21 = null;
      r12 = null;
      if (!(r14)) {
        r15 = r22.jsxs;
        r14 = r22.Fragment;
        r18 = r22.jsx;
        r17 = r20.ScrollView;
        r16 = {horizontal: true, showsHorizontalScrollIndicator: false, style: null, contentContainerStyle: null, children: null};
        r23 = r30[16];
        r23 = Reflect.apply(r31, r2, [r23]);
        r23 = r23.panelStyles;
        r23 = r23.tabs;
        r16.style = r23;
        r23 = r30[16];
        r23 = Reflect.apply(r31, r2, [r23]);
        r23 = r23.panelStyles;
        r23 = r23.tabsWrap;
        r16.contentContainerStyle = r23;
        r28 = r13[12];
        r23 = r28.map;
        r19 = make26588(r19);
        r19 = Reflect.apply(r23, r28, [r19]);
        r16.children = r19;
        r17 = Reflect.apply(r18, r2, [r17, r16]);
        r16 = [];
        r16[0] = r17;
        r19 = r22.jsxs;
        r18 = r20.View;
        r17 = {style: null, children: null};
        r23 = r30[16];
        r23 = Reflect.apply(r31, r2, [r23]);
        r23 = r23.panelStyles;
        r23 = r23.body;
        r17.style = r23;
        r23 = null;
        if (!(r33 === r21)) {
          r29 = r22.jsx;
          r28 = r20.View;
          r20 = {style: null, children: null};
          r32 = r30[16];
          r32 = Reflect.apply(r31, r2, [r32]);
          r32 = r32.panelStyles;
          r34 = r32.notice;
          r32 = [];
          r32[0] = r34;
          r34 = {backgroundColor: null, borderBottomColor: null};
          r36 = r35.surface;
          r34.backgroundColor = r36;
          r35 = r35.border;
          r34.borderBottomColor = r35;
          r32[1] = r34;
          r20.style = r32;
          r32 = r22.jsx;
          r30 = r30[16];
          r30 = Reflect.apply(r31, r2, [r30]);
          r31 = r30.PanelHint;
          r30 = {text: null};
          r30.text = r33;
          r30 = Reflect.apply(r32, r2, [r31, r30]);
          r20.children = r30;
          r23 = Reflect.apply(r29, r2, [r28, r20]);
        }
        r20 = [];
        r20[0] = r23;
        r23 = null;
        if (!(!(r26 === r27))) {
          r29 = r22.jsx;
          r27 = r13[6];
          r28 = r27.default;
          r27 = {};
          r23 = Reflect.apply(r29, r2, [r28, r27]);
        }
        r20[1] = r23;
        r27 = "network";
        r23 = null;
        if (!(!(r26 === r27))) {
          r29 = r22.jsx;
          r27 = r13[8];
          r28 = r27.default;
          r27 = {};
          r23 = Reflect.apply(r29, r2, [r28, r27]);
        }
        r20[2] = r23;
        r27 = "storage";
        r23 = null;
        if (!(!(r26 === r27))) {
          r29 = r22.jsx;
          r27 = r13[9];
          r28 = r27.default;
          r27 = {};
          r23 = Reflect.apply(r29, r2, [r28, r27]);
        }
        r20[3] = r23;
        r27 = "elements";
        r23 = null;
        if (!(!(r26 === r27))) {
          r29 = r22.jsx;
          r27 = r13[7];
          r28 = r27.default;
          r27 = {};
          r23 = Reflect.apply(r29, r2, [r28, r27]);
        }
        r20[4] = r23;
        r23 = "viewport";
        r21 = null;
        if (!(!(r26 === r23))) {
          r23 = r22.jsx;
          r13 = r13[10];
          r22 = r13.default;
          r13 = {viewport: null, onViewportChange: null};
          r13.viewport = r25;
          r13.onViewportChange = r24;
          r21 = Reflect.apply(r23, r2, [r22, r13]);
        }
        r13 = {children: null};
        r20[5] = r21;
        r17.children = r20;
        r17 = Reflect.apply(r19, r2, [r18, r17]);
        r16[1] = r17;
        r13.children = r16;
        r12 = Reflect.apply(r15, r2, [r14, r13]);
      }
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r2, [r6, r5]);
      return r5;
    }, env);
  }

  // F26585
  function make26585(env) {
    return H.capture(function fn26585() {
      const get_p = env.p;
      const value = get_p[3];
      const get_PanResponder = value.PanResponder;
      const get_create = get_PanResponder.create;
      const value2 = {onStartShouldSetPanResponder: null, onMoveShouldSetPanResponder: null, onPanResponderGrant: null, onPanResponderMove: null};
      value2.onStartShouldSetPanResponder = make33811(env);
      value2.onMoveShouldSetPanResponder = make33812(env);
      value2.onPanResponderGrant = make33813(env);
      value2.onPanResponderMove = make33814(env);
      return Reflect.apply(get_create, get_PanResponder, [value2]);
    }, env);
  }

  // F26586
  function make26586(env) {
    return H.capture(function fn26586() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = env.p;
            r3 = r1[0];
            r1 = r1[1];
            r4 = r1[14];
            r0 = void 0;
            r4 = Reflect.apply(r3, r0, [r4]);
            r5 = r4.setDevToolsPanelVisible;
            r4 = r2[0];
            r5 = Reflect.apply(r5, r0, [r4]);
            if (!r4) { block = 56; continue; }
            r2 = r2[2];
            r2 = r2.registered;
            if (r2) { block = 58; continue; }
          case 56:
            return r0;
          case 58:
            r2 = r1[14];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.sendDevToolsCommand;
            r1 = r1[14];
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.devtoolsDumpScript;
            r1 = Reflect.apply(r1, r0, []);
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F26587
  function make26587(env) {
    return H.capture(function fn26587() {
      const value = env[5];
      const value2 = make33815(void 0);
      value(value2);
      return void 0;
    }, env);
  }

  // F26588
  function make26588(env) {
    return H.capture(function fn26588(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r10 = env;
      r7 = H.scope(env);
      r3 = arg1;
      r7[0] = r3;
      r5 = r3.key;
      r4 = r10[3];
      r8 = r3.key;
      r0 = 0;
      r6 = "console";
      r20 = 0;
      if (!(!(r8 === r6))) {
        r20 = r10[11];
      }
      r2 = r5 === r4;
      r11 = env.p;
      r16 = r11[11];
      r6 = r16.jsx;
      r4 = r11[5];
      r5 = r4.default;
      r4 = {accessibilityRole: "button", accessibilityState: null, onPress: null, style: null, children: null};
      r8 = {selected: null};
      r8.selected = r2;
      r4.accessibilityState = r8;
      r7 = make33816(r7);
      r4.onPress = r7;
      r19 = r11[0];
      r18 = r11[1];
      r7 = r18[16];
      r1 = void 0;
      r7 = Reflect.apply(r19, r1, [r7]);
      r7 = r7.panelStyles;
      r8 = r7.tab;
      r7 = [];
      r7[0] = r8;
      r9 = "transparent";
      if (r2) {
        r8 = r10[1];
        r9 = r8.surface;
      }
      r8 = {backgroundColor: null};
      r8.backgroundColor = r9;
      r7[1] = r8;
      r4.style = r7;
      r9 = r16.jsxs;
      r12 = r11[3];
      r8 = r12.View;
      r7 = {style: null, children: null};
      r13 = r18[16];
      r13 = Reflect.apply(r19, r1, [r13]);
      r13 = r13.panelStyles;
      r13 = r13.row;
      r7.style = r13;
      r13 = r16.jsx;
      r15 = r11[4];
      r11 = r15.default;
      r14 = r18[16];
      r14 = Reflect.apply(r19, r1, [r14]);
      r14 = r14.panelStyles;
      r17 = r14.tabText;
      r14 = [];
      r14[0] = r17;
      r17 = r10[1];
      if (!(r2)) {
        r22 = r17.textMuted;
        r21 = r17;
      } else {
        r22 = r17.text;
        r21 = r17;
      }
      r10 = {style: null, children: null};
      r17 = {color: null};
      r17.color = r22;
      r14[1] = r17;
      r10.style = r14;
      r14 = r3.label;
      r10.children = r14;
      r11 = Reflect.apply(r13, r1, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r2 = r20 > r0;
      r11 = null;
      if (r2) {
        r14 = r16.jsx;
        r13 = r12.View;
        r12 = {style: null, children: null};
        r17 = r18[16];
        r17 = Reflect.apply(r19, r1, [r17]);
        r17 = r17.panelStyles;
        r22 = r17.tabBadge;
        r17 = [];
        r17[0] = r22;
        r22 = {backgroundColor: null};
        r23 = r21.error;
        r22.backgroundColor = r23;
        r17[1] = r22;
        r12.style = r17;
        r17 = r16.jsx;
        r16 = r15.default;
        r15 = {style: null, children: null};
        r18 = r18[16];
        r18 = Reflect.apply(r19, r1, [r18]);
        r18 = r18.panelStyles;
        r19 = r18.tabBadgeText;
        r18 = [];
        r18[0] = r19;
        r19 = {color: null};
        r21 = r21.white;
        r19.color = r21;
        r18[1] = r19;
        r15.style = r18;
        r0 = 99;
        r2 = r20 > r0;
        r18 = "99+";
        if (!(r2)) {
          r19 = globalThis;
          r19 = H.globalValue("String");
          r18 = Reflect.apply(r19, r1, [r20]);
        }
        r15.children = r18;
        r15 = Reflect.apply(r17, r1, [r16, r15]);
        r12.children = r15;
        r11 = Reflect.apply(r14, r1, [r13, r12]);
      }
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r4.children = r7;
      r3 = r3.key;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F33811 · onStartShouldSetPanResponder
  function make33811(env) {
    return H.capture(function onStartShouldSetPanResponder() {
      const value = env[9];
      const get_current = value.current;
      return !get_current;
    }, env);
  }

  // F33812 · onMoveShouldSetPanResponder
  function make33812(env) {
    return H.capture(function onMoveShouldSetPanResponder() {
      const value = env[9];
      const get_current = value.current;
      return !get_current;
    }, env);
  }

  // F33813 · onPanResponderGrant
  function make33813(env) {
    return H.capture(function onPanResponderGrant() {
      const value = env[10];
      const value2 = env[8];
      const get_current = value2.current;
      value.current = get_current;
      return void 0;
    }, env);
  }

  // F33814 · onPanResponderMove
  function make33814(env) {
    return H.capture(function onPanResponderMove(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[7];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_PANEL_MIN_HEIGHT = value5.PANEL_MIN_HEIGHT;
      const value6 = env[10];
      const get_current = value6.current;
      const get_dy = arg2.dy;
      const value7 = get_current - get_dy;
      const value8 = Reflect.apply(get_max, global_Math2, [get_PANEL_MIN_HEIGHT, value7]);
      const value9 = Reflect.apply(get_min, global_Math, [value, value8]);
      const value10 = env[6];
      value10(value9);
      return void 0;
    }, env);
  }

  // F33815
  function make33815(env) {
    return H.capture(function fn33815(arg1) {
      return !arg1;
    }, env);
  }

  // F33816 · onPress
  function make33816(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  return make2295(void 0);
};
