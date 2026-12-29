// Metro 2777 · DrawerAttentionArea
module.exports = function(H) {
  // F2778
  function make2778(env) {
    return H.capture(function module2777(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerAttentionArea = make18280(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make18281(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "DrawerAttentionContext", value2]);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[4];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      const value9 = dependencies[5];
      const imported5 = metroRequire(value9);
      scope[4] = imported5;
      const value10 = dependencies[3];
      const imported6 = metroRequire(value10);
      const get_default3 = imported6.default;
      const value11 = dependencies[6];
      const imported7 = metroRequire(value11);
      const value12 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value12;
      const value13 = dependencies[1];
      const imported8 = metroRequire(value13);
      const get_default4 = imported8.default;
      const value14 = dependencies[7];
      const imported9 = metroRequire(value14);
      const value15 = Reflect.apply(get_default4, imported8, [imported9]);
      const value16 = dependencies[8];
      const imported10 = metroRequire(value16);
      scope[6] = imported10;
      const get_default5 = value12.default;
      const get_createAnimatedComponent = get_default5.createAnimatedComponent;
      const get_default6 = value15.default;
      const value17 = Reflect.apply(get_createAnimatedComponent, get_default5, [get_default6]);
      scope[7] = value17;
      const value18 = {code: "(function DrawerAttentionAreaTsx1(){let[height,opacity]=this.__closure;return{height:height.value,opacity:opacity.value};})"};
      scope[8] = value18;
      const value19 = {code: "(function DrawerAttentionAreaTsx2(){let[rowsHeight]=this.__closure;return{height:rowsHeight.value};})"};
      scope[9] = value19;
      const get_default7 = value8.default;
      const get_memo = get_default7.memo;
      const fn_DrawerAttentionAreaInner = make18282(scope);
      const value20 = Reflect.apply(get_memo, get_default7, [fn_DrawerAttentionAreaInner]);
      scope[10] = value20;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {clip: null, rowsClip: null, attentionArea: null, attentionHeader: null, attentionHeaderTitle: null, sectionLabel: null, headerChevron: null, headerLegendToggle: null, headerFill: null, legendToggleWrap: null, attentionList: null, attentionItem: null, attentionDivider: null};
      const value22 = {overflow: "hidden"};
      value21.clip = value22;
      const value23 = {overflow: "hidden"};
      value21.rowsClip = value23;
      const value24 = {position: "relative", marginHorizontal: 2, marginBottom: null, paddingBottom: null, borderBottomWidth: null};
      const value25 = dependencies[17];
      const imported11 = metroRequire(value25);
      const get_ATTENTION_AREA_MARGIN = imported11.ATTENTION_AREA_MARGIN;
      value24.marginBottom = get_ATTENTION_AREA_MARGIN;
      const value26 = dependencies[17];
      const imported12 = metroRequire(value26);
      const get_ATTENTION_BOTTOM_PAD = imported12.ATTENTION_BOTTOM_PAD;
      value24.paddingBottom = get_ATTENTION_BOTTOM_PAD;
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value24.borderBottomWidth = get_hairlineWidth;
      value21.attentionArea = value24;
      const value27 = {flexDirection: "row", alignItems: "center", height: null, borderRadius: 8, paddingHorizontal: 2};
      const value28 = dependencies[17];
      const imported13 = metroRequire(value28);
      const get_ATTENTION_HEADER_HEIGHT = imported13.ATTENTION_HEADER_HEIGHT;
      value27.height = get_ATTENTION_HEADER_HEIGHT;
      value21.attentionHeader = value27;
      const value29 = {height: "100%", justifyContent: "center", paddingRight: 4};
      value21.attentionHeaderTitle = value29;
      const value30 = {fontSize: 14, lineHeight: 20};
      value21.sectionLabel = value30;
      const value31 = {height: "100%", justifyContent: "center", paddingHorizontal: 2, marginLeft: "auto"};
      value21.headerChevron = value31;
      const value32 = {height: "100%", justifyContent: "center", paddingHorizontal: 2};
      value21.headerLegendToggle = value32;
      const value33 = {flex: 1, height: "100%"};
      value21.headerFill = value33;
      const value34 = {position: "relative", height: "100%", zIndex: 1};
      value21.legendToggleWrap = value34;
      const value35 = {gap: 1};
      value21.attentionList = value35;
      const value36 = {position: "relative"};
      value21.attentionItem = value36;
      const value37 = {position: "absolute", top: -1, left: 28, right: 8, height: null};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value37.height = get_hairlineWidth2;
      value21.attentionDivider = value37;
      const value38 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[11] = value38;
      return void 0;
    }, env);
  }

  // F18280 · DrawerAttentionArea
  function make18280(env) {
    return H.capture(function DrawerAttentionArea(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = arg1;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[9];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[6];
        r7 = r6.jsx;
        r6 = r3[10];
        r3 = {};
        r10 = r3;
        r9 = r5;
        r8 = H.spread(r10, r9);
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18281 · get
  function make18281(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.DrawerAttentionContext;
    }, env);
  }

  // F18282 · DrawerAttentionAreaInner
  function make18282(env) {
    return H.capture(function DrawerAttentionAreaInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, step;
      r25 = env;
      r27 = H.scope(env);
      r11 = arg1;
      r54 = r11.palette;
      r27[0] = r54;
      r53 = r11.colors;
      r27[1] = r53;
      r10 = r11.activeSessionId;
      r27[2] = r10;
      r31 = r11.dragging;
      r23 = r11.nativeGesture;
      r10 = r11.reportBounds;
      r27[3] = r10;
      r14 = r11.onOpen;
      r3 = void 0;
      r27[4] = r3;
      r27[5] = r3;
      r27[6] = r3;
      r27[7] = r3;
      r27[8] = r3;
      r27[9] = r3;
      r27[10] = r3;
      r27[11] = r3;
      r27[12] = r3;
      r27[13] = r3;
      r27[14] = r3;
      r27[15] = r3;
      r27[16] = r3;
      r27[17] = r3;
      r27[18] = r3;
      r27[19] = r3;
      r27[20] = r3;
      r27[21] = r3;
      r27[22] = r3;
      r27[23] = r3;
      r27[24] = r3;
      r27[25] = r3;
      r27[26] = r3;
      r27[27] = r3;
      r27[28] = r3;
      r27[29] = r3;
      r27[30] = r3;
      r27[31] = r3;
      r27[32] = r3;
      r27[33] = r3;
      r27[34] = r3;
      r27[35] = r3;
      r27[36] = r3;
      r27[37] = r3;
      r27[38] = r3;
      r27[39] = r3;
      r27[40] = r3;
      r27[41] = r3;
      r27[42] = r3;
      r27[43] = r3;
      r11 = r25[3];
      r16 = r11.default;
      r15 = r16.useContext;
      r41 = r25[0];
      r38 = r25[1];
      r13 = r38[0];
      r13 = Reflect.apply(r41, r3, [r13]);
      r13 = r13.DrawerAttentionContext;
      r13 = Reflect.apply(r15, r16, [r13]);
      r15 = r13.deviceById;
      r27[4] = r15;
      r13 = r13.singleDeviceId;
      r27[5] = r13;
      r13 = r38[10];
      r13 = Reflect.apply(r41, r3, [r13]);
      r13 = r13.useDrawerSelection;
      r13 = Reflect.apply(r13, r3, []);
      r13 = r13.active;
      r15 = arg1;
      r17 = r11.default;
      r16 = H.pilot.codeexRecentSection;
      r16 = Reflect.apply(r16, r3, [r17, r15, r13]);
      r27[44] = r16;
      r36 = r16[0];
      r27[6] = r36;
      r13 = r38[11];
      r13 = Reflect.apply(r41, r3, [r13]);
      r13 = r13.useT;
      r44 = Reflect.apply(r13, r3, []);
      r27[7] = r44;
      r12 = r36;
      r13 = r38[14];
      r13 = Reflect.apply(r41, r3, [r13]);
      r13 = r13.useReduceMotionPreference;
      r20 = Reflect.apply(r13, r3, []);
      r27[15] = r20;
      r13 = r38[15];
      r13 = Reflect.apply(r41, r3, [r13]);
      r13 = r13.useTextScale;
      r40 = Reflect.apply(r13, r3, []);
      r13 = r38[16];
      r13 = Reflect.apply(r41, r3, [r13]);
      r13 = r13.useScrollFreeze;
      r26 = Reflect.apply(r13, r3, []);
      r27[16] = r26;
      r1 = 0;
      r2 = 1;
      r7 = null;
      r16 = r11.default;
      r15 = r16.useRef;
      r13 = globalThis;
      r13 = H.globalValue("Map");
      r17 = void 0;
      r73 = r17;
      r13 = Reflect.construct(r13, []);
      r13 = H.isObject(r13) ? r13 : r17;
      r13 = Reflect.apply(r15, r16, [r13]);
      r27[22] = r13;
      r17 = r11.default;
      r16 = r17.useEffect;
      r15 = [];
      r15[0] = r12;
      r15[1] = r44;
      r13 = make28953(r27);
      r13 = Reflect.apply(r16, r17, [r13, r15]);
      r15 = r11.default;
      r13 = r15.useRef;
      r13 = Reflect.apply(r13, r15, [r14]);
      r27[23] = r13;
      r13.current = r14;
      r13 = make28954(r27);
      r27[24] = r13;
      r15 = r11.default;
      r14 = r15.useMemo;
      r13 = [];
      r13[0] = r12;
      r13[1] = r44;
      r12 = make28955(r27);
      r12 = Reflect.apply(r14, r15, [r12, r13]);
      r27[25] = r12;
      r34 = r36.length;
      r27[26] = r34;
      r12 = r38[17];
      r12 = Reflect.apply(r41, r3, [r12]);
      r39 = r27[44];
      r39 = r39[2];
      r39 = Reflect.apply(r39, r3, [r12, r40]);
      r14 = r39[0];
      r27[27] = r14;
      r15 = r39[1];
      r27[28] = r15;
      r17 = r25[5];
      r12 = r17.useSharedValue;
      r16 = Reflect.apply(r12, r3, [r14]);
      r27[29] = r16;
      r12 = r17.useSharedValue;
      r12 = Reflect.apply(r12, r3, [r15]);
      r27[30] = r12;
      r13 = r17.useSharedValue;
      r4 = r14 > r1;
      r0 = 0;
      if (r4) {
        r0 = r2;
      }
      r13 = Reflect.apply(r13, r3, [r0]);
      r27[31] = r13;
      r19 = r11.useEffect;
      r18 = [];
      r18[0] = r16;
      r18[1] = r13;
      r18[2] = r20;
      r18[3] = r12;
      r18[4] = r15;
      r18[5] = r14;
      r15 = make28956(r27);
      r15 = Reflect.apply(r19, r3, [r15, r18]);
      r18 = r11.useEffect;
      r15 = [];
      r15[0] = r14;
      r14 = make28957(r27);
      r14 = Reflect.apply(r18, r3, [r14, r15]);
      r14 = r17.useAnimatedStyle;
      r18 = r25[8];
      r15 = [];
      r15[0] = r18;
      r15[1] = r16;
      r15[2] = r13;
      r13 = H.scope(null);
      r13[0] = r3;
      r13[1] = r3;
      r20 = r15;
      r16 = H.begin(r20);
      r15 = r20;
      step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
      r15 = r16;
      r4 = r15 === r3;
      r15 = void 0;
      if (!(r4)) {
        r15 = r18;
      }
      r19 = void 0;
      if (!(r4)) {
        r18 = r20;
        step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
        r21 = r16;
        r6 = r21 === r3;
        r19 = void 0;
        r4 = r6;
        if (!(r6)) {
          r19 = r18;
          r4 = r6;
        }
      }
      r13[0] = r19;
      r18 = void 0;
      if (!(r4)) {
        step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
        r21 = r16;
        r6 = r21 === r3;
        r18 = void 0;
        r4 = r6;
        if (!(r6)) {
          r18 = r20;
          r4 = r6;
        }
      }
      r13[1] = r18;
      if (!(r4)) {
        H.close(r16, false);
      }
      r13 = make35086(r13);
      r16 = [];
      r16[0] = r19;
      r16[1] = r18;
      r13.__closure = r16;
      r0 = 10686365709166.0;
      r13.__workletHash = r0;
      r13.__initData = r15;
      r14 = Reflect.apply(r14, r3, [r13]);
      r13 = r17.useAnimatedStyle;
      r16 = r25[9];
      r15 = [];
      r15[0] = r16;
      r15[1] = r12;
      r12 = H.scope(null);
      r12[0] = r3;
      r19 = r15;
      r16 = H.begin(r19);
      r15 = r19;
      step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
      r15 = r16;
      r4 = r15 === r3;
      r15 = void 0;
      if (!(r4)) {
        r15 = r18;
      }
      r18 = void 0;
      if (!(r4)) {
        step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
        r20 = r16;
        r6 = r20 === r3;
        r18 = void 0;
        r4 = r6;
        if (!(r6)) {
          r18 = r19;
          r4 = r6;
        }
      }
      r12[0] = r18;
      if (!(r4)) {
        H.close(r16, false);
      }
      r12 = make35087(r12);
      r16 = [];
      r16[0] = r18;
      r12.__closure = r16;
      r0 = 13927633894411.0;
      r12.__workletHash = r0;
      r12.__initData = r15;
      r21 = Reflect.apply(r13, r3, [r12]);
      r4 = r34 > r1;
      r27[32] = r4;
      r33 = r39[2];
      r27[33] = r33;
      r16 = r39[3];
      r27[34] = r16;
      r30 = r39[4];
      r27[35] = r30;
      r13 = r11.default;
      r12 = r13.useRef;
      r12 = Reflect.apply(r12, r13, [r1]);
      r27[36] = r12;
      r15 = r11.default;
      r13 = r15.useRef;
      r37 = Reflect.apply(r13, r15, [r7]);
      r27[37] = r37;
      r15 = r11.default;
      r13 = r15.useRef;
      r13 = Reflect.apply(r13, r15, [r1]);
      r27[38] = r13;
      r15 = r11.default;
      r13 = r15.useRef;
      r13 = Reflect.apply(r13, r15, [r1]);
      r27[39] = r13;
      r19 = r11.default;
      r18 = r19.useCallback;
      r15 = [];
      r13 = make28958(r27);
      r55 = Reflect.apply(r18, r19, [r13, r15]);
      r18 = r11.default;
      r15 = r18.useState;
      r13 = make28959(r27);
      r15 = Reflect.apply(r15, r18, [r13]);
      r19 = r15;
      r13 = H.begin(r19);
      r15 = r19;
      step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
      r15 = r13;
      r6 = r15 === r3;
      r15 = void 0;
      if (!(r6)) {
        r15 = r18;
      }
      r18 = void 0;
      if (!(r6)) {
        step = H.next(r13); if (step) { r19 = step.value; } else { r13 = r19 = void 0; };
        r20 = r13;
        r9 = r20 === r3;
        r18 = void 0;
        r6 = r9;
        if (!(r9)) {
          r18 = r19;
          r6 = r9;
        }
      }
      r27[40] = r18;
      if (!(r6)) {
        H.close(r13, false);
      }
      r18 = r11.default;
      r13 = r18.useRef;
      r13 = Reflect.apply(r13, r18, [r15]);
      r27[41] = r13;
      r13 = r38[21];
      r13 = Reflect.apply(r41, r3, [r13]);
      r13 = r13.drawerWindowFor;
      r69 = r12.current;
      r73 = void 0;
      r72 = r34;
      r71 = r33;
      r70 = 0;
      r68 = r16;
      r13 = Reflect.apply(r13, r73, [r72, r71, r70, r69, r68]);
      r32 = r13;
      if (!(!(r34 > r1))) {
        r12 = r38[21];
        r12 = Reflect.apply(r41, r3, [r12]);
        r12 = r12.reconcileDrawerWindow;
        r32 = Reflect.apply(r12, r3, [r13, r15]);
      }
      r27[42] = r32;
      r12 = make28960(r27);
      r27[43] = r12;
      r12 = r11.useEffect;
      r11 = [];
      r11[0] = r10;
      r11[1] = r34;
      r11[2] = r4;
      r11[3] = r30;
      r10 = make28962(r27);
      r10 = Reflect.apply(r12, r3, [r10, r11]);
      r29 = r25[6];
      r12 = r29.jsx;
      r10 = r17.default;
      r11 = r10.View;
      r10 = {style: null, pointerEvents: "auto", accessibilityElementsHidden: false, importantForAccessibility: "auto", children: null};
      r35 = r25[11];
      r15 = r35.clip;
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r10.style = r13;
      r15 = r29.jsxs;
      r28 = r25[4];
      r14 = r28.View;
      r13 = {style: null, children: null};
      r18 = r35.attentionArea;
      r16 = [];
      r16[0] = r18;
      r18 = {borderBottomColor: null};
      r19 = r54.border;
      r18.borderBottomColor = r19;
      r16[1] = r18;
      r13.style = r16;
      r19 = r29.jsxs;
      r18 = r28.View;
      r16 = {style: null, children: null};
      r20 = r35.attentionHeader;
      r16.style = r20;
      r22 = r27[44];
      r46 = r22[1];
      r46 = Reflect.apply(r46, r3, [r28]);
      r20 = [];
      r20[0] = r46;
      r16.children = r20;
      r18 = Reflect.apply(r19, r3, [r18, r16]);
      r16 = [];
      r16[0] = r18;
      r19 = r29.jsx;
      r17 = r17.default;
      r18 = r17.View;
      r17 = {style: null, children: null};
      r22 = r35.rowsClip;
      r20 = [];
      r20[0] = r22;
      r20[1] = r21;
      r17.style = r20;
      r22 = r29.jsx;
      r20 = r38[25];
      r20 = Reflect.apply(r41, r3, [r20]);
      r21 = r20.GestureDetector;
      r20 = {gesture: null, children: null};
      r20.gesture = r23;
      r25 = r29.jsxs;
      r24 = r28.ScrollView;
      r23 = {ref: null, style: null, showsVerticalScrollIndicator: false, scrollEnabled: null, accessibilityElementsHidden: null, importantForAccessibility: null, nestedScrollEnabled: true, onLayout: null, onContentSizeChange: null, onScrollBeginDrag: null, onScroll: null, scrollEventThrottle: null, onScrollEndDrag: null, onMomentumScrollEnd: null, keyboardShouldPersistTaps: "handled", children: null};
      r23.ref = r37;
      r37 = r35.attentionList;
      r35 = [];
      r35[0] = r37;
      r37 = {maxHeight: null};
      r38 = r39[3];
      r37.maxHeight = r38;
      r35[1] = r37;
      r23.style = r35;
      r5 = r4;
      if (r5) {
        r5 = !r31;
      }
      if (r5) {
        r5 = r34 > r30;
      }
      r23.scrollEnabled = r5;
      r5 = !r4;
      r23.accessibilityElementsHidden = r5;
      r31 = "no-hide-descendants";
      if (r4) {
        r31 = "auto";
      }
      r30 = make28961(r27);
      r23.importantForAccessibility = r31;
      r31 = make28966(r27);
      r23.onLayout = r31;
      r31 = make28967(r27);
      r23.onContentSizeChange = r31;
      r31 = r26.onScrollBeginDrag;
      r23.onScrollBeginDrag = r31;
      r23.onScroll = r30;
      r26 = r26.scrollEventThrottle;
      r23.scrollEventThrottle = r26;
      r26 = make28968(r27);
      r23.onScrollEndDrag = r26;
      r26 = make28969(r27);
      r23.onMomentumScrollEnd = r26;
      r26 = r32.start;
      r4 = r26 > r1;
      r30 = null;
      if (r4) {
        r35 = r29.jsx;
        r31 = r28.View;
        r26 = {style: null};
        r37 = {height: null};
        r38 = r32.start;
        r38 = r38 * r33;
        r37.height = r38;
        r26.style = r37;
        r30 = Reflect.apply(r35, r3, [r31, r26]);
      }
      r26 = [];
      r26[0] = r30;
      r35 = r36.slice;
      r31 = r32.start;
      r30 = r32.end;
      r31 = Reflect.apply(r35, r36, [r31, r30]);
      r30 = r31.map;
      r27 = make28970(r27);
      r27 = Reflect.apply(r30, r31, [r27]);
      r26[1] = r27;
      r27 = r32.end;
      r4 = r27 < r34;
      r27 = null;
      if (r4) {
        r30 = r29.jsx;
        r29 = r28.View;
        r28 = {style: null};
        r31 = {height: null};
        r32 = r32.end;
        r32 = r34 - r32;
        r32 = r32 * r33;
        r31.height = r32;
        r28.style = r31;
        r27 = Reflect.apply(r30, r3, [r29, r28]);
      }
      r26[2] = r27;
      r23.children = r26;
      r23 = Reflect.apply(r25, r3, [r24, r23]);
      r20.children = r23;
      r20 = Reflect.apply(r22, r3, [r21, r20]);
      r17.children = r20;
      r17 = Reflect.apply(r19, r3, [r18, r17]);
      r16[1] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r3, [r14, r13]);
      r10.children = r13;
      r10 = Reflect.apply(r12, r3, [r11, r10]);
      return r10;
    }, env);
  }

  // F28948
  function make28948(env) {
    return H.capture(function fn28948() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r1 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r2 = void 0;
              r10 = r2;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r2;
              r1 = false;
              r2 = env;
              r2 = r2[6];
              r4 = r2;
              r3 = H.begin(r4);
            case 42:
              handler = -1;
              r6 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r5) { block = 91; continue; }
              handler = 84;
              r8 = r0.add;
              r7 = r6.status;
              r7 = Reflect.apply(r8, r0, [r7]);
              r6 = r6.pinned;
              if (!r6) { block = 82; continue; }
              r1 = true;
            case 82:
              handler = 84;
              block = 42; continue;
            case 84:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 91:
              handler = -1;
              if (!r1) { block = 108; continue; }
              r2 = r0.add;
              r1 = "pinned";
              r1 = Reflect.apply(r2, r0, [r1]);
            case 108:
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

  // F28949
  function make28949(env) {
    return H.capture(function fn28949() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[13];
      r3 = "pinned";
      if (!(r2 === r3)) {
        r4 = r1[6];
        r3 = r4.filter;
        if (!(r2)) {
          r2 = env.p;
          r5 = r2[0];
          r2 = r2[1];
          r2 = r2[13];
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2]);
          r2 = r2.attentionVisibleByDefault;
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
        r2 = make35081(r1);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r3 = r1[6];
      r2 = r3.filter;
      r0 = void 0;
      r1 = make35080(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F28950
  function make28950(env) {
    return H.capture(function fn28950() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r0 = r2[19];
            if (r0) { block = 17; continue; }
            r3 = r2[11];
            if (r3) { block = 30; continue; }
          case 17:
            r2 = r2[14];
            r1 = null;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 30:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28951
  function make28951(env) {
    return H.capture(function fn28951() {
      const scope = H.scope(env);
      scope[0] = false;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_ATTENTION_LEVEL_STORAGE_KEY = value5.ATTENTION_LEVEL_STORAGE_KEY;
      const value6 = Reflect.apply(get_getItem, get_default, [get_ATTENTION_LEVEL_STORAGE_KEY]);
      const get_then = value6.then;
      const value7 = make35082(scope);
      const value8 = Reflect.apply(get_then, value6, [value7]);
      const get_catch = value8.catch;
      const value9 = make35083(scope);
      Reflect.apply(get_catch, value8, [value9]);
      return make35084(scope);
    }, env);
  }

  // F28952
  function make28952(env) {
    return H.capture(function fn28952() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[20];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = env.p;
      r3 = r2[2];
      r4 = r3.default;
      r3 = r4.setItem;
      r6 = r2[0];
      r5 = r2[1];
      r2 = r5[0];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.ATTENTION_LEVEL_STORAGE_KEY;
      r5 = r5[17];
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.encodeAttentionExpandLevel;
      r1 = r1[17];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      return r0;
    }, env);
  }

  // F28953
  function make28953(env) {
    return H.capture(function fn28953() {
      const value = env[22];
      const get_current = value.current;
      const get_clear = get_current.clear;
      Reflect.apply(get_clear, get_current, []);
      return void 0;
    }, env);
  }

  // F28954 · callbacksFor
  function make28954(env) {
    return H.capture(function callbacksFor(arg1) {
    }, env);
  }

  // F28955
  function make28955(env) {
    return H.capture(function fn28955() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r17 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r8[6];
              r4 = r1;
              r2 = H.begin(r4);
              r3 = env.p;
              r1 = "pending";
            case 49:
              handler = -1;
              r9 = r4;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 182; continue; }
              handler = 175;
              r7 = r10.session;
              r9 = r10.status;
              r6 = r10.waitedMs;
              if (!(r9 === r1)) { block = 173; continue; }
              r9 = r6;
              if (r9 === r5) { block = 173; continue; }
              r11 = r0.set;
              r12 = r3[0];
              r9 = r3[1];
              r10 = r9[0];
              r10 = Reflect.apply(r12, r5, [r10]);
              r14 = r10.rowKeyOf;
              r10 = r7;
              r13 = r10.deviceId;
              r10 = r10.sessionId;
              r10 = Reflect.apply(r14, r5, [r13, r10]);
              r9 = r9[13];
              r9 = Reflect.apply(r12, r5, [r9]);
              r13 = r9.waitingLabel;
              r12 = r6;
              r9 = r8[7];
              r9 = Reflect.apply(r13, r5, [r12, r9]);
              r9 = Reflect.apply(r11, r0, [r10, r9]);
              block = 49; continue;
            case 173:
              handler = 175;
              block = 49; continue;
            case 175:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 182:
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

  // F28956
  function make28956(env) {
    return H.capture(function fn28956() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r5 = r4[15];
      r2 = false;
      if (!(!(r5 === r2))) {
        r10 = r4[29];
        r5 = env.p;
        r7 = r5[5];
        r11 = r7.withSpring;
        r9 = r4[27];
        r8 = r5[0];
        r5 = r5[1];
        r6 = r5[19];
        r2 = void 0;
        r6 = Reflect.apply(r8, r2, [r6]);
        r6 = r6.SPRING;
        r6 = r6.foldOpen;
        r6 = Reflect.apply(r11, r2, [r9, r6]);
        r10.value = r6;
        r10 = r4[30];
        r12 = r7.withSpring;
        r11 = r4[28];
        r6 = r5[19];
        r6 = Reflect.apply(r8, r2, [r6]);
        r6 = r6.SPRING;
        r6 = r6.foldOpen;
        r6 = Reflect.apply(r12, r2, [r11, r6]);
        r10.value = r6;
        r6 = r4[31];
        r7 = r7.withSpring;
        r0 = 0;
        r3 = r9 > r0;
        if (r3) {
          r0 = 1;
        }
        r5 = r5[19];
        r5 = Reflect.apply(r8, r2, [r5]);
        r5 = r5.SPRING;
        r5 = r5.foldOpen;
        r5 = Reflect.apply(r7, r2, [r0, r5]);
        r6.value = r5;
        return r2;
      }
      r6 = r4[29];
      r5 = r4[27];
      r6.value = r5;
      r7 = r4[30];
      r6 = r4[28];
      r7.value = r6;
      r4 = r4[31];
      r0 = 0;
      r2 = r5 > r0;
      if (r2) {
        r0 = 1;
      }
      r4.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F28957
  function make28957(env) {
    return H.capture(function fn28957() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_publishDrawerAttentionHeight = value4.publishDrawerAttentionHeight;
      const value5 = env[27];
      get_publishDrawerAttentionHeight(value5);
      return void 0;
    }, env);
  }

  // F28958
  function make28958(env) {
    return H.capture(function fn28958(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = H.scope(null);
      r5 = arg1;
      r4[0] = r5;
      r5 = r3[14];
      r1 = void 0;
      r4 = make35088(r4);
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r3[36];
      r0 = 0;
      r4.current = r0;
      r3 = r3[37];
      r5 = r3.current;
      r2 = null;
      if (!(r5 == r2)) {
        r4 = r5.scrollTo;
        r3 = {y: 0, animated: false};
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F28959
  function make28959(env) {
    return H.capture(function fn28959() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_drawerWindowFor = value4.drawerWindowFor;
      const value5 = env[26];
      const value6 = env[33];
      const value7 = env[34];
      return get_drawerWindowFor(value5, value6, 0, 0, value7);
    }, env);
  }

  // F28960 · reportListScroll
  function make28960(env) {
    return H.capture(function reportListScroll(arg1) {
    }, env);
  }

  // F28961 · onListScroll
  function make28961(env) {
    return H.capture(function onListScroll(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r4 = r2[16];
      r3 = r4.onScroll;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2[43];
      if (!(typeof r3 === "function")) {
        r14 = "Trying to call a non-function";
        r3 = H.invalid(r14);
      }
      r3 = arg1;
      r3 = r3.nativeEvent;
      r5 = r3.contentOffset;
      r4 = r3.contentSize;
      r3 = r3.layoutMeasurement;
      r6 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r5 = r5.y;
      r0 = 0;
      r9 = Reflect.apply(r6, r7, [r0, r5]);
      r5 = r2[36];
      r5.current = r9;
      r6 = r2[38];
      r5 = r4.height;
      r6.current = r5;
      r6 = r2[39];
      r5 = r3.height;
      r6.current = r5;
      r5 = r2[3];
      r4 = r4.height;
      r3 = r3.height;
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r9, r4, r3]);
      r3 = env.p;
      r5 = r3[0];
      r4 = r3[1];
      r3 = r4[21];
      r3 = Reflect.apply(r5, r1, [r3]);
      r8 = r3.drawerWindowFor;
      r14 = r2[26];
      r13 = r2[33];
      r10 = r2[34];
      r15 = void 0;
      r12 = 0;
      r11 = r9;
      r3 = Reflect.apply(r8, r15, [r14, r13, r12, r11, r10]);
      r4 = r4[21];
      r4 = Reflect.apply(r5, r1, [r4]);
      r6 = r4.windowNeedsMove;
      r4 = r2[41];
      r5 = r4.current;
      r5 = Reflect.apply(r6, r1, [r3, r5]);
      if (!(r5)) {
        return r1;
      }
      r4.current = r3;
      r2 = r2[40];
      r2 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F28962
  function make28962(env) {
    return H.capture(function fn28962() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[32];
            if (!r1) { block = 22; continue; }
            r4 = r2[26];
            r3 = r2[35];
            if (r4 > r3) { block = 69; continue; }
          case 22:
            r3 = r2[36];
            r0 = 0;
            r3.current = r0;
            r3 = r2[38];
            r3.current = r0;
            r3 = r2[39];
            r3.current = r0;
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r0, r0, r0]);
            return r1;
          case 69:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28963 · toggleByTitle
  function make28963(env) {
    return H.capture(function toggleByTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[8];
      r3 = r4.onPress;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2[26];
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = r2[18];
        r1 = void 0;
        r2 = env.p;
        r2 = make35089(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28964 · onPress
  function make28964(env) {
    return H.capture(function onPress() {
      const value = env[10];
      const get_onPress = value.onPress;
      Reflect.apply(get_onPress, value, []);
      const value2 = env[12];
      const value3 = make35090(void 0);
      value2(value3);
      return void 0;
    }, env);
  }

  // F28965 · onPress
  function make28965(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[9];
      r3 = r4.onPress;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2[26];
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = r2[18];
        r1 = void 0;
        r2 = make35091(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28966 · onLayout
  function make28966(env) {
    return H.capture(function onLayout(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      const value = env[39];
      value.current = get_height;
      const value2 = env[3];
      const value3 = env[36];
      const get_current = value3.current;
      const value4 = env[38];
      const get_current2 = value4.current;
      value2(get_current, get_current2, get_height);
      return void 0;
    }, env);
  }

  // F28967 · onContentSizeChange
  function make28967(env) {
    return H.capture(function onContentSizeChange(arg1, arg2) {
      const value = env[38];
      value.current = arg2;
      const value2 = env[3];
      const value3 = env[36];
      const get_current = value3.current;
      const value4 = env[39];
      const get_current2 = value4.current;
      value2(get_current, arg2, get_current2);
      return void 0;
    }, env);
  }

  // F28968 · onScrollEndDrag
  function make28968(env) {
    return H.capture(function onScrollEndDrag(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[43];
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r3 = arg1;
      r3 = r3.nativeEvent;
      r5 = r3.contentOffset;
      r4 = r3.contentSize;
      r3 = r3.layoutMeasurement;
      r6 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r5 = r5.y;
      r0 = 0;
      r6 = Reflect.apply(r6, r7, [r0, r5]);
      r5 = r2[36];
      r5.current = r6;
      r7 = r2[38];
      r5 = r4.height;
      r7.current = r5;
      r7 = r2[39];
      r5 = r3.height;
      r7.current = r5;
      r5 = r2[3];
      r4 = r4.height;
      r3 = r3.height;
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r6, r4, r3]);
      r3 = r2[16];
      r2 = r3.onScrollEndDrag;
      r2 = Reflect.apply(r2, r3, []);
      return r1;
    }, env);
  }

  // F28969 · onMomentumScrollEnd
  function make28969(env) {
    return H.capture(function onMomentumScrollEnd(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[43];
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r3 = arg1;
      r3 = r3.nativeEvent;
      r5 = r3.contentOffset;
      r4 = r3.contentSize;
      r3 = r3.layoutMeasurement;
      r6 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r5 = r5.y;
      r0 = 0;
      r6 = Reflect.apply(r6, r7, [r0, r5]);
      r5 = r2[36];
      r5.current = r6;
      r7 = r2[38];
      r5 = r4.height;
      r7.current = r5;
      r7 = r2[39];
      r5 = r3.height;
      r7.current = r5;
      r5 = r2[3];
      r4 = r4.height;
      r3 = r3.height;
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r6, r4, r3]);
      r3 = r2[16];
      r2 = r3.onMomentumScrollEnd;
      r2 = Reflect.apply(r2, r3, []);
      return r1;
    }, env);
  }

  // F28970
  function make28970(env) {
    return H.capture(function fn28970(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      r18 = env;
      r5 = arg1;
      r14 = r5.session;
      r22 = r5.workspace;
      r6 = r5.workspaceKey;
      r26 = r5.status;
      r5 = r18[42];
      r7 = r5.start;
      r5 = arg2;
      r13 = r7 + r5;
      r12 = env.p;
      r16 = r12[0];
      r15 = r12[1];
      r5 = r15[0];
      r1 = void 0;
      r5 = Reflect.apply(r16, r1, [r5]);
      r8 = r5.rowKeyOf;
      r7 = r14.deviceId;
      r5 = r14.sessionId;
      r10 = Reflect.apply(r8, r1, [r7, r5]);
      r5 = r18[24];
      if (!(typeof r5 === "function")) {
        r29 = "Trying to call a non-function";
        r5 = H.invalid(r29);
      }
      r8 = H.scope(env);
      r8[0] = r14;
      r5 = r15[0];
      r5 = Reflect.apply(r16, r1, [r5]);
      r9 = r5.rowKeyOf;
      r7 = r14.deviceId;
      r5 = r14.sessionId;
      r9 = Reflect.apply(r9, r1, [r7, r5]);
      r7 = r18[22];
      r11 = r7.current;
      r5 = r11.get;
      r17 = Reflect.apply(r5, r11, [r9]);
      if (!(r17)) {
        r5 = r15[18];
        r5 = Reflect.apply(r16, r1, [r5]);
        r11 = r5.sessionDisplayName;
        r5 = {newSession: null, untitled: null};
        r20 = r18[7];
        r19 = "sessions.newSession";
        r19 = Reflect.apply(r20, r1, [r19]);
        r5.newSession = r19;
        r19 = "sessions.untitled";
        r19 = Reflect.apply(r20, r1, [r19]);
        r5.untitled = r19;
        r11 = Reflect.apply(r11, r1, [r14, r5]);
        r8[1] = r11;
        r5 = {title: null, onPress: null};
        r5.title = r11;
        r8 = make35085(r8);
        r5.onPress = r8;
        r8 = r7.current;
        r7 = r8.set;
        r7 = Reflect.apply(r7, r8, [r9, r5]);
        r17 = r5;
      }
      r21 = r17.title;
      r5 = r14.deviceId;
      r20 = void 0;
      if (r5) {
        r9 = r18[4];
        r3 = null;
        r3 = r9 == r3;
        r5 = void 0;
        if (!(r3)) {
          r8 = r9.get;
          r7 = r14.deviceId;
          r5 = Reflect.apply(r8, r9, [r7]);
        }
        r20 = r5;
      }
      r3 = null;
      if (!(!(r20 == r3))) {
        r11 = r18[5];
        r5 = void 0;
        if (r11) {
          r9 = r18[4];
          r2 = r9 == r3;
          r7 = void 0;
          if (!(r2)) {
            r8 = r9.get;
            r7 = Reflect.apply(r8, r9, [r11]);
          }
          r5 = r7;
        }
        r20 = r5;
      }
      r2 = r20 == r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r20.name;
      }
      r19 = void 0;
      if (r20) {
        r5 = globalThis;
        r7 = H.globalValue("Boolean");
        r5 = r20.degraded;
        r19 = Reflect.apply(r7, r1, [r5]);
      }
      if (r6) {
        r5 = r18[7];
        r22 = Reflect.apply(r5, r1, [r6]);
      }
      r6 = r18[25];
      r5 = r6.get;
      r11 = Reflect.apply(r5, r6, [r10]);
      r5 = "pending";
      r9 = r22;
      if (!(!(r26 === r5))) {
        r9 = r22;
        if (r8) {
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r7 = r5.concat;
          r6 = " · ";
          r5 = "";
          r9 = Reflect.apply(r7, r5, [r8, r6, r22]);
        }
      }
      r5 = r9;
      if (r11) {
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r8 = r6.concat;
        r7 = " · ";
        r6 = "";
        r5 = Reflect.apply(r8, r6, [r9, r7, r11]);
      }
      r11 = r12[6];
      r8 = r11.jsxs;
      r9 = r12[4];
      r7 = r9.View;
      r6 = {style: null, children: null};
      r23 = r12[11];
      r12 = r23.attentionItem;
      r6.style = r12;
      r0 = 0;
      r12 = null;
      if (!(!(r13 > r0))) {
        r22 = r11.jsx;
        r13 = r9.View;
        r9 = {pointerEvents: "none", style: null};
        r24 = r23.attentionDivider;
        r23 = [];
        r23[0] = r24;
        r24 = {backgroundColor: null};
        r25 = r18[0];
        r25 = r25.border;
        r24.backgroundColor = r25;
        r23[1] = r24;
        r9.style = r23;
        r12 = Reflect.apply(r22, r1, [r13, r9]);
      }
      r9 = [];
      r9[0] = r12;
      r13 = r11.jsx;
      r11 = r15[26];
      r11 = Reflect.apply(r16, r1, [r11]);
      r12 = r11.DrawerSessionRow;
      r11 = {session: null, subline: null, accessibilityLabel: null, palette: null, colors: null, deviceOnline: null, listStale: null, lastSyncedAt: null, selected: null, onPress: null};
      r11.session = r14;
      r11.subline = r5;
      r5 = globalThis;
      r22 = "recent";
      if (!(r26 === r22)) {
        r23 = r18[7];
        r22 = {status: null, title: null};
        r24 = H.globalValue("HermesInternal");
        r25 = r24.concat;
        r24 = "drawer.attention.status.";
        r24 = Reflect.apply(r25, r24, [r26]);
        r24 = Reflect.apply(r23, r1, [r24]);
        r22.status = r24;
        r22.title = r21;
        r21 = "drawer.attention.rowLabel";
        r21 = Reflect.apply(r23, r1, [r21, r22]);
      }
      r11.accessibilityLabel = r21;
      r21 = r18[0];
      r11.palette = r21;
      r21 = r18[1];
      r11.colors = r21;
      r2 = r20 == r3;
      r21 = void 0;
      if (!(r2)) {
        r21 = r20.online;
      }
      r11.deviceOnline = r21;
      r11.listStale = r19;
      r2 = r20 == r3;
      r19 = void 0;
      if (!(r2)) {
        r19 = r20.syncedAt;
      }
      r11.lastSyncedAt = r19;
      r18 = r18[2];
      r2 = !r18;
      r2 = !r2;
      if (r2) {
        r14 = r14.sessionId;
        r2 = r14 === r18;
      }
      r11.selected = r2;
      r2 = r17 == r3;
      r14 = void 0;
      if (!(r2)) {
        r14 = r17.onPress;
      }
      if (!(!(r14 == r3))) {
        r15 = r15[0];
        r15 = Reflect.apply(r16, r1, [r15]);
        r14 = r15.NOOP;
      }
      r11.onPress = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r9[1] = r11;
      r6.children = r9;
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r5 = "attention:";
      r5 = Reflect.apply(r9, r5, [r10]);
      r5 = Reflect.apply(r8, r1, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F35080
  function make35080(env) {
    return H.capture(function fn35080(arg1) {
      return arg1.pinned;
    }, env);
  }

  // F35081
  function make35081(env) {
    return H.capture(function fn35081(arg1) {
      const get_status = arg1.status;
      const value = env[13];
      return get_status === value;
    }, env);
  }

  // F35082
  function make35082(env) {
    return H.capture(function fn35082(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r5 = arg1;
        r2 = env.p;
        r4 = r2[18];
        r3 = env.p.p;
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.decodeAttentionExpandLevel;
        r3 = Reflect.apply(r3, r0, [r5]);
        r3 = Reflect.apply(r4, r0, [r3]);
        r2 = r2[21];
        r1 = true;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35083
  function make35083(env) {
    return H.capture(function fn35083() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[21];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35084
  function make35084(env) {
    return H.capture(function fn35084() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35085 · onPress
  function make35085(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[23];
      const get_current = value.current;
      const value2 = env[0];
      const get_sessionId = value2.sessionId;
      const value3 = env[1];
      const get_deviceId = value2.deviceId;
      return Reflect.apply(get_current, value, [get_sessionId, value3, get_deviceId]);
    }, env);
  }

  // F35086 · DrawerAttentionAreaTsx1
  function make35086(env) {
    return H.capture(function DrawerAttentionAreaTsx1() {
      const value = {height: null, opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.height = get_value;
      const value3 = env[1];
      const get_value2 = value3.value;
      value.opacity = get_value2;
      return value;
    }, env);
  }

  // F35087 · DrawerAttentionAreaTsx2
  function make35087(env) {
    return H.capture(function DrawerAttentionAreaTsx2() {
      const value = {height: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.height = get_value;
      return value;
    }, env);
  }

  // F35088
  function make35088(env) {
    return H.capture(function fn35088(arg1) {
      var r0, r1, r2;
      r0 = env;
      r1 = r0[0];
      r2 = arg1;
      r0 = null;
      if (!(r2 === r1)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F35089
  function make35089(env) {
    return H.capture(function fn35089(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_titleTapAttentionLevel = value4.titleTapAttentionLevel;
      return get_titleTapAttentionLevel(arg1);
    }, env);
  }

  // F35090
  function make35090(env) {
    return H.capture(function fn35090(arg1) {
      return !arg1;
    }, env);
  }

  // F35091
  function make35091(env) {
    return H.capture(function fn35091(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_nextAttentionExpandLevel = value4.nextAttentionExpandLevel;
      const value5 = env[26];
      return get_nextAttentionExpandLevel(arg1, value5);
    }, env);
  }

  return make2778(void 0);
};
