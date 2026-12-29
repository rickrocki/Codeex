// Metro 2963 · useHomeDrawerGesture
module.exports = function(H) {
  // F2964
  function make2964(env) {
    return H.capture(function module2963(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r8 = exports;
      r4 = dependencies;
      r5[1] = r4;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r8, r9, r6]);
      r6 = make19014(r5);
      r8.useHomeDrawerGesture = r6;
      r6 = r4[0];
      r2 = void 0;
      r6 = Reflect.apply(r7, r2, [r6]);
      r5[2] = r6;
      r6 = r4[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r5[3] = r6;
      r6 = [];
      r8 = {code: "(function springDrawer_useHomeDrawerGestureTs1(value,target,velocity){let[withSpring]=this.__closure;value.value=withSpring(target,{velocity:target===1?Math.max(0,velocity):Math.min(0,velocity),damping:22,stiffness:260,mass:0.8,overshootClamping:true});})"};
      r6[0] = r8;
      r4 = r4[2];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.withSpring;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make29941(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 7688825920199.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[4] = r4;
      r4 = {code: "(function useHomeDrawerGestureTs2(left_0,right_0,velLeft=0,velRight=0){let[leftOpenSV,rightOpenSV,motionEnabled,progress,rightProgress,springDrawer]=this.__closure;leftOpenSV.value=left_0;rightOpenSV.value=0;rightProgress.value=0;if(motionEnabled)springDrawer(progress,left_0,velLeft);else progress.value=left_0;})"};
      r5[5] = r4;
      r4 = {code: "(function useHomeDrawerGestureTs3(){let[longPressed,gestureStartProgress,progress,gestureStartRight,rightProgress,gestureAccepted,activePane]=this.__closure;longPressed.value=false;gestureStartProgress.value=progress.value;gestureStartRight.value=rightProgress.value;gestureAccepted.value=true;if(progress.value>0.5)activePane.value=1;else if(rightProgress.value>0.5)activePane.value=2;else if(progress.value>0)activePane.value=1;else if(rightProgress.value>0)activePane.value=2;else activePane.value=0;})"};
      r5[6] = r4;
      r4 = {code: "(function useHomeDrawerGestureTs4(){let[longPressed,textSelectionPresent,IS_HARMONY,drawerSwipeLocked,gestureAccepted,gestureSettled,traceTouching,gestureStartProgress,progress,gestureStartRight,rightProgress,runOnJS,openFreeze,busyOn,suppressSelection]=this.__closure;if(longPressed.value||textSelectionPresent.value||IS_HARMONY&&drawerSwipeLocked.value){gestureAccepted.value=false;gestureSettled.value=true;return;}traceTouching.value=true;gestureStartProgress.value=progress.value;gestureStartRight.value=rightProgress.value;gestureSettled.value=false;runOnJS(openFreeze)();runOnJS(busyOn)();runOnJS(suppressSelection)();})"};
      r5[7] = r4;
      r4 = {code: "(function useHomeDrawerGestureTs5(event){let[gestureAccepted,activePane,progress,gestureStartProgress,panelWidth,rightProgress,gestureStartRight]=this.__closure;if(!gestureAccepted.value)return;const dx=event.translationX;if(dx>0)activePane.value=1;progress.value=Math.max(0,Math.min(1,gestureStartProgress.value+dx/panelWidth));})"};
      r5[8] = r4;
      r4 = {code: "(function useHomeDrawerGestureTs6(event_0){let[gestureAccepted,gestureSettled,panelWidth,activePane,progress,rightProgress,landDrawers,runOnJS,applyDrawerState]=this.__closure;if(!gestureAccepted.value)return;gestureSettled.value=true;const vx=event_0.velocityX;const left=vx>420||(vx>=-420&&progress.value>=0.35)?1:0;landDrawers(left,0,vx/panelWidth,0);runOnJS(applyDrawerState)(left,0);})"};
      r5[9] = r4;
      r4 = {code: "(function useHomeDrawerGestureTs7(){let[traceTouching,runOnJS,busyOff,scheduleRelease,restoreSelection,gestureSettled,progress,rightProgress,leftOpenSV,rightOpenSV,landDrawers,applyDrawerState]=this.__closure;traceTouching.value=false;runOnJS(busyOff)();runOnJS(scheduleRelease)();runOnJS(restoreSelection)();if(gestureSettled.value)return;const left_2=progress.value>=0.5?1:0;const right_2=rightProgress.value>=0.5?1:0;if(progress.value===leftOpenSV.value&&rightProgress.value===rightOpenSV.value)return;landDrawers(left_2,right_2,0,0);runOnJS(applyDrawerState)(left_2,right_2);})"};
      r5[10] = r4;
      return r2;
    }, env);
  }

  // F19014 · useHomeDrawerGesture
  function make19014(env) {
    return H.capture(function useHomeDrawerGesture(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var step;
      r18 = env;
      r4 = H.scope(env);
      r5 = arg1;
      r31 = r5.wideWindow;
      r4[0] = r31;
      r8 = r5.motionEnabled;
      r27 = r5.panelWidth;
      r4[1] = r27;
      r5 = r5.dismissSwipeHint;
      r4[2] = r5;
      r1 = void 0;
      r4[3] = r1;
      r4[4] = r1;
      r4[5] = r1;
      r4[6] = r1;
      r4[7] = r1;
      r4[8] = r1;
      r4[9] = r1;
      r4[10] = r1;
      r4[11] = r1;
      r4[12] = r1;
      r4[13] = r1;
      r4[14] = r1;
      r4[15] = r1;
      r4[16] = r1;
      r4[17] = r1;
      r4[18] = r1;
      r4[19] = r1;
      r4[20] = r1;
      r4[21] = r1;
      r4[22] = r1;
      r4[23] = r1;
      r4[24] = r1;
      r4[25] = r1;
      r4[26] = r1;
      r4[27] = r1;
      r4[28] = r1;
      r4[29] = r1;
      r4[30] = r1;
      r4[31] = r1;
      r4[32] = r1;
      r4[33] = r1;
      r4[34] = r1;
      r10 = r18[2];
      r6 = r10.useRef;
      r2 = false;
      r6 = Reflect.apply(r6, r1, [r2]);
      r4[3] = r6;
      r6 = r10.useRef;
      r6 = Reflect.apply(r6, r1, [r2]);
      r4[4] = r6;
      r9 = r10.useMemo;
      r7 = [];
      r6 = make29916(r18);
      r9 = Reflect.apply(r9, r1, [r6, r7]);
      r7 = r18[0];
      r6 = r18[1];
      r11 = r6[4];
      r11 = Reflect.apply(r7, r1, [r11]);
      r11 = r11.useSelectionHold;
      r3 = !r31;
      r12 = Reflect.apply(r11, r1, [r3]);
      r11 = r12.longPressed;
      r4[5] = r11;
      r17 = r12.holdGesture;
      r4[6] = r17;
      r12 = r6[2];
      r12 = Reflect.apply(r7, r1, [r12]);
      r12 = r12.useSharedValue;
      r0 = 0;
      r15 = Reflect.apply(r12, r1, [r0]);
      r4[7] = r15;
      r12 = r6[2];
      r12 = Reflect.apply(r7, r1, [r12]);
      r12 = r12.useSharedValue;
      r14 = Reflect.apply(r12, r1, [r0]);
      r4[8] = r14;
      r12 = r6[2];
      r12 = Reflect.apply(r7, r1, [r12]);
      r12 = r12.useSharedValue;
      r30 = Reflect.apply(r12, r1, [r0]);
      r4[9] = r30;
      r12 = r6[2];
      r12 = Reflect.apply(r7, r1, [r12]);
      r12 = r12.useSharedValue;
      r29 = Reflect.apply(r12, r1, [r0]);
      r4[10] = r29;
      r12 = r6[2];
      r12 = Reflect.apply(r7, r1, [r12]);
      r12 = r12.useSharedValue;
      r34 = Reflect.apply(r12, r1, [r2]);
      r4[11] = r34;
      r12 = r6[2];
      r12 = Reflect.apply(r7, r1, [r12]);
      r12 = r12.useSharedValue;
      r13 = Reflect.apply(r12, r1, [r0]);
      r4[12] = r13;
      r12 = r6[2];
      r12 = Reflect.apply(r7, r1, [r12]);
      r12 = r12.useSharedValue;
      r12 = Reflect.apply(r12, r1, [r0]);
      r4[13] = r12;
      r16 = r6[2];
      r16 = Reflect.apply(r7, r1, [r16]);
      r16 = r16.useSharedValue;
      r28 = Reflect.apply(r16, r1, [r0]);
      r4[14] = r28;
      r16 = r6[2];
      r16 = Reflect.apply(r7, r1, [r16]);
      r16 = r16.useSharedValue;
      r3 = true;
      r33 = Reflect.apply(r16, r1, [r3]);
      r4[15] = r33;
      r16 = r6[2];
      r16 = Reflect.apply(r7, r1, [r16]);
      r16 = r16.useSharedValue;
      r32 = Reflect.apply(r16, r1, [r2]);
      r4[16] = r32;
      r6 = r6[5];
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r6.useDrawerTrace;
      r43 = !r31;
      r47 = "phone";
      r48 = void 0;
      r46 = r15;
      r45 = r14;
      r44 = r32;
      r6 = Reflect.apply(r7, r48, [r47, r46, r45, r44, r43]);
      r16 = r10.useCallback;
      r7 = [];
      r6 = make29917(r18);
      r24 = Reflect.apply(r16, r1, [r6, r7]);
      r4[17] = r24;
      r16 = r10.useCallback;
      r7 = [];
      r6 = make29918(r18);
      r20 = Reflect.apply(r16, r1, [r6, r7]);
      r4[18] = r20;
      r16 = r10.useCallback;
      r7 = [];
      r6 = make29919(r18);
      r19 = Reflect.apply(r16, r1, [r6, r7]);
      r4[19] = r19;
      r16 = r10.useCallback;
      r7 = [];
      r6 = make29920(r18);
      r23 = Reflect.apply(r16, r1, [r6, r7]);
      r4[20] = r23;
      r16 = r10.useCallback;
      r7 = [];
      r6 = make29921(r18);
      r22 = Reflect.apply(r16, r1, [r6, r7]);
      r4[21] = r22;
      r16 = r10.useCallback;
      r7 = [];
      r6 = make29922(r18);
      r21 = Reflect.apply(r16, r1, [r6, r7]);
      r4[22] = r21;
      r16 = r10.useCallback;
      r7 = [];
      r7[0] = r24;
      r6 = make29923(r4);
      r16 = Reflect.apply(r16, r1, [r6, r7]);
      r4[23] = r16;
      r7 = r10.useCallback;
      r6 = [];
      r6[0] = r5;
      r5 = make29924(r4);
      r25 = Reflect.apply(r7, r1, [r5, r6]);
      r4[24] = r25;
      r7 = r10.useCallback;
      r6 = r18[5];
      r5 = [];
      r5[0] = r6;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r8;
      r5[4] = r15;
      r5[5] = r14;
      r6 = r18[4];
      r5[6] = r6;
      r6 = H.scope(null);
      r6[0] = r1;
      r6[1] = r1;
      r6[2] = r1;
      r6[3] = r1;
      r6[4] = r1;
      r6[5] = r1;
      r41 = r5;
      r26 = H.begin(r41);
      r5 = r41;
      step = H.next(r26); if (step) { r35 = step.value; } else { r26 = r35 = void 0; };
      r5 = r26;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r35;
      }
      r40 = void 0;
      if (!(r2)) {
        r35 = r41;
        step = H.next(r26); if (step) { r35 = step.value; } else { r26 = r35 = void 0; };
        r36 = r26;
        r3 = r36 === r1;
        r40 = void 0;
        r2 = r3;
        if (!(r3)) {
          r40 = r35;
          r2 = r3;
        }
      }
      r6[0] = r40;
      r39 = void 0;
      if (!(r2)) {
        r35 = r41;
        step = H.next(r26); if (step) { r35 = step.value; } else { r26 = r35 = void 0; };
        r36 = r26;
        r3 = r36 === r1;
        r39 = void 0;
        r2 = r3;
        if (!(r3)) {
          r39 = r35;
          r2 = r3;
        }
      }
      r6[1] = r39;
      r38 = void 0;
      if (!(r2)) {
        r35 = r41;
        step = H.next(r26); if (step) { r35 = step.value; } else { r26 = r35 = void 0; };
        r36 = r26;
        r3 = r36 === r1;
        r38 = void 0;
        r2 = r3;
        if (!(r3)) {
          r38 = r35;
          r2 = r3;
        }
      }
      r6[2] = r38;
      r37 = void 0;
      if (!(r2)) {
        r35 = r41;
        step = H.next(r26); if (step) { r35 = step.value; } else { r26 = r35 = void 0; };
        r36 = r26;
        r3 = r36 === r1;
        r37 = void 0;
        r2 = r3;
        if (!(r3)) {
          r37 = r35;
          r2 = r3;
        }
      }
      r6[3] = r37;
      r36 = void 0;
      if (!(r2)) {
        r35 = r41;
        step = H.next(r26); if (step) { r35 = step.value; } else { r26 = r35 = void 0; };
        r42 = r26;
        r3 = r42 === r1;
        r36 = void 0;
        r2 = r3;
        if (!(r3)) {
          r36 = r35;
          r2 = r3;
        }
      }
      r6[4] = r36;
      r35 = void 0;
      if (!(r2)) {
        step = H.next(r26); if (step) { r41 = step.value; } else { r26 = r41 = void 0; };
        r42 = r26;
        r3 = r42 === r1;
        r35 = void 0;
        r2 = r3;
        if (!(r3)) {
          r35 = r41;
          r2 = r3;
        }
      }
      r6[5] = r35;
      if (!(r2)) {
        H.close(r26, false);
      }
      r6 = make35607(r6);
      r26 = [];
      r26[0] = r40;
      r26[1] = r39;
      r26[2] = r38;
      r26[3] = r37;
      r26[4] = r36;
      r26[5] = r35;
      r6.__closure = r26;
      r0 = 15964637721008.0;
      r6.__workletHash = r0;
      r6.__initData = r5;
      r5 = [];
      r5[0] = r13;
      r5[1] = r12;
      r5[2] = r8;
      r5[3] = r15;
      r5[4] = r14;
      r26 = Reflect.apply(r7, r1, [r6, r5]);
      r4[25] = r26;
      r7 = r10.useCallback;
      r6 = [];
      r6[0] = r26;
      r6[1] = r25;
      r5 = make29925(r4);
      r36 = Reflect.apply(r7, r1, [r5, r6]);
      r4[26] = r36;
      r7 = r10.useCallback;
      r6 = [];
      r6[0] = r36;
      r5 = make29926(r4);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      r4[27] = r5;
      r8 = r10.useCallback;
      r7 = [];
      r7[0] = r36;
      r6 = make29927(r4);
      r6 = Reflect.apply(r8, r1, [r6, r7]);
      r4[28] = r6;
      r35 = r10.useCallback;
      r8 = [];
      r8[0] = r5;
      r7 = make29928(r4);
      r7 = Reflect.apply(r35, r1, [r7, r8]);
      r4[29] = r7;
      r35 = r10.useCallback;
      r8 = [];
      r8[0] = r6;
      r6 = make29929(r4);
      r6 = Reflect.apply(r35, r1, [r6, r8]);
      r4[30] = r6;
      r37 = r10.useEffect;
      r35 = [];
      r35[0] = r19;
      r35[1] = r36;
      r8 = make29930(r4);
      r8 = Reflect.apply(r37, r1, [r8, r35]);
      r37 = r10.useEffect;
      r35 = [];
      r35[0] = r19;
      r8 = make29931(r4);
      r8 = Reflect.apply(r37, r1, [r8, r35]);
      r8 = r10.useRef;
      r8 = Reflect.apply(r8, r1, [r31]);
      r4[31] = r8;
      r37 = r10.useEffect;
      r35 = [];
      r35[0] = r31;
      r35[1] = r15;
      r35[2] = r14;
      r35[3] = r13;
      r35[4] = r12;
      r8 = make29932(r4);
      r8 = Reflect.apply(r37, r1, [r8, r35]);
      r35 = r10.useCallback;
      r8 = [];
      r8[0] = r24;
      r8[1] = r21;
      r8[2] = r5;
      r5 = make29933(r4);
      r8 = Reflect.apply(r35, r1, [r5, r8]);
      r37 = r10.useEffect;
      r35 = [];
      r35[0] = r7;
      r35[1] = r6;
      r5 = make29934(r4);
      r5 = Reflect.apply(r37, r1, [r5, r35]);
      r37 = r10.useCallback;
      r35 = [];
      r35[0] = r6;
      r35[1] = r7;
      r5 = make29935(r4);
      r5 = Reflect.apply(r37, r1, [r5, r35]);
      r35 = r10.useState;
      r18 = make29936(r18);
      r37 = Reflect.apply(r35, r1, [r18]);
      r35 = r37;
      r18 = H.begin(r35);
      step = H.next(r18); if (step) { r35 = step.value; } else { r18 = r35 = void 0; };
      r37 = r18;
      r2 = r37 === r1;
      r38 = void 0;
      if (!(r2)) {
        r38 = r35;
      }
      r4[32] = r38;
      if (!(r2)) {
        H.close(r18, false);
      }
      r37 = r10.useCallback;
      r35 = [];
      r35[0] = r15;
      r35[1] = r14;
      r18 = make29937(r4);
      r37 = Reflect.apply(r37, r1, [r18, r35]);
      r4[33] = r37;
      r35 = r10.useEffect;
      r18 = [];
      r18[0] = r38;
      r18[1] = r37;
      r18[2] = r21;
      r18[3] = r36;
      r18[4] = r16;
      r16 = make29938(r4);
      r16 = Reflect.apply(r35, r1, [r16, r18]);
      r18 = r10.useMemo;
      r16 = [];
      r16[0] = r34;
      r16[1] = r33;
      r16[2] = r32;
      r16[3] = r31;
      r16[4] = r30;
      r16[5] = r29;
      r16[6] = r13;
      r16[7] = r12;
      r16[8] = r28;
      r16[9] = r27;
      r16[10] = r15;
      r16[11] = r14;
      r16[12] = r26;
      r16[13] = r25;
      r16[14] = r24;
      r16[15] = r23;
      r16[16] = r22;
      r16[17] = r21;
      r16[18] = r20;
      r16[19] = r19;
      r16[20] = r11;
      r11 = make29939(r4);
      r11 = Reflect.apply(r18, r1, [r11, r16]);
      r4[34] = r11;
      r16 = r10.useMemo;
      r10 = [];
      r10[0] = r11;
      r10[1] = r17;
      r4 = make29940(r4);
      r10 = Reflect.apply(r16, r1, [r4, r10]);
      r4 = {progress: null, rightProgress: null, leftOpenSV: null, rightOpenSV: null, drawerGesture: null, surfaceGesture: null, disabledDrawerGesture: null, openDrawer: null, closeDrawer: null, closeRightDrawer: null, closeAny: null};
      r4.progress = r15;
      r4.rightProgress = r14;
      r4.leftOpenSV = r13;
      r4.rightOpenSV = r12;
      r4.drawerGesture = r11;
      r4.surfaceGesture = r10;
      r4.disabledDrawerGesture = r9;
      r4.openDrawer = r8;
      r4.closeDrawer = r7;
      r4.closeRightDrawer = r6;
      r4.closeAny = r5;
      return r4;
    }, env);
  }

  // F29916
  function make29916(env) {
    return H.capture(function fn29916() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_Gesture = value4.Gesture;
      const get_Pan = get_Gesture.Pan;
      const value5 = Reflect.apply(get_Pan, get_Gesture, []);
      const get_enabled = value5.enabled;
      return Reflect.apply(get_enabled, value5, [false]);
    }, env);
  }

  // F29917
  function make29917(env) {
    return H.capture(function fn29917() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_freezeStream = value4.freezeStream;
      return get_freezeStream();
    }, env);
  }

  // F29918
  function make29918(env) {
    return H.capture(function fn29918() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_setTextSelectionSuppressed = value4.setTextSelectionSuppressed;
      return get_setTextSelectionSuppressed(true);
    }, env);
  }

  // F29919
  function make29919(env) {
    return H.capture(function fn29919() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_setTextSelectionSuppressed = value4.setTextSelectionSuppressed;
      return get_setTextSelectionSuppressed(false);
    }, env);
  }

  // F29920
  function make29920(env) {
    return H.capture(function fn29920() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_setUiBusy = value4.setUiBusy;
      return get_setUiBusy(true);
    }, env);
  }

  // F29921
  function make29921(env) {
    return H.capture(function fn29921() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_setUiBusy = value4.setUiBusy;
      return get_setUiBusy(false);
    }, env);
  }

  // F29922
  function make29922(env) {
    return H.capture(function fn29922() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_releaseStreamAfter = value4.releaseStreamAfter;
      return get_releaseStreamAfter();
    }, env);
  }

  // F29923
  function make29923(env) {
    return H.capture(function fn29923() {
      const value = env[17];
      value();
      return void 0;
    }, env);
  }

  // F29924
  function make29924(env) {
    return H.capture(function fn29924(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[3];
            r6 = r5.current;
            if (r6) { block = 24; continue; }
            r7 = r4[4];
            r6 = r7.current;
          case 24:
            r10 = arg1;
            r9 = arg2;
            r0 = 1;
            r2 = r10 === r0;
            r5.current = r2;
            r5 = r4[4];
            r3 = r9 === r0;
            r5.current = r3;
            r5 = env.p;
            r8 = r5[0];
            r7 = r5[1];
            r11 = r7[9];
            r1 = void 0;
            r11 = Reflect.apply(r8, r1, [r11]);
            r11 = r11.refreshSystemBack;
            r11 = Reflect.apply(r11, r1, []);
            r0 = 0;
            if (!(r10 === r0)) { block = 141; continue; }
            if (!(r9 === r0)) { block = 141; continue; }
            r7 = r7[10];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isKeyboardClaimed;
            r7 = Reflect.apply(r7, r1, []);
            if (!r7) { block = 141; continue; }
            r7 = r5[3];
            r8 = r7.Keyboard;
            r7 = r8.dismiss;
            r7 = Reflect.apply(r7, r8, []);
          case 141:
            if (r6) { block = 170; continue; }
            if (r2) { block = 150; continue; }
            if (!r3) { block = 170; continue; }
          case 150:
            r5 = r5[3];
            r6 = r5.Keyboard;
            r5 = r6.dismiss;
            r5 = Reflect.apply(r5, r6, []);
          case 170:
            if (r2) { block = 176; continue; }
            if (!r3) { block = 184; continue; }
          case 176:
            r4 = r4[2];
            r4 = Reflect.apply(r4, r1, []);
          case 184:
            return r1;
        }
      }
    }, env);
  }

  // F29925
  function make29925(env) {
    return H.capture(function fn29925(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arguments[2];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = 0;
      }
      r6 = arguments[3];
      if (!(!(r6 === r1))) {
        r6 = 0;
      }
      r2 = env;
      r4 = arg1;
      r3 = 0;
      r5 = env.p;
      r8 = r5[0];
      r5 = r5[1];
      r9 = r5[11];
      r9 = Reflect.apply(r8, r1, [r9]);
      r10 = r9.traceMark;
      r9 = "drawer:phone:left:request";
      r9 = Reflect.apply(r10, r1, [r9, r4]);
      r5 = r5[11];
      r5 = Reflect.apply(r8, r1, [r5]);
      r8 = r5.traceMark;
      r5 = "drawer:phone:right:request";
      r5 = Reflect.apply(r8, r1, [r5, r3]);
      r5 = r2[25];
      r15 = void 0;
      r14 = r4;
      r13 = r3;
      r12 = r7;
      r11 = r6;
      r5 = Reflect.apply(r5, r15, [r14, r13, r12, r11]);
      r2 = r2[24];
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F29926
  function make29926(env) {
    return H.capture(function fn29926(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 0;
      }
      r2 = env;
      r8 = arg1;
      r2 = r2[26];
      r9 = void 0;
      r7 = 0;
      r6 = r4;
      r5 = 0;
      r2 = Reflect.apply(r2, r9, [r8, r7, r6, r5]);
      return r2;
    }, env);
  }

  // F29927
  function make29927(env) {
    return H.capture(function fn29927(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 0;
      }
      r2 = env;
      r7 = arg1;
      r2 = r2[26];
      r9 = void 0;
      r8 = 0;
      r6 = 0;
      r5 = r4;
      r2 = Reflect.apply(r2, r9, [r8, r7, r6, r5]);
      return r2;
    }, env);
  }

  // F29928
  function make29928(env) {
    return H.capture(function fn29928() {
      const value = env[27];
      return value(0);
    }, env);
  }

  // F29929
  function make29929(env) {
    return H.capture(function fn29929() {
      const value = env[28];
      return value(0);
    }, env);
  }

  // F29930
  function make29930(env) {
    return H.capture(function fn29930() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_onAppResume = value4.onAppResume;
      const value5 = make35608(env);
      return get_onAppResume(value5);
    }, env);
  }

  // F29931
  function make29931(env) {
    return H.capture(function fn29931() {
      return make35609(env);
    }, env);
  }

  // F29932
  function make29932(env) {
    return H.capture(function fn29932() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[31];
      r5 = r4.current;
      r3 = r2[0];
      if (!(r5 === r3)) {
        r4.current = r3;
        r3 = r2[7];
        r0 = 0;
        r3.value = r0;
        r3 = r2[8];
        r3.value = r0;
        r3 = r2[12];
        r3.value = r0;
        r3 = r2[13];
        r3.value = r0;
        r3 = r2[3];
        r1 = false;
        r3.current = r1;
        r2 = r2[4];
        r2.current = r1;
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[9];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        r2 = r2.refreshSystemBack;
        r2 = Reflect.apply(r2, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29933
  function make29933(env) {
    return H.capture(function fn29933() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_traceMark = value4.traceMark;
      get_traceMark("input:drawer-button");
      const value5 = env[17];
      value5();
      const value6 = env[22];
      value6();
      const value7 = env[27];
      value7(1);
      return void 0;
    }, env);
  }

  // F29934
  function make29934(env) {
    return H.capture(function fn29934() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_registerHomeDrawer = value4.registerHomeDrawer;
      const value5 = {isOpen: null, close: null};
      value5.isOpen = make35610(env);
      value5.close = make35611(env);
      get_registerHomeDrawer(value5);
      return make35612(get_p);
    }, env);
  }

  // F29935
  function make29935(env) {
    return H.capture(function fn29935() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[4];
      r2 = r2.current;
      if (!(r2)) {
        r2 = r1[29];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
      } else {
        r1 = r1[30];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29936
  function make29936(env) {
    return H.capture(function fn29936() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_nextInnerSwipeToken = value4.nextInnerSwipeToken;
      return get_nextInnerSwipeToken();
    }, env);
  }

  // F29937
  function make29937(env) {
    return H.capture(function fn29937(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = arg1;
      r4 = r2[4];
      r4 = r4.current;
      if (!(r4)) {
        r4 = r2[3];
        r4 = r4.current;
        r1 = void 0;
        if (!(r4)) {
          return r1;
        }
        r4 = r2[7];
        r0 = 1;
        r0 = r0 - r3;
        r4.value = r0;
        return r1;
      }
      r4 = r2[7];
      r0 = 0;
      r4.value = r0;
      r2 = r2[8];
      r0 = 1;
      r0 = r0 - r3;
      r2.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29938
  function make29938(env) {
    return H.capture(function fn29938() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_registerBackSurface = value4.registerBackSurface;
      const value5 = env[32];
      const value6 = {onStart: null, onProgress: null, onEnd: null};
      const value7 = env[23];
      value6.onStart = value7;
      const value8 = env[33];
      value6.onProgress = value8;
      value6.onEnd = make35613(env);
      const value9 = get_registerBackSurface(value5, value6);
      scope[0] = value9;
      const value10 = value2[9];
      const value11 = value(value10);
      const get_refreshSystemBack = value11.refreshSystemBack;
      get_refreshSystemBack();
      return make35614(scope);
    }, env);
  }

  // F29939
  function make29939(env) {
    return H.capture(function fn29939() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      r9 = env;
      r7 = env.p;
      r14 = r7[0];
      r13 = r7[1];
      r4 = r13[3];
      r2 = void 0;
      r4 = Reflect.apply(r14, r2, [r4]);
      r5 = r4.Gesture;
      r4 = r5.Pan;
      r5 = Reflect.apply(r4, r5, []);
      r4 = r5.enabled;
      r6 = r9[0];
      r1 = !r6;
      r6 = Reflect.apply(r4, r5, [r1]);
      r5 = r6.activeOffsetX;
      r4 = [-12, 12];
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.failOffsetY;
      r4 = [-28, 28];
      r17 = Reflect.apply(r5, r6, [r4]);
      r16 = r17.onTouchesDown;
      r4 = r7[6];
      r18 = [];
      r18[0] = r4;
      r12 = r9[5];
      r18[1] = r12;
      r5 = r9[9];
      r18[2] = r5;
      r11 = r9[7];
      r18[3] = r11;
      r6 = r9[10];
      r18[4] = r6;
      r10 = r9[8];
      r18[5] = r10;
      r8 = r9[11];
      r18[6] = r8;
      r4 = r9[14];
      r18[7] = r4;
      r15 = H.scope(null);
      r15[0] = r2;
      r15[1] = r2;
      r15[2] = r2;
      r15[3] = r2;
      r15[4] = r2;
      r15[5] = r2;
      r15[6] = r2;
      r27 = r18;
      r19 = H.begin(r27);
      r18 = r27;
      step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
      r18 = r19;
      r1 = r18 === r2;
      r18 = void 0;
      if (!(r1)) {
        r18 = r20;
      }
      r26 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r26 = void 0;
        r1 = r3;
        if (!(r3)) {
          r26 = r20;
          r1 = r3;
        }
      }
      r15[0] = r26;
      r25 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r20;
          r1 = r3;
        }
      }
      r15[1] = r25;
      r24 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r20;
          r1 = r3;
        }
      }
      r15[2] = r24;
      r23 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r20;
          r1 = r3;
        }
      }
      r15[3] = r23;
      r22 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r20;
          r1 = r3;
        }
      }
      r15[4] = r22;
      r21 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r28 = r19;
        r3 = r28 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r20;
          r1 = r3;
        }
      }
      r15[5] = r21;
      r20 = void 0;
      if (!(r1)) {
        step = H.next(r19); if (step) { r27 = step.value; } else { r19 = r27 = void 0; };
        r28 = r19;
        r3 = r28 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r27;
          r1 = r3;
        }
      }
      r15[6] = r20;
      if (!(r1)) {
        H.close(r19, false);
      }
      r15 = make37965(r15);
      r19 = [];
      r19[0] = r26;
      r19[1] = r25;
      r19[2] = r24;
      r19[3] = r23;
      r19[4] = r22;
      r19[5] = r21;
      r19[6] = r20;
      r15.__closure = r19;
      r0 = 11166540452407.0;
      r15.__workletHash = r0;
      r15.__initData = r18;
      r18 = Reflect.apply(r16, r17, [r15]);
      r17 = r18.onStart;
      r15 = r7[7];
      r19 = [];
      r19[0] = r15;
      r19[1] = r12;
      r12 = r13[7];
      r12 = Reflect.apply(r14, r2, [r12]);
      r12 = r12.textSelectionPresent;
      r19[2] = r12;
      r12 = r13[4];
      r12 = Reflect.apply(r14, r2, [r12]);
      r12 = r12.IS_HARMONY;
      r19[3] = r12;
      r12 = r13[16];
      r12 = Reflect.apply(r14, r2, [r12]);
      r12 = r12.drawerSwipeLocked;
      r19[4] = r12;
      r19[5] = r8;
      r12 = r9[15];
      r19[6] = r12;
      r15 = r9[16];
      r19[7] = r15;
      r19[8] = r5;
      r19[9] = r11;
      r19[10] = r6;
      r19[11] = r10;
      r16 = r13[2];
      r16 = Reflect.apply(r14, r2, [r16]);
      r16 = r16.runOnJS;
      r19[12] = r16;
      r16 = r9[17];
      r19[13] = r16;
      r16 = r9[20];
      r19[14] = r16;
      r16 = r9[18];
      r19[15] = r16;
      r16 = H.scope(null);
      r16[0] = r2;
      r16[1] = r2;
      r16[2] = r2;
      r16[3] = r2;
      r16[4] = r2;
      r16[5] = r2;
      r16[6] = r2;
      r16[7] = r2;
      r16[8] = r2;
      r16[9] = r2;
      r16[10] = r2;
      r16[11] = r2;
      r16[12] = r2;
      r16[13] = r2;
      r16[14] = r2;
      r36 = r19;
      r20 = H.begin(r36);
      r19 = r36;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r19 = r20;
      r1 = r19 === r2;
      r19 = void 0;
      if (!(r1)) {
        r19 = r21;
      }
      r35 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r35 = void 0;
        r1 = r3;
        if (!(r3)) {
          r35 = r21;
          r1 = r3;
        }
      }
      r16[0] = r35;
      r34 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r34 = void 0;
        r1 = r3;
        if (!(r3)) {
          r34 = r21;
          r1 = r3;
        }
      }
      r16[1] = r34;
      r33 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r33 = void 0;
        r1 = r3;
        if (!(r3)) {
          r33 = r21;
          r1 = r3;
        }
      }
      r16[2] = r33;
      r32 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r32 = void 0;
        r1 = r3;
        if (!(r3)) {
          r32 = r21;
          r1 = r3;
        }
      }
      r16[3] = r32;
      r31 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r31 = void 0;
        r1 = r3;
        if (!(r3)) {
          r31 = r21;
          r1 = r3;
        }
      }
      r16[4] = r31;
      r30 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r30 = void 0;
        r1 = r3;
        if (!(r3)) {
          r30 = r21;
          r1 = r3;
        }
      }
      r16[5] = r30;
      r29 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r29 = void 0;
        r1 = r3;
        if (!(r3)) {
          r29 = r21;
          r1 = r3;
        }
      }
      r16[6] = r29;
      r28 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r28 = void 0;
        r1 = r3;
        if (!(r3)) {
          r28 = r21;
          r1 = r3;
        }
      }
      r16[7] = r28;
      r27 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r27 = void 0;
        r1 = r3;
        if (!(r3)) {
          r27 = r21;
          r1 = r3;
        }
      }
      r16[8] = r27;
      r26 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r26 = void 0;
        r1 = r3;
        if (!(r3)) {
          r26 = r21;
          r1 = r3;
        }
      }
      r16[9] = r26;
      r25 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r21;
          r1 = r3;
        }
      }
      r16[10] = r25;
      r24 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r21;
          r1 = r3;
        }
      }
      r16[11] = r24;
      r23 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r21;
          r1 = r3;
        }
      }
      r16[12] = r23;
      r22 = void 0;
      if (!(r1)) {
        r21 = r36;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r37 = r20;
        r3 = r37 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r21;
          r1 = r3;
        }
      }
      r16[13] = r22;
      r21 = void 0;
      if (!(r1)) {
        step = H.next(r20); if (step) { r36 = step.value; } else { r20 = r36 = void 0; };
        r37 = r20;
        r3 = r37 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r36;
          r1 = r3;
        }
      }
      r16[14] = r21;
      if (!(r1)) {
        H.close(r20, false);
      }
      r16 = make37966(r16);
      r20 = [];
      r20[0] = r35;
      r20[1] = r34;
      r20[2] = r33;
      r20[3] = r32;
      r20[4] = r31;
      r20[5] = r30;
      r20[6] = r29;
      r20[7] = r28;
      r20[8] = r27;
      r20[9] = r26;
      r20[10] = r25;
      r20[11] = r24;
      r20[12] = r23;
      r20[13] = r22;
      r20[14] = r21;
      r16.__closure = r20;
      r0 = 15670938681619.0;
      r16.__workletHash = r0;
      r16.__initData = r19;
      r17 = Reflect.apply(r17, r18, [r16]);
      r16 = r17.onUpdate;
      r19 = r7[8];
      r18 = [];
      r18[0] = r19;
      r18[1] = r8;
      r18[2] = r4;
      r18[3] = r11;
      r18[4] = r5;
      r5 = r9[1];
      r18[5] = r5;
      r18[6] = r10;
      r18[7] = r6;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r6[5] = r2;
      r6[6] = r2;
      r27 = r18;
      r19 = H.begin(r27);
      r18 = r27;
      step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
      r18 = r19;
      r1 = r18 === r2;
      r18 = void 0;
      if (!(r1)) {
        r18 = r20;
      }
      r26 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r26 = void 0;
        r1 = r3;
        if (!(r3)) {
          r26 = r20;
          r1 = r3;
        }
      }
      r6[0] = r26;
      r25 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r20;
          r1 = r3;
        }
      }
      r6[1] = r25;
      r24 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r20;
          r1 = r3;
        }
      }
      r6[2] = r24;
      r23 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r20;
          r1 = r3;
        }
      }
      r6[3] = r23;
      r22 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r3 = r21 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r20;
          r1 = r3;
        }
      }
      r6[4] = r22;
      r21 = void 0;
      if (!(r1)) {
        r20 = r27;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r28 = r19;
        r3 = r28 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r20;
          r1 = r3;
        }
      }
      r6[5] = r21;
      r20 = void 0;
      if (!(r1)) {
        step = H.next(r19); if (step) { r27 = step.value; } else { r19 = r27 = void 0; };
        r28 = r19;
        r3 = r28 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r27;
          r1 = r3;
        }
      }
      r6[6] = r20;
      if (!(r1)) {
        H.close(r19, false);
      }
      r6 = make37967(r6);
      r19 = [];
      r19[0] = r26;
      r19[1] = r25;
      r19[2] = r24;
      r19[3] = r23;
      r19[4] = r22;
      r19[5] = r21;
      r19[6] = r20;
      r6.__closure = r19;
      r0 = 13349710760720.0;
      r6.__workletHash = r0;
      r6.__initData = r18;
      r16 = Reflect.apply(r16, r17, [r6]);
      r6 = r16.onEnd;
      r18 = r7[9];
      r17 = [];
      r17[0] = r18;
      r17[1] = r8;
      r17[2] = r12;
      r17[3] = r5;
      r17[4] = r4;
      r17[5] = r11;
      r17[6] = r10;
      r8 = r9[25];
      r17[7] = r8;
      r4 = r13[2];
      r4 = Reflect.apply(r14, r2, [r4]);
      r4 = r4.runOnJS;
      r17[8] = r4;
      r4 = r9[24];
      r17[9] = r4;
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
      r28 = r17;
      r18 = H.begin(r28);
      r17 = r28;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r17 = r18;
      r1 = r17 === r2;
      r17 = void 0;
      if (!(r1)) {
        r17 = r19;
      }
      r27 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r3 = r20 === r2;
        r27 = void 0;
        r1 = r3;
        if (!(r3)) {
          r27 = r19;
          r1 = r3;
        }
      }
      r5[0] = r27;
      r26 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r3 = r20 === r2;
        r26 = void 0;
        r1 = r3;
        if (!(r3)) {
          r26 = r19;
          r1 = r3;
        }
      }
      r5[1] = r26;
      r25 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r3 = r20 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r19;
          r1 = r3;
        }
      }
      r5[2] = r25;
      r24 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r3 = r20 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r19;
          r1 = r3;
        }
      }
      r5[3] = r24;
      r23 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r3 = r20 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r19;
          r1 = r3;
        }
      }
      r5[4] = r23;
      r22 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r3 = r20 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r19;
          r1 = r3;
        }
      }
      r5[5] = r22;
      r21 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r3 = r20 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r19;
          r1 = r3;
        }
      }
      r5[6] = r21;
      r20 = void 0;
      if (!(r1)) {
        r19 = r28;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r29 = r18;
        r3 = r29 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r19;
          r1 = r3;
        }
      }
      r5[7] = r20;
      r19 = void 0;
      if (!(r1)) {
        step = H.next(r18); if (step) { r28 = step.value; } else { r18 = r28 = void 0; };
        r29 = r18;
        r3 = r29 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r28;
          r1 = r3;
        }
      }
      r5[8] = r19;
      if (!(r1)) {
        H.close(r18, false);
      }
      r5 = make37968(r5);
      r18 = [];
      r18[0] = r27;
      r18[1] = r26;
      r18[2] = r25;
      r18[3] = r24;
      r18[4] = r23;
      r18[5] = r22;
      r18[6] = r21;
      r18[7] = r20;
      r18[8] = r19;
      r5.__closure = r18;
      r0 = 9875705251432.0;
      r5.__workletHash = r0;
      r5.__initData = r17;
      r6 = Reflect.apply(r6, r16, [r5]);
      r5 = r6.onFinalize;
      r16 = r7[10];
      r7 = [];
      r7[0] = r16;
      r7[1] = r15;
      r13 = r13[2];
      r13 = Reflect.apply(r14, r2, [r13]);
      r13 = r13.runOnJS;
      r7[2] = r13;
      r13 = r9[21];
      r7[3] = r13;
      r13 = r9[22];
      r7[4] = r13;
      r13 = r9[19];
      r7[5] = r13;
      r7[6] = r12;
      r7[7] = r11;
      r7[8] = r10;
      r10 = r9[12];
      r7[9] = r10;
      r9 = r9[13];
      r7[10] = r9;
      r7[11] = r8;
      r7[12] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r4[9] = r2;
      r4[10] = r2;
      r4[11] = r2;
      r21 = r7;
      r8 = H.begin(r21);
      r7 = r21;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r20 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r9;
          r1 = r3;
        }
      }
      r4[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r9;
          r1 = r3;
        }
      }
      r4[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r9;
          r1 = r3;
        }
      }
      r4[2] = r18;
      r17 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r9;
          r1 = r3;
        }
      }
      r4[3] = r17;
      r16 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r9;
          r1 = r3;
        }
      }
      r4[4] = r16;
      r15 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r9;
          r1 = r3;
        }
      }
      r4[5] = r15;
      r14 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r9;
          r1 = r3;
        }
      }
      r4[6] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r9;
          r1 = r3;
        }
      }
      r4[7] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r4[8] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r4[9] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r22 = r8;
        r3 = r22 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[10] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r21 = step.value; } else { r8 = r21 = void 0; };
        r22 = r8;
        r3 = r22 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r21;
          r1 = r3;
        }
      }
      r4[11] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make37969(r4);
      r8 = [];
      r8[0] = r20;
      r8[1] = r19;
      r8[2] = r18;
      r8[3] = r17;
      r8[4] = r16;
      r8[5] = r15;
      r8[6] = r14;
      r8[7] = r13;
      r8[8] = r12;
      r8[9] = r11;
      r8[10] = r10;
      r8[11] = r9;
      r4.__closure = r8;
      r0 = 1539209584972.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F29940
  function make29940(env) {
    return H.capture(function fn29940() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_withSelectionHold = value4.withSelectionHold;
      const value5 = env[34];
      const value6 = env[6];
      return get_withSelectionHold(value5, value6);
    }, env);
  }

  // F29941 · springDrawer
  function make29941(env) {
    return H.capture(function springDrawer(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg2;
      r7 = arg3;
      r2 = env;
      r4 = r2[0];
      r0 = 1;
      if (!(r5 === r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Math");
        r2 = r3.min;
        r0 = 0;
        r6 = Reflect.apply(r2, r3, [r0, r7]);
      } else {
        r2 = globalThis;
        r3 = H.globalValue("Math");
        r2 = r3.max;
        r0 = 0;
        r6 = Reflect.apply(r2, r3, [r0, r7]);
      }
      r3 = arg1;
      r2 = {velocity: null, damping: 22, stiffness: 260, mass: 0.8, overshootClamping: true};
      r2.velocity = r6;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r5, r2]);
      r3.value = r2;
      return r1;
    }, env);
  }

  // F35607 · useHomeDrawerGestureTs2
  function make35607(env) {
    return H.capture(function useHomeDrawerGestureTs2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arguments[2];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = 0;
      }
      r5 = arguments[3];
      if (!(!(r5 === r1))) {
        r5 = 0;
      }
      r2 = env;
      r7 = arg1;
      r4 = arg2;
      r3 = r2[0];
      r3.value = r7;
      r3 = r2[1];
      r3.value = r4;
      r3 = r2[2];
      if (!(r3)) {
        r3 = r2[3];
        r3.value = r7;
        r3 = r2[4];
        r3.value = r4;
        return r1;
      }
      r3 = r2[5];
      r6 = r2[3];
      r6 = Reflect.apply(r3, r1, [r6, r7, r8]);
      r2 = r2[4];
      r2 = Reflect.apply(r3, r1, [r2, r4, r5]);
      return r1;
    }, env);
  }

  // F35608
  function make35608(env) {
    return H.capture(function fn35608() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[19];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, []);
      r3 = r2[3];
      r3 = r3.current;
      if (!(r3)) {
        r3 = r2[4];
        r3 = r3.current;
        if (!(r3)) {
          return r1;
        }
      }
      r2 = r2[26];
      r0 = 0;
      r2 = Reflect.apply(r2, r1, [r0, r0]);
      return r1;
    }, env);
  }

  // F35609
  function make35609(env) {
    return H.capture(function fn35609() {
      const value = env[19];
      return value();
    }, env);
  }

  // F35610 · isOpen
  function make35610(env) {
    return H.capture(function isOpen() {
      var r0, r1;
      r1 = env;
      r0 = r1[3];
      r0 = r0.current;
      if (!(r0)) {
        r1 = r1[4];
        r0 = r1.current;
      }
      return r0;
    }, env);
  }

  // F35611 · close
  function make35611(env) {
    return H.capture(function close() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r3 = r1[14];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r3 = r3.isDrawerSelectionActive;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r3 = env;
        r4 = r3[3];
        r4 = r4.current;
        if (!(r4)) {
          r4 = r3[30];
          r4 = Reflect.apply(r4, r0, []);
        } else {
          r3 = r3[29];
          r3 = Reflect.apply(r3, r0, []);
        }
        return r0;
      }
      r1 = r1[14];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.exitDrawerSelection;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F35612
  function make35612(env) {
    return H.capture(function fn35612() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_registerHomeDrawer = value4.registerHomeDrawer;
      return get_registerHomeDrawer(null);
    }, env);
  }

  // F35613 · onEnd
  function make35613(env) {
    return H.capture(function onEnd(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = r4[26];
      r6 = r4[3];
      r6 = r6.current;
      r1 = 0;
      if (r6) {
        r1 = 1;
      }
      r6 = r4[4];
      r6 = r6.current;
      r0 = 0;
      if (r6) {
        r0 = 1;
      }
      r3 = void 0;
      r5 = Reflect.apply(r5, r3, [r1, r0]);
      r4 = r4[22];
      r4 = Reflect.apply(r4, r3, []);
      return r3;
    }, env);
  }

  // F35614
  function make35614(env) {
    return H.capture(function fn35614() {
      const value = env[0];
      value();
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[9];
      const value6 = value3(value5);
      const get_refreshSystemBack = value6.refreshSystemBack;
      get_refreshSystemBack();
      return void 0;
    }, env);
  }

  // F37965 · useHomeDrawerGestureTs3
  function make37965(env) {
    return H.capture(function useHomeDrawerGestureTs3() {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r1 = false;
            r3.value = r1;
            r5 = r2[1];
            r4 = r2[2];
            r3 = r4.value;
            r5.value = r3;
            r6 = r2[3];
            r3 = r2[4];
            r5 = r3.value;
            r6.value = r5;
            r5 = r2[5];
            r1 = true;
            r5.value = r1;
            r5 = r4.value;
            r0 = 0.5;
            if (r5 > r0) { block = 170; continue; }
            r5 = r3.value;
            if (r5 > r0) { block = 155; continue; }
            r4 = r4.value;
            r0 = 0;
            if (r4 > r0) { block = 140; continue; }
            r3 = r3.value;
            if (r3 > r0) { block = 125; continue; }
            r3 = r2[6];
            r3.value = r0;
            block = 183; continue;
          case 125:
            r3 = r2[6];
            r0 = 2;
            r3.value = r0;
            block = 183; continue;
          case 140:
            r3 = r2[6];
            r0 = 1;
            r3.value = r0;
            block = 183; continue;
          case 155:
            r3 = r2[6];
            r0 = 2;
            r3.value = r0;
            block = 183; continue;
          case 170:
            r2 = r2[6];
            r0 = 1;
            r2.value = r0;
          case 183:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F37966 · useHomeDrawerGestureTs4
  function make37966(env) {
    return H.capture(function useHomeDrawerGestureTs4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[0];
            r2 = r2.value;
            if (r2) { block = 161; continue; }
            r2 = r1[1];
            r2 = r2.value;
            if (r2) { block = 161; continue; }
            r2 = r1[2];
            if (!r2) { block = 52; continue; }
            r2 = r1[3];
            r2 = r2.value;
            if (r2) { block = 161; continue; }
          case 52:
            r2 = r1[6];
            r0 = true;
            r2.value = r0;
            r3 = r1[7];
            r2 = r1[8];
            r2 = r2.value;
            r3.value = r2;
            r3 = r1[9];
            r2 = r1[10];
            r2 = r2.value;
            r3.value = r2;
            r2 = r1[5];
            r0 = false;
            r2.value = r0;
            r3 = r1[11];
            r2 = r1[12];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = Reflect.apply(r2, r0, []);
            r2 = r1[13];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = Reflect.apply(r2, r0, []);
            r2 = r1[14];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = Reflect.apply(r2, r0, []);
            return r0;
          case 161:
            r2 = r1[4];
            r0 = false;
            r2.value = r0;
            r1 = r1[5];
            r0 = true;
            r1.value = r0;
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F37967 · useHomeDrawerGestureTs5
  function make37967(env) {
    return H.capture(function useHomeDrawerGestureTs5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[0];
            r5 = r5.value;
            if (r5) { block = 19; continue; }
            r3 = void 0;
            return r3;
          case 19:
            r5 = arg1;
            r11 = r5.translationX;
            r5 = r4[1];
            r6 = r5.value;
            r0 = 1;
            if (r6 === r0) { block = 322; continue; }
            r6 = r5.value;
            r2 = 2;
            if (r6 === r2) { block = 251; continue; }
            r1 = 0;
            if (r11 > r1) { block = 163; continue; }
            if (!(r11 < r1)) { block = 391; continue; }
            r5.value = r2;
            r6 = r4[2];
            r6.value = r1;
            r7 = r4[5];
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r12 = H.globalValue("Math");
            r10 = r12.min;
            r6 = r4[6];
            r13 = r6.value;
            r6 = r4[4];
            r6 = r11 / r6;
            r6 = r13 - r6;
            r6 = Reflect.apply(r10, r12, [r0, r6]);
            r6 = Reflect.apply(r8, r9, [r1, r6]);
            r7.value = r6;
            block = 391; continue;
          case 163:
            r5.value = r0;
            r5 = r4[5];
            r5.value = r1;
            r6 = r4[2];
            r5 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r5 = r4[3];
            r12 = r5.value;
            r5 = r4[4];
            r5 = r11 / r5;
            r5 = r12 + r5;
            r5 = Reflect.apply(r9, r10, [r0, r5]);
            r5 = Reflect.apply(r7, r8, [r1, r5]);
            r6.value = r5;
            block = 391; continue;
          case 251:
            r6 = r4[5];
            r5 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r5 = r4[6];
            r12 = r5.value;
            r5 = r4[4];
            r5 = r11 / r5;
            r5 = r12 - r5;
            r5 = Reflect.apply(r9, r10, [r0, r5]);
            r1 = 0;
            r5 = Reflect.apply(r7, r8, [r1, r5]);
            r6.value = r5;
            block = 391; continue;
          case 322:
            r5 = r4[2];
            r8 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r10 = r4[3];
            r10 = r10.value;
            r4 = r4[4];
            r4 = r11 / r4;
            r4 = r10 + r4;
            r4 = Reflect.apply(r8, r9, [r0, r4]);
            r0 = 0;
            r4 = Reflect.apply(r6, r7, [r0, r4]);
            r5.value = r4;
          case 391:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F37968 · useHomeDrawerGestureTs6
  function make37968(env) {
    return H.capture(function useHomeDrawerGestureTs6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r9 = r8[0];
            r9 = r9.value;
            if (r9) { block = 19; continue; }
            r6 = void 0;
            return r6;
          case 19:
            r9 = arg1;
            r10 = r8[1];
            r6 = true;
            r10.value = r6;
            r9 = r9.velocityX;
            r12 = r8[2];
            r11 = r9 / r12;
            r10 = -r9;
            r10 = r10 / r12;
            r12 = r8[3];
            r13 = r12.value;
            r5 = 1;
            if (r13 === r5) { block = 257; continue; }
            r12 = r12.value;
            r2 = 2;
            if (r12 === r2) { block = 191; continue; }
            r2 = -420;
            r6 = r9 < r2;
            r3 = r5;
            r2 = 0;
            if (r6) { block = 321; continue; }
            r1 = 420;
            r6 = r9 > r1;
            r3 = 0;
            r2 = r5;
            if (r6) { block = 321; continue; }
            r12 = r8[5];
            r12 = r12.value;
            r4 = 0.35;
            r6 = r12 >= r4;
            r1 = 0;
            if (!r6) { block = 159; continue; }
            r1 = r5;
          case 159:
            r12 = r8[4];
            r12 = r12.value;
            r6 = r12 >= r4;
            r0 = 0;
            if (!r6) { block = 180; continue; }
            r0 = r5;
          case 180:
            r2 = r0;
            r3 = r1;
            block = 321; continue;
          case 191:
            r0 = -420;
            r7 = r9 < r0;
            r0 = 420;
            r6 = r9 > r0;
            if (r7) { block = 247; continue; }
            r1 = 0;
            if (r6) { block = 250; continue; }
            r12 = r8[5];
            r12 = r12.value;
            r4 = 0.35;
            r6 = r12 >= r4;
            r1 = 0;
            if (!r6) { block = 250; continue; }
          case 247:
            r1 = r5;
          case 250:
            r2 = 0;
            r3 = r1;
            block = 321; continue;
          case 257:
            r0 = 420;
            r7 = r9 > r0;
            r0 = -420;
            r6 = r9 < r0;
            if (r7) { block = 313; continue; }
            r0 = 0;
            if (r6) { block = 316; continue; }
            r9 = r8[4];
            r9 = r9.value;
            r4 = 0.35;
            r6 = r9 >= r4;
            r0 = 0;
            if (!r6) { block = 316; continue; }
          case 313:
            r0 = r5;
          case 316:
            r3 = 0;
            r2 = r0;
          case 321:
            r9 = r8[6];
            r6 = void 0;
            r18 = void 0;
            r17 = r2;
            r16 = r3;
            r15 = r11;
            r14 = r10;
            r9 = Reflect.apply(r9, r18, [r17, r16, r15, r14]);
            r9 = r8[7];
            r8 = r8[8];
            r8 = Reflect.apply(r9, r6, [r8]);
            r8 = Reflect.apply(r8, r6, [r2, r3]);
            return r6;
        }
      }
    }, env);
  }

  // F37969 · useHomeDrawerGestureTs7
  function make37969(env) {
    return H.capture(function useHomeDrawerGestureTs7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = r6[0];
            r4 = false;
            r7.value = r4;
            r7 = r6[1];
            r8 = r6[2];
            r4 = void 0;
            r8 = Reflect.apply(r7, r4, [r8]);
            r8 = Reflect.apply(r8, r4, []);
            r8 = r6[3];
            r8 = Reflect.apply(r7, r4, [r8]);
            r8 = Reflect.apply(r8, r4, []);
            r8 = r6[4];
            r8 = Reflect.apply(r7, r4, [r8]);
            r8 = Reflect.apply(r8, r4, []);
            r8 = r6[5];
            r8 = r8.value;
            if (r8) { block = 202; continue; }
            r9 = r6[6];
            r8 = r9.value;
            r0 = 0.5;
            r5 = r8 >= r0;
            r1 = 0;
            if (!r5) { block = 106; continue; }
            r1 = 1;
          case 106:
            r8 = r6[7];
            r10 = r8.value;
            r5 = r10 >= r0;
            r0 = 0;
            if (!r5) { block = 127; continue; }
            r0 = 1;
          case 127:
            r10 = r9.value;
            r9 = r6[8];
            r9 = r9.value;
            if (!(r10 === r9)) { block = 163; continue; }
            r9 = r8.value;
            r8 = r6[9];
            r8 = r8.value;
            if (r9 === r8) { block = 200; continue; }
          case 163:
            r8 = r6[10];
            r15 = void 0;
            r14 = r1;
            r13 = r0;
            r12 = 0;
            r11 = 0;
            r8 = Reflect.apply(r8, r15, [r14, r13, r12, r11]);
            r6 = r6[11];
            r6 = Reflect.apply(r7, r4, [r6]);
            r6 = Reflect.apply(r6, r4, [r1, r0]);
            return r4;
          case 200:
            return r4;
          case 202:
            return r4;
        }
      }
    }, env);
  }

  return make2964(void 0);
};
