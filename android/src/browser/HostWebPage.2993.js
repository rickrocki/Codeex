// Metro 2993 · HostWebPage
module.exports = function(H) {
  // F2994
  function make2994(env) {
    return H.capture(function module2993(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HostWebPage = make19118(scope);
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
      const value13 = dependencies[7];
      const imported9 = metroRequire(value13);
      const get_hostWebAppearanceScript = imported9.hostWebAppearanceScript;
      const value14 = get_hostWebAppearanceScript();
      scope[7] = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {layer: null, hidden: null, webArea: null, web: null, cover: null, center: null, centerTitle: null, centerText: null, action: null, actionText: null};
      const value16 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, zIndex: 60};
      value15.layer = value16;
      const value17 = {opacity: 0};
      value15.hidden = value17;
      const value18 = {flex: 1};
      value15.webArea = value18;
      const value19 = {flex: 1, backgroundColor: "transparent"};
      value15.web = value19;
      const value20 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, alignItems: "center", justifyContent: "center"};
      value15.cover = value20;
      const value21 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 12};
      value15.center = value21;
      const value22 = {fontSize: 16, fontWeight: "600"};
      value15.centerTitle = value22;
      const value23 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value15.centerText = value23;
      const value24 = {marginTop: 4, paddingHorizontal: 18, paddingVertical: 9, borderRadius: 8};
      value15.action = value24;
      const value25 = {fontSize: 13, fontWeight: "600"};
      value15.actionText = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[8] = value26;
      return void 0;
    }, env);
  }

  // F19118 · HostWebPage
  function make19118(env) {
    return H.capture(function HostWebPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r28 = r11[0];
            r27 = r11[1];
            r5 = r27[8];
            r0 = void 0;
            r5 = Reflect.apply(r28, r0, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r0, []);
            r21 = r5.colors;
            r12 = r5.mode;
            r5 = r27[9];
            r5 = Reflect.apply(r28, r0, [r5]);
            r5 = r5.useT;
            r19 = Reflect.apply(r5, r0, []);
            r5 = r27[10];
            r5 = Reflect.apply(r28, r0, [r5]);
            r5 = r5.useSafeAreaInsets;
            r38 = Reflect.apply(r5, r0, []);
            r5 = r11[2];
            r7 = r5.useState;
            r6 = r27[11];
            r6 = Reflect.apply(r28, r0, [r6]);
            r6 = r6.getPreviewSnapshot;
            r7 = Reflect.apply(r7, r0, [r6]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r1 = r9 === r0;
            r23 = void 0;
            if (r1) { block = 135; continue; }
            r23 = r7;
          case 135:
            r31 = H.scope(env);
            r31[0] = r23;
            r7 = void 0;
            if (r1) { block = 172; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r2 = r9 === r0;
            r7 = void 0;
            r1 = r2;
            if (r2) { block = 172; continue; }
            r7 = r8;
            r1 = r2;
          case 172:
            r31[1] = r7;
            if (r1) { block = 182; continue; }
            H.close(r6, false);
          case 182:
            r6 = r5.useState;
            r1 = true;
            r7 = Reflect.apply(r6, r0, [r1]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r1 = r9 === r0;
            r15 = void 0;
            if (r1) { block = 222; continue; }
            r15 = r7;
          case 222:
            r7 = void 0;
            if (r1) { block = 252; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r2 = r9 === r0;
            r7 = void 0;
            r1 = r2;
            if (r2) { block = 252; continue; }
            r7 = r8;
            r1 = r2;
          case 252:
            r31[2] = r7;
            if (r1) { block = 262; continue; }
            H.close(r6, false);
          case 262:
            r6 = r5.useState;
            r2 = false;
            r7 = Reflect.apply(r6, r0, [r2]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r1 = r9 === r0;
            r29 = void 0;
            if (r1) { block = 302; continue; }
            r29 = r7;
          case 302:
            r7 = void 0;
            if (r1) { block = 332; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r3 = r9 === r0;
            r7 = void 0;
            r1 = r3;
            if (r3) { block = 332; continue; }
            r7 = r8;
            r1 = r3;
          case 332:
            r31[3] = r7;
            if (r1) { block = 342; continue; }
            H.close(r6, false);
          case 342:
            r6 = r5.useState;
            r1 = null;
            r7 = Reflect.apply(r6, r0, [r1]);
            r9 = r7;
            r6 = H.begin(r9);
            r7 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r8 = r6;
            r3 = r8 === r0;
            r8 = void 0;
            if (r3) { block = 382; continue; }
            r8 = r7;
          case 382:
            r7 = void 0;
            if (r3) { block = 412; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r4 = r10 === r0;
            r7 = void 0;
            r3 = r4;
            if (r4) { block = 412; continue; }
            r7 = r9;
            r3 = r4;
          case 412:
            r31[4] = r7;
            if (r3) { block = 422; continue; }
            H.close(r6, false);
          case 422:
            r6 = r5.useRef;
            r37 = Reflect.apply(r6, r0, [r1]);
            r31[5] = r37;
            r6 = r5.useRef;
            r6 = Reflect.apply(r6, r0, [r1]);
            r31[6] = r6;
            r6 = r5.useRef;
            r6 = Reflect.apply(r6, r0, [r2]);
            r31[7] = r6;
            r7 = r5.useState;
            r6 = "";
            r7 = Reflect.apply(r7, r0, [r6]);
            r9 = r7;
            r6 = H.begin(r9);
            r7 = r9;
            step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
            r7 = r6;
            r2 = r7 === r0;
            r7 = void 0;
            if (r2) { block = 506; continue; }
            r7 = r10;
          case 506:
            r31[8] = r7;
            r7 = void 0;
            if (r2) { block = 540; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r3 = r10 === r0;
            r7 = void 0;
            r2 = r3;
            if (r3) { block = 540; continue; }
            r7 = r9;
            r2 = r3;
          case 540:
            r31[9] = r7;
            if (r2) { block = 550; continue; }
            H.close(r6, false);
          case 550:
            r9 = r5.useEffect;
            r7 = [];
            r6 = make30143(r31);
            r6 = Reflect.apply(r9, r0, [r6, r7]);
            r10 = r23.visible;
            if (!r10) { block = 593; continue; }
            r7 = r23.kind;
            r6 = "webapp";
            r10 = r7 === r6;
          case 593:
            r31[10] = r10;
            r6 = r23.kind;
            r7 = "webapp";
            r16 = null;
            if (!(r6 === r7)) { block = 619; continue; }
            r16 = r23.url;
          case 619:
            r31[11] = r16;
            r13 = r5.useMemo;
            r9 = [];
            r9[0] = r16;
            r6 = make30144(r31);
            r36 = Reflect.apply(r13, r0, [r6, r9]);
            r6 = r23.phase;
            r2 = r8 == r1;
            r26 = void 0;
            if (r2) { block = 666; continue; }
            r26 = r8.backgroundColor;
          case 666:
            if (!(r26 == r1)) { block = 676; continue; }
            r26 = r21.background;
          case 676:
            r2 = r8 == r1;
            r25 = void 0;
            if (r2) { block = 691; continue; }
            r25 = r8.barStyle;
          case 691:
            if (!(r25 == r1)) { block = 718; continue; }
            r8 = "light-content";
            r9 = "light";
            if (!(r12 === r9)) { block = 715; continue; }
            r8 = "dark-content";
          case 715:
            r25 = r8;
          case 718:
            r12 = r5.useEffect;
            r9 = [];
            r9[0] = r16;
            r8 = make30145(r31);
            r8 = Reflect.apply(r12, r0, [r8, r9]);
            r12 = r5.useEffect;
            r8 = r23.kind;
            r9 = [];
            r9[0] = r8;
            r9[1] = r10;
            r8 = make30146(r31);
            r8 = Reflect.apply(r12, r0, [r8, r9]);
            r12 = r5.useCallback;
            r9 = [];
            r8 = make30147(r11);
            r17 = Reflect.apply(r12, r0, [r8, r9]);
            r31[12] = r17;
            r12 = r5.useCallback;
            r9 = [];
            r8 = make30148(r31);
            r22 = Reflect.apply(r12, r0, [r8, r9]);
            r12 = r5.useCallback;
            r9 = [];
            r9[0] = r16;
            r8 = make30149(r31);
            r33 = Reflect.apply(r12, r0, [r8, r9]);
            r12 = r5.useCallback;
            r9 = [];
            r8 = make30150(r31);
            r8 = Reflect.apply(r12, r0, [r8, r9]);
            r31[13] = r8;
            r13 = r5.useEffect;
            r12 = [];
            r12[0] = r10;
            r9 = make30151(r31);
            r9 = Reflect.apply(r13, r0, [r9, r12]);
            r13 = r23.ports;
            r12 = r13.some;
            r9 = make30152(r31);
            r14 = Reflect.apply(r12, r13, [r9]);
            r9 = r27[15];
            r9 = Reflect.apply(r28, r0, [r9]);
            r13 = r9.shouldHandoffWebviewUpload;
            r9 = {platform: "android", systemVersion: null, externalUrl: null};
            r12 = globalThis;
            r20 = H.globalValue("String");
            r12 = r11[3];
            r18 = r12.Platform;
            r18 = r18.Version;
            r18 = Reflect.apply(r20, r0, [r18]);
            r9.systemVersion = r18;
            r2 = !r14;
            r9.externalUrl = r2;
            r14 = Reflect.apply(r13, r0, [r9]);
            r31[14] = r14;
            r18 = r5.useMemo;
            r13 = [];
            r13[0] = r14;
            r9 = make30153(r31);
            r35 = Reflect.apply(r18, r0, [r9, r13]);
            r13 = r5.useCallback;
            r9 = [];
            r9[0] = r14;
            r9[1] = r8;
            r8 = make30154(r31);
            r8 = Reflect.apply(r13, r0, [r8, r9]);
            r31[15] = r8;
            r9 = r5.useCallback;
            r8 = [];
            r8[0] = r17;
            r5 = make30155(r31);
            r5 = Reflect.apply(r9, r0, [r5, r8]);
            r8 = r27[18];
            r8 = Reflect.apply(r28, r0, [r8]);
            r9 = r8.useEdgeBackGesture;
            r8 = void 0;
            if (!r10) { block = 1089; continue; }
            r8 = r5;
          case 1089:
            r5 = r27[18];
            r5 = Reflect.apply(r28, r0, [r5]);
            r5 = r5.EDGE_BACK_DISCRETE;
            r8 = Reflect.apply(r9, r0, [r8, r5]);
            r5 = r23.kind;
            if (!(r5 === r7)) { block = 2844; continue; }
            r5 = "error";
            if (r6 === r5) { block = 2227; continue; }
            r32 = r11[6];
            r7 = r32.jsx;
            r5 = r27[19];
            r5 = Reflect.apply(r28, r0, [r5]);
            r6 = r5.GestureDetector;
            r5 = {gesture: null, children: null};
            r5.gesture = r8;
            r13 = r32.jsxs;
            r9 = r12.View;
            r14 = "none";
            if (!r10) { block = 1188; continue; }
            r14 = "auto";
          case 1188:
            r8 = {pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, style: null, children: null};
            r8.pointerEvents = r14;
            r2 = !r10;
            r8.accessibilityElementsHidden = r2;
            r14 = "no-hide-descendants";
            if (!r10) { block = 1222; continue; }
            r14 = "auto";
          case 1222:
            r8.importantForAccessibility = r14;
            r34 = r11[8];
            r18 = r34.layer;
            r14 = [];
            r14[0] = r18;
            r18 = {backgroundColor: null};
            r18.backgroundColor = r26;
            r14[1] = r18;
            r18 = !r10;
            if (r10) { block = 1270; continue; }
            r18 = r34.hidden;
          case 1270:
            r14[2] = r18;
            r8.style = r14;
            r18 = null;
            if (!r10) { block = 1339; continue; }
            r14 = r27[20];
            r14 = Reflect.apply(r28, r0, [r14]);
            r20 = r14.statusBarStyleSupported;
            r14 = "android";
            r14 = Reflect.apply(r20, r0, [r14]);
            r18 = null;
            if (!r14) { block = 1339; continue; }
            r24 = r32.jsx;
            r20 = r12.StatusBar;
            r14 = {barStyle: null};
            r14.barStyle = r25;
            r18 = Reflect.apply(r24, r0, [r20, r14]);
          case 1339:
            r14 = [];
            r14[0] = r18;
            r24 = r32.jsx;
            r20 = r12.View;
            r18 = {style: null, children: null};
            r30 = r34.webArea;
            r25 = [];
            r25[0] = r30;
            r30 = {paddingTop: null, backgroundColor: null};
            r38 = r38.top;
            r30.paddingTop = r38;
            r30.backgroundColor = r26;
            r25[1] = r30;
            r18.style = r25;
            r25 = null;
            if (!r16) { block = 1564; continue; }
            r30 = r32.jsx;
            r27 = r27[21];
            r27 = Reflect.apply(r28, r0, [r27]);
            r28 = r27.AdaptiveWebView;
            r27 = {ref: null, enabled: null, source: null, setSupportMultipleWindows: false, originWhitelist: null, javaScriptEnabled: true, domStorageEnabled: true, injectedJavaScriptBeforeContentLoaded: null, injectedJavaScript: null, contentInsetAdjustmentBehavior: "never", automaticallyAdjustContentInsets: false, onMessage: null, textInteractionEnabled: true, setBuiltInZoomControls: true, setDisplayZoomControls: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, onLoadStart: null, onLoadProgress: null, onLoadEnd: null, onError: null, onNavigationStateChange: null, onOpenWindow: null, style: null};
            r27.ref = r37;
            r27.enabled = r10;
            r27.source = r36;
            r36 = ["*"];
            r27.originWhitelist = r36;
            if (r35) { block = 1473; continue; }
            r35 = void 0;
          case 1473:
            r27.injectedJavaScriptBeforeContentLoaded = r35;
            r35 = r11[7];
            r27.injectedJavaScript = r35;
            r35 = make30156(r31);
            r27.onMessage = r35;
            r35 = make30157(r31);
            r27.onLoadStart = r35;
            r35 = make30158(r31);
            r27.onLoadProgress = r35;
            r35 = make30159(r31);
            r27.onLoadEnd = r35;
            r35 = make30160(r31);
            r27.onError = r35;
            r35 = make30161(r31);
            r27.onNavigationStateChange = r35;
            r31 = make30162(r31);
            r27.onOpenWindow = r31;
            r31 = r34.web;
            r27.style = r31;
            r25 = Reflect.apply(r30, r0, [r28, r27]);
          case 1564:
            r18.children = r25;
            r18 = Reflect.apply(r24, r0, [r20, r18]);
            r14[1] = r18;
            if (!r16) { block = 1592; continue; }
            if (r15) { block = 1592; continue; }
            r15 = null;
            if (!r29) { block = 2201; continue; }
          case 1592:
            r20 = r32.jsx;
            r18 = r12.View;
            r16 = {style: null, children: null};
            r25 = r34.cover;
            r24 = [];
            r24[0] = r25;
            r25 = {backgroundColor: null};
            r25.backgroundColor = r26;
            r24[1] = r25;
            r16.style = r24;
            r26 = r32.jsxs;
            r25 = r12.View;
            r24 = {style: null, children: null};
            r27 = r34.center;
            r24.style = r27;
            r28 = null;
            if (r29) { block = 1706; continue; }
            r31 = r32.jsx;
            r27 = r11[5];
            r30 = r27.default;
            r27 = {color: null};
            r35 = r21.textMuted;
            r27.color = r35;
            r28 = Reflect.apply(r31, r0, [r30, r27]);
          case 1706:
            r27 = [];
            r27[0] = r28;
            r35 = r32.jsx;
            r31 = r11[4];
            r30 = r31.default;
            r28 = {style: null, children: null};
            r37 = r34.centerTitle;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r21.text;
            r37.color = r38;
            r36[1] = r37;
            r28.style = r36;
            if (r29) { block = 1785; continue; }
            r36 = "hostWeb.opening";
            r36 = Reflect.apply(r19, r0, [r36]);
            block = 1794; continue;
          case 1785:
            r37 = "previewBrowser.loadFailed";
            r36 = Reflect.apply(r19, r0, [r37]);
          case 1794:
            r28.children = r36;
            r28 = Reflect.apply(r35, r0, [r30, r28]);
            r27[1] = r28;
            r28 = null;
            if (!r29) { block = 1885; continue; }
            r35 = r32.jsx;
            r30 = r31.default;
            r29 = {style: null, children: null};
            r37 = r34.centerText;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r21.textSecondary;
            r37.color = r38;
            r36[1] = r37;
            r29.style = r36;
            r36 = "misc.preview.upstreamDown";
            r36 = Reflect.apply(r19, r0, [r36]);
            r29.children = r36;
            r28 = Reflect.apply(r35, r0, [r30, r29]);
          case 1885:
            r27[2] = r28;
            r30 = r32.jsx;
            r29 = r12.Pressable;
            r28 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r36 = r34.action;
            r35 = [];
            r35[0] = r36;
            r36 = {backgroundColor: null};
            r37 = r21.surface;
            r36.backgroundColor = r37;
            r35[1] = r36;
            r28.style = r35;
            r28.onPress = r33;
            r36 = r32.jsx;
            r35 = r31.default;
            r33 = {style: null, children: null};
            r38 = r34.actionText;
            r37 = [];
            r37[0] = r38;
            r38 = {color: null};
            r39 = r21.text;
            r38.color = r39;
            r37[1] = r38;
            r33.style = r37;
            r37 = "previewBrowser.retry";
            r37 = Reflect.apply(r19, r0, [r37]);
            r33.children = r37;
            r33 = Reflect.apply(r36, r0, [r35, r33]);
            r28.children = r33;
            r28 = Reflect.apply(r30, r0, [r29, r28]);
            r27[3] = r28;
            r30 = r32.jsx;
            r29 = r12.Pressable;
            r28 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r35 = r34.action;
            r33 = [];
            r33[0] = r35;
            r35 = {backgroundColor: null};
            r36 = r21.surface;
            r35.backgroundColor = r36;
            r33[1] = r35;
            r28.style = r33;
            r28.onPress = r17;
            r33 = r32.jsx;
            r32 = r31.default;
            r31 = {style: null, children: null};
            r35 = r34.actionText;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r21.text;
            r35.color = r36;
            r34[1] = r35;
            r31.style = r34;
            r34 = "hostWeb.close";
            r34 = Reflect.apply(r19, r0, [r34]);
            r31.children = r34;
            r31 = Reflect.apply(r33, r0, [r32, r31]);
            r28.children = r31;
            r28 = Reflect.apply(r30, r0, [r29, r28]);
            r27[4] = r28;
            r24.children = r27;
            r24 = Reflect.apply(r26, r0, [r25, r24]);
            r16.children = r24;
            r15 = Reflect.apply(r20, r0, [r18, r16]);
          case 2201:
            r14[2] = r15;
            r8.children = r14;
            r8 = Reflect.apply(r13, r0, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r5;
          case 2227:
            r16 = r11[6];
            r7 = r16.jsx;
            r6 = r12.View;
            r8 = "none";
            if (!r10) { block = 2252; continue; }
            r8 = "auto";
          case 2252:
            r5 = {pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, style: null, children: null};
            r5.pointerEvents = r8;
            r2 = !r10;
            r5.accessibilityElementsHidden = r2;
            r8 = "no-hide-descendants";
            if (!r10) { block = 2286; continue; }
            r8 = "auto";
          case 2286:
            r5.importantForAccessibility = r8;
            r18 = r11[8];
            r9 = r18.layer;
            r8 = [];
            r8[0] = r9;
            r9 = {backgroundColor: null};
            r13 = r21.background;
            r9.backgroundColor = r13;
            r8[1] = r9;
            r9 = !r10;
            if (r10) { block = 2340; continue; }
            r9 = r18.hidden;
          case 2340:
            r8[2] = r9;
            r5.style = r8;
            r10 = r16.jsxs;
            r9 = r12.View;
            r8 = {style: null, children: null};
            r13 = r18.center;
            r8.style = r13;
            r14 = r16.jsx;
            r15 = r11[4];
            r13 = r15.default;
            r11 = {style: null, children: null};
            r24 = r18.centerTitle;
            r20 = [];
            r20[0] = r24;
            r24 = {color: null};
            r25 = r21.error;
            r24.color = r25;
            r20[1] = r24;
            r11.style = r20;
            r20 = "hostWeb.failed";
            r20 = Reflect.apply(r19, r0, [r20]);
            r11.children = r20;
            r13 = Reflect.apply(r14, r0, [r13, r11]);
            r11 = [];
            r11[0] = r13;
            r20 = r16.jsx;
            r14 = r15.default;
            r13 = {style: null, children: null};
            r25 = r18.centerText;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r21.textSecondary;
            r25.color = r26;
            r24[1] = r25;
            r13.style = r24;
            r23 = r23.message;
            r13.children = r23;
            r13 = Reflect.apply(r20, r0, [r14, r13]);
            r11[1] = r13;
            r20 = r16.jsx;
            r14 = r12.Pressable;
            r13 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r24 = r18.action;
            r23 = [];
            r23[0] = r24;
            r24 = {backgroundColor: null};
            r25 = r21.surface;
            r24.backgroundColor = r25;
            r23[1] = r24;
            r13.style = r23;
            r13.onPress = r22;
            r24 = r16.jsx;
            r23 = r15.default;
            r22 = {style: null, children: null};
            r26 = r18.actionText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r21.text;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "previewBrowser.retry";
            r25 = Reflect.apply(r19, r0, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r0, [r23, r22]);
            r13.children = r22;
            r13 = Reflect.apply(r20, r0, [r14, r13]);
            r11[2] = r13;
            r14 = r16.jsx;
            r13 = r12.Pressable;
            r12 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r22 = r18.action;
            r20 = [];
            r20[0] = r22;
            r22 = {backgroundColor: null};
            r23 = r21.surface;
            r22.backgroundColor = r23;
            r20[1] = r22;
            r12.style = r20;
            r12.onPress = r17;
            r17 = r16.jsx;
            r16 = r15.default;
            r15 = {style: null, children: null};
            r20 = r18.actionText;
            r18 = [];
            r18[0] = r20;
            r20 = {color: null};
            r21 = r21.text;
            r20.color = r21;
            r18[1] = r20;
            r15.style = r18;
            r18 = "hostWeb.close";
            r18 = Reflect.apply(r19, r0, [r18]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r0, [r16, r15]);
            r12.children = r15;
            r12 = Reflect.apply(r14, r0, [r13, r12]);
            r11[3] = r12;
            r8.children = r11;
            r8 = Reflect.apply(r10, r0, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r5;
          case 2844:
            return r1;
        }
      }
    }, env);
  }

  // F30143
  function make30143(env) {
    return H.capture(function fn30143() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_subscribePreview = value4.subscribePreview;
      const value5 = env[1];
      return get_subscribePreview(value5);
    }, env);
  }

  // F30144
  function make30144(env) {
    return H.capture(function fn30144() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[11];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = {uri: null};
      r1.uri = r2;
      return r1;
    }, env);
  }

  // F30145
  function make30145(env) {
    return H.capture(function fn30145() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[6];
      r1 = null;
      r4.current = r1;
      r4 = r3[11];
      r0 = void 0;
      if (!(r4)) {
        r4 = r3[2];
        r2 = true;
        r4 = Reflect.apply(r4, r0, [r2]);
        r4 = r3[4];
        r4 = Reflect.apply(r4, r0, [r1]);
        r5 = r3[9];
        r4 = "";
        r4 = Reflect.apply(r5, r0, [r4]);
        r3 = r3[7];
        r1 = false;
        r3.current = r1;
        return r0;
      }
      return r0;
    }, env);
  }

  // F30146
  function make30146(env) {
    return H.capture(function fn30146() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r3 = r2.kind;
      r2 = "webapp";
      if (!(!(r3 === r2))) {
        r2 = r1[10];
        r1 = env.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[12];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        if (!(r2)) {
          r3 = r1.restoreFromStack;
          r2 = "hostweb";
          r2 = Reflect.apply(r3, r0, [r2]);
        } else {
          r2 = r1.minimizeToStack;
          r1 = {key: "hostweb", labelKey: "hostWeb.title"};
          r1 = Reflect.apply(r2, r0, [r1]);
        }
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[12];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.removeFromStack;
      r1 = "hostweb";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F30147
  function make30147(env) {
    return H.capture(function fn30147() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_stopPreview = value4.stopPreview;
      get_stopPreview();
      return void 0;
    }, env);
  }

  // F30148
  function make30148(env) {
    return H.capture(function fn30148() {
      const value = env[3];
      value(false);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[13];
      const value5 = value2(value4);
      const get_requestHostWebEntry = value5.requestHostWebEntry;
      get_requestHostWebEntry();
      return void 0;
    }, env);
  }

  // F30149
  function make30149(env) {
    return H.capture(function fn30149() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[3];
      r0 = false;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      r3 = r2[2];
      r0 = true;
      r3 = Reflect.apply(r3, r1, [r0]);
      r3 = r2[11];
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[13];
        r3 = Reflect.apply(r4, r1, [r3]);
        r3 = r3.requestHostWebEntry;
        r3 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r2 = r2[5];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.reload;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F30150
  function make30150(env) {
    return H.capture(function fn30150() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[11];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.getPreviewSnapshot;
      r2 = Reflect.apply(r2, r0, []);
      r4 = r2.url;
      if (r4) {
        r2 = env;
        r3 = r2[6];
        r5 = r3.current;
        if (!(r5 === r4)) {
          r3.current = r4;
          r2 = r2[5];
          r3 = r2.current;
          r1 = null;
          if (!(r3 == r1)) {
            r2 = r3.reload;
            r2 = Reflect.apply(r2, r3, []);
          }
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F30151
  function make30151(env) {
    return H.capture(function fn30151() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_registerPreviewHistory = value4.registerPreviewHistory;
      const value5 = {canGoBack: null, goBack: null};
      value5.canGoBack = make35719(env);
      value5.goBack = make35720(env);
      return get_registerPreviewHistory(value5);
    }, env);
  }

  // F30152
  function make30152(env) {
    return H.capture(function fn30152(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 90;
              r2 = env;
              r0 = globalThis;
              r4 = H.globalValue("URL");
              r1 = r2[8];
              if (r1) { block = 22; continue; }
              r1 = r2[11];
            case 22:
              handler = 90;
              if (r1) { block = 29; continue; }
              r1 = "";
            case 29:
              handler = 90;
              r2 = arg1;
              r3 = void 0;
              r6 = r3;
              r5 = r1;
              r1 = Reflect.construct(r4, [r5]);
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = r1.origin;
              r3 = r2.listenPort;
              r0 = H.globalValue("HermesInternal");
              r2 = r0.concat;
              r0 = "http://localhost:";
              r0 = Reflect.apply(r2, r0, [r3]);
              handler = -1;
              r0 = r1 === r0;
              return r0;
            case 90:
              handler = -1;
              r0 = caught;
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

  // F30153
  function make30153(env) {
    return H.capture(function fn30153() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[14];
      r1 = "";
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[15];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.webviewUploadBootScript;
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F30154
  function make30154(env) {
    return H.capture(function fn30154(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r6 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[7];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.hostWebAppearanceOf;
      r2 = Reflect.apply(r2, r0, [r6]);
      if (!(r2)) {
        r7 = r6.includes;
        r5 = r3[16];
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.PREVIEW_DOC_PROBE_KIND;
        r5 = Reflect.apply(r7, r6, [r5]);
        if (!(r5)) {
          r5 = r1[14];
          if (!(r5)) {
            return r0;
          }
          r5 = r3[15];
          r5 = Reflect.apply(r4, r0, [r5]);
          r5 = r5.webviewUploadRequestOf;
          r5 = Reflect.apply(r5, r0, [r6]);
          if (!(r5)) {
            return r0;
          }
          r3 = r3[17];
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.deliverWebviewUpload;
          r3 = {request: null, inject: null};
          r3.request = r5;
          r5 = make35721(r1);
          r3.inject = r5;
          r3 = Reflect.apply(r4, r0, [r3]);
          return r0;
        }
        r3 = r1[13];
        r3 = Reflect.apply(r3, r0, []);
        return r0;
      }
      r1 = r1[4];
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F30155
  function make30155(env) {
    return H.capture(function fn30155() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[7];
      r2 = r2.current;
      if (!(r2)) {
        r2 = r1[12];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
      } else {
        r1 = r1[5];
        r2 = r1.current;
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.goBack;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30156 · onMessage
  function make30156(env) {
    return H.capture(function onMessage(arg1) {
      const value = env[15];
      const get_nativeEvent = arg1.nativeEvent;
      const get_data = get_nativeEvent.data;
      return value(get_data);
    }, env);
  }

  // F30157 · onLoadStart
  function make30157(env) {
    return H.capture(function onLoadStart() {
      const value = env[2];
      value(true);
      const value2 = env[3];
      value2(false);
      return void 0;
    }, env);
  }

  // F30158 · onLoadProgress
  function make30158(env) {
    return H.capture(function onLoadProgress() {
      const value = env[3];
      value(false);
      const value2 = env[2];
      value2(true);
      return void 0;
    }, env);
  }

  // F30159 · onLoadEnd
  function make30159(env) {
    return H.capture(function onLoadEnd() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[5];
      r4 = r2.current;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.injectJavaScript;
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[16];
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.previewDocProbeScript;
        r2 = Reflect.apply(r2, r0, []);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F30160 · onError
  function make30160(env) {
    return H.capture(function onError() {
      const value = env[2];
      value(false);
      const value2 = env[3];
      value2(true);
      return void 0;
    }, env);
  }

  // F30161 · onNavigationStateChange
  function make30161(env) {
    return H.capture(function onNavigationStateChange(arg1) {
      const value = env[7];
      const get_canGoBack = arg1.canGoBack;
      value.current = get_canGoBack;
      const value2 = env[9];
      const get_url = arg1.url;
      value2(get_url);
      return void 0;
    }, env);
  }

  // F30162 · onOpenWindow
  function make30162(env) {
    return H.capture(function onOpenWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r6 = r1.targetUrl;
      r1 = env;
      r1 = r1[5];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.injectJavaScript;
        r1 = globalThis;
        r5 = H.globalValue("JSON");
        r4 = r5.stringify;
        r6 = Reflect.apply(r4, r5, [r6]);
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r4 = "); true;";
        r1 = "window.location.assign(";
        r1 = Reflect.apply(r5, r1, [r6, r4]);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35719 · canGoBack
  function make35719(env) {
    return H.capture(function canGoBack() {
      const value = env[7];
      return value.current;
    }, env);
  }

  // F35720 · goBack
  function make35720(env) {
    return H.capture(function goBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[5];
      r3 = r1.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.goBack;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F35721 · inject
  function make35721(env) {
    return H.capture(function inject(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[5];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = r4.injectJavaScript;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      return r1;
    }, env);
  }

  return make2994(void 0);
};
