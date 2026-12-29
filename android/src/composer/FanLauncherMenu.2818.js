// Metro 2818 · FanLauncherMenu
module.exports = function(H) {
  // F2819
  function make2819(env) {
    return H.capture(function module2818(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make18412(scope);
      scope[13] = make18413(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18411(scope);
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
      scope[7] = 47;
      const global_Math = H.globalValue("Math");
      const get_PI = global_Math.PI;
      const value13 = get_PI / 3;
      const value14 = [0];
      value14[1] = value13;
      scope[8] = value14;
      scope[9] = 45;
      const value15 = {code: "(function FanLauncherMenuTsx1(){let[FAN_ANGLES,index,progress,FAN_RADIUS]=this.__closure;const angle=FAN_ANGLES[index];return{opacity:progress.value,transform:[{translateX:Math.sin(angle)*FAN_RADIUS*progress.value},{translateY:-Math.cos(angle)*FAN_RADIUS*progress.value},{scale:progress.value}]};})"};
      scope[11] = value15;
      const value16 = {code: "(function FanLauncherMenuTsx2(){let[progress]=this.__closure;return{elevation:8*progress.value,shadowOpacity:0.26*progress.value};})"};
      scope[12] = value16;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {layer: null, slot: null, disc: null, circle: null};
      const value18 = {};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_absoluteFill = get_StyleSheet2.absoluteFill;
      H.spread(value18, get_absoluteFill);
      H.own(value18, "zIndex", 20);
      value17.layer = value18;
      const value19 = {position: "absolute", width: 42, alignItems: "center", zIndex: 21};
      value17.slot = value19;
      const value20 = {width: 42, height: 42, borderRadius: 21, borderCurve: "continuous", borderWidth: null, shadowColor: null, shadowRadius: 10, shadowOffset: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet3.hairlineWidth;
      value20.borderWidth = get_hairlineWidth;
      const value21 = dependencies[16];
      const imported9 = metroRequire(value21);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value20.shadowColor = get_shadow;
      const value22 = {width: 0, height: 4};
      value20.shadowOffset = value22;
      value17.disc = value20;
      const value23 = {width: 42, height: 42, alignItems: "center", justifyContent: "center"};
      value17.circle = value23;
      const value24 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[14] = value24;
      return void 0;
    }, env);
  }

  // F18411 · FanLauncherMenu
  function make18411(env) {
    return H.capture(function FanLauncherMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = env;
      r5 = arg1;
      r6 = r8[0];
      r3 = r8[1];
      r2 = r3[7];
      r1 = void 0;
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r9 = r8[6];
        r7 = r9.jsx;
        r3 = r3[8];
        r3 = Reflect.apply(r6, r1, [r3]);
        r6 = r3.ComposerFanOverlay;
        r3 = {children: null};
        r10 = r9.jsx;
        r9 = r8[10];
        r8 = {};
        r13 = r8;
        r12 = r5;
        r11 = H.spread(r13, r12);
        r8 = Reflect.apply(r10, r1, [r9, r8]);
        r3.children = r8;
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

  // F18412 · FanLauncherLayer
  function make18412(env) {
    return H.capture(function FanLauncherLayer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r13 = env;
      r9 = H.scope(env);
      r4 = arg1;
      r12 = r4.open;
      r9[0] = r12;
      r10 = r4.anchor;
      r14 = r4.onClose;
      r9[1] = r14;
      r6 = r4.onPickMedia;
      r5 = r4.onPickFile;
      r2 = void 0;
      r9[2] = r2;
      r9[3] = r2;
      r9[4] = r2;
      r15 = r13[0];
      r7 = r13[1];
      r4 = r7[9];
      r4 = Reflect.apply(r15, r2, [r4]);
      r4 = r4.useT;
      r11 = Reflect.apply(r4, r2, []);
      r4 = r7[10];
      r4 = Reflect.apply(r15, r2, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r2, []);
      r4 = r4.colors;
      r9[2] = r4;
      r4 = r7[11];
      r4 = Reflect.apply(r15, r2, [r4]);
      r4 = r4.useReduceMotionPreference;
      r4 = Reflect.apply(r4, r2, []);
      r9[3] = r4;
      r4 = r7[12];
      r4 = Reflect.apply(r15, r2, [r4]);
      r8 = r4.useAnchoredMenuPlacement;
      r3 = null;
      r4 = null;
      if (r12) {
        r4 = r10;
      }
      r4 = Reflect.apply(r8, r2, [r4]);
      r16 = r4.layerRef;
      r8 = r4.onLayerLayout;
      r19 = r4.rects;
      r4 = r13[2];
      r10 = r4.useRef;
      r10 = Reflect.apply(r10, r2, [r3]);
      if (r12) {
        if (r19) {
          r17 = {x: null, y: null};
          r18 = r19.anchor;
          r18 = r18.x;
          r20 = r19.anchor;
          r20 = r20.width;
          r0 = 2;
          r1 = r20 / r0;
          r18 = r18 + r1;
          r17.x = r18;
          r18 = r19.anchor;
          r18 = r18.y;
          r19 = r19.anchor;
          r19 = r19.height;
          r0 = r19 / r0;
          r18 = r18 + r0;
          r17.y = r18;
          r10.current = r17;
        }
      }
      r10 = r10.current;
      r9[4] = r10;
      r7 = r7[13];
      r7 = Reflect.apply(r15, r2, [r7]);
      r7 = r7.useInnerOverlayBack;
      r7 = Reflect.apply(r7, r2, [r12, r14]);
      r15 = r4.useEffect;
      r7 = [];
      r7[0] = r12;
      r7[1] = r14;
      r4 = make29213(r9);
      r4 = Reflect.apply(r15, r2, [r4, r7]);
      r4 = {key: "media", icon: "media", label: null, onPress: null};
      r7 = "chat.launcher.media";
      r7 = Reflect.apply(r11, r2, [r7]);
      r4.label = r7;
      r4.onPress = r6;
      r6 = [];
      r6[0] = r4;
      r4 = {key: "file", icon: "file", label: null, onPress: null};
      r7 = "chat.launcher.file";
      r7 = Reflect.apply(r11, r2, [r7]);
      r4.label = r7;
      r4.onPress = r5;
      r6[1] = r4;
      r5 = r6.filter;
      r4 = make29214(r2);
      r11 = Reflect.apply(r5, r6, [r4]);
      r7 = r13[6];
      r6 = r7.jsxs;
      r15 = r13[3];
      r5 = r15.View;
      r4 = {ref: null, collapsable: false, style: null, pointerEvents: "box-none", onLayout: null, children: null};
      r4.ref = r16;
      r13 = r13[14];
      r13 = r13.layer;
      r4.style = r13;
      r4.onLayout = r8;
      r8 = null;
      if (r12) {
        r13 = r7.jsx;
        r12 = r15.Pressable;
        r7 = {style: null, onPress: null, accessibilityElementsHidden: true, importantForAccessibility: "no"};
        r15 = r15.StyleSheet;
        r15 = r15.absoluteFill;
        r7.style = r15;
        r7.onPress = r14;
        r8 = Reflect.apply(r13, r2, [r12, r7]);
      }
      r7 = [];
      r7[0] = r8;
      r8 = null;
      if (r10) {
        r10 = r11.map;
        r9 = make29215(r9);
        r8 = Reflect.apply(r10, r11, [r9]);
      }
      r7[1] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r4;
    }, env);
  }

  // F18413 · FanButton
  function make18413(env) {
    return H.capture(function FanButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r20 = H.scope(env);
            r8 = arg1;
            r19 = r13[0];
            r7 = r13[1];
            r9 = r7[7];
            r5 = void 0;
            r9 = Reflect.apply(r19, r5, [r9]);
            r9 = r9.c;
            r0 = 32;
            r9 = Reflect.apply(r9, r5, [r0]);
            r10 = r8.center;
            r14 = r8.index;
            r20[0] = r14;
            r15 = r8.icon;
            r17 = r8.label;
            r12 = r8.open;
            r20[1] = r12;
            r24 = r8.reduceMotion;
            r20[2] = r24;
            r18 = r8.colors;
            r16 = r8.onPress;
            r8 = r13[4];
            r11 = r8.useSharedValue;
            r0 = 0;
            r11 = Reflect.apply(r11, r5, [r0]);
            r20[3] = r11;
            r21 = r9[0];
            if (!(r21 === r14)) { block = 158; continue; }
            r21 = r9[1];
            if (!(r21 === r12)) { block = 158; continue; }
            r21 = r9[2];
            if (!(r21 === r11)) { block = 158; continue; }
            r21 = r9[3];
            if (!(r21 === r24)) { block = 158; continue; }
            r22 = r9[4];
            r21 = r9[5];
            block = 228; continue;
          case 158:
            r20 = make29216(r20);
            r23 = [];
            r23[0] = r12;
            r23[1] = r14;
            r23[2] = r24;
            r23[3] = r11;
            r9[r0] = r14;
            r0 = 1;
            r9[r0] = r12;
            r0 = 2;
            r9[r0] = r11;
            r0 = 3;
            r9[r0] = r24;
            r0 = 4;
            r9[r0] = r20;
            r0 = 5;
            r9[r0] = r23;
            r21 = r23;
            r22 = r20;
          case 228:
            r20 = r13[2];
            r20 = r20.useEffect;
            r20 = Reflect.apply(r20, r5, [r22, r21]);
            r20 = r8.useAnimatedStyle;
            r22 = r13[11];
            r21 = [];
            r21[0] = r22;
            r22 = r13[8];
            r21[1] = r22;
            r21[2] = r14;
            r21[3] = r11;
            r4 = r13[7];
            r21[4] = r4;
            r14 = H.scope(null);
            r14[0] = r5;
            r14[1] = r5;
            r14[2] = r5;
            r14[3] = r5;
            r27 = r21;
            r22 = H.begin(r27);
            r21 = r27;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r21 = r22;
            r4 = r21 === r5;
            r21 = void 0;
            if (r4) { block = 335; continue; }
            r21 = r23;
          case 335:
            r26 = void 0;
            if (r4) { block = 368; continue; }
            r23 = r27;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r24 = r22;
            r6 = r24 === r5;
            r26 = void 0;
            r4 = r6;
            if (r6) { block = 368; continue; }
            r26 = r23;
            r4 = r6;
          case 368:
            r14[0] = r26;
            r25 = void 0;
            if (r4) { block = 405; continue; }
            r23 = r27;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r24 = r22;
            r6 = r24 === r5;
            r25 = void 0;
            r4 = r6;
            if (r6) { block = 405; continue; }
            r25 = r23;
            r4 = r6;
          case 405:
            r14[1] = r25;
            r24 = void 0;
            if (r4) { block = 442; continue; }
            r23 = r27;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r28 = r22;
            r6 = r28 === r5;
            r24 = void 0;
            r4 = r6;
            if (r6) { block = 442; continue; }
            r24 = r23;
            r4 = r6;
          case 442:
            r14[2] = r24;
            r23 = void 0;
            if (r4) { block = 476; continue; }
            step = H.next(r22); if (step) { r27 = step.value; } else { r22 = r27 = void 0; };
            r28 = r22;
            r6 = r28 === r5;
            r23 = void 0;
            r4 = r6;
            if (r6) { block = 476; continue; }
            r23 = r27;
            r4 = r6;
          case 476:
            r14[3] = r23;
            if (r4) { block = 486; continue; }
            H.close(r22, false);
          case 486:
            r14 = make35173(r14);
            r22 = [];
            r22[0] = r26;
            r22[1] = r25;
            r22[2] = r24;
            r22[3] = r23;
            r14.__closure = r22;
            r0 = 1559974692105.0;
            r14.__workletHash = r0;
            r14.__initData = r21;
            r20 = Reflect.apply(r20, r5, [r14]);
            r14 = r8.useAnimatedStyle;
            r22 = r13[12];
            r21 = [];
            r21[0] = r22;
            r21[1] = r11;
            r11 = H.scope(null);
            r11[0] = r5;
            r24 = r21;
            r22 = H.begin(r24);
            r21 = r24;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r21 = r22;
            r4 = r21 === r5;
            r21 = void 0;
            if (r4) { block = 604; continue; }
            r21 = r23;
          case 604:
            r23 = void 0;
            if (r4) { block = 634; continue; }
            step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
            r25 = r22;
            r6 = r25 === r5;
            r23 = void 0;
            r4 = r6;
            if (r6) { block = 634; continue; }
            r23 = r24;
            r4 = r6;
          case 634:
            r11[0] = r23;
            if (r4) { block = 644; continue; }
            H.close(r22, false);
          case 644:
            r11 = make35174(r11);
            r22 = [];
            r22[0] = r23;
            r11.__closure = r22;
            r0 = 890531585542.0;
            r11.__workletHash = r0;
            r11.__initData = r21;
            r21 = Reflect.apply(r14, r5, [r11]);
            r11 = "none";
            if (!r12) { block = 701; continue; }
            r11 = "auto";
          case 701:
            r12 = r10.x;
            r0 = 21;
            r2 = r12 - r0;
            r10 = r10.y;
            r3 = r10 - r0;
            r10 = r9[6];
            if (!(r10 === r2)) { block = 744; continue; }
            r10 = r9[7];
            if (!(r10 === r3)) { block = 744; continue; }
            r14 = r9[8];
            block = 782; continue;
          case 744:
            r10 = {left: null, top: null};
            r10.left = r2;
            r10.top = r3;
            r1 = 6;
            r9[r1] = r2;
            r1 = 7;
            r9[r1] = r3;
            r1 = 8;
            r9[r1] = r10;
            r14 = r10;
          case 782:
            r10 = r9[9];
            if (!(r10 === r20)) { block = 804; continue; }
            r10 = r9[10];
            if (!(r10 === r14)) { block = 804; continue; }
            r10 = r9[11];
            block = 854; continue;
          case 804:
            r12 = r13[14];
            r22 = r12.slot;
            r12 = [];
            r12[0] = r22;
            r12[1] = r14;
            r12[2] = r20;
            r1 = 9;
            r9[r1] = r20;
            r1 = 10;
            r9[r1] = r14;
            r1 = 11;
            r9[r1] = r12;
            r10 = r12;
          case 854:
            r14 = r9[12];
            r12 = r18.border;
            if (!(r14 === r12)) { block = 887; continue; }
            r14 = r9[13];
            r12 = r18.menuBg;
            if (!(r14 === r12)) { block = 887; continue; }
            r20 = r9[14];
            block = 947; continue;
          case 887:
            r12 = {backgroundColor: null, borderColor: null};
            r14 = r18.menuBg;
            r12.backgroundColor = r14;
            r14 = r18.border;
            r12.borderColor = r14;
            r14 = r18.border;
            r1 = 12;
            r9[r1] = r14;
            r14 = r18.menuBg;
            r1 = 13;
            r9[r1] = r14;
            r1 = 14;
            r9[r1] = r12;
            r20 = r12;
          case 947:
            r12 = r9[15];
            if (!(r12 === r21)) { block = 969; continue; }
            r12 = r9[16];
            if (!(r12 === r20)) { block = 969; continue; }
            r14 = r9[17];
            block = 1019; continue;
          case 969:
            r12 = r13[14];
            r22 = r12.disc;
            r12 = [];
            r12[0] = r22;
            r12[1] = r20;
            r12[2] = r21;
            r1 = 15;
            r9[r1] = r21;
            r1 = 16;
            r9[r1] = r20;
            r1 = 17;
            r9[r1] = r12;
            r14 = r12;
          case 1019:
            r20 = r9[18];
            r12 = r18.text;
            if (!(r20 === r12)) { block = 1046; continue; }
            r12 = r9[19];
            if (!(r12 === r15)) { block = 1046; continue; }
            r12 = r9[20];
            block = 1128; continue;
          case 1046:
            r20 = r13[6];
            r20 = r20.jsx;
            r7 = r7[15];
            r7 = Reflect.apply(r19, r5, [r7]);
            r19 = r7.LauncherMenuIcon;
            r7 = {name: null, size: 14, color: null};
            r7.name = r15;
            r21 = r18.text;
            r7.color = r21;
            r7 = Reflect.apply(r20, r5, [r19, r7]);
            r18 = r18.text;
            r1 = 18;
            r9[r1] = r18;
            r1 = 19;
            r9[r1] = r15;
            r1 = 20;
            r9[r1] = r7;
            r12 = r7;
          case 1128:
            r7 = r9[21];
            if (!(r7 === r17)) { block = 1158; continue; }
            r7 = r9[22];
            if (!(r7 === r16)) { block = 1158; continue; }
            r7 = r9[23];
            if (!(r7 === r12)) { block = 1158; continue; }
            r15 = r9[24];
            block = 1246; continue;
          case 1158:
            r7 = r13[6];
            r19 = r7.jsx;
            r7 = r13[5];
            r18 = r7.default;
            r7 = {style: null, onPress: null, feedbackDisabled: true, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r20 = r13[14];
            r20 = r20.circle;
            r7.style = r20;
            r7.onPress = r16;
            r7.accessibilityLabel = r17;
            r7.children = r12;
            r7 = Reflect.apply(r19, r5, [r18, r7]);
            r9[r0] = r17;
            r0 = 22;
            r9[r0] = r16;
            r0 = 23;
            r9[r0] = r12;
            r0 = 24;
            r9[r0] = r7;
            r15 = r7;
          case 1246:
            r7 = r9[25];
            if (!(r7 === r15)) { block = 1268; continue; }
            r7 = r9[26];
            if (!(r7 === r14)) { block = 1268; continue; }
            r12 = r9[27];
            block = 1331; continue;
          case 1268:
            r7 = r13[6];
            r17 = r7.jsx;
            r7 = r8.default;
            r16 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r14;
            r7.children = r15;
            r7 = Reflect.apply(r17, r5, [r16, r7]);
            r0 = 25;
            r9[r0] = r15;
            r0 = 26;
            r9[r0] = r14;
            r0 = 27;
            r9[r0] = r7;
            r12 = r7;
          case 1331:
            r7 = r9[28];
            if (!(r7 === r12)) { block = 1361; continue; }
            r7 = r9[29];
            if (!(r7 === r11)) { block = 1361; continue; }
            r7 = r9[30];
            if (!(r7 === r10)) { block = 1361; continue; }
            r7 = r9[31];
            block = 1439; continue;
          case 1361:
            r13 = r13[6];
            r14 = r13.jsx;
            r8 = r8.default;
            r13 = r8.View;
            r8 = {pointerEvents: null, style: null, children: null};
            r8.pointerEvents = r11;
            r8.style = r10;
            r8.children = r12;
            r8 = Reflect.apply(r14, r5, [r13, r8]);
            r0 = 28;
            r9[r0] = r12;
            r0 = 29;
            r9[r0] = r11;
            r0 = 30;
            r9[r0] = r10;
            r0 = 31;
            r9[r0] = r8;
            r7 = r8;
          case 1439:
            return r7;
        }
      }
    }, env);
  }

  // F29213
  function make29213(env) {
    return H.capture(function fn29213() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r3 = env.p;
      r3 = r3[3];
      r5 = r3.BackHandler;
      r4 = r5.addEventListener;
      r3 = "hardwareBackPress";
      r2 = make35170(r2);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[0] = r2;
      r1 = make35171(r1);
      return r1;
    }, env);
  }

  // F29214
  function make29214(env) {
    return H.capture(function fn29214(arg1) {
      return arg1.onPress;
    }, env);
  }

  // F29215
  function make29215(env) {
    return H.capture(function fn29215(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[13];
      const value3 = {center: null, index: null, icon: null, label: null, open: null, reduceMotion: null, colors: null, onPress: null};
      const value4 = env[4];
      value3.center = value4;
      value3.index = arg2;
      const get_icon = arg1.icon;
      value3.icon = get_icon;
      const get_label = arg1.label;
      value3.label = get_label;
      const value5 = env[0];
      value3.open = value5;
      const value6 = env[3];
      value3.reduceMotion = value6;
      const value7 = env[2];
      value3.colors = value7;
      value3.onPress = make35172(scope);
      const get_key = arg1.key;
      return get_jsx(value2, value3, get_key);
    }, env);
  }

  // F29216 · t1
  function make29216(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = r4[2];
      r2 = false;
      if (!(!(r3 === r2))) {
        r5 = r4[3];
        r3 = r4[1];
        r6 = env.p;
        r7 = r6[4];
        if (!(r3)) {
          r8 = r7.withSpring;
          r9 = r6[0];
          r3 = r6[1];
          r3 = r3[14];
          r2 = void 0;
          r3 = Reflect.apply(r9, r2, [r3]);
          r3 = r3.SPRING;
          r3 = r3.control;
          r0 = 0;
          r3 = Reflect.apply(r8, r2, [r0, r3]);
        } else {
          r7 = r7.withDelay;
          r8 = r4[0];
          r2 = r6[9];
          r0 = r8 * r2;
          r8 = r6[4];
          r8 = r8.withSpring;
          r9 = r6[0];
          r6 = r6[1];
          r6 = r6[14];
          r2 = void 0;
          r6 = Reflect.apply(r9, r2, [r6]);
          r6 = r6.SPRING;
          r6 = r6.control;
          r1 = 1;
          r6 = Reflect.apply(r8, r2, [r1, r6]);
          r3 = Reflect.apply(r7, r2, [r0, r6]);
        }
        r5.value = r3;
        r2 = void 0;
        return r2;
      }
      r3 = r4[3];
      r4 = r4[1];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F35170
  function make35170(env) {
    return H.capture(function fn35170() {
      const value = env[1];
      value();
      return true;
    }, env);
  }

  // F35171
  function make35171(env) {
    return H.capture(function fn35171() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F35172 · onPress
  function make35172(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      value();
      const value2 = env[0];
      const get_onPress = value2.onPress;
      Reflect.apply(get_onPress, value2, []);
      return void 0;
    }, env);
  }

  // F35173 · FanLauncherMenuTsx1
  function make35173(env) {
    return H.capture(function FanLauncherMenuTsx1() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value[value2];
      const value4 = {opacity: null, transform: null};
      const value5 = env[2];
      const get_value = value5.value;
      value4.opacity = get_value;
      const value6 = {translateX: null};
      const global_Math = H.globalValue("Math");
      const get_sin = global_Math.sin;
      const value7 = Reflect.apply(get_sin, global_Math, [value3]);
      const value8 = env[3];
      const value9 = value7 * value8;
      const get_value2 = value5.value;
      const value10 = value9 * get_value2;
      value6.translateX = value10;
      const value11 = [];
      value11[0] = value6;
      const value12 = {translateY: null};
      const global_Math2 = H.globalValue("Math");
      const get_cos = global_Math2.cos;
      const value13 = Reflect.apply(get_cos, global_Math2, [value3]);
      const value14 = -value13;
      const value15 = value14 * value8;
      const get_value3 = value5.value;
      const value16 = value15 * get_value3;
      value12.translateY = value16;
      value11[1] = value12;
      const value17 = {scale: null};
      const get_value4 = value5.value;
      value17.scale = get_value4;
      value11[2] = value17;
      value4.transform = value11;
      return value4;
    }, env);
  }

  // F35174 · FanLauncherMenuTsx2
  function make35174(env) {
    return H.capture(function FanLauncherMenuTsx2() {
      const value = {elevation: null, shadowOpacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = 8 * get_value;
      value.elevation = value3;
      const get_value2 = value2.value;
      const get_26 = 0.26;
      const value4 = get_26 * get_value2;
      value.shadowOpacity = value4;
      return value;
    }, env);
  }

  return make2819(void 0);
};
