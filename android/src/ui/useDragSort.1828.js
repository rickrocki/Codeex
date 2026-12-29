// Metro 1828 · useDragSort
module.exports = function(H) {
  // F1829
  function make1829(env) {
    return H.capture(function module1828(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DRAG_LONG_PRESS_MS = void 0;
      exports.LONG_PRESS_TAP_SLOP = void 0;
      exports.SWIPE_ACTIVATE_X = void 0;
      exports.SWIPE_FAIL_X = void 0;
      exports.SWIPE_FAIL_Y = void 0;
      exports.SWIPE_MAX_X = void 0;
      exports.SWIPE_TRIGGER_X = void 0;
      exports.useDragSort = make12697(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      exports.DRAG_LONG_PRESS_MS = 400;
      scope[3] = 400;
      exports.LONG_PRESS_TAP_SLOP = 8;
      scope[4] = 8;
      exports.SWIPE_ACTIVATE_X = 12;
      scope[5] = 12;
      const value3 = -12;
      exports.SWIPE_FAIL_X = value3;
      scope[6] = value3;
      exports.SWIPE_FAIL_Y = 16;
      scope[7] = 16;
      exports.SWIPE_MAX_X = 96;
      scope[8] = 96;
      exports.SWIPE_TRIGGER_X = 64;
      scope[9] = 64;
      const value4 = {code: "(function useDragSortTs1(){let[locked,dragEnabled,runOnJS,prepareHaptic,activeIndex,index,activeY,targetIndex,dragging,onDragIndexChange,onDragMove,onDragActiveChange]=this.__closure;if(locked)return;if(!dragEnabled)return;runOnJS(prepareHaptic)('tick');activeIndex.value=index;activeY.value=0;targetIndex.value=index;dragging.value=1;if(onDragIndexChange)runOnJS(onDragIndexChange)(index);if(onDragMove)runOnJS(onDragMove)(index,0);runOnJS(onDragActiveChange)(true);})"};
      scope[10] = value4;
      const value5 = {code: "(function useDragSortTs2(event){let[locked,dragEnabled,activeY,onDragMove,runOnJS,index,measured,rowHeight,count,targetIndex,onHapticTick]=this.__closure;if(locked)return;if(!dragEnabled)return;activeY.value=event.translationY;if(onDragMove)runOnJS(onDragMove)(index,event.translationY);if(!measured){const raw=index*rowHeight+event.translationY;const next=Math.max(0,Math.min(count-1,Math.round(raw/rowHeight)));if(next!==targetIndex.value&&onHapticTick)runOnJS(onHapticTick)();targetIndex.value=next;}})"};
      scope[11] = value5;
      const value6 = {code: "(function useDragSortTs3(event){let[locked,dragEnabled,runOnJS,cancelDrag,onLongPress,LONG_PRESS_TAP_SLOP,index,measured,commitMeasured,commitUniform,targetIndex]=this.__closure;if(!locked&&dragEnabled)runOnJS(cancelDrag)();if(onLongPress&&(!dragEnabled||Math.abs(event.translationY)<LONG_PRESS_TAP_SLOP)){runOnJS(onLongPress)(index);return;}if(!dragEnabled)return;if(locked)return;if(measured)runOnJS(commitMeasured)(index,event.translationY);else runOnJS(commitUniform)(index,targetIndex.value);})"};
      scope[12] = value6;
      const value7 = {code: "(function useDragSortTs4(){let[dragging,onDragEnd,runOnJS,cancelDrag]=this.__closure;dragging.value=0;if(onDragEnd)runOnJS(onDragEnd)();runOnJS(cancelDrag)();})"};
      scope[13] = value7;
      const value8 = {code: "(function useDragSortTs5(){let[swipeIndex,index,swipeX]=this.__closure;swipeIndex.value=index;swipeX.value=0;})"};
      scope[14] = value8;
      const value9 = {code: "(function useDragSortTs6(event){let[dragging,swipeX,SWIPE_MAX_X]=this.__closure;if(dragging.value!==0)return;swipeX.value=Math.max(0,Math.min(SWIPE_MAX_X,event.translationX));})"};
      scope[15] = value9;
      const value10 = {code: "(function useDragSortTs7(event,success){let[swipeX,SWIPE_TRIGGER_X,onSwipeRight,runOnJS,index]=this.__closure;if(success&&swipeX.value>0&&event.translationX>=SWIPE_TRIGGER_X&&onSwipeRight){runOnJS(onSwipeRight)(index);}})"};
      scope[16] = value10;
      const value11 = {code: "(function useDragSortTs8(){let[swipeIndex,swipeX]=this.__closure;swipeIndex.value=-1;swipeX.value=0;})"};
      scope[17] = value11;
      return void 0;
    }, env);
  }

  // F12697 · useDragSort
  function make12697(env) {
    return H.capture(function useDragSort(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      r5 = H.scope(env);
      r8 = arg1;
      r7 = r8.count;
      r5[0] = r7;
      r6 = r8.keys;
      r29 = r8.enabled;
      r2 = void 0;
      if (!(!(r29 === r2))) {
        r29 = true;
      }
      r13 = env;
      r27 = r8.lockedKeys;
      r5[1] = r27;
      r22 = r8.onLongPress;
      r5[2] = r22;
      r15 = r8.onSwipeRight;
      r5[3] = r15;
      r16 = r8.mode;
      r5[4] = r16;
      r14 = r8.onDragActiveChange;
      r5[5] = r14;
      r25 = r8.onDragIndexChange;
      r5[6] = r25;
      r24 = r8.onDragMove;
      r5[7] = r24;
      r26 = r8.onDragEnd;
      r5[8] = r26;
      r23 = r8.onHapticTick;
      r5[9] = r23;
      r18 = r8.onCommit;
      r5[10] = r18;
      r5[11] = r2;
      r5[12] = r2;
      r5[13] = r2;
      r5[14] = r2;
      r5[15] = r2;
      r5[16] = r2;
      r5[17] = r2;
      r5[18] = r2;
      r5[19] = r2;
      r5[20] = r2;
      r5[21] = r2;
      r5[22] = r2;
      r5[23] = r2;
      r5[24] = r2;
      r5[25] = r2;
      r5[26] = r2;
      r5[27] = r2;
      r5[28] = r2;
      r5[29] = r2;
      r19 = r13[0];
      r17 = r13[1];
      r8 = r17[1];
      r8 = Reflect.apply(r19, r2, [r8]);
      r8 = r8.useSharedValue;
      r1 = -1;
      r12 = Reflect.apply(r8, r2, [r1]);
      r5[11] = r12;
      r8 = r17[1];
      r8 = Reflect.apply(r19, r2, [r8]);
      r8 = r8.useSharedValue;
      r0 = 0;
      r11 = Reflect.apply(r8, r2, [r0]);
      r5[12] = r11;
      r8 = r17[1];
      r8 = Reflect.apply(r19, r2, [r8]);
      r8 = r8.useSharedValue;
      r10 = Reflect.apply(r8, r2, [r1]);
      r5[13] = r10;
      r8 = r17[1];
      r8 = Reflect.apply(r19, r2, [r8]);
      r8 = r8.useSharedValue;
      r9 = Reflect.apply(r8, r2, [r1]);
      r5[14] = r9;
      r8 = r17[1];
      r8 = Reflect.apply(r19, r2, [r8]);
      r8 = r8.useSharedValue;
      r8 = Reflect.apply(r8, r2, [r0]);
      r5[15] = r8;
      r17 = r17[1];
      r17 = Reflect.apply(r19, r2, [r17]);
      r17 = r17.useSharedValue;
      r17 = Reflect.apply(r17, r2, [r0]);
      r5[16] = r17;
      r13 = r13[2];
      r21 = r13.useCallback;
      r20 = [];
      r20[0] = r17;
      r20[1] = r14;
      r20[2] = r25;
      r19 = make23906(r5);
      r32 = Reflect.apply(r21, r2, [r19, r20]);
      r5[17] = r32;
      r21 = r13.useCallback;
      r20 = [];
      r20[0] = r18;
      r20[1] = r14;
      r20[2] = r25;
      r19 = make23907(r5);
      r30 = Reflect.apply(r21, r2, [r19, r20]);
      r5[18] = r30;
      r20 = r13.useCallback;
      r19 = [];
      r19[0] = r16;
      r19[1] = r18;
      r19[2] = r14;
      r19[3] = r25;
      r18 = make23908(r5);
      r31 = Reflect.apply(r20, r2, [r18, r19]);
      r5[19] = r31;
      r20 = r16.kind;
      r19 = "uniform";
      r18 = 0;
      if (!(!(r20 === r19))) {
        r18 = r16.rowHeight;
      }
      r5[20] = r18;
      r19 = r16.kind;
      r16 = "measured";
      r3 = r19 === r16;
      r5[21] = r3;
      if (r29) {
        r0 = 1;
        r29 = r7 > r0;
      }
      r5[22] = r29;
      r28 = r29;
      if (!(r28)) {
        r16 = globalThis;
        r16 = H.globalValue("Boolean");
        r28 = Reflect.apply(r16, r2, [r22]);
      }
      r5[23] = r28;
      r20 = "";
      r16 = r20;
      if (r27) {
        r21 = r27.join;
        r19 = "\u0001";
        r16 = Reflect.apply(r21, r27, [r19]);
      }
      r21 = r13.useMemo;
      r19 = [];
      r19[0] = r16;
      r16 = make23909(r5);
      r27 = Reflect.apply(r21, r2, [r16, r19]);
      r5[24] = r27;
      r16 = r20;
      if (r6) {
        r21 = r6.join;
        r19 = "\u0001";
        r16 = Reflect.apply(r21, r6, [r19]);
      }
      r19 = r13.useRef;
      r19 = Reflect.apply(r19, r2, [r6]);
      r5[25] = r19;
      r19.current = r6;
      r21 = r13.useCallback;
      r19 = [];
      r19[0] = r12;
      r19[1] = r11;
      r19[2] = r32;
      r19[3] = r31;
      r19[4] = r30;
      r19[5] = r7;
      r19[6] = r29;
      r19[7] = r17;
      r19[8] = r28;
      r19[9] = r16;
      r19[10] = r27;
      r19[11] = r3;
      r19[12] = r14;
      r19[13] = r26;
      r19[14] = r25;
      r19[15] = r24;
      r19[16] = r23;
      r19[17] = r22;
      r19[18] = r18;
      r19[19] = r10;
      r18 = make23910(r5);
      r22 = Reflect.apply(r21, r2, [r18, r19]);
      r5[26] = r22;
      r21 = r13.useCallback;
      r19 = [];
      r19[0] = r17;
      r19[1] = r15;
      r19[2] = r9;
      r19[3] = r8;
      r18 = make23911(r5);
      r21 = Reflect.apply(r21, r2, [r18, r19]);
      r5[27] = r21;
      r19 = r13.useCallback;
      r18 = [];
      r18[0] = r22;
      r18[1] = r21;
      r18[2] = r15;
      r15 = make23912(r5);
      r18 = Reflect.apply(r19, r2, [r15, r18]);
      r5[28] = r18;
      if (!(r6)) {
        r6 = globalThis;
        r6 = H.globalValue("String");
        r16 = Reflect.apply(r6, r2, [r7]);
      }
      r19 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r15 = r6.concat;
      r6 = "\u0000";
      r6 = Reflect.apply(r15, r20, [r16, r6, r7]);
      r16 = r13.useRef;
      r15 = {key: "", map: null};
      r20 = H.globalValue("Map");
      r21 = void 0;
      r36 = r21;
      r20 = Reflect.construct(r20, []);
      r20 = H.isObject(r20) ? r20 : r21;
      r15.map = r20;
      r16 = Reflect.apply(r16, r2, [r15]);
      r5[29] = r16;
      r15 = r16.current;
      r15 = r15.key;
      if (!(r15 === r6)) {
        r15 = {key: null, map: null};
        r15.key = r6;
        r19 = H.globalValue("Map");
        r20 = void 0;
        r36 = r20;
        r19 = Reflect.construct(r19, []);
        r19 = H.isObject(r19) ? r19 : r20;
        r15.map = r19;
        r16.current = r15;
      }
      r16 = r13.useCallback;
      r15 = [];
      r15[0] = r18;
      r15[1] = r7;
      r7 = make23913(r5);
      r7 = Reflect.apply(r16, r2, [r7, r15]);
      r16 = r13.useEffect;
      r15 = [];
      r15[0] = r17;
      r15[1] = r6;
      r15[2] = r14;
      r14 = make23914(r5);
      r14 = Reflect.apply(r16, r2, [r14, r15]);
      r14 = r13.useEffect;
      r13 = [];
      r13[0] = r6;
      r13[1] = r9;
      r13[2] = r8;
      r5 = make23915(r5);
      r5 = Reflect.apply(r14, r2, [r5, r13]);
      r5 = {activeIndex: null, activeY: null, targetIndex: null, swipeIndex: null, swipeX: null, gestureAt: null, gesturesKey: null};
      r5.activeIndex = r12;
      r5.activeY = r11;
      r5.targetIndex = r10;
      r5.swipeIndex = r9;
      r5.swipeX = r8;
      r5.gestureAt = r7;
      r5.gesturesKey = r6;
      return r5;
    }, env);
  }

  // F23906
  function make23906(env) {
    return H.capture(function fn23906() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[16];
      r0 = 0;
      r4.value = r0;
      r4 = r3[5];
      r2 = false;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r2]);
      r3 = r3[6];
      r2 = null;
      if (!(r3 == r2)) {
        r3 = Reflect.apply(r3, r1, [r1]);
      }
      return r1;
    }, env);
  }

  // F23907
  function make23907(env) {
    return H.capture(function fn23907(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[5];
      r2 = false;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r3[6];
      r2 = null;
      if (!(r4 == r2)) {
        r4 = Reflect.apply(r4, r1, [r1]);
      }
      r5 = arg1;
      r4 = arg2;
      if (!(r5 === r4)) {
        r0 = 0;
        if (!(r5 < r0)) {
          r3 = r3[10];
          r3 = Reflect.apply(r3, r1, [r5, r4]);
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F23908
  function make23908(env) {
    return H.capture(function fn23908(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[4];
      r6 = r4.kind;
      r2 = null;
      r5 = "measured";
      r7 = null;
      if (!(!(r6 === r5))) {
        r7 = r4.readTarget;
      }
      r5 = arg1;
      r4 = r3[5];
      r1 = false;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r1]);
      r4 = r5;
      if (r7) {
        r6 = arg2;
        r4 = Reflect.apply(r7, r0, [r5, r6]);
      }
      r6 = r3[6];
      if (!(r6 == r2)) {
        r6 = Reflect.apply(r6, r0, [r0]);
      }
      if (!(r4 === r5)) {
        r3 = r3[10];
        r3 = Reflect.apply(r3, r0, [r5, r4]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F23909
  function make23909(env) {
    return H.capture(function fn23909() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = globalThis;
      r2 = H.globalValue("Set");
      r0 = env;
      r0 = r0[1];
      if (!(r0)) {
        r0 = [];
      }
      r1 = void 0;
      r4 = r1;
      r3 = r0;
      r0 = Reflect.construct(r2, [r3]);
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F23910
  function make23910(env) {
    return H.capture(function fn23910(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      r11 = env;
      r15 = arg1;
      r5 = r11[25];
      r7 = r5.current;
      r5 = globalThis;
      r6 = H.globalValue("Boolean");
      r5 = r7;
      if (r5) {
        r8 = r7[r15];
        r1 = void 0;
        r5 = r8 !== r1;
      }
      if (r5) {
        r9 = r11[24];
        r8 = r9.has;
        r7 = r7[r15];
        r5 = Reflect.apply(r8, r9, [r7]);
      }
      r3 = void 0;
      r16 = Reflect.apply(r6, r3, [r5]);
      r8 = env.p;
      r10 = r8[0];
      r9 = r8[1];
      r5 = r9[2];
      r5 = Reflect.apply(r10, r3, [r5]);
      r6 = r5.Gesture;
      r5 = r6.Pan;
      r7 = Reflect.apply(r5, r6, []);
      r6 = r7.enabled;
      r5 = r11[23];
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r6.activateAfterLongPress;
      r1 = r8[3];
      r17 = Reflect.apply(r5, r6, [r1]);
      r14 = r17.onStart;
      r5 = r8[10];
      r19 = [];
      r19[0] = r5;
      r19[1] = r16;
      r5 = r11[22];
      r19[2] = r5;
      r6 = r9[1];
      r6 = Reflect.apply(r10, r3, [r6]);
      r6 = r6.runOnJS;
      r19[3] = r6;
      r6 = r9[3];
      r6 = Reflect.apply(r10, r3, [r6]);
      r6 = r6.prepareHaptic;
      r19[4] = r6;
      r6 = r11[11];
      r19[5] = r6;
      r19[6] = r15;
      r18 = r11[12];
      r19[7] = r18;
      r6 = r11[13];
      r19[8] = r6;
      r12 = r11[16];
      r19[9] = r12;
      r7 = r11[6];
      r19[10] = r7;
      r7 = r11[7];
      r19[11] = r7;
      r13 = r11[5];
      r19[12] = r13;
      r13 = H.scope(null);
      r13[0] = r3;
      r13[1] = r3;
      r13[2] = r3;
      r13[3] = r3;
      r13[4] = r3;
      r13[5] = r3;
      r13[6] = r3;
      r13[7] = r3;
      r13[8] = r3;
      r13[9] = r3;
      r13[10] = r3;
      r13[11] = r3;
      r33 = r19;
      r20 = H.begin(r33);
      r19 = r33;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r19 = r20;
      r1 = r19 === r3;
      r19 = void 0;
      if (!(r1)) {
        r19 = r21;
      }
      r32 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r32 = void 0;
        r1 = r2;
        if (!(r2)) {
          r32 = r21;
          r1 = r2;
        }
      }
      r13[0] = r32;
      r31 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r31 = void 0;
        r1 = r2;
        if (!(r2)) {
          r31 = r21;
          r1 = r2;
        }
      }
      r13[1] = r31;
      r30 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r30 = void 0;
        r1 = r2;
        if (!(r2)) {
          r30 = r21;
          r1 = r2;
        }
      }
      r13[2] = r30;
      r29 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r29 = void 0;
        r1 = r2;
        if (!(r2)) {
          r29 = r21;
          r1 = r2;
        }
      }
      r13[3] = r29;
      r28 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r28 = void 0;
        r1 = r2;
        if (!(r2)) {
          r28 = r21;
          r1 = r2;
        }
      }
      r13[4] = r28;
      r27 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r27 = void 0;
        r1 = r2;
        if (!(r2)) {
          r27 = r21;
          r1 = r2;
        }
      }
      r13[5] = r27;
      r26 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r26 = void 0;
        r1 = r2;
        if (!(r2)) {
          r26 = r21;
          r1 = r2;
        }
      }
      r13[6] = r26;
      r25 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r25 = void 0;
        r1 = r2;
        if (!(r2)) {
          r25 = r21;
          r1 = r2;
        }
      }
      r13[7] = r25;
      r24 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r24 = void 0;
        r1 = r2;
        if (!(r2)) {
          r24 = r21;
          r1 = r2;
        }
      }
      r13[8] = r24;
      r23 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r2 = r22 === r3;
        r23 = void 0;
        r1 = r2;
        if (!(r2)) {
          r23 = r21;
          r1 = r2;
        }
      }
      r13[9] = r23;
      r22 = void 0;
      if (!(r1)) {
        r21 = r33;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r34 = r20;
        r2 = r34 === r3;
        r22 = void 0;
        r1 = r2;
        if (!(r2)) {
          r22 = r21;
          r1 = r2;
        }
      }
      r13[10] = r22;
      r21 = void 0;
      if (!(r1)) {
        step = H.next(r20); if (step) { r33 = step.value; } else { r20 = r33 = void 0; };
        r34 = r20;
        r2 = r34 === r3;
        r21 = void 0;
        r1 = r2;
        if (!(r2)) {
          r21 = r33;
          r1 = r2;
        }
      }
      r13[11] = r21;
      if (!(r1)) {
        H.close(r20, false);
      }
      r13 = make36826(r13);
      r20 = [];
      r20[0] = r32;
      r20[1] = r31;
      r20[2] = r30;
      r20[3] = r29;
      r20[4] = r28;
      r20[5] = r27;
      r20[6] = r26;
      r20[7] = r25;
      r20[8] = r24;
      r20[9] = r23;
      r20[10] = r22;
      r20[11] = r21;
      r13.__closure = r20;
      r0 = 12090734754733.0;
      r13.__workletHash = r0;
      r13.__initData = r19;
      r14 = Reflect.apply(r14, r17, [r13]);
      r13 = r14.onUpdate;
      r19 = r8[11];
      r17 = [];
      r17[0] = r19;
      r17[1] = r16;
      r17[2] = r5;
      r17[3] = r18;
      r17[4] = r7;
      r7 = r9[1];
      r7 = Reflect.apply(r10, r3, [r7]);
      r7 = r7.runOnJS;
      r17[5] = r7;
      r17[6] = r15;
      r1 = r11[21];
      r17[7] = r1;
      r7 = r11[20];
      r17[8] = r7;
      r7 = r11[0];
      r17[9] = r7;
      r17[10] = r6;
      r7 = r11[9];
      r17[11] = r7;
      r7 = H.scope(null);
      r7[0] = r3;
      r7[1] = r3;
      r7[2] = r3;
      r7[3] = r3;
      r7[4] = r3;
      r7[5] = r3;
      r7[6] = r3;
      r7[7] = r3;
      r7[8] = r3;
      r7[9] = r3;
      r7[10] = r3;
      r30 = r17;
      r18 = H.begin(r30);
      r17 = r30;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r17 = r18;
      r2 = r17 === r3;
      r17 = void 0;
      if (!(r2)) {
        r17 = r19;
      }
      r29 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r29 = void 0;
        r2 = r4;
        if (!(r4)) {
          r29 = r19;
          r2 = r4;
        }
      }
      r7[0] = r29;
      r28 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r28 = void 0;
        r2 = r4;
        if (!(r4)) {
          r28 = r19;
          r2 = r4;
        }
      }
      r7[1] = r28;
      r27 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r19;
          r2 = r4;
        }
      }
      r7[2] = r27;
      r26 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r19;
          r2 = r4;
        }
      }
      r7[3] = r26;
      r25 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r19;
          r2 = r4;
        }
      }
      r7[4] = r25;
      r24 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r19;
          r2 = r4;
        }
      }
      r7[5] = r24;
      r23 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r23 = void 0;
        r2 = r4;
        if (!(r4)) {
          r23 = r19;
          r2 = r4;
        }
      }
      r7[6] = r23;
      r22 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r22 = void 0;
        r2 = r4;
        if (!(r4)) {
          r22 = r19;
          r2 = r4;
        }
      }
      r7[7] = r22;
      r21 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r20 = r18;
        r4 = r20 === r3;
        r21 = void 0;
        r2 = r4;
        if (!(r4)) {
          r21 = r19;
          r2 = r4;
        }
      }
      r7[8] = r21;
      r20 = void 0;
      if (!(r2)) {
        r19 = r30;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r31 = r18;
        r4 = r31 === r3;
        r20 = void 0;
        r2 = r4;
        if (!(r4)) {
          r20 = r19;
          r2 = r4;
        }
      }
      r7[9] = r20;
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r18); if (step) { r30 = step.value; } else { r18 = r30 = void 0; };
        r31 = r18;
        r4 = r31 === r3;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r30;
          r2 = r4;
        }
      }
      r7[10] = r19;
      if (!(r2)) {
        H.close(r18, false);
      }
      r7 = make36827(r7);
      r18 = [];
      r18[0] = r29;
      r18[1] = r28;
      r18[2] = r27;
      r18[3] = r26;
      r18[4] = r25;
      r18[5] = r24;
      r18[6] = r23;
      r18[7] = r22;
      r18[8] = r21;
      r18[9] = r20;
      r18[10] = r19;
      r7.__closure = r18;
      r0 = 14764368846055.0;
      r7.__workletHash = r0;
      r7.__initData = r17;
      r13 = Reflect.apply(r13, r14, [r7]);
      r7 = r13.onEnd;
      r17 = r8[12];
      r14 = [];
      r14[0] = r17;
      r14[1] = r16;
      r14[2] = r5;
      r5 = r9[1];
      r5 = Reflect.apply(r10, r3, [r5]);
      r5 = r5.runOnJS;
      r14[3] = r5;
      r5 = r11[17];
      r14[4] = r5;
      r16 = r11[2];
      r14[5] = r16;
      r2 = r8[4];
      r14[6] = r2;
      r14[7] = r15;
      r14[8] = r1;
      r15 = r11[19];
      r14[9] = r15;
      r15 = r11[18];
      r14[10] = r15;
      r14[11] = r6;
      r6 = H.scope(null);
      r6[0] = r3;
      r6[1] = r3;
      r6[2] = r3;
      r6[3] = r3;
      r6[4] = r3;
      r6[5] = r3;
      r6[6] = r3;
      r6[7] = r3;
      r6[8] = r3;
      r6[9] = r3;
      r6[10] = r3;
      r27 = r14;
      r15 = H.begin(r27);
      r14 = r27;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r14 = r15;
      r1 = r14 === r3;
      r14 = void 0;
      if (!(r1)) {
        r14 = r16;
      }
      r26 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r26 = void 0;
        r1 = r2;
        if (!(r2)) {
          r26 = r16;
          r1 = r2;
        }
      }
      r6[0] = r26;
      r25 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r25 = void 0;
        r1 = r2;
        if (!(r2)) {
          r25 = r16;
          r1 = r2;
        }
      }
      r6[1] = r25;
      r24 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r24 = void 0;
        r1 = r2;
        if (!(r2)) {
          r24 = r16;
          r1 = r2;
        }
      }
      r6[2] = r24;
      r23 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r23 = void 0;
        r1 = r2;
        if (!(r2)) {
          r23 = r16;
          r1 = r2;
        }
      }
      r6[3] = r23;
      r22 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r22 = void 0;
        r1 = r2;
        if (!(r2)) {
          r22 = r16;
          r1 = r2;
        }
      }
      r6[4] = r22;
      r21 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r21 = void 0;
        r1 = r2;
        if (!(r2)) {
          r21 = r16;
          r1 = r2;
        }
      }
      r6[5] = r21;
      r20 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r20 = void 0;
        r1 = r2;
        if (!(r2)) {
          r20 = r16;
          r1 = r2;
        }
      }
      r6[6] = r20;
      r19 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r19 = void 0;
        r1 = r2;
        if (!(r2)) {
          r19 = r16;
          r1 = r2;
        }
      }
      r6[7] = r19;
      r18 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r3;
        r18 = void 0;
        r1 = r2;
        if (!(r2)) {
          r18 = r16;
          r1 = r2;
        }
      }
      r6[8] = r18;
      r17 = void 0;
      if (!(r1)) {
        r16 = r27;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r28 = r15;
        r2 = r28 === r3;
        r17 = void 0;
        r1 = r2;
        if (!(r2)) {
          r17 = r16;
          r1 = r2;
        }
      }
      r6[9] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r27 = step.value; } else { r15 = r27 = void 0; };
        r28 = r15;
        r2 = r28 === r3;
        r16 = void 0;
        r1 = r2;
        if (!(r2)) {
          r16 = r27;
          r1 = r2;
        }
      }
      r6[10] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r6 = make36828(r6);
      r15 = [];
      r15[0] = r26;
      r15[1] = r25;
      r15[2] = r24;
      r15[3] = r23;
      r15[4] = r22;
      r15[5] = r21;
      r15[6] = r20;
      r15[7] = r19;
      r15[8] = r18;
      r15[9] = r17;
      r15[10] = r16;
      r6.__closure = r15;
      r0 = 15855415141905.0;
      r6.__workletHash = r0;
      r6.__initData = r14;
      r7 = Reflect.apply(r7, r13, [r6]);
      r6 = r7.onFinalize;
      r13 = r8[13];
      r8 = [];
      r8[0] = r13;
      r8[1] = r12;
      r11 = r11[8];
      r8[2] = r11;
      r9 = r9[1];
      r9 = Reflect.apply(r10, r3, [r9]);
      r9 = r9.runOnJS;
      r8[3] = r9;
      r8[4] = r5;
      r5 = H.scope(null);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r5[3] = r3;
      r14 = r8;
      r9 = H.begin(r14);
      r8 = r14;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r3;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r13 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r10;
          r1 = r2;
        }
      }
      r5[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r12 = void 0;
        r1 = r2;
        if (!(r2)) {
          r12 = r10;
          r1 = r2;
        }
      }
      r5[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r15 = r9;
        r2 = r15 === r3;
        r11 = void 0;
        r1 = r2;
        if (!(r2)) {
          r11 = r10;
          r1 = r2;
        }
      }
      r5[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r15 = r9;
        r2 = r15 === r3;
        r10 = void 0;
        r1 = r2;
        if (!(r2)) {
          r10 = r14;
          r1 = r2;
        }
      }
      r5[3] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r5 = make36829(r5);
      r9 = [];
      r9[0] = r13;
      r9[1] = r12;
      r9[2] = r11;
      r9[3] = r10;
      r5.__closure = r9;
      r0 = 2405454050371.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F23911
  function make23911(env) {
    return H.capture(function fn23911(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r6 = env;
      r5 = arg1;
      r7 = env.p;
      r12 = r7[0];
      r11 = r7[1];
      r4 = r11[2];
      r2 = void 0;
      r4 = Reflect.apply(r12, r2, [r4]);
      r8 = r4.Gesture;
      r4 = r8.Pan;
      r9 = Reflect.apply(r4, r8, []);
      r8 = r9.enabled;
      r4 = globalThis;
      r4 = H.globalValue("Boolean");
      r13 = r6[3];
      r4 = Reflect.apply(r4, r2, [r13]);
      r8 = Reflect.apply(r8, r9, [r4]);
      r4 = r8.activeOffsetX;
      r1 = r7[5];
      r8 = Reflect.apply(r4, r8, [r1]);
      r4 = r8.failOffsetX;
      r1 = r7[6];
      r9 = Reflect.apply(r4, r8, [r1]);
      r8 = r9.failOffsetY;
      r1 = r7[7];
      r4 = [];
      r0 = -r1;
      r4[0] = r0;
      r4[1] = r1;
      r14 = Reflect.apply(r8, r9, [r4]);
      r10 = r14.onStart;
      r4 = r7[14];
      r15 = [];
      r15[0] = r4;
      r8 = r6[14];
      r15[1] = r8;
      r15[2] = r5;
      r4 = r6[15];
      r15[3] = r4;
      r9 = H.scope(null);
      r9[0] = r2;
      r9[1] = r2;
      r9[2] = r2;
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
      r9[0] = r19;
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
      r9[1] = r18;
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
      r9[2] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r9 = make36830(r9);
      r16 = [];
      r16[0] = r19;
      r16[1] = r18;
      r16[2] = r17;
      r9.__closure = r16;
      r0 = 10033674712748.0;
      r9.__workletHash = r0;
      r9.__initData = r15;
      r10 = Reflect.apply(r10, r14, [r9]);
      r9 = r10.onUpdate;
      r15 = r7[15];
      r14 = [];
      r14[0] = r15;
      r6 = r6[16];
      r14[1] = r6;
      r14[2] = r4;
      r1 = r7[8];
      r14[3] = r1;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r19 = r14;
      r15 = H.begin(r19);
      r14 = r19;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r14 = r15;
      r1 = r14 === r2;
      r14 = void 0;
      if (!(r1)) {
        r14 = r16;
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
      r6[0] = r18;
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
      r6[1] = r17;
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
      r6[2] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r6 = make36831(r6);
      r15 = [];
      r15[0] = r18;
      r15[1] = r17;
      r15[2] = r16;
      r6.__closure = r15;
      r0 = 6812035424356.0;
      r6.__workletHash = r0;
      r6.__initData = r14;
      r9 = Reflect.apply(r9, r10, [r6]);
      r6 = r9.onEnd;
      r14 = r7[16];
      r10 = [];
      r10[0] = r14;
      r10[1] = r4;
      r1 = r7[9];
      r10[2] = r1;
      r10[3] = r13;
      r11 = r11[1];
      r11 = Reflect.apply(r12, r2, [r11]);
      r11 = r11.runOnJS;
      r10[4] = r11;
      r10[5] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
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
      r5[0] = r16;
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
      r5[1] = r15;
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
      r5[2] = r14;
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
      r5[3] = r13;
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
      r5[4] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r5 = make36832(r5);
      r11 = [];
      r11[0] = r16;
      r11[1] = r15;
      r11[2] = r14;
      r11[3] = r13;
      r11[4] = r12;
      r5.__closure = r11;
      r0 = 481527918317.0;
      r5.__workletHash = r0;
      r5.__initData = r10;
      r6 = Reflect.apply(r6, r9, [r5]);
      r5 = r6.onFinalize;
      r9 = r7[17];
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r7[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r4[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36833(r4);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r4.__closure = r8;
      r0 = 12183819137521.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F23912
  function make23912(env) {
    return H.capture(function fn23912(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = arg1;
      r2 = r1[26];
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r5]);
      r2 = r1[3];
      if (!(r2)) {
        return r4;
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.Gesture;
      r2 = r3.Race;
      r1 = r1[27];
      r1 = Reflect.apply(r1, r0, [r5]);
      r1 = Reflect.apply(r2, r3, [r4, r1]);
      return r1;
    }, env);
  }

  // F23913
  function make23913(env) {
    return H.capture(function fn23913(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r0 = 0;
      if (!(r6 < r0)) {
        r3 = env;
        r2 = r3[0];
        if (!(r6 >= r2)) {
          r2 = r3[29];
          r2 = r2.current;
          r5 = r2.map;
          r2 = r5.get;
          r2 = Reflect.apply(r2, r5, [r6]);
          if (!(r2)) {
            r3 = r3[28];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r6]);
            r4 = r5.set;
            r4 = Reflect.apply(r4, r5, [r6, r3]);
            return r3;
          }
          return r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23914
  function make23914(env) {
    return H.capture(function fn23914() {
      return make32423(env);
    }, env);
  }

  // F23915
  function make23915(env) {
    return H.capture(function fn23915() {
      return make32424(env);
    }, env);
  }

  // F32423
  function make32423(env) {
    return H.capture(function fn32423() {
      const value = env[16];
      value.value = 0;
      const value2 = env[5];
      value2(false);
      return void 0;
    }, env);
  }

  // F32424
  function make32424(env) {
    return H.capture(function fn32424() {
      const value = env[14];
      const value2 = -1;
      value.value = value2;
      const value3 = env[15];
      value3.value = 0;
      return void 0;
    }, env);
  }

  // F36826 · useDragSortTs1
  function make36826(env) {
    return H.capture(function useDragSortTs1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = r4[0];
      r2 = void 0;
      if (!(r5)) {
        r5 = r4[1];
        if (!(r5)) {
          return r2;
        }
        r5 = r4[2];
        r6 = r4[3];
        r7 = Reflect.apply(r5, r2, [r6]);
        r6 = "tick";
        r6 = Reflect.apply(r7, r2, [r6]);
        r6 = r4[4];
        r7 = r4[5];
        r6.value = r7;
        r6 = r4[6];
        r0 = 0;
        r6.value = r0;
        r6 = r4[7];
        r6.value = r7;
        r6 = r4[8];
        r1 = 1;
        r6.value = r1;
        r6 = r4[9];
        if (r6) {
          r6 = Reflect.apply(r5, r2, [r6]);
          r6 = Reflect.apply(r6, r2, [r7]);
        }
        r6 = r4[10];
        if (r6) {
          r6 = Reflect.apply(r5, r2, [r6]);
          r6 = Reflect.apply(r6, r2, [r7, r0]);
        }
        r4 = r4[11];
        r4 = Reflect.apply(r5, r2, [r4]);
        r3 = true;
        r4 = Reflect.apply(r4, r2, [r3]);
        return r2;
      }
      return r2;
    }, env);
  }

  // F36827 · useDragSortTs2
  function make36827(env) {
    return H.capture(function useDragSortTs2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r2 = r4[0];
      if (!(r2)) {
        r2 = r4[1];
        if (!(r2)) {
          r1 = void 0;
          return r1;
        }
        r2 = arg1;
        r5 = r4[2];
        r3 = r2.translationY;
        r5.value = r3;
        r5 = r4[3];
        if (r5) {
          r3 = r4[4];
          r1 = void 0;
          r6 = Reflect.apply(r3, r1, [r5]);
          r5 = r4[5];
          r3 = r2.translationY;
          r3 = Reflect.apply(r6, r1, [r5, r3]);
        }
        r3 = r4[6];
        if (!(r3)) {
          r3 = r4[5];
          r10 = r4[7];
          r3 = r3 * r10;
          r2 = r2.translationY;
          r2 = r3 + r2;
          r8 = globalThis;
          r5 = H.globalValue("Math");
          r3 = r5.max;
          r7 = H.globalValue("Math");
          r6 = r7.min;
          r9 = r4[8];
          r0 = 1;
          r0 = r9 - r0;
          r9 = H.globalValue("Math");
          r8 = r9.round;
          r2 = r2 / r10;
          r2 = Reflect.apply(r8, r9, [r2]);
          r2 = Reflect.apply(r6, r7, [r0, r2]);
          r0 = 0;
          r3 = Reflect.apply(r3, r5, [r0, r2]);
          r2 = r4[9];
          r5 = r2.value;
          if (!(r3 === r5)) {
            r5 = r4[10];
            if (r5) {
              r4 = r4[4];
              r1 = void 0;
              r4 = Reflect.apply(r4, r1, [r5]);
              r4 = Reflect.apply(r4, r1, []);
            }
          }
          r2.value = r3;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36828 · useDragSortTs3
  function make36828(env) {
    return H.capture(function useDragSortTs3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = r1[0];
            if (r4) { block = 36; continue; }
            r2 = r1[1];
            if (!r2) { block = 36; continue; }
            r3 = r1[2];
            r2 = r1[3];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = Reflect.apply(r2, r0, []);
          case 36:
            r2 = arg1;
            r3 = r1[4];
            if (!r3) { block = 88; continue; }
            r5 = r1[1];
            if (!r5) { block = 180; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.abs;
            r5 = r2.translationY;
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r1[5];
            if (r6 < r5) { block = 180; continue; }
          case 88:
            r5 = r1[1];
            if (r5) { block = 99; continue; }
            r0 = void 0;
            return r0;
          case 99:
            if (r4) { block = 176; continue; }
            r4 = r1[7];
            r5 = r1[2];
            if (r4) { block = 145; continue; }
            r4 = r1[9];
            r0 = void 0;
            r7 = Reflect.apply(r5, r0, [r4]);
            r6 = r1[6];
            r4 = r1[10];
            r4 = r4.value;
            r4 = Reflect.apply(r7, r0, [r6, r4]);
            block = 172; continue;
          case 145:
            r4 = r1[8];
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, [r4]);
            r4 = r1[6];
            r2 = r2.translationY;
            r2 = Reflect.apply(r5, r0, [r4, r2]);
          case 172:
            r0 = void 0;
            return r0;
          case 176:
            r0 = void 0;
            return r0;
          case 180:
            r2 = r1[2];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r3]);
            r1 = r1[6];
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F36829 · useDragSortTs4
  function make36829(env) {
    return H.capture(function useDragSortTs4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = 0;
      r3.value = r0;
      r4 = r2[1];
      if (r4) {
        r3 = r2[2];
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r4]);
        r3 = Reflect.apply(r3, r1, []);
      }
      r3 = r2[2];
      r2 = r2[3];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F36830 · useDragSortTs5
  function make36830(env) {
    return H.capture(function useDragSortTs5() {
      const value = env[0];
      const value2 = env[1];
      value.value = value2;
      const value3 = env[2];
      value3.value = 0;
      return void 0;
    }, env);
  }

  // F36831 · useDragSortTs6
  function make36831(env) {
    return H.capture(function useDragSortTs6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r2 = r6[0];
      r2 = r2.value;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = arg1;
        r3 = r6[1];
        r7 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.max;
        r8 = H.globalValue("Math");
        r7 = r8.min;
        r6 = r6[2];
        r2 = r2.translationX;
        r2 = Reflect.apply(r7, r8, [r6, r2]);
        r2 = Reflect.apply(r4, r5, [r0, r2]);
        r3.value = r2;
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36832 · useDragSortTs7
  function make36832(env) {
    return H.capture(function useDragSortTs7(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg2;
      if (r2) {
        r2 = env;
        r3 = r2[0];
        r3 = r3.value;
        r0 = 0;
        if (!(!(r3 > r0))) {
          r3 = arg1;
          r4 = r3.translationX;
          r3 = r2[1];
          if (!(!(r4 >= r3))) {
            r4 = r2[2];
            if (r4) {
              r3 = r2[3];
              r1 = void 0;
              r3 = Reflect.apply(r3, r1, [r4]);
              r2 = r2[4];
              r2 = Reflect.apply(r3, r1, [r2]);
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36833 · useDragSortTs8
  function make36833(env) {
    return H.capture(function useDragSortTs8() {
      const value = env[0];
      const value2 = -1;
      value.value = value2;
      const value3 = env[1];
      value3.value = 0;
      return void 0;
    }, env);
  }

  return make1829(void 0);
};
