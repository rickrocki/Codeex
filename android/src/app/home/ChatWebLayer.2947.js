// Metro 2947 · ChatWebLayer
module.exports = function(H) {
  // F2948
  function make2948(env) {
    return H.capture(function module2947(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18983(scope);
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = "dsh-chat-embed";
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {layer: null, hidden: null, web: null, cover: null, center: null, centerTitle: null, action: null, actionText: null};
      const value17 = {position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 50};
      value16.layer = value17;
      const value18 = {opacity: 0};
      value16.hidden = value18;
      const value19 = {flex: 1, backgroundColor: "transparent"};
      value16.web = value19;
      const value20 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, alignItems: "center", justifyContent: "center"};
      value16.cover = value20;
      const value21 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 12};
      value16.center = value21;
      const value22 = {fontSize: 16, fontWeight: "600", textAlign: "center"};
      value16.centerTitle = value22;
      const value23 = {marginTop: 4, paddingHorizontal: 18, paddingVertical: 9, borderRadius: 8};
      value16.action = value23;
      const value24 = {fontSize: 13, fontWeight: "600"};
      value16.actionText = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value25;
      return void 0;
    }, env);
  }

  // F18983 · ChatWebLayer
  function make18983(env) {
    return H.capture(function ChatWebLayer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      r18 = env;
      r24 = H.scope(env);
      r6 = arg1;
      r25 = r6.api;
      r24[0] = r25;
      r16 = r6.sessionId;
      r24[1] = r16;
      r27 = r6.visible;
      r1 = void 0;
      r24[2] = r1;
      r24[3] = r1;
      r24[4] = r1;
      r24[5] = r1;
      r24[6] = r1;
      r24[7] = r1;
      r24[8] = r1;
      r24[9] = r1;
      r24[10] = r1;
      r24[11] = r1;
      r24[12] = r1;
      r24[13] = r1;
      r24[14] = r1;
      r24[15] = r1;
      r24[16] = r1;
      r24[17] = r1;
      r24[18] = r1;
      r24[19] = r1;
      r24[20] = r1;
      r24[21] = r1;
      r12 = r18[0];
      r9 = r18[1];
      r6 = r9[8];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r28 = r6.colors;
      r11 = r6.mode;
      r24[2] = r11;
      r6 = r9[9];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.useT;
      r26 = Reflect.apply(r6, r1, []);
      r6 = r9[10];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.useSafeAreaInsets;
      r30 = Reflect.apply(r6, r1, []);
      r6 = r9[11];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.usePageVisible;
      r15 = Reflect.apply(r6, r1, []);
      r7 = r18[3];
      r8 = r7.useState;
      r6 = r9[12];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.getPreviewSnapshot;
      r8 = Reflect.apply(r8, r1, [r6]);
      r10 = r8;
      r6 = H.begin(r10);
      r8 = r10;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r13 = r6;
      r4 = r13 === r1;
      r13 = void 0;
      if (!(r4)) {
        r13 = r8;
      }
      r8 = void 0;
      if (!(r4)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r14 = r6;
        r3 = r14 === r1;
        r8 = void 0;
        r4 = r3;
        if (!(r3)) {
          r8 = r10;
          r4 = r3;
        }
      }
      r24[3] = r8;
      if (!(r4)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r4 = null;
      r8 = Reflect.apply(r6, r1, [r4]);
      r10 = r8;
      r6 = H.begin(r10);
      r8 = r10;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r14 = r6;
      r3 = r14 === r1;
      r23 = void 0;
      if (!(r3)) {
        r23 = r8;
      }
      r24[4] = r23;
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r14 = r6;
        r2 = r14 === r1;
        r8 = void 0;
        r3 = r2;
        if (!(r2)) {
          r8 = r10;
          r3 = r2;
        }
      }
      r24[5] = r8;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r3 = false;
      r8 = Reflect.apply(r6, r1, [r3]);
      r10 = r8;
      r6 = H.begin(r10);
      r8 = r10;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r14 = r6;
      r2 = r14 === r1;
      r20 = void 0;
      if (!(r2)) {
        r20 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r14 = r6;
        r5 = r14 === r1;
        r8 = void 0;
        r2 = r5;
        if (!(r5)) {
          r8 = r10;
          r2 = r5;
        }
      }
      r24[6] = r8;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r6 = Reflect.apply(r6, r1, [r3]);
      r14 = r6;
      r8 = H.begin(r14);
      r6 = r14;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r6 = r8;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
        r17 = r8;
        r5 = r17 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r14;
          r2 = r5;
        }
      }
      r24[7] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r0 = 0;
      r10 = Reflect.apply(r8, r1, [r0]);
      r17 = r10;
      r8 = H.begin(r17);
      r10 = r17;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r14 = r8;
      r2 = r14 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
        r19 = r8;
        r5 = r19 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r17;
          r2 = r5;
        }
      }
      r24[8] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r8 = Reflect.apply(r8, r1, [r3]);
      r19 = r8;
      r10 = H.begin(r19);
      r8 = r19;
      step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
      r8 = r10;
      r3 = r8 === r1;
      r8 = void 0;
      if (!(r3)) {
        r8 = r17;
      }
      r24[9] = r8;
      r17 = void 0;
      if (!(r3)) {
        step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
        r21 = r10;
        r2 = r21 === r1;
        r17 = void 0;
        r3 = r2;
        if (!(r2)) {
          r17 = r19;
          r3 = r2;
        }
      }
      r24[10] = r17;
      if (!(r3)) {
        H.close(r10, false);
      }
      r10 = r7.useRef;
      r22 = Reflect.apply(r10, r1, [r4]);
      r24[11] = r22;
      r10 = r7.useRef;
      r35 = "";
      r31 = Reflect.apply(r10, r1, [r35]);
      r24[12] = r31;
      r10 = r7.useRef;
      r32 = Reflect.apply(r10, r1, [r35]);
      r24[13] = r32;
      r10 = r7.useRef;
      r10 = Reflect.apply(r10, r1, [r35]);
      r24[14] = r10;
      r19 = r7.useCallback;
      r17 = [];
      r10 = make29795(r24);
      r10 = Reflect.apply(r19, r1, [r10, r17]);
      r24[15] = r10;
      r21 = r7.useEffect;
      r19 = [];
      r17 = make29796(r24);
      r17 = Reflect.apply(r21, r1, [r17, r19]);
      r19 = r27;
      if (r19) {
        r19 = r15;
      }
      if (r19) {
        r19 = r25 !== r4;
      }
      r24[16] = r19;
      r21 = r7.useMemo;
      r17 = [];
      r17[0] = r25;
      r15 = make29797(r24);
      r17 = Reflect.apply(r21, r1, [r15, r17]);
      r24[17] = r17;
      r15 = r7.useRef;
      r15 = Reflect.apply(r15, r1, [r19]);
      r24[18] = r15;
      r15.current = r19;
      r29 = r7.useMemo;
      r21 = [];
      r21[0] = r16;
      r21[1] = r11;
      r15 = make29798(r24);
      r15 = Reflect.apply(r29, r1, [r15, r21]);
      r33 = r7.useEffect;
      r29 = [];
      r29[0] = r19;
      r29[1] = r14;
      r29[2] = r25;
      r29[3] = r17;
      r21 = make29799(r24);
      r21 = Reflect.apply(r33, r1, [r21, r29]);
      r3 = r23 !== r4;
      r21 = r19;
      r19 = void 0;
      if (r3) {
        r29 = r23.api;
        r19 = void 0;
        if (!(!(r29 === r25))) {
          r29 = r9[12];
          r29 = Reflect.apply(r12, r1, [r29]);
          r29 = r29.isPreviewForSource;
          r29 = Reflect.apply(r29, r1, [r17]);
          r19 = void 0;
          if (r29) {
            r33 = r13.ports;
            r29 = r33.find;
            r13 = make29800(r24);
            r19 = Reflect.apply(r29, r33, [r13]);
          }
        }
      }
      r29 = null;
      if (r23) {
        r29 = null;
        if (r19) {
          r36 = r19.listenPort;
          r13 = r9[14];
          r13 = Reflect.apply(r12, r1, [r13]);
          r33 = r13.hostWebPath;
          r13 = r23.token;
          r34 = Reflect.apply(r33, r1, [r13]);
          r13 = globalThis;
          r13 = H.globalValue("HermesInternal");
          r33 = r13.concat;
          r13 = "http://localhost:";
          r29 = Reflect.apply(r33, r13, [r36, r34]);
        }
      }
      r24[19] = r29;
      r34 = r29;
      if (!(!(r34 == r4))) {
        r34 = r35;
      }
      r13 = globalThis;
      r13 = H.globalValue("HermesInternal");
      r33 = r13.concat;
      r13 = "#";
      r13 = Reflect.apply(r33, r35, [r34, r13, r14]);
      r33 = r32.current;
      if (!(r33 === r13)) {
        r32.current = r13;
        r31.current = r16;
      }
      r32 = r7.useEffect;
      r31 = [];
      r31[0] = r13;
      r13 = make29801(r24);
      r13 = Reflect.apply(r32, r1, [r13, r31]);
      r13 = r21;
      if (r21) {
        r13 = r3;
      }
      if (r13) {
        r23 = r23.api;
        r13 = r23 === r25;
      }
      if (r13) {
        r13 = !r19;
      }
      r24[20] = r13;
      r23 = r7.useEffect;
      r19 = [];
      r19[0] = r13;
      r13 = make29802(r24);
      r13 = Reflect.apply(r23, r1, [r13, r19]);
      r23 = r7.useEffect;
      r19 = [];
      r19[0] = r21;
      r19[1] = r29;
      r19[2] = r8;
      r19[3] = r16;
      r13 = make29803(r24);
      r13 = Reflect.apply(r23, r1, [r13, r19]);
      r19 = r7.useEffect;
      r13 = [];
      r13[0] = r21;
      r13[1] = r29;
      r13[2] = r8;
      r13[3] = r11;
      r11 = make29804(r24);
      r11 = Reflect.apply(r19, r1, [r11, r13]);
      r13 = r7.useCallback;
      r11 = [];
      r11[0] = r16;
      r11[1] = r10;
      r10 = make29805(r24);
      r10 = Reflect.apply(r13, r1, [r10, r11]);
      r24[21] = r10;
      r11 = r7.useMemo;
      r10 = [];
      r10[0] = r29;
      r7 = make29806(r24);
      r16 = Reflect.apply(r11, r1, [r7, r10]);
      r7 = r9[16];
      r7 = Reflect.apply(r12, r1, [r7]);
      r10 = r7.getTopBarInset;
      r7 = r30.top;
      r10 = Reflect.apply(r10, r1, [r7]);
      r7 = r9[17];
      r7 = Reflect.apply(r12, r1, [r7]);
      r7 = r7.TOP_BAR_CONTENT_HEIGHT;
      r31 = r10 + r7;
      r11 = r21;
      if (r11) {
        r7 = !r29;
        if (r29) {
          r7 = !r8;
        }
        if (!(r7)) {
          r7 = r20;
        }
        if (!(r7)) {
          r7 = r6;
        }
        r11 = r7;
      }
      if (!(r20)) {
        r20 = r6;
      }
      r23 = r18[7];
      r8 = r23.jsxs;
      r19 = r18[4];
      r7 = r19.View;
      r10 = "none";
      if (r27) {
        r10 = "auto";
      }
      r6 = {pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, style: null, children: null};
      r6.pointerEvents = r10;
      r3 = !r27;
      r6.accessibilityElementsHidden = r3;
      r10 = "no-hide-descendants";
      if (r27) {
        r10 = "auto";
      }
      r6.importantForAccessibility = r10;
      r25 = r18[9];
      r13 = r25.layer;
      r10 = [];
      r10[0] = r13;
      r13 = {top: null, bottom: null, backgroundColor: null};
      r13.top = r31;
      r30 = r30.bottom;
      r13.bottom = r30;
      r30 = r28.background;
      r13.backgroundColor = r30;
      r10[1] = r13;
      r13 = !r27;
      if (!(r27)) {
        r13 = r25.hidden;
      }
      r10[2] = r13;
      r6.style = r10;
      r10 = null;
      if (r21) {
        r10 = null;
        if (r29) {
          r13 = r23.jsx;
          r9 = r9[18];
          r9 = Reflect.apply(r12, r1, [r9]);
          r12 = r9.AdaptiveWebView;
          r9 = {ref: null, enabled: null, previewSource: null, source: null, originWhitelist: null, javaScriptEnabled: true, domStorageEnabled: true, setSupportMultipleWindows: false, injectedJavaScriptBeforeContentLoaded: null, onMessage: null, onLoadEnd: null, onError: null, onHttpError: null, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, style: null};
          r9.ref = r22;
          r9.enabled = r21;
          r9.previewSource = r17;
          r9.source = r16;
          r16 = ["*"];
          r9.originWhitelist = r16;
          r9.injectedJavaScriptBeforeContentLoaded = r15;
          r15 = make29807(r24);
          r9.onMessage = r15;
          r15 = make29808(r24);
          r9.onLoadEnd = r15;
          r15 = make29809(r24);
          r9.onError = r15;
          r15 = make29810(r24);
          r9.onHttpError = r15;
          r15 = r25.web;
          r9.style = r15;
          r10 = Reflect.apply(r13, r1, [r12, r9, r14]);
        }
      }
      r9 = [];
      r9[0] = r10;
      r10 = null;
      if (r11) {
        r13 = r23.jsx;
        r12 = r19.View;
        r11 = {style: null, children: null};
        r15 = r25.cover;
        r14 = [];
        r14[0] = r15;
        r15 = {backgroundColor: null};
        r16 = r28.background;
        r15.backgroundColor = r16;
        r14[1] = r15;
        r11.style = r14;
        r16 = r23.jsxs;
        r15 = r19.View;
        r14 = {style: null, children: null};
        r17 = r25.center;
        r14.style = r17;
        r21 = null;
        if (!(r20)) {
          r27 = r23.jsx;
          r17 = r18[6];
          r22 = r17.default;
          r17 = {color: null};
          r30 = r28.textMuted;
          r17.color = r30;
          r21 = Reflect.apply(r27, r1, [r22, r17]);
        }
        r17 = [];
        r17[0] = r21;
        r27 = r23.jsx;
        r22 = r18[5];
        r21 = r22.default;
        r18 = r25.centerTitle;
        r30 = [];
        r30[0] = r18;
        if (!(r20)) {
          r32 = r28.text;
        } else {
          r32 = r28.error;
        }
        r18 = {style: null, children: null};
        r31 = {color: null};
        r31.color = r32;
        r30[1] = r31;
        r18.style = r30;
        if (!(r20)) {
          if (!(r29)) {
            r29 = "hostWeb.chatWaitingPort";
            r29 = Reflect.apply(r26, r1, [r29]);
          } else {
            r30 = "hostWeb.chatLoading";
            r29 = Reflect.apply(r26, r1, [r30]);
          }
        } else {
          r30 = "hostWeb.chatFailed";
          r29 = Reflect.apply(r26, r1, [r30]);
        }
        r18.children = r29;
        r18 = Reflect.apply(r27, r1, [r21, r18]);
        r17[1] = r18;
        r18 = null;
        if (r20) {
          r21 = r23.jsx;
          r20 = r19.Pressable;
          r19 = {style: null, accessibilityRole: "button", onPress: null, children: null};
          r29 = r25.action;
          r27 = [];
          r27[0] = r29;
          r29 = {backgroundColor: null};
          r30 = r28.surface;
          r29.backgroundColor = r30;
          r27[1] = r29;
          r19.style = r27;
          r24 = make29811(r24);
          r19.onPress = r24;
          r24 = r23.jsx;
          r23 = r22.default;
          r22 = {style: null, children: null};
          r27 = r25.actionText;
          r25 = [];
          r25[0] = r27;
          r27 = {color: null};
          r28 = r28.text;
          r27.color = r28;
          r25[1] = r27;
          r22.style = r25;
          r25 = "hostWeb.chatRetry";
          r25 = Reflect.apply(r26, r1, [r25]);
          r22.children = r25;
          r22 = Reflect.apply(r24, r1, [r23, r22]);
          r19.children = r22;
          r18 = Reflect.apply(r21, r1, [r20, r19]);
        }
        r17[2] = r18;
        r14.children = r17;
        r14 = Reflect.apply(r16, r1, [r15, r14]);
        r11.children = r14;
        r10 = Reflect.apply(r13, r1, [r12, r11]);
      }
      r9[1] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F29795
  function make29795(env) {
    return H.capture(function fn29795() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[13];
      r3 = r2.current;
      if (r3) {
        r2 = r1[14];
        r4 = r2.current;
        if (!(r4 === r3)) {
          r2.current = r3;
          r1 = r1[11];
          r2 = r1.current;
          r0 = null;
          if (!(r2 == r0)) {
            r1 = r2.reload;
            r1 = Reflect.apply(r1, r2, []);
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29796
  function make29796(env) {
    return H.capture(function fn29796() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_subscribePreview = value4.subscribePreview;
      const value5 = env[3];
      return get_subscribePreview(value5);
    }, env);
  }

  // F29797
  function make29797(env) {
    return H.capture(function fn29797() {
      return make35548(env);
    }, env);
  }

  // F29798
  function make29798(env) {
    return H.capture(function fn29798() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[13];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.embedBootScript;
      r2 = r1[1];
      r5 = Reflect.apply(r3, r0, [r2]);
      r2 = r1[2];
      r6 = "false";
      r1 = "dark";
      if (!(!(r2 === r1))) {
        r6 = "true";
      }
      r1 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ";";
      r2 = "var dark=";
      r2 = Reflect.apply(r4, r2, [r6, r3]);
      r3 = ["(function(){"];
      r3[1] = r2;
      r2 = "function paint(){";
      r3[2] = r2;
      r2 = "var root=document.documentElement;if(!root)return false;";
      r3[3] = r2;
      r2 = "root.style.colorScheme=dark?\"dark\":\"light\";";
      r3[4] = r2;
      r2 = "var body=document.body;if(!body)return false;";
      r3[5] = r2;
      r2 = "if(dark)body.setAttribute(\"data-ds-dark-theme\",\"\");else body.removeAttribute(\"data-ds-dark-theme\");";
      r3[6] = r2;
      r2 = "return true;";
      r3[7] = r2;
      r2 = "}";
      r3[8] = r2;
      r2 = "if(!paint())document.addEventListener(\"DOMContentLoaded\",paint);";
      r3[9] = r2;
      r2 = "})();";
      r3[10] = r2;
      r2 = "true;";
      r3[11] = r2;
      r2 = r3.join;
      r4 = "\n";
      r3 = Reflect.apply(r2, r3, [r4]);
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "";
      r1 = Reflect.apply(r2, r1, [r5, r4, r3]);
      return r1;
    }, env);
  }

  // F29799
  function make29799(env) {
    return H.capture(function fn29799() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[16];
            if (!r2) { block = 17; continue; }
            r2 = r3[0];
            if (r2) { block = 75; continue; }
          case 17:
            r2 = r3[5];
            r1 = null;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            r2 = r3[6];
            r1 = false;
            r2 = Reflect.apply(r2, r0, [r1]);
            r2 = r3[7];
            r2 = Reflect.apply(r2, r0, [r1]);
            r2 = r3[10];
            r2 = Reflect.apply(r2, r0, [r1]);
            r4 = r3[14];
            r2 = "";
            r4.current = r2;
            return r0;
          case 75:
            r2 = H.scope(env);
            r0 = true;
            r2[0] = r0;
            r4 = r3[5];
            r1 = null;
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1]);
            r4 = r3[6];
            r1 = false;
            r4 = Reflect.apply(r4, r0, [r1]);
            r3 = r3[7];
            r3 = Reflect.apply(r3, r0, [r1]);
            r3 = env.p;
            r3 = r3[2];
            r4 = r3.default;
            r3 = make35549(r2);
            r3 = Reflect.apply(r4, r0, [r3]);
            r5 = Reflect.apply(r3, r0, []);
            r4 = r5.then;
            r3 = make35550(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.catch;
            r3 = make35551(r2);
            r3 = Reflect.apply(r4, r5, [r3]);
            r2 = make35552(r2);
            return r2;
        }
      }
    }, env);
  }

  // F29800
  function make29800(env) {
    return H.capture(function fn29800(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.mode;
      r2 = "webapp";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.port;
        r2 = r2[4];
        r2 = r2.port;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F29801
  function make29801(env) {
    return H.capture(function fn29801() {
      const value = env[10];
      value(false);
      const value2 = env[14];
      value2.current = "";
      return void 0;
    }, env);
  }

  // F29802
  function make29802(env) {
    return H.capture(function fn29802() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[20];
      r1 = void 0;
      if (!(r3)) {
        return r1;
      }
      r3 = r2[5];
      r0 = null;
      r3 = Reflect.apply(r3, r1, [r0]);
      r2 = r2[6];
      r0 = true;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F29803
  function make29803(env) {
    return H.capture(function fn29803() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[16];
            if (!r3) { block = 24; continue; }
            r3 = r2[19];
            if (!r3) { block = 24; continue; }
            r3 = r2[9];
            if (r3) { block = 28; continue; }
          case 24:
            r0 = void 0;
            return r0;
          case 28:
            r7 = r2[1];
            r3 = r2[12];
            r4 = r3.current;
            if (r7 === r4) { block = 283; continue; }
            r3.current = r7;
            r3 = r2[7];
            r1 = false;
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
            r2 = r2[11];
            r4 = r2.current;
            r1 = null;
            if (r4 == r1) { block = 281; continue; }
            r3 = r4.injectJavaScript;
            r6 = r7.replace;
            r5 = "";
            r2 = new RegExp("[<>&\"']", "g");
            r6 = Reflect.apply(r6, r7, [r2, r5]);
            r2 = globalThis;
            r5 = H.globalValue("JSON");
            r2 = r5.stringify;
            r5 = Reflect.apply(r2, r5, [r6]);
            r2 = "var g=globalThis,t=";
            r5 = r2 + r5;
            r6 = ["(function(){try{"];
            r2 = ",until=Date.now()+90000;";
            r2 = r5 + r2;
            r6[1] = r2;
            r2 = "if(g.__DSH_CHAT_EMBED_RETRY__){clearTimeout(g.__DSH_CHAT_EMBED_RETRY__);g.__DSH_CHAT_EMBED_RETRY__=0;}";
            r6[2] = r2;
            r2 = "function run(){";
            r6[3] = r2;
            r2 = "var f=g.__DSH_CHAT_EMBED_OPEN__;";
            r6[4] = r2;
            r2 = "if(typeof f===\"function\"){try{f(t);}catch(e){}return;}";
            r6[5] = r2;
            r2 = "if(Date.now()<until)g.__DSH_CHAT_EMBED_RETRY__=setTimeout(run,250);";
            r6[6] = r2;
            r2 = "}";
            r6[7] = r2;
            r2 = "run();";
            r6[8] = r2;
            r2 = "}catch(e){}})();";
            r6[9] = r2;
            r2 = "true;";
            r6[10] = r2;
            r5 = r6.join;
            r2 = "\n";
            r2 = Reflect.apply(r5, r6, [r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 281:
            return r0;
          case 283:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29804
  function make29804(env) {
    return H.capture(function fn29804() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[16];
            if (!r2) { block = 24; continue; }
            r2 = r1[19];
            if (!r2) { block = 24; continue; }
            r2 = r1[9];
            if (r2) { block = 28; continue; }
          case 24:
            r0 = void 0;
            return r0;
          case 28:
            r2 = r1[11];
            r3 = r2.current;
            r0 = null;
            if (r3 == r0) { block = 238; continue; }
            r2 = r3.injectJavaScript;
            r4 = r1[2];
            r6 = "false";
            r1 = "dark";
            if (!(r4 === r1)) { block = 74; continue; }
            r6 = "true";
          case 74:
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r4 = ";";
            r1 = "var dark=";
            r1 = Reflect.apply(r5, r1, [r6, r4]);
            r5 = ["(function(){"];
            r5[1] = r1;
            r1 = "function paint(){";
            r5[2] = r1;
            r1 = "var root=document.documentElement;if(!root)return false;";
            r5[3] = r1;
            r1 = "root.style.colorScheme=dark?\"dark\":\"light\";";
            r5[4] = r1;
            r1 = "var body=document.body;if(!body)return false;";
            r5[5] = r1;
            r1 = "if(dark)body.setAttribute(\"data-ds-dark-theme\",\"\");else body.removeAttribute(\"data-ds-dark-theme\");";
            r5[6] = r1;
            r1 = "return true;";
            r5[7] = r1;
            r1 = "}";
            r5[8] = r1;
            r1 = "if(!paint())document.addEventListener(\"DOMContentLoaded\",paint);";
            r5[9] = r1;
            r1 = "})();";
            r5[10] = r1;
            r1 = "true;";
            r5[11] = r1;
            r4 = r5.join;
            r1 = "\n";
            r1 = Reflect.apply(r4, r5, [r1]);
            r1 = Reflect.apply(r2, r3, [r1]);
          case 238:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29805
  function make29805(env) {
    return H.capture(function fn29805(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r4 = void 0;
              r2 = r1[18];
              r2 = r2.current;
              if (r2) { block = 21; continue; }
              return r0;
            case 21:
              handler = -1;
              r7 = arg1;
              r5 = r7.includes;
              r3 = env.p;
              r6 = r3[0];
              r2 = r3[1];
              r2 = r2[15];
              r2 = Reflect.apply(r6, r0, [r2]);
              r2 = r2.PREVIEW_DOC_PROBE_KIND;
              r2 = Reflect.apply(r5, r7, [r2]);
              if (r2) { block = 162; continue; }
              handler = 158;
              r2 = globalThis;
              r6 = H.globalValue("JSON");
              r5 = r6.parse;
              r4 = Reflect.apply(r5, r6, [r7]);
              handler = -1;
              r5 = r4;
              if (!r5) { block = 156; continue; }
              r5 = r4;
              if (!(typeof r5 === "object")) { block = 156; continue; }
              r5 = r4.kind;
              r3 = r3[8];
              if (!(r5 === r3)) { block = 154; continue; }
              r3 = r1[7];
              r5 = H.globalValue("Boolean");
              r2 = r1[1];
              r2 = Reflect.apply(r5, r0, [r2]);
              if (!r2) { block = 147; continue; }
              r5 = r4.located;
              r4 = true;
              r2 = r5 !== r4;
            case 147:
              handler = -1;
              r2 = Reflect.apply(r3, r0, [r2]);
              return r0;
            case 154:
              handler = -1;
              return r0;
            case 156:
              handler = -1;
              return r0;
            case 158:
              handler = -1;
              r2 = caught;
              return r0;
            case 162:
              handler = -1;
              r1 = r1[15];
              r1 = Reflect.apply(r1, r0, []);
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

  // F29806
  function make29806(env) {
    return H.capture(function fn29806() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[19];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = {uri: null};
      r1.uri = r2;
      return r1;
    }, env);
  }

  // F29807 · onMessage
  function make29807(env) {
    return H.capture(function onMessage(arg1) {
      const value = env[21];
      const get_nativeEvent = arg1.nativeEvent;
      const get_data = get_nativeEvent.data;
      return value(get_data);
    }, env);
  }

  // F29808 · onLoadEnd
  function make29808(env) {
    return H.capture(function onLoadEnd() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[10];
      r1 = true;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[11];
      r4 = r2.current;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.injectJavaScript;
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[15];
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.previewDocProbeScript;
        r2 = Reflect.apply(r2, r0, []);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F29809 · onError
  function make29809(env) {
    return H.capture(function onError() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[18];
      r3 = r3.current;
      if (r3) {
        r2 = r2[6];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29810 · onHttpError
  function make29810(env) {
    return H.capture(function onHttpError() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[18];
      r3 = r3.current;
      if (r3) {
        r2 = r2[6];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29811 · onPress
  function make29811(env) {
    return H.capture(function onPress() {
      const value = env[7];
      value(false);
      const value2 = env[8];
      const value3 = make35553(void 0);
      value2(value3);
      return void 0;
    }, env);
  }

  // F35548
  function make35548(env) {
    return H.capture(function fn35548() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[0];
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.session;
      }
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  // F35549
  function make35549(env) {
    return H.capture(function fn35549() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37956(scope));
    }, env);
  }

  // F35550
  function make35550(env) {
    return H.capture(function fn35550(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r0 = r2[0];
            if (!r0) { block = 16; continue; }
            r3 = arg1;
            if (r3) { block = 20; continue; }
          case 16:
            r0 = void 0;
            return r0;
          case 20:
            r2 = env.p;
            r4 = r2[6];
            r1 = false;
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1]);
            r2 = r2[5];
            r2 = Reflect.apply(r2, r0, [r3]);
            return r0;
        }
      }
    }, env);
  }

  // F35551
  function make35551(env) {
    return H.capture(function fn35551() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      r1 = void 0;
      if (!(r0)) {
        return r1;
      }
      r2 = env.p;
      r2 = r2[6];
      r0 = true;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F35552
  function make35552(env) {
    return H.capture(function fn35552() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35553
  function make35553(env) {
    return H.capture(function fn35553(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F37956 · ?anon_0_
  function make37956(env) {
    return H.capture(function fn37956() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 711; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 674; continue; }
              handler = 663;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 556; continue; }
              r5 = 1;
              if (r5 === r7) { block = 330; continue; }
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 302; continue; }
              r7 = r1[1];
              r8 = r7.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.isPreviewForSource;
              r7 = r7.p;
              r7 = r7[17];
              r7 = Reflect.apply(r8, r9, [r7]);
              if (!r7) { block = 195; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.getPreviewSnapshot;
              r8 = Reflect.apply(r8, r9, []);
              r9 = r8.ports;
              r8 = r9.some;
              r7 = make38781(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 226; continue; }
            case 195:
              handler = 663;
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r14 = "host-web-port-unavailable";
              r15 = r8;
              r7 = Reflect.construct(r9, [r14]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 226:
              handler = 663;
              r9 = r1[0];
              r7 = r1[1];
              r8 = {port: null, token: null, api: null};
              r10 = r9[0];
              r10 = r10.port;
              r8.port = r10;
              r9 = r9[0];
              r9 = r9.token;
              r8.token = r9;
              r7 = r7.p;
              r7 = r7[0];
              r8.api = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 302:
              handler = 663;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 321:
              handler = 663;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 330:
              handler = 663;
              if (r3 === r5) { block = 547; continue; }
              if (r3 === r4) { block = 528; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r8 = r8[0];
              if (r8) { block = 378; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              return r8;
            case 378:
              handler = 663;
              r7 = r7[0];
              r8 = r7.status;
              r7 = "ready";
              if (!(r8 === r7)) { block = 497; continue; }
              r11 = r1[0];
              r7 = r1[1];
              r8 = r7.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.mountPreviewPort;
              r8 = {scheme: "http", host: "127.0.0.1", port: null, path: "/", mode: "webapp"};
              r11 = r11[0];
              r11 = r11.port;
              r8.port = r11;
              r7 = r7.p;
              r7 = r7[17];
              r7 = Reflect.apply(r9, r10, [r8, r10, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 497:
              handler = 663;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r14 = "host-web-unavailable";
              r15 = r7;
              r5 = Reflect.construct(r8, [r14]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 528:
              handler = 663;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 547:
              handler = 663;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 556:
              handler = 663;
              r5 = 1;
              if (r3 === r5) { block = 654; continue; }
              if (r3 === r4) { block = 635; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r8.hostWeb;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 635:
              handler = 663;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 654:
              handler = 663;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 663:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 674:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 709; continue; }
              if (r3 === r4) { block = 697; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 697:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 709:
              handler = -1;
              throw r0;
            case 711:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38781
  function make38781(env) {
    return H.capture(function fn38781(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.mode;
      r2 = "webapp";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.port;
        r2 = r2[0];
        r2 = r2.port;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2948(void 0);
};
