// Metro 2730 · useShellFoldBands
module.exports = function(H) {
  // F2731
  function make2731(env) {
    return H.capture(function module2730(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useShellFoldBands = make18131(scope);
      exports.useTabletSwipeGesture = make18132(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function useTabletSwipeGestureTs1(event){let[longPressed,manualDecided,resizingCloseRight,gestureStartLeft,leftOut,gestureStartRight,right,gestureStartChatW,chatW,HANDLE_HIT_W,HANDLE_HIT_H,width,resizing,viewportH,closeLeftOnSwipe,fullscreenPreferred,closeRightToFullscreen]=this.__closure;longPressed.value=false;manualDecided.value=0;resizingCloseRight.value=false;gestureStartLeft.value=leftOut.value;gestureStartRight.value=right.value;gestureStartChatW.value=chatW.value;const halfW=HANDLE_HIT_W/2;const halfH=HANDLE_HIT_H/2;const handleX=width*(1-right.value)+chatW.value*right.value;resizing.value=right.value>=1&&Math.abs(event.x-handleX)<=halfW&&Math.abs(event.y-viewportH.value/2)<=halfH;closeLeftOnSwipe.value=fullscreenPreferred.value&&!resizing.value&&gestureStartLeft.value<0.5&&gestureStartRight.value<0.35;closeRightToFullscreen.value=fullscreenPreferred.value&&gestureStartRight.value>=0.999;})"};
      scope[3] = value3;
      const value4 = {code: "(function useTabletSwipeGestureTs2(_event,manager){let[drawerOff,manualDecided,resizing]=this.__closure;if(!drawerOff.value||manualDecided.value)return;manualDecided.value=1;if(resizing.value)manager.activate();else manager.fail();})"};
      scope[4] = value4;
      const value5 = {code: "(function useTabletSwipeGestureTs3(){let[longPressed,textSelectionPresent,IS_HARMONY,drawerSwipeLocked,gestureSettled,traceTouching,handleOpacity,spring,runOnJS,openFreeze,busyOn,suppressSelection,dragActive,traceShell,resizing,chatW,right,leftOut]=this.__closure;if(longPressed.value||textSelectionPresent.value||IS_HARMONY&&drawerSwipeLocked.value)return;gestureSettled.value=false;traceTouching.value=true;handleOpacity.value=spring(0);runOnJS(openFreeze)();runOnJS(busyOn)();runOnJS(suppressSelection)();dragActive.value=1;runOnJS(traceShell)('shell-resize',{phase:'start',mode:resizing.value?'resize':'drawer',w:Math.round(chatW.value),right:Math.round(right.value*1000)/1000,left:Math.round(leftOut.value*1000)/1000});})"};
      scope[5] = value5;
      const value6 = {code: "(function useTabletSwipeGestureTs4(event_0){let[resizing,gestureStartChatW,maxChatWidth,resizingCloseRight,chatW,right,gestureStartRight,sidebarWidth,minChatWidth,drawerOff,closeLeftOnSwipe,leftOut,gestureStartLeft,closeRightToFullscreen]=this.__closure;if(drawerOff.value)return;const drag=event_0.translationX/sidebarWidth;if(drag>0||closeLeftOnSwipe.value)leftOut.value=Math.max(0,Math.min(1,gestureStartLeft.value-drag));})"};
      scope[6] = value6;
      const value7 = {code: "(function useTabletSwipeGestureTs5(event_1){let[gestureSettled,resizing,resizingCloseRight,right,fullscreenPreferred,runOnJS,settle,sidebarWidth,chatW,splitPointFor,minChatWidth,maxChatWidth,width,fold,drawerOff,closeLeftOnSwipe,gestureStartLeft,gestureStartRight]=this.__closure;gestureSettled.value=true;if(drawerOff.value)return;const vx=event_1.velocityX,dx=event_1.translationX;let target=gestureStartLeft.value;if(dx<0&&closeLeftOnSwipe.value)target=vx<-420||-dx>sidebarWidth*0.5?1:0;if(dx>=0&&(vx>420||dx>sidebarWidth*0.5))target=0;runOnJS(settle)(0,target,-vx/sidebarWidth);})"};
      scope[7] = value7;
      const value8 = {code: "(function useTabletSwipeGestureTs6(){let[traceTouching,dragActive,runOnJS,traceShell,resizing,chatW,right,leftOut,busyOff,scheduleRelease,restoreSelection,resizingCloseRight,gestureSettled,settle,fullscreenPreferred,commitSplit,drawerOff,closeLeftOnSwipe,gestureStartRight]=this.__closure;traceTouching.value=false;dragActive.value=0;runOnJS(traceShell)('shell-resize',{phase:'end',mode:resizing.value?'resize':'drawer',w:Math.round(chatW.value),right:Math.round(right.value*1000)/1000,left:Math.round(leftOut.value*1000)/1000});runOnJS(busyOff)();runOnJS(scheduleRelease)();runOnJS(restoreSelection)();if(resizing.value){if(resizingCloseRight.value&&!gestureSettled.value){const rightTarget_0=right.value>=0.5?1:0;runOnJS(settle)(rightTarget_0,rightTarget_0===0&&fullscreenPreferred.value?1:0);}gestureSettled.value=true;runOnJS(commitSplit)();return;}if(drawerOff.value)return;if(gestureSettled.value)return;if(closeLeftOnSwipe.value){runOnJS(settle)(0,leftOut.value>=0.5?1:0,0);return;}const rightTarget_1=right.value>=0.5?1:0;const rightWasOpen_0=gestureStartRight.value>=0.35;const leftTarget=rightTarget_1===1?0:rightWasOpen_0&&fullscreenPreferred.value?1:leftOut.value>=0.5?1:0;runOnJS(settle)(rightTarget_1,leftTarget,0);})"};
      scope[8] = value8;
      return void 0;
    }, env);
  }

  // F18131 · useShellFoldBands
  function make18131(env) {
    return H.capture(function useShellFoldBands(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r10 = r3[0];
            r9 = r3[1];
            r3 = r9[1];
            r1 = void 0;
            r3 = Reflect.apply(r10, r1, [r3]);
            r3 = r3.c;
            r0 = 8;
            r6 = Reflect.apply(r3, r1, [r0]);
            r3 = r9[2];
            r3 = Reflect.apply(r10, r1, [r3]);
            r3 = r3.useSafeAreaInsets;
            r3 = Reflect.apply(r3, r1, []);
            r4 = r9[3];
            r4 = Reflect.apply(r10, r1, [r4]);
            r4 = r4.useDuoPosture;
            r4 = Reflect.apply(r4, r1, []);
            r4 = r4.active;
            r0 = 0;
            r5 = 0;
            if (r4) { block = 91; continue; }
            r5 = r3.left;
          case 91:
            r4 = arg1;
            r3 = null;
            r2 = r4 === r3;
            r8 = null;
            if (r2) { block = 114; continue; }
            r7 = r4.left;
            r8 = r7 - r5;
          case 114:
            r7 = null;
            if (r2) { block = 128; continue; }
            r4 = r4.right;
            r7 = r4 - r5;
          case 128:
            r5 = r6[0];
            r4 = globalThis;
            r12 = H.globalValue("Symbol");
            r11 = r12.for;
            r4 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r11, r12, [r4]);
            if (r5 === r4) { block = 164; continue; }
            r11 = r6[0];
            block = 190; continue;
          case 164:
            r4 = r9[4];
            r4 = Reflect.apply(r10, r1, [r4]);
            r4 = r4.canReadFold;
            r4 = Reflect.apply(r4, r1, []);
            r6[r0] = r4;
            r11 = r4;
          case 190:
            r2 = !r11;
            if (r8 === r3) { block = 201; continue; }
            if (!(r7 === r3)) { block = 303; continue; }
          case 201:
            r4 = arg2;
            r5 = r6[4];
            if (!(r5 === r4)) { block = 218; continue; }
            r5 = r6[5];
            block = 260; continue;
          case 218:
            r3 = null;
            if (r11) { block = 243; continue; }
            r9 = r9[5];
            r9 = Reflect.apply(r10, r1, [r9]);
            r9 = r9.centeredFoldFallback;
            r3 = Reflect.apply(r9, r1, [r4]);
          case 243:
            r0 = 4;
            r6[r0] = r4;
            r0 = 5;
            r6[r0] = r3;
            r5 = r3;
          case 260:
            r3 = r6[6];
            if (!(r3 === r5)) { block = 274; continue; }
            r3 = r6[7];
            block = 301; continue;
          case 274:
            r4 = {sidebar: null, split: null};
            r4.split = r5;
            r0 = 6;
            r6[r0] = r5;
            r0 = 7;
            r6[r0] = r4;
            r3 = r4;
          case 301:
            block = 380; continue;
          case 303:
            r4 = r6[1];
            if (!(r4 === r8)) { block = 325; continue; }
            r4 = r6[2];
            if (!(r4 === r7)) { block = 325; continue; }
            r4 = r6[3];
            block = 377; continue;
          case 325:
            r9 = {left: null, right: null};
            r9.left = r8;
            r9.right = r7;
            r5 = {sidebar: null, split: null};
            r5.sidebar = r9;
            r5.split = r9;
            r0 = 1;
            r6[r0] = r8;
            r0 = 2;
            r6[r0] = r7;
            r0 = 3;
            r6[r0] = r5;
            r4 = r5;
          case 377:
            r3 = r4;
          case 380:
            return r3;
        }
      }
    }, env);
  }

  // F18132 · useTabletSwipeGesture
  function make18132(env) {
    return H.capture(function useTabletSwipeGesture(arg1) {
      const scope = H.scope(env);
      const get_leftOut = arg1.leftOut;
      scope[0] = get_leftOut;
      const get_right = arg1.right;
      scope[1] = get_right;
      const get_chatW = arg1.chatW;
      scope[2] = get_chatW;
      const get_gestureStartLeft = arg1.gestureStartLeft;
      scope[3] = get_gestureStartLeft;
      const get_gestureStartRight = arg1.gestureStartRight;
      scope[4] = get_gestureStartRight;
      const get_gestureStartChatW = arg1.gestureStartChatW;
      scope[5] = get_gestureStartChatW;
      const get_resizing = arg1.resizing;
      scope[6] = get_resizing;
      const get_viewportH = arg1.viewportH;
      scope[7] = get_viewportH;
      const get_gestureSettled = arg1.gestureSettled;
      scope[8] = get_gestureSettled;
      const get_handleOpacity = arg1.handleOpacity;
      scope[9] = get_handleOpacity;
      const get_dragActive = arg1.dragActive;
      scope[10] = get_dragActive;
      const get_drawerOff = arg1.drawerOff;
      scope[11] = get_drawerOff;
      const get_manualDecided = arg1.manualDecided;
      scope[12] = get_manualDecided;
      const get_fullscreenPreferred = arg1.fullscreenPreferred;
      scope[13] = get_fullscreenPreferred;
      const get_sidebarWidth = arg1.sidebarWidth;
      scope[14] = get_sidebarWidth;
      const get_maxChatWidth = arg1.maxChatWidth;
      scope[15] = get_maxChatWidth;
      const get_minChatWidth = arg1.minChatWidth;
      scope[16] = get_minChatWidth;
      const get_width = arg1.width;
      scope[17] = get_width;
      const get_fold = arg1.fold;
      scope[18] = get_fold;
      const get_drawerSwipeDisabled = arg1.drawerSwipeDisabled;
      scope[19] = get_drawerSwipeDisabled;
      const get_openFreeze = arg1.openFreeze;
      scope[20] = get_openFreeze;
      const get_scheduleRelease = arg1.scheduleRelease;
      scope[21] = get_scheduleRelease;
      const get_commitSplit = arg1.commitSplit;
      scope[22] = get_commitSplit;
      const get_settle = arg1.settle;
      scope[23] = get_settle;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      const value3 = make28700(env);
      const value4 = get_useMemo(value3, value2);
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[7];
      const value8 = value5(value7);
      const get_useSelectionHold = value8.useSelectionHold;
      const value9 = !get_drawerSwipeDisabled;
      const value10 = get_useSelectionHold(value9);
      const get_longPressed = value10.longPressed;
      scope[24] = get_longPressed;
      const get_holdGesture = value10.holdGesture;
      scope[25] = get_holdGesture;
      const value11 = value6[8];
      const value12 = value5(value11);
      const get_useSharedValue = value12.useSharedValue;
      const value13 = get_useSharedValue(false);
      scope[26] = value13;
      const value14 = value6[8];
      const value15 = value5(value14);
      const get_useSharedValue2 = value15.useSharedValue;
      const value16 = get_useSharedValue2(false);
      scope[27] = value16;
      const value17 = value6[8];
      const value18 = value5(value17);
      const get_useSharedValue3 = value18.useSharedValue;
      const value19 = get_useSharedValue3(false);
      scope[28] = value19;
      const value20 = value6[8];
      const value21 = value5(value20);
      const get_useSharedValue4 = value21.useSharedValue;
      const value22 = get_useSharedValue4(false);
      scope[29] = value22;
      const value23 = value6[9];
      const value24 = value5(value23);
      const get_useDrawerTrace = value24.useDrawerTrace;
      get_useDrawerTrace("tablet", get_leftOut, get_right, value13, true);
      const get_useCallback = value.useCallback;
      const value25 = [];
      const value26 = make28701(env);
      const value27 = get_useCallback(value26, value25);
      scope[30] = value27;
      const get_useCallback2 = value.useCallback;
      const value28 = [];
      const value29 = make28702(env);
      const value30 = get_useCallback2(value29, value28);
      scope[31] = value30;
      const get_useCallback3 = value.useCallback;
      const value31 = [];
      const value32 = make28703(env);
      const value33 = get_useCallback3(value32, value31);
      scope[32] = value33;
      const get_useCallback4 = value.useCallback;
      const value34 = [];
      const value35 = make28704(env);
      const value36 = get_useCallback4(value35, value34);
      scope[33] = value36;
      const get_useEffect = value.useEffect;
      const value37 = [];
      value37[0] = value36;
      const value38 = make28705(scope);
      get_useEffect(value38, value37);
      const get_useEffect2 = value.useEffect;
      const value39 = [];
      value39[0] = value36;
      const value40 = make28706(scope);
      get_useEffect2(value40, value39);
      const get_useCallback5 = value.useCallback;
      const value41 = [];
      const value42 = make28707(env);
      const value43 = get_useCallback5(value42, value41);
      scope[34] = value43;
      const get_useMemo2 = value.useMemo;
      const value44 = [];
      value44[0] = get_gestureSettled;
      value44[1] = get_gestureStartLeft;
      value44[2] = get_gestureStartRight;
      value44[3] = get_gestureStartChatW;
      value44[4] = get_leftOut;
      value44[5] = get_openFreeze;
      value44[6] = value27;
      value44[7] = value30;
      value44[8] = value33;
      value44[9] = value36;
      value44[10] = value13;
      value44[11] = get_right;
      value44[12] = get_chatW;
      value44[13] = get_scheduleRelease;
      value44[14] = get_commitSplit;
      value44[15] = get_settle;
      value44[16] = get_sidebarWidth;
      value44[17] = get_maxChatWidth;
      value44[18] = get_minChatWidth;
      value44[19] = get_dragActive;
      value44[20] = get_handleOpacity;
      value44[21] = get_resizing;
      value44[22] = value16;
      value44[23] = value19;
      value44[24] = value22;
      value44[25] = get_viewportH;
      value44[26] = get_width;
      value44[27] = get_fold;
      value44[28] = get_drawerOff;
      value44[29] = get_drawerSwipeDisabled;
      value44[30] = get_manualDecided;
      value44[31] = get_fullscreenPreferred;
      value44[32] = value43;
      value44[33] = get_longPressed;
      const value45 = make28708(scope);
      const value46 = get_useMemo2(value45, value44);
      scope[35] = value46;
      const get_useMemo3 = value.useMemo;
      const value47 = [];
      value47[0] = value46;
      value47[1] = get_holdGesture;
      const value48 = make28709(scope);
      const value49 = get_useMemo3(value48, value47);
      const value50 = {gesture: null, surfaceGesture: null, disabledGesture: null};
      value50.gesture = value46;
      value50.surfaceGesture = value49;
      value50.disabledGesture = value4;
      return value50;
    }, env);
  }

  // F28700
  function make28700(env) {
    return H.capture(function fn28700() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_Gesture = value4.Gesture;
      const get_Pan = get_Gesture.Pan;
      const value5 = Reflect.apply(get_Pan, get_Gesture, []);
      const get_enabled = value5.enabled;
      return Reflect.apply(get_enabled, value5, [false]);
    }, env);
  }

  // F28701
  function make28701(env) {
    return H.capture(function fn28701() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_setUiBusy = value4.setUiBusy;
      return get_setUiBusy(true);
    }, env);
  }

  // F28702
  function make28702(env) {
    return H.capture(function fn28702() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_setUiBusy = value4.setUiBusy;
      return get_setUiBusy(false);
    }, env);
  }

  // F28703
  function make28703(env) {
    return H.capture(function fn28703() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_setTextSelectionSuppressed = value4.setTextSelectionSuppressed;
      return get_setTextSelectionSuppressed(true);
    }, env);
  }

  // F28704
  function make28704(env) {
    return H.capture(function fn28704() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_setTextSelectionSuppressed = value4.setTextSelectionSuppressed;
      return get_setTextSelectionSuppressed(false);
    }, env);
  }

  // F28705
  function make28705(env) {
    return H.capture(function fn28705() {
      return make34952(env);
    }, env);
  }

  // F28706
  function make28706(env) {
    return H.capture(function fn28706() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_onAppResume = value4.onAppResume;
      const value5 = make34953(env);
      return get_onAppResume(value5);
    }, env);
  }

  // F28707
  function make28707(env) {
    return H.capture(function fn28707(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_traceScroll = value4.traceScroll;
      get_traceScroll(arg1, arg2);
      return void 0;
    }, env);
  }

  // F28708
  function make28708(env) {
    return H.capture(function fn28708() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, step;
      r10 = env;
      r7 = env.p;
      r21 = r7[0];
      r20 = r7[1];
      r4 = r20[6];
      r2 = void 0;
      r4 = Reflect.apply(r21, r2, [r4]);
      r5 = r4.Gesture;
      r4 = r5.Pan;
      r6 = Reflect.apply(r4, r5, []);
      r5 = r6.activeOffsetX;
      r4 = [-12, 12];
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.failOffsetY;
      r4 = [-28, 28];
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.manualActivation;
      r4 = r10[19];
      r22 = Reflect.apply(r5, r6, [r4]);
      r19 = r22.onBegin;
      r4 = r7[3];
      r23 = [];
      r23[0] = r4;
      r12 = r10[24];
      r23[1] = r12;
      r13 = r10[12];
      r23[2] = r13;
      r14 = r10[27];
      r23[3] = r14;
      r5 = r10[3];
      r23[4] = r5;
      r15 = r10[0];
      r23[5] = r15;
      r4 = r10[4];
      r23[6] = r4;
      r16 = r10[1];
      r23[7] = r16;
      r27 = r10[5];
      r23[8] = r27;
      r17 = r10[2];
      r23[9] = r17;
      r6 = r20[14];
      r6 = Reflect.apply(r21, r2, [r6]);
      r6 = r6.HANDLE_HIT_W;
      r23[10] = r6;
      r6 = r20[14];
      r6 = Reflect.apply(r21, r2, [r6]);
      r6 = r6.HANDLE_HIT_H;
      r23[11] = r6;
      r26 = r10[17];
      r23[12] = r26;
      r18 = r10[6];
      r23[13] = r18;
      r6 = r10[7];
      r23[14] = r6;
      r8 = r10[28];
      r23[15] = r8;
      r11 = r10[13];
      r23[16] = r11;
      r6 = r10[29];
      r23[17] = r6;
      r9 = H.scope(null);
      r9[0] = r2;
      r9[1] = r2;
      r9[2] = r2;
      r9[3] = r2;
      r9[4] = r2;
      r9[5] = r2;
      r9[6] = r2;
      r9[7] = r2;
      r9[8] = r2;
      r9[9] = r2;
      r9[10] = r2;
      r9[11] = r2;
      r9[12] = r2;
      r9[13] = r2;
      r9[14] = r2;
      r9[15] = r2;
      r9[16] = r2;
      r44 = r23;
      r24 = H.begin(r44);
      r23 = r44;
      step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
      r23 = r24;
      r1 = r23 === r2;
      r23 = void 0;
      if (!(r1)) {
        r23 = r25;
      }
      r43 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r43 = void 0;
        r1 = r3;
        if (!(r3)) {
          r43 = r25;
          r1 = r3;
        }
      }
      r9[0] = r43;
      r42 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r42 = void 0;
        r1 = r3;
        if (!(r3)) {
          r42 = r25;
          r1 = r3;
        }
      }
      r9[1] = r42;
      r41 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r41 = void 0;
        r1 = r3;
        if (!(r3)) {
          r41 = r25;
          r1 = r3;
        }
      }
      r9[2] = r41;
      r40 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r40 = void 0;
        r1 = r3;
        if (!(r3)) {
          r40 = r25;
          r1 = r3;
        }
      }
      r9[3] = r40;
      r39 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r39 = void 0;
        r1 = r3;
        if (!(r3)) {
          r39 = r25;
          r1 = r3;
        }
      }
      r9[4] = r39;
      r38 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r38 = void 0;
        r1 = r3;
        if (!(r3)) {
          r38 = r25;
          r1 = r3;
        }
      }
      r9[5] = r38;
      r37 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r37 = void 0;
        r1 = r3;
        if (!(r3)) {
          r37 = r25;
          r1 = r3;
        }
      }
      r9[6] = r37;
      r36 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r36 = void 0;
        r1 = r3;
        if (!(r3)) {
          r36 = r25;
          r1 = r3;
        }
      }
      r9[7] = r36;
      r35 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r35 = void 0;
        r1 = r3;
        if (!(r3)) {
          r35 = r25;
          r1 = r3;
        }
      }
      r9[8] = r35;
      r34 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r34 = void 0;
        r1 = r3;
        if (!(r3)) {
          r34 = r25;
          r1 = r3;
        }
      }
      r9[9] = r34;
      r33 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r33 = void 0;
        r1 = r3;
        if (!(r3)) {
          r33 = r25;
          r1 = r3;
        }
      }
      r9[10] = r33;
      r32 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r32 = void 0;
        r1 = r3;
        if (!(r3)) {
          r32 = r25;
          r1 = r3;
        }
      }
      r9[11] = r32;
      r31 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r31 = void 0;
        r1 = r3;
        if (!(r3)) {
          r31 = r25;
          r1 = r3;
        }
      }
      r9[12] = r31;
      r30 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r30 = void 0;
        r1 = r3;
        if (!(r3)) {
          r30 = r25;
          r1 = r3;
        }
      }
      r9[13] = r30;
      r29 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r29 = void 0;
        r1 = r3;
        if (!(r3)) {
          r29 = r25;
          r1 = r3;
        }
      }
      r9[14] = r29;
      r28 = void 0;
      if (!(r1)) {
        r25 = r44;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r45 = r24;
        r3 = r45 === r2;
        r28 = void 0;
        r1 = r3;
        if (!(r3)) {
          r28 = r25;
          r1 = r3;
        }
      }
      r9[15] = r28;
      r25 = void 0;
      if (!(r1)) {
        step = H.next(r24); if (step) { r44 = step.value; } else { r24 = r44 = void 0; };
        r45 = r24;
        r3 = r45 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r44;
          r1 = r3;
        }
      }
      r9[16] = r25;
      if (!(r1)) {
        H.close(r24, false);
      }
      r9 = make37796(r9);
      r24 = [];
      r24[0] = r43;
      r24[1] = r42;
      r24[2] = r41;
      r24[3] = r40;
      r24[4] = r39;
      r24[5] = r38;
      r24[6] = r37;
      r24[7] = r36;
      r24[8] = r35;
      r24[9] = r34;
      r24[10] = r33;
      r24[11] = r32;
      r24[12] = r31;
      r24[13] = r30;
      r24[14] = r29;
      r24[15] = r28;
      r24[16] = r25;
      r9.__closure = r24;
      r0 = 1956260808045.0;
      r9.__workletHash = r0;
      r9.__initData = r23;
      r22 = Reflect.apply(r19, r22, [r9]);
      r19 = r22.onTouchesMove;
      r9 = r7[4];
      r23 = [];
      r23[0] = r9;
      r9 = r10[11];
      r23[1] = r9;
      r23[2] = r13;
      r23[3] = r18;
      r13 = H.scope(null);
      r13[0] = r2;
      r13[1] = r2;
      r13[2] = r2;
      r30 = r23;
      r24 = H.begin(r30);
      r23 = r30;
      step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
      r23 = r24;
      r1 = r23 === r2;
      r23 = void 0;
      if (!(r1)) {
        r23 = r25;
      }
      r29 = void 0;
      if (!(r1)) {
        r25 = r30;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r28 = r24;
        r3 = r28 === r2;
        r29 = void 0;
        r1 = r3;
        if (!(r3)) {
          r29 = r25;
          r1 = r3;
        }
      }
      r13[0] = r29;
      r28 = void 0;
      if (!(r1)) {
        r25 = r30;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r31 = r24;
        r3 = r31 === r2;
        r28 = void 0;
        r1 = r3;
        if (!(r3)) {
          r28 = r25;
          r1 = r3;
        }
      }
      r13[1] = r28;
      r25 = void 0;
      if (!(r1)) {
        step = H.next(r24); if (step) { r30 = step.value; } else { r24 = r30 = void 0; };
        r31 = r24;
        r3 = r31 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r30;
          r1 = r3;
        }
      }
      r13[2] = r25;
      if (!(r1)) {
        H.close(r24, false);
      }
      r13 = make37797(r13);
      r24 = [];
      r24[0] = r29;
      r24[1] = r28;
      r24[2] = r25;
      r13.__closure = r24;
      r0 = 2291872285695.0;
      r13.__workletHash = r0;
      r13.__initData = r23;
      r25 = Reflect.apply(r19, r22, [r13]);
      r24 = r25.onStart;
      r13 = r7[5];
      r28 = [];
      r28[0] = r13;
      r28[1] = r12;
      r12 = r20[11];
      r12 = Reflect.apply(r21, r2, [r12]);
      r12 = r12.textSelectionPresent;
      r28[2] = r12;
      r12 = r20[7];
      r12 = Reflect.apply(r21, r2, [r12]);
      r12 = r12.IS_HARMONY;
      r28[3] = r12;
      r12 = r20[15];
      r12 = Reflect.apply(r21, r2, [r12]);
      r12 = r12.drawerSwipeLocked;
      r28[4] = r12;
      r13 = r10[8];
      r28[5] = r13;
      r23 = r10[26];
      r28[6] = r23;
      r12 = r10[9];
      r28[7] = r12;
      r12 = r20[14];
      r12 = Reflect.apply(r21, r2, [r12]);
      r12 = r12.spring;
      r28[8] = r12;
      r12 = r20[8];
      r12 = Reflect.apply(r21, r2, [r12]);
      r12 = r12.runOnJS;
      r28[9] = r12;
      r12 = r10[20];
      r28[10] = r12;
      r12 = r10[30];
      r28[11] = r12;
      r12 = r10[32];
      r28[12] = r12;
      r22 = r10[10];
      r28[13] = r22;
      r19 = r10[34];
      r28[14] = r19;
      r28[15] = r18;
      r28[16] = r17;
      r28[17] = r16;
      r28[18] = r15;
      r12 = H.scope(null);
      r12[0] = r2;
      r12[1] = r2;
      r12[2] = r2;
      r12[3] = r2;
      r12[4] = r2;
      r12[5] = r2;
      r12[6] = r2;
      r12[7] = r2;
      r12[8] = r2;
      r12[9] = r2;
      r12[10] = r2;
      r12[11] = r2;
      r12[12] = r2;
      r12[13] = r2;
      r12[14] = r2;
      r12[15] = r2;
      r12[16] = r2;
      r12[17] = r2;
      r48 = r28;
      r29 = H.begin(r48);
      r28 = r48;
      step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
      r28 = r29;
      r1 = r28 === r2;
      r28 = void 0;
      if (!(r1)) {
        r28 = r30;
      }
      r47 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r47 = void 0;
        r1 = r3;
        if (!(r3)) {
          r47 = r30;
          r1 = r3;
        }
      }
      r12[0] = r47;
      r46 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r46 = void 0;
        r1 = r3;
        if (!(r3)) {
          r46 = r30;
          r1 = r3;
        }
      }
      r12[1] = r46;
      r45 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r45 = void 0;
        r1 = r3;
        if (!(r3)) {
          r45 = r30;
          r1 = r3;
        }
      }
      r12[2] = r45;
      r44 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r44 = void 0;
        r1 = r3;
        if (!(r3)) {
          r44 = r30;
          r1 = r3;
        }
      }
      r12[3] = r44;
      r43 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r43 = void 0;
        r1 = r3;
        if (!(r3)) {
          r43 = r30;
          r1 = r3;
        }
      }
      r12[4] = r43;
      r42 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r42 = void 0;
        r1 = r3;
        if (!(r3)) {
          r42 = r30;
          r1 = r3;
        }
      }
      r12[5] = r42;
      r41 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r41 = void 0;
        r1 = r3;
        if (!(r3)) {
          r41 = r30;
          r1 = r3;
        }
      }
      r12[6] = r41;
      r40 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r40 = void 0;
        r1 = r3;
        if (!(r3)) {
          r40 = r30;
          r1 = r3;
        }
      }
      r12[7] = r40;
      r39 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r39 = void 0;
        r1 = r3;
        if (!(r3)) {
          r39 = r30;
          r1 = r3;
        }
      }
      r12[8] = r39;
      r38 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r38 = void 0;
        r1 = r3;
        if (!(r3)) {
          r38 = r30;
          r1 = r3;
        }
      }
      r12[9] = r38;
      r37 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r37 = void 0;
        r1 = r3;
        if (!(r3)) {
          r37 = r30;
          r1 = r3;
        }
      }
      r12[10] = r37;
      r36 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r36 = void 0;
        r1 = r3;
        if (!(r3)) {
          r36 = r30;
          r1 = r3;
        }
      }
      r12[11] = r36;
      r35 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r35 = void 0;
        r1 = r3;
        if (!(r3)) {
          r35 = r30;
          r1 = r3;
        }
      }
      r12[12] = r35;
      r34 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r34 = void 0;
        r1 = r3;
        if (!(r3)) {
          r34 = r30;
          r1 = r3;
        }
      }
      r12[13] = r34;
      r33 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r33 = void 0;
        r1 = r3;
        if (!(r3)) {
          r33 = r30;
          r1 = r3;
        }
      }
      r12[14] = r33;
      r32 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r31 = r29;
        r3 = r31 === r2;
        r32 = void 0;
        r1 = r3;
        if (!(r3)) {
          r32 = r30;
          r1 = r3;
        }
      }
      r12[15] = r32;
      r31 = void 0;
      if (!(r1)) {
        r30 = r48;
        step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
        r49 = r29;
        r3 = r49 === r2;
        r31 = void 0;
        r1 = r3;
        if (!(r3)) {
          r31 = r30;
          r1 = r3;
        }
      }
      r12[16] = r31;
      r30 = void 0;
      if (!(r1)) {
        step = H.next(r29); if (step) { r48 = step.value; } else { r29 = r48 = void 0; };
        r49 = r29;
        r3 = r49 === r2;
        r30 = void 0;
        r1 = r3;
        if (!(r3)) {
          r30 = r48;
          r1 = r3;
        }
      }
      r12[17] = r30;
      if (!(r1)) {
        H.close(r29, false);
      }
      r12 = make37798(r12);
      r29 = [];
      r29[0] = r47;
      r29[1] = r46;
      r29[2] = r45;
      r29[3] = r44;
      r29[4] = r43;
      r29[5] = r42;
      r29[6] = r41;
      r29[7] = r40;
      r29[8] = r39;
      r29[9] = r38;
      r29[10] = r37;
      r29[11] = r36;
      r29[12] = r35;
      r29[13] = r34;
      r29[14] = r33;
      r29[15] = r32;
      r29[16] = r31;
      r29[17] = r30;
      r12.__closure = r29;
      r0 = 4599063399749.0;
      r12.__workletHash = r0;
      r12.__initData = r28;
      r24 = Reflect.apply(r24, r25, [r12]);
      r12 = r24.onUpdate;
      r28 = r7[6];
      r25 = [];
      r25[0] = r28;
      r25[1] = r18;
      r25[2] = r27;
      r27 = r10[15];
      r25[3] = r27;
      r25[4] = r14;
      r25[5] = r17;
      r25[6] = r16;
      r25[7] = r4;
      r29 = r10[14];
      r25[8] = r29;
      r28 = r10[16];
      r25[9] = r28;
      r25[10] = r9;
      r25[11] = r8;
      r25[12] = r15;
      r25[13] = r5;
      r25[14] = r6;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r6[5] = r2;
      r6[6] = r2;
      r6[7] = r2;
      r6[8] = r2;
      r6[9] = r2;
      r6[10] = r2;
      r6[11] = r2;
      r6[12] = r2;
      r6[13] = r2;
      r45 = r25;
      r30 = H.begin(r45);
      r25 = r45;
      step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
      r25 = r30;
      r1 = r25 === r2;
      r25 = void 0;
      if (!(r1)) {
        r25 = r31;
      }
      r44 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r44 = void 0;
        r1 = r3;
        if (!(r3)) {
          r44 = r31;
          r1 = r3;
        }
      }
      r6[0] = r44;
      r43 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r43 = void 0;
        r1 = r3;
        if (!(r3)) {
          r43 = r31;
          r1 = r3;
        }
      }
      r6[1] = r43;
      r42 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r42 = void 0;
        r1 = r3;
        if (!(r3)) {
          r42 = r31;
          r1 = r3;
        }
      }
      r6[2] = r42;
      r41 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r41 = void 0;
        r1 = r3;
        if (!(r3)) {
          r41 = r31;
          r1 = r3;
        }
      }
      r6[3] = r41;
      r40 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r40 = void 0;
        r1 = r3;
        if (!(r3)) {
          r40 = r31;
          r1 = r3;
        }
      }
      r6[4] = r40;
      r39 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r39 = void 0;
        r1 = r3;
        if (!(r3)) {
          r39 = r31;
          r1 = r3;
        }
      }
      r6[5] = r39;
      r38 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r38 = void 0;
        r1 = r3;
        if (!(r3)) {
          r38 = r31;
          r1 = r3;
        }
      }
      r6[6] = r38;
      r37 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r37 = void 0;
        r1 = r3;
        if (!(r3)) {
          r37 = r31;
          r1 = r3;
        }
      }
      r6[7] = r37;
      r36 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r36 = void 0;
        r1 = r3;
        if (!(r3)) {
          r36 = r31;
          r1 = r3;
        }
      }
      r6[8] = r36;
      r35 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r35 = void 0;
        r1 = r3;
        if (!(r3)) {
          r35 = r31;
          r1 = r3;
        }
      }
      r6[9] = r35;
      r34 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r34 = void 0;
        r1 = r3;
        if (!(r3)) {
          r34 = r31;
          r1 = r3;
        }
      }
      r6[10] = r34;
      r33 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r32 = r30;
        r3 = r32 === r2;
        r33 = void 0;
        r1 = r3;
        if (!(r3)) {
          r33 = r31;
          r1 = r3;
        }
      }
      r6[11] = r33;
      r32 = void 0;
      if (!(r1)) {
        r31 = r45;
        step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
        r46 = r30;
        r3 = r46 === r2;
        r32 = void 0;
        r1 = r3;
        if (!(r3)) {
          r32 = r31;
          r1 = r3;
        }
      }
      r6[12] = r32;
      r31 = void 0;
      if (!(r1)) {
        step = H.next(r30); if (step) { r45 = step.value; } else { r30 = r45 = void 0; };
        r46 = r30;
        r3 = r46 === r2;
        r31 = void 0;
        r1 = r3;
        if (!(r3)) {
          r31 = r45;
          r1 = r3;
        }
      }
      r6[13] = r31;
      if (!(r1)) {
        H.close(r30, false);
      }
      r6 = make37799(r6);
      r30 = [];
      r30[0] = r44;
      r30[1] = r43;
      r30[2] = r42;
      r30[3] = r41;
      r30[4] = r40;
      r30[5] = r39;
      r30[6] = r38;
      r30[7] = r37;
      r30[8] = r36;
      r30[9] = r35;
      r30[10] = r34;
      r30[11] = r33;
      r30[12] = r32;
      r30[13] = r31;
      r6.__closure = r30;
      r0 = 7409217077558.0;
      r6.__workletHash = r0;
      r6.__initData = r25;
      r24 = Reflect.apply(r12, r24, [r6]);
      r6 = r24.onEnd;
      r12 = r7[7];
      r25 = [];
      r25[0] = r12;
      r25[1] = r13;
      r25[2] = r18;
      r25[3] = r14;
      r25[4] = r16;
      r25[5] = r11;
      r12 = r20[8];
      r12 = Reflect.apply(r21, r2, [r12]);
      r12 = r12.runOnJS;
      r25[6] = r12;
      r12 = r10[23];
      r25[7] = r12;
      r25[8] = r29;
      r25[9] = r17;
      r29 = r20[5];
      r29 = Reflect.apply(r21, r2, [r29]);
      r29 = r29.splitPointFor;
      r25[10] = r29;
      r25[11] = r28;
      r25[12] = r27;
      r25[13] = r26;
      r26 = r10[18];
      r25[14] = r26;
      r25[15] = r9;
      r25[16] = r8;
      r25[17] = r5;
      r25[18] = r4;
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
      r45 = r25;
      r26 = H.begin(r45);
      r25 = r45;
      step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
      r25 = r26;
      r1 = r25 === r2;
      r25 = void 0;
      if (!(r1)) {
        r25 = r27;
      }
      r44 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r44 = void 0;
        r1 = r3;
        if (!(r3)) {
          r44 = r27;
          r1 = r3;
        }
      }
      r5[0] = r44;
      r43 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r43 = void 0;
        r1 = r3;
        if (!(r3)) {
          r43 = r27;
          r1 = r3;
        }
      }
      r5[1] = r43;
      r42 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r42 = void 0;
        r1 = r3;
        if (!(r3)) {
          r42 = r27;
          r1 = r3;
        }
      }
      r5[2] = r42;
      r41 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r41 = void 0;
        r1 = r3;
        if (!(r3)) {
          r41 = r27;
          r1 = r3;
        }
      }
      r5[3] = r41;
      r40 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r40 = void 0;
        r1 = r3;
        if (!(r3)) {
          r40 = r27;
          r1 = r3;
        }
      }
      r5[4] = r40;
      r39 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r39 = void 0;
        r1 = r3;
        if (!(r3)) {
          r39 = r27;
          r1 = r3;
        }
      }
      r5[5] = r39;
      r38 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r38 = void 0;
        r1 = r3;
        if (!(r3)) {
          r38 = r27;
          r1 = r3;
        }
      }
      r5[6] = r38;
      r37 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r37 = void 0;
        r1 = r3;
        if (!(r3)) {
          r37 = r27;
          r1 = r3;
        }
      }
      r5[7] = r37;
      r36 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r36 = void 0;
        r1 = r3;
        if (!(r3)) {
          r36 = r27;
          r1 = r3;
        }
      }
      r5[8] = r36;
      r35 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r35 = void 0;
        r1 = r3;
        if (!(r3)) {
          r35 = r27;
          r1 = r3;
        }
      }
      r5[9] = r35;
      r34 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r34 = void 0;
        r1 = r3;
        if (!(r3)) {
          r34 = r27;
          r1 = r3;
        }
      }
      r5[10] = r34;
      r33 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r33 = void 0;
        r1 = r3;
        if (!(r3)) {
          r33 = r27;
          r1 = r3;
        }
      }
      r5[11] = r33;
      r32 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r32 = void 0;
        r1 = r3;
        if (!(r3)) {
          r32 = r27;
          r1 = r3;
        }
      }
      r5[12] = r32;
      r31 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r31 = void 0;
        r1 = r3;
        if (!(r3)) {
          r31 = r27;
          r1 = r3;
        }
      }
      r5[13] = r31;
      r30 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r30 = void 0;
        r1 = r3;
        if (!(r3)) {
          r30 = r27;
          r1 = r3;
        }
      }
      r5[14] = r30;
      r29 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r2;
        r29 = void 0;
        r1 = r3;
        if (!(r3)) {
          r29 = r27;
          r1 = r3;
        }
      }
      r5[15] = r29;
      r28 = void 0;
      if (!(r1)) {
        r27 = r45;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r46 = r26;
        r3 = r46 === r2;
        r28 = void 0;
        r1 = r3;
        if (!(r3)) {
          r28 = r27;
          r1 = r3;
        }
      }
      r5[16] = r28;
      r27 = void 0;
      if (!(r1)) {
        step = H.next(r26); if (step) { r45 = step.value; } else { r26 = r45 = void 0; };
        r46 = r26;
        r3 = r46 === r2;
        r27 = void 0;
        r1 = r3;
        if (!(r3)) {
          r27 = r45;
          r1 = r3;
        }
      }
      r5[17] = r27;
      if (!(r1)) {
        H.close(r26, false);
      }
      r5 = make37800(r5);
      r26 = [];
      r26[0] = r44;
      r26[1] = r43;
      r26[2] = r42;
      r26[3] = r41;
      r26[4] = r40;
      r26[5] = r39;
      r26[6] = r38;
      r26[7] = r37;
      r26[8] = r36;
      r26[9] = r35;
      r26[10] = r34;
      r26[11] = r33;
      r26[12] = r32;
      r26[13] = r31;
      r26[14] = r30;
      r26[15] = r29;
      r26[16] = r28;
      r26[17] = r27;
      r5.__closure = r26;
      r0 = 9162907503049.0;
      r5.__workletHash = r0;
      r5.__initData = r25;
      r6 = Reflect.apply(r6, r24, [r5]);
      r5 = r6.onFinalize;
      r24 = r7[8];
      r7 = [];
      r7[0] = r24;
      r7[1] = r23;
      r7[2] = r22;
      r20 = r20[8];
      r20 = Reflect.apply(r21, r2, [r20]);
      r20 = r20.runOnJS;
      r7[3] = r20;
      r7[4] = r19;
      r7[5] = r18;
      r7[6] = r17;
      r7[7] = r16;
      r7[8] = r15;
      r15 = r10[31];
      r7[9] = r15;
      r15 = r10[21];
      r7[10] = r15;
      r15 = r10[33];
      r7[11] = r15;
      r7[12] = r14;
      r7[13] = r13;
      r7[14] = r12;
      r7[15] = r11;
      r10 = r10[22];
      r7[16] = r10;
      r7[17] = r9;
      r7[18] = r8;
      r7[19] = r4;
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
      r4[12] = r2;
      r4[13] = r2;
      r4[14] = r2;
      r4[15] = r2;
      r4[16] = r2;
      r4[17] = r2;
      r4[18] = r2;
      r28 = r7;
      r8 = H.begin(r28);
      r7 = r28;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r27 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r27 = void 0;
        r1 = r3;
        if (!(r3)) {
          r27 = r9;
          r1 = r3;
        }
      }
      r4[0] = r27;
      r26 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r26 = void 0;
        r1 = r3;
        if (!(r3)) {
          r26 = r9;
          r1 = r3;
        }
      }
      r4[1] = r26;
      r25 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r9;
          r1 = r3;
        }
      }
      r4[2] = r25;
      r24 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r9;
          r1 = r3;
        }
      }
      r4[3] = r24;
      r23 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r9;
          r1 = r3;
        }
      }
      r4[4] = r23;
      r22 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r9;
          r1 = r3;
        }
      }
      r4[5] = r22;
      r21 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r9;
          r1 = r3;
        }
      }
      r4[6] = r21;
      r20 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[7] = r20;
      r19 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[8] = r19;
      r18 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[9] = r18;
      r17 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[10] = r17;
      r16 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[11] = r16;
      r15 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[12] = r15;
      r14 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[13] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[14] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[15] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r28;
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
      r4[16] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r28;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r29 = r8;
        r3 = r29 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[17] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r28 = step.value; } else { r8 = r28 = void 0; };
        r29 = r8;
        r3 = r29 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r28;
          r1 = r3;
        }
      }
      r4[18] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make37801(r4);
      r8 = [];
      r8[0] = r27;
      r8[1] = r26;
      r8[2] = r25;
      r8[3] = r24;
      r8[4] = r23;
      r8[5] = r22;
      r8[6] = r21;
      r8[7] = r20;
      r8[8] = r19;
      r8[9] = r18;
      r8[10] = r17;
      r8[11] = r16;
      r8[12] = r15;
      r8[13] = r14;
      r8[14] = r13;
      r8[15] = r12;
      r8[16] = r11;
      r8[17] = r10;
      r8[18] = r9;
      r4.__closure = r8;
      r0 = 12397673886889.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F28709
  function make28709(env) {
    return H.capture(function fn28709() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_withSelectionHold = value4.withSelectionHold;
      const value5 = env[35];
      const value6 = env[25];
      return get_withSelectionHold(value5, value6);
    }, env);
  }

  // F34952
  function make34952(env) {
    return H.capture(function fn34952() {
      const value = env[33];
      return value();
    }, env);
  }

  // F34953
  function make34953(env) {
    return H.capture(function fn34953() {
      const value = env[33];
      value();
      return void 0;
    }, env);
  }

  // F37796 · useTabletSwipeGestureTs1
  function make37796(env) {
    return H.capture(function useTabletSwipeGestureTs1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = env;
      r11 = arg1;
      r7 = r8[0];
      r5 = false;
      r7.value = r5;
      r7 = r8[1];
      r0 = 0;
      r7.value = r0;
      r7 = r8[2];
      r7.value = r5;
      r12 = r8[3];
      r7 = r8[4];
      r7 = r7.value;
      r12.value = r7;
      r9 = r8[5];
      r7 = r8[6];
      r10 = r7.value;
      r9.value = r10;
      r14 = r8[7];
      r10 = r8[8];
      r13 = r10.value;
      r14.value = r13;
      r13 = r8[9];
      r2 = 2;
      r4 = r13 / r2;
      r13 = r8[10];
      r0 = r13 / r2;
      r13 = r8[11];
      r14 = r7.value;
      r3 = 1;
      r1 = r3 - r14;
      r1 = r13 * r1;
      r13 = r10.value;
      r10 = r7.value;
      r10 = r13 * r10;
      r1 = r1 + r10;
      r13 = r8[12];
      r7 = r7.value;
      r5 = r7 >= r3;
      if (r5) {
        r7 = globalThis;
        r10 = H.globalValue("Math");
        r7 = r10.abs;
        r14 = r11.x;
        r1 = r14 - r1;
        r7 = Reflect.apply(r7, r10, [r1]);
        r5 = r7 <= r4;
      }
      if (r5) {
        r7 = globalThis;
        r10 = H.globalValue("Math");
        r7 = r10.abs;
        r11 = r11.y;
        r14 = r8[13];
        r14 = r14.value;
        r2 = r14 / r2;
        r2 = r11 - r2;
        r7 = Reflect.apply(r7, r10, [r2]);
        r5 = r7 <= r0;
      }
      r13.value = r5;
      r11 = r8[14];
      r7 = r8[15];
      r10 = r7.value;
      if (r10) {
        r13 = r13.value;
        r10 = !r13;
      }
      if (r10) {
        r12 = r12.value;
        r0 = 0.5;
        r10 = r12 < r0;
      }
      if (r10) {
        r12 = r9.value;
        r0 = 0.35;
        r10 = r12 < r0;
      }
      r11.value = r10;
      r8 = r8[16];
      r7 = r7.value;
      if (r7) {
        r9 = r9.value;
        r0 = 0.999;
        r7 = r9 >= r0;
      }
      r8.value = r7;
      r5 = void 0;
      return r5;
    }, env);
  }

  // F37797 · useTabletSwipeGestureTs2
  function make37797(env) {
    return H.capture(function useTabletSwipeGestureTs2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r3 = r3.value;
      if (r3) {
        r4 = r2[1];
        r3 = r4.value;
        if (!(r3)) {
          r3 = arg2;
          r0 = 1;
          r4.value = r0;
          r2 = r2[2];
          r2 = r2.value;
          if (!(r2)) {
            r2 = r3.fail;
            r2 = Reflect.apply(r2, r3, []);
          } else {
            r2 = r3.activate;
            r2 = Reflect.apply(r2, r3, []);
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F37798 · useTabletSwipeGestureTs3
  function make37798(env) {
    return H.capture(function useTabletSwipeGestureTs3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r3 = r7[0];
            r3 = r3.value;
            if (r3) { block = 328; continue; }
            r3 = r7[1];
            r3 = r3.value;
            if (r3) { block = 328; continue; }
            r3 = r7[2];
            if (!r3) { block = 55; continue; }
            r3 = r7[3];
            r3 = r3.value;
            if (r3) { block = 328; continue; }
          case 55:
            r3 = r7[4];
            r2 = false;
            r3.value = r2;
            r3 = r7[5];
            r2 = true;
            r3.value = r2;
            r4 = r7[6];
            r3 = r7[7];
            r0 = 0;
            r2 = void 0;
            r3 = Reflect.apply(r3, r2, [r0]);
            r4.value = r3;
            r4 = r7[8];
            r3 = r7[9];
            r3 = Reflect.apply(r4, r2, [r3]);
            r3 = Reflect.apply(r3, r2, []);
            r3 = r7[10];
            r3 = Reflect.apply(r4, r2, [r3]);
            r3 = Reflect.apply(r3, r2, []);
            r3 = r7[11];
            r3 = Reflect.apply(r4, r2, [r3]);
            r3 = Reflect.apply(r3, r2, []);
            r3 = r7[12];
            r0 = 1;
            r3.value = r0;
            r3 = r7[13];
            r5 = Reflect.apply(r4, r2, [r3]);
            r3 = r7[14];
            r4 = r3.value;
            r3 = "drawer";
            if (!r4) { block = 189; continue; }
            r3 = "resize";
          case 189:
            r4 = {phase: "start", mode: null, w: null, right: null, left: null};
            r4.mode = r3;
            r3 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.round;
            r6 = r7[15];
            r6 = r6.value;
            r6 = Reflect.apply(r8, r9, [r6]);
            r4.w = r6;
            r8 = H.globalValue("Math");
            r6 = r8.round;
            r9 = r7[16];
            r9 = r9.value;
            r0 = 1000;
            r1 = r9 * r0;
            r6 = Reflect.apply(r6, r8, [r1]);
            r1 = r6 / r0;
            r4.right = r1;
            r6 = H.globalValue("Math");
            r3 = r6.round;
            r7 = r7[17];
            r7 = r7.value;
            r1 = r7 * r0;
            r3 = Reflect.apply(r3, r6, [r1]);
            r0 = r3 / r0;
            r4.left = r0;
            r3 = "shell-resize";
            r3 = Reflect.apply(r5, r2, [r3, r4]);
            return r2;
          case 328:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F37799 · useTabletSwipeGestureTs4
  function make37799(env) {
    return H.capture(function useTabletSwipeGestureTs4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r6 = r4[0];
            r6 = r6.value;
            if (r6) { block = 290; continue; }
            r6 = r4[9];
            r6 = r6.value;
            if (r6) { block = 286; continue; }
            r7 = r5.translationX;
            r6 = r4[7];
            r12 = r7 / r6;
            r6 = r4[10];
            r6 = r6.value;
            if (!r6) { block = 71; continue; }
            r0 = 0;
            if (r12 < r0) { block = 220; continue; }
          case 71:
            r8 = r4[5];
            r7 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r13 = H.globalValue("Math");
            r11 = r13.min;
            r6 = r4[6];
            r6 = r6.value;
            r6 = r6 - r12;
            r1 = 1;
            r6 = Reflect.apply(r11, r13, [r1, r6]);
            r2 = 0;
            r6 = Reflect.apply(r9, r10, [r2, r6]);
            r8.value = r6;
            if (!(r12 > r2)) { block = 216; continue; }
            r6 = r4[13];
            r8 = r6.value;
            r6 = r4[11];
            if (r8) { block = 210; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r7 = r4[12];
            r7 = r7.value;
            r7 = r7 - r12;
            r7 = Reflect.apply(r10, r11, [r1, r7]);
            r7 = Reflect.apply(r8, r9, [r2, r7]);
            r6.value = r7;
            block = 216; continue;
          case 210:
            r6.value = r1;
          case 216:
            r3 = void 0;
            return r3;
          case 220:
            r7 = r4[11];
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r6 = r4[12];
            r6 = r6.value;
            r6 = r6 - r12;
            r1 = 1;
            r6 = Reflect.apply(r10, r11, [r1, r6]);
            r6 = Reflect.apply(r8, r9, [r0, r6]);
            r7.value = r6;
            r3 = void 0;
            return r3;
          case 286:
            r3 = void 0;
            return r3;
          case 290:
            r6 = r4[1];
            r6 = r6.value;
            r5 = r5.translationX;
            r12 = r6 + r5;
            r11 = r4[2];
            if (r12 > r11) { block = 410; continue; }
            r5 = r4[3];
            r6 = r5.value;
            if (!r6) { block = 356; continue; }
            r3 = false;
            r5.value = r3;
            r6 = r4[5];
            r5 = r4[6];
            r5 = r5.value;
            r6.value = r5;
          case 356:
            r5 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r6 = r4[8];
            r9 = H.globalValue("Math");
            r5 = r9.min;
            r5 = Reflect.apply(r5, r9, [r11, r12]);
            r6 = Reflect.apply(r7, r8, [r6, r5]);
            r5 = r4[4];
            r5.value = r6;
            r3 = void 0;
            return r3;
          case 410:
            r5 = r4[3];
            r3 = true;
            r5.value = r3;
            r5 = r4[4];
            r5.value = r11;
            r5 = r4[5];
            r8 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r10 = r4[6];
            r10 = r10.value;
            r11 = r12 - r11;
            r4 = r4[7];
            r4 = r11 / r4;
            r4 = r10 - r4;
            r0 = 1;
            r4 = Reflect.apply(r8, r9, [r0, r4]);
            r0 = 0;
            r4 = Reflect.apply(r6, r7, [r0, r4]);
            r5.value = r4;
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F37800 · useTabletSwipeGestureTs5
  function make37800(env) {
    return H.capture(function useTabletSwipeGestureTs5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r8 = env;
      r10 = arg1;
      r9 = r8[0];
      r4 = true;
      r9.value = r4;
      r9 = r8[1];
      r9 = r9.value;
      if (!(r9)) {
        r9 = r8[14];
        r9 = r9.value;
        if (!(r9)) {
          r9 = r10.velocityX;
          r0 = -420;
          r6 = r9 < r0;
          r9 = r10.velocityX;
          r0 = 420;
          r5 = r9 > r0;
          r9 = r10.translationX;
          r1 = 0;
          if (!(r9 < r1)) {
            if (!(r5)) {
              r9 = r10.translationX;
              r11 = r8[7];
              r0 = 0.5;
              r0 = r11 * r0;
              r5 = r9 > r0;
            }
            if (!(r5)) {
              r9 = r8[17];
              r9 = r9.value;
              r0 = 0.35;
              r4 = r9 >= r0;
              if (r4) {
                r9 = r8[3];
                r9 = r9.value;
                r4 = r9 < r0;
              }
              r5 = r4;
            }
            r0 = 0;
            if (!(r5)) {
              r9 = r8[17];
              r9 = r9.value;
              r2 = 0.35;
              r4 = r9 >= r2;
              r2 = 0;
              if (r4) {
                r2 = 1;
              }
              r0 = r2;
            }
            r9 = r8[17];
            r9 = r9.value;
            r2 = 0.35;
            r4 = r9 >= r2;
            r12 = 0;
            if (r4) {
              r9 = r8[4];
              r9 = r9.value;
              r12 = 0;
              if (r9) {
                r12 = 1;
              }
            }
            r11 = r8[5];
            r9 = r8[6];
            r4 = void 0;
            r11 = Reflect.apply(r11, r4, [r9]);
            if (!(r5)) {
              r9 = r8[16];
              r12 = r9.value;
            }
            r9 = r10.velocityX;
            r13 = -r9;
            r9 = r8[7];
            r9 = r13 / r9;
            r9 = Reflect.apply(r11, r4, [r0, r12, r9]);
            return r4;
          }
          r9 = r8[15];
          r9 = r9.value;
          if (!(r9)) {
            r5 = r6;
            if (!(r6)) {
              r9 = r8[3];
              r9 = r9.value;
              r0 = 0.35;
              r5 = r9 >= r0;
            }
            r11 = r8[5];
            r9 = r8[6];
            r4 = void 0;
            r12 = Reflect.apply(r11, r4, [r9]);
            r0 = 0;
            if (r5) {
              r0 = 1;
            }
            r11 = 0;
            if (!(r5)) {
              r9 = r8[16];
              r11 = r9.value;
            }
            r9 = r10.velocityX;
            r13 = -r9;
            r9 = r8[7];
            r9 = r13 / r9;
            r9 = Reflect.apply(r12, r4, [r0, r11, r9]);
            return r4;
          }
          if (!(r6)) {
            r9 = r10.translationX;
            r9 = -r9;
            r11 = r8[7];
            r0 = 0.5;
            r0 = r11 * r0;
            r6 = r9 > r0;
          }
          r11 = r8[5];
          r9 = r8[6];
          r4 = void 0;
          r11 = Reflect.apply(r11, r4, [r9]);
          r0 = 0;
          if (r6) {
            r0 = 1;
          }
          r9 = r10.velocityX;
          r12 = -r9;
          r9 = r8[7];
          r9 = r12 / r9;
          r9 = Reflect.apply(r11, r4, [r1, r0, r9]);
          return r4;
        }
        r4 = void 0;
        return r4;
      }
      r9 = r8[2];
      r9 = r9.value;
      if (!(r9)) {
        r11 = r8[8];
        r16 = r8[9];
        r21 = r11.value;
        r20 = r8[10];
        r19 = r8[11];
        r18 = r8[12];
        r17 = r8[13];
        r4 = void 0;
        r22 = void 0;
        r9 = Reflect.apply(r16, r22, [r21, r20, r19, r18, r17]);
        r11.value = r9;
        return r4;
      }
      r9 = r10.velocityX;
      r0 = 420;
      r6 = r9 > r0;
      if (!(r6)) {
        r9 = r8[3];
        r9 = r9.value;
        r0 = 0.5;
        r6 = r9 < r0;
      }
      r9 = r8[4];
      r9 = r9.value;
      r2 = 0;
      if (r9) {
        r2 = 1;
      }
      r11 = r8[5];
      r9 = r8[6];
      r4 = void 0;
      r9 = Reflect.apply(r11, r4, [r9]);
      r0 = 1;
      if (r6) {
        r0 = 0;
      }
      r1 = 0;
      if (r6) {
        r1 = r2;
      }
      r10 = r10.velocityX;
      r10 = -r10;
      r8 = r8[7];
      r8 = r10 / r8;
      r8 = Reflect.apply(r9, r4, [r0, r1, r8]);
      return r4;
    }, env);
  }

  // F37801 · useTabletSwipeGestureTs6
  function make37801(env) {
    return H.capture(function useTabletSwipeGestureTs6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r9 = r8[0];
            r6 = false;
            r9.value = r6;
            r9 = r8[1];
            r2 = 0;
            r9.value = r2;
            r9 = r8[2];
            r10 = r8[3];
            r6 = void 0;
            r15 = Reflect.apply(r9, r6, [r10]);
            r11 = r8[4];
            r12 = r11.value;
            r10 = "drawer";
            if (!r12) { block = 64; continue; }
            r10 = "resize";
          case 64:
            r14 = {phase: "end", mode: null, w: null, right: null, left: null};
            r14.mode = r10;
            r12 = globalThis;
            r16 = H.globalValue("Math");
            r13 = r16.round;
            r10 = r8[5];
            r10 = r10.value;
            r10 = Reflect.apply(r13, r16, [r10]);
            r14.w = r10;
            r16 = H.globalValue("Math");
            r13 = r16.round;
            r10 = r8[6];
            r17 = r10.value;
            r0 = 1000;
            r1 = r17 * r0;
            r13 = Reflect.apply(r13, r16, [r1]);
            r1 = r13 / r0;
            r14.right = r1;
            r16 = H.globalValue("Math");
            r13 = r16.round;
            r12 = r8[7];
            r17 = r12.value;
            r1 = r17 * r0;
            r13 = Reflect.apply(r13, r16, [r1]);
            r0 = r13 / r0;
            r14.left = r0;
            r13 = "shell-resize";
            r13 = Reflect.apply(r15, r6, [r13, r14]);
            r13 = r8[8];
            r13 = Reflect.apply(r9, r6, [r13]);
            r13 = Reflect.apply(r13, r6, []);
            r13 = r8[9];
            r13 = Reflect.apply(r9, r6, [r13]);
            r13 = Reflect.apply(r13, r6, []);
            r13 = r8[10];
            r13 = Reflect.apply(r9, r6, [r13]);
            r13 = Reflect.apply(r13, r6, []);
            r11 = r11.value;
            if (r11) { block = 460; continue; }
            r11 = r8[16];
            r11 = r11.value;
            if (r11) { block = 458; continue; }
            r11 = r8[12];
            r11 = r11.value;
            if (r11) { block = 456; continue; }
            r11 = r8[17];
            r11 = r11.value;
            if (r11) { block = 411; continue; }
            r11 = r10.value;
            r3 = 0.5;
            r7 = r11 >= r3;
            r1 = 0;
            if (!r7) { block = 320; continue; }
            r1 = 1;
          case 320:
            r11 = r8[18];
            r11 = r11.value;
            r0 = 0.35;
            r7 = r11 >= r0;
            r5 = 1;
            r0 = 0;
            if (r1 === r5) { block = 393; continue; }
            if (!r7) { block = 370; continue; }
            r11 = r8[14];
            r11 = r11.value;
            r4 = r5;
            if (r11) { block = 390; continue; }
          case 370:
            r11 = r12.value;
            r7 = r11 >= r3;
            r3 = 0;
            if (!r7) { block = 387; continue; }
            r3 = r5;
          case 387:
            r4 = r3;
          case 390:
            r0 = r4;
          case 393:
            r11 = r8[13];
            r11 = Reflect.apply(r9, r6, [r11]);
            r11 = Reflect.apply(r11, r6, [r1, r0, r2]);
            return r6;
          case 411:
            r11 = r8[13];
            r11 = Reflect.apply(r9, r6, [r11]);
            r12 = r12.value;
            r0 = 0.5;
            r7 = r12 >= r0;
            r0 = 0;
            if (!r7) { block = 447; continue; }
            r0 = 1;
          case 447:
            r11 = Reflect.apply(r11, r6, [r2, r0, r2]);
            return r6;
          case 456:
            return r6;
          case 458:
            return r6;
          case 460:
            r11 = r8[11];
            r11 = r11.value;
            if (!r11) { block = 549; continue; }
            r11 = r8[12];
            r11 = r11.value;
            if (r11) { block = 549; continue; }
            r10 = r10.value;
            r0 = 0.5;
            r7 = r10 >= r0;
            r1 = 0;
            if (!r7) { block = 511; continue; }
            r1 = 1;
          case 511:
            r10 = r8[13];
            r10 = Reflect.apply(r9, r6, [r10]);
            r0 = 0;
            if (!(r1 === r2)) { block = 543; continue; }
            r11 = r8[14];
            r11 = r11.value;
            r0 = 0;
            if (!r11) { block = 543; continue; }
            r0 = 1;
          case 543:
            r10 = Reflect.apply(r10, r6, [r1, r0]);
          case 549:
            r10 = r8[12];
            r7 = true;
            r10.value = r7;
            r8 = r8[15];
            r8 = Reflect.apply(r9, r6, [r8]);
            r8 = Reflect.apply(r8, r6, []);
            return r6;
        }
      }
    }, env);
  }

  return make2731(void 0);
};
