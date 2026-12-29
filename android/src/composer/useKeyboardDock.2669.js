// Metro 2669 · useKeyboardDock
module.exports = function(H) {
  // F2670
  function make2670(env) {
    return H.capture(function module2669(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r9 = exports;
      r4 = dependencies;
      r5[1] = r4;
      r6 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r11, r12, [r9, r10, r8]);
      r8 = make17870(r5);
      r9.dismissActiveComposerKeyboard = r8;
      r8 = make17871(r5);
      r9.useKeyboardDock = r8;
      r8 = r4[0];
      r2 = void 0;
      r8 = Reflect.apply(r7, r2, [r8]);
      r5[2] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r5[3] = r4;
      r6 = H.globalValue("Set");
      r7 = void 0;
      r16 = r7;
      r6 = Reflect.construct(r6, []);
      r6 = H.isObject(r6) ? r6 : r7;
      r5[4] = r6;
      r6 = r4.PixelRatio;
      r4 = r6.get;
      r4 = Reflect.apply(r4, r6, []);
      r5[5] = r4;
      r1 = false;
      r5[6] = r1;
      r0 = 8;
      r5[7] = r0;
      r6 = [];
      r4 = {code: "(function anchorLift_useKeyboardDockTs1(keyboardHeight,covered,anchorBottomInset){let[KEYBOARD_GAP]=this.__closure;if(keyboardHeight<=0)return anchorBottomInset;return Math.max(anchorBottomInset,keyboardHeight+KEYBOARD_GAP-covered);})"};
      r6[0] = r4;
      r6[1] = r0;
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
      r4 = make28319(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 925457210866.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[8] = r4;
      r0 = 120;
      r5[9] = r0;
      r0 = 350;
      r5[10] = r0;
      r0 = 200;
      r5[11] = r0;
      r0 = 24;
      r5[12] = r0;
      r4 = {code: "(function useKeyboardDockTs2(){let[keyboard]=this.__closure;return keyboard.height.value;})"};
      r5[13] = r4;
      r4 = {code: "(function useKeyboardDockTs3(height,previous){let[jsClosed]=this.__closure;if(jsClosed.value!==0&&previous!==null&&height>previous)jsClosed.value=0;})"};
      r5[14] = r4;
      r4 = {code: "(function useKeyboardDockTs4(){let[keyboard]=this.__closure;return keyboard.state.value;})"};
      r5[15] = r4;
      r4 = {code: "(function useKeyboardDockTs5(state,previous_0){let[runOnJS,acceptKeyboardOffset,KeyboardState,keyboard]=this.__closure;if(previous_0===null||state===previous_0)return;runOnJS(acceptKeyboardOffset)(state===KeyboardState.OPEN?keyboard.height.value:0);})"};
      r5[16] = r4;
      r4 = {code: "(function useKeyboardDockTs6(){let[appActive,jsClosed,IS_HARMONY,harmonyKeyboardHeight,keyboard]=this.__closure;if(!appActive.value||jsClosed.value===1)return 0;if(IS_HARMONY)return harmonyKeyboardHeight.value;return keyboard.height.value;})"};
      r5[17] = r4;
      r4 = {code: "(function useKeyboardDockTs7(){let[IS_HARMONY,harmonyKeyboardHeight,activeKeyboardHeight]=this.__closure;return IS_HARMONY?harmonyKeyboardHeight.value:activeKeyboardHeight();})"};
      r5[18] = r4;
      r4 = {code: "(function useKeyboardDockTs8(height_0){let[settleDockValue,dockKeyboard,PIXEL_RATIO,KEYBOARD_ANIM_MIN_JUMP_DP,withTiming,KEYBOARD_ANIM_MS,Easing]=this.__closure;const target=settleDockValue(height_0,dockKeyboard.value,PIXEL_RATIO);if(Math.abs(target-dockKeyboard.value)>KEYBOARD_ANIM_MIN_JUMP_DP){dockKeyboard.value=withTiming(target,{duration:KEYBOARD_ANIM_MS,easing:Easing.out(Easing.cubic)});}else{dockKeyboard.value=target;}})"};
      r5[19] = r4;
      r4 = {code: "(function useKeyboardDockTs9(){let[dockKeyboard]=this.__closure;return dockKeyboard.value;})"};
      r5[20] = r4;
      r4 = {code: "(function useKeyboardDockTs10(height_3,previous_1){let[keyboardFollowsList,listAtBottom]=this.__closure;if((previous_1!==null&&previous_1!==void 0?previous_1:0)>0||height_3<=0)return;keyboardFollowsList.value=listAtBottom?listAtBottom.value:1;})"};
      r5[21] = r4;
      r4 = {code: "(function useKeyboardDockTs11(){let[listAtBottom]=this.__closure;return listAtBottom?listAtBottom.value:0;})"};
      r5[22] = r4;
      r4 = {code: "(function useKeyboardDockTs12(atBottom,previous_2){let[dockKeyboard,keyboardFollowsList,withTiming,KEYBOARD_ANIM_MS,Easing]=this.__closure;if(previous_2!==0||atBottom!==1||dockKeyboard.value<=0)return;keyboardFollowsList.value=withTiming(1,{duration:KEYBOARD_ANIM_MS,easing:Easing.out(Easing.cubic)});})"};
      r5[23] = r4;
      r4 = {code: "(function useKeyboardDockTs13(){let[coveredBottom,anchorBottomInset,dockKeyboard,KEYBOARD_GAP,keyboardFollowsList]=this.__closure;const covered_0=coveredBottom?coveredBottom.value:0;const anchoredLift=Math.max(anchorBottomInset,dockKeyboard.value+KEYBOARD_GAP-covered_0);return{transform:[{translateY:-keyboardFollowsList.value*Math.max(0,anchoredLift-anchorBottomInset)}]};})"};
      r5[24] = r4;
      r4 = {code: "(function useKeyboardDockTs14(){let[dockSuspended,dockKeyboard,coveredBottom,anchorLift,anchorBottomInset]=this.__closure;if(dockSuspended.value)return{transform:[{translateY:0}]};const keyboardLiftSource=dockKeyboard.value;if(keyboardLiftSource<=0)return{transform:[{translateY:0}]};const covered_1=coveredBottom?coveredBottom.value:0;const bottom=anchorLift(keyboardLiftSource,covered_1,anchorBottomInset);return{transform:[{translateY:Math.max(0,bottom-anchorBottomInset)}]};})"};
      r5[25] = r4;
      r4 = {code: "(function useKeyboardDockTs15(){let[anchorLift,dockSuspended,dockKeyboard,coveredBottom,anchorBottomInset]=this.__closure;return anchorLift(dockSuspended.value?0:dockKeyboard.value,coveredBottom?coveredBottom.value:0,anchorBottomInset);})"};
      r5[26] = r4;
      r4 = {code: "(function useKeyboardDockTs16(lift_0){let[liftShared]=this.__closure;if(liftShared)liftShared.value=lift_0;})"};
      r5[27] = r4;
      r4 = {code: "(function useKeyboardDockTs17(){let[dockSuspended,dockKeyboard,coveredBottom,anchorLift,anchorBottomInset]=this.__closure;const keyboardHeight=dockSuspended.value?0:dockKeyboard.value;const covered_2=coveredBottom?coveredBottom.value:0;return{transform:[{translateY:-anchorLift(keyboardHeight,covered_2,anchorBottomInset)}]};})"};
      r5[28] = r4;
      r4 = {code: "(function useKeyboardDockTs18(){let[dockSuspended,KEYBOARD_GAP,dockKeyboard]=this.__closure;return{transform:[{translateY:dockSuspended.value?0:Math.min(KEYBOARD_GAP,dockKeyboard.value)}]};})"};
      r5[29] = r4;
      return r2;
    }, env);
  }

  // F17870 · dismissActiveComposerKeyboard
  function make17870(env) {
    return H.capture(function dismissActiveComposerKeyboard() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[4];
              r3 = r1.size;
              r2 = 0;
              if (r3 === r2) { block = 55; continue; }
              r2 = r1;
              r3 = H.begin(r2);
              r1 = void 0;
            case 26:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r1) { block = 53; continue; }
              handler = 46;
              r4 = Reflect.apply(r4, r1, []);
              block = 26; continue;
            case 46:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 53:
              handler = -1;
              return r1;
            case 55:
              handler = -1;
              r0 = r0[3];
              r1 = r0.Keyboard;
              r0 = r1.dismiss;
              r0 = Reflect.apply(r0, r1, []);
              r0 = void 0;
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

  // F17871 · useKeyboardDock
  function make17871(env) {
    return H.capture(function useKeyboardDock() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      r8 = arguments[0];
      r4 = void 0;
      if (!(!(r8 === r4))) {
        r8 = {};
      }
      r18 = env;
      r7 = H.scope(env);
      r24 = r8.coveredBottom;
      r7[0] = r24;
      r14 = r8.listAtBottom;
      r22 = r8.liftShared;
      r7[1] = r4;
      r7[2] = r4;
      r7[3] = r4;
      r7[4] = r4;
      r7[5] = r4;
      r7[6] = r4;
      r7[7] = r4;
      r7[8] = r4;
      r7[9] = r4;
      r7[10] = r4;
      r7[11] = r4;
      r7[12] = r4;
      r21 = r18[0];
      r17 = r18[1];
      r8 = r17[2];
      r8 = Reflect.apply(r21, r4, [r8]);
      r8 = r8.useSafeAreaInsets;
      r9 = Reflect.apply(r8, r4, []);
      r16 = r18[2];
      r8 = r16.useRef;
      r1 = 0;
      r15 = Reflect.apply(r8, r4, [r1]);
      r7[1] = r15;
      r8 = r16.useRef;
      r8 = Reflect.apply(r8, r4, [r1]);
      r7[2] = r8;
      r8 = r16.useRef;
      r5 = false;
      r8 = Reflect.apply(r8, r4, [r5]);
      r7[3] = r8;
      r11 = r16.useCallback;
      r10 = [];
      r8 = make28309(r7);
      r10 = Reflect.apply(r11, r4, [r8, r10]);
      r7[4] = r10;
      r12 = r16.useCallback;
      r11 = [];
      r11[0] = r10;
      r8 = make28310(r7);
      r12 = Reflect.apply(r12, r4, [r8, r11]);
      r8 = r17[6];
      r8 = Reflect.apply(r21, r4, [r8]);
      r8 = r8.useAnimatedKeyboard;
      r13 = Reflect.apply(r8, r4, []);
      r8 = r17[6];
      r8 = Reflect.apply(r21, r4, [r8]);
      r8 = r8.useSharedValue;
      r11 = Reflect.apply(r8, r4, [r1]);
      r8 = r17[6];
      r8 = Reflect.apply(r21, r4, [r8]);
      r8 = r8.useSharedValue;
      r19 = r17[7];
      r19 = Reflect.apply(r21, r4, [r19]);
      r19 = r19.isKeyboardClaimed;
      r19 = Reflect.apply(r19, r4, []);
      r0 = 0;
      if (r19) {
        r0 = 1;
      }
      r20 = Reflect.apply(r8, r4, [r0]);
      r7[5] = r20;
      r19 = r16.useState;
      r8 = make28311(r18);
      r8 = Reflect.apply(r19, r4, [r8]);
      r25 = r8;
      r19 = H.begin(r25);
      r8 = r25;
      step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
      r8 = r19;
      r5 = r8 === r4;
      r8 = void 0;
      if (!(r5)) {
        r8 = r23;
      }
      r23 = void 0;
      if (!(r5)) {
        step = H.next(r19); if (step) { r25 = step.value; } else { r19 = r25 = void 0; };
        r26 = r19;
        r3 = r26 === r4;
        r23 = void 0;
        r5 = r3;
        if (!(r3)) {
          r23 = r25;
          r5 = r3;
        }
      }
      r7[6] = r23;
      if (!(r5)) {
        H.close(r19, false);
      }
      r25 = r16.useEffect;
      r23 = [];
      r23[0] = r20;
      r19 = make28312(r7);
      r19 = Reflect.apply(r25, r4, [r19, r23]);
      r19 = r16.useRef;
      r0 = -1;
      r19 = Reflect.apply(r19, r4, [r0]);
      r7[7] = r19;
      r19 = r17[6];
      r19 = Reflect.apply(r21, r4, [r19]);
      r19 = r19.useSharedValue;
      r0 = 1;
      r23 = Reflect.apply(r19, r4, [r0]);
      r7[8] = r23;
      r19 = r17[6];
      r19 = Reflect.apply(r21, r4, [r19]);
      r19 = r19.useSharedValue;
      r19 = Reflect.apply(r19, r4, [r1]);
      r7[9] = r19;
      r25 = r17[6];
      r25 = Reflect.apply(r21, r4, [r25]);
      r27 = r25.useAnimatedReaction;
      r26 = r18[13];
      r25 = [];
      r25[0] = r26;
      r25[1] = r13;
      r26 = H.scope(null);
      r26[0] = r4;
      r30 = r25;
      r28 = H.begin(r30);
      r25 = r30;
      step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
      r25 = r28;
      r5 = r25 === r4;
      r25 = void 0;
      if (!(r5)) {
        r25 = r29;
      }
      r29 = void 0;
      if (!(r5)) {
        step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
        r31 = r28;
        r3 = r31 === r4;
        r29 = void 0;
        r5 = r3;
        if (!(r3)) {
          r29 = r30;
          r5 = r3;
        }
      }
      r26[0] = r29;
      if (!(r5)) {
        H.close(r28, false);
      }
      r26 = make34756(r26);
      r28 = [];
      r28[0] = r29;
      r26.__closure = r28;
      r2 = 14139542345370.0;
      r26.__workletHash = r2;
      r26.__initData = r25;
      r25 = r18[14];
      r28 = [];
      r28[0] = r25;
      r28[1] = r19;
      r25 = H.scope(null);
      r25[0] = r4;
      r31 = r28;
      r29 = H.begin(r31);
      r28 = r31;
      step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
      r28 = r29;
      r5 = r28 === r4;
      r28 = void 0;
      if (!(r5)) {
        r28 = r30;
      }
      r30 = void 0;
      if (!(r5)) {
        step = H.next(r29); if (step) { r31 = step.value; } else { r29 = r31 = void 0; };
        r32 = r29;
        r3 = r32 === r4;
        r30 = void 0;
        r5 = r3;
        if (!(r3)) {
          r30 = r31;
          r5 = r3;
        }
      }
      r25[0] = r30;
      if (!(r5)) {
        H.close(r29, false);
      }
      r25 = make34757(r25);
      r29 = [];
      r29[0] = r30;
      r25.__closure = r29;
      r2 = 13559565293957.0;
      r25.__workletHash = r2;
      r25.__initData = r28;
      r25 = Reflect.apply(r27, r4, [r26, r25]);
      r25 = r17[6];
      r25 = Reflect.apply(r21, r4, [r25]);
      r26 = r25.useAnimatedReaction;
      r25 = r18[15];
      r27 = [];
      r27[0] = r25;
      r27[1] = r13;
      r25 = H.scope(null);
      r25[0] = r4;
      r30 = r27;
      r28 = H.begin(r30);
      r27 = r30;
      step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
      r27 = r28;
      r5 = r27 === r4;
      r27 = void 0;
      if (!(r5)) {
        r27 = r29;
      }
      r29 = void 0;
      if (!(r5)) {
        step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
        r31 = r28;
        r3 = r31 === r4;
        r29 = void 0;
        r5 = r3;
        if (!(r3)) {
          r29 = r30;
          r5 = r3;
        }
      }
      r25[0] = r29;
      if (!(r5)) {
        H.close(r28, false);
      }
      r25 = make34758(r25);
      r28 = [];
      r28[0] = r29;
      r25.__closure = r28;
      r2 = 6599062597716.0;
      r25.__workletHash = r2;
      r25.__initData = r27;
      r28 = r18[16];
      r27 = [];
      r27[0] = r28;
      r28 = r17[6];
      r28 = Reflect.apply(r21, r4, [r28]);
      r28 = r28.runOnJS;
      r27[1] = r28;
      r27[2] = r12;
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.KeyboardState;
      r27[3] = r12;
      r27[4] = r13;
      r12 = H.scope(null);
      r12[0] = r4;
      r12[1] = r4;
      r12[2] = r4;
      r12[3] = r4;
      r33 = r27;
      r28 = H.begin(r33);
      r27 = r33;
      step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
      r27 = r28;
      r5 = r27 === r4;
      r27 = void 0;
      if (!(r5)) {
        r27 = r29;
      }
      r32 = void 0;
      if (!(r5)) {
        r29 = r33;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r3 = r30 === r4;
        r32 = void 0;
        r5 = r3;
        if (!(r3)) {
          r32 = r29;
          r5 = r3;
        }
      }
      r12[0] = r32;
      r31 = void 0;
      if (!(r5)) {
        r29 = r33;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r3 = r30 === r4;
        r31 = void 0;
        r5 = r3;
        if (!(r3)) {
          r31 = r29;
          r5 = r3;
        }
      }
      r12[1] = r31;
      r30 = void 0;
      if (!(r5)) {
        r29 = r33;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r34 = r28;
        r3 = r34 === r4;
        r30 = void 0;
        r5 = r3;
        if (!(r3)) {
          r30 = r29;
          r5 = r3;
        }
      }
      r12[2] = r30;
      r29 = void 0;
      if (!(r5)) {
        step = H.next(r28); if (step) { r33 = step.value; } else { r28 = r33 = void 0; };
        r34 = r28;
        r3 = r34 === r4;
        r29 = void 0;
        r5 = r3;
        if (!(r3)) {
          r29 = r33;
          r5 = r3;
        }
      }
      r12[3] = r29;
      if (!(r5)) {
        H.close(r28, false);
      }
      r12 = make34759(r12);
      r28 = [];
      r28[0] = r32;
      r28[1] = r31;
      r28[2] = r30;
      r28[3] = r29;
      r12.__closure = r28;
      r2 = 10683033041832.0;
      r12.__workletHash = r2;
      r12.__initData = r27;
      r12 = Reflect.apply(r26, r4, [r25, r12]);
      r26 = r16.useEffect;
      r25 = [];
      r25[0] = r23;
      r25[1] = r19;
      r25[2] = r10;
      r12 = make28313(r7);
      r12 = Reflect.apply(r26, r4, [r12, r25]);
      r25 = r18[17];
      r12 = [];
      r12[0] = r25;
      r12[1] = r23;
      r12[2] = r19;
      r5 = r18[6];
      r12[3] = r5;
      r12[4] = r11;
      r12[5] = r13;
      r13 = H.scope(null);
      r13[0] = r4;
      r13[1] = r4;
      r13[2] = r4;
      r13[3] = r4;
      r13[4] = r4;
      r30 = r12;
      r23 = H.begin(r30);
      r12 = r30;
      step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
      r12 = r23;
      r3 = r12 === r4;
      r12 = void 0;
      if (!(r3)) {
        r12 = r25;
      }
      r29 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r6 = r26 === r4;
        r29 = void 0;
        r3 = r6;
        if (!(r6)) {
          r29 = r25;
          r3 = r6;
        }
      }
      r13[0] = r29;
      r28 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r6 = r26 === r4;
        r28 = void 0;
        r3 = r6;
        if (!(r6)) {
          r28 = r25;
          r3 = r6;
        }
      }
      r13[1] = r28;
      r27 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r6 = r26 === r4;
        r27 = void 0;
        r3 = r6;
        if (!(r6)) {
          r27 = r25;
          r3 = r6;
        }
      }
      r13[2] = r27;
      r26 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r31 = r23;
        r6 = r31 === r4;
        r26 = void 0;
        r3 = r6;
        if (!(r6)) {
          r26 = r25;
          r3 = r6;
        }
      }
      r13[3] = r26;
      r25 = void 0;
      if (!(r3)) {
        step = H.next(r23); if (step) { r30 = step.value; } else { r23 = r30 = void 0; };
        r31 = r23;
        r6 = r31 === r4;
        r25 = void 0;
        r3 = r6;
        if (!(r6)) {
          r25 = r30;
          r3 = r6;
        }
      }
      r13[4] = r25;
      if (!(r3)) {
        H.close(r23, false);
      }
      r23 = make34762(r13);
      r13 = [];
      r13[0] = r29;
      r13[1] = r28;
      r13[2] = r27;
      r13[3] = r26;
      r13[4] = r25;
      r23.__closure = r13;
      r2 = 3918828215014.0;
      r23.__workletHash = r2;
      r23.__initData = r12;
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.useSharedValue;
      r13 = Reflect.apply(r12, r4, [r1]);
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r25 = r12.useAnimatedReaction;
      r26 = r18[18];
      r12 = [];
      r12[0] = r26;
      r12[1] = r5;
      r12[2] = r11;
      r12[3] = r23;
      r23 = H.scope(null);
      r23[0] = r4;
      r23[1] = r4;
      r23[2] = r4;
      r30 = r12;
      r26 = H.begin(r30);
      r12 = r30;
      step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
      r12 = r26;
      r5 = r12 === r4;
      r12 = void 0;
      if (!(r5)) {
        r12 = r27;
      }
      r29 = void 0;
      if (!(r5)) {
        r27 = r30;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r4;
        r29 = void 0;
        r5 = r3;
        if (!(r3)) {
          r29 = r27;
          r5 = r3;
        }
      }
      r23[0] = r29;
      r28 = void 0;
      if (!(r5)) {
        r27 = r30;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r31 = r26;
        r3 = r31 === r4;
        r28 = void 0;
        r5 = r3;
        if (!(r3)) {
          r28 = r27;
          r5 = r3;
        }
      }
      r23[1] = r28;
      r27 = void 0;
      if (!(r5)) {
        step = H.next(r26); if (step) { r30 = step.value; } else { r26 = r30 = void 0; };
        r31 = r26;
        r3 = r31 === r4;
        r27 = void 0;
        r5 = r3;
        if (!(r3)) {
          r27 = r30;
          r5 = r3;
        }
      }
      r23[2] = r27;
      if (!(r5)) {
        H.close(r26, false);
      }
      r23 = make34763(r23);
      r26 = [];
      r26[0] = r29;
      r26[1] = r28;
      r26[2] = r27;
      r23.__closure = r26;
      r2 = 5405425173482.0;
      r23.__workletHash = r2;
      r23.__initData = r12;
      r12 = r18[19];
      r27 = [];
      r27[0] = r12;
      r12 = r17[5];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.settleDockValue;
      r27[1] = r12;
      r27[2] = r13;
      r26 = r18[5];
      r27[3] = r26;
      r5 = r18[12];
      r27[4] = r5;
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.withTiming;
      r27[5] = r12;
      r5 = r18[11];
      r27[6] = r5;
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.Easing;
      r27[7] = r12;
      r12 = H.scope(null);
      r12[0] = r4;
      r12[1] = r4;
      r12[2] = r4;
      r12[3] = r4;
      r12[4] = r4;
      r12[5] = r4;
      r12[6] = r4;
      r36 = r27;
      r28 = H.begin(r36);
      r27 = r36;
      step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
      r27 = r28;
      r3 = r27 === r4;
      r27 = void 0;
      if (!(r3)) {
        r27 = r29;
      }
      r35 = void 0;
      if (!(r3)) {
        r29 = r36;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r6 = r30 === r4;
        r35 = void 0;
        r3 = r6;
        if (!(r6)) {
          r35 = r29;
          r3 = r6;
        }
      }
      r12[0] = r35;
      r34 = void 0;
      if (!(r3)) {
        r29 = r36;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r6 = r30 === r4;
        r34 = void 0;
        r3 = r6;
        if (!(r6)) {
          r34 = r29;
          r3 = r6;
        }
      }
      r12[1] = r34;
      r33 = void 0;
      if (!(r3)) {
        r29 = r36;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r6 = r30 === r4;
        r33 = void 0;
        r3 = r6;
        if (!(r6)) {
          r33 = r29;
          r3 = r6;
        }
      }
      r12[2] = r33;
      r32 = void 0;
      if (!(r3)) {
        r29 = r36;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r6 = r30 === r4;
        r32 = void 0;
        r3 = r6;
        if (!(r6)) {
          r32 = r29;
          r3 = r6;
        }
      }
      r12[3] = r32;
      r31 = void 0;
      if (!(r3)) {
        r29 = r36;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r30 = r28;
        r6 = r30 === r4;
        r31 = void 0;
        r3 = r6;
        if (!(r6)) {
          r31 = r29;
          r3 = r6;
        }
      }
      r12[4] = r31;
      r30 = void 0;
      if (!(r3)) {
        r29 = r36;
        step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
        r37 = r28;
        r6 = r37 === r4;
        r30 = void 0;
        r3 = r6;
        if (!(r6)) {
          r30 = r29;
          r3 = r6;
        }
      }
      r12[5] = r30;
      r29 = void 0;
      if (!(r3)) {
        step = H.next(r28); if (step) { r36 = step.value; } else { r28 = r36 = void 0; };
        r37 = r28;
        r6 = r37 === r4;
        r29 = void 0;
        r3 = r6;
        if (!(r6)) {
          r29 = r36;
          r3 = r6;
        }
      }
      r12[6] = r29;
      if (!(r3)) {
        H.close(r28, false);
      }
      r12 = make34764(r12);
      r28 = [];
      r28[0] = r35;
      r28[1] = r34;
      r28[2] = r33;
      r28[3] = r32;
      r28[4] = r31;
      r28[5] = r30;
      r28[6] = r29;
      r12.__closure = r28;
      r2 = 2883058552508.0;
      r12.__workletHash = r2;
      r12.__initData = r27;
      r12 = Reflect.apply(r25, r4, [r23, r12]);
      r12 = r16.useRef;
      r12 = Reflect.apply(r12, r4, [r1]);
      r23 = r17[5];
      r23 = Reflect.apply(r21, r4, [r23]);
      r28 = r23.dockBottomInset;
      r27 = r9.bottom;
      r25 = r12.current;
      r23 = "android";
      r25 = Reflect.apply(r28, r4, [r23, r27, r25]);
      r23 = r9.bottom;
      if (!(!(r23 > r1))) {
        r9 = r9.bottom;
        r12.current = r9;
      }
      r9 = r16.useRef;
      r12 = Reflect.apply(r9, r4, [r25]);
      r7[10] = r12;
      r9 = r17[5];
      r9 = Reflect.apply(r21, r4, [r9]);
      r23 = r9.settleDockValue;
      r9 = r12.current;
      r9 = Reflect.apply(r23, r4, [r25, r9, r26]);
      r12.current = r9;
      r25 = r16.useCallback;
      r23 = [];
      r23[0] = r24;
      r12 = make28314(r7);
      r25 = Reflect.apply(r25, r4, [r12, r23]);
      r7[11] = r25;
      r26 = r16.useEffect;
      r23 = [];
      r23[0] = r25;
      r12 = make28315(r7);
      r12 = Reflect.apply(r26, r4, [r12, r23]);
      r23 = r16.useEffect;
      r12 = [];
      r12[0] = r25;
      r12[1] = r11;
      r12[2] = r19;
      r11 = make28316(r4);
      r11 = Reflect.apply(r23, r4, [r11, r12]);
      r11 = r17[6];
      r11 = Reflect.apply(r21, r4, [r11]);
      r11 = r11.useSharedValue;
      r11 = Reflect.apply(r11, r4, [r0]);
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r25 = r12.useAnimatedReaction;
      r23 = r18[20];
      r12 = [];
      r12[0] = r23;
      r12[1] = r13;
      r23 = H.scope(null);
      r23[0] = r4;
      r28 = r12;
      r26 = H.begin(r28);
      r12 = r28;
      step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
      r12 = r26;
      r3 = r12 === r4;
      r12 = void 0;
      if (!(r3)) {
        r12 = r27;
      }
      r27 = void 0;
      if (!(r3)) {
        step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
        r29 = r26;
        r6 = r29 === r4;
        r27 = void 0;
        r3 = r6;
        if (!(r6)) {
          r27 = r28;
          r3 = r6;
        }
      }
      r23[0] = r27;
      if (!(r3)) {
        H.close(r26, false);
      }
      r23 = make34766(r23);
      r26 = [];
      r26[0] = r27;
      r23.__closure = r26;
      r0 = 4253036179808.0;
      r23.__workletHash = r0;
      r23.__initData = r12;
      r12 = r18[21];
      r26 = [];
      r26[0] = r12;
      r26[1] = r11;
      r26[2] = r14;
      r12 = H.scope(null);
      r12[0] = r4;
      r12[1] = r4;
      r30 = r26;
      r27 = H.begin(r30);
      r26 = r30;
      step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
      r26 = r27;
      r3 = r26 === r4;
      r26 = void 0;
      if (!(r3)) {
        r26 = r28;
      }
      r29 = void 0;
      if (!(r3)) {
        r28 = r30;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r31 = r27;
        r6 = r31 === r4;
        r29 = void 0;
        r3 = r6;
        if (!(r6)) {
          r29 = r28;
          r3 = r6;
        }
      }
      r12[0] = r29;
      r28 = void 0;
      if (!(r3)) {
        step = H.next(r27); if (step) { r30 = step.value; } else { r27 = r30 = void 0; };
        r31 = r27;
        r6 = r31 === r4;
        r28 = void 0;
        r3 = r6;
        if (!(r6)) {
          r28 = r30;
          r3 = r6;
        }
      }
      r12[1] = r28;
      if (!(r3)) {
        H.close(r27, false);
      }
      r12 = make34767(r12);
      r27 = [];
      r27[0] = r29;
      r27[1] = r28;
      r12.__closure = r27;
      r0 = 14688910454893.0;
      r12.__workletHash = r0;
      r12.__initData = r26;
      r12 = Reflect.apply(r25, r4, [r23, r12]);
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r23 = r12.useAnimatedReaction;
      r25 = r18[22];
      r12 = [];
      r12[0] = r25;
      r12[1] = r14;
      r14 = H.scope(null);
      r14[0] = r4;
      r27 = r12;
      r25 = H.begin(r27);
      r12 = r27;
      step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
      r12 = r25;
      r3 = r12 === r4;
      r12 = void 0;
      if (!(r3)) {
        r12 = r26;
      }
      r26 = void 0;
      if (!(r3)) {
        step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
        r28 = r25;
        r6 = r28 === r4;
        r26 = void 0;
        r3 = r6;
        if (!(r6)) {
          r26 = r27;
          r3 = r6;
        }
      }
      r14[0] = r26;
      if (!(r3)) {
        H.close(r25, false);
      }
      r14 = make34768(r14);
      r25 = [];
      r25[0] = r26;
      r14.__closure = r25;
      r0 = 15147536433876.0;
      r14.__workletHash = r0;
      r14.__initData = r12;
      r12 = r18[23];
      r25 = [];
      r25[0] = r12;
      r25[1] = r13;
      r25[2] = r11;
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.withTiming;
      r25[3] = r12;
      r25[4] = r5;
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.Easing;
      r25[5] = r12;
      r12 = H.scope(null);
      r12[0] = r4;
      r12[1] = r4;
      r12[2] = r4;
      r12[3] = r4;
      r12[4] = r4;
      r32 = r25;
      r26 = H.begin(r32);
      r25 = r32;
      step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
      r25 = r26;
      r5 = r25 === r4;
      r25 = void 0;
      if (!(r5)) {
        r25 = r27;
      }
      r31 = void 0;
      if (!(r5)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r4;
        r31 = void 0;
        r5 = r3;
        if (!(r3)) {
          r31 = r27;
          r5 = r3;
        }
      }
      r12[0] = r31;
      r30 = void 0;
      if (!(r5)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r4;
        r30 = void 0;
        r5 = r3;
        if (!(r3)) {
          r30 = r27;
          r5 = r3;
        }
      }
      r12[1] = r30;
      r29 = void 0;
      if (!(r5)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r3 = r28 === r4;
        r29 = void 0;
        r5 = r3;
        if (!(r3)) {
          r29 = r27;
          r5 = r3;
        }
      }
      r12[2] = r29;
      r28 = void 0;
      if (!(r5)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r33 = r26;
        r3 = r33 === r4;
        r28 = void 0;
        r5 = r3;
        if (!(r3)) {
          r28 = r27;
          r5 = r3;
        }
      }
      r12[3] = r28;
      r27 = void 0;
      if (!(r5)) {
        step = H.next(r26); if (step) { r32 = step.value; } else { r26 = r32 = void 0; };
        r33 = r26;
        r3 = r33 === r4;
        r27 = void 0;
        r5 = r3;
        if (!(r3)) {
          r27 = r32;
          r5 = r3;
        }
      }
      r12[4] = r27;
      if (!(r5)) {
        H.close(r26, false);
      }
      r12 = make34769(r12);
      r26 = [];
      r26[0] = r31;
      r26[1] = r30;
      r26[2] = r29;
      r26[3] = r28;
      r26[4] = r27;
      r12.__closure = r26;
      r0 = 115681322770.0;
      r12.__workletHash = r0;
      r12.__initData = r25;
      r12 = Reflect.apply(r23, r4, [r14, r12]);
      r12 = r17[6];
      r12 = Reflect.apply(r21, r4, [r12]);
      r12 = r12.useAnimatedStyle;
      r23 = r18[24];
      r14 = [];
      r14[0] = r23;
      r14[1] = r24;
      r14[2] = r9;
      r14[3] = r13;
      r5 = r18[7];
      r14[4] = r5;
      r14[5] = r11;
      r11 = H.scope(null);
      r11[0] = r4;
      r11[1] = r4;
      r11[2] = r4;
      r11[3] = r4;
      r11[4] = r4;
      r30 = r14;
      r23 = H.begin(r30);
      r14 = r30;
      step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
      r14 = r23;
      r3 = r14 === r4;
      r14 = void 0;
      if (!(r3)) {
        r14 = r25;
      }
      r29 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r6 = r26 === r4;
        r29 = void 0;
        r3 = r6;
        if (!(r6)) {
          r29 = r25;
          r3 = r6;
        }
      }
      r11[0] = r29;
      r28 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r6 = r26 === r4;
        r28 = void 0;
        r3 = r6;
        if (!(r6)) {
          r28 = r25;
          r3 = r6;
        }
      }
      r11[1] = r28;
      r27 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r6 = r26 === r4;
        r27 = void 0;
        r3 = r6;
        if (!(r6)) {
          r27 = r25;
          r3 = r6;
        }
      }
      r11[2] = r27;
      r26 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r31 = r23;
        r6 = r31 === r4;
        r26 = void 0;
        r3 = r6;
        if (!(r6)) {
          r26 = r25;
          r3 = r6;
        }
      }
      r11[3] = r26;
      r25 = void 0;
      if (!(r3)) {
        step = H.next(r23); if (step) { r30 = step.value; } else { r23 = r30 = void 0; };
        r31 = r23;
        r6 = r31 === r4;
        r25 = void 0;
        r3 = r6;
        if (!(r6)) {
          r25 = r30;
          r3 = r6;
        }
      }
      r11[4] = r25;
      if (!(r3)) {
        H.close(r23, false);
      }
      r11 = make34770(r11);
      r23 = [];
      r23[0] = r29;
      r23[1] = r28;
      r23[2] = r27;
      r23[3] = r26;
      r23[4] = r25;
      r11.__closure = r23;
      r0 = 4749813029335.0;
      r11.__workletHash = r0;
      r11.__initData = r14;
      r12 = Reflect.apply(r12, r4, [r11]);
      r11 = r17[6];
      r11 = Reflect.apply(r21, r4, [r11]);
      r23 = r11.useAnimatedStyle;
      r11 = r18[25];
      r25 = [];
      r25[0] = r11;
      r25[1] = r20;
      r25[2] = r13;
      r25[3] = r24;
      r14 = r18[8];
      r25[4] = r14;
      r25[5] = r9;
      r11 = H.scope(null);
      r11[0] = r4;
      r11[1] = r4;
      r11[2] = r4;
      r11[3] = r4;
      r11[4] = r4;
      r32 = r25;
      r26 = H.begin(r32);
      r25 = r32;
      step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
      r25 = r26;
      r3 = r25 === r4;
      r25 = void 0;
      if (!(r3)) {
        r25 = r27;
      }
      r31 = void 0;
      if (!(r3)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r6 = r28 === r4;
        r31 = void 0;
        r3 = r6;
        if (!(r6)) {
          r31 = r27;
          r3 = r6;
        }
      }
      r11[0] = r31;
      r30 = void 0;
      if (!(r3)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r6 = r28 === r4;
        r30 = void 0;
        r3 = r6;
        if (!(r6)) {
          r30 = r27;
          r3 = r6;
        }
      }
      r11[1] = r30;
      r29 = void 0;
      if (!(r3)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r28 = r26;
        r6 = r28 === r4;
        r29 = void 0;
        r3 = r6;
        if (!(r6)) {
          r29 = r27;
          r3 = r6;
        }
      }
      r11[2] = r29;
      r28 = void 0;
      if (!(r3)) {
        r27 = r32;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r33 = r26;
        r6 = r33 === r4;
        r28 = void 0;
        r3 = r6;
        if (!(r6)) {
          r28 = r27;
          r3 = r6;
        }
      }
      r11[3] = r28;
      r27 = void 0;
      if (!(r3)) {
        step = H.next(r26); if (step) { r32 = step.value; } else { r26 = r32 = void 0; };
        r33 = r26;
        r6 = r33 === r4;
        r27 = void 0;
        r3 = r6;
        if (!(r6)) {
          r27 = r32;
          r3 = r6;
        }
      }
      r11[4] = r27;
      if (!(r3)) {
        H.close(r26, false);
      }
      r11 = make34771(r11);
      r26 = [];
      r26[0] = r31;
      r26[1] = r30;
      r26[2] = r29;
      r26[3] = r28;
      r26[4] = r27;
      r11.__closure = r26;
      r0 = 6802852934978.0;
      r11.__workletHash = r0;
      r11.__initData = r25;
      r11 = Reflect.apply(r23, r4, [r11]);
      r23 = r17[6];
      r23 = Reflect.apply(r21, r4, [r23]);
      r25 = r23.useAnimatedReaction;
      r23 = r18[26];
      r26 = [];
      r26[0] = r23;
      r26[1] = r14;
      r26[2] = r20;
      r26[3] = r13;
      r26[4] = r24;
      r26[5] = r9;
      r23 = H.scope(null);
      r23[0] = r4;
      r23[1] = r4;
      r23[2] = r4;
      r23[3] = r4;
      r23[4] = r4;
      r33 = r26;
      r27 = H.begin(r33);
      r26 = r33;
      step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
      r26 = r27;
      r3 = r26 === r4;
      r26 = void 0;
      if (!(r3)) {
        r26 = r28;
      }
      r32 = void 0;
      if (!(r3)) {
        r28 = r33;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r29 = r27;
        r6 = r29 === r4;
        r32 = void 0;
        r3 = r6;
        if (!(r6)) {
          r32 = r28;
          r3 = r6;
        }
      }
      r23[0] = r32;
      r31 = void 0;
      if (!(r3)) {
        r28 = r33;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r29 = r27;
        r6 = r29 === r4;
        r31 = void 0;
        r3 = r6;
        if (!(r6)) {
          r31 = r28;
          r3 = r6;
        }
      }
      r23[1] = r31;
      r30 = void 0;
      if (!(r3)) {
        r28 = r33;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r29 = r27;
        r6 = r29 === r4;
        r30 = void 0;
        r3 = r6;
        if (!(r6)) {
          r30 = r28;
          r3 = r6;
        }
      }
      r23[2] = r30;
      r29 = void 0;
      if (!(r3)) {
        r28 = r33;
        step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
        r34 = r27;
        r6 = r34 === r4;
        r29 = void 0;
        r3 = r6;
        if (!(r6)) {
          r29 = r28;
          r3 = r6;
        }
      }
      r23[3] = r29;
      r28 = void 0;
      if (!(r3)) {
        step = H.next(r27); if (step) { r33 = step.value; } else { r27 = r33 = void 0; };
        r34 = r27;
        r6 = r34 === r4;
        r28 = void 0;
        r3 = r6;
        if (!(r6)) {
          r28 = r33;
          r3 = r6;
        }
      }
      r23[4] = r28;
      if (!(r3)) {
        H.close(r27, false);
      }
      r23 = make34772(r23);
      r27 = [];
      r27[0] = r32;
      r27[1] = r31;
      r27[2] = r30;
      r27[3] = r29;
      r27[4] = r28;
      r23.__closure = r27;
      r0 = 4911451180191.0;
      r23.__workletHash = r0;
      r23.__initData = r26;
      r27 = r18[27];
      r26 = [];
      r26[0] = r27;
      r26[1] = r22;
      r22 = H.scope(null);
      r22[0] = r4;
      r29 = r26;
      r27 = H.begin(r29);
      r26 = r29;
      step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
      r26 = r27;
      r3 = r26 === r4;
      r26 = void 0;
      if (!(r3)) {
        r26 = r28;
      }
      r28 = void 0;
      if (!(r3)) {
        step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
        r30 = r27;
        r6 = r30 === r4;
        r28 = void 0;
        r3 = r6;
        if (!(r6)) {
          r28 = r29;
          r3 = r6;
        }
      }
      r22[0] = r28;
      if (!(r3)) {
        H.close(r27, false);
      }
      r22 = make34773(r22);
      r27 = [];
      r27[0] = r28;
      r22.__closure = r27;
      r0 = 14168880085017.0;
      r22.__workletHash = r0;
      r22.__initData = r26;
      r22 = Reflect.apply(r25, r4, [r23, r22]);
      r22 = r17[6];
      r22 = Reflect.apply(r21, r4, [r22]);
      r22 = r22.useAnimatedStyle;
      r25 = r18[28];
      r23 = [];
      r23[0] = r25;
      r23[1] = r20;
      r23[2] = r13;
      r23[3] = r24;
      r23[4] = r14;
      r23[5] = r9;
      r14 = H.scope(null);
      r14[0] = r4;
      r14[1] = r4;
      r14[2] = r4;
      r14[3] = r4;
      r14[4] = r4;
      r30 = r23;
      r24 = H.begin(r30);
      r23 = r30;
      step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
      r23 = r24;
      r3 = r23 === r4;
      r23 = void 0;
      if (!(r3)) {
        r23 = r25;
      }
      r29 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r6 = r26 === r4;
        r29 = void 0;
        r3 = r6;
        if (!(r6)) {
          r29 = r25;
          r3 = r6;
        }
      }
      r14[0] = r29;
      r28 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r6 = r26 === r4;
        r28 = void 0;
        r3 = r6;
        if (!(r6)) {
          r28 = r25;
          r3 = r6;
        }
      }
      r14[1] = r28;
      r27 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r6 = r26 === r4;
        r27 = void 0;
        r3 = r6;
        if (!(r6)) {
          r27 = r25;
          r3 = r6;
        }
      }
      r14[2] = r27;
      r26 = void 0;
      if (!(r3)) {
        r25 = r30;
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r31 = r24;
        r6 = r31 === r4;
        r26 = void 0;
        r3 = r6;
        if (!(r6)) {
          r26 = r25;
          r3 = r6;
        }
      }
      r14[3] = r26;
      r25 = void 0;
      if (!(r3)) {
        step = H.next(r24); if (step) { r30 = step.value; } else { r24 = r30 = void 0; };
        r31 = r24;
        r6 = r31 === r4;
        r25 = void 0;
        r3 = r6;
        if (!(r6)) {
          r25 = r30;
          r3 = r6;
        }
      }
      r14[4] = r25;
      if (!(r3)) {
        H.close(r24, false);
      }
      r14 = make34774(r14);
      r24 = [];
      r24[0] = r29;
      r24[1] = r28;
      r24[2] = r27;
      r24[3] = r26;
      r24[4] = r25;
      r14.__closure = r24;
      r0 = 16194881198565.0;
      r14.__workletHash = r0;
      r14.__initData = r23;
      r14 = Reflect.apply(r22, r4, [r14]);
      r17 = r17[6];
      r17 = Reflect.apply(r21, r4, [r17]);
      r17 = r17.useAnimatedStyle;
      r21 = r18[29];
      r18 = [];
      r18[0] = r21;
      r18[1] = r20;
      r18[2] = r5;
      r18[3] = r13;
      r13 = H.scope(null);
      r13[0] = r4;
      r13[1] = r4;
      r13[2] = r4;
      r24 = r18;
      r20 = H.begin(r24);
      r18 = r24;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r18 = r20;
      r5 = r18 === r4;
      r18 = void 0;
      if (!(r5)) {
        r18 = r21;
      }
      r23 = void 0;
      if (!(r5)) {
        r21 = r24;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r22 = r20;
        r3 = r22 === r4;
        r23 = void 0;
        r5 = r3;
        if (!(r3)) {
          r23 = r21;
          r5 = r3;
        }
      }
      r13[0] = r23;
      r22 = void 0;
      if (!(r5)) {
        r21 = r24;
        step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
        r25 = r20;
        r3 = r25 === r4;
        r22 = void 0;
        r5 = r3;
        if (!(r3)) {
          r22 = r21;
          r5 = r3;
        }
      }
      r13[1] = r22;
      r21 = void 0;
      if (!(r5)) {
        step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
        r25 = r20;
        r3 = r25 === r4;
        r21 = void 0;
        r5 = r3;
        if (!(r3)) {
          r21 = r24;
          r5 = r3;
        }
      }
      r13[2] = r21;
      if (!(r5)) {
        H.close(r20, false);
      }
      r13 = make34775(r13);
      r20 = [];
      r20[0] = r23;
      r20[1] = r22;
      r20[2] = r21;
      r13.__closure = r20;
      r0 = 10199358521196.0;
      r13.__workletHash = r0;
      r13.__initData = r18;
      r13 = Reflect.apply(r17, r4, [r13]);
      r18 = r16.useCallback;
      r17 = [];
      r17[0] = r19;
      r17[1] = r10;
      r10 = make28317(r7);
      r10 = Reflect.apply(r18, r4, [r10, r17]);
      r7[12] = r10;
      r17 = r16.useEffect;
      r16 = [];
      r16[0] = r10;
      r7 = make28318(r7);
      r7 = Reflect.apply(r17, r4, [r7, r16]);
      r7 = {keyboardOffset: null, floatingAnchorAnimatedStyle: null, statsKeyboardStyle: null, listKeyboardShiftStyle: null, composerWallpaperStyle: null, dismissKeyboard: null, anchorBottomInset: null, keyboardClaimed: null};
      r15 = r15.current;
      r7.keyboardOffset = r15;
      r7.floatingAnchorAnimatedStyle = r14;
      r7.statsKeyboardStyle = r13;
      r7.listKeyboardShiftStyle = r12;
      r7.composerWallpaperStyle = r11;
      r7.dismissKeyboard = r10;
      r7.anchorBottomInset = r9;
      r7.keyboardClaimed = r8;
      return r7;
    }, env);
  }

  // F28309
  function make28309(env) {
    return H.capture(function fn28309(arg1) {
      const value = env[1];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F28310
  function make28310(env) {
    return H.capture(function fn28310(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r8 = arg1;
      r0 = 0;
      if (!(r8 <= r0)) {
        r4 = r3[3];
        r5 = r4.current;
        if (r5) {
          r1 = false;
          r4.current = r1;
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[3];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = r4.releaseStreamAfter;
          r4 = Reflect.apply(r4, r1, [r0]);
        }
        r5 = env.p;
        r6 = r5[0];
        r4 = r5[1];
        r4 = r4[5];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r7 = r4.settleDockValue;
        r4 = r3[2];
        r6 = r4.current;
        r5 = r5[5];
        r5 = Reflect.apply(r7, r1, [r8, r6, r5]);
        r6 = r4.current;
        if (!(r5 === r6)) {
          r4.current = r5;
          r4 = r3[4];
          r4 = Reflect.apply(r4, r1, [r5]);
          return r1;
        }
        return r1;
      }
      r4 = r3[2];
      r5 = r4.current;
      if (!(!(r5 > r0))) {
        r6 = env.p;
        r7 = r6[0];
        r5 = r6[1];
        r5 = r5[3];
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r5.freezeStream;
        r5 = Reflect.apply(r5, r2, []);
        r7 = r6[0];
        r5 = r6[1];
        r5 = r5[4];
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r5.hasNativeKeyboardDock;
        if (!(r5)) {
          r7 = r6[0];
          r5 = r6[1];
          r5 = r5[3];
          r5 = Reflect.apply(r7, r2, [r5]);
          r5 = r5.releaseStreamAfter;
          r1 = r6[10];
          r5 = Reflect.apply(r5, r2, [r1]);
        } else {
          r5 = r3[3];
          r1 = true;
          r5.current = r1;
        }
      }
      r4.current = r0;
      r3 = r3[4];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      return r1;
    }, env);
  }

  // F28311
  function make28311(env) {
    return H.capture(function fn28311() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_isKeyboardClaimed = value4.isKeyboardClaimed;
      return get_isKeyboardClaimed();
    }, env);
  }

  // F28312
  function make28312(env) {
    return H.capture(function fn28312() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r8 = r4[5];
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r7 = r5[7];
      r2 = void 0;
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.isKeyboardClaimed;
      r7 = Reflect.apply(r7, r2, []);
      r0 = 0;
      if (r7) {
        r0 = 1;
      }
      r8.value = r0;
      r7 = r4[6];
      r8 = r8.value;
      r0 = 1;
      r3 = r8 === r0;
      r7 = Reflect.apply(r7, r2, [r3]);
      r5 = r5[7];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.subscribeKeyboardClaim;
      r4 = make34755(r4);
      r4 = Reflect.apply(r5, r2, [r4]);
      return r4;
    }, env);
  }

  // F28313
  function make28313(env) {
    return H.capture(function fn28313() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[3];
      const get_AppState = value.AppState;
      const get_addEventListener = get_AppState.addEventListener;
      const value2 = make34760(env);
      const value3 = Reflect.apply(get_addEventListener, get_AppState, ["change", value2]);
      scope[0] = value3;
      return make34761(scope);
    }, env);
  }

  // F28314
  function make28314(env) {
    return H.capture(function fn28314(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r11 = env.p;
      r5 = r11[0];
      r3 = r11[1];
      r4 = r3[9];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r7 = r4.beginActionWork;
      r4 = "center";
      r10 = Reflect.apply(r7, r1, [r4]);
      r7 = r6[0];
      r4 = 0;
      r12 = 0;
      if (r7) {
        r12 = r7.value;
      }
      r8 = arg1;
      r7 = r3[9];
      r7 = Reflect.apply(r5, r1, [r7]);
      r9 = r7.endActionPhase;
      r7 = "composer:read-anchor-covered";
      r7 = Reflect.apply(r9, r1, [r7, r10]);
      r2 = r8 > r4;
      r4 = 0;
      if (r2) {
        r7 = globalThis;
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r7 = r6[10];
        r7 = r7.current;
        r2 = r11[7];
        r11 = r8 + r2;
        r0 = r11 - r12;
        r4 = Reflect.apply(r9, r10, [r7, r0]);
      }
      r7 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.abs;
      r6 = r6[7];
      r7 = r6.current;
      r7 = r4 - r7;
      r7 = Reflect.apply(r9, r10, [r7]);
      r0 = 0.5;
      if (!(!(r7 > r0))) {
        r6.current = r4;
        r6 = r3[9];
        r6 = Reflect.apply(r5, r1, [r6]);
        r7 = r6.traceMark;
        r6 = "composer:anchor-lift-js";
        r6 = Reflect.apply(r7, r1, [r6, r4, r8]);
        r3 = r3[8];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.setAnchorLayoutLift;
        r3 = Reflect.apply(r3, r1, [r4]);
      }
      return r1;
    }, env);
  }

  // F28315
  function make28315(env) {
    return H.capture(function fn28315() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_subscribeKeyboardDockSettled = value4.subscribeKeyboardDockSettled;
      const value5 = make34765(env);
      return get_subscribeKeyboardDockSettled(value5);
    }, env);
  }

  // F28316
  function make28316(env) {
    return H.capture(function fn28316() {
      return void 0;
    }, env);
  }

  // F28317
  function make28317(env) {
    return H.capture(function fn28317() {
      const get_p = env.p;
      const value = get_p[3];
      const get_Keyboard = value.Keyboard;
      const get_dismiss = get_Keyboard.dismiss;
      Reflect.apply(get_dismiss, get_Keyboard, []);
      const value2 = env[9];
      value2.value = 1;
      const value3 = env[2];
      value3.current = 0;
      const value4 = env[7];
      value4.current = 0;
      const value5 = get_p[0];
      const value6 = get_p[1];
      const value7 = value6[8];
      const value8 = value5(value7);
      const get_setAnchorLayoutLift = value8.setAnchorLayoutLift;
      get_setAnchorLayoutLift(0);
      const value9 = env[4];
      value9(0);
      return void 0;
    }, env);
  }

  // F28318
  function make28318(env) {
    return H.capture(function fn28318() {
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      const value2 = env[12];
      Reflect.apply(get_add, value, [value2]);
      return make34776(env);
    }, env);
  }

  // F28319 · anchorLift
  function make28319(env) {
    return H.capture(function anchorLift(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r1 = arg3;
      r0 = 0;
      if (!(r6 <= r0)) {
        r2 = env;
        r5 = arg2;
        r3 = globalThis;
        r4 = H.globalValue("Math");
        r3 = r4.max;
        r2 = r2[0];
        r2 = r6 + r2;
        r2 = r2 - r5;
        r2 = Reflect.apply(r3, r4, [r1, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F34755
  function make34755(env) {
    return H.capture(function fn34755() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[7];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.isKeyboardClaimed;
      r4 = Reflect.apply(r4, r2, []);
      r5 = r3[5];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r5.value = r0;
      r3 = r3[6];
      r3 = Reflect.apply(r3, r2, [r4]);
      return r2;
    }, env);
  }

  // F34756 · useKeyboardDockTs2
  function make34756(env) {
    return H.capture(function useKeyboardDockTs2() {
      const value = env[0];
      const get_height = value.height;
      return get_height.value;
    }, env);
  }

  // F34757 · useKeyboardDockTs3
  function make34757(env) {
    return H.capture(function useKeyboardDockTs3(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r2 = r2[0];
      r3 = r2.value;
      r0 = 0;
      if (!(r3 === r0)) {
        r4 = arg2;
        r1 = null;
        if (!(r4 === r1)) {
          r3 = arg1;
          if (!(!(r3 > r4))) {
            r2.value = r0;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34758 · useKeyboardDockTs4
  function make34758(env) {
    return H.capture(function useKeyboardDockTs4() {
      const value = env[0];
      const get_state = value.state;
      return get_state.value;
    }, env);
  }

  // F34759 · useKeyboardDockTs5
  function make34759(env) {
    return H.capture(function useKeyboardDockTs5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg2;
      r0 = null;
      if (!(r1 === r0)) {
        r5 = arg1;
        if (!(r5 === r1)) {
          r3 = env;
          r2 = r3[0];
          r1 = r3[1];
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
          r1 = r3[2];
          r4 = r1.OPEN;
          r1 = 0;
          if (!(!(r5 === r4))) {
            r3 = r3[3];
            r3 = r3.height;
            r1 = r3.value;
          }
          r1 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34760
  function make34760(env) {
    return H.capture(function fn34760(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = "active";
      r3 = arg1;
      if (!(r3 === r4)) {
        r3 = r2[8];
        r0 = 0;
        r3.value = r0;
        r3 = r2[9];
        r3.value = r0;
        r3 = r2[2];
        r3.current = r0;
        r3 = r2[3];
        r1 = false;
        r3.current = r1;
        r3 = r2[7];
        r3.current = r0;
        r3 = env.p;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[8];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.setAnchorLayoutLift;
        r4 = Reflect.apply(r4, r1, [r0]);
        r4 = r2[4];
        r4 = Reflect.apply(r4, r1, [r0]);
        r3 = r3[3];
        r4 = r3.Keyboard;
        r3 = r4.dismiss;
        r3 = Reflect.apply(r3, r4, []);
        return r1;
      }
      r2 = r2[8];
      r0 = 1;
      r2.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34761
  function make34761(env) {
    return H.capture(function fn34761() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F34762 · useKeyboardDockTs6
  function make34762(env) {
    return H.capture(function useKeyboardDockTs6() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[0];
      r2 = r2.value;
      if (r2) {
        r2 = r1[1];
        r2 = r2.value;
        r0 = 1;
        if (!(r2 === r0)) {
          r2 = r1[2];
          if (!(r2)) {
            r2 = r1[4];
            r2 = r2.height;
            r2 = r2.value;
            return r2;
          }
          r1 = r1[3];
          r1 = r1.value;
          return r1;
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F34763 · useKeyboardDockTs7
  function make34763(env) {
    return H.capture(function useKeyboardDockTs7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r1 = r2[2];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      } else {
        r2 = r2[1];
        r1 = r2.value;
      }
      return r1;
    }, env);
  }

  // F34764 · useKeyboardDockTs8
  function make34764(env) {
    return H.capture(function useKeyboardDockTs8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r6 = r5[0];
      r2 = r5[1];
      r4 = r2.value;
      r3 = r5[2];
      r0 = void 0;
      r1 = arg1;
      r4 = Reflect.apply(r6, r0, [r1, r4, r3]);
      r1 = globalThis;
      r6 = H.globalValue("Math");
      r3 = r6.abs;
      r1 = r2.value;
      r1 = r4 - r1;
      r3 = Reflect.apply(r3, r6, [r1]);
      r1 = r5[3];
      if (!(r3 > r1)) {
        r2.value = r4;
      } else {
        r3 = r5[4];
        r1 = {duration: null, easing: null};
        r6 = r5[5];
        r1.duration = r6;
        r7 = r5[6];
        r6 = r7.out;
        r5 = r7.cubic;
        r5 = Reflect.apply(r6, r7, [r5]);
        r1.easing = r5;
        r1 = Reflect.apply(r3, r0, [r4, r1]);
        r2.value = r1;
      }
      return r0;
    }, env);
  }

  // F34765
  function make34765(env) {
    return H.capture(function fn34765(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r6 = r3[11];
      r5 = r4.height;
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r4 = r4.height;
      r0 = 0;
      if (!(!(r4 <= r0))) {
        r3 = r3[3];
        r4 = r3.current;
        if (r4) {
          r2 = false;
          r3.current = r2;
          r4 = env.p;
          r5 = r4[0];
          r3 = r4[1];
          r3 = r3[3];
          r3 = Reflect.apply(r5, r1, [r3]);
          r3 = r3.releaseStreamAfter;
          r2 = r4[9];
          r3 = Reflect.apply(r3, r1, [r2]);
        }
      }
      return r1;
    }, env);
  }

  // F34766 · useKeyboardDockTs9
  function make34766(env) {
    return H.capture(function useKeyboardDockTs9() {
      const value = env[0];
      return value.value;
    }, env);
  }

  // F34767 · useKeyboardDockTs10
  function make34767(env) {
    return H.capture(function useKeyboardDockTs10(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg2;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r0 = 0;
      if (!(r2 > r0)) {
        r2 = arg1;
        if (!(r2 <= r0)) {
          r2 = env;
          r3 = r2[0];
          r4 = r2[1];
          r2 = 1;
          if (r4) {
            r2 = r4.value;
          }
          r3.value = r2;
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34768 · useKeyboardDockTs11
  function make34768(env) {
    return H.capture(function useKeyboardDockTs11() {
      var r0, r1;
      r0 = env;
      r1 = r0[0];
      r0 = 0;
      if (r1) {
        r0 = r1.value;
      }
      return r0;
    }, env);
  }

  // F34769 · useKeyboardDockTs12
  function make34769(env) {
    return H.capture(function useKeyboardDockTs12(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = 0;
      r3 = arg2;
      if (!(!(r3 === r1))) {
        r3 = arg1;
        r0 = 1;
        if (!(!(r3 === r0))) {
          r6 = env;
          r3 = r6[0];
          r3 = r3.value;
          if (!(r3 <= r1)) {
            r4 = r6[1];
            r5 = r6[2];
            r3 = {duration: null, easing: null};
            r7 = r6[3];
            r3.duration = r7;
            r8 = r6[4];
            r7 = r8.out;
            r6 = r8.cubic;
            r6 = Reflect.apply(r7, r8, [r6]);
            r3.easing = r6;
            r2 = void 0;
            r3 = Reflect.apply(r5, r2, [r0, r3]);
            r4.value = r3;
            return r2;
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F34770 · useKeyboardDockTs13
  function make34770(env) {
    return H.capture(function useKeyboardDockTs13() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r1 = r4[0];
      r0 = 0;
      r6 = 0;
      if (r1) {
        r6 = r1.value;
      }
      r5 = globalThis;
      r3 = H.globalValue("Math");
      r2 = r3.max;
      r7 = r4[1];
      r1 = r4[2];
      r8 = r1.value;
      r1 = r4[3];
      r1 = r8 + r1;
      r1 = r1 - r6;
      r2 = Reflect.apply(r2, r3, [r7, r1]);
      r1 = {transform: null};
      r3 = {translateY: null};
      r4 = r4[4];
      r4 = r4.value;
      r4 = -r4;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r2 = r2 - r7;
      r2 = Reflect.apply(r5, r6, [r0, r2]);
      r2 = r4 * r2;
      r3.translateY = r2;
      r2 = [];
      r2[0] = r3;
      r1.transform = r2;
      return r1;
    }, env);
  }

  // F34771 · useKeyboardDockTs14
  function make34771(env) {
    return H.capture(function useKeyboardDockTs14() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r2 = r5[0];
      r2 = r2.value;
      if (!(r2)) {
        r2 = r5[1];
        r4 = r2.value;
        r0 = 0;
        if (!(r4 <= r0)) {
          r2 = r5[2];
          r3 = 0;
          if (r2) {
            r3 = r2.value;
          }
          r2 = r5[3];
          r7 = r5[4];
          r1 = void 0;
          r3 = Reflect.apply(r2, r1, [r4, r3, r7]);
          r2 = {transform: null};
          r4 = {translateY: null};
          r5 = globalThis;
          r6 = H.globalValue("Math");
          r5 = r6.max;
          r3 = r3 - r7;
          r3 = Reflect.apply(r5, r6, [r0, r3]);
          r4.translateY = r3;
          r3 = [];
          r3[0] = r4;
          r2.transform = r3;
          return r2;
        }
        r2 = {transform: null};
        r3 = [];
        r4 = {translateY: 0};
        r3[0] = r4;
        r2.transform = r3;
        return r2;
      }
      r2 = {transform: null};
      r3 = [];
      r4 = {translateY: 0};
      r3[0] = r4;
      r2.transform = r3;
      return r2;
    }, env);
  }

  // F34772 · useKeyboardDockTs15
  function make34772(env) {
    return H.capture(function useKeyboardDockTs15() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = r1[0];
      r2 = r1[1];
      r5 = r2.value;
      r2 = 0;
      if (!(r5)) {
        r5 = r1[2];
        r2 = r5.value;
      }
      r5 = r1[3];
      r3 = 0;
      if (r5) {
        r3 = r5.value;
      }
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r2, r3, r1]);
      return r1;
    }, env);
  }

  // F34773 · useKeyboardDockTs16
  function make34773(env) {
    return H.capture(function useKeyboardDockTs16(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[0];
      if (r2) {
        r1 = arg1;
        r2.value = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34774 · useKeyboardDockTs17
  function make34774(env) {
    return H.capture(function useKeyboardDockTs17() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = r2[0];
      r1 = r1.value;
      r5 = 0;
      if (!(r1)) {
        r1 = r2[1];
        r5 = r1.value;
      }
      r1 = r2[2];
      r6 = 0;
      if (r1) {
        r6 = r1.value;
      }
      r1 = {transform: null};
      r3 = {translateY: null};
      r4 = r2[3];
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r5, r6, r2]);
      r2 = -r2;
      r3.translateY = r2;
      r2 = [];
      r2[0] = r3;
      r1.transform = r2;
      return r1;
    }, env);
  }

  // F34775 · useKeyboardDockTs18
  function make34775(env) {
    return H.capture(function useKeyboardDockTs18() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r1 = r0[0];
      r2 = r1.value;
      r1 = 0;
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("Math");
        r3 = r4.min;
        r2 = r0[1];
        r0 = r0[2];
        r0 = r0.value;
        r1 = Reflect.apply(r3, r4, [r2, r0]);
      }
      r0 = {transform: null};
      r2 = {translateY: null};
      r2.translateY = r1;
      r1 = [];
      r1[0] = r2;
      r0.transform = r1;
      return r0;
    }, env);
  }

  // F34776
  function make34776(env) {
    return H.capture(function fn34776() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[12];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2670(void 0);
};
