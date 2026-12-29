// Metro 1725 · RetryableImage
module.exports = function(H) {
  // F1726
  function make1726(env) {
    return H.capture(function module1725(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_ImageUnavailable = make11925(scope);
      scope[13] = fn_ImageUnavailable;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ImageUnavailable = fn_ImageUnavailable;
      exports.default = make11924(scope);
      exports.retryImageUri = make11923(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[4];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[5] = value13;
      const value14 = dependencies[6];
      const imported9 = metroRequire(value14);
      scope[6] = imported9;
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
      scope[9] = 700;
      const get_45 = 0.45;
      scope[10] = get_45;
      scope[11] = 120;
      scope[12] = 180;
      const get_StyleSheet = imported9.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {hiddenUntilSize: null, frame: null, overlay: null, center: null, skeleton: null, unavailable: null, unavailableCompact: null, unavailableText: null, retry: null, retryText: null};
      const value20 = {opacity: 0};
      value19.hiddenUntilSize = value20;
      const value21 = {alignSelf: "flex-start", overflow: "hidden", alignItems: "center", justifyContent: "center"};
      value19.frame = value21;
      const value22 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0};
      value19.overlay = value22;
      const value23 = {alignItems: "center", justifyContent: "center"};
      value19.center = value23;
      const value24 = {borderRadius: 10};
      value19.skeleton = value24;
      const value25 = {borderRadius: 10, borderWidth: null, alignItems: "center", justifyContent: "center", paddingHorizontal: 10, paddingVertical: 8, gap: 6};
      const get_StyleSheet2 = imported9.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value25.borderWidth = get_hairlineWidth;
      value19.unavailable = value25;
      const value26 = {paddingHorizontal: 0, paddingVertical: 0};
      value19.unavailableCompact = value26;
      const value27 = {fontSize: 12, lineHeight: 17, textAlign: "center"};
      value19.unavailableText = value27;
      const value28 = {borderRadius: 14, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 14, paddingVertical: 4};
      const get_StyleSheet3 = imported9.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value28.borderWidth = get_hairlineWidth2;
      value19.retry = value28;
      const value29 = {fontSize: 13, lineHeight: 18, fontWeight: "500"};
      value19.retryText = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[14] = value30;
      return void 0;
    }, env);
  }

  // F11923 · retryImageUri
  function make11923(env) {
    return H.capture(function retryImageUri(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r6 = arg2;
      r0 = 0;
      if (!(r6 <= r0)) {
        r3 = new RegExp("^https?:\\/\\/", "i");
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r1]);
        if (r2) {
          r2 = r1.includes;
          r3 = "?";
          r2 = Reflect.apply(r2, r1, [r3]);
          r5 = r3;
          if (r2) {
            r5 = "&";
          }
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r8 = "_retry=";
          r11 = "";
          r10 = r1;
          r9 = r5;
          r7 = r6;
          r2 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F11924 · RetryableImage
  function make11924(env) {
    return H.capture(function RetryableImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = H.scope(env);
            r6 = arg1;
            r9 = r6.uri;
            r18[0] = r9;
            r21 = r6.phase;
            r1 = void 0;
            if (!(r21 === r1)) { block = 32; continue; }
            r21 = "fetching";
          case 32:
            r18[1] = r21;
            r24 = r6.retrying;
            if (!(r24 === r1)) { block = 48; continue; }
            r24 = false;
          case 48:
            r33 = r6.style;
            r23 = r6.containerStyle;
            r31 = r6.resizeMode;
            if (!(r31 === r1)) { block = 73; continue; }
            r31 = "contain";
          case 73:
            r16 = r6.accessibilityLabel;
            r28 = r6.onPress;
            r7 = r6.onSize;
            r18[2] = r7;
            r12 = r6.downsample;
            if (!(r12 === r1)) { block = 105; continue; }
            r12 = true;
          case 105:
            r18[3] = r12;
            r29 = r6.hideUntilSize;
            if (!(r29 === r1)) { block = 121; continue; }
            r29 = false;
          case 121:
            r32 = r6.compact;
            if (!(r32 === r1)) { block = 133; continue; }
            r32 = false;
          case 133:
            r14 = env;
            r19 = r6.overlayStyle;
            r18[4] = r1;
            r18[5] = r1;
            r18[6] = r1;
            r18[7] = r1;
            r18[8] = r1;
            r18[9] = r1;
            r18[10] = r1;
            r18[11] = r1;
            r18[12] = r1;
            r18[13] = r1;
            r18[14] = r1;
            r18[15] = r1;
            r18[16] = r1;
            r18[17] = r1;
            r18[18] = r1;
            r18[19] = r1;
            r18[20] = r1;
            r18[21] = r1;
            r18[22] = r1;
            r18[23] = r1;
            r18[24] = r1;
            r26 = r14[0];
            r8 = r14[1];
            r6 = r8[9];
            r6 = Reflect.apply(r26, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r20 = r6.colors;
            r6 = r8[10];
            r6 = Reflect.apply(r26, r1, [r6]);
            r6 = r6.useReduceMotionPreference;
            r6 = Reflect.apply(r6, r1, []);
            r3 = false;
            r5 = r6 === r3;
            r18[4] = r5;
            r6 = r8[11];
            r6 = Reflect.apply(r26, r1, [r6]);
            r6 = r6.useRetryFeedback;
            r6 = Reflect.apply(r6, r1, [r9]);
            r17 = r6.pending;
            r7 = r6.begin;
            r18[5] = r7;
            r6 = r6.finish;
            r18[6] = r6;
            r25 = r14[5];
            r6 = r25.useState;
            r0 = 0;
            r7 = Reflect.apply(r6, r1, [r0]);
            r11 = r7;
            r6 = H.begin(r11);
            r7 = r11;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r10 = r6;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 375; continue; }
            r10 = r7;
          case 375:
            r18[7] = r10;
            r7 = void 0;
            if (r2) { block = 409; continue; }
            step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
            r13 = r6;
            r4 = r13 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 409; continue; }
            r7 = r11;
            r2 = r4;
          case 409:
            r18[8] = r7;
            if (r2) { block = 419; continue; }
            H.close(r6, false);
          case 419:
            r6 = r25.useState;
            r6 = Reflect.apply(r6, r1, [r3]);
            r13 = r6;
            r7 = H.begin(r13);
            r6 = r13;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r6 = r7;
            r2 = r6 === r1;
            r6 = void 0;
            if (r2) { block = 457; continue; }
            r6 = r11;
          case 457:
            r18[9] = r6;
            r11 = void 0;
            if (r2) { block = 491; continue; }
            step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
            r15 = r7;
            r4 = r15 === r1;
            r11 = void 0;
            r2 = r4;
            if (r4) { block = 491; continue; }
            r11 = r13;
            r2 = r4;
          case 491:
            r18[10] = r11;
            if (r2) { block = 501; continue; }
            H.close(r7, false);
          case 501:
            r7 = r25.useState;
            r11 = Reflect.apply(r7, r1, [r3]);
            r15 = r11;
            r7 = H.begin(r15);
            r11 = r15;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r13 = r7;
            r2 = r13 === r1;
            r13 = void 0;
            if (r2) { block = 539; continue; }
            r13 = r11;
          case 539:
            r18[11] = r13;
            r11 = void 0;
            if (r2) { block = 573; continue; }
            step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
            r22 = r7;
            r4 = r22 === r1;
            r11 = void 0;
            r2 = r4;
            if (r4) { block = 573; continue; }
            r11 = r15;
            r2 = r4;
          case 573:
            r18[12] = r11;
            if (r2) { block = 583; continue; }
            H.close(r7, false);
          case 583:
            r7 = r25.useRef;
            r7 = Reflect.apply(r7, r1, [r3]);
            r18[13] = r7;
            r7 = r25.useState;
            r11 = Reflect.apply(r7, r1, [r3]);
            r22 = r11;
            r7 = H.begin(r22);
            r11 = r22;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r15 = r7;
            r2 = r15 === r1;
            r15 = void 0;
            if (r2) { block = 635; continue; }
            r15 = r11;
          case 635:
            r18[14] = r15;
            r11 = void 0;
            if (r2) { block = 669; continue; }
            step = H.next(r7); if (step) { r22 = step.value; } else { r7 = r22 = void 0; };
            r27 = r7;
            r4 = r27 === r1;
            r11 = void 0;
            r2 = r4;
            if (r4) { block = 669; continue; }
            r11 = r22;
            r2 = r4;
          case 669:
            r18[15] = r11;
            if (r2) { block = 679; continue; }
            H.close(r7, false);
          case 679:
            r7 = r25.useState;
            r11 = Reflect.apply(r7, r1, [r3]);
            r27 = r11;
            r7 = H.begin(r27);
            r11 = r27;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r22 = r7;
            r3 = r22 === r1;
            r22 = void 0;
            if (r3) { block = 717; continue; }
            r22 = r11;
          case 717:
            r11 = void 0;
            if (r3) { block = 747; continue; }
            step = H.next(r7); if (step) { r27 = step.value; } else { r7 = r27 = void 0; };
            r30 = r7;
            r2 = r30 === r1;
            r11 = void 0;
            r3 = r2;
            if (r2) { block = 747; continue; }
            r11 = r27;
            r3 = r2;
          case 747:
            r18[16] = r11;
            if (r3) { block = 757; continue; }
            H.close(r7, false);
          case 757:
            r11 = r25.useState;
            r7 = "";
            r11 = Reflect.apply(r11, r1, [r7]);
            r27 = r11;
            r7 = H.begin(r27);
            r11 = r27;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r30 = r7;
            r3 = r30 === r1;
            r34 = void 0;
            if (r3) { block = 799; continue; }
            r34 = r11;
          case 799:
            r11 = void 0;
            if (r3) { block = 829; continue; }
            step = H.next(r7); if (step) { r27 = step.value; } else { r7 = r27 = void 0; };
            r30 = r7;
            r2 = r30 === r1;
            r11 = void 0;
            r3 = r2;
            if (r2) { block = 829; continue; }
            r11 = r27;
            r3 = r2;
          case 829:
            r18[17] = r11;
            if (r3) { block = 839; continue; }
            H.close(r7, false);
          case 839:
            r27 = r25.useRef;
            r11 = r14[6];
            r7 = r11.Animated;
            r7 = r7.Value;
            r30 = void 0;
            r0 = 1;
            r41 = r30;
            r40 = r0;
            r7 = Reflect.construct(r7, [r40]);
            r7 = H.isObject(r7) ? r7 : r30;
            r7 = Reflect.apply(r27, r1, [r7]);
            r27 = r7.current;
            r18[18] = r27;
            r30 = r25.useRef;
            r7 = r11.Animated;
            r7 = r7.Value;
            r35 = void 0;
            r41 = r35;
            r40 = r0;
            r7 = Reflect.construct(r7, [r40]);
            r7 = H.isObject(r7) ? r7 : r35;
            r7 = Reflect.apply(r30, r1, [r7]);
            r30 = r7.current;
            r18[19] = r30;
            r36 = r25.useLayoutEffect;
            r35 = [];
            r35[0] = r9;
            r35[1] = r27;
            r35[2] = r30;
            r7 = make23429(r18);
            r7 = Reflect.apply(r36, r1, [r7, r35]);
            r36 = r25.useMemo;
            r35 = [];
            r35[0] = r9;
            r7 = make23430(r18);
            r7 = Reflect.apply(r36, r1, [r7, r35]);
            r18[20] = r7;
            if (r17) { block = 1011; continue; }
            r17 = r24;
          case 1011:
            r18[21] = r17;
            r36 = r25.useEffect;
            r35 = [];
            r35[0] = r9;
            r35[1] = r10;
            r35[2] = r6;
            r35[3] = r7;
            r35[4] = r17;
            r24 = make23431(r18);
            r24 = Reflect.apply(r36, r1, [r24, r35]);
            r36 = r25.useEffect;
            r35 = [];
            r35[0] = r21;
            r35[1] = r5;
            r35[2] = r13;
            r35[3] = r30;
            r24 = make23432(r18);
            r24 = Reflect.apply(r36, r1, [r24, r35]);
            r36 = r25.useEffect;
            r35 = [];
            r35[0] = r5;
            r35[1] = r13;
            r35[2] = r15;
            r35[3] = r27;
            r24 = make23433(r18);
            r24 = Reflect.apply(r36, r1, [r24, r35]);
            r36 = r25.useCallback;
            r35 = [];
            r35[0] = r27;
            r24 = make23434(r18);
            r24 = Reflect.apply(r36, r1, [r24, r35]);
            r18[22] = r24;
            r8 = r8[13];
            r8 = Reflect.apply(r26, r1, [r8]);
            r8 = r8.useRemoteImageRetry;
            r41 = void 0;
            r40 = r9;
            r39 = r6;
            r38 = r10;
            r37 = r24;
            r8 = Reflect.apply(r8, r41, [r40, r39, r38, r37]);
            r26 = r25.useMemo;
            r24 = [];
            r24[0] = r9;
            r24[1] = r10;
            r9 = make23435(r18);
            r9 = Reflect.apply(r26, r1, [r9, r24]);
            r18[23] = r9;
            r26 = r25.useMemo;
            r24 = [];
            r24[0] = r9;
            r24[1] = r12;
            r12 = make23436(r18);
            r24 = Reflect.apply(r26, r1, [r12, r24]);
            r26 = globalThis;
            r12 = H.globalValue("Boolean");
            r12 = Reflect.apply(r12, r1, [r9]);
            if (!r12) { block = 1275; continue; }
            r26 = H.globalValue("Boolean");
            r12 = Reflect.apply(r26, r1, [r34]);
          case 1275:
            if (!r12) { block = 1282; continue; }
            r12 = r34 !== r9;
          case 1282:
            r18[24] = r12;
            r35 = r25.useEffect;
            r26 = [];
            r26[0] = r9;
            r25 = make23437(r18);
            r25 = Reflect.apply(r35, r1, [r25, r26]);
            if (!r6) { block = 1368; continue; }
            if (r8) { block = 1368; continue; }
            r8 = r14[8];
            r26 = r8.jsx;
            r25 = r14[13];
            r8 = {label: null, onRetry: null, style: null, compact: null};
            r8.label = r16;
            r35 = make23438(r18);
            r8.onRetry = r35;
            r8.style = r33;
            r8.compact = r32;
            r8 = Reflect.apply(r26, r1, [r25, r8]);
            return r8;
          case 1368:
            if (!r29) { block = 1374; continue; }
            r29 = !r7;
          case 1374:
            r26 = null;
            if (r6) { block = 1487; continue; }
            r6 = r14[8];
            r8 = r6.jsx;
            r6 = r14[2];
            r7 = r6.default;
            r6 = {source: null, style: null, resizeMode: null, resizeMethod: null, onLoad: null, onError: null, accessibilityLabel: null};
            r25 = {uri: null};
            r25.uri = r9;
            r6.source = r25;
            r25 = [];
            r25[0] = r33;
            if (!r29) { block = 1442; continue; }
            r32 = r14[14];
            r29 = r32.hiddenUntilSize;
          case 1442:
            r25[1] = r29;
            r6.style = r25;
            r6.resizeMode = r31;
            r6.resizeMethod = r24;
            r24 = make23439(r18);
            r6.onLoad = r24;
            r18 = make23440(r18);
            r6.onError = r18;
            r6.accessibilityLabel = r16;
            r26 = Reflect.apply(r8, r1, [r7, r6, r10]);
          case 1487:
            r18 = r14[8];
            r8 = r18.jsxs;
            r7 = r11.View;
            r6 = {style: null, children: null};
            r16 = r14[14];
            r24 = r16.frame;
            r10 = [];
            r10[0] = r24;
            r10[1] = r23;
            r6.style = r10;
            r10 = null;
            if (!r9) { block = 1601; continue; }
            r9 = r26;
            if (!r28) { block = 1598; continue; }
            r25 = r18.jsx;
            r24 = r11.Pressable;
            r29 = void 0;
            if (!r23) { block = 1570; continue; }
            r23 = r11.StyleSheet;
            r29 = r23.absoluteFill;
          case 1570:
            r23 = {style: null, onPress: null, accessibilityRole: "imagebutton", children: null};
            r23.style = r29;
            r23.onPress = r28;
            r23.children = r26;
            r9 = Reflect.apply(r25, r1, [r24, r23]);
          case 1598:
            r10 = r9;
          case 1601:
            r9 = [];
            r9[0] = r10;
            r10 = null;
            if (!r12) { block = 1734; continue; }
            r25 = r18.jsx;
            r24 = r11.View;
            r23 = {pointerEvents: "none", style: null, children: null};
            r26 = r11.StyleSheet;
            r26 = r26.absoluteFill;
            r23.style = r26;
            r29 = r18.jsx;
            r26 = r14[2];
            r28 = r26.default;
            r26 = {source: null, style: null, resizeMode: null};
            r32 = {uri: null};
            r32.uri = r34;
            r26.source = r32;
            r32 = r11.StyleSheet;
            r34 = r32.absoluteFill;
            r32 = [];
            r32[0] = r34;
            r32[1] = r33;
            r26.style = r32;
            r26.resizeMode = r31;
            r26 = Reflect.apply(r29, r1, [r28, r26]);
            r23.children = r26;
            r10 = Reflect.apply(r25, r1, [r24, r23]);
          case 1734:
            r9[1] = r10;
            r10 = null;
            if (!r15) { block = 1919; continue; }
            r10 = null;
            if (r22) { block = 1919; continue; }
            r10 = null;
            if (r12) { block = 1919; continue; }
            r24 = r18.jsx;
            r22 = r11.Animated;
            r23 = r22.View;
            r22 = {pointerEvents: "none", style: null, children: null};
            r26 = r16.overlay;
            r25 = [];
            r25[0] = r26;
            r25[1] = r19;
            r26 = {opacity: null};
            r26.opacity = r27;
            r25[2] = r26;
            r22.style = r25;
            r27 = r18.jsx;
            r25 = r11.Animated;
            r26 = r25.View;
            r25 = {style: null};
            r28 = r11.StyleSheet;
            r29 = r28.absoluteFill;
            r28 = [];
            r28[0] = r29;
            r29 = r16.skeleton;
            r28[1] = r29;
            r29 = {backgroundColor: null, opacity: null};
            r31 = r20.imageSkeleton;
            r29.backgroundColor = r31;
            r29.opacity = r30;
            r28[2] = r29;
            r25.style = r28;
            r25 = Reflect.apply(r27, r1, [r26, r25]);
            r22.children = r25;
            r10 = Reflect.apply(r24, r1, [r23, r22]);
          case 1919:
            r9[2] = r10;
            r10 = "queued";
            if (!(r21 === r10)) { block = 1939; continue; }
            r10 = null;
            if (!r17) { block = 2125; continue; }
          case 1939:
            r10 = null;
            if (!r15) { block = 2125; continue; }
            r10 = null;
            if (r13) { block = 2125; continue; }
            r10 = null;
            if (r12) { block = 2125; continue; }
            r13 = r18.jsx;
            r12 = r11.View;
            r11 = {pointerEvents: "none", style: null, children: null};
            r21 = r16.overlay;
            r15 = [];
            r15[0] = r21;
            r15[1] = r19;
            r16 = r16.center;
            r15[2] = r16;
            r11.style = r15;
            r16 = r18.jsx;
            r15 = r18.Fragment;
            r19 = r18.jsx;
            if (r17) { block = 2065; continue; }
            r17 = r14[3];
            r18 = r17.default;
            r17 = {color: null};
            r21 = r20.textMuted;
            r17.color = r21;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            block = 2099; continue;
          case 2065:
            r14 = r14[4];
            r18 = r14.default;
            r14 = {busy: true, size: 16, color: null};
            r20 = r20.textMuted;
            r14.color = r20;
            r17 = Reflect.apply(r19, r1, [r18, r14]);
          case 2099:
            r14 = {children: null};
            r14.children = r17;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            r11.children = r14;
            r10 = Reflect.apply(r13, r1, [r12, r11]);
          case 2125:
            r9[3] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r1, [r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F11925 · ImageUnavailable
  function make11925(env) {
    return H.capture(function ImageUnavailable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r10 = H.scope(null);
            r5 = arg1;
            r9 = r3[0];
            r8 = r3[1];
            r2 = r8[15];
            r1 = void 0;
            r2 = Reflect.apply(r9, r1, [r2]);
            r2 = r2.c;
            r0 = 52;
            r4 = Reflect.apply(r2, r1, [r0]);
            r12 = r5.label;
            r2 = r5.onRetry;
            r10[0] = r2;
            r14 = r5.style;
            r5 = r5.compact;
            r6 = false;
            if (r5 === r1) { block = 79; continue; }
            r6 = r5;
          case 79:
            r5 = r8[9];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r7 = r5.colors;
            r5 = r8[16];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.useT;
            r5 = Reflect.apply(r5, r1, []);
            r8 = r8[11];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.useRetryFeedback;
            r8 = Reflect.apply(r8, r1, [r12]);
            r9 = r8.pending;
            r15 = r8.begin;
            r10[1] = r15;
            r11 = r8.finish;
            r10[2] = r11;
            r13 = r8.cancel;
            r10[3] = r13;
            r8 = r4[0];
            if (!(r8 === r15)) { block = 213; continue; }
            r8 = r4[1];
            if (!(r8 === r13)) { block = 213; continue; }
            r8 = r4[2];
            if (!(r8 === r11)) { block = 213; continue; }
            r8 = r4[3];
            if (!(r8 === r2)) { block = 213; continue; }
            r8 = r4[4];
            block = 255; continue;
          case 213:
            r10 = make23441(r10);
            r0 = 0;
            r4[r0] = r15;
            r0 = 1;
            r4[r0] = r13;
            r0 = 2;
            r4[r0] = r11;
            r0 = 3;
            r4[r0] = r2;
            r0 = 4;
            r4[r0] = r10;
            r8 = r10;
          case 255:
            r11 = r4[5];
            r10 = r7.border;
            if (!(r11 === r10)) { block = 287; continue; }
            r11 = r4[6];
            r10 = r7.surface;
            if (!(r11 === r10)) { block = 287; continue; }
            r13 = r4[7];
            block = 345; continue;
          case 287:
            r10 = {backgroundColor: null, borderColor: null};
            r11 = r7.surface;
            r10.backgroundColor = r11;
            r11 = r7.border;
            r10.borderColor = r11;
            r11 = r7.border;
            r0 = 5;
            r4[r0] = r11;
            r11 = r7.surface;
            r0 = 6;
            r4[r0] = r11;
            r0 = 7;
            r4[r0] = r10;
            r13 = r10;
          case 345:
            r10 = r4[8];
            if (!(r10 === r14)) { block = 367; continue; }
            r10 = r4[9];
            if (!(r10 === r13)) { block = 367; continue; }
            r11 = r4[10];
            block = 417; continue;
          case 367:
            r10 = r3[14];
            r15 = r10.unavailable;
            r10 = [];
            r10[0] = r15;
            r10[1] = r13;
            r10[2] = r14;
            r0 = 8;
            r4[r0] = r14;
            r0 = 9;
            r4[r0] = r13;
            r0 = 10;
            r4[r0] = r10;
            r11 = r10;
          case 417:
            if (r6) { block = 1128; continue; }
            r10 = r4[33];
            r6 = r7.textMuted;
            if (!(r10 === r6)) { block = 442; continue; }
            r13 = r4[34];
            block = 501; continue;
          case 442:
            r6 = r3[14];
            r10 = r6.unavailableText;
            r6 = [];
            r6[0] = r10;
            r10 = {color: null};
            r14 = r7.textMuted;
            r10.color = r14;
            r6[1] = r10;
            r10 = r7.textMuted;
            r0 = 33;
            r4[r0] = r10;
            r0 = 34;
            r4[r0] = r6;
            r13 = r6;
          case 501:
            r6 = r4[35];
            if (!(r6 === r12)) { block = 523; continue; }
            r6 = r4[36];
            if (!(r6 === r5)) { block = 523; continue; }
            r10 = r4[37];
            block = 581; continue;
          case 523:
            if (r12) { block = 537; continue; }
            r6 = "chat.image.receiveFailedBare";
            r6 = Reflect.apply(r5, r1, [r6]);
            block = 557; continue;
          case 537:
            r15 = {label: null};
            r15.label = r12;
            r14 = "chat.image.receiveFailed";
            r6 = Reflect.apply(r5, r1, [r14, r15]);
          case 557:
            r0 = 35;
            r4[r0] = r12;
            r0 = 36;
            r4[r0] = r5;
            r0 = 37;
            r4[r0] = r6;
            r10 = r6;
          case 581:
            r6 = r4[38];
            if (!(r6 === r13)) { block = 603; continue; }
            r6 = r4[39];
            if (!(r6 === r10)) { block = 603; continue; }
            r14 = r4[40];
            block = 669; continue;
          case 603:
            r6 = r3[8];
            r16 = r6.jsx;
            r6 = r3[7];
            r15 = r6.default;
            r6 = {style: null, numberOfLines: 2, children: null};
            r6.style = r13;
            r6.children = r10;
            r6 = Reflect.apply(r16, r1, [r15, r6]);
            r0 = 38;
            r4[r0] = r13;
            r0 = 39;
            r4[r0] = r10;
            r0 = 40;
            r4[r0] = r6;
            r14 = r6;
          case 669:
            r10 = r4[41];
            r6 = r7.accent;
            if (!(r10 === r6)) { block = 736; continue; }
            r10 = r4[42];
            r6 = r7.border;
            if (!(r10 === r6)) { block = 736; continue; }
            r6 = r4[43];
            if (!(r6 === r2)) { block = 736; continue; }
            r6 = r4[44];
            if (!(r6 === r9)) { block = 736; continue; }
            r6 = r4[45];
            if (!(r6 === r8)) { block = 736; continue; }
            r6 = r4[46];
            if (!(r6 === r5)) { block = 736; continue; }
            r13 = r4[47];
            block = 1015; continue;
          case 736:
            r6 = null;
            if (!r2) { block = 953; continue; }
            r17 = r3[8];
            r16 = r17.jsx;
            r10 = r3[6];
            r15 = r10.TouchableOpacity;
            r10 = {onPress: null, disabled: null, accessibilityState: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r10.onPress = r8;
            r10.disabled = r9;
            r18 = {busy: null, disabled: null};
            r18.busy = r9;
            r18.disabled = r9;
            r10.accessibilityState = r18;
            r20 = r3[14];
            r19 = r20.retry;
            r18 = [];
            r18[0] = r19;
            r19 = {borderColor: null};
            r21 = r7.border;
            r19.borderColor = r21;
            r18[1] = r19;
            r10.style = r18;
            r18 = "chat.image.retryLoad";
            r18 = Reflect.apply(r5, r1, [r18]);
            r10.accessibilityLabel = r18;
            r19 = r17.jsx;
            r17 = r3[7];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r21 = r20.retryText;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r7.accent;
            r21.color = r22;
            r20[1] = r21;
            r17.style = r20;
            if (r9) { block = 924; continue; }
            r20 = "common.retry";
            r20 = Reflect.apply(r5, r1, [r20]);
            block = 933; continue;
          case 924:
            r21 = "common.retrying";
            r20 = Reflect.apply(r5, r1, [r21]);
          case 933:
            r17.children = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r10.children = r17;
            r6 = Reflect.apply(r16, r1, [r15, r10]);
          case 953:
            r10 = r7.accent;
            r0 = 41;
            r4[r0] = r10;
            r10 = r7.border;
            r0 = 42;
            r4[r0] = r10;
            r0 = 43;
            r4[r0] = r2;
            r0 = 44;
            r4[r0] = r9;
            r0 = 45;
            r4[r0] = r8;
            r0 = 46;
            r4[r0] = r5;
            r0 = 47;
            r4[r0] = r6;
            r13 = r6;
          case 1015:
            r6 = r4[48];
            if (!(r6 === r11)) { block = 1045; continue; }
            r6 = r4[49];
            if (!(r6 === r14)) { block = 1045; continue; }
            r6 = r4[50];
            if (!(r6 === r13)) { block = 1045; continue; }
            r6 = r4[51];
            block = 1126; continue;
          case 1045:
            r10 = r3[8];
            r16 = r10.jsxs;
            r10 = r3[6];
            r15 = r10.View;
            r10 = {style: null, children: null};
            r10.style = r11;
            r17 = [];
            r17[0] = r14;
            r17[1] = r13;
            r10.children = r17;
            r10 = Reflect.apply(r16, r1, [r15, r10]);
            r0 = 48;
            r4[r0] = r11;
            r0 = 49;
            r4[r0] = r14;
            r0 = 50;
            r4[r0] = r13;
            r0 = 51;
            r4[r0] = r10;
            r6 = r10;
          case 1126:
            return r6;
          case 1128:
            r10 = r4[11];
            r6 = r7.textMuted;
            if (!(r10 === r6)) { block = 1155; continue; }
            r6 = r4[12];
            if (!(r6 === r9)) { block = 1155; continue; }
            r10 = r4[13];
            block = 1231; continue;
          case 1155:
            r6 = r3[8];
            r14 = r6.jsx;
            r6 = r3[4];
            r13 = r6.default;
            r6 = {busy: null, size: 16, color: null};
            r6.busy = r9;
            r15 = r7.textMuted;
            r6.color = r15;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r7 = r7.textMuted;
            r0 = 11;
            r4[r0] = r7;
            r0 = 12;
            r4[r0] = r9;
            r0 = 13;
            r4[r0] = r6;
            r10 = r6;
          case 1231:
            if (r2) { block = 1376; continue; }
            r2 = r4[14];
            if (!(r2 === r11)) { block = 1251; continue; }
            r7 = r4[15];
            block = 1290; continue;
          case 1251:
            r2 = [];
            r2[0] = r11;
            r6 = r3[14];
            r6 = r6.unavailableCompact;
            r2[1] = r6;
            r0 = 14;
            r4[r0] = r11;
            r0 = 15;
            r4[r0] = r2;
            r7 = r2;
          case 1290:
            r2 = r4[16];
            if (!(r2 === r10)) { block = 1312; continue; }
            r2 = r4[17];
            if (!(r2 === r7)) { block = 1312; continue; }
            r2 = r4[18];
            block = 1374; continue;
          case 1312:
            r6 = r3[8];
            r14 = r6.jsx;
            r6 = r3[6];
            r13 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r7;
            r6.children = r10;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 16;
            r4[r0] = r10;
            r0 = 17;
            r4[r0] = r7;
            r0 = 18;
            r4[r0] = r6;
            r2 = r6;
          case 1374:
            return r2;
          case 1376:
            r2 = r4[19];
            if (!(r2 === r9)) { block = 1390; continue; }
            r7 = r4[20];
            block = 1421; continue;
          case 1390:
            r2 = {busy: null, disabled: null};
            r2.busy = r9;
            r2.disabled = r9;
            r0 = 19;
            r4[r0] = r9;
            r0 = 20;
            r4[r0] = r2;
            r7 = r2;
          case 1421:
            r2 = r4[21];
            if (!(r2 === r12)) { block = 1443; continue; }
            r2 = r4[22];
            if (!(r2 === r5)) { block = 1443; continue; }
            r6 = r4[23];
            block = 1512; continue;
          case 1443:
            r2 = "chat.image.retryLoad";
            r16 = Reflect.apply(r5, r1, [r2]);
            if (r12) { block = 1460; continue; }
            r2 = r16;
            block = 1488; continue;
          case 1460:
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r15 = r13.concat;
            r14 = " ";
            r13 = "";
            r2 = Reflect.apply(r15, r13, [r16, r14, r12]);
          case 1488:
            r0 = 21;
            r4[r0] = r12;
            r0 = 22;
            r4[r0] = r5;
            r0 = 23;
            r4[r0] = r2;
            r6 = r2;
          case 1512:
            r2 = r4[24];
            if (!(r2 === r11)) { block = 1526; continue; }
            r5 = r4[25];
            block = 1565; continue;
          case 1526:
            r2 = [];
            r2[0] = r11;
            r12 = r3[14];
            r12 = r12.unavailableCompact;
            r2[1] = r12;
            r0 = 24;
            r4[r0] = r11;
            r0 = 25;
            r4[r0] = r2;
            r5 = r2;
          case 1565:
            r2 = r4[26];
            if (!(r2 === r10)) { block = 1619; continue; }
            r2 = r4[27];
            if (!(r2 === r9)) { block = 1619; continue; }
            r2 = r4[28];
            if (!(r2 === r8)) { block = 1619; continue; }
            r2 = r4[29];
            if (!(r2 === r7)) { block = 1619; continue; }
            r2 = r4[30];
            if (!(r2 === r6)) { block = 1619; continue; }
            r2 = r4[31];
            if (!(r2 === r5)) { block = 1619; continue; }
            r2 = r4[32];
            block = 1729; continue;
          case 1619:
            r11 = r3[8];
            r12 = r11.jsx;
            r3 = r3[6];
            r11 = r3.Pressable;
            r3 = {onPress: null, disabled: null, accessibilityState: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r3.onPress = r8;
            r3.disabled = r9;
            r3.accessibilityState = r7;
            r3.accessibilityLabel = r6;
            r3.style = r5;
            r3.children = r10;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 26;
            r4[r0] = r10;
            r0 = 27;
            r4[r0] = r9;
            r0 = 28;
            r4[r0] = r8;
            r0 = 29;
            r4[r0] = r7;
            r0 = 30;
            r4[r0] = r6;
            r0 = 31;
            r4[r0] = r5;
            r0 = 32;
            r4[r0] = r3;
            r2 = r3;
          case 1729:
            return r2;
        }
      }
    }, env);
  }

  // F23429
  function make23429(env) {
    return H.capture(function fn23429() {
      const value = env[8];
      value(0);
      const value2 = env[10];
      value2(false);
      const value3 = env[13];
      value3.current = false;
      const value4 = env[12];
      value4(false);
      const value5 = env[15];
      value5(false);
      const value6 = env[16];
      value6(false);
      const value7 = env[18];
      const get_setValue = value7.setValue;
      Reflect.apply(get_setValue, value7, [1]);
      const value8 = env[19];
      const get_setValue2 = value8.setValue;
      Reflect.apply(get_setValue2, value8, [1]);
      return void 0;
    }, env);
  }

  // F23430
  function make23430(env) {
    return H.capture(function fn23430() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_wasImagePainted = value4.wasImagePainted;
      const value5 = env[0];
      return get_wasImagePainted(value5);
    }, env);
  }

  // F23431
  function make23431(env) {
    return H.capture(function fn23431() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = r4[15];
      r3 = r4[21];
      r2 = void 0;
      r6 = Reflect.apply(r5, r2, [r3]);
      if (!(r3)) {
        r3 = r4[9];
        if (r3) {
          r8 = new RegExp("^https?:\\/\\/", "i");
          r7 = r8.test;
          r6 = r4[0];
          r6 = Reflect.apply(r7, r8, [r6]);
          if (r6) {
            r6 = r4[7];
            r0 = 3;
            if (!(!(r6 < r0))) {
              r1 = true;
              r5 = Reflect.apply(r5, r2, [r1]);
            }
          }
        }
        if (!(r3)) {
          r3 = r4[20];
          if (!(r3)) {
            r3 = H.scope(env);
            r5 = globalThis;
            r5 = H.globalValue("setTimeout");
            r6 = env.p;
            r1 = r6[11];
            r4 = make32112(r4);
            r4 = Reflect.apply(r5, r2, [r4, r1]);
            r3[0] = r4;
            r3 = make32113(r3);
            return r3;
          }
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F23432
  function make23432(env) {
    return H.capture(function fn23432() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r4 = r2[1];
      r3 = "queued";
      if (!(r4 === r3)) {
        r3 = r2[11];
        if (!(r3)) {
          r1 = r2[4];
          if (r1) {
            r3 = H.scope(null);
            r13 = env.p;
            r9 = r13[6];
            r6 = r9.Animated;
            r5 = r6.loop;
            r8 = r9.Animated;
            r7 = r8.sequence;
            r11 = r9.Animated;
            r10 = r11.timing;
            r12 = r2[19];
            r4 = {toValue: null, duration: null, useNativeDriver: true};
            r1 = r13[10];
            r4.toValue = r1;
            r1 = r13[9];
            r4.duration = r1;
            r10 = Reflect.apply(r10, r11, [r12, r4]);
            r4 = [];
            r4[0] = r10;
            r11 = r9.Animated;
            r10 = r11.timing;
            r9 = {toValue: 1, duration: null, useNativeDriver: true};
            r9.duration = r1;
            r9 = Reflect.apply(r10, r11, [r12, r9]);
            r4[1] = r9;
            r4 = Reflect.apply(r7, r8, [r4]);
            r5 = Reflect.apply(r5, r6, [r4]);
            r3[0] = r5;
            r4 = r5.start;
            r4 = Reflect.apply(r4, r5, []);
            r3 = make32114(r3);
            return r3;
          }
        }
      }
      r3 = r2[19];
      r2 = r3.setValue;
      r0 = 1;
      r2 = Reflect.apply(r2, r3, [r0]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23433
  function make23433(env) {
    return H.capture(function fn23433() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[11];
            if (!r3) { block = 17; continue; }
            r3 = r4[14];
            if (r3) { block = 21; continue; }
          case 17:
            r1 = void 0;
            return r1;
          case 21:
            r1 = r4[4];
            if (r1) { block = 60; continue; }
            r5 = r4[18];
            r3 = r5.setValue;
            r0 = 0;
            r3 = Reflect.apply(r3, r5, [r0]);
            r3 = r4[16];
            r2 = true;
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r2]);
            return r1;
          case 60:
            r3 = H.scope(env);
            r9 = env.p;
            r5 = r9[6];
            r8 = r5.Animated;
            r7 = r8.timing;
            r6 = r4[18];
            r5 = {toValue: 0, duration: null, useNativeDriver: true};
            r1 = r9[12];
            r5.duration = r1;
            r6 = Reflect.apply(r7, r8, [r6, r5]);
            r3[0] = r6;
            r5 = r6.start;
            r4 = make32115(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3 = make32116(r3);
            return r3;
        }
      }
    }, env);
  }

  // F23434
  function make23434(env) {
    return H.capture(function fn23434() {
      const value = env[10];
      value(false);
      const value2 = env[13];
      value2.current = false;
      const value3 = env[12];
      value3(false);
      const value4 = env[15];
      value4(false);
      const value5 = env[16];
      value5(false);
      const value6 = env[18];
      const get_setValue = value6.setValue;
      Reflect.apply(get_setValue, value6, [1]);
      const value7 = env[8];
      const value8 = make32117(void 0);
      value7(value8);
      return void 0;
    }, env);
  }

  // F23435
  function make23435(env) {
    return H.capture(function fn23435() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r7 = r1[0];
      r6 = r1[7];
      r0 = 0;
      r1 = r7;
      if (!(r6 <= r0)) {
        r3 = new RegExp("^https?:\\/\\/", "i");
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r7]);
        r1 = r7;
        if (r2) {
          r2 = r7.includes;
          r3 = "?";
          r2 = Reflect.apply(r2, r7, [r3]);
          r5 = r3;
          if (r2) {
            r5 = "&";
          }
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r9 = "_retry=";
          r12 = "";
          r11 = r7;
          r10 = r5;
          r8 = r6;
          r1 = Reflect.apply(r4, r12, [r11, r10, r9, r8]);
        }
      }
      return r1;
    }, env);
  }

  // F23436
  function make23436(env) {
    return H.capture(function fn23436() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_imageDecodeResizeMethod = value4.imageDecodeResizeMethod;
      const value5 = env[23];
      const value6 = env[3];
      return get_imageDecodeResizeMethod(value5, value6);
    }, env);
  }

  // F23437
  function make23437(env) {
    return H.capture(function fn23437() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[23];
      if (!(r2)) {
        r2 = r1[17];
        r1 = "";
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23438 · onRetry
  function make23438(env) {
    return H.capture(function onRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r1 = r1[22];
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F23439 · onLoad
  function make23439(env) {
    return H.capture(function onLoad(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = r5[13];
      r2 = true;
      r4.current = r2;
      r4 = r5[12];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r5[6];
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[12];
      r4 = Reflect.apply(r6, r1, [r4]);
      r6 = r4.markImagePainted;
      r4 = r5[0];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r5[24];
      if (r4) {
        r6 = r5[18];
        r4 = r6.setValue;
        r0 = 0;
        r4 = Reflect.apply(r4, r6, [r0]);
        r4 = r5[16];
        r4 = Reflect.apply(r4, r1, [r2]);
      }
      r4 = arg1;
      r7 = r5[17];
      r6 = r5[23];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r4.nativeEvent;
      r2 = null;
      r3 = r6 == r2;
      r4 = void 0;
      if (!(r3)) {
        r4 = r6.source;
      }
      if (r4) {
        r6 = r4.width;
        r0 = 0;
        if (!(!(r6 > r0))) {
          r6 = r4.height;
          if (!(!(r6 > r0))) {
            r6 = r5[2];
            if (!(r6 == r2)) {
              r5 = r4.width;
              r4 = r4.height;
              r4 = Reflect.apply(r6, r1, [r5, r4]);
            }
          }
        }
      }
      return r1;
    }, env);
  }

  // F23440 · onError
  function make23440(env) {
    return H.capture(function onError() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_forgetImagePainted = value4.forgetImagePainted;
      const value5 = env[0];
      get_forgetImagePainted(value5);
      const value6 = env[10];
      value6(true);
      const value7 = env[6];
      value7(false);
      return void 0;
    }, env);
  }

  // F23441 · t2
  function make23441(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r2 = void 0;
              r3 = r1[0];
              if (!r3) { block = 25; continue; }
              r4 = r1[1];
              r4 = Reflect.apply(r4, r0, []);
              if (r4) { block = 27; continue; }
            case 25:
              handler = -1;
              return r0;
            case 27:
              handler = 81;
              r3 = Reflect.apply(r3, r0, []);
              r2 = r3;
              if (r3) { block = 47; continue; }
              r3 = r1[3];
              r3 = Reflect.apply(r3, r0, []);
              block = 79; continue;
            case 47:
              handler = 81;
              r4 = r2;
              r3 = r4.then;
              r2 = r1[3];
              r4 = Reflect.apply(r3, r4, [r2]);
              r3 = r4.catch;
              r2 = make32118(r1);
              r2 = Reflect.apply(r3, r4, [r2]);
            case 79:
              handler = 81;
              block = 94; continue;
            case 81:
              handler = -1;
              r2 = caught;
              r2 = r1[2];
              r1 = false;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 94:
              handler = -1;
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

  // F32112
  function make32112(env) {
    return H.capture(function fn32112() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[13];
      r3 = r3.current;
      if (!(r3)) {
        r2 = r2[15];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32113
  function make32113(env) {
    return H.capture(function fn32113() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F32114
  function make32114(env) {
    return H.capture(function fn32114() {
      const value = env[0];
      const get_stop = value.stop;
      Reflect.apply(get_stop, value, []);
      return void 0;
    }, env);
  }

  // F32115
  function make32115(env) {
    return H.capture(function fn32115(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r2 = r2.finished;
      if (r2) {
        r2 = env;
        r2 = r2[16];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32116
  function make32116(env) {
    return H.capture(function fn32116() {
      const value = env[0];
      const get_stop = value.stop;
      Reflect.apply(get_stop, value, []);
      return void 0;
    }, env);
  }

  // F32117
  function make32117(env) {
    return H.capture(function fn32117(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F32118
  function make32118(env) {
    return H.capture(function fn32118() {
      const value = env[2];
      return value(false);
    }, env);
  }

  return make1726(void 0);
};
