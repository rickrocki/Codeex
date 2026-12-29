// Metro 2727 · AnchoredMenu
module.exports = function(H) {
  // F2728
  function make2728(env) {
    return H.capture(function module2727(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18128(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_FadeOutUp = value8.FadeOutUp;
      const get_springify = get_FadeOutUp.springify;
      const value13 = Reflect.apply(get_springify, get_FadeOutUp, []);
      const get_damping = value13.damping;
      const value14 = Reflect.apply(get_damping, value13, [20]);
      const get_stiffness = value14.stiffness;
      const value15 = Reflect.apply(get_stiffness, value14, [280]);
      const get_overshootClamping = value15.overshootClamping;
      const value16 = Reflect.apply(get_overshootClamping, value15, [true]);
      scope[7] = value16;
      const value17 = {code: "(function AnchoredMenuTsx1(){let[enter,MENU_PRESENCE]=this.__closure;const missing=1-enter.value;return{opacity:enter.value,transform:[{translateY:MENU_PRESENCE.fromY*missing},{scale:1-missing*(1-MENU_PRESENCE.fromScale)}]};})"};
      scope[8] = value17;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value18 = {layer: null, panel: null, menuScroll: null, heading: null};
      const value19 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 20};
      value18.layer = value19;
      const value20 = {position: "absolute", borderRadius: 12, borderCurve: "continuous", borderWidth: 1, paddingVertical: 4, overflow: "hidden", shadowColor: null, shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: null, elevation: 12};
      const value21 = dependencies[14];
      const imported9 = metroRequire(value21);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value20.shadowColor = get_shadow;
      const value22 = {width: 0, height: 6};
      value20.shadowOffset = value22;
      value18.panel = value20;
      const value23 = {flexShrink: 1, minWidth: 0};
      value18.menuScroll = value23;
      const value24 = {fontSize: 12, lineHeight: 18, paddingHorizontal: 12, paddingTop: 4, paddingBottom: 2};
      value18.heading = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value18]);
      scope[9] = value25;
      return void 0;
    }, env);
  }

  // F18128 · AnchoredMenu
  function make18128(env) {
    return H.capture(function AnchoredMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r22 = H.scope(env);
            r7 = arg1;
            r21 = r16[0];
            r11 = r16[1];
            r8 = r11[7];
            r3 = void 0;
            r8 = Reflect.apply(r21, r3, [r8]);
            r8 = r8.c;
            r0 = 24;
            r9 = Reflect.apply(r8, r3, [r0]);
            r13 = r7.anchor;
            r8 = r7.title;
            r10 = r7.onClose;
            r22[0] = r10;
            r19 = r7.children;
            r14 = r7.searchBar;
            r7 = r11[8];
            r7 = Reflect.apply(r21, r3, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r3, []);
            r18 = r7.colors;
            r7 = r11[9];
            r7 = Reflect.apply(r21, r3, [r7]);
            r7 = r7.useReduceMotionPreference;
            r7 = Reflect.apply(r7, r3, []);
            r6 = false;
            r6 = r7 === r6;
            r22[1] = r6;
            r20 = r16[4];
            r7 = r20.useSharedValue;
            r0 = 1;
            r1 = r0;
            if (!r6) { block = 145; continue; }
            r1 = 0;
          case 145:
            r12 = Reflect.apply(r7, r3, [r1]);
            r22[2] = r12;
            r7 = r9[0];
            if (!(r7 === r6)) { block = 180; continue; }
            r7 = r9[1];
            if (!(r7 === r12)) { block = 180; continue; }
            r23 = r9[2];
            r17 = r9[3];
            block = 227; continue;
          case 180:
            r7 = make28693(r22);
            r15 = [];
            r15[0] = r6;
            r15[1] = r12;
            r1 = 0;
            r9[r1] = r6;
            r9[r0] = r12;
            r0 = 2;
            r9[r0] = r7;
            r0 = 3;
            r9[r0] = r15;
            r17 = r15;
            r23 = r7;
          case 227:
            r7 = r16[2];
            r15 = r7.useEffect;
            r15 = Reflect.apply(r15, r3, [r23, r17]);
            r15 = r20.useAnimatedStyle;
            r23 = r16[8];
            r17 = [];
            r17[0] = r23;
            r17[1] = r12;
            r12 = r11[10];
            r12 = Reflect.apply(r21, r3, [r12]);
            r12 = r12.MENU_PRESENCE;
            r17[2] = r12;
            r12 = H.scope(null);
            r12[0] = r3;
            r12[1] = r3;
            r26 = r17;
            r23 = H.begin(r26);
            r17 = r26;
            step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
            r17 = r23;
            r4 = r17 === r3;
            r17 = void 0;
            if (r4) { block = 325; continue; }
            r17 = r24;
          case 325:
            r25 = void 0;
            if (r4) { block = 358; continue; }
            r24 = r26;
            step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
            r27 = r23;
            r5 = r27 === r3;
            r25 = void 0;
            r4 = r5;
            if (r5) { block = 358; continue; }
            r25 = r24;
            r4 = r5;
          case 358:
            r12[0] = r25;
            r24 = void 0;
            if (r4) { block = 392; continue; }
            step = H.next(r23); if (step) { r26 = step.value; } else { r23 = r26 = void 0; };
            r27 = r23;
            r5 = r27 === r3;
            r24 = void 0;
            r4 = r5;
            if (r5) { block = 392; continue; }
            r24 = r26;
            r4 = r5;
          case 392:
            r12[1] = r24;
            if (r4) { block = 402; continue; }
            H.close(r23, false);
          case 402:
            r12 = make34945(r12);
            r23 = [];
            r23[0] = r25;
            r23[1] = r24;
            r12.__closure = r23;
            r0 = 13953411239787.0;
            r12.__workletHash = r0;
            r12.__initData = r17;
            r17 = Reflect.apply(r15, r3, [r12]);
            r12 = r11[11];
            r12 = Reflect.apply(r21, r3, [r12]);
            r12 = r12.useAnchoredMenuPlacement;
            r15 = Reflect.apply(r12, r3, [r13]);
            r13 = r15.layerRef;
            r12 = r15.onLayerLayout;
            r24 = r15.rects;
            r15 = r9[4];
            if (!(r15 === r24)) { block = 504; continue; }
            r15 = r9[5];
            block = 559; continue;
          case 504:
            r23 = null;
            if (!r24) { block = 542; continue; }
            r25 = r11[12];
            r25 = Reflect.apply(r21, r3, [r25]);
            r27 = r25.agentPresetMenuFrame;
            r26 = r24.anchor;
            r25 = r24.layer;
            r23 = Reflect.apply(r27, r3, [r26, r25]);
          case 542:
            r0 = 4;
            r9[r0] = r24;
            r0 = 5;
            r9[r0] = r23;
            r15 = r23;
          case 559:
            r11 = r11[13];
            r11 = Reflect.apply(r21, r3, [r11]);
            r11 = r11.useInnerOverlayBack;
            r4 = true;
            r11 = Reflect.apply(r11, r3, [r4, r10]);
            r11 = r9[6];
            if (!(r11 === r10)) { block = 600; continue; }
            r21 = r9[7];
            r11 = r9[8];
            block = 640; continue;
          case 600:
            r22 = make28694(r22);
            r23 = [];
            r23[0] = r10;
            r0 = 6;
            r9[r0] = r10;
            r0 = 7;
            r9[r0] = r22;
            r0 = 8;
            r9[r0] = r23;
            r11 = r23;
            r21 = r22;
          case 640:
            r7 = r7.useEffect;
            r7 = Reflect.apply(r7, r3, [r21, r11]);
            r7 = r9[9];
            if (!(r7 === r10)) { block = 665; continue; }
            r11 = r9[10];
            block = 736; continue;
          case 665:
            r7 = r16[6];
            r22 = r7.jsx;
            r23 = r16[3];
            r21 = r23.TouchableOpacity;
            r7 = {activeOpacity: 1, style: null, onPress: null, importantForAccessibility: "no", accessibilityElementsHidden: true};
            r23 = r23.StyleSheet;
            r23 = r23.absoluteFill;
            r7.style = r23;
            r7.onPress = r10;
            r7 = Reflect.apply(r22, r3, [r21, r7]);
            r0 = 9;
            r9[r0] = r10;
            r0 = 10;
            r9[r0] = r7;
            r11 = r7;
          case 736:
            r7 = r9[11];
            if (!(r7 === r6)) { block = 801; continue; }
            r7 = r9[12];
            if (!(r7 === r19)) { block = 801; continue; }
            r7 = r9[13];
            if (!(r7 === r18)) { block = 801; continue; }
            r7 = r9[14];
            if (!(r7 === r17)) { block = 801; continue; }
            r7 = r9[15];
            if (!(r7 === r15)) { block = 801; continue; }
            r7 = r9[16];
            if (!(r7 === r14)) { block = 801; continue; }
            r7 = r9[17];
            if (!(r7 === r8)) { block = 801; continue; }
            r10 = r9[18];
            block = 1141; continue;
          case 801:
            r7 = null;
            if (!r15) { block = 1082; continue; }
            r21 = r15.maxHeight;
            r0 = 0;
            r4 = r21 > r0;
            r7 = null;
            if (!r4) { block = 1082; continue; }
            r27 = r16[6];
            r22 = r27.jsxs;
            r20 = r20.default;
            r21 = r20.View;
            r23 = void 0;
            if (!r6) { block = 857; continue; }
            r23 = r16[7];
          case 857:
            r20 = {exiting: null, style: null, accessibilityViewIsModal: true, children: null};
            r20.exiting = r23;
            r31 = r16[9];
            r24 = r31.panel;
            r23 = [];
            r23[0] = r24;
            r23[1] = r15;
            r24 = {backgroundColor: null, borderColor: null};
            r25 = r18.menuBg;
            r24.backgroundColor = r25;
            r25 = r18.menuBorder;
            r24.borderColor = r25;
            r23[2] = r24;
            r23[3] = r17;
            r20.style = r23;
            r23 = [];
            r23[0] = r14;
            r26 = r27.jsxs;
            r24 = r16[3];
            r25 = r24.ScrollView;
            r24 = {style: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "always", keyboardDismissMode: "none", children: null};
            r29 = r31.menuScroll;
            r24.style = r29;
            r28 = null;
            if (!r8) { block = 1046; continue; }
            r30 = r27.jsx;
            r27 = r16[5];
            r29 = r27.default;
            r27 = {style: null, children: null};
            r32 = r31.heading;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r18.textMuted;
            r32.color = r33;
            r31[1] = r32;
            r27.style = r31;
            r27.children = r8;
            r28 = Reflect.apply(r30, r3, [r29, r27]);
          case 1046:
            r27 = [];
            r27[0] = r28;
            r27[1] = r19;
            r24.children = r27;
            r24 = Reflect.apply(r26, r3, [r25, r24]);
            r23[1] = r24;
            r20.children = r23;
            r7 = Reflect.apply(r22, r3, [r21, r20]);
          case 1082:
            r0 = 11;
            r9[r0] = r6;
            r0 = 12;
            r9[r0] = r19;
            r0 = 13;
            r9[r0] = r18;
            r0 = 14;
            r9[r0] = r17;
            r0 = 15;
            r9[r0] = r15;
            r0 = 16;
            r9[r0] = r14;
            r0 = 17;
            r9[r0] = r8;
            r0 = 18;
            r9[r0] = r7;
            r10 = r7;
          case 1141:
            r7 = r9[19];
            if (!(r7 === r13)) { block = 1179; continue; }
            r7 = r9[20];
            if (!(r7 === r12)) { block = 1179; continue; }
            r7 = r9[21];
            if (!(r7 === r11)) { block = 1179; continue; }
            r7 = r9[22];
            if (!(r7 === r10)) { block = 1179; continue; }
            r7 = r9[23];
            block = 1289; continue;
          case 1179:
            r8 = r16[6];
            r15 = r8.jsxs;
            r8 = r16[3];
            r14 = r8.View;
            r8 = {ref: null, collapsable: false, style: null, pointerEvents: "box-none", onLayout: null, children: null};
            r8.ref = r13;
            r16 = r16[9];
            r16 = r16.layer;
            r8.style = r16;
            r8.onLayout = r12;
            r16 = [];
            r16[0] = r11;
            r16[1] = r10;
            r8.children = r16;
            r8 = Reflect.apply(r15, r3, [r14, r8]);
            r0 = 19;
            r9[r0] = r13;
            r0 = 20;
            r9[r0] = r12;
            r0 = 21;
            r9[r0] = r11;
            r0 = 22;
            r9[r0] = r10;
            r0 = 23;
            r9[r0] = r8;
            r7 = r8;
          case 1289:
            return r7;
        }
      }
    }, env);
  }

  // F28693 · t1
  function make28693(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = r2[1];
      if (r1) {
        r3 = r2[2];
        r2 = env.p;
        r4 = r2[4];
        r4 = r4.withSpring;
        r6 = r2[0];
        r2 = r2[1];
        r5 = r2[10];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.SPRING;
        r2 = r2[10];
        r2 = Reflect.apply(r6, r1, [r2]);
        r2 = r2.MENU_PRESENCE;
        r2 = r2.preset;
        r2 = r5[r2];
        r0 = 1;
        r2 = Reflect.apply(r4, r1, [r0, r2]);
        r3.value = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28694 · t4
  function make28694(env) {
    return H.capture(function t4() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[3];
      const get_BackHandler = value.BackHandler;
      const get_addEventListener = get_BackHandler.addEventListener;
      const value2 = make34946(env);
      const value3 = Reflect.apply(get_addEventListener, get_BackHandler, ["hardwareBackPress", value2]);
      scope[0] = value3;
      return make34947(scope);
    }, env);
  }

  // F34945 · AnchoredMenuTsx1
  function make34945(env) {
    return H.capture(function AnchoredMenuTsx1() {
      const value = env[0];
      const get_value = value.value;
      const value2 = 1 - get_value;
      const value3 = {opacity: null, transform: null};
      const get_value2 = value.value;
      value3.opacity = get_value2;
      const value4 = {translateY: null};
      const value5 = env[1];
      const get_fromY = value5.fromY;
      const value6 = get_fromY * value2;
      value4.translateY = value6;
      const value7 = [];
      value7[0] = value4;
      const value8 = {scale: null};
      const get_fromScale = value5.fromScale;
      const value9 = 1 - get_fromScale;
      const value10 = value2 * value9;
      const value11 = 1 - value10;
      value8.scale = value11;
      value7[1] = value8;
      value3.transform = value7;
      return value3;
    }, env);
  }

  // F34946
  function make34946(env) {
    return H.capture(function fn34946() {
      const value = env[0];
      value();
      return true;
    }, env);
  }

  // F34947
  function make34947(env) {
    return H.capture(function fn34947() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make2728(void 0);
};
