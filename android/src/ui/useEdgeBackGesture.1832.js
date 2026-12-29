// Metro 1832 · useEdgeBackGesture
module.exports = function(H) {
  // F1833
  function make1833(env) {
    return H.capture(function module1832(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EDGE_BACK_DISCRETE = void 0;
      exports.EDGE_BACK_SLIDE = void 0;
      exports.useEdgeBackGesture = make12704(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      metroRequire(value3);
      scope[3] = 28;
      scope[4] = 12;
      scope[5] = 28;
      scope[6] = 72;
      scope[7] = 20;
      scope[8] = 700;
      const value4 = -12000;
      scope[9] = value4;
      const value5 = {slide: true};
      exports.EDGE_BACK_SLIDE = value5;
      const value6 = {};
      exports.EDGE_BACK_DISCRETE = value6;
      const value7 = {code: "(function useEdgeBackGestureTs1(){let[follow,started,released,x,progress,fade,owner,surfaceToken]=this.__closure;if(!follow)return;started.value=1;released.value=0;x.value=0;progress.value=0;fade.value=0;owner.value=surfaceToken;})"};
      scope[10] = value7;
      const value8 = {code: "(function useEdgeBackGestureTs2(event){let[follow,x,progress,width]=this.__closure;if(!follow)return;const moved=event.translationX>0?event.translationX:0;x.value=moved;progress.value=width>0?Math.min(1,moved/width):0;})"};
      scope[11] = value8;
      const value9 = {code: "(function useEdgeBackGestureTs3(finished){let[runOnJS,dispatchSlide]=this.__closure;if(finished)runOnJS(dispatchSlide)();})"};
      scope[12] = value9;
      const value10 = {code: "(function useEdgeBackGestureTs4(event_0,success){let[x,withSpring,SPRING,progress,follow,released,EDGE_BACK_DISTANCE,EDGE_BACK_FLICK_DISTANCE,EDGE_BACK_FLICK_VELOCITY,runOnJS,dispatchBack,width,_worklet_1473300765990_init_data,dispatchSlide]=this.__closure;const springBack=function(){x.value=withSpring(0,SPRING.page);progress.value=withSpring(0,SPRING.page);};if(!success){if(follow){released.value=1;springBack();}return;}const completedSwipe=event_0.translationX>=EDGE_BACK_DISTANCE;const completedFlick=event_0.translationX>=EDGE_BACK_FLICK_DISTANCE&&event_0.velocityX>=EDGE_BACK_FLICK_VELOCITY;if(!follow){if(completedSwipe||completedFlick)runOnJS(dispatchBack)();return;}released.value=1;if(completedSwipe||completedFlick){progress.value=1;x.value=withSpring(width>0?width:480,SPRING.page,function useEdgeBackGestureTs3Factory([_worklet_1473300765990_init_data,runOnJS,dispatchSlide]){const useEdgeBackGestureTs3=function(finished){if(finished)runOnJS(dispatchSlide)();};useEdgeBackGestureTs3.__closure=[runOnJS,dispatchSlide];useEdgeBackGestureTs3.__workletHash=1473300765990;useEdgeBackGestureTs3.__initData=_worklet_1473300765990_init_data;return useEdgeBackGestureTs3;}([_worklet_1473300765990_init_data,runOnJS,dispatchSlide]));}else{springBack();}})"};
      scope[13] = value10;
      const value11 = {code: "(function useEdgeBackGestureTs5(){let[follow,started,released,x,withSpring,SPRING,progress]=this.__closure;if(!follow)return;if(started.value===1&&released.value===0){x.value=withSpring(0,SPRING.page);progress.value=withSpring(0,SPRING.page);}started.value=0;})"};
      scope[14] = value11;
      return void 0;
    }, env);
  }

  // F12704 · useEdgeBackGesture
  function make12704(env) {
    return H.capture(function useEdgeBackGesture(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r6 = env;
      r4 = H.scope(env);
      r7 = arg1;
      r4[0] = r7;
      r10 = arg2;
      r5 = r6[2];
      r8 = r5.useRef;
      r1 = void 0;
      r8 = Reflect.apply(r8, r1, [r7]);
      r4[1] = r8;
      r9 = r5.useEffect;
      r8 = [];
      r8[0] = r7;
      r7 = make23923(r4);
      r7 = Reflect.apply(r9, r1, [r7, r8]);
      r2 = null;
      r3 = r10 == r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r10.slide;
      }
      r11 = r6[0];
      r6 = r6[1];
      r8 = r6[2];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = r8.useEdgeBackSurface;
      r8 = Reflect.apply(r8, r1, []);
      r3 = r10 == r2;
      r9 = void 0;
      if (!(r3)) {
        r9 = r10.token;
      }
      if (!(!(r9 == r2))) {
        r9 = r8;
      }
      if (!(!(r9 == r2))) {
        r8 = r6[2];
        r8 = Reflect.apply(r11, r1, [r8]);
        r9 = r8.EDGE_SWIPE_OVERLAY;
      }
      r2 = true;
      r2 = r7 === r2;
      r4[2] = r9;
      r7 = r6[3];
      r7 = Reflect.apply(r11, r1, [r7]);
      r7 = r7.useWindowSize;
      r7 = Reflect.apply(r7, r1, []);
      r8 = r7.width;
      r4[3] = r8;
      r7 = r6[2];
      r7 = Reflect.apply(r11, r1, [r7]);
      r7 = r7.edgeSwipeState;
      r10 = Reflect.apply(r7, r1, []);
      r13 = r10.owner;
      r4[4] = r13;
      r7 = r10.x;
      r4[5] = r7;
      r12 = r10.progress;
      r4[6] = r12;
      r14 = r10.fade;
      r4[7] = r14;
      r10 = r6[4];
      r10 = Reflect.apply(r11, r1, [r10]);
      r10 = r10.useSharedValue;
      r0 = 0;
      r10 = Reflect.apply(r10, r1, [r0]);
      r4[8] = r10;
      r6 = r6[4];
      r6 = Reflect.apply(r11, r1, [r6]);
      r6 = r6.useSharedValue;
      r11 = Reflect.apply(r6, r1, [r0]);
      r4[9] = r11;
      r16 = r5.useCallback;
      r15 = [];
      r6 = make23924(r4);
      r16 = Reflect.apply(r16, r1, [r6, r15]);
      r4[10] = r16;
      r17 = r5.useCallback;
      r15 = [];
      r15[0] = r9;
      r6 = make23925(r4);
      r15 = Reflect.apply(r17, r1, [r6, r15]);
      r4[11] = r15;
      r3 = false;
      r4[12] = r3;
      if (r2) {
        r2 = false;
      }
      r4[13] = r2;
      r6 = r5.useMemo;
      r5 = [];
      r5[0] = r16;
      r5[1] = r15;
      r5[2] = r3;
      r5[3] = r14;
      r5[4] = r2;
      r5[5] = r13;
      r5[6] = r12;
      r5[7] = r11;
      r5[8] = r10;
      r5[9] = r9;
      r5[10] = r8;
      r5[11] = r7;
      r4 = make23926(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r4;
    }, env);
  }

  // F23923
  function make23923(env) {
    return H.capture(function fn23923() {
      const value = env[1];
      const value2 = env[0];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F23924
  function make23924(env) {
    return H.capture(function fn23924() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23925
  function make23925(env) {
    return H.capture(function fn23925() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[2];
      r0 = 0;
      if (!(!(r3 > r0))) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r3 = r3.markSwipePop;
        r3 = Reflect.apply(r3, r1, []);
      }
      r3 = r2[1];
      r2 = r3.current;
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23926
  function make23926(env) {
    return H.capture(function fn23926() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      r6 = env;
      r8 = env.p;
      r10 = r8[0];
      r9 = r8[1];
      r5 = r9[5];
      r2 = void 0;
      r5 = Reflect.apply(r10, r2, [r5]);
      r7 = r5.Gesture;
      r5 = r7.Pan;
      r7 = Reflect.apply(r5, r7, []);
      r5 = r7.enabled;
      r4 = r6[12];
      r11 = Reflect.apply(r5, r7, [r4]);
      r7 = r11.hitSlop;
      r5 = {left: 0, width: null};
      r4 = r8[3];
      r5.width = r4;
      r7 = Reflect.apply(r7, r11, [r5]);
      r5 = r7.maxPointers;
      r0 = 1;
      r11 = Reflect.apply(r5, r7, [r0]);
      r7 = r11.activeOffsetX;
      r4 = r6[13];
      if (!(r4)) {
        r1 = r8[4];
        r5 = [-12];
        r5[1] = r1;
      } else {
        r1 = r8[9];
        r12 = [];
        r12[0] = r1;
        r1 = r8[4];
        r12[1] = r1;
        r5 = r12;
      }
      r11 = Reflect.apply(r7, r11, [r5]);
      r7 = r11.failOffsetY;
      r1 = r8[5];
      r5 = [-28];
      r5[1] = r1;
      r15 = Reflect.apply(r7, r11, [r5]);
      r14 = r15.onStart;
      r5 = r8[10];
      r16 = [];
      r16[0] = r5;
      r16[1] = r4;
      r13 = r6[8];
      r16[2] = r13;
      r12 = r6[9];
      r16[3] = r12;
      r11 = r6[5];
      r16[4] = r11;
      r5 = r6[6];
      r16[5] = r5;
      r7 = r6[7];
      r16[6] = r7;
      r7 = r6[4];
      r16[7] = r7;
      r7 = r6[2];
      r16[8] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r7[5] = r2;
      r7[6] = r2;
      r7[7] = r2;
      r26 = r16;
      r17 = H.begin(r26);
      r16 = r26;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r16 = r17;
      r1 = r16 === r2;
      r16 = void 0;
      if (!(r1)) {
        r16 = r18;
      }
      r25 = void 0;
      if (!(r1)) {
        r18 = r26;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r18;
          r1 = r3;
        }
      }
      r7[0] = r25;
      r24 = void 0;
      if (!(r1)) {
        r18 = r26;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r18;
          r1 = r3;
        }
      }
      r7[1] = r24;
      r23 = void 0;
      if (!(r1)) {
        r18 = r26;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r18;
          r1 = r3;
        }
      }
      r7[2] = r23;
      r22 = void 0;
      if (!(r1)) {
        r18 = r26;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r18;
          r1 = r3;
        }
      }
      r7[3] = r22;
      r21 = void 0;
      if (!(r1)) {
        r18 = r26;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r19 = r17;
        r3 = r19 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r18;
          r1 = r3;
        }
      }
      r7[4] = r21;
      r20 = void 0;
      if (!(r1)) {
        r18 = r26;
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
      r7[5] = r20;
      r19 = void 0;
      if (!(r1)) {
        r18 = r26;
        step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
        r27 = r17;
        r3 = r27 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r18;
          r1 = r3;
        }
      }
      r7[6] = r19;
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r17); if (step) { r26 = step.value; } else { r17 = r26 = void 0; };
        r27 = r17;
        r3 = r27 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r26;
          r1 = r3;
        }
      }
      r7[7] = r18;
      if (!(r1)) {
        H.close(r17, false);
      }
      r7 = make36834(r7);
      r17 = [];
      r17[0] = r25;
      r17[1] = r24;
      r17[2] = r23;
      r17[3] = r22;
      r17[4] = r21;
      r17[5] = r20;
      r17[6] = r19;
      r17[7] = r18;
      r7.__closure = r17;
      r0 = 13180729847934.0;
      r7.__workletHash = r0;
      r7.__initData = r16;
      r15 = Reflect.apply(r14, r15, [r7]);
      r14 = r15.onUpdate;
      r7 = r8[11];
      r17 = [];
      r17[0] = r7;
      r17[1] = r4;
      r17[2] = r11;
      r17[3] = r5;
      r16 = r6[3];
      r17[4] = r16;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r23 = r17;
      r18 = H.begin(r23);
      r17 = r23;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r17 = r18;
      r1 = r17 === r2;
      r17 = void 0;
      if (!(r1)) {
        r17 = r19;
      }
      r22 = void 0;
      if (!(r1)) {
        r19 = r23;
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
      r7[0] = r22;
      r21 = void 0;
      if (!(r1)) {
        r19 = r23;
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
      r7[1] = r21;
      r20 = void 0;
      if (!(r1)) {
        r19 = r23;
        step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
        r24 = r18;
        r3 = r24 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r19;
          r1 = r3;
        }
      }
      r7[2] = r20;
      r19 = void 0;
      if (!(r1)) {
        step = H.next(r18); if (step) { r23 = step.value; } else { r18 = r23 = void 0; };
        r24 = r18;
        r3 = r24 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r23;
          r1 = r3;
        }
      }
      r7[3] = r19;
      if (!(r1)) {
        H.close(r18, false);
      }
      r7 = make36835(r7);
      r18 = [];
      r18[0] = r22;
      r18[1] = r21;
      r18[2] = r20;
      r18[3] = r19;
      r7.__closure = r18;
      r0 = 10789823845719.0;
      r7.__workletHash = r0;
      r7.__initData = r17;
      r14 = Reflect.apply(r14, r15, [r7]);
      r7 = r14.onEnd;
      r17 = r8[13];
      r15 = [];
      r15[0] = r17;
      r15[1] = r11;
      r17 = r9[4];
      r17 = Reflect.apply(r10, r2, [r17]);
      r17 = r17.withSpring;
      r15[2] = r17;
      r17 = r9[6];
      r17 = Reflect.apply(r10, r2, [r17]);
      r17 = r17.SPRING;
      r15[3] = r17;
      r15[4] = r5;
      r15[5] = r4;
      r15[6] = r12;
      r1 = r8[6];
      r15[7] = r1;
      r1 = r8[7];
      r15[8] = r1;
      r1 = r8[8];
      r15[9] = r1;
      r17 = r9[4];
      r17 = Reflect.apply(r10, r2, [r17]);
      r17 = r17.runOnJS;
      r15[10] = r17;
      r17 = r6[10];
      r15[11] = r17;
      r15[12] = r16;
      r16 = r8[12];
      r15[13] = r16;
      r6 = r6[11];
      r15[14] = r6;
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
      r31 = r15;
      r16 = H.begin(r31);
      r15 = r31;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r15 = r16;
      r1 = r15 === r2;
      r15 = void 0;
      if (!(r1)) {
        r15 = r17;
      }
      r30 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r30 = void 0;
        r1 = r3;
        if (!(r3)) {
          r30 = r17;
          r1 = r3;
        }
      }
      r6[0] = r30;
      r29 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r29 = void 0;
        r1 = r3;
        if (!(r3)) {
          r29 = r17;
          r1 = r3;
        }
      }
      r6[1] = r29;
      r28 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r28 = void 0;
        r1 = r3;
        if (!(r3)) {
          r28 = r17;
          r1 = r3;
        }
      }
      r6[2] = r28;
      r27 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r27 = void 0;
        r1 = r3;
        if (!(r3)) {
          r27 = r17;
          r1 = r3;
        }
      }
      r6[3] = r27;
      r26 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r26 = void 0;
        r1 = r3;
        if (!(r3)) {
          r26 = r17;
          r1 = r3;
        }
      }
      r6[4] = r26;
      r25 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r25 = void 0;
        r1 = r3;
        if (!(r3)) {
          r25 = r17;
          r1 = r3;
        }
      }
      r6[5] = r25;
      r24 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r24 = void 0;
        r1 = r3;
        if (!(r3)) {
          r24 = r17;
          r1 = r3;
        }
      }
      r6[6] = r24;
      r23 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r17;
          r1 = r3;
        }
      }
      r6[7] = r23;
      r22 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r17;
          r1 = r3;
        }
      }
      r6[8] = r22;
      r21 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r17;
          r1 = r3;
        }
      }
      r6[9] = r21;
      r20 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r17;
          r1 = r3;
        }
      }
      r6[10] = r20;
      r19 = void 0;
      if (!(r1)) {
        r17 = r31;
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
      r6[11] = r19;
      r18 = void 0;
      if (!(r1)) {
        r17 = r31;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r32 = r16;
        r3 = r32 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r17;
          r1 = r3;
        }
      }
      r6[12] = r18;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r31 = step.value; } else { r16 = r31 = void 0; };
        r32 = r16;
        r3 = r32 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r31;
          r1 = r3;
        }
      }
      r6[13] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r6 = make36836(r6);
      r16 = [];
      r16[0] = r30;
      r16[1] = r29;
      r16[2] = r28;
      r16[3] = r27;
      r16[4] = r26;
      r16[5] = r25;
      r16[6] = r24;
      r16[7] = r23;
      r16[8] = r22;
      r16[9] = r21;
      r16[10] = r20;
      r16[11] = r19;
      r16[12] = r18;
      r16[13] = r17;
      r6.__closure = r16;
      r0 = 5999764855048.0;
      r6.__workletHash = r0;
      r6.__initData = r15;
      r7 = Reflect.apply(r7, r14, [r6]);
      r6 = r7.onFinalize;
      r14 = r8[14];
      r8 = [];
      r8[0] = r14;
      r8[1] = r4;
      r8[2] = r13;
      r8[3] = r12;
      r8[4] = r11;
      r11 = r9[4];
      r11 = Reflect.apply(r10, r2, [r11]);
      r11 = r11.withSpring;
      r8[5] = r11;
      r9 = r9[6];
      r9 = Reflect.apply(r10, r2, [r9]);
      r9 = r9.SPRING;
      r8[6] = r9;
      r8[7] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
      r5[5] = r2;
      r5[6] = r2;
      r17 = r8;
      r9 = H.begin(r17);
      r8 = r17;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r4 = r8 === r2;
      r8 = void 0;
      if (!(r4)) {
        r8 = r10;
      }
      r16 = void 0;
      if (!(r4)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r1 = r11 === r2;
        r16 = void 0;
        r4 = r1;
        if (!(r1)) {
          r16 = r10;
          r4 = r1;
        }
      }
      r5[0] = r16;
      r15 = void 0;
      if (!(r4)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r1 = r11 === r2;
        r15 = void 0;
        r4 = r1;
        if (!(r1)) {
          r15 = r10;
          r4 = r1;
        }
      }
      r5[1] = r15;
      r14 = void 0;
      if (!(r4)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r1 = r11 === r2;
        r14 = void 0;
        r4 = r1;
        if (!(r1)) {
          r14 = r10;
          r4 = r1;
        }
      }
      r5[2] = r14;
      r13 = void 0;
      if (!(r4)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r1 = r11 === r2;
        r13 = void 0;
        r4 = r1;
        if (!(r1)) {
          r13 = r10;
          r4 = r1;
        }
      }
      r5[3] = r13;
      r12 = void 0;
      if (!(r4)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r1 = r11 === r2;
        r12 = void 0;
        r4 = r1;
        if (!(r1)) {
          r12 = r10;
          r4 = r1;
        }
      }
      r5[4] = r12;
      r11 = void 0;
      if (!(r4)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r18 = r9;
        r1 = r18 === r2;
        r11 = void 0;
        r4 = r1;
        if (!(r1)) {
          r11 = r10;
          r4 = r1;
        }
      }
      r5[5] = r11;
      r10 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
        r18 = r9;
        r1 = r18 === r2;
        r10 = void 0;
        r4 = r1;
        if (!(r1)) {
          r10 = r17;
          r4 = r1;
        }
      }
      r5[6] = r10;
      if (!(r4)) {
        H.close(r9, false);
      }
      r5 = make36837(r5);
      r9 = [];
      r9[0] = r16;
      r9[1] = r15;
      r9[2] = r14;
      r9[3] = r13;
      r9[4] = r12;
      r9[5] = r11;
      r9[6] = r10;
      r5.__closure = r9;
      r0 = 13580489851422.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F36834 · useEdgeBackGestureTs1
  function make36834(env) {
    return H.capture(function useEdgeBackGestureTs1() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[0];
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r3 = r2[1];
      r0 = 1;
      r3.value = r0;
      r3 = r2[2];
      r0 = 0;
      r3.value = r0;
      r3 = r2[3];
      r3.value = r0;
      r3 = r2[4];
      r3.value = r0;
      r3 = r2[5];
      r3.value = r0;
      r3 = r2[6];
      r2 = r2[7];
      r3.value = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36835 · useEdgeBackGestureTs2
  function make36835(env) {
    return H.capture(function useEdgeBackGestureTs2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = r4[0];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = arg1;
      r5 = r2.translationX;
      r3 = 0;
      r1 = r5 > r3;
      r7 = 0;
      if (r1) {
        r7 = r2.translationX;
      }
      r2 = r4[1];
      r2.value = r7;
      r2 = r4[2];
      r4 = r4[3];
      r1 = r4 > r3;
      r3 = 0;
      if (r1) {
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.min;
        r4 = r7 / r4;
        r0 = 1;
        r3 = Reflect.apply(r5, r6, [r0, r4]);
      }
      r2.value = r3;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36836 · useEdgeBackGestureTs4
  function make36836(env) {
    return H.capture(function useEdgeBackGestureTs4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = arg2;
            if (r6) { block = 89; continue; }
            r6 = r5[4];
            if (!r6) { block = 85; continue; }
            r6 = r5[5];
            r0 = 1;
            r6.value = r0;
            r9 = r5[0];
            r8 = r5[1];
            r6 = r5[2];
            r7 = r6.page;
            r0 = 0;
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r0, r7]);
            r9.value = r7;
            r7 = r5[3];
            r6 = r6.page;
            r6 = Reflect.apply(r8, r2, [r0, r6]);
            r7.value = r6;
          case 85:
            r2 = void 0;
            return r2;
          case 89:
            r6 = arg1;
            r8 = r6.translationX;
            r7 = r5[6];
            r3 = r8 >= r7;
            r8 = r6.translationX;
            r7 = r5[7];
            r2 = r8 >= r7;
            if (!r2) { block = 137; continue; }
            r7 = r6.velocityX;
            r6 = r5[8];
            r2 = r7 >= r6;
          case 137:
            r6 = r5[4];
            if (r6) { block = 173; continue; }
            if (r3) { block = 150; continue; }
            if (!r2) { block = 169; continue; }
          case 150:
            r7 = r5[9];
            r6 = r5[10];
            r4 = void 0;
            r6 = Reflect.apply(r7, r4, [r6]);
            r6 = Reflect.apply(r6, r4, []);
          case 169:
            r4 = void 0;
            return r4;
          case 173:
            r6 = r5[5];
            r0 = 1;
            r6.value = r0;
            if (r3) { block = 253; continue; }
            if (r2) { block = 253; continue; }
            r9 = r5[0];
            r8 = r5[1];
            r6 = r5[2];
            r7 = r6.page;
            r1 = 0;
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r1, r7]);
            r9.value = r7;
            r7 = r5[3];
            r6 = r6.page;
            r6 = Reflect.apply(r8, r2, [r1, r6]);
            r7.value = r6;
            block = 510; continue;
          case 253:
            r6 = r5[3];
            r6.value = r0;
            r6 = r5[0];
            r9 = r5[1];
            r7 = r5[11];
            r0 = 0;
            r2 = r7 > r0;
            r8 = 480;
            if (!r2) { block = 293; continue; }
            r8 = r7;
          case 293:
            r7 = r5[2];
            r7 = r7.page;
            r11 = r5[12];
            r10 = [];
            r10[0] = r11;
            r11 = r5[9];
            r10[1] = r11;
            r5 = r5[13];
            r10[2] = r5;
            r5 = H.scope(null);
            r2 = void 0;
            r5[0] = r2;
            r5[1] = r2;
            r14 = r10;
            r11 = H.begin(r14);
            r10 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r10 = r11;
            r3 = r10 === r2;
            r10 = void 0;
            if (r3) { block = 375; continue; }
            r10 = r12;
          case 375:
            r13 = void 0;
            if (r3) { block = 408; continue; }
            r12 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r2;
            r13 = void 0;
            r3 = r4;
            if (r4) { block = 408; continue; }
            r13 = r12;
            r3 = r4;
          case 408:
            r5[0] = r13;
            r12 = void 0;
            if (r3) { block = 442; continue; }
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r15 = r11;
            r4 = r15 === r2;
            r12 = void 0;
            r3 = r4;
            if (r4) { block = 442; continue; }
            r12 = r14;
            r3 = r4;
          case 442:
            r5[1] = r12;
            if (r3) { block = 452; continue; }
            H.close(r11, false);
          case 452:
            r5 = make38934(r5);
            r11 = [];
            r11[0] = r13;
            r11[1] = r12;
            r5.__closure = r11;
            r0 = 1473300765990.0;
            r5.__workletHash = r0;
            r5.__initData = r10;
            r5 = Reflect.apply(r9, r2, [r8, r7, r5]);
            r6.value = r5;
          case 510:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F36837 · useEdgeBackGestureTs5
  function make36837(env) {
    return H.capture(function useEdgeBackGestureTs5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = r4[0];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = r4[1];
      r3 = r2.value;
      r0 = 1;
      if (!(!(r3 === r0))) {
        r3 = r4[2];
        r3 = r3.value;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r7 = r4[3];
          r5 = r4[4];
          r3 = r4[5];
          r6 = r3.page;
          r1 = void 0;
          r6 = Reflect.apply(r5, r1, [r0, r6]);
          r7.value = r6;
          r4 = r4[6];
          r3 = r3.page;
          r3 = Reflect.apply(r5, r1, [r0, r3]);
          r4.value = r3;
        }
      }
      r0 = 0;
      r2.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F38934 · useEdgeBackGestureTs3
  function make38934(env) {
    return H.capture(function useEdgeBackGestureTs3(arg1) {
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

  return make1833(void 0);
};
