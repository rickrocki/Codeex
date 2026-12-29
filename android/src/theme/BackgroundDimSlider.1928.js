// Metro 1928 · BackgroundDimSlider
module.exports = function(H) {
  // F1929
  function make1929(env) {
    return H.capture(function module1928(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13593(scope);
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
      const get_1 = 0.1;
      scope[7] = get_1;
      const value13 = {elevation: 3, shadowOpacity: 0.3, shadowRadius: 4};
      scope[8] = value13;
      const value14 = {code: "(function BackgroundDimSliderTsx1(x,w){let[backgroundDimFromProgress]=this.__closure;return backgroundDimFromProgress(x/(w||1));})"};
      scope[9] = value14;
      const value15 = {code: "(function BackgroundDimSliderTsx2(event){let[scrim,at,width]=this.__closure;scrim.value=at(event.x,width.value);})"};
      scope[10] = value15;
      const value16 = {code: "(function BackgroundDimSliderTsx3(event_0){let[scrim,at,width]=this.__closure;scrim.value=at(event_0.x,width.value);})"};
      scope[11] = value16;
      const value17 = {code: "(function BackgroundDimSliderTsx4(){let[runOnJS,commit,scrim]=this.__closure;runOnJS(commit)(scrim.value);})"};
      scope[12] = value17;
      const value18 = {code: "(function BackgroundDimSliderTsx5(event_1,success){let[scrim,at,width,runOnJS,commit]=this.__closure;if(!success)return;scrim.value=at(event_1.x,width.value);runOnJS(commit)(scrim.value);})"};
      scope[13] = value18;
      const value19 = {code: "(function BackgroundDimSliderTsx6(){let[backgroundDimProgress,scrim,width]=this.__closure;return{width:backgroundDimProgress(scrim.value)*width.value};})"};
      scope[14] = value19;
      const value20 = {code: "(function BackgroundDimSliderTsx7(){let[backgroundDimProgress,scrim,width]=this.__closure;return{left:backgroundDimProgress(scrim.value)*width.value};})"};
      scope[15] = value20;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {titleRow: null, title: null, resetLabel: null, touchArea: null, track: null, fill: null, knob: null, scale: null, scaleLabel: null};
      const value22 = {marginTop: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8};
      value21.titleRow = value22;
      const value23 = {fontSize: 12, fontWeight: "600"};
      value21.title = value23;
      const value24 = {fontSize: 12, fontWeight: "600"};
      value21.resetLabel = value24;
      const value25 = {height: 40, justifyContent: "center", overflow: "visible"};
      value21.touchArea = value25;
      const value26 = {position: "absolute", left: 0, right: 0, height: 5, borderRadius: 2.5};
      value21.track = value26;
      const value27 = {position: "absolute", left: 0, height: 5, borderRadius: 2.5};
      value21.fill = value27;
      const value28 = {position: "absolute", top: 10, marginLeft: -10, width: 20, height: 20, borderRadius: 10, backgroundColor: null, shadowColor: null, shadowOffset: null};
      const value29 = dependencies[13];
      const imported9 = metroRequire(value29);
      const get_colors = imported9.colors;
      const get_white = get_colors.white;
      value28.backgroundColor = get_white;
      const value30 = dependencies[14];
      const imported10 = metroRequire(value30);
      const get_ink = imported10.ink;
      const get_shadow = get_ink.shadow;
      value28.shadowColor = get_shadow;
      const value31 = {width: 0, height: 1};
      value28.shadowOffset = value31;
      H.spread(value28, value13);
      value21.knob = value28;
      const value32 = {flexDirection: "row", justifyContent: "space-between", marginTop: 2, paddingHorizontal: 2};
      value21.scale = value32;
      const value33 = {fontSize: 11};
      value21.scaleLabel = value33;
      const value34 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[16] = value34;
      return void 0;
    }, env);
  }

  // F13593 · BackgroundDimSlider
  function make13593(env) {
    return H.capture(function BackgroundDimSlider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      r20 = H.scope(env);
      r4 = arg1;
      r8 = r4.value;
      r20[0] = r8;
      r11 = r4.scrim;
      r20[1] = r11;
      r6 = r4.onCommit;
      r20[2] = r6;
      r27 = r4.disabled;
      r2 = void 0;
      if (!(!(r27 === r2))) {
        r27 = false;
      }
      r20[3] = r27;
      r22 = r4.hideKnob;
      if (!(!(r22 === r2))) {
        r22 = false;
      }
      r12 = env;
      r36 = r4.resetLabel;
      r33 = r4.onReset;
      r20[4] = r2;
      r20[5] = r2;
      r10 = r12[0];
      r9 = r12[1];
      r4 = r9[7];
      r4 = Reflect.apply(r10, r2, [r4]);
      r4 = r4.useT;
      r16 = Reflect.apply(r4, r2, []);
      r4 = r9[8];
      r4 = Reflect.apply(r10, r2, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r2, []);
      r18 = r4.colors;
      r4 = r12[4];
      r5 = r4.useSharedValue;
      r0 = 0;
      r5 = Reflect.apply(r5, r2, [r0]);
      r20[4] = r5;
      r7 = r9[9];
      r7 = Reflect.apply(r10, r2, [r7]);
      r13 = r7.useScreenFadeShadowOff;
      r7 = r12[8];
      r25 = Reflect.apply(r13, r2, [r7]);
      r7 = r12[2];
      r14 = r7.useCallback;
      r13 = [];
      r13[0] = r6;
      r6 = make24513(r20);
      r6 = Reflect.apply(r14, r2, [r6, r13]);
      r20[5] = r6;
      r13 = r7.useMemo;
      r7 = [];
      r7[0] = r11;
      r7[1] = r5;
      r7[2] = r6;
      r7[3] = r27;
      r6 = make24514(r20);
      r7 = Reflect.apply(r13, r2, [r6, r7]);
      r6 = r9[12];
      r6 = Reflect.apply(r10, r2, [r6]);
      r6 = r6.useDrawerSwipeGuard;
      r1 = !r27;
      r14 = Reflect.apply(r6, r2, [r7, r1]);
      r7 = r4.useAnimatedStyle;
      r6 = r12[14];
      r13 = [];
      r13[0] = r6;
      r6 = r9[10];
      r6 = Reflect.apply(r10, r2, [r6]);
      r6 = r6.backgroundDimProgress;
      r13[1] = r6;
      r13[2] = r11;
      r13[3] = r5;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r23 = r13;
      r15 = H.begin(r23);
      r13 = r23;
      step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
      r13 = r15;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r17;
      }
      r21 = void 0;
      if (!(r1)) {
        r17 = r23;
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r19 = r15;
        r3 = r19 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r17;
          r1 = r3;
        }
      }
      r6[0] = r21;
      r19 = void 0;
      if (!(r1)) {
        r17 = r23;
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r24 = r15;
        r3 = r24 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r17;
          r1 = r3;
        }
      }
      r6[1] = r19;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r24 = r15;
        r3 = r24 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r23;
          r1 = r3;
        }
      }
      r6[2] = r17;
      if (!(r1)) {
        H.close(r15, false);
      }
      r6 = make32780(r6);
      r15 = [];
      r15[0] = r21;
      r15[1] = r19;
      r15[2] = r17;
      r6.__closure = r15;
      r0 = 1671431529861.0;
      r6.__workletHash = r0;
      r6.__initData = r13;
      r29 = Reflect.apply(r7, r2, [r6]);
      r6 = r4.useAnimatedStyle;
      r13 = r12[15];
      r7 = [];
      r7[0] = r13;
      r13 = r9[10];
      r13 = Reflect.apply(r10, r2, [r13]);
      r13 = r13.backgroundDimProgress;
      r7[1] = r13;
      r7[2] = r11;
      r7[3] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r19 = r7;
      r11 = H.begin(r19);
      r7 = r19;
      step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
      r7 = r11;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r13;
      }
      r17 = void 0;
      if (!(r1)) {
        r13 = r19;
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r15 = r11;
        r3 = r15 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r13;
          r1 = r3;
        }
      }
      r5[0] = r17;
      r15 = void 0;
      if (!(r1)) {
        r13 = r19;
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r21 = r11;
        r3 = r21 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r13;
          r1 = r3;
        }
      }
      r5[1] = r15;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r19 = step.value; } else { r11 = r19 = void 0; };
        r21 = r11;
        r3 = r21 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r19;
          r1 = r3;
        }
      }
      r5[2] = r13;
      if (!(r1)) {
        H.close(r11, false);
      }
      r5 = make32781(r5);
      r11 = [];
      r11[0] = r17;
      r11[1] = r15;
      r11[2] = r13;
      r5.__closure = r11;
      r0 = 6048678933241.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r26 = Reflect.apply(r6, r2, [r5]);
      r5 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.round;
      r7 = r9[10];
      r7 = Reflect.apply(r10, r2, [r7]);
      r7 = r7.backgroundDimProgress;
      r7 = Reflect.apply(r7, r2, [r8]);
      r0 = 100;
      r0 = r7 * r0;
      r24 = Reflect.apply(r5, r6, [r0]);
      r13 = r12[6];
      r6 = r13.jsxs;
      r8 = r12[3];
      r5 = r8.View;
      r17 = r13.jsxs;
      r11 = r8.View;
      r7 = {style: null, children: null};
      r15 = r12[16];
      r19 = r15.titleRow;
      r7.style = r19;
      r28 = r13.jsx;
      r12 = r12[5];
      r21 = r12.default;
      r19 = {style: null, children: null};
      r30 = r15.title;
      r23 = [];
      r23[0] = r30;
      r30 = {color: null};
      r31 = r18.textMuted;
      r30.color = r31;
      r23[1] = r30;
      r19.style = r23;
      r23 = "settings.brand.backgroundDimLabel";
      r30 = Reflect.apply(r16, r2, [r23]);
      r19.children = r30;
      r21 = Reflect.apply(r28, r2, [r21, r19]);
      r19 = [];
      r19[0] = r21;
      r28 = null;
      if (r36) {
        r28 = null;
        if (r33) {
          r32 = r13.jsx;
          r31 = r8.TouchableOpacity;
          r30 = {onPress: null, activeOpacity: 0.7, accessibilityRole: "button", hitSlop: 6, children: null};
          r30.onPress = r33;
          r35 = r13.jsx;
          r34 = r12.default;
          r33 = {style: null, children: null};
          r38 = r15.resetLabel;
          r37 = [];
          r37[0] = r38;
          r38 = {color: null};
          r39 = r18.primary;
          r38.color = r39;
          r37[1] = r38;
          r33.style = r37;
          r33.children = r36;
          r33 = Reflect.apply(r35, r2, [r34, r33]);
          r30.children = r33;
          r28 = Reflect.apply(r32, r2, [r31, r30]);
        }
      }
      r19[1] = r28;
      r7.children = r19;
      r11 = Reflect.apply(r17, r2, [r11, r7]);
      r7 = [];
      r7[0] = r11;
      r11 = r13.jsx;
      r9 = r9[11];
      r9 = Reflect.apply(r10, r2, [r9]);
      r10 = r9.GestureDetector;
      r9 = {gesture: null, children: null};
      r9.gesture = r14;
      r19 = r13.jsxs;
      r17 = r8.View;
      r14 = {style: null, onLayout: null, accessibilityRole: "adjustable", accessibilityLabel: null, accessibilityState: null, accessibilityValue: null, accessibilityActions: null, onAccessibilityAction: null, children: null};
      r28 = r15.touchArea;
      r14.style = r28;
      r28 = make24515(r20);
      r14.onLayout = r28;
      r23 = Reflect.apply(r16, r2, [r23]);
      r14.accessibilityLabel = r23;
      r23 = {disabled: null};
      r23.disabled = r27;
      r14.accessibilityState = r23;
      r23 = {min: 0, max: 100, now: null};
      r23.now = r24;
      r14.accessibilityValue = r23;
      r23 = [];
      r24 = {name: "increment"};
      r23[0] = r24;
      r24 = {name: "decrement"};
      r23[1] = r24;
      r14.accessibilityActions = r23;
      r20 = make24516(r20);
      r14.onAccessibilityAction = r20;
      r24 = r13.jsx;
      r23 = r8.View;
      r20 = {style: null};
      r28 = r15.track;
      r27 = [];
      r27[0] = r28;
      r28 = {backgroundColor: null};
      r30 = r18.border;
      r28.backgroundColor = r30;
      r27[1] = r28;
      r20.style = r27;
      r23 = Reflect.apply(r24, r2, [r23, r20]);
      r20 = [];
      r20[0] = r23;
      r27 = r13.jsx;
      r23 = r4.default;
      r24 = r23.View;
      r23 = {pointerEvents: "none", style: null};
      r30 = r15.fill;
      r28 = [];
      r28[0] = r30;
      r30 = {backgroundColor: null};
      r31 = r18.primary;
      r30.backgroundColor = r31;
      r28[1] = r30;
      r28[2] = r29;
      r23.style = r28;
      r23 = Reflect.apply(r27, r2, [r24, r23]);
      r20[1] = r23;
      r21 = null;
      if (!(r22)) {
        r23 = r13.jsx;
        r4 = r4.default;
        r22 = r4.View;
        r4 = {pointerEvents: "none", style: null};
        r27 = r15.knob;
        r24 = [];
        r24[0] = r27;
        r24[1] = r26;
        r24[2] = r25;
        r4.style = r24;
        r21 = Reflect.apply(r23, r2, [r22, r4]);
      }
      r4 = {children: null};
      r20[2] = r21;
      r14.children = r20;
      r14 = Reflect.apply(r19, r2, [r17, r14]);
      r9.children = r14;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r7[1] = r9;
      r10 = r13.jsxs;
      r9 = r8.View;
      r8 = {style: null, children: null};
      r11 = r15.scale;
      r8.style = r11;
      r17 = r13.jsx;
      r14 = r12.default;
      r11 = {style: null, children: null};
      r20 = r15.scaleLabel;
      r19 = [];
      r19[0] = r20;
      r20 = {color: null};
      r21 = r18.textMuted;
      r20.color = r21;
      r19[1] = r20;
      r11.style = r19;
      r19 = "settings.brand.backgroundDimClear";
      r19 = Reflect.apply(r16, r2, [r19]);
      r11.children = r19;
      r14 = Reflect.apply(r17, r2, [r14, r11]);
      r11 = [];
      r11[0] = r14;
      r14 = r13.jsx;
      r13 = r12.default;
      r12 = {style: null, children: null};
      r17 = r15.scaleLabel;
      r15 = [];
      r15[0] = r17;
      r17 = {color: null};
      r18 = r18.textMuted;
      r17.color = r18;
      r15[1] = r17;
      r12.style = r15;
      r15 = "settings.brand.backgroundDimFaint";
      r15 = Reflect.apply(r16, r2, [r15]);
      r12.children = r15;
      r12 = Reflect.apply(r14, r2, [r13, r12]);
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      r7[2] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r4;
    }, env);
  }

  // F24513
  function make24513(env) {
    return H.capture(function fn24513(arg1) {
      const value = env[2];
      value(arg1);
      return void 0;
    }, env);
  }

  // F24514
  function make24514(env) {
    return H.capture(function fn24514() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r10 = env.p;
      r4 = r10[9];
      r7 = [];
      r7[0] = r4;
      r5 = r10[0];
      r4 = r10[1];
      r6 = r4[10];
      r2 = void 0;
      r6 = Reflect.apply(r5, r2, [r6]);
      r6 = r6.backgroundDimFromProgress;
      r7[1] = r6;
      r8 = H.scope(null);
      r8[0] = r2;
      r11 = r7;
      r6 = H.begin(r11);
      r7 = r11;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r7 = r6;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r12 = r6;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r8[0] = r9;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = env;
      r13 = make37024(r8);
      r8 = [];
      r8[0] = r9;
      r13.__closure = r8;
      r0 = 1643801206049.0;
      r13.__workletHash = r0;
      r13.__initData = r7;
      r7 = r4[11];
      r7 = Reflect.apply(r5, r2, [r7]);
      r8 = r7.Gesture;
      r7 = r8.Pan;
      r8 = Reflect.apply(r7, r8, []);
      r7 = r8.enabled;
      r15 = r6[3];
      r1 = !r15;
      r9 = Reflect.apply(r7, r8, [r1]);
      r8 = r9.onStart;
      r7 = r10[10];
      r11 = [];
      r11[0] = r7;
      r14 = r6[1];
      r11[1] = r14;
      r11[2] = r13;
      r12 = r6[4];
      r11[3] = r12;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r20 = r11;
      r16 = H.begin(r20);
      r11 = r20;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r11 = r16;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r17;
      }
      r19 = void 0;
      if (!(r1)) {
        r17 = r20;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r17;
          r1 = r3;
        }
      }
      r7[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r17 = r20;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r21 = r16;
        r3 = r21 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r17;
          r1 = r3;
        }
      }
      r7[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
        r21 = r16;
        r3 = r21 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r20;
          r1 = r3;
        }
      }
      r7[2] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r7 = make37025(r7);
      r16 = [];
      r16[0] = r19;
      r16[1] = r18;
      r16[2] = r17;
      r7.__closure = r16;
      r0 = 14897744874972.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r9 = Reflect.apply(r8, r9, [r7]);
      r8 = r9.onUpdate;
      r7 = r10[11];
      r11 = [];
      r11[0] = r7;
      r11[1] = r14;
      r11[2] = r13;
      r11[3] = r12;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r20 = r11;
      r16 = H.begin(r20);
      r11 = r20;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r11 = r16;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r17;
      }
      r19 = void 0;
      if (!(r1)) {
        r17 = r20;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r17;
          r1 = r3;
        }
      }
      r7[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r17 = r20;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r21 = r16;
        r3 = r21 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r17;
          r1 = r3;
        }
      }
      r7[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
        r21 = r16;
        r3 = r21 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r20;
          r1 = r3;
        }
      }
      r7[2] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r7 = make37026(r7);
      r16 = [];
      r16[0] = r19;
      r16[1] = r18;
      r16[2] = r17;
      r7.__closure = r16;
      r0 = 15394917564413.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r9 = Reflect.apply(r8, r9, [r7]);
      r8 = r9.onFinalize;
      r7 = r10[12];
      r16 = [];
      r16[0] = r7;
      r11 = r10[4];
      r7 = r11.runOnJS;
      r16[1] = r7;
      r6 = r6[5];
      r16[2] = r6;
      r16[3] = r14;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r21 = r16;
      r17 = H.begin(r21);
      r16 = r21;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r16 = r17;
      r1 = r16 === r2;
      r16 = void 0;
      if (!(r1)) {
        r16 = r18;
      }
      r20 = void 0;
      if (!(r1)) {
        r18 = r21;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r18;
          r1 = r3;
        }
      }
      r7[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r18 = r21;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r22 = r17;
        r3 = r22 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r18;
          r1 = r3;
        }
      }
      r7[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
        r22 = r17;
        r3 = r22 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r21;
          r1 = r3;
        }
      }
      r7[2] = r18;
      if (!(r1)) {
        H.close(r17, false);
      }
      r7 = make37027(r7);
      r17 = [];
      r17[0] = r20;
      r17[1] = r19;
      r17[2] = r18;
      r7.__closure = r17;
      r0 = 1110313439609.0;
      r7.__workletHash = r0;
      r7.__initData = r16;
      r7 = Reflect.apply(r8, r9, [r7]);
      r8 = r4[11];
      r8 = Reflect.apply(r5, r2, [r8]);
      r9 = r8.Gesture;
      r8 = r9.Tap;
      r9 = Reflect.apply(r8, r9, []);
      r8 = r9.enabled;
      r1 = !r15;
      r9 = Reflect.apply(r8, r9, [r1]);
      r8 = r9.maxDuration;
      r0 = 5000;
      r9 = Reflect.apply(r8, r9, [r0]);
      r8 = r9.onEnd;
      r15 = r10[13];
      r10 = [];
      r10[0] = r15;
      r10[1] = r14;
      r10[2] = r13;
      r10[3] = r12;
      r11 = r11.runOnJS;
      r10[4] = r11;
      r10[5] = r6;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r17 = r10;
      r11 = H.begin(r17);
      r10 = r17;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r16 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r12;
          r1 = r3;
        }
      }
      r6[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r12;
          r1 = r3;
        }
      }
      r6[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r6[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r18 = r11;
        r3 = r18 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r6[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r18 = r11;
        r3 = r18 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r17;
          r1 = r3;
        }
      }
      r6[4] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r6 = make37028(r6);
      r11 = [];
      r11[0] = r16;
      r11[1] = r15;
      r11[2] = r14;
      r11[3] = r13;
      r11[4] = r12;
      r6.__closure = r11;
      r0 = 13057285213009.0;
      r6.__workletHash = r0;
      r6.__initData = r10;
      r6 = Reflect.apply(r8, r9, [r6]);
      r4 = r4[11];
      r4 = Reflect.apply(r5, r2, [r4]);
      r5 = r4.Gesture;
      r4 = r5.Race;
      r4 = Reflect.apply(r4, r5, [r7, r6]);
      return r4;
    }, env);
  }

  // F24515 · onLayout
  function make24515(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[4];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      value.value = get_width;
      return void 0;
    }, env);
  }

  // F24516 · onAccessibilityAction
  function make24516(env) {
    return H.capture(function onAccessibilityAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r3 = r2.actionName;
      r0 = -0.1;
      r2 = "increment";
      if (!(!(r3 === r2))) {
        r2 = env.p;
        r0 = r2[7];
      }
      r2 = env;
      r3 = r2[5];
      r4 = env.p;
      r6 = r4[0];
      r5 = r4[1];
      r4 = r5[10];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.backgroundDimFromProgress;
      r5 = r5[10];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.backgroundDimProgress;
      r2 = r2[0];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2 + r0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F32780 · BackgroundDimSliderTsx6
  function make32780(env) {
    return H.capture(function BackgroundDimSliderTsx6() {
      const value = {width: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = value2(get_value);
      const value5 = env[2];
      const get_value2 = value5.value;
      const value6 = value4 * get_value2;
      value.width = value6;
      return value;
    }, env);
  }

  // F32781 · BackgroundDimSliderTsx7
  function make32781(env) {
    return H.capture(function BackgroundDimSliderTsx7() {
      const value = {left: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = value2(get_value);
      const value5 = env[2];
      const get_value2 = value5.value;
      const value6 = value4 * get_value2;
      value.left = value6;
      return value;
    }, env);
  }

  // F37024 · BackgroundDimSliderTsx1
  function make37024(env) {
    return H.capture(function BackgroundDimSliderTsx1(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg2;
      r2 = env;
      r3 = r2[0];
      if (!(r4)) {
        r4 = 1;
      }
      r2 = arg1;
      r2 = r2 / r4;
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F37025 · BackgroundDimSliderTsx2
  function make37025(env) {
    return H.capture(function BackgroundDimSliderTsx2(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_x = arg1.x;
      const value3 = env[2];
      const get_value = value3.value;
      const value4 = value2(get_x, get_value);
      value.value = value4;
      return void 0;
    }, env);
  }

  // F37026 · BackgroundDimSliderTsx3
  function make37026(env) {
    return H.capture(function BackgroundDimSliderTsx3(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_x = arg1.x;
      const value3 = env[2];
      const get_value = value3.value;
      const value4 = value2(get_x, get_value);
      value.value = value4;
      return void 0;
    }, env);
  }

  // F37027 · BackgroundDimSliderTsx4
  function make37027(env) {
    return H.capture(function BackgroundDimSliderTsx4() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      const value4 = env[2];
      const get_value = value4.value;
      value3(get_value);
      return void 0;
    }, env);
  }

  // F37028 · BackgroundDimSliderTsx5
  function make37028(env) {
    return H.capture(function BackgroundDimSliderTsx5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg2;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r3 = arg1;
      r1 = r2[0];
      r5 = r2[1];
      r4 = r3.x;
      r3 = r2[2];
      r3 = r3.value;
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r1.value = r3;
      r3 = r2[3];
      r2 = r2[4];
      r2 = Reflect.apply(r3, r0, [r2]);
      r1 = r1.value;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make1929(void 0);
};
