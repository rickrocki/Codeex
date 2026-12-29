// Metro 2667 · useChatDockRows
module.exports = function(H) {
  // F2668
  function make2668(env) {
    return H.capture(function module2667(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COMPOSER_MASK_OVERSCAN = void 0;
      exports.FLOAT_BUTTON_GAP = void 0;
      exports.noteQueueDockSpace = make17866(scope);
      exports.queueDockSpaceOf = make17867(scope);
      exports.useChatDockRows = make17868(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const global_WeakMap = H.globalValue("WeakMap");
      const value4 = Reflect.construct(global_WeakMap, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      scope[4] = 8;
      scope[5] = 0;
      scope[6] = 180;
      const get_PixelRatio = imported2.PixelRatio;
      const get_get = get_PixelRatio.get;
      const value6 = Reflect.apply(get_get, get_PixelRatio, []);
      scope[7] = value6;
      exports.FLOAT_BUTTON_GAP = 8;
      scope[8] = 8;
      scope[9] = 42;
      scope[10] = 16;
      scope[11] = 1000;
      const get_55 = 0.55;
      scope[12] = get_55;
      exports.COMPOSER_MASK_OVERSCAN = 1200;
      const value7 = {code: "(function useChatDockRowsTs1(){let[ds,composerMaskFootTop,composerMaskTop]=this.__closure;const height_0=Math.min(ds.composerCardRadius,Math.max(0,composerMaskFootTop.value-composerMaskTop.value));return{top:composerMaskFootTop.value-height_0,height:height_0};})"};
      scope[13] = value7;
      const value8 = {code: "(function useChatDockRowsTs2(){let[composerMaskFootTop]=this.__closure;return{top:composerMaskFootTop.value};})"};
      scope[14] = value8;
      const value9 = {code: "(function useChatDockRowsTs3(finished){let[runOnJS,measureDock]=this.__closure;if(finished)runOnJS(measureDock)();})"};
      scope[15] = value9;
      const value10 = {code: "(function useChatDockRowsTs4(finished_0){let[runOnJS,onRowsSettled,show_0]=this.__closure;if(finished_0)runOnJS(onRowsSettled)(show_0);})"};
      scope[16] = value10;
      const value11 = {code: "(function useChatDockRowsTs5(){let[rowsHeightAnim,rowsProgress]=this.__closure;return{height:rowsHeightAnim.value*rowsProgress.value};})"};
      scope[17] = value11;
      const value12 = {code: "(function useChatDockRowsTs6(){let[rowsContentHeight]=this.__closure;return{opacity:rowsContentHeight>0?1:0};})"};
      scope[18] = value12;
      const value13 = {code: "(function useChatDockRowsTs7(){let[dockBaseAnim,rowsHeightAnim,rowsProgress]=this.__closure;return{transform:[{translateY:dockBaseAnim.value-rowsHeightAnim.value*rowsProgress.value}]};})"};
      scope[19] = value13;
      const value14 = {code: "(function useChatDockRowsTs8(){let[dockBaseAnim,rowsHeightAnim,rowsProgress,toggleLift]=this.__closure;return{transform:[{translateY:dockBaseAnim.value-rowsHeightAnim.value*rowsProgress.value-toggleLift.value}]};})"};
      scope[20] = value14;
      return void 0;
    }, env);
  }

  // F17866 · noteQueueDockSpace
  function make17866(env) {
    return H.capture(function noteQueueDockSpace(arg1, arg2) {
      const value = env[3];
      const get_set = value.set;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value2 = Reflect.apply(get_max, global_Math, [0, arg2]);
      Reflect.apply(get_set, value, [arg1, value2]);
      return void 0;
    }, env);
  }

  // F17867 · queueDockSpaceOf
  function make17867(env) {
    return H.capture(function queueDockSpaceOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = 0;
      if (r5) {
        r3 = env;
        r4 = r3[3];
        r3 = r4.get;
        r3 = Reflect.apply(r3, r4, [r5]);
        r1 = null;
        if (!(!(r3 == r1))) {
          r3 = 0;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F17868 · useChatDockRows
  function make17868(env) {
    return H.capture(function useChatDockRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, step;
      r41 = env;
      r11 = H.scope(env);
      r7 = arg1;
      r17 = r7.takeoverKind;
      r11[0] = r17;
      r49 = r7.reduceMotion;
      r11[1] = r49;
      r47 = r7.showBackToBottom;
      r8 = r7.content;
      r18 = r7.listAtBottom;
      r11[2] = r18;
      r10 = r7.windowHeight;
      r14 = r7.liftShared;
      r2 = void 0;
      r11[3] = r2;
      r11[4] = r2;
      r11[5] = r2;
      r11[6] = r2;
      r11[7] = r2;
      r11[8] = r2;
      r11[9] = r2;
      r11[10] = r2;
      r11[11] = r2;
      r11[12] = r2;
      r11[13] = r2;
      r11[14] = r2;
      r11[15] = r2;
      r11[16] = r2;
      r11[17] = r2;
      r11[18] = r2;
      r11[19] = r2;
      r11[20] = r2;
      r11[21] = r2;
      r11[22] = r2;
      r11[23] = r2;
      r11[24] = r2;
      r11[25] = r2;
      r11[26] = r2;
      r11[27] = r2;
      r11[28] = r2;
      r11[29] = r2;
      r11[30] = r2;
      r11[31] = r2;
      r11[32] = r2;
      r11[33] = r2;
      r11[34] = r2;
      r11[35] = r2;
      r11[36] = r2;
      r11[37] = r2;
      r11[38] = r2;
      r11[39] = r2;
      r11[40] = r2;
      r11[41] = r2;
      r11[42] = r2;
      r11[43] = r2;
      r11[44] = r2;
      r11[45] = r2;
      r11[46] = r2;
      r11[47] = r2;
      r45 = r41[0];
      r12 = r41[1];
      r7 = r12[2];
      r7 = Reflect.apply(r45, r2, [r7]);
      r7 = r7.useSharedValue;
      r0 = 0;
      r33 = Reflect.apply(r7, r2, [r0]);
      r11[3] = r33;
      r15 = r41[2];
      r7 = r15.useState;
      r9 = Reflect.apply(r7, r2, [r0]);
      r16 = r9;
      r7 = H.begin(r16);
      r9 = r16;
      step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
      r9 = r7;
      r3 = r9 === r2;
      r9 = void 0;
      if (!(r3)) {
        r9 = r13;
      }
      r13 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
        r19 = r7;
        r4 = r19 === r2;
        r13 = void 0;
        r3 = r4;
        if (!(r4)) {
          r13 = r16;
          r3 = r4;
        }
      }
      r11[4] = r13;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r15.useRef;
      r7 = Reflect.apply(r7, r2, [r0]);
      r11[5] = r7;
      r16 = r15.useCallback;
      r13 = [];
      r13[0] = r33;
      r7 = make28288(r11);
      r32 = Reflect.apply(r16, r2, [r7, r13]);
      r7 = r12[4];
      r7 = Reflect.apply(r45, r2, [r7]);
      r13 = r7.useKeyboardDock;
      r7 = {coveredBottom: null, listAtBottom: null, liftShared: null};
      r7.coveredBottom = r33;
      r7.listAtBottom = r18;
      r7.liftShared = r14;
      r7 = Reflect.apply(r13, r2, [r7]);
      r40 = r7.keyboardOffset;
      r39 = r7.floatingAnchorAnimatedStyle;
      r38 = r7.statsKeyboardStyle;
      r37 = r7.listKeyboardShiftStyle;
      r36 = r7.composerWallpaperStyle;
      r35 = r7.dismissKeyboard;
      r34 = r7.anchorBottomInset;
      r31 = r7.keyboardClaimed;
      r7 = r12[2];
      r7 = Reflect.apply(r45, r2, [r7]);
      r7 = r7.useSharedValue;
      r16 = Reflect.apply(r7, r2, [r0]);
      r11[6] = r16;
      r7 = r12[2];
      r7 = Reflect.apply(r45, r2, [r7]);
      r7 = r7.useSharedValue;
      r14 = Reflect.apply(r7, r2, [r0]);
      r11[7] = r14;
      r7 = r15.useRef;
      r7 = Reflect.apply(r7, r2, [r0]);
      r11[8] = r7;
      r7 = r15.useRef;
      r52 = Reflect.apply(r7, r2, [r0]);
      r11[9] = r52;
      r7 = r15.useRef;
      r44 = Reflect.apply(r7, r2, [r0]);
      r11[10] = r44;
      r7 = r15.useRef;
      r7 = Reflect.apply(r7, r2, [r0]);
      r11[11] = r7;
      r7 = r15.useRef;
      r7 = Reflect.apply(r7, r2, [r0]);
      r11[12] = r7;
      r7 = r15.useState;
      r13 = Reflect.apply(r7, r2, [r0]);
      r19 = r13;
      r7 = H.begin(r19);
      r13 = r19;
      step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
      r20 = r7;
      r3 = r20 === r2;
      r28 = void 0;
      if (!(r3)) {
        r28 = r13;
      }
      r13 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r19 = step.value; } else { r7 = r19 = void 0; };
        r20 = r7;
        r4 = r20 === r2;
        r13 = void 0;
        r3 = r4;
        if (!(r4)) {
          r13 = r19;
          r3 = r4;
        }
      }
      r11[13] = r13;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r15.useState;
      r13 = Reflect.apply(r7, r2, [r0]);
      r19 = r13;
      r7 = H.begin(r19);
      r13 = r19;
      step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
      r20 = r7;
      r3 = r20 === r2;
      r27 = void 0;
      if (!(r3)) {
        r27 = r13;
      }
      r13 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r19 = step.value; } else { r7 = r19 = void 0; };
        r20 = r7;
        r4 = r20 === r2;
        r13 = void 0;
        r3 = r4;
        if (!(r4)) {
          r13 = r19;
          r3 = r4;
        }
      }
      r11[14] = r13;
      if (!(r3)) {
        H.close(r7, false);
      }
      r19 = r15.useCallback;
      r13 = [];
      r7 = make28289(r11);
      r19 = Reflect.apply(r19, r2, [r7, r13]);
      r11[15] = r19;
      r7 = r15.useRef;
      r3 = false;
      r7 = Reflect.apply(r7, r2, [r3]);
      r11[16] = r7;
      r4 = null;
      r5 = r17 !== r4;
      r7.current = r5;
      r21 = r15.useCallback;
      r20 = [];
      r20[0] = r16;
      r20[1] = r14;
      r13 = make28290(r11);
      r13 = Reflect.apply(r21, r2, [r13, r20]);
      r11[17] = r13;
      r22 = r15.useCallback;
      r21 = [];
      r21[0] = r13;
      r20 = make28291(r11);
      r26 = Reflect.apply(r22, r2, [r20, r21]);
      r22 = r15.useCallback;
      r21 = [];
      r21[0] = r13;
      r21[1] = r19;
      r20 = make28292(r11);
      r25 = Reflect.apply(r22, r2, [r20, r21]);
      r21 = r15.useCallback;
      r20 = [];
      r20[0] = r19;
      r19 = make28293(r11);
      r24 = Reflect.apply(r21, r2, [r19, r20]);
      r19 = r15.useState;
      r20 = Reflect.apply(r19, r2, [r0]);
      r22 = r20;
      r19 = H.begin(r22);
      r20 = r22;
      step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
      r20 = r19;
      r5 = r20 === r2;
      r20 = void 0;
      if (!(r5)) {
        r20 = r21;
      }
      r21 = void 0;
      if (!(r5)) {
        step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
        r23 = r19;
        r6 = r23 === r2;
        r21 = void 0;
        r5 = r6;
        if (!(r6)) {
          r21 = r22;
          r5 = r6;
        }
      }
      r11[18] = r21;
      if (!(r5)) {
        H.close(r19, false);
      }
      r19 = r15.useRef;
      r19 = Reflect.apply(r19, r2, [r20]);
      r11[19] = r19;
      r19.current = r20;
      r20 = r15.useCallback;
      r19 = [];
      r19[0] = r18;
      r18 = make28294(r11);
      r23 = Reflect.apply(r20, r2, [r18, r19]);
      r18 = r12[2];
      r18 = Reflect.apply(r45, r2, [r18]);
      r18 = r18.useAnimatedStyle;
      r20 = r41[13];
      r19 = [];
      r19[0] = r20;
      r20 = r12[5];
      r20 = Reflect.apply(r45, r2, [r20]);
      r20 = r20.ds;
      r19[1] = r20;
      r19[2] = r14;
      r19[3] = r16;
      r16 = H.scope(null);
      r16[0] = r2;
      r16[1] = r2;
      r16[2] = r2;
      r30 = r19;
      r20 = H.begin(r30);
      r19 = r30;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r19 = r20;
      r5 = r19 === r2;
      r19 = void 0;
      if (!(r5)) {
        r19 = r21;
      }
      r29 = void 0;
      if (!(r5)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r6 = r22 === r2;
        r29 = void 0;
        r5 = r6;
        if (!(r6)) {
          r29 = r21;
          r5 = r6;
        }
      }
      r16[0] = r29;
      r22 = void 0;
      if (!(r5)) {
        r21 = r30;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r42 = r20;
        r6 = r42 === r2;
        r22 = void 0;
        r5 = r6;
        if (!(r6)) {
          r22 = r21;
          r5 = r6;
        }
      }
      r16[1] = r22;
      r21 = void 0;
      if (!(r5)) {
        step = H.next(r20); if (step) { r30 = step.value; } else { r20 = r30 = void 0; };
        r42 = r20;
        r6 = r42 === r2;
        r21 = void 0;
        r5 = r6;
        if (!(r6)) {
          r21 = r30;
          r5 = r6;
        }
      }
      r16[2] = r21;
      if (!(r5)) {
        H.close(r20, false);
      }
      r16 = make34747(r16);
      r20 = [];
      r20[0] = r29;
      r20[1] = r22;
      r20[2] = r21;
      r16.__closure = r20;
      r1 = 5135716403790.0;
      r16.__workletHash = r1;
      r16.__initData = r19;
      r30 = Reflect.apply(r18, r2, [r16]);
      r16 = r12[2];
      r16 = Reflect.apply(r45, r2, [r16]);
      r16 = r16.useAnimatedStyle;
      r19 = r41[14];
      r18 = [];
      r18[0] = r19;
      r18[1] = r14;
      r14 = H.scope(null);
      r14[0] = r2;
      r21 = r18;
      r19 = H.begin(r21);
      r18 = r21;
      step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
      r18 = r19;
      r5 = r18 === r2;
      r18 = void 0;
      if (!(r5)) {
        r18 = r20;
      }
      r20 = void 0;
      if (!(r5)) {
        step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
        r22 = r19;
        r6 = r22 === r2;
        r20 = void 0;
        r5 = r6;
        if (!(r6)) {
          r20 = r21;
          r5 = r6;
        }
      }
      r14[0] = r20;
      if (!(r5)) {
        H.close(r19, false);
      }
      r14 = make34748(r14);
      r19 = [];
      r19[0] = r20;
      r14.__closure = r19;
      r1 = 893438752214.0;
      r14.__workletHash = r1;
      r14.__initData = r18;
      r29 = Reflect.apply(r16, r2, [r14]);
      r16 = r15.useEffect;
      r14 = [];
      r14[0] = r17;
      r14[1] = r13;
      r13 = make28295(r11);
      r13 = Reflect.apply(r16, r2, [r13, r14]);
      r13 = r12[6];
      r13 = Reflect.apply(r45, r2, [r13]);
      r13 = r13.useDockRowsVisible;
      r51 = Reflect.apply(r13, r2, []);
      r11[20] = r51;
      r14 = r15.useRef;
      r13 = r41[5];
      r13 = Reflect.apply(r14, r2, [r13]);
      r21 = r13.current;
      r13 = r12[7];
      r13 = Reflect.apply(r45, r2, [r13]);
      r13 = r13.useSettledMeasured;
      r13 = Reflect.apply(r13, r2, [r21]);
      r20 = r13.value;
      r16 = r13.report;
      r11[21] = r16;
      r13 = r15.useRef;
      r19 = Reflect.apply(r13, r2, [r4]);
      r11[22] = r19;
      r13 = r15.useRef;
      r13 = Reflect.apply(r13, r2, [r3]);
      r11[23] = r13;
      r13 = r15.useRef;
      r13 = Reflect.apply(r13, r2, [r21]);
      r11[24] = r13;
      r13 = r15.useState;
      r14 = Reflect.apply(r13, r2, [r51]);
      r17 = r14;
      r13 = H.begin(r17);
      r14 = r17;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r18 = r13;
      r4 = r18 === r2;
      r50 = void 0;
      if (!(r4)) {
        r50 = r14;
      }
      r11[25] = r50;
      r14 = void 0;
      if (!(r4)) {
        step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
        r18 = r13;
        r5 = r18 === r2;
        r14 = void 0;
        r4 = r5;
        if (!(r5)) {
          r14 = r17;
          r4 = r5;
        }
      }
      r11[26] = r14;
      if (!(r4)) {
        H.close(r13, false);
      }
      r13 = r15.useState;
      r13 = Reflect.apply(r13, r2, [r0]);
      r18 = r13;
      r14 = H.begin(r18);
      r13 = r18;
      step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
      r13 = r14;
      r4 = r13 === r2;
      r13 = void 0;
      if (!(r4)) {
        r13 = r17;
      }
      r11[27] = r13;
      r17 = void 0;
      if (!(r4)) {
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r22 = r14;
        r5 = r22 === r2;
        r17 = void 0;
        r4 = r5;
        if (!(r5)) {
          r17 = r18;
          r4 = r5;
        }
      }
      r11[28] = r17;
      if (!(r4)) {
        H.close(r14, false);
      }
      r14 = r12[3];
      r14 = Reflect.apply(r45, r2, [r14]);
      r14 = r14.snapToPixel;
      r4 = r41[12];
      r1 = r10 * r4;
      r10 = r41[7];
      r14 = Reflect.apply(r14, r2, [r1, r10]);
      r17 = r15.useState;
      r18 = Reflect.apply(r17, r2, [r0]);
      r42 = r18;
      r17 = H.begin(r42);
      r18 = r42;
      step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
      r22 = r17;
      r4 = r22 === r2;
      r22 = void 0;
      if (!(r4)) {
        r22 = r18;
      }
      r18 = void 0;
      if (!(r4)) {
        step = H.next(r17); if (step) { r42 = step.value; } else { r17 = r42 = void 0; };
        r43 = r17;
        r5 = r43 === r2;
        r18 = void 0;
        r4 = r5;
        if (!(r5)) {
          r18 = r42;
          r4 = r5;
        }
      }
      r11[29] = r18;
      if (!(r4)) {
        H.close(r17, false);
      }
      r17 = r12[2];
      r17 = Reflect.apply(r45, r2, [r17]);
      r17 = r17.useSharedValue;
      r42 = Reflect.apply(r17, r2, [r0]);
      r11[30] = r42;
      r17 = r12[2];
      r17 = Reflect.apply(r45, r2, [r17]);
      r17 = r17.useSharedValue;
      r43 = Reflect.apply(r17, r2, [r0]);
      r11[31] = r43;
      r17 = r51;
      if (!(r17)) {
        r17 = r50;
      }
      r18 = r15.useRef;
      r18 = Reflect.apply(r18, r2, [r3]);
      r11[32] = r18;
      r18 = r15.useRef;
      r18 = Reflect.apply(r18, r2, [r3]);
      r11[33] = r18;
      r18 = r15.useRef;
      r18 = Reflect.apply(r18, r2, [r0]);
      r11[34] = r18;
      r18 = r15.useRef;
      r18 = Reflect.apply(r18, r2, [r0]);
      r11[35] = r18;
      r18 = r15.useRef;
      r18 = Reflect.apply(r18, r2, [r51]);
      r11[36] = r18;
      r18.current = r51;
      r18 = r15.useRef;
      r48 = Reflect.apply(r18, r2, [r21]);
      r11[37] = r48;
      r46 = r15.useCallback;
      r21 = [];
      r21[0] = r16;
      r18 = make28296(r11);
      r18 = Reflect.apply(r46, r2, [r18, r21]);
      r11[38] = r18;
      r53 = r15.useCallback;
      r46 = [];
      r46[0] = r18;
      r21 = make28297(r11);
      r46 = Reflect.apply(r53, r2, [r21, r46]);
      r11[39] = r46;
      r54 = r15.useEffect;
      r53 = [];
      r53[0] = r49;
      r53[1] = r13;
      r53[2] = r43;
      r53[3] = r42;
      r53[4] = r46;
      r21 = make28298(r11);
      r21 = Reflect.apply(r54, r2, [r21, r53]);
      if (!(r17)) {
        r21 = globalThis;
        r54 = H.globalValue("Math");
        r53 = r54.max;
        r21 = r20 - r22;
        r21 = Reflect.apply(r53, r54, [r0, r21]);
      } else {
        r21 = r48.current;
      }
      r11[40] = r21;
      r53 = r7.current;
      r48 = 0;
      if (!(r53)) {
        r48 = r52.current;
      }
      r52 = r7.current;
      r7 = 0;
      if (!(r52)) {
        r7 = r44.current;
      }
      r3 = r7 > r0;
      r44 = 0;
      if (r3) {
        r7 = r48 + r7;
        r44 = r7 + r9;
      }
      r7 = globalThis;
      r9 = H.globalValue("Math");
      r7 = r9.max;
      r48 = Reflect.apply(r7, r9, [r21, r44]);
      r7 = r12[2];
      r7 = Reflect.apply(r45, r2, [r7]);
      r7 = r7.useSharedValue;
      r3 = r41[8];
      r9 = r21 + r3;
      r1 = -r9;
      r44 = Reflect.apply(r7, r2, [r1]);
      r11[41] = r44;
      r7 = r15.useRef;
      r3 = r21 > r0;
      r7 = Reflect.apply(r7, r2, [r3]);
      r11[42] = r7;
      r52 = r15.useEffect;
      r9 = [];
      r9[0] = r21;
      r9[1] = r49;
      r9[2] = r44;
      r7 = make28299(r11);
      r7 = Reflect.apply(r52, r2, [r7, r9]);
      r7 = r12[3];
      r7 = Reflect.apply(r45, r2, [r7]);
      r9 = r7.snapToPixel;
      if (!(r48 > r0)) {
        r7 = r41[6];
      } else {
        r3 = r41[4];
        r7 = r48 + r3;
      }
      r7 = r7 + r22;
      r7 = r7 + r34;
      r22 = Reflect.apply(r9, r2, [r7, r10]);
      r7 = r12[10];
      r7 = Reflect.apply(r45, r2, [r7]);
      r7 = r7.dockRowsHaveAny;
      r8 = Reflect.apply(r7, r2, [r8]);
      r7 = r12[11];
      r7 = Reflect.apply(r45, r2, [r7]);
      r7 = r7.useDelayedFlag;
      r3 = r41[11];
      r7 = Reflect.apply(r7, r2, [r8, r3]);
      r10 = r20 > r0;
      if (r10) {
        r10 = r7;
      }
      r11[43] = r10;
      r7 = r12[12];
      r7 = Reflect.apply(r45, r2, [r7]);
      r8 = r7.useSpringPresence;
      r7 = {fromY: 4};
      r9 = Reflect.apply(r8, r2, [r10, r7]);
      r7 = r12[12];
      r7 = Reflect.apply(r45, r2, [r7]);
      r8 = r7.useSpringPresence;
      r7 = {fromY: 4};
      r8 = Reflect.apply(r8, r2, [r47, r7]);
      r7 = r12[2];
      r7 = Reflect.apply(r45, r2, [r7]);
      r7 = r7.useSharedValue;
      r7 = Reflect.apply(r7, r2, [r0]);
      r11[44] = r7;
      r52 = r15.useEffect;
      r48 = [];
      r48[0] = r10;
      r48[1] = r49;
      r48[2] = r7;
      r47 = make28300(r11);
      r47 = Reflect.apply(r52, r2, [r47, r48]);
      r48 = r15.useCallback;
      r47 = [];
      r47[0] = r16;
      r47[1] = r46;
      r46 = make28301(r11);
      r46 = Reflect.apply(r48, r2, [r46, r47]);
      r11[45] = r46;
      r48 = r15.useCallback;
      r47 = [];
      r47[0] = r46;
      r47[1] = r42;
      r47[2] = r16;
      r46 = make28302(r11);
      r48 = Reflect.apply(r48, r2, [r46, r47]);
      r11[46] = r48;
      r46 = r15.useRef;
      r46 = Reflect.apply(r46, r2, [r48]);
      r11[47] = r46;
      r46.current = r48;
      r52 = r15.useEffect;
      r47 = [];
      r47[0] = r51;
      r46 = make28303(r11);
      r46 = Reflect.apply(r52, r2, [r46, r47]);
      r47 = r15.useEffect;
      r46 = [];
      r46[0] = r51;
      r46[1] = r50;
      r46[2] = r13;
      r46[3] = r49;
      r46[4] = r48;
      r46[5] = r16;
      r16 = make28304(r11);
      r16 = Reflect.apply(r47, r2, [r16, r46]);
      r16 = r15.useCallback;
      r15 = [];
      r11 = make28305(r11);
      r11 = Reflect.apply(r16, r2, [r11, r15]);
      r15 = r12[2];
      r15 = Reflect.apply(r45, r2, [r15]);
      r16 = r15.useAnimatedStyle;
      r15 = r41[17];
      r46 = [];
      r46[0] = r15;
      r46[1] = r43;
      r46[2] = r42;
      r15 = H.scope(null);
      r15[0] = r2;
      r15[1] = r2;
      r50 = r46;
      r47 = H.begin(r50);
      r46 = r50;
      step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
      r46 = r47;
      r3 = r46 === r2;
      r46 = void 0;
      if (!(r3)) {
        r46 = r48;
      }
      r49 = void 0;
      if (!(r3)) {
        r48 = r50;
        step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
        r51 = r47;
        r4 = r51 === r2;
        r49 = void 0;
        r3 = r4;
        if (!(r4)) {
          r49 = r48;
          r3 = r4;
        }
      }
      r15[0] = r49;
      r48 = void 0;
      if (!(r3)) {
        step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
        r51 = r47;
        r4 = r51 === r2;
        r48 = void 0;
        r3 = r4;
        if (!(r4)) {
          r48 = r50;
          r3 = r4;
        }
      }
      r15[1] = r48;
      if (!(r3)) {
        H.close(r47, false);
      }
      r15 = make34751(r15);
      r47 = [];
      r47[0] = r49;
      r47[1] = r48;
      r15.__closure = r47;
      r0 = 1319418313990.0;
      r15.__workletHash = r0;
      r15.__initData = r46;
      r16 = Reflect.apply(r16, r2, [r15]);
      r15 = r12[2];
      r15 = Reflect.apply(r45, r2, [r15]);
      r15 = r15.useAnimatedStyle;
      r47 = r41[18];
      r46 = [];
      r46[0] = r47;
      r46[1] = r13;
      r13 = H.scope(null);
      r13[0] = r2;
      r49 = r46;
      r47 = H.begin(r49);
      r46 = r49;
      step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
      r46 = r47;
      r3 = r46 === r2;
      r46 = void 0;
      if (!(r3)) {
        r46 = r48;
      }
      r48 = void 0;
      if (!(r3)) {
        step = H.next(r47); if (step) { r49 = step.value; } else { r47 = r49 = void 0; };
        r50 = r47;
        r4 = r50 === r2;
        r48 = void 0;
        r3 = r4;
        if (!(r4)) {
          r48 = r49;
          r3 = r4;
        }
      }
      r13[0] = r48;
      if (!(r3)) {
        H.close(r47, false);
      }
      r13 = make34752(r13);
      r47 = [];
      r47[0] = r48;
      r13.__closure = r47;
      r0 = 15579315984815.0;
      r13.__workletHash = r0;
      r13.__initData = r46;
      r15 = Reflect.apply(r15, r2, [r13]);
      r13 = r12[2];
      r13 = Reflect.apply(r45, r2, [r13]);
      r46 = r13.useAnimatedStyle;
      r13 = r41[19];
      r47 = [];
      r47[0] = r13;
      r47[1] = r44;
      r47[2] = r43;
      r47[3] = r42;
      r13 = H.scope(null);
      r13[0] = r2;
      r13[1] = r2;
      r13[2] = r2;
      r52 = r47;
      r48 = H.begin(r52);
      r47 = r52;
      step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
      r47 = r48;
      r3 = r47 === r2;
      r47 = void 0;
      if (!(r3)) {
        r47 = r49;
      }
      r51 = void 0;
      if (!(r3)) {
        r49 = r52;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r4 = r50 === r2;
        r51 = void 0;
        r3 = r4;
        if (!(r4)) {
          r51 = r49;
          r3 = r4;
        }
      }
      r13[0] = r51;
      r50 = void 0;
      if (!(r3)) {
        r49 = r52;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r53 = r48;
        r4 = r53 === r2;
        r50 = void 0;
        r3 = r4;
        if (!(r4)) {
          r50 = r49;
          r3 = r4;
        }
      }
      r13[1] = r50;
      r49 = void 0;
      if (!(r3)) {
        step = H.next(r48); if (step) { r52 = step.value; } else { r48 = r52 = void 0; };
        r53 = r48;
        r4 = r53 === r2;
        r49 = void 0;
        r3 = r4;
        if (!(r4)) {
          r49 = r52;
          r3 = r4;
        }
      }
      r13[2] = r49;
      if (!(r3)) {
        H.close(r48, false);
      }
      r13 = make34753(r13);
      r48 = [];
      r48[0] = r51;
      r48[1] = r50;
      r48[2] = r49;
      r13.__closure = r48;
      r0 = 14538404791734.0;
      r13.__workletHash = r0;
      r13.__initData = r47;
      r13 = Reflect.apply(r46, r2, [r13]);
      r12 = r12[2];
      r12 = Reflect.apply(r45, r2, [r12]);
      r12 = r12.useAnimatedStyle;
      r45 = r41[20];
      r41 = [];
      r41[0] = r45;
      r41[1] = r44;
      r41[2] = r43;
      r41[3] = r42;
      r41[4] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r47 = r41;
      r42 = H.begin(r47);
      r41 = r47;
      step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
      r41 = r42;
      r3 = r41 === r2;
      r41 = void 0;
      if (!(r3)) {
        r41 = r43;
      }
      r46 = void 0;
      if (!(r3)) {
        r43 = r47;
        step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
        r44 = r42;
        r4 = r44 === r2;
        r46 = void 0;
        r3 = r4;
        if (!(r4)) {
          r46 = r43;
          r3 = r4;
        }
      }
      r7[0] = r46;
      r45 = void 0;
      if (!(r3)) {
        r43 = r47;
        step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
        r44 = r42;
        r4 = r44 === r2;
        r45 = void 0;
        r3 = r4;
        if (!(r4)) {
          r45 = r43;
          r3 = r4;
        }
      }
      r7[1] = r45;
      r44 = void 0;
      if (!(r3)) {
        r43 = r47;
        step = H.next(r42); if (step) { r43 = step.value; } else { r42 = r43 = void 0; };
        r48 = r42;
        r4 = r48 === r2;
        r44 = void 0;
        r3 = r4;
        if (!(r4)) {
          r44 = r43;
          r3 = r4;
        }
      }
      r7[2] = r44;
      r43 = void 0;
      if (!(r3)) {
        step = H.next(r42); if (step) { r47 = step.value; } else { r42 = r47 = void 0; };
        r48 = r42;
        r4 = r48 === r2;
        r43 = void 0;
        r3 = r4;
        if (!(r4)) {
          r43 = r47;
          r3 = r4;
        }
      }
      r7[3] = r43;
      if (!(r3)) {
        H.close(r42, false);
      }
      r7 = make34754(r7);
      r42 = [];
      r42[0] = r46;
      r42[1] = r45;
      r42[2] = r44;
      r42[3] = r43;
      r7.__closure = r42;
      r0 = 1946093696605.0;
      r7.__workletHash = r0;
      r7.__initData = r41;
      r12 = Reflect.apply(r12, r2, [r7]);
      r7 = {keyboardOffset: null, floatingAnchorAnimatedStyle: null, statsKeyboardStyle: null, listKeyboardShiftStyle: null, composerWallpaperStyle: null, dismissComposerKeyboard: null, anchorBottomInset: null, belowCardHeight: null, reportBelowCardHeight: null, keyboardClaimed: null, composerCornerStyle: null, composerMaskFootStyle: null, cornerInset: null, cornerWidth: null, reportDockColumnHeight: null, reportComposerCardTop: null, reportMaskLayerWidth: null, reportQueueDockHeight: null, listBottomInset: null, dockBase: null, dockHeight: null, dockMeasureRef: null, commitDock: null, rowsAlive: null, rowsClipStyle: null, rowsFadeStyle: null, rowsMaxHeight: null, rowsButtonLiftStyle: null, backToBottomStyle: null, onRowsBlockLayout: null, dockRowsToggleShown: null, dockRowsTogglePresence: null, backToBottomPresence: null};
      r7.keyboardOffset = r40;
      r7.floatingAnchorAnimatedStyle = r39;
      r7.statsKeyboardStyle = r38;
      r7.listKeyboardShiftStyle = r37;
      r7.composerWallpaperStyle = r36;
      r7.dismissComposerKeyboard = r35;
      r7.anchorBottomInset = r34;
      r7.belowCardHeight = r33;
      r7.reportBelowCardHeight = r32;
      r7.keyboardClaimed = r31;
      r7.composerCornerStyle = r30;
      r7.composerMaskFootStyle = r29;
      r7.cornerInset = r28;
      r7.cornerWidth = r27;
      r7.reportDockColumnHeight = r26;
      r7.reportComposerCardTop = r25;
      r7.reportMaskLayerWidth = r24;
      r7.reportQueueDockHeight = r23;
      r7.listBottomInset = r22;
      r7.dockBase = r21;
      r7.dockHeight = r20;
      r7.dockMeasureRef = r19;
      r7.commitDock = r18;
      r7.rowsAlive = r17;
      r7.rowsClipStyle = r16;
      r7.rowsFadeStyle = r15;
      r7.rowsMaxHeight = r14;
      r7.rowsButtonLiftStyle = r13;
      r7.backToBottomStyle = r12;
      r7.onRowsBlockLayout = r11;
      r7.dockRowsToggleShown = r10;
      r7.dockRowsTogglePresence = r9;
      r7.backToBottomPresence = r8;
      return r7;
    }, env);
  }

  // F28288
  function make28288(env) {
    return H.capture(function fn28288(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = H.scope(null);
      r4 = env.p;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[3];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r7 = r3.settleDockValue;
      r3 = r2[5];
      r6 = r3.current;
      r5 = r4[7];
      r4 = arg1;
      r4 = Reflect.apply(r7, r0, [r4, r6, r5]);
      r1[0] = r4;
      r5 = r3.current;
      if (!(r4 === r5)) {
        r3.current = r4;
        r3 = r2[3];
        r3.value = r4;
        r2 = r2[4];
        r1 = make34743(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F28289
  function make28289(env) {
    return H.capture(function fn28289() {
      const scope = H.scope(null);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[11];
      const get_current = value.current;
      const value2 = env[12];
      const get_current2 = value2.current;
      const value3 = get_current - get_current2;
      const value4 = value3 / 2;
      const value5 = Reflect.apply(get_max, global_Math, [0, value4]);
      scope[0] = value5;
      const value6 = env[13];
      const value7 = make34744(scope);
      value6(value7);
      return void 0;
    }, env);
  }

  // F28290
  function make28290(env) {
    return H.capture(function fn28290() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r1 = r3[8];
      r4 = r1.current;
      r1 = r3[16];
      r5 = r1.current;
      r2 = 0;
      if (!(r5)) {
        r5 = r3[9];
        r2 = r5.current;
      }
      r4 = r4 + r2;
      r2 = r3[6];
      r2.value = r4;
      r2 = r3[7];
      r5 = r1.current;
      r1 = r4;
      if (!(r5)) {
        r3 = r3[10];
        r3 = r3.current;
        r1 = r4 + r3;
      }
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28291
  function make28291(env) {
    return H.capture(function fn28291(arg1) {
      const value = env[8];
      value.current = arg1;
      const value2 = env[17];
      value2();
      return void 0;
    }, env);
  }

  // F28292
  function make28292(env) {
    return H.capture(function fn28292(arg1, arg2, arg3) {
      const scope = H.scope(null);
      scope[0] = arg3;
      const value = env[9];
      value.current = arg1;
      const value2 = env[10];
      value2.current = arg2;
      const value3 = env[12];
      value3.current = arg3;
      const value4 = env[14];
      const value5 = make34745(scope);
      value4(value5);
      const value6 = env[17];
      value6();
      const value7 = env[15];
      value7();
      return void 0;
    }, env);
  }

  // F28293
  function make28293(env) {
    return H.capture(function fn28293(arg1) {
      const value = env[11];
      value.current = arg1;
      const value2 = env[15];
      value2();
      return void 0;
    }, env);
  }

  // F28294
  function make28294(env) {
    return H.capture(function fn28294(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r2 = H.scope(null);
      r7 = arg1;
      r2[0] = r7;
      r5 = env.p;
      r6 = r5[0];
      r4 = r5[1];
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r6 = r4.snapToPixel;
      r4 = r5[7];
      r8 = Reflect.apply(r6, r1, [r7, r4]);
      r2[1] = r8;
      r10 = r3[2];
      r9 = r5[3];
      r7 = r9.set;
      r4 = globalThis;
      r11 = H.globalValue("Math");
      r6 = r11.max;
      r0 = 0;
      r6 = Reflect.apply(r6, r11, [r0, r8]);
      r6 = Reflect.apply(r7, r9, [r10, r6]);
      r6 = r3[19];
      r6.current = r8;
      r6 = r3[16];
      r6 = r6.current;
      if (!(r6)) {
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r4 = r3[37];
        r4 = r4.current;
        r4 = r4 - r8;
        r4 = Reflect.apply(r6, r7, [r0, r4]);
        r5[5] = r4;
      }
      r3 = r3[18];
      r2 = make34746(r2);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28295
  function make28295(env) {
    return H.capture(function fn28295() {
      const value = env[16];
      const value2 = env[0];
      const value3 = value2 !== null;
      value.current = value3;
      const value4 = env[17];
      value4();
      return void 0;
    }, env);
  }

  // F28296
  function make28296(env) {
    return H.capture(function fn28296(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[32];
            r5 = r5.current;
            if (r5) { block = 353; continue; }
            r5 = r4[33];
            r5 = r5.current;
            if (!r5) { block = 162; continue; }
            r5 = env.p;
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[8];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.beginActionWork;
            r6 = "center";
            r7 = Reflect.apply(r7, r1, [r6]);
            r6 = r4[31];
            r8 = r6.value;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[8];
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.endActionPhase;
            r5 = "composer:read-rows-height";
            r5 = Reflect.apply(r6, r1, [r5, r7]);
            r5 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.abs;
            r5 = r4[35];
            r5 = r5.current;
            r5 = r8 - r5;
            r5 = Reflect.apply(r6, r7, [r5]);
            r0 = 0.5;
            if (r5 > r0) { block = 339; continue; }
          case 162:
            r6 = arg1;
            r7 = env.p;
            r8 = r7[0];
            r5 = r7[1];
            r5 = r5[8];
            r2 = void 0;
            r5 = Reflect.apply(r8, r2, [r5]);
            r10 = r5.traceMark;
            r9 = r4[24];
            r8 = r9.current;
            r5 = "composer:dock-height-js";
            r5 = Reflect.apply(r10, r2, [r5, r6, r8]);
            r5 = r4[23];
            r3 = false;
            r5.current = r3;
            r5 = r4[37];
            r8 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r10 = r4[34];
            r10 = r10.current;
            r10 = r6 - r10;
            r0 = 0;
            r10 = Reflect.apply(r11, r12, [r0, r10]);
            r5.current = r10;
            r9.current = r6;
            r9 = r4[16];
            r9 = r9.current;
            if (r9) { block = 328; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r10 = r5.current;
            r5 = r4[19];
            r5 = r5.current;
            r5 = r10 - r5;
            r5 = Reflect.apply(r8, r9, [r0, r5]);
            r7[5] = r5;
          case 328:
            r5 = r4[21];
            r5 = Reflect.apply(r5, r2, [r6]);
            return r2;
          case 339:
            r5 = r4[23];
            r2 = true;
            r5.current = r2;
            return r1;
          case 353:
            r4 = r4[23];
            r1 = true;
            r4.current = r1;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28297
  function make28297(env) {
    return H.capture(function fn28297() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[23];
      r2 = r2.current;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = H.scope(env);
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[8];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.beginActionWork;
      r4 = "center";
      r4 = Reflect.apply(r5, r0, [r4]);
      r2[0] = r4;
      r3 = r3[22];
      r4 = r3.current;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.measure;
        r2 = make34749(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F28298
  function make28298(env) {
    return H.capture(function fn28298() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r4 = env;
      r5 = r4[30];
      r5 = r5.value;
      r0 = 0.001;
      if (!(r5 <= r0)) {
        r5 = r4[1];
        r2 = true;
        if (!(r5 === r2)) {
          r6 = r4[31];
          r10 = env.p;
          r11 = r10[0];
          r5 = r10[1];
          r7 = r5[2];
          r2 = void 0;
          r7 = Reflect.apply(r11, r2, [r7]);
          r9 = r7.withSpring;
          r8 = r4[27];
          r7 = r5[9];
          r7 = Reflect.apply(r11, r2, [r7]);
          r7 = r7.SPRING;
          r7 = r7.panel;
          r12 = r10[15];
          r10 = [];
          r10[0] = r12;
          r5 = r5[2];
          r5 = Reflect.apply(r11, r2, [r5]);
          r5 = r5.runOnJS;
          r10[1] = r5;
          r5 = r4[39];
          r10[2] = r5;
          r5 = H.scope(null);
          r5[0] = r2;
          r5[1] = r2;
          r14 = r10;
          r11 = H.begin(r14);
          r10 = r14;
          step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
          r10 = r11;
          r1 = r10 === r2;
          r10 = void 0;
          if (!(r1)) {
            r10 = r12;
          }
          r13 = void 0;
          if (!(r1)) {
            r12 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r3 = r15 === r2;
            r13 = void 0;
            r1 = r3;
            if (!(r3)) {
              r13 = r12;
              r1 = r3;
            }
          }
          r5[0] = r13;
          r12 = void 0;
          if (!(r1)) {
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r15 = r11;
            r3 = r15 === r2;
            r12 = void 0;
            r1 = r3;
            if (!(r3)) {
              r12 = r14;
              r1 = r3;
            }
          }
          r5[1] = r12;
          if (!(r1)) {
            H.close(r11, false);
          }
          r5 = make37747(r5);
          r11 = [];
          r11[0] = r13;
          r11[1] = r12;
          r5.__closure = r11;
          r0 = 5156127449005.0;
          r5.__workletHash = r0;
          r5.__initData = r10;
          r5 = Reflect.apply(r9, r2, [r8, r7, r5]);
          r6.value = r5;
          return r2;
        }
      }
      r5 = r4[31];
      r4 = r4[27];
      r5.value = r4;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F28299
  function make28299(env) {
    return H.capture(function fn28299() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r7 = r3[40];
      r4 = env.p;
      r1 = r4[8];
      r5 = r7 + r1;
      r6 = r3[42];
      r8 = r6.current;
      r1 = !r8;
      if (!(r8)) {
        r0 = 0;
        r1 = r7 > r0;
      }
      if (r1) {
        r2 = true;
        r6.current = r2;
      }
      r0 = -r5;
      r5 = r3[1];
      r2 = true;
      if (!(r5 === r2)) {
        if (!(r1)) {
          r5 = r3[41];
          r7 = r4[0];
          r4 = r4[1];
          r6 = r4[2];
          r1 = void 0;
          r6 = Reflect.apply(r7, r1, [r6]);
          r6 = r6.withSpring;
          r4 = r4[9];
          r4 = Reflect.apply(r7, r1, [r4]);
          r4 = r4.SPRING;
          r4 = r4.panel;
          r4 = Reflect.apply(r6, r1, [r0, r4]);
          r5.value = r4;
          return r1;
        }
      }
      r3 = r3[41];
      r3.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28300
  function make28300(env) {
    return H.capture(function fn28300() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[43];
      r0 = 0;
      if (r3) {
        r3 = env.p;
        r0 = r3[9];
      }
      r3 = r2[44];
      r4 = r2[1];
      r1 = true;
      r2 = r0;
      if (!(r4 === r1)) {
        r4 = env.p;
        r6 = r4[0];
        r4 = r4[1];
        r5 = r4[2];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.withSpring;
        r4 = r4[9];
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r4.SPRING;
        r4 = r4.control;
        r2 = Reflect.apply(r5, r1, [r0, r4]);
      }
      r3.value = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28301
  function make28301(env) {
    return H.capture(function fn28301(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = arg1;
      r3 = r4[32];
      r2 = false;
      r3.current = r2;
      r3 = r4[36];
      r6 = r3.current;
      if (!(!(r6 === r5))) {
        if (!(r5)) {
          r5 = r4[33];
          r5.current = r2;
          r5 = r4[34];
          r0 = 0;
          r5.current = r0;
          r5 = r4[29];
          r1 = void 0;
          r5 = Reflect.apply(r5, r1, [r0]);
          r5 = r4[24];
          r6 = r4[37];
          r6 = r6.current;
          r5.current = r6;
          r6 = r4[21];
          r5 = r5.current;
          r5 = Reflect.apply(r6, r1, [r5]);
          r5 = r4[26];
          r5 = Reflect.apply(r5, r1, [r2]);
          r5 = r4[35];
          r5.current = r0;
          r5 = r4[28];
          r5 = Reflect.apply(r5, r1, [r0]);
          r5 = r4[39];
          r5 = Reflect.apply(r5, r1, []);
          return r1;
        }
        r5 = r4[35];
        r7 = r5.current;
        r5 = r4[34];
        r6 = r5.current;
        if (!(r6 === r7)) {
          r5.current = r7;
          r5 = r4[29];
          r1 = void 0;
          r5 = Reflect.apply(r5, r1, [r7]);
          r5 = r4[24];
          r6 = r4[37];
          r6 = r6.current;
          r6 = r6 + r7;
          r5.current = r6;
          r6 = r4[21];
          r5 = r5.current;
          r5 = Reflect.apply(r6, r1, [r5]);
        }
        r5 = r4[39];
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, []);
        return r1;
      }
      r5 = r4[47];
      r4 = r5.current;
      r3 = r3.current;
      r1 = true;
      r3 = Reflect.apply(r4, r5, [r3, r1]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28302
  function make28302(env) {
    return H.capture(function fn28302(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r8 = env;
      r5 = r8[35];
      r9 = r5.current;
      r0 = 0;
      if (!(r9 <= r0)) {
        r6 = arg1;
        r5 = r8[33];
        r7 = r5.current;
        if (!(r7 === r6)) {
          r5.current = r6;
          r5 = r8[32];
          r3 = true;
          r5.current = r3;
          if (r6) {
            r5 = r8[34];
            r7 = r5.current;
            if (!(r7 === r9)) {
              r5.current = r9;
              r5 = r8[29];
              r3 = void 0;
              r5 = Reflect.apply(r5, r3, [r9]);
              r5 = r8[24];
              r7 = r8[37];
              r7 = r7.current;
              r7 = r7 + r9;
              r5.current = r7;
              r7 = r8[21];
              r5 = r5.current;
              r5 = Reflect.apply(r7, r3, [r5]);
            }
          }
          r0 = 0;
          if (r6) {
            r0 = 1;
          }
          r12 = env.p;
          r13 = r12[0];
          r10 = r12[1];
          r5 = r10[2];
          r3 = void 0;
          r5 = Reflect.apply(r13, r3, [r5]);
          r14 = r5.withSpring;
          r5 = r10[9];
          r5 = Reflect.apply(r13, r3, [r5]);
          r5 = r5.SPRING;
          r11 = r5.page;
          r5 = r12[16];
          r15 = [];
          r15[0] = r5;
          r5 = r10[2];
          r5 = Reflect.apply(r13, r3, [r5]);
          r5 = r5.runOnJS;
          r15[1] = r5;
          r5 = r8[45];
          r15[2] = r5;
          r15[3] = r6;
          r9 = H.scope(null);
          r9[0] = r3;
          r9[1] = r3;
          r9[2] = r3;
          r16 = r15;
          r7 = H.begin(r16);
          r15 = r16;
          step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
          r15 = r7;
          r2 = r15 === r3;
          r15 = void 0;
          if (!(r2)) {
            r15 = r17;
          }
          r19 = void 0;
          if (!(r2)) {
            r17 = r16;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r18 = r7;
            r4 = r18 === r3;
            r19 = void 0;
            r2 = r4;
            if (!(r4)) {
              r19 = r17;
              r2 = r4;
            }
          }
          r9[0] = r19;
          r18 = void 0;
          if (!(r2)) {
            r17 = r16;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r20 = r7;
            r4 = r20 === r3;
            r18 = void 0;
            r2 = r4;
            if (!(r4)) {
              r18 = r17;
              r2 = r4;
            }
          }
          r9[1] = r18;
          r17 = void 0;
          if (!(r2)) {
            step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
            r20 = r7;
            r4 = r20 === r3;
            r17 = void 0;
            r2 = r4;
            if (!(r4)) {
              r17 = r16;
              r2 = r4;
            }
          }
          r9[2] = r17;
          if (!(r2)) {
            H.close(r7, false);
          }
          r7 = arg2;
          r9 = make37748(r9);
          r16 = [];
          r16[0] = r19;
          r16[1] = r18;
          r16[2] = r17;
          r9.__closure = r16;
          r1 = 14648120420390.0;
          r9.__workletHash = r1;
          r9.__initData = r15;
          r11 = Reflect.apply(r14, r3, [r0, r11, r9]);
          r9 = r8[30];
          r8 = r0;
          if (r7) {
            r10 = r10[2];
            r10 = Reflect.apply(r13, r3, [r10]);
            r10 = r10.withDelay;
            r2 = r12[10];
            r8 = Reflect.apply(r10, r3, [r2, r11]);
          }
          r9.value = r8;
          if (!(r7)) {
            r5 = Reflect.apply(r5, r3, [r6]);
          }
          return r3;
        }
        r3 = void 0;
        return r3;
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F28303
  function make28303(env) {
    return H.capture(function fn28303() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[20];
      if (r3) {
        r2 = r2[26];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28304
  function make28304(env) {
    return H.capture(function fn28304() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = r4[25];
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r6 = r4[27];
      r0 = 0;
      if (!(r6 <= r0)) {
        r3 = r4[32];
        r3 = r3.current;
        if (!(r3)) {
          r3 = r4[33];
          r3 = r3.current;
          r5 = r4[20];
          if (!(r3 === r5)) {
            r3 = r4[46];
            r7 = r4[1];
            r1 = void 0;
            r2 = true;
            r2 = r7 !== r2;
            r3 = Reflect.apply(r3, r1, [r5, r2]);
            return r1;
          }
          r3 = r4[34];
          r5 = r3.current;
          if (!(r5 === r6)) {
            r3.current = r6;
            r3 = r4[29];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r6]);
            r3 = r4[24];
            r5 = r4[37];
            r5 = r5.current;
            r5 = r5 + r6;
            r3.current = r5;
            r5 = r4[21];
            r3 = r3.current;
            r3 = Reflect.apply(r5, r1, [r3]);
            return r1;
          }
          r1 = void 0;
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      r3 = r4[33];
      r3 = r3.current;
      if (r3) {
        r3 = r4[34];
        r5 = r3.current;
        if (!(r5 === r0)) {
          r3.current = r0;
          r3 = r4[29];
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r0]);
          r3 = r4[24];
          r5 = r4[37];
          r5 = r5.current;
          r3.current = r5;
          r4 = r4[21];
          r3 = r3.current;
          r3 = Reflect.apply(r4, r1, [r3]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28305
  function make28305(env) {
    return H.capture(function fn28305(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(null);
            r4 = globalThis;
            r6 = H.globalValue("Math");
            r5 = r6.round;
            r4 = arg1;
            r4 = r4.nativeEvent;
            r4 = r4.layout;
            r4 = r4.height;
            r5 = Reflect.apply(r5, r6, [r4]);
            r2[0] = r5;
            r4 = r3[32];
            r4 = r4.current;
            if (!r4) { block = 76; continue; }
            r0 = 0.5;
            if (r5 < r0) { block = 104; continue; }
          case 76:
            r4 = r3[35];
            r4.current = r5;
            r3 = r3[28];
            r1 = void 0;
            r2 = make34750(r2);
            r2 = Reflect.apply(r3, r1, [r2]);
            return r1;
          case 104:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F34743
  function make34743(env) {
    return H.capture(function fn34743(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r2 = env;
      r2 = r2[0];
      r3 = r1 - r2;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 > r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F34744
  function make34744(env) {
    return H.capture(function fn34744(arg1) {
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

  // F34745
  function make34745(env) {
    return H.capture(function fn34745(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = env;
      r0 = r0[0];
      if (!(!(r1 === r0))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F34746
  function make34746(env) {
    return H.capture(function fn34746(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r3 = r2[0];
      r3 = r1 - r3;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 > r0))) {
        r1 = r2[1];
      }
      return r1;
    }, env);
  }

  // F34747 · useChatDockRowsTs1
  function make34747(env) {
    return H.capture(function useChatDockRowsTs1() {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[0];
      const get_composerCardRadius = value.composerCardRadius;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[1];
      const get_value = value2.value;
      const value3 = env[2];
      const get_value2 = value3.value;
      const value4 = get_value - get_value2;
      const value5 = Reflect.apply(get_max, global_Math2, [0, value4]);
      const value6 = Reflect.apply(get_min, global_Math, [get_composerCardRadius, value5]);
      const value7 = {top: null, height: null};
      const get_value3 = value2.value;
      const value8 = get_value3 - value6;
      value7.top = value8;
      value7.height = value6;
      return value7;
    }, env);
  }

  // F34748 · useChatDockRowsTs2
  function make34748(env) {
    return H.capture(function useChatDockRowsTs2() {
      const value = {top: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.top = get_value;
      return value;
    }, env);
  }

  // F34749
  function make34749(env) {
    return H.capture(function fn34749(arg1, arg2, arg3, arg4) {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_endActionPhase = value5.endActionPhase;
      const value6 = env[0];
      get_endActionPhase("composer:native-measure-await", value6);
      const get_p = env.p;
      const value7 = get_p[38];
      value7(arg4);
      return void 0;
    }, env);
  }

  // F34750
  function make34750(env) {
    return H.capture(function fn34750(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = env;
      r0 = r0[0];
      if (!(!(r1 === r0))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F34751 · useChatDockRowsTs5
  function make34751(env) {
    return H.capture(function useChatDockRowsTs5() {
      const value = {height: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_value * get_value2;
      value.height = value4;
      return value;
    }, env);
  }

  // F34752 · useChatDockRowsTs6
  function make34752(env) {
    return H.capture(function useChatDockRowsTs6() {
      var r0, r1, r2, r3;
      r3 = env;
      r3 = r3[0];
      r0 = 0;
      r2 = r3 > r0;
      if (r2) {
        r0 = 1;
      }
      r3 = {opacity: null};
      r3.opacity = r0;
      return r3;
    }, env);
  }

  // F34753 · useChatDockRowsTs7
  function make34753(env) {
    return H.capture(function useChatDockRowsTs7() {
      const value = {transform: null};
      const value2 = {translateY: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = env[1];
      const get_value2 = value4.value;
      const value5 = env[2];
      const get_value3 = value5.value;
      const value6 = get_value2 * get_value3;
      const value7 = get_value - value6;
      value2.translateY = value7;
      const value8 = [];
      value8[0] = value2;
      value.transform = value8;
      return value;
    }, env);
  }

  // F34754 · useChatDockRowsTs8
  function make34754(env) {
    return H.capture(function useChatDockRowsTs8() {
      const value = {transform: null};
      const value2 = {translateY: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = env[1];
      const get_value2 = value4.value;
      const value5 = env[2];
      const get_value3 = value5.value;
      const value6 = get_value2 * get_value3;
      const value7 = get_value - value6;
      const value8 = env[3];
      const get_value4 = value8.value;
      const value9 = value7 - get_value4;
      value2.translateY = value9;
      const value10 = [];
      value10[0] = value2;
      value.transform = value10;
      return value;
    }, env);
  }

  // F37747 · useChatDockRowsTs3
  function make37747(env) {
    return H.capture(function useChatDockRowsTs3(arg1) {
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

  // F37748 · useChatDockRowsTs4
  function make37748(env) {
    return H.capture(function useChatDockRowsTs4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r3 = r1[0];
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = r1[2];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2668(void 0);
};
