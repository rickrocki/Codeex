// Metro 1933 · FontScaleSlider
module.exports = function(H) {
  // F1934
  function make1934(env) {
    return H.capture(function module1933(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13610(scope);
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
      const value13 = {elevation: 3, shadowOpacity: 0.3, shadowRadius: 4};
      scope[7] = value13;
      const value14 = {code: "(function FontScaleSliderTsx1(x,w){return Math.min(1,Math.max(0,x/(w||1)));})"};
      scope[8] = value14;
      const value15 = {code: "(function FontScaleSliderTsx2(event){let[progress,at,width]=this.__closure;progress.value=at(event.x,width.value);})"};
      scope[9] = value15;
      const value16 = {code: "(function FontScaleSliderTsx3(event_0){let[progress,at,width]=this.__closure;progress.value=at(event_0.x,width.value);})"};
      scope[10] = value16;
      const value17 = {code: "(function FontScaleSliderTsx4(){let[runOnJS,commit,progress]=this.__closure;runOnJS(commit)(progress.value);})"};
      scope[11] = value17;
      const value18 = {code: "(function FontScaleSliderTsx5(event_1,success){let[progress,at,width,runOnJS,commit]=this.__closure;if(!success)return;progress.value=at(event_1.x,width.value);runOnJS(commit)(progress.value);})"};
      scope[12] = value18;
      const value19 = {code: "(function FontScaleSliderTsx6(){let[progress,width]=this.__closure;return{width:progress.value*width.value};})"};
      scope[13] = value19;
      const value20 = {code: "(function FontScaleSliderTsx7(){let[progress,width]=this.__closure;return{left:progress.value*width.value};})"};
      scope[14] = value20;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {titleRow: null, title: null, followLabel: null, touchArea: null, track: null, fill: null, knob: null, scale: null, scaleLabel: null};
      const value22 = {marginTop: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8};
      value21.titleRow = value22;
      const value23 = {fontSize: 13, fontWeight: "600"};
      value21.title = value23;
      const value24 = {fontSize: 12, fontWeight: "600"};
      value21.followLabel = value24;
      const value25 = {height: 40, justifyContent: "center", overflow: "visible"};
      value21.touchArea = value25;
      const value26 = {position: "absolute", left: 0, right: 0, height: 5, borderRadius: 2.5};
      value21.track = value26;
      const value27 = {position: "absolute", left: 0, height: 5, borderRadius: 2.5};
      value21.fill = value27;
      const value28 = {position: "absolute", top: 10, marginLeft: -10, width: 20, height: 20, borderRadius: 10, backgroundColor: null, shadowColor: null, shadowOffset: null};
      const value29 = dependencies[12];
      const imported9 = metroRequire(value29);
      const get_colors = imported9.colors;
      const get_white = get_colors.white;
      value28.backgroundColor = get_white;
      const value30 = dependencies[13];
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
      scope[15] = value34;
      return void 0;
    }, env);
  }

  // F13610 · FontScaleSlider
  function make13610(env) {
    return H.capture(function FontScaleSlider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      r6 = env;
      r23 = H.scope(env);
      r7 = arg1;
      r9 = r7.value;
      r10 = r7.fallback;
      r25 = r7.label;
      r11 = r7.progress;
      r23[0] = r11;
      r8 = r7.onCommit;
      r23[1] = r8;
      r33 = r7.followLabel;
      r27 = r7.onFollowGlobal;
      r2 = void 0;
      r23[2] = r2;
      r23[3] = r2;
      r23[4] = r2;
      r19 = r6[0];
      r17 = r6[1];
      r7 = r17[7];
      r7 = Reflect.apply(r19, r2, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r2, []);
      r22 = r7.colors;
      r24 = r6[4];
      r7 = r24.useSharedValue;
      r0 = 0;
      r7 = Reflect.apply(r7, r2, [r0]);
      r23[2] = r7;
      r12 = r17[8];
      r12 = Reflect.apply(r19, r2, [r12]);
      r13 = r12.useScreenFadeShadowOff;
      r12 = r6[7];
      r28 = Reflect.apply(r13, r2, [r12]);
      r5 = null;
      if (!(!(r9 == r5))) {
        r9 = r10;
      }
      r23[3] = r9;
      r10 = r6[2];
      r13 = r10.useCallback;
      r12 = [];
      r12[0] = r8;
      r8 = make24520(r23);
      r8 = Reflect.apply(r13, r2, [r8, r12]);
      r23[4] = r8;
      r12 = r10.useMemo;
      r10 = [];
      r10[0] = r11;
      r10[1] = r8;
      r8 = make24521(r23);
      r10 = Reflect.apply(r12, r2, [r8, r10]);
      r8 = r17[11];
      r8 = Reflect.apply(r19, r2, [r8]);
      r8 = r8.useDrawerSwipeGuard;
      r16 = Reflect.apply(r8, r2, [r10]);
      r10 = r24.useAnimatedStyle;
      r8 = r6[13];
      r12 = [];
      r12[0] = r8;
      r12[1] = r11;
      r12[2] = r7;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r18 = r12;
      r13 = H.begin(r18);
      r12 = r18;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r3 = r12 === r2;
      r12 = void 0;
      if (!(r3)) {
        r12 = r14;
      }
      r15 = void 0;
      if (!(r3)) {
        r14 = r18;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r20 = r13;
        r4 = r20 === r2;
        r15 = void 0;
        r3 = r4;
        if (!(r4)) {
          r15 = r14;
          r3 = r4;
        }
      }
      r8[0] = r15;
      r14 = void 0;
      if (!(r3)) {
        step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
        r20 = r13;
        r4 = r20 === r2;
        r14 = void 0;
        r3 = r4;
        if (!(r4)) {
          r14 = r18;
          r3 = r4;
        }
      }
      r8[1] = r14;
      if (!(r3)) {
        H.close(r13, false);
      }
      r8 = make32782(r8);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r8.__closure = r13;
      r0 = 8174006389229.0;
      r8.__workletHash = r0;
      r8.__initData = r12;
      r31 = Reflect.apply(r10, r2, [r8]);
      r8 = r24.useAnimatedStyle;
      r12 = r6[14];
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r10[2] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r14 = r10;
      r11 = H.begin(r14);
      r10 = r14;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r3 = r10 === r2;
      r10 = void 0;
      if (!(r3)) {
        r10 = r12;
      }
      r13 = void 0;
      if (!(r3)) {
        r12 = r14;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r15 = r11;
        r4 = r15 === r2;
        r13 = void 0;
        r3 = r4;
        if (!(r4)) {
          r13 = r12;
          r3 = r4;
        }
      }
      r7[0] = r13;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r15 = r11;
        r4 = r15 === r2;
        r12 = void 0;
        r3 = r4;
        if (!(r4)) {
          r12 = r14;
          r3 = r4;
        }
      }
      r7[1] = r12;
      if (!(r3)) {
        H.close(r11, false);
      }
      r7 = make32783(r7);
      r11 = [];
      r11[0] = r13;
      r11[1] = r12;
      r7.__closure = r11;
      r0 = 3706872081809.0;
      r7.__workletHash = r0;
      r7.__initData = r10;
      r29 = Reflect.apply(r8, r2, [r7]);
      r7 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.round;
      r0 = 100;
      r1 = r9 * r0;
      r7 = Reflect.apply(r7, r8, [r1]);
      r1 = r7 / r0;
      r15 = r6[6];
      r8 = r15.jsxs;
      r10 = r6[3];
      r7 = r10.View;
      r12 = r15.jsxs;
      r11 = r10.View;
      r9 = {style: null, children: null};
      r20 = r6[15];
      r13 = r20.titleRow;
      r9.style = r13;
      r18 = r15.jsx;
      r14 = r6[5];
      r13 = r14.default;
      r6 = {style: null, children: null};
      r26 = r20.title;
      r21 = [];
      r21[0] = r26;
      r26 = {color: null};
      r30 = r22.text;
      r26.color = r30;
      r21[1] = r26;
      r6.style = r21;
      r6.children = r25;
      r6 = Reflect.apply(r18, r2, [r13, r6]);
      r13 = [];
      r13[0] = r6;
      r18 = null;
      if (r33) {
        r18 = null;
        if (r27) {
          r26 = r15.jsx;
          r21 = r10.TouchableOpacity;
          r6 = {onPress: null, activeOpacity: 0.7, accessibilityRole: "button", hitSlop: 6, children: null};
          r6.onPress = r27;
          r32 = r15.jsx;
          r30 = r14.default;
          r27 = {style: null, children: null};
          r35 = r20.followLabel;
          r34 = [];
          r34[0] = r35;
          r35 = {color: null};
          r36 = r22.primary;
          r35.color = r36;
          r34[1] = r35;
          r27.style = r34;
          r27.children = r33;
          r27 = Reflect.apply(r32, r2, [r30, r27]);
          r6.children = r27;
          r18 = Reflect.apply(r26, r2, [r21, r6]);
        }
      }
      r6 = {children: null};
      r13[1] = r18;
      r9.children = r13;
      r11 = Reflect.apply(r12, r2, [r11, r9]);
      r9 = [];
      r9[0] = r11;
      r13 = r15.jsx;
      r11 = r17[10];
      r11 = Reflect.apply(r19, r2, [r11]);
      r12 = r11.GestureDetector;
      r11 = {gesture: null, children: null};
      r11.gesture = r16;
      r21 = r15.jsxs;
      r18 = r10.View;
      r16 = {style: null, onLayout: null, accessibilityRole: "adjustable", accessibilityLabel: null, accessibilityValue: null, accessibilityActions: null, onAccessibilityAction: null, children: null};
      r26 = r20.touchArea;
      r16.style = r26;
      r26 = make24522(r23);
      r16.onLayout = r26;
      r16.accessibilityLabel = r25;
      r25 = {min: null, max: null, now: null};
      r26 = r17[9];
      r26 = Reflect.apply(r19, r2, [r26]);
      r26 = r26.ZONE_SCALE_MIN;
      r25.min = r26;
      r26 = r17[9];
      r26 = Reflect.apply(r19, r2, [r26]);
      r26 = r26.ZONE_SCALE_MAX;
      r25.max = r26;
      r25.now = r1;
      r16.accessibilityValue = r25;
      r25 = [];
      r26 = {name: "increment"};
      r25[0] = r26;
      r26 = {name: "decrement"};
      r25[1] = r26;
      r16.accessibilityActions = r25;
      r23 = make24523(r23);
      r16.onAccessibilityAction = r23;
      r26 = r15.jsx;
      r25 = r10.View;
      r23 = {style: null};
      r30 = r20.track;
      r27 = [];
      r27[0] = r30;
      r30 = {backgroundColor: null};
      r32 = r22.border;
      r30.backgroundColor = r32;
      r27[1] = r30;
      r23.style = r27;
      r25 = Reflect.apply(r26, r2, [r25, r23]);
      r23 = [];
      r23[0] = r25;
      r27 = r15.jsx;
      r25 = r24.default;
      r26 = r25.View;
      r25 = {pointerEvents: "none", style: null};
      r32 = r20.fill;
      r30 = [];
      r30[0] = r32;
      r32 = {backgroundColor: null};
      r33 = r22.primary;
      r32.backgroundColor = r33;
      r30[1] = r32;
      r30[2] = r31;
      r25.style = r30;
      r25 = Reflect.apply(r27, r2, [r26, r25]);
      r23[1] = r25;
      r26 = r15.jsx;
      r24 = r24.default;
      r25 = r24.View;
      r24 = {pointerEvents: "none", style: null};
      r30 = r20.knob;
      r27 = [];
      r27[0] = r30;
      r27[1] = r29;
      r27[2] = r28;
      r24.style = r27;
      r24 = Reflect.apply(r26, r2, [r25, r24]);
      r23[2] = r24;
      r16.children = r23;
      r16 = Reflect.apply(r21, r2, [r18, r16]);
      r11.children = r16;
      r11 = Reflect.apply(r13, r2, [r12, r11]);
      r9[1] = r11;
      r12 = r15.jsxs;
      r11 = r10.View;
      r10 = {style: null, children: null};
      r13 = r20.scale;
      r10.style = r13;
      r21 = r15.jsxs;
      r16 = r14.default;
      r13 = {style: null, children: null};
      r23 = r20.scaleLabel;
      r18 = [];
      r18[0] = r23;
      r23 = {color: null};
      r24 = r22.textMuted;
      r23.color = r24;
      r18[1] = r23;
      r13.style = r18;
      r18 = r1.toFixed;
      r0 = 2;
      r18 = Reflect.apply(r18, r1, [r0]);
      r23 = [];
      r23[0] = r18;
      r18 = "×";
      r23[1] = r18;
      r13.children = r23;
      r16 = Reflect.apply(r21, r2, [r16, r13]);
      r13 = [];
      r13[0] = r16;
      r16 = r15.jsxs;
      r15 = r14.default;
      r14 = {style: null, children: null};
      r21 = r20.scaleLabel;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r22 = r22.textMuted;
      r21.color = r22;
      r20[1] = r21;
      r14.style = r20;
      r17 = r17[9];
      r17 = Reflect.apply(r19, r2, [r17]);
      r19 = r17.ZONE_SCALE_MAX;
      r17 = r19.toFixed;
      r0 = 1;
      r19 = Reflect.apply(r17, r19, [r0]);
      r17 = [];
      r17[0] = r19;
      r17[1] = r18;
      r14.children = r17;
      r14 = Reflect.apply(r16, r2, [r15, r14]);
      r13[1] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r2, [r11, r10]);
      r9[2] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F24520
  function make24520(env) {
    return H.capture(function fn24520(arg1) {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_scaleFromProgress = value5.scaleFromProgress;
      const value6 = get_scaleFromProgress(arg1);
      value(value6);
      return void 0;
    }, env);
  }

  // F24521
  function make24521(env) {
    return H.capture(function fn24521() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r10 = env.p;
      r4 = r10[8];
      r6 = [];
      r6[0] = r4;
      r4 = r6;
      r5 = H.begin(r4);
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r4 = r5;
      r2 = void 0;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r6;
      }
      if (!(r1)) {
        H.close(r5, false);
      }
      r6 = env;
      r13 = make37030(r2);
      r0 = 9330418455902.0;
      r13.__workletHash = r0;
      r13.__initData = r4;
      r5 = r10[0];
      r4 = r10[1];
      r7 = r4[10];
      r7 = Reflect.apply(r5, r2, [r7]);
      r8 = r7.Gesture;
      r7 = r8.Pan;
      r9 = Reflect.apply(r7, r8, []);
      r8 = r9.onStart;
      r7 = r10[9];
      r11 = [];
      r11[0] = r7;
      r14 = r6[0];
      r11[1] = r14;
      r11[2] = r13;
      r12 = r6[2];
      r11[3] = r12;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r19 = r11;
      r15 = H.begin(r19);
      r11 = r19;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r11 = r15;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r16;
      }
      r18 = void 0;
      if (!(r1)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r3 = r17 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r16;
          r1 = r3;
        }
      }
      r7[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r20 = r15;
        r3 = r20 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r16;
          r1 = r3;
        }
      }
      r7[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
        r20 = r15;
        r3 = r20 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r19;
          r1 = r3;
        }
      }
      r7[2] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r7 = make37031(r7);
      r15 = [];
      r15[0] = r18;
      r15[1] = r17;
      r15[2] = r16;
      r7.__closure = r15;
      r0 = 12129136236537.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r9 = Reflect.apply(r8, r9, [r7]);
      r8 = r9.onUpdate;
      r7 = r10[10];
      r11 = [];
      r11[0] = r7;
      r11[1] = r14;
      r11[2] = r13;
      r11[3] = r12;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r19 = r11;
      r15 = H.begin(r19);
      r11 = r19;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r11 = r15;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r16;
      }
      r18 = void 0;
      if (!(r1)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r3 = r17 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r16;
          r1 = r3;
        }
      }
      r7[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r16 = r19;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r20 = r15;
        r3 = r20 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r16;
          r1 = r3;
        }
      }
      r7[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
        r20 = r15;
        r3 = r20 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r19;
          r1 = r3;
        }
      }
      r7[2] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r7 = make37032(r7);
      r15 = [];
      r15[0] = r18;
      r15[1] = r17;
      r15[2] = r16;
      r7.__closure = r15;
      r0 = 7420034209624.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r9 = Reflect.apply(r8, r9, [r7]);
      r8 = r9.onFinalize;
      r7 = r10[11];
      r15 = [];
      r15[0] = r7;
      r11 = r10[4];
      r7 = r11.runOnJS;
      r15[1] = r7;
      r6 = r6[4];
      r15[2] = r6;
      r15[3] = r14;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r20 = r15;
      r16 = H.begin(r20);
      r15 = r20;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r15 = r16;
      r1 = r15 === r2;
      r15 = void 0;
      if (!(r1)) {
        r15 = r17;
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
      r7 = make37033(r7);
      r16 = [];
      r16[0] = r19;
      r16[1] = r18;
      r16[2] = r17;
      r7.__closure = r16;
      r0 = 2118257952380.0;
      r7.__workletHash = r0;
      r7.__initData = r15;
      r7 = Reflect.apply(r8, r9, [r7]);
      r8 = r4[10];
      r8 = Reflect.apply(r5, r2, [r8]);
      r9 = r8.Gesture;
      r8 = r9.Tap;
      r9 = Reflect.apply(r8, r9, []);
      r8 = r9.maxDuration;
      r0 = 5000;
      r9 = Reflect.apply(r8, r9, [r0]);
      r8 = r9.onEnd;
      r15 = r10[12];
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
      r6 = make37034(r6);
      r11 = [];
      r11[0] = r16;
      r11[1] = r15;
      r11[2] = r14;
      r11[3] = r13;
      r11[4] = r12;
      r6.__closure = r11;
      r0 = 8540755747151.0;
      r6.__workletHash = r0;
      r6.__initData = r10;
      r6 = Reflect.apply(r8, r9, [r6]);
      r4 = r4[10];
      r4 = Reflect.apply(r5, r2, [r4]);
      r5 = r4.Gesture;
      r4 = r5.Race;
      r4 = Reflect.apply(r4, r5, [r7, r6]);
      return r4;
    }, env);
  }

  // F24522 · onLayout
  function make24522(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[2];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      value.value = get_width;
      return void 0;
    }, env);
  }

  // F24523 · onAccessibilityAction
  function make24523(env) {
    return H.capture(function onAccessibilityAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r2 = r1.actionName;
      r1 = "increment";
      if (!(r2 === r1)) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.ZONE_SCALE_STEP;
        r4 = -r1;
      } else {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r4 = r1.ZONE_SCALE_STEP;
      }
      r1 = env;
      r2 = r1[4];
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[9];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.scaleProgress;
      r1 = r1[3];
      r1 = r1 + r4;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F32782 · FontScaleSliderTsx6
  function make32782(env) {
    return H.capture(function FontScaleSliderTsx6() {
      const value = {width: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_value * get_value2;
      value.width = value4;
      return value;
    }, env);
  }

  // F32783 · FontScaleSliderTsx7
  function make32783(env) {
    return H.capture(function FontScaleSliderTsx7() {
      const value = {left: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_value * get_value2;
      value.left = value4;
      return value;
    }, env);
  }

  // F37030 · FontScaleSliderTsx1
  function make37030(env) {
    return H.capture(function FontScaleSliderTsx1(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("Math");
      r2 = r3.min;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      if (!(r6)) {
        r6 = 1;
      }
      r1 = arg1;
      r1 = r1 / r6;
      r0 = 0;
      r1 = Reflect.apply(r4, r5, [r0, r1]);
      r0 = 1;
      r1 = Reflect.apply(r2, r3, [r0, r1]);
      return r1;
    }, env);
  }

  // F37031 · FontScaleSliderTsx2
  function make37031(env) {
    return H.capture(function FontScaleSliderTsx2(arg1) {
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

  // F37032 · FontScaleSliderTsx3
  function make37032(env) {
    return H.capture(function FontScaleSliderTsx3(arg1) {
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

  // F37033 · FontScaleSliderTsx4
  function make37033(env) {
    return H.capture(function FontScaleSliderTsx4() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      const value4 = env[2];
      const get_value = value4.value;
      value3(get_value);
      return void 0;
    }, env);
  }

  // F37034 · FontScaleSliderTsx5
  function make37034(env) {
    return H.capture(function FontScaleSliderTsx5(arg1, arg2) {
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

  return make1934(void 0);
};
