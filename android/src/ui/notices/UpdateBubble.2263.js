// Metro 2263 · UpdateBubble
module.exports = function(H) {
  // F2264
  function make2264(env) {
    return H.capture(function module2263(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[25] = make15938(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15937(scope);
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
      scope[7] = 1500;
      scope[8] = 360;
      scope[9] = 96;
      scope[10] = 180;
      scope[11] = 34;
      scope[12] = 26;
      scope[13] = 12;
      scope[14] = 600;
      scope[15] = 6;
      scope[16] = 150;
      scope[17] = 180;
      scope[18] = "update-bubble";
      const value13 = {code: "(function UpdateBubbleTsx1(event){let[axis,SWIPE_AXIS_LOCK,dragX,dragY]=this.__closure;if(axis.value===0){if(Math.abs(event.translationX)<SWIPE_AXIS_LOCK&&Math.abs(event.translationY)<SWIPE_AXIS_LOCK)return;axis.value=Math.abs(event.translationX)>=Math.abs(event.translationY)?1:2;}if(axis.value===1){dragX.value=Math.max(0,event.translationX);dragY.value=0;return;}dragY.value=Math.min(0,event.translationY);dragX.value=0;})"};
      scope[19] = value13;
      const value14 = {code: "(function UpdateBubbleTsx2(finished){let[runOnJS,invokeClose]=this.__closure;if(finished)runOnJS(invokeClose)();})"};
      scope[20] = value14;
      const value15 = {code: "(function UpdateBubbleTsx3(finished_0){let[runOnJS,invokeClose]=this.__closure;if(finished_0)runOnJS(invokeClose)();})"};
      scope[21] = value15;
      const value16 = {code: "(function UpdateBubbleTsx4(event_0){let[closeRef,dragX,withSpring,SPRING,dragY,axis,SWIPE_FLING_DISTANCE,SWIPE_FLING_VELOCITY,SWIPE_DISMISS_DISTANCE,withTiming,OFFSCREEN_X,SWIPE_EXIT_MS,_worklet_16263982571964_init_data,runOnJS,invokeClose,SWIPE_BACK_MS,OFFSCREEN_UP,_worklet_14592621320317_init_data]=this.__closure;if(!closeRef.current){dragX.value=withSpring(0,SPRING.page);dragY.value=withSpring(0,SPRING.page);return;}if(axis.value===1){const flung=event_0.translationX>SWIPE_FLING_DISTANCE&&event_0.velocityX>SWIPE_FLING_VELOCITY;if(event_0.translationX>SWIPE_DISMISS_DISTANCE||flung){dragX.value=withTiming(OFFSCREEN_X,{duration:SWIPE_EXIT_MS},function UpdateBubbleTsx2Factory([_worklet_16263982571964_init_data,runOnJS,invokeClose]){const UpdateBubbleTsx2=function(finished){if(finished)runOnJS(invokeClose)();};UpdateBubbleTsx2.__closure=[runOnJS,invokeClose];UpdateBubbleTsx2.__workletHash=16263982571964;UpdateBubbleTsx2.__initData=_worklet_16263982571964_init_data;return UpdateBubbleTsx2;}([_worklet_16263982571964_init_data,runOnJS,invokeClose]));return;}dragX.value=withTiming(0,{duration:SWIPE_BACK_MS});return;}const dragged=-event_0.translationY;const flung_0=dragged>SWIPE_FLING_DISTANCE&&event_0.velocityY<-SWIPE_FLING_VELOCITY;if(dragged>SWIPE_DISMISS_DISTANCE||flung_0){dragY.value=withTiming(-OFFSCREEN_UP,{duration:SWIPE_EXIT_MS},function UpdateBubbleTsx3Factory([_worklet_14592621320317_init_data,runOnJS,invokeClose]){const UpdateBubbleTsx3=function(finished_0){if(finished_0)runOnJS(invokeClose)();};UpdateBubbleTsx3.__closure=[runOnJS,invokeClose];UpdateBubbleTsx3.__workletHash=14592621320317;UpdateBubbleTsx3.__initData=_worklet_14592621320317_init_data;return UpdateBubbleTsx3;}([_worklet_14592621320317_init_data,runOnJS,invokeClose]));return;}dragY.value=withTiming(0,{duration:SWIPE_BACK_MS});})"};
      scope[22] = value16;
      const value17 = {code: "(function UpdateBubbleTsx5(){let[axis]=this.__closure;axis.value=0;})"};
      scope[23] = value17;
      const value18 = {code: "(function UpdateBubbleTsx6(){let[dragX,dragY]=this.__closure;return{transform:[{translateX:dragX.value},{translateY:dragY.value}]};})"};
      scope[24] = value18;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {host: null, slider: null, column: null, row: null, bubble: null, closeSlot: null, body: null, title: null, version: null};
      const value20 = {position: "absolute", left: 0, right: 0, top: 0, alignItems: "flex-end", paddingHorizontal: 12, zIndex: 40};
      value19.host = value20;
      const value21 = {maxWidth: "100%"};
      value19.slider = value21;
      const value22 = {alignItems: "flex-end", gap: null};
      const value23 = dependencies[13];
      const imported9 = metroRequire(value23);
      const get_TOP_BUBBLE_GAP = imported9.TOP_BUBBLE_GAP;
      value22.gap = get_TOP_BUBBLE_GAP;
      value19.column = value22;
      const value24 = {alignItems: "flex-end"};
      value19.row = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 6, maxWidth: 280, paddingVertical: 6, paddingLeft: 6, paddingRight: 10, borderRadius: 14, borderCurve: "continuous", borderWidth: null, shadowColor: null, shadowOpacity: 0.24, shadowRadius: 12, shadowOffset: null, elevation: 6};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value25.borderWidth = get_hairlineWidth;
      const value26 = dependencies[17];
      const imported10 = metroRequire(value26);
      const get_ink = imported10.ink;
      const get_shadow = get_ink.shadow;
      value25.shadowColor = get_shadow;
      const value27 = {width: 0, height: 4};
      value25.shadowOffset = value27;
      value19.bubble = value25;
      const value28 = {width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center"};
      value19.closeSlot = value28;
      const value29 = {flexDirection: "row", alignItems: "center", gap: 4, flexShrink: 1};
      value19.body = value29;
      const value30 = {flexShrink: 1, fontSize: 13, fontWeight: "600", lineHeight: 19};
      value19.title = value30;
      const value31 = {fontSize: 13, lineHeight: 19, fontWeight: "400"};
      value19.version = value31;
      const value32 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[26] = value32;
      return void 0;
    }, env);
  }

  // F15937 · UpdateBubble
  function make15937(env) {
    return H.capture(function UpdateBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r14 = env;
      r13 = H.scope(env);
      r4 = arg1;
      r15 = r4.onOpen;
      r13[0] = r15;
      r1 = void 0;
      r13[1] = r1;
      r13[2] = r1;
      r13[3] = r1;
      r13[4] = r1;
      r13[5] = r1;
      r13[6] = r1;
      r13[7] = r1;
      r13[8] = r1;
      r13[9] = r1;
      r13[10] = r1;
      r13[11] = r1;
      r13[12] = r1;
      r13[13] = r1;
      r13[14] = r1;
      r13[15] = r1;
      r13[16] = r1;
      r13[17] = r1;
      r8 = r14[0];
      r5 = r14[1];
      r4 = r5[7];
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.useUpdateBubbles;
      r6 = Reflect.apply(r4, r1, []);
      r7 = r14[2];
      r4 = r7.useState;
      r2 = false;
      r9 = Reflect.apply(r4, r1, [r2]);
      r10 = r9;
      r4 = H.begin(r10);
      r9 = r10;
      step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
      r9 = r4;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
        r11 = r4;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r13[1] = r9;
      if (!(r2)) {
        H.close(r4, false);
      }
      r13[2] = r6;
      r4 = r7.useState;
      r0 = 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r11 = r4;
      r9 = H.begin(r11);
      r4 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r4 = r9;
      r2 = r4 === r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r10;
      }
      r13[3] = r4;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r13[4] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r7.useState;
      r10 = Reflect.apply(r9, r1, [r0]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r12 = void 0;
      if (!(r2)) {
        r12 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r16 = r9;
        r3 = r16 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r13[5] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r5[8];
      r9 = Reflect.apply(r8, r1, [r9]);
      r9 = r9.useSafeAreaInsets;
      r9 = Reflect.apply(r9, r1, []);
      r10 = r5[9];
      r10 = Reflect.apply(r8, r1, [r10]);
      r10 = r10.useT;
      r10 = Reflect.apply(r10, r1, []);
      r13[6] = r10;
      r10 = r5[10];
      r10 = Reflect.apply(r8, r1, [r10]);
      r11 = r10.useTopBubbleSlot;
      r16 = r6.length;
      r2 = null;
      r10 = null;
      if (r16) {
        r10 = r14[18];
      }
      r11 = Reflect.apply(r11, r1, [r10]);
      r13[7] = r11;
      r17 = r7.useRef;
      r10 = r14[3];
      r16 = r10.Animated;
      r16 = r16.Value;
      r18 = void 0;
      r24 = r18;
      r23 = 0;
      r16 = Reflect.construct(r16, [r23]);
      r16 = H.isObject(r16) ? r16 : r18;
      r16 = Reflect.apply(r17, r1, [r16]);
      r18 = r16.current;
      r13[8] = r18;
      r16 = r7.useRef;
      r16 = Reflect.apply(r16, r1, [r2]);
      r13[9] = r16;
      r20 = r7.useSyncExternalStore;
      r16 = r5[11];
      r16 = Reflect.apply(r8, r1, [r16]);
      r19 = r16.subscribeDismissedUpdate;
      r16 = r5[11];
      r16 = Reflect.apply(r8, r1, [r16]);
      r17 = r16.getDismissedUpdate;
      r16 = r5[11];
      r16 = Reflect.apply(r8, r1, [r16]);
      r16 = r16.getDismissedUpdate;
      r16 = Reflect.apply(r20, r1, [r19, r17, r16]);
      r13[10] = r16;
      r20 = r7.useEffect;
      r19 = [];
      r17 = make26277(r14);
      r17 = Reflect.apply(r20, r1, [r17, r19]);
      r19 = r7.useEffect;
      r17 = [];
      r17[0] = r6;
      r17[1] = r16;
      r16 = make26278(r13);
      r16 = Reflect.apply(r19, r1, [r16, r17]);
      r19 = r7.useEffect;
      r16 = r6.length;
      r17 = [];
      r17[0] = r16;
      r16 = make26279(r13);
      r16 = Reflect.apply(r19, r1, [r16, r17]);
      r19 = r7.useEffect;
      r17 = [];
      r16 = make26280(r13);
      r16 = Reflect.apply(r19, r1, [r16, r17]);
      r17 = r7.useEffect;
      r16 = [];
      r16[0] = r11;
      r16[1] = r18;
      r11 = make26281(r13);
      r11 = Reflect.apply(r17, r1, [r11, r16]);
      r17 = r7.useCallback;
      r16 = [];
      r11 = make26282(r13);
      r11 = Reflect.apply(r17, r1, [r11, r16]);
      r17 = r7.useCallback;
      r16 = [];
      r16[0] = r15;
      r16[1] = r11;
      r15 = make26283(r13);
      r15 = Reflect.apply(r17, r1, [r15, r16]);
      r13[11] = r15;
      r16 = r7.useCallback;
      r15 = [];
      r15[0] = r11;
      r11 = make26284(r14);
      r11 = Reflect.apply(r16, r1, [r11, r15]);
      r13[12] = r11;
      r16 = r7.useCallback;
      r15 = [];
      r11 = make26285(r14);
      r11 = Reflect.apply(r16, r1, [r11, r15]);
      r13[13] = r11;
      r16 = r7.useCallback;
      r15 = [];
      r11 = make26286(r13);
      r11 = Reflect.apply(r16, r1, [r11, r15]);
      r13[14] = r11;
      if (!(r12)) {
        r12 = r14[11];
      }
      r11 = r5[13];
      r11 = Reflect.apply(r8, r1, [r11]);
      r11 = r11.TOP_BUBBLE_GAP;
      r11 = r12 + r11;
      r13[15] = r11;
      r11 = r7.useMemo;
      r7 = [];
      r7[0] = r6;
      r7[1] = r4;
      r4 = make26287(r13);
      r4 = Reflect.apply(r11, r1, [r4, r7]);
      r13[16] = r4;
      r7 = r6.length;
      if (!(r7)) {
        return r2;
      }
      r7 = r6.length;
      r5 = r5[7];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = r5.UPDATE_BUBBLE_ROWS_MAX;
      r2 = r7 > r5;
      r8 = r4.shown;
      r7 = r8.map;
      r5 = make26288(r1);
      r22 = Reflect.apply(r7, r8, [r5]);
      r15 = [];
      r23 = r15;
      r21 = 0;
      r0 = H.append(r23, r22, r21);
      if (!(r2)) {
        r5 = [];
      } else {
        r7 = [];
        r8 = {key: "more", item: null};
        r7[0] = r8;
        r5 = r7;
      }
      r23 = r15;
      r22 = r5;
      r21 = r0;
      r0 = H.append(r23, r22, r21);
      r5 = r6.slice;
      r4 = r4.shown;
      r4 = r4.length;
      r4 = Reflect.apply(r5, r6, [r4]);
      r13[17] = r4;
      r11 = r14[6];
      r6 = r11.jsx;
      r5 = r10.View;
      r4 = {pointerEvents: "box-none", style: null, children: null};
      r16 = r14[26];
      r8 = r16.host;
      r7 = [];
      r7[0] = r8;
      r8 = {paddingTop: null};
      r9 = r9.top;
      r0 = 10;
      r9 = r9 + r0;
      r8.paddingTop = r9;
      r7[1] = r8;
      r4.style = r7;
      r9 = r11.jsx;
      r7 = r10.Animated;
      r8 = r7.View;
      r7 = {style: null, children: null};
      r17 = r16.slider;
      r12 = [];
      r12[0] = r17;
      r17 = {transform: null};
      r19 = {translateY: null};
      r19.translateY = r18;
      r18 = [];
      r18[0] = r19;
      r17.transform = r18;
      r12[1] = r17;
      r7.style = r12;
      r12 = r11.jsx;
      r11 = r10.View;
      r10 = {style: null, onLayout: null, children: null};
      r16 = r16.column;
      r10.style = r16;
      r14 = make26289(r14);
      r10.onLayout = r14;
      r14 = r15.map;
      r13 = make26290(r13);
      r13 = Reflect.apply(r14, r15, [r13]);
      r10.children = r13;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F15938 · BubbleRow
  function make15938(env) {
    return H.capture(function BubbleRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      r22 = env;
      r20 = H.scope(env);
      r7 = arg1;
      r30 = r7.title;
      r32 = r7.version;
      r27 = r7.a11yLabel;
      r11 = r7.index;
      r20[0] = r11;
      r6 = r7.pitch;
      r20[1] = r6;
      r8 = r7.onMeasure;
      r20[2] = r8;
      r29 = r7.onPress;
      r18 = r7.onClose;
      r2 = void 0;
      r20[3] = r2;
      r20[4] = r2;
      r20[5] = r2;
      r20[6] = r2;
      r20[7] = r2;
      r20[8] = r2;
      r20[9] = r2;
      r20[10] = r2;
      r20[11] = r2;
      r20[12] = r2;
      r20[13] = r2;
      r24 = r22[0];
      r23 = r22[1];
      r7 = r23[14];
      r7 = Reflect.apply(r24, r2, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r2, []);
      r26 = r7.colors;
      r7 = r23[9];
      r7 = Reflect.apply(r24, r2, [r7]);
      r7 = r7.useT;
      r28 = Reflect.apply(r7, r2, []);
      r9 = r22[2];
      r8 = r9.useRef;
      r19 = r22[3];
      r7 = r19.Animated;
      r7 = r7.Value;
      r10 = void 0;
      r0 = 0;
      r40 = r10;
      r39 = 0;
      r7 = Reflect.construct(r7, [r39]);
      r7 = H.isObject(r7) ? r7 : r10;
      r7 = Reflect.apply(r8, r2, [r7]);
      r8 = r7.current;
      r20[3] = r8;
      r10 = r9.useRef;
      r7 = r19.Animated;
      r7 = r7.Value;
      r12 = void 0;
      r40 = r12;
      r39 = 0;
      r7 = Reflect.construct(r7, [r39]);
      r7 = H.isObject(r7) ? r7 : r12;
      r7 = Reflect.apply(r10, r2, [r7]);
      r16 = r7.current;
      r20[4] = r16;
      r7 = r9.useRef;
      r7 = Reflect.apply(r7, r2, [r11]);
      r20[5] = r7;
      r7 = r9.useState;
      r3 = false;
      r10 = Reflect.apply(r7, r2, [r3]);
      r12 = r10;
      r7 = H.begin(r12);
      r10 = r12;
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r13 = r7;
      r4 = r13 === r2;
      r14 = void 0;
      if (!(r4)) {
        r14 = r10;
      }
      r20[6] = r14;
      r10 = void 0;
      if (!(r4)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r5 = r13 === r2;
        r10 = void 0;
        r4 = r5;
        if (!(r5)) {
          r10 = r12;
          r4 = r5;
        }
      }
      r20[7] = r10;
      if (!(r4)) {
        H.close(r7, false);
      }
      r12 = r9.useEffect;
      r10 = [];
      r10[0] = r8;
      r7 = make26291(r20);
      r7 = Reflect.apply(r12, r2, [r7, r10]);
      r10 = r9.useEffect;
      r7 = [];
      r7[0] = r11;
      r7[1] = r6;
      r7[2] = r16;
      r6 = make26292(r20);
      r6 = Reflect.apply(r10, r2, [r6, r7]);
      r12 = r22[4];
      r6 = r12.useSharedValue;
      r10 = Reflect.apply(r6, r2, [r0]);
      r20[8] = r10;
      r6 = r12.useSharedValue;
      r6 = Reflect.apply(r6, r2, [r0]);
      r20[9] = r6;
      r7 = r12.useSharedValue;
      r7 = Reflect.apply(r7, r2, [r0]);
      r20[10] = r7;
      r11 = r9.useRef;
      r11 = Reflect.apply(r11, r2, [r18]);
      r20[11] = r11;
      r11.current = r18;
      r15 = r9.useCallback;
      r13 = [];
      r11 = make26293(r20);
      r13 = Reflect.apply(r15, r2, [r11, r13]);
      r20[12] = r13;
      r11 = r9.useRef;
      r11 = Reflect.apply(r11, r2, [r3]);
      r20[13] = r11;
      r17 = r9.useCallback;
      r15 = [];
      r15[0] = r8;
      r15[1] = r13;
      r11 = make26294(r20);
      r34 = Reflect.apply(r17, r2, [r11, r15]);
      r11 = r9.useMemo;
      r9 = [];
      r9[0] = r14;
      r9[1] = r13;
      r9[2] = r7;
      r9[3] = r10;
      r9[4] = r6;
      r7 = make26295(r20);
      r13 = Reflect.apply(r11, r2, [r7, r9]);
      r7 = r12.useAnimatedStyle;
      r11 = r22[24];
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r9[2] = r6;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r15 = r9;
      r10 = H.begin(r15);
      r9 = r15;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r3 = r9 === r2;
      r9 = void 0;
      if (!(r3)) {
        r9 = r11;
      }
      r14 = void 0;
      if (!(r3)) {
        r11 = r15;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r17 = r10;
        r4 = r17 === r2;
        r14 = void 0;
        r3 = r4;
        if (!(r4)) {
          r14 = r11;
          r3 = r4;
        }
      }
      r6[0] = r14;
      r11 = void 0;
      if (!(r3)) {
        step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
        r17 = r10;
        r4 = r17 === r2;
        r11 = void 0;
        r3 = r4;
        if (!(r4)) {
          r11 = r15;
          r3 = r4;
        }
      }
      r6[1] = r11;
      if (!(r3)) {
        H.close(r10, false);
      }
      r6 = make33662(r6);
      r10 = [];
      r10[0] = r14;
      r10[1] = r11;
      r6.__closure = r10;
      r1 = 4379194866535.0;
      r6.__workletHash = r1;
      r6.__initData = r9;
      r15 = Reflect.apply(r7, r2, [r6]);
      r7 = r8.interpolate;
      r6 = {inputRange: null, outputRange: null};
      r9 = [0, 1];
      r6.inputRange = r9;
      r3 = r22[8];
      r9 = [];
      r9[0] = r3;
      r9[1] = r0;
      r6.outputRange = r9;
      r11 = Reflect.apply(r7, r8, [r6]);
      r25 = r22[6];
      r8 = r25.jsx;
      r6 = r19.Animated;
      r7 = r6.View;
      r6 = {style: null, children: null};
      r31 = r22[26];
      r10 = r31.row;
      r9 = [];
      r9[0] = r10;
      r10 = {transform: null};
      r14 = {translateX: null};
      r14.translateX = r11;
      r11 = [];
      r11[0] = r14;
      r14 = {translateY: null};
      r14.translateY = r16;
      r11[1] = r14;
      r10.transform = r11;
      r9[1] = r10;
      r6.style = r9;
      r11 = r25.jsx;
      r9 = r23[15];
      r9 = Reflect.apply(r24, r2, [r9]);
      r10 = r9.GestureDetector;
      r9 = {gesture: null, children: null};
      r9.gesture = r13;
      r14 = r25.jsx;
      r12 = r12.default;
      r13 = r12.View;
      r12 = {style: null, children: null};
      r12.style = r15;
      r17 = r25.jsxs;
      r16 = r19.View;
      r15 = {onLayout: null, style: null, children: null};
      r20 = make26296(r20);
      r15.onLayout = r20;
      r21 = r31.bubble;
      r20 = [];
      r20[0] = r21;
      r21 = {backgroundColor: null, borderColor: null};
      r33 = r26.menuBg;
      r21.backgroundColor = r33;
      r33 = r26.border;
      r21.borderColor = r33;
      r20[1] = r21;
      r15.style = r20;
      r33 = r25.jsx;
      if (!(r18)) {
        r20 = r19.View;
        r18 = {style: null};
        r21 = r31.closeSlot;
        r18.style = r21;
        r20 = Reflect.apply(r33, r2, [r20, r18]);
      } else {
        r21 = r19.TouchableOpacity;
        r18 = {onPress: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
        r18.onPress = r34;
        r34 = {top: 10, bottom: 10, left: 8, right: 8};
        r18.hitSlop = r34;
        r34 = "update.bubble.closeA11y";
        r34 = Reflect.apply(r28, r2, [r34]);
        r18.accessibilityLabel = r34;
        r34 = r31.closeSlot;
        r18.style = r34;
        r36 = r25.jsx;
        r34 = r23[16];
        r34 = Reflect.apply(r24, r2, [r34]);
        r35 = r34.IconCloseOutline16;
        r34 = {size: 14, color: null};
        r37 = r26.textMuted;
        r34.color = r37;
        r34 = Reflect.apply(r36, r2, [r35, r34]);
        r18.children = r34;
        r20 = Reflect.apply(r33, r2, [r21, r18]);
      }
      r18 = [];
      r18[0] = r20;
      r21 = r25.jsxs;
      r20 = r19.TouchableOpacity;
      r19 = {onPress: null, activeOpacity: 0.8, accessibilityRole: "button", accessibilityLabel: null, accessibilityHint: null, style: null, children: null};
      r19.onPress = r29;
      r19.accessibilityLabel = r27;
      r27 = "update.bubble.swipeHint";
      r27 = Reflect.apply(r28, r2, [r27]);
      r19.accessibilityHint = r27;
      r27 = r31.body;
      r19.style = r27;
      r29 = r25.jsx;
      r28 = r22[5];
      r27 = r28.default;
      r22 = {style: null, numberOfLines: 1, children: null};
      r34 = r31.title;
      r33 = [];
      r33[0] = r34;
      r34 = {color: null};
      r35 = r26.text;
      r34.color = r35;
      r33[1] = r34;
      r22.style = r33;
      r22.children = r30;
      r27 = Reflect.apply(r29, r2, [r27, r22]);
      r22 = [];
      r22[0] = r27;
      r27 = null;
      if (r32) {
        r30 = r25.jsxs;
        r29 = r28.default;
        r28 = {style: null, children: null};
        r33 = r31.version;
        r31 = [];
        r31[0] = r33;
        r33 = {color: null};
        r34 = r26.textMuted;
        r33.color = r34;
        r31[1] = r33;
        r28.style = r31;
        r31 = ["v"];
        r31[1] = r32;
        r28.children = r31;
        r27 = Reflect.apply(r30, r2, [r29, r28]);
      }
      r22[1] = r27;
      r25 = r25.jsx;
      r23 = r23[16];
      r23 = Reflect.apply(r24, r2, [r23]);
      r24 = r23.IconChevronRightOutline14;
      r23 = {size: 14, color: null};
      r26 = r26.textMuted;
      r23.color = r26;
      r23 = Reflect.apply(r25, r2, [r24, r23]);
      r22[2] = r23;
      r19.children = r22;
      r19 = Reflect.apply(r21, r2, [r20, r19]);
      r18[1] = r19;
      r15.children = r18;
      r15 = Reflect.apply(r17, r2, [r16, r15]);
      r12.children = r15;
      r12 = Reflect.apply(r14, r2, [r13, r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F26277
  function make26277(env) {
    return H.capture(function fn26277() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_loadDismissedUpdate = value4.loadDismissedUpdate;
      get_loadDismissedUpdate();
      return void 0;
    }, env);
  }

  // F26278
  function make26278(env) {
    return H.capture(function fn26278() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r0 = void 0;
              r5 = void 0;
              r1 = r6[2];
              r4 = r1;
              r2 = H.begin(r4);
              r3 = env.p;
              r1 = "app";
            case 24:
              handler = -1;
              r7 = r4;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 124; continue; }
              handler = 117;
              r5 = r7;
              r7 = r7.kind;
              if (!(r7 === r1)) { block = 115; continue; }
              r7 = r5;
              r7 = r7.dismissKey;
              if (!r7) { block = 115; continue; }
              r7 = r5;
              r8 = r7.dismissKey;
              r7 = r6[10];
              if (!(r8 === r7)) { block = 115; continue; }
              r8 = r3[0];
              r7 = r3[1];
              r7 = r7[7];
              r7 = Reflect.apply(r8, r0, [r7]);
              r8 = r7.dismissUpdateBubble;
              r7 = r5;
              r7 = r7.id;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 115:
              handler = 117;
              block = 24; continue;
            case 117:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 124:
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

  // F26279
  function make26279(env) {
    return H.capture(function fn26279() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r4 = r3.length;
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[7];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.UPDATE_BUBBLE_ROWS_MAX;
      if (!(!(r4 <= r3))) {
        r2 = r2[4];
        r0 = 0;
        r2 = Reflect.apply(r2, r1, [r0]);
      }
      return r1;
    }, env);
  }

  // F26280
  function make26280(env) {
    return H.capture(function fn26280() {
      return make33650(env);
    }, env);
  }

  // F26281
  function make26281(env) {
    return H.capture(function fn26281() {
      const scope = H.scope(null);
      const get_p = env.p;
      const value = get_p[3];
      const get_Animated = value.Animated;
      const get_spring = get_Animated.spring;
      const value2 = env[8];
      const value3 = {toValue: null};
      const value4 = env[7];
      value3.toValue = value4;
      const value5 = get_p[0];
      const value6 = get_p[1];
      const value7 = value6[12];
      const value8 = value5(value7);
      const get_SPRING = value8.SPRING;
      const get_panel = get_SPRING.panel;
      H.spread(value3, get_panel);
      H.own(value3, "useNativeDriver", true);
      const value9 = Reflect.apply(get_spring, get_Animated, [value2, value3]);
      scope[0] = value9;
      const get_start = value9.start;
      Reflect.apply(get_start, value9, []);
      return make33651(scope);
    }, env);
  }

  // F26282
  function make26282(env) {
    return H.capture(function fn26282() {
      const value = env[1];
      value(true);
      const value2 = env[9];
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value3 = get_p[7];
      const value4 = make33652(env);
      const value5 = global_setTimeout(value4, value3);
      value2.current = value5;
      return void 0;
    }, env);
  }

  // F26283
  function make26283(env) {
    return H.capture(function fn26283(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[7];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.dismissUpdateBubble;
      r2 = r3.id;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = env;
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F26284
  function make26284(env) {
    return H.capture(function fn26284(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg1;
      r4 = r1.kind;
      r3 = "app";
      if (!(!(r4 === r3))) {
        r3 = r1.dismissKey;
        if (r3) {
          r4 = r2[0];
          r3 = r2[1];
          r3 = r3[11];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.dismissUpdate;
          r3 = r1.dismissKey;
          r3 = Reflect.apply(r4, r0, [r3]);
        }
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[7];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.dismissUpdateBubble;
      r1 = r1.id;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26285
  function make26285(env) {
    return H.capture(function fn26285(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_dismissUpdateBubbles = value4.dismissUpdateBubbles;
      get_dismissUpdateBubbles(arg1);
      return void 0;
    }, env);
  }

  // F26286
  function make26286(env) {
    return H.capture(function fn26286(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[5];
      const value2 = make33653(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F26287
  function make26287(env) {
    return H.capture(function fn26287() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_updateBubbleLayout = value4.updateBubbleLayout;
      const value5 = env[2];
      const value6 = env[3];
      return get_updateBubbleLayout(value5, value6);
    }, env);
  }

  // F26288
  function make26288(env) {
    return H.capture(function fn26288(arg1) {
      const value = {key: null, item: null};
      const get_id = arg1.id;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "item-", [get_id]);
      value.key = value2;
      value.item = arg1;
      return value;
    }, env);
  }

  // F26289 · onLayout
  function make26289(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setTopBubbleHeight = value4.setTopBubbleHeight;
      const value5 = env[18];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return get_setTopBubbleHeight(value5, get_height);
    }, env);
  }

  // F26290
  function make26290(env) {
    return H.capture(function fn26290(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r7 = H.scope(env);
      r3 = arg1;
      r9 = arg2;
      r11 = r3.item;
      r7[0] = r11;
      if (!(r11)) {
        r4 = r8[16];
        r4 = r4.hidden;
        r7[1] = r4;
        r0 = 0;
        if (!(r4 > r0)) {
          r6 = r8[6];
          r5 = "update.bubble.collapse";
          r1 = void 0;
          r12 = Reflect.apply(r6, r1, [r5]);
        } else {
          r10 = r8[6];
          r6 = {count: null};
          r6.count = r4;
          r5 = "update.bubble.more";
          r1 = void 0;
          r12 = Reflect.apply(r10, r1, [r5, r6]);
        }
        r5 = env.p;
        r6 = r5[6];
        r10 = r6.jsx;
        r6 = r5[25];
        r5 = {title: null, a11yLabel: null, index: null, pitch: null, onMeasure: null, onPress: null, onClose: null};
        r5.title = r12;
        r5.a11yLabel = r12;
        r5.index = r9;
        r12 = r8[15];
        r5.pitch = r12;
        r12 = r8[14];
        r5.onMeasure = r12;
        r12 = make33654(r7);
        r5.onPress = r12;
        r2 = r4 > r0;
        r1 = void 0;
        r4 = void 0;
        if (r2) {
          r4 = make33655(r8);
        }
        r5.onClose = r4;
        r4 = r3.key;
        r4 = Reflect.apply(r10, r1, [r6, r5, r4]);
        return r4;
      }
      r4 = r11.kind;
      r5 = "feedback";
      if (!(r4 === r5)) {
        r6 = r11.kind;
        r4 = "plugin";
        if (!(r6 === r4)) {
          r6 = r8[6];
          r4 = "update.title";
          r1 = void 0;
          r12 = Reflect.apply(r6, r1, [r4]);
        } else {
          r10 = r8[6];
          r4 = "update.bubble.plugin";
          r1 = void 0;
          r12 = Reflect.apply(r10, r1, [r4]);
          r6 = r10;
        }
      } else {
        r10 = r8[6];
        r4 = r11.count;
        r1 = null;
        if (!(!(r4 == r1))) {
          r4 = 0;
        }
        r13 = {count: null};
        r13.count = r4;
        r4 = "feedback.newReplies";
        r1 = void 0;
        r12 = Reflect.apply(r10, r1, [r4, r13]);
        r6 = r10;
      }
      r4 = r11.kind;
      if (!(r4 === r5)) {
        r5 = r11.kind;
        r4 = "plugin";
        r10 = r12;
        if (!(r5 === r4)) {
          r5 = {title: null, version: null};
          r5.title = r12;
          r4 = r11.versionName;
          r5.version = r4;
          r4 = "update.bubble.openA11y";
          r1 = void 0;
          r10 = Reflect.apply(r6, r1, [r4, r5]);
        }
      } else {
        r4 = r11.count;
        r1 = null;
        if (!(!(r4 == r1))) {
          r4 = 0;
        }
        r5 = {count: null};
        r5.count = r4;
        r4 = "feedback.railUnread";
        r1 = void 0;
        r10 = Reflect.apply(r6, r1, [r4, r5]);
      }
      r4 = env.p;
      r5 = r4[6];
      r6 = r5.jsx;
      r5 = r4[25];
      r4 = {title: null, version: null, a11yLabel: null, index: null, pitch: null, onMeasure: null, onPress: null, onClose: null};
      r4.title = r12;
      r11 = r11.versionName;
      r4.version = r11;
      r4.a11yLabel = r10;
      r4.index = r9;
      r9 = r8[15];
      r4.pitch = r9;
      r8 = r8[14];
      r4.onMeasure = r8;
      r8 = make33656(r7);
      r4.onPress = r8;
      r7 = make33657(r7);
      r4.onClose = r7;
      r3 = r3.key;
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F26291
  function make26291(env) {
    return H.capture(function fn26291() {
      const scope = H.scope(env);
      scope[0] = null;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[10];
      const value2 = make33658(scope);
      const value3 = global_setTimeout(value2, value);
      scope[1] = value3;
      return make33659(scope);
    }, env);
  }

  // F26292
  function make26292(env) {
    return H.capture(function fn26292() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = r5[0];
      r2 = r5[5];
      r3 = r2.current;
      r3 = r4 - r3;
      r2.current = r4;
      r0 = 0;
      if (!(r3 === r0)) {
        r2 = H.scope(null);
        r6 = r5[4];
        r4 = r6.setValue;
        r5 = r5[1];
        r3 = -r3;
        r3 = r3 * r5;
        r3 = Reflect.apply(r4, r6, [r3]);
        r7 = env.p;
        r3 = r7[3];
        r5 = r3.Animated;
        r4 = r5.spring;
        r3 = {toValue: 0};
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[12];
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r7]);
        r7 = r7.SPRING;
        r9 = r7.panel;
        r10 = r3;
        r7 = H.spread(r10, r9);
        r1 = true;
        H.own(r3, "useNativeDriver", r1);
        r4 = Reflect.apply(r4, r5, [r6, r3]);
        r2[0] = r4;
        r3 = r4.start;
        r3 = Reflect.apply(r3, r4, []);
        r2 = make33660(r2);
        return r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26293
  function make26293(env) {
    return H.capture(function fn26293() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[11];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26294
  function make26294(env) {
    return H.capture(function fn26294() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[13];
      r3 = r2.current;
      if (!(r3)) {
        r0 = true;
        r2.current = r0;
        r6 = env.p;
        r2 = r6[3];
        r5 = r2.Animated;
        r4 = r5.timing;
        r3 = r1[3];
        r2 = {toValue: 0, duration: null, useNativeDriver: true};
        r0 = r6[16];
        r2.duration = r0;
        r3 = Reflect.apply(r4, r5, [r3, r2]);
        r2 = r3.start;
        r1 = make33661(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26295
  function make26295(env) {
    return H.capture(function fn26295() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      r5 = env;
      r7 = env.p;
      r13 = r7[0];
      r12 = r7[1];
      r4 = r12[15];
      r2 = void 0;
      r4 = Reflect.apply(r13, r2, [r4]);
      r6 = r4.Gesture;
      r4 = r6.Pan;
      r8 = Reflect.apply(r4, r6, []);
      r6 = r8.enabled;
      r4 = r5[6];
      r9 = Reflect.apply(r6, r8, [r4]);
      r8 = r9.onUpdate;
      r4 = r7[19];
      r14 = [];
      r14[0] = r4;
      r4 = r5[10];
      r14[1] = r4;
      r1 = r7[15];
      r14[2] = r1;
      r10 = r5[8];
      r14[3] = r10;
      r11 = r5[9];
      r14[4] = r11;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r20 = r14;
      r15 = H.begin(r20);
      r14 = r20;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r14 = r15;
      r1 = r14 === r2;
      r14 = void 0;
      if (!(r1)) {
        r14 = r16;
      }
      r19 = void 0;
      if (!(r1)) {
        r16 = r20;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r3 = r17 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r16;
          r1 = r3;
        }
      }
      r6[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r16 = r20;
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
      r6[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        r16 = r20;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r21 = r15;
        r3 = r21 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r16;
          r1 = r3;
        }
      }
      r6[2] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
        r21 = r15;
        r3 = r21 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r20;
          r1 = r3;
        }
      }
      r6[3] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r6 = make37303(r6);
      r15 = [];
      r15[0] = r19;
      r15[1] = r18;
      r15[2] = r17;
      r15[3] = r16;
      r6.__closure = r15;
      r0 = 11963976053953.0;
      r6.__workletHash = r0;
      r6.__initData = r14;
      r8 = Reflect.apply(r8, r9, [r6]);
      r6 = r8.onEnd;
      r14 = r7[22];
      r9 = [];
      r9[0] = r14;
      r14 = r5[11];
      r9[1] = r14;
      r9[2] = r10;
      r10 = r7[4];
      r14 = r10.withSpring;
      r9[3] = r14;
      r12 = r12[12];
      r12 = Reflect.apply(r13, r2, [r12]);
      r12 = r12.SPRING;
      r9[4] = r12;
      r9[5] = r11;
      r9[6] = r4;
      r1 = r7[13];
      r9[7] = r1;
      r1 = r7[14];
      r9[8] = r1;
      r1 = r7[12];
      r9[9] = r1;
      r11 = r10.withTiming;
      r9[10] = r11;
      r1 = r7[8];
      r9[11] = r1;
      r1 = r7[16];
      r9[12] = r1;
      r11 = r7[20];
      r9[13] = r11;
      r10 = r10.runOnJS;
      r9[14] = r10;
      r5 = r5[12];
      r9[15] = r5;
      r1 = r7[17];
      r9[16] = r1;
      r1 = r7[9];
      r9[17] = r1;
      r5 = r7[21];
      r9[18] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
      r5[5] = r2;
      r5[6] = r2;
      r5[7] = r2;
      r5[8] = r2;
      r5[9] = r2;
      r5[10] = r2;
      r5[11] = r2;
      r5[12] = r2;
      r5[13] = r2;
      r5[14] = r2;
      r5[15] = r2;
      r5[16] = r2;
      r5[17] = r2;
      r29 = r9;
      r10 = H.begin(r29);
      r9 = r29;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r28 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r28 = void 0;
        r1 = r3;
        if (!(r3)) {
          r28 = r11;
          r1 = r3;
        }
      }
      r5[0] = r28;
      r27 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r27 = void 0;
        r1 = r3;
        if (!(r3)) {
          r27 = r11;
          r1 = r3;
        }
      }
      r5[1] = r27;
      r26 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r26 = void 0;
        r1 = r3;
        if (!(r3)) {
          r26 = r11;
          r1 = r3;
        }
      }
      r5[2] = r26;
      r25 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r11;
          r1 = r3;
        }
      }
      r5[3] = r25;
      r24 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r11;
          r1 = r3;
        }
      }
      r5[4] = r24;
      r23 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r11;
          r1 = r3;
        }
      }
      r5[5] = r23;
      r22 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r11;
          r1 = r3;
        }
      }
      r5[6] = r22;
      r21 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r11;
          r1 = r3;
        }
      }
      r5[7] = r21;
      r20 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r11;
          r1 = r3;
        }
      }
      r5[8] = r20;
      r19 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r11;
          r1 = r3;
        }
      }
      r5[9] = r19;
      r18 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r11;
          r1 = r3;
        }
      }
      r5[10] = r18;
      r17 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r11;
          r1 = r3;
        }
      }
      r5[11] = r17;
      r16 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r11;
          r1 = r3;
        }
      }
      r5[12] = r16;
      r15 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r11;
          r1 = r3;
        }
      }
      r5[13] = r15;
      r14 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r5[14] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r5[15] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r29;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r30 = r10;
        r3 = r30 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r5[16] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r29 = step.value; } else { r10 = r29 = void 0; };
        r30 = r10;
        r3 = r30 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r29;
          r1 = r3;
        }
      }
      r5[17] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r5 = make37304(r5);
      r10 = [];
      r10[0] = r28;
      r10[1] = r27;
      r10[2] = r26;
      r10[3] = r25;
      r10[4] = r24;
      r10[5] = r23;
      r10[6] = r22;
      r10[7] = r21;
      r10[8] = r20;
      r10[9] = r19;
      r10[10] = r18;
      r10[11] = r17;
      r10[12] = r16;
      r10[13] = r15;
      r10[14] = r14;
      r10[15] = r13;
      r10[16] = r12;
      r10[17] = r11;
      r5.__closure = r10;
      r0 = 9094861904575.0;
      r5.__workletHash = r0;
      r5.__initData = r9;
      r6 = Reflect.apply(r6, r8, [r5]);
      r5 = r6.onFinalize;
      r8 = r7[23];
      r7 = [];
      r7[0] = r8;
      r7[1] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r4[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make37305(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 12608052329425.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F26296 · onLayout
  function make26296(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[2];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F33650
  function make33650(env) {
    return H.capture(function fn33650() {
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

  // F33651
  function make33651(env) {
    return H.capture(function fn33651() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F33652
  function make33652(env) {
    return H.capture(function fn33652() {
      const value = env[9];
      value.current = null;
      const value2 = env[1];
      value2(false);
      return void 0;
    }, env);
  }

  // F33653
  function make33653(env) {
    return H.capture(function fn33653(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r1 = env;
      r1 = r1[0];
      r3 = r2 - r1;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 < r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F33654 · onPress
  function make33654(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = make37300(env);
      return value(value2);
    }, env);
  }

  // F33655
  function make33655(env) {
    return H.capture(function fn33655() {
      const value = env[13];
      const value2 = env[17];
      const get_map = value2.map;
      const value3 = make37301(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      return value(value4);
    }, env);
  }

  // F33656 · onPress
  function make33656(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[11];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F33657 · onClose
  function make33657(env) {
    return H.capture(function onClose() {
      const get_p = env.p;
      const value = get_p[12];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F33658
  function make33658(env) {
    return H.capture(function fn33658() {
      const value = env.p.p;
      const value2 = value[3];
      const get_Animated = value2.Animated;
      const get_spring = get_Animated.spring;
      const get_p = env.p;
      const value3 = get_p[3];
      const value4 = {toValue: 1};
      const value5 = value[0];
      const value6 = value[1];
      const value7 = value6[12];
      const value8 = value5(value7);
      const get_SPRING = value8.SPRING;
      const get_panel = get_SPRING.panel;
      H.spread(value4, get_panel);
      H.own(value4, "useNativeDriver", true);
      const value9 = Reflect.apply(get_spring, get_Animated, [value3, value4]);
      env[0] = value9;
      const get_start = value9.start;
      const value10 = make37302(get_p);
      Reflect.apply(get_start, value9, [value10]);
      return void 0;
    }, env);
  }

  // F33659
  function make33659(env) {
    return H.capture(function fn33659() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("clearTimeout");
      r3 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[0];
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.stop;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  // F33660
  function make33660(env) {
    return H.capture(function fn33660() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F33661
  function make33661(env) {
    return H.capture(function fn33661() {
      const value = env[12];
      return value();
    }, env);
  }

  // F33662 · UpdateBubbleTsx6
  function make33662(env) {
    return H.capture(function UpdateBubbleTsx6() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      value2.translateX = get_value;
      const value4 = [];
      value4[0] = value2;
      const value5 = {translateY: null};
      const value6 = env[1];
      const get_value2 = value6.value;
      value5.translateY = get_value2;
      value4[1] = value5;
      value.transform = value4;
      return value;
    }, env);
  }

  // F37300
  function make37300(env) {
    return H.capture(function fn37300(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[1];
      r2 = 0;
      r1 = r3 > r2;
      if (r1) {
        r3 = arg1;
        r0 = 1;
        r2 = r3 + r0;
      }
      return r2;
    }, env);
  }

  // F37301
  function make37301(env) {
    return H.capture(function fn37301(arg1) {
      return arg1.id;
    }, env);
  }

  // F37302
  function make37302(env) {
    return H.capture(function fn37302() {
      const value = env[7];
      return value(true);
    }, env);
  }

  // F37303 · UpdateBubbleTsx1
  function make37303(env) {
    return H.capture(function UpdateBubbleTsx1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r6 = r4[0];
            r7 = r6.value;
            r1 = 0;
            if (!(r7 === r1)) { block = 148; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.abs;
            r8 = r5.translationX;
            r8 = Reflect.apply(r9, r10, [r8]);
            r9 = r4[1];
            if (!(r8 < r9)) { block = 85; continue; }
            r11 = H.globalValue("Math");
            r10 = r11.abs;
            r8 = r5.translationY;
            r8 = Reflect.apply(r10, r11, [r8]);
            if (r8 < r9) { block = 258; continue; }
          case 85:
            r10 = H.globalValue("Math");
            r9 = r10.abs;
            r8 = r5.translationX;
            r8 = Reflect.apply(r9, r10, [r8]);
            r10 = H.globalValue("Math");
            r9 = r10.abs;
            r7 = r5.translationY;
            r7 = Reflect.apply(r9, r10, [r7]);
            r3 = r8 >= r7;
            r0 = 2;
            if (!r3) { block = 142; continue; }
            r0 = 1;
          case 142:
            r6.value = r0;
          case 148:
            r6 = r6.value;
            r0 = 1;
            if (r6 === r0) { block = 209; continue; }
            r7 = r4[3];
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r6 = r5.translationY;
            r6 = Reflect.apply(r8, r9, [r1, r6]);
            r7.value = r6;
            r6 = r4[2];
            r6.value = r1;
            r3 = void 0;
            return r3;
          case 209:
            r6 = r4[2];
            r7 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r5 = r5.translationX;
            r5 = Reflect.apply(r7, r8, [r1, r5]);
            r6.value = r5;
            r4 = r4[3];
            r4.value = r1;
            r3 = void 0;
            return r3;
          case 258:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F37304 · UpdateBubbleTsx4
  function make37304(env) {
    return H.capture(function UpdateBubbleTsx4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r9 = env;
      r4 = r9[0];
      r4 = r4.current;
      if (!(r4)) {
        r7 = r9[1];
        r6 = r9[2];
        r4 = r9[3];
        r5 = r4.page;
        r0 = 0;
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r0, r5]);
        r7.value = r5;
        r5 = r9[4];
        r4 = r4.page;
        r4 = Reflect.apply(r6, r1, [r0, r4]);
        r5.value = r4;
        return r1;
      }
      r4 = arg1;
      r5 = r9[5];
      r5 = r5.value;
      r0 = 1;
      if (!(r5 === r0)) {
        r5 = r4.translationY;
        r6 = -r5;
        r5 = r9[6];
        r1 = r6 > r5;
        if (r1) {
          r7 = r4.velocityY;
          r5 = r9[7];
          r5 = -r5;
          r1 = r7 < r5;
        }
        r5 = r9[8];
        if (!(r6 > r5)) {
          if (!(r1)) {
            r6 = r9[4];
            r7 = r9[9];
            r5 = {duration: null};
            r8 = r9[15];
            r5.duration = r8;
            r0 = 0;
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r0, r5]);
            r6.value = r5;
            return r1;
          }
        }
        r6 = r9[4];
        r10 = r9[9];
        r5 = r9[16];
        r8 = -r5;
        r7 = {duration: null};
        r5 = r9[11];
        r7.duration = r5;
        r5 = r9[17];
        r11 = [];
        r11[0] = r5;
        r5 = r9[13];
        r11[1] = r5;
        r5 = r9[14];
        r11[2] = r5;
        r5 = H.scope(null);
        r1 = void 0;
        r5[0] = r1;
        r5[1] = r1;
        r15 = r11;
        r12 = H.begin(r15);
        r11 = r15;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r11 = r12;
        r2 = r11 === r1;
        r11 = void 0;
        if (!(r2)) {
          r11 = r13;
        }
        r14 = void 0;
        if (!(r2)) {
          r13 = r15;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r16 = r12;
          r3 = r16 === r1;
          r14 = void 0;
          r2 = r3;
          if (!(r3)) {
            r14 = r13;
            r2 = r3;
          }
        }
        r5[0] = r14;
        r13 = void 0;
        if (!(r2)) {
          step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
          r16 = r12;
          r3 = r16 === r1;
          r13 = void 0;
          r2 = r3;
          if (!(r3)) {
            r13 = r15;
            r2 = r3;
          }
        }
        r5[1] = r13;
        if (!(r2)) {
          H.close(r12, false);
        }
        r5 = make39040(r5);
        r12 = [];
        r12[0] = r14;
        r12[1] = r13;
        r5.__closure = r12;
        r0 = 14592621320317.0;
        r5.__workletHash = r0;
        r5.__initData = r11;
        r5 = Reflect.apply(r10, r1, [r8, r7, r5]);
        r6.value = r5;
        return r1;
      }
      r6 = r4.translationX;
      r5 = r9[6];
      r1 = r6 > r5;
      if (r1) {
        r6 = r4.velocityX;
        r5 = r9[7];
        r1 = r6 > r5;
      }
      r5 = r4.translationX;
      r4 = r9[8];
      if (!(r5 > r4)) {
        if (!(r1)) {
          r5 = r9[1];
          r6 = r9[9];
          r4 = {duration: null};
          r7 = r9[15];
          r4.duration = r7;
          r0 = 0;
          r1 = void 0;
          r4 = Reflect.apply(r6, r1, [r0, r4]);
          r5.value = r4;
          return r1;
        }
      }
      r5 = r9[1];
      r8 = r9[9];
      r7 = r9[10];
      r6 = {duration: null};
      r4 = r9[11];
      r6.duration = r4;
      r10 = r9[12];
      r4 = [];
      r4[0] = r10;
      r10 = r9[13];
      r4[1] = r10;
      r9 = r9[14];
      r4[2] = r9;
      r13 = r4;
      r10 = H.begin(r13);
      r4 = r13;
      step = H.next(r10); if (step) { r4 = step.value; } else { r10 = r4 = void 0; };
      r9 = r10;
      r1 = void 0;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r4;
      }
      r12 = void 0;
      if (!(r2)) {
        r4 = r13;
        step = H.next(r10); if (step) { r4 = step.value; } else { r10 = r4 = void 0; };
        r11 = r10;
        r3 = r11 === r1;
        r12 = void 0;
        r2 = r3;
        if (!(r3)) {
          r12 = r4;
          r2 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r12;
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r3 = r14 === r1;
        r11 = void 0;
        r2 = r3;
        if (!(r3)) {
          r11 = r13;
          r2 = r3;
        }
      }
      r4[1] = r11;
      if (!(r2)) {
        H.close(r10, false);
      }
      r4 = make39039(r4);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r4.__closure = r10;
      r0 = 16263982571964.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r8, r1, [r7, r6, r4]);
      r5.value = r4;
      return r1;
    }, env);
  }

  // F37305 · UpdateBubbleTsx5
  function make37305(env) {
    return H.capture(function UpdateBubbleTsx5() {
      const value = env[0];
      value.value = 0;
      return void 0;
    }, env);
  }

  // F39039 · UpdateBubbleTsx2
  function make39039(env) {
    return H.capture(function UpdateBubbleTsx2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F39040 · UpdateBubbleTsx3
  function make39040(env) {
    return H.capture(function UpdateBubbleTsx3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2264(void 0);
};
