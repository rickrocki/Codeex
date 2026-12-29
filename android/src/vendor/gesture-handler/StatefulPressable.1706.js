// Metro 1706 · StatefulPressable
module.exports = function(H) {
  // F1707
  function make1707(env) {
    return H.capture(function module1706(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      scope[5] = 500;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const get_isTestEnv = imported5.isTestEnv;
      const value8 = get_isTestEnv();
      scope[6] = value8;
      scope[7] = make11779(void 0);
      const value9 = {code: "(function pnpm_StatefulPressableTsx1(event){let[hoverOutTimeout,delayHoverIn,hoverInTimeout,onHoverIn,gestureToPressableEvent]=this.__closure;var _onHoverIn2;if(hoverOutTimeout.current){clearTimeout(hoverOutTimeout.current);}if(delayHoverIn){hoverInTimeout.current=setTimeout(function(){var _onHoverIn;return(_onHoverIn=onHoverIn)===null||_onHoverIn===void 0?void 0:_onHoverIn(gestureToPressableEvent(event));},delayHoverIn);return;}(_onHoverIn2=onHoverIn)===null||_onHoverIn2===void 0||_onHoverIn2(gestureToPressableEvent(event));})"};
      scope[8] = value9;
      const value10 = {code: "(function pnpm_StatefulPressableTsx2(event){let[hoverInTimeout,delayHoverOut,hoverOutTimeout,onHoverOut,gestureToPressableEvent]=this.__closure;var _onHoverOut2;if(hoverInTimeout.current){clearTimeout(hoverInTimeout.current);}if(delayHoverOut){hoverOutTimeout.current=setTimeout(function(){var _onHoverOut;return(_onHoverOut=onHoverOut)===null||_onHoverOut===void 0?void 0:_onHoverOut(gestureToPressableEvent(event));},delayHoverOut);return;}(_onHoverOut2=onHoverOut)===null||_onHoverOut2===void 0||_onHoverOut2(gestureToPressableEvent(event));})"};
      scope[9] = value10;
      const value11 = {code: "(function pnpm_StatefulPressableTsx3(event){let[captureKeyboardDismiss,dropKeyboardTapRef,gestureTouchToPressableEvent,stateMachine,StateMachineEvent]=this.__closure;captureKeyboardDismiss();if(dropKeyboardTapRef.current){return;}const pressableEvent=gestureTouchToPressableEvent(event);stateMachine.handleEvent(StateMachineEvent.LONG_PRESS_TOUCHES_DOWN,pressableEvent);})"};
      scope[10] = value11;
      const value12 = {code: "(function pnpm_StatefulPressableTsx4(){let[cancelLongPress]=this.__closure;cancelLongPress();})"};
      scope[11] = value12;
      const value13 = {code: "(function pnpm_StatefulPressableTsx5(event){let[gestureTouchToPressableEvent,stateMachine,handlePressOut]=this.__closure;const pressableEvent=gestureTouchToPressableEvent(event);stateMachine.reset();handlePressOut(pressableEvent,false);})"};
      scope[12] = value13;
      const value14 = {code: "(function pnpm_StatefulPressableTsx6(event){let[Platform,stateMachine,StateMachineEvent,handleFinalize]=this.__closure;if(Platform.OS!=='web'){return;}stateMachine.handleEvent(event.canceled?StateMachineEvent.CANCEL:StateMachineEvent.FINALIZE);handleFinalize();})"};
      scope[13] = value14;
      const value15 = {code: "(function pnpm_StatefulPressableTsx7(event){let[Platform,gestureTouchToPressableEvent,stateMachine,handlePressOut]=this.__closure;if(Platform.OS!=='macos'&&Platform.OS!=='web'){const pressableEvent=gestureTouchToPressableEvent(event);stateMachine.reset();handlePressOut(pressableEvent,false);}})"};
      scope[14] = value15;
      const value16 = {code: "(function pnpm_StatefulPressableTsx8(){let[captureKeyboardDismiss,dropKeyboardTapRef,Platform,handlePressIn,viewCenterToPressableEvent,dimensions,isScreenReaderEnabled,stateMachine,StateMachineEvent]=this.__closure;captureKeyboardDismiss();if(dropKeyboardTapRef.current){return;}if(Platform.isTV){handlePressIn(viewCenterToPressableEvent(dimensions.current),true);return;}if(Platform.OS==='android'&&isScreenReaderEnabled){stateMachine.handleEvent(StateMachineEvent.NATIVE_BEGIN,viewCenterToPressableEvent(dimensions.current));return;}stateMachine.handleEvent(StateMachineEvent.NATIVE_BEGIN);})"};
      scope[15] = value16;
      const value17 = {code: "(function pnpm_StatefulPressableTsx9(){let[Platform,stateMachine,StateMachineEvent]=this.__closure;if(!Platform.isTV&&Platform.OS!=='android'){stateMachine.handleEvent(StateMachineEvent.NATIVE_START);}})"};
      scope[16] = value17;
      const value18 = {code: "(function pnpm_StatefulPressableTsx10(event){let[Platform,handlePressOut,viewCenterToPressableEvent,dimensions,handleFinalize,stateMachine,StateMachineEvent,isCurrentlyPressed,pressInEventRef,dropKeyboardTapRef,dismissKeyboardForDroppedTap]=this.__closure;if(Platform.OS==='web'){return;}if(Platform.isTV){handlePressOut(viewCenterToPressableEvent(dimensions.current),!event.canceled);handleFinalize();return;}stateMachine.handleEvent(event.canceled?StateMachineEvent.CANCEL:StateMachineEvent.FINALIZE);if(event.canceled&&isCurrentlyPressed.current){var _pressInEventRef$curr;handlePressOut((_pressInEventRef$curr=pressInEventRef.current)!==null&&_pressInEventRef$curr!==void 0?_pressInEventRef$curr:viewCenterToPressableEvent(dimensions.current),false);return;}if(!event.canceled&&dropKeyboardTapRef.current){dismissKeyboardForDroppedTap();}handleFinalize();})"};
      scope[17] = value18;
      exports.default = make11780(scope);
      return void 0;
    }, env);
  }

  // F11779 · noop
  function make11779(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F11780 · StatefulPressable
  function make11780(env) {
    return H.capture(function StatefulPressable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, step;
      r17 = env;
      r8 = H.scope(env);
      r11 = arg1;
      r29 = r11.testOnly_pressed;
      r33 = r11.hitSlop;
      r8[0] = r33;
      r27 = r11.pressRetentionOffset;
      r8[1] = r27;
      r16 = r11.delayHoverIn;
      r47 = r11.delayHoverOut;
      r30 = r11.delayLongPress;
      r8[2] = r30;
      r34 = r11.unstable_pressDelay;
      r8[3] = r34;
      r21 = r11.onHoverIn;
      r19 = r11.onHoverOut;
      r25 = r11.onPress;
      r8[4] = r25;
      r24 = r11.onPressIn;
      r8[5] = r24;
      r23 = r11.onPressOut;
      r8[6] = r23;
      r22 = r11.onLongPress;
      r8[7] = r22;
      r13 = r11.onLayout;
      r8[8] = r13;
      r15 = r11.style;
      r14 = r11.children;
      r26 = r11.android_disableSound;
      r20 = r11.android_ripple;
      r8[9] = r20;
      r18 = r11.disabled;
      r28 = r11.accessible;
      r37 = r11.simultaneousWith;
      r35 = r11.requireToFail;
      r36 = r11.block;
      r31 = r11.ref;
      r9 = r11.immediatePressOut;
      r62 = {};
      r6 = null;
      r60 = Object.setPrototypeOf({testOnly_pressed: 0, hitSlop: 0, pressRetentionOffset: 0, delayHoverIn: 0, delayHoverOut: 0, delayLongPress: 0, unstable_pressDelay: 0, onHoverIn: 0, onHoverOut: 0, onPress: 0, onPressIn: 0, onPressOut: 0, onLongPress: 0, onLayout: 0, style: 0, children: 0, android_disableSound: 0, android_ripple: 0, disabled: 0, accessible: 0, simultaneousWith: 0, requireToFail: 0, block: 0, ref: 0, immediatePressOut: 0}, r6);
      r61 = r11;
      r32 = H.spread(r62, r61, r60);
      r9 = r17[2];
      r10 = r9.useState;
      r7 = false;
      r2 = void 0;
      r10 = Reflect.apply(r10, r2, [r7]);
      r38 = r10;
      r11 = H.begin(r38);
      r10 = r38;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r5 = r10 === r2;
      r10 = void 0;
      if (!(r5)) {
        r10 = r12;
      }
      r12 = void 0;
      if (!(r5)) {
        step = H.next(r11); if (step) { r38 = step.value; } else { r11 = r38 = void 0; };
        r39 = r11;
        r4 = r39 === r2;
        r12 = void 0;
        r5 = r4;
        if (!(r4)) {
          r12 = r38;
          r5 = r4;
        }
      }
      r8[10] = r12;
      if (!(r5)) {
        H.close(r11, false);
      }
      r11 = r9.useRef;
      r11 = Reflect.apply(r11, r2, [r6]);
      r8[11] = r11;
      r11 = r9.useRef;
      r11 = Reflect.apply(r11, r2, [r6]);
      r8[12] = r11;
      r11 = r9.useRef;
      r5 = true;
      r11 = Reflect.apply(r11, r2, [r5]);
      r8[13] = r11;
      r39 = r9.use;
      r12 = r17[0];
      r11 = r17[1];
      r38 = r11[5];
      r38 = Reflect.apply(r12, r2, [r38]);
      r38 = r38.JSResponderContext;
      r39 = Reflect.apply(r39, r2, [r38]);
      r8[14] = r39;
      r38 = r9.useRef;
      r41 = Reflect.apply(r38, r2, [r7]);
      r8[15] = r41;
      r38 = r9.useRef;
      r40 = Reflect.apply(r38, r2, [r6]);
      r8[16] = r40;
      r42 = r9.useRef;
      r38 = {width: 0, height: 0};
      r44 = Reflect.apply(r42, r2, [r38]);
      r8[17] = r44;
      r38 = r9.useRef;
      r38 = Reflect.apply(r38, r2, [r6]);
      r8[18] = r38;
      r43 = r9.useMemo;
      r42 = [];
      r42[0] = r33;
      r33 = make23342(r8);
      r45 = Reflect.apply(r43, r2, [r33, r42]);
      r8[19] = r45;
      r42 = r9.useMemo;
      r33 = [];
      r33[0] = r27;
      r27 = make23343(r8);
      r33 = Reflect.apply(r42, r2, [r27, r33]);
      r27 = r11[6];
      r27 = Reflect.apply(r12, r2, [r27]);
      r27 = r27.addInsets;
      r27 = Reflect.apply(r27, r2, [r45, r33]);
      r43 = r9.useCallback;
      r42 = [];
      r33 = make23344(r8);
      r33 = Reflect.apply(r43, r2, [r33, r42]);
      r8[20] = r33;
      r46 = r9.useCallback;
      r43 = [];
      r42 = make23345(r8);
      r42 = Reflect.apply(r46, r2, [r42, r43]);
      r8[21] = r42;
      r46 = r9.useCallback;
      r43 = [];
      r43[0] = r22;
      r43[1] = r33;
      r43[2] = r30;
      r30 = make23346(r8);
      r30 = Reflect.apply(r46, r2, [r30, r43]);
      r8[22] = r30;
      r46 = r9.useCallback;
      r43 = [];
      r43[0] = r24;
      r43[1] = r30;
      r30 = make23347(r8);
      r30 = Reflect.apply(r46, r2, [r30, r43]);
      r8[23] = r30;
      r46 = r9.useCallback;
      r43 = [];
      r43[0] = r42;
      r43[1] = r33;
      r42 = make23348(r8);
      r43 = Reflect.apply(r46, r2, [r42, r43]);
      r8[24] = r43;
      r46 = r9.useCallback;
      r42 = [];
      r42[0] = r39;
      r39 = make23349(r8);
      r49 = Reflect.apply(r46, r2, [r39, r42]);
      r42 = r9.useCallback;
      r39 = [];
      r39[0] = r30;
      r39[1] = r45;
      r39[2] = r34;
      r34 = make23350(r8);
      r48 = Reflect.apply(r42, r2, [r34, r39]);
      r8[25] = r48;
      r39 = r9.useCallback;
      r34 = [];
      r34[0] = r43;
      r34[1] = r30;
      r34[2] = r25;
      r34[3] = r23;
      r30 = make23351(r8);
      r45 = Reflect.apply(r39, r2, [r30, r34]);
      r8[26] = r45;
      r39 = r9.useMemo;
      r34 = [];
      r30 = make23352(r17);
      r42 = Reflect.apply(r39, r2, [r30, r34]);
      r8[27] = r42;
      r30 = r11[8];
      r30 = Reflect.apply(r12, r2, [r30]);
      r30 = r30.useIsScreenReaderEnabled;
      r39 = Reflect.apply(r30, r2, []);
      r8[28] = r39;
      r46 = r9.useEffect;
      r34 = [];
      r34[0] = r48;
      r34[1] = r45;
      r34[2] = r42;
      r34[3] = r39;
      r30 = make23353(r8);
      r30 = Reflect.apply(r46, r2, [r30, r34]);
      r30 = r9.useRef;
      r50 = Reflect.apply(r30, r2, [r6]);
      r8[29] = r50;
      r30 = r9.useRef;
      r34 = Reflect.apply(r30, r2, [r6]);
      r8[30] = r34;
      r51 = r9.useEffect;
      r46 = [];
      r30 = make23354(r8);
      r30 = Reflect.apply(r51, r2, [r30, r46]);
      r30 = r11[10];
      r30 = Reflect.apply(r12, r2, [r30]);
      r30 = r30.useHoverGesture;
      r46 = r17[8];
      r51 = [];
      r51[0] = r46;
      r51[1] = r34;
      r51[2] = r16;
      r51[3] = r50;
      r51[4] = r21;
      r16 = r11[6];
      r16 = Reflect.apply(r12, r2, [r16]);
      r16 = r16.gestureToPressableEvent;
      r51[5] = r16;
      r46 = H.scope(null);
      r46[0] = r2;
      r46[1] = r2;
      r46[2] = r2;
      r46[3] = r2;
      r46[4] = r2;
      r52 = r51;
      r16 = H.begin(r52);
      r51 = r52;
      step = H.next(r16); if (step) { r53 = step.value; } else { r16 = r53 = void 0; };
      r51 = r16;
      r4 = r51 === r2;
      r51 = void 0;
      if (!(r4)) {
        r51 = r53;
      }
      r57 = void 0;
      if (!(r4)) {
        r53 = r52;
        step = H.next(r16); if (step) { r53 = step.value; } else { r16 = r53 = void 0; };
        r54 = r16;
        r1 = r54 === r2;
        r57 = void 0;
        r4 = r1;
        if (!(r1)) {
          r57 = r53;
          r4 = r1;
        }
      }
      r46[0] = r57;
      r56 = void 0;
      if (!(r4)) {
        r53 = r52;
        step = H.next(r16); if (step) { r53 = step.value; } else { r16 = r53 = void 0; };
        r54 = r16;
        r1 = r54 === r2;
        r56 = void 0;
        r4 = r1;
        if (!(r1)) {
          r56 = r53;
          r4 = r1;
        }
      }
      r46[1] = r56;
      r55 = void 0;
      if (!(r4)) {
        r53 = r52;
        step = H.next(r16); if (step) { r53 = step.value; } else { r16 = r53 = void 0; };
        r54 = r16;
        r1 = r54 === r2;
        r55 = void 0;
        r4 = r1;
        if (!(r1)) {
          r55 = r53;
          r4 = r1;
        }
      }
      r46[2] = r55;
      r54 = void 0;
      if (!(r4)) {
        r53 = r52;
        step = H.next(r16); if (step) { r53 = step.value; } else { r16 = r53 = void 0; };
        r58 = r16;
        r1 = r58 === r2;
        r54 = void 0;
        r4 = r1;
        if (!(r1)) {
          r54 = r53;
          r4 = r1;
        }
      }
      r46[3] = r54;
      r53 = void 0;
      if (!(r4)) {
        step = H.next(r16); if (step) { r52 = step.value; } else { r16 = r52 = void 0; };
        r58 = r16;
        r1 = r58 === r2;
        r53 = void 0;
        r4 = r1;
        if (!(r1)) {
          r53 = r52;
          r4 = r1;
        }
      }
      r46[4] = r53;
      if (!(r4)) {
        H.close(r16, false);
      }
      r16 = {manualActivation: true, cancelsTouchesInView: false, onBegin: null, onFinalize: null, enabled: null, disableReanimated: true, simultaneousWith: null, block: null, requireToFail: null, hitSlop: null};
      r46 = make32068(r46);
      r52 = [];
      r52[0] = r57;
      r52[1] = r56;
      r52[2] = r55;
      r52[3] = r54;
      r52[4] = r53;
      r46.__closure = r52;
      r0 = 3655104435508.0;
      r46.__workletHash = r0;
      r46.__initData = r51;
      r16.onBegin = r46;
      r51 = r17[9];
      r46 = [];
      r46[0] = r51;
      r46[1] = r50;
      r46[2] = r47;
      r46[3] = r34;
      r46[4] = r19;
      r34 = r11[6];
      r34 = Reflect.apply(r12, r2, [r34]);
      r34 = r34.gestureToPressableEvent;
      r46[5] = r34;
      r34 = H.scope(null);
      r34[0] = r2;
      r34[1] = r2;
      r34[2] = r2;
      r34[3] = r2;
      r34[4] = r2;
      r55 = r46;
      r47 = H.begin(r55);
      r46 = r55;
      step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
      r46 = r47;
      r4 = r46 === r2;
      r46 = void 0;
      if (!(r4)) {
        r46 = r50;
      }
      r54 = void 0;
      if (!(r4)) {
        r50 = r55;
        step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
        r51 = r47;
        r1 = r51 === r2;
        r54 = void 0;
        r4 = r1;
        if (!(r1)) {
          r54 = r50;
          r4 = r1;
        }
      }
      r34[0] = r54;
      r53 = void 0;
      if (!(r4)) {
        r50 = r55;
        step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
        r51 = r47;
        r1 = r51 === r2;
        r53 = void 0;
        r4 = r1;
        if (!(r1)) {
          r53 = r50;
          r4 = r1;
        }
      }
      r34[1] = r53;
      r52 = void 0;
      if (!(r4)) {
        r50 = r55;
        step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
        r51 = r47;
        r1 = r51 === r2;
        r52 = void 0;
        r4 = r1;
        if (!(r1)) {
          r52 = r50;
          r4 = r1;
        }
      }
      r34[2] = r52;
      r51 = void 0;
      if (!(r4)) {
        r50 = r55;
        step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
        r56 = r47;
        r1 = r56 === r2;
        r51 = void 0;
        r4 = r1;
        if (!(r1)) {
          r51 = r50;
          r4 = r1;
        }
      }
      r34[3] = r51;
      r50 = void 0;
      if (!(r4)) {
        step = H.next(r47); if (step) { r55 = step.value; } else { r47 = r55 = void 0; };
        r56 = r47;
        r1 = r56 === r2;
        r50 = void 0;
        r4 = r1;
        if (!(r1)) {
          r50 = r55;
          r4 = r1;
        }
      }
      r34[4] = r50;
      if (!(r4)) {
        H.close(r47, false);
      }
      r34 = make32069(r34);
      r47 = [];
      r47[0] = r54;
      r47[1] = r53;
      r47[2] = r52;
      r47[3] = r51;
      r47[4] = r50;
      r34.__closure = r47;
      r0 = 1799471960094.0;
      r34.__workletHash = r0;
      r34.__initData = r46;
      r16.onFinalize = r34;
      r4 = r18 !== r5;
      r16.enabled = r4;
      r16.simultaneousWith = r37;
      r16.block = r36;
      r16.requireToFail = r35;
      r16.hitSlop = r27;
      r34 = Reflect.apply(r30, r2, [r16]);
      r16 = r11[10];
      r16 = Reflect.apply(r12, r2, [r16]);
      r30 = r16.useLongPressGesture;
      r16 = {minDuration: null, maxDistance: null, cancelsTouchesInView: false, onTouchesDown: null, onTouchesUp: null, onTouchesCancel: null, onFinalize: null, enabled: null, disableReanimated: true, simultaneousWith: null, block: null, requireToFail: null, hitSlop: null};
      r46 = r11[4];
      r46 = Reflect.apply(r12, r2, [r46]);
      r46 = r46.INT32_MAX;
      r16.minDuration = r46;
      r46 = r11[4];
      r46 = Reflect.apply(r12, r2, [r46]);
      r46 = r46.INT32_MAX;
      r16.maxDistance = r46;
      r46 = r17[10];
      r47 = [];
      r47[0] = r46;
      r47[1] = r49;
      r47[2] = r38;
      r46 = r11[6];
      r46 = Reflect.apply(r12, r2, [r46]);
      r46 = r46.gestureTouchToPressableEvent;
      r47[3] = r46;
      r47[4] = r42;
      r46 = r11[9];
      r46 = Reflect.apply(r12, r2, [r46]);
      r46 = r46.StateMachineEvent;
      r47[5] = r46;
      r46 = H.scope(null);
      r46[0] = r2;
      r46[1] = r2;
      r46[2] = r2;
      r46[3] = r2;
      r46[4] = r2;
      r56 = r47;
      r50 = H.begin(r56);
      r47 = r56;
      step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
      r47 = r50;
      r1 = r47 === r2;
      r47 = void 0;
      if (!(r1)) {
        r47 = r51;
      }
      r55 = void 0;
      if (!(r1)) {
        r51 = r56;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r51;
          r1 = r3;
        }
      }
      r46[0] = r55;
      r54 = void 0;
      if (!(r1)) {
        r51 = r56;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r51;
          r1 = r3;
        }
      }
      r46[1] = r54;
      r53 = void 0;
      if (!(r1)) {
        r51 = r56;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r51;
          r1 = r3;
        }
      }
      r46[2] = r53;
      r52 = void 0;
      if (!(r1)) {
        r51 = r56;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r57 = r50;
        r3 = r57 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r51;
          r1 = r3;
        }
      }
      r46[3] = r52;
      r51 = void 0;
      if (!(r1)) {
        step = H.next(r50); if (step) { r56 = step.value; } else { r50 = r56 = void 0; };
        r57 = r50;
        r3 = r57 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r56;
          r1 = r3;
        }
      }
      r46[4] = r51;
      if (!(r1)) {
        H.close(r50, false);
      }
      r46 = make32070(r46);
      r50 = [];
      r50[0] = r55;
      r50[1] = r54;
      r50[2] = r53;
      r50[3] = r52;
      r50[4] = r51;
      r46.__closure = r50;
      r0 = 7237086242263.0;
      r46.__workletHash = r0;
      r46.__initData = r47;
      r16.onTouchesDown = r46;
      r47 = r17[11];
      r46 = [];
      r46[0] = r47;
      r46[1] = r33;
      r33 = H.scope(null);
      r33[0] = r2;
      r51 = r46;
      r47 = H.begin(r51);
      r46 = r51;
      step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
      r46 = r47;
      r1 = r46 === r2;
      r46 = void 0;
      if (!(r1)) {
        r46 = r50;
      }
      r50 = void 0;
      if (!(r1)) {
        step = H.next(r47); if (step) { r51 = step.value; } else { r47 = r51 = void 0; };
        r52 = r47;
        r3 = r52 === r2;
        r50 = void 0;
        r1 = r3;
        if (!(r3)) {
          r50 = r51;
          r1 = r3;
        }
      }
      r33[0] = r50;
      if (!(r1)) {
        H.close(r47, false);
      }
      r33 = make32071(r33);
      r47 = [];
      r47[0] = r50;
      r33.__closure = r47;
      r0 = 9048888378479.0;
      r33.__workletHash = r0;
      r33.__initData = r46;
      r16.onTouchesUp = r33;
      r33 = r17[12];
      r46 = [];
      r46[0] = r33;
      r33 = r11[6];
      r33 = Reflect.apply(r12, r2, [r33]);
      r33 = r33.gestureTouchToPressableEvent;
      r46[1] = r33;
      r46[2] = r42;
      r46[3] = r45;
      r33 = H.scope(null);
      r33[0] = r2;
      r33[1] = r2;
      r33[2] = r2;
      r53 = r46;
      r47 = H.begin(r53);
      r46 = r53;
      step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
      r46 = r47;
      r1 = r46 === r2;
      r46 = void 0;
      if (!(r1)) {
        r46 = r50;
      }
      r52 = void 0;
      if (!(r1)) {
        r50 = r53;
        step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
        r51 = r47;
        r3 = r51 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r50;
          r1 = r3;
        }
      }
      r33[0] = r52;
      r51 = void 0;
      if (!(r1)) {
        r50 = r53;
        step = H.next(r47); if (step) { r50 = step.value; } else { r47 = r50 = void 0; };
        r54 = r47;
        r3 = r54 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r50;
          r1 = r3;
        }
      }
      r33[1] = r51;
      r50 = void 0;
      if (!(r1)) {
        step = H.next(r47); if (step) { r53 = step.value; } else { r47 = r53 = void 0; };
        r54 = r47;
        r3 = r54 === r2;
        r50 = void 0;
        r1 = r3;
        if (!(r3)) {
          r50 = r53;
          r1 = r3;
        }
      }
      r33[2] = r50;
      if (!(r1)) {
        H.close(r47, false);
      }
      r33 = make32072(r33);
      r47 = [];
      r47[0] = r52;
      r47[1] = r51;
      r47[2] = r50;
      r33.__closure = r47;
      r0 = 4719517475932.0;
      r33.__workletHash = r0;
      r33.__initData = r46;
      r16.onTouchesCancel = r33;
      r33 = r17[13];
      r47 = [];
      r47[0] = r33;
      r46 = r17[3];
      r33 = r46.Platform;
      r47[1] = r33;
      r47[2] = r42;
      r33 = r11[9];
      r33 = Reflect.apply(r12, r2, [r33]);
      r33 = r33.StateMachineEvent;
      r47[3] = r33;
      r47[4] = r43;
      r33 = H.scope(null);
      r33[0] = r2;
      r33[1] = r2;
      r33[2] = r2;
      r33[3] = r2;
      r55 = r47;
      r50 = H.begin(r55);
      r47 = r55;
      step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
      r47 = r50;
      r1 = r47 === r2;
      r47 = void 0;
      if (!(r1)) {
        r47 = r51;
      }
      r54 = void 0;
      if (!(r1)) {
        r51 = r55;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r51;
          r1 = r3;
        }
      }
      r33[0] = r54;
      r53 = void 0;
      if (!(r1)) {
        r51 = r55;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r52 = r50;
        r3 = r52 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r51;
          r1 = r3;
        }
      }
      r33[1] = r53;
      r52 = void 0;
      if (!(r1)) {
        r51 = r55;
        step = H.next(r50); if (step) { r51 = step.value; } else { r50 = r51 = void 0; };
        r56 = r50;
        r3 = r56 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r51;
          r1 = r3;
        }
      }
      r33[2] = r52;
      r51 = void 0;
      if (!(r1)) {
        step = H.next(r50); if (step) { r55 = step.value; } else { r50 = r55 = void 0; };
        r56 = r50;
        r3 = r56 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r55;
          r1 = r3;
        }
      }
      r33[3] = r51;
      if (!(r1)) {
        H.close(r50, false);
      }
      r33 = make32073(r33);
      r50 = [];
      r50[0] = r54;
      r50[1] = r53;
      r50[2] = r52;
      r50[3] = r51;
      r33.__closure = r50;
      r0 = 14251064846759.0;
      r33.__workletHash = r0;
      r33.__initData = r47;
      r16.onFinalize = r33;
      r16.enabled = r4;
      r16.simultaneousWith = r37;
      r16.block = r36;
      r16.requireToFail = r35;
      r16.hitSlop = r27;
      r33 = Reflect.apply(r30, r2, [r16]);
      r16 = r11[10];
      r16 = Reflect.apply(r12, r2, [r16]);
      r30 = r16.useNativeGesture;
      r16 = r17[14];
      r50 = [];
      r50[0] = r16;
      r16 = r46.Platform;
      r50[1] = r16;
      r16 = r11[6];
      r16 = Reflect.apply(r12, r2, [r16]);
      r16 = r16.gestureTouchToPressableEvent;
      r50[2] = r16;
      r50[3] = r42;
      r50[4] = r45;
      r47 = H.scope(null);
      r47[0] = r2;
      r47[1] = r2;
      r47[2] = r2;
      r47[3] = r2;
      r51 = r50;
      r16 = H.begin(r51);
      r50 = r51;
      step = H.next(r16); if (step) { r52 = step.value; } else { r16 = r52 = void 0; };
      r50 = r16;
      r1 = r50 === r2;
      r50 = void 0;
      if (!(r1)) {
        r50 = r52;
      }
      r55 = void 0;
      if (!(r1)) {
        r52 = r51;
        step = H.next(r16); if (step) { r52 = step.value; } else { r16 = r52 = void 0; };
        r53 = r16;
        r3 = r53 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r52;
          r1 = r3;
        }
      }
      r47[0] = r55;
      r54 = void 0;
      if (!(r1)) {
        r52 = r51;
        step = H.next(r16); if (step) { r52 = step.value; } else { r16 = r52 = void 0; };
        r53 = r16;
        r3 = r53 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r52;
          r1 = r3;
        }
      }
      r47[1] = r54;
      r53 = void 0;
      if (!(r1)) {
        r52 = r51;
        step = H.next(r16); if (step) { r52 = step.value; } else { r16 = r52 = void 0; };
        r56 = r16;
        r3 = r56 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r52;
          r1 = r3;
        }
      }
      r47[2] = r53;
      r52 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r51 = step.value; } else { r16 = r51 = void 0; };
        r56 = r16;
        r3 = r56 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r51;
          r1 = r3;
        }
      }
      r47[3] = r52;
      if (!(r1)) {
        H.close(r16, false);
      }
      r16 = {onTouchesCancel: null, onBegin: null, onActivate: null, onFinalize: null, enabled: null, disableReanimated: true, simultaneousWith: null, block: null, requireToFail: null, hitSlop: null, shouldActivateOnStart: false};
      r47 = make32074(r47);
      r51 = [];
      r51[0] = r55;
      r51[1] = r54;
      r51[2] = r53;
      r51[3] = r52;
      r47.__closure = r51;
      r0 = 3579970117830.0;
      r47.__workletHash = r0;
      r47.__initData = r50;
      r16.onTouchesCancel = r47;
      r50 = r17[15];
      r47 = [];
      r47[0] = r50;
      r47[1] = r49;
      r47[2] = r38;
      r49 = r46.Platform;
      r47[3] = r49;
      r47[4] = r48;
      r48 = r11[6];
      r48 = Reflect.apply(r12, r2, [r48]);
      r48 = r48.viewCenterToPressableEvent;
      r47[5] = r48;
      r47[6] = r44;
      r47[7] = r39;
      r47[8] = r42;
      r39 = r11[9];
      r39 = Reflect.apply(r12, r2, [r39]);
      r39 = r39.StateMachineEvent;
      r47[9] = r39;
      r39 = H.scope(null);
      r39[0] = r2;
      r39[1] = r2;
      r39[2] = r2;
      r39[3] = r2;
      r39[4] = r2;
      r39[5] = r2;
      r39[6] = r2;
      r39[7] = r2;
      r39[8] = r2;
      r58 = r47;
      r48 = H.begin(r58);
      r47 = r58;
      step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
      r47 = r48;
      r1 = r47 === r2;
      r47 = void 0;
      if (!(r1)) {
        r47 = r49;
      }
      r57 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r57 = void 0;
        r1 = r3;
        if (!(r3)) {
          r57 = r49;
          r1 = r3;
        }
      }
      r39[0] = r57;
      r56 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r56 = void 0;
        r1 = r3;
        if (!(r3)) {
          r56 = r49;
          r1 = r3;
        }
      }
      r39[1] = r56;
      r55 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r55 = void 0;
        r1 = r3;
        if (!(r3)) {
          r55 = r49;
          r1 = r3;
        }
      }
      r39[2] = r55;
      r54 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r54 = void 0;
        r1 = r3;
        if (!(r3)) {
          r54 = r49;
          r1 = r3;
        }
      }
      r39[3] = r54;
      r53 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r53 = void 0;
        r1 = r3;
        if (!(r3)) {
          r53 = r49;
          r1 = r3;
        }
      }
      r39[4] = r53;
      r52 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r52 = void 0;
        r1 = r3;
        if (!(r3)) {
          r52 = r49;
          r1 = r3;
        }
      }
      r39[5] = r52;
      r51 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r49;
          r1 = r3;
        }
      }
      r39[6] = r51;
      r50 = void 0;
      if (!(r1)) {
        r49 = r58;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r59 = r48;
        r3 = r59 === r2;
        r50 = void 0;
        r1 = r3;
        if (!(r3)) {
          r50 = r49;
          r1 = r3;
        }
      }
      r39[7] = r50;
      r49 = void 0;
      if (!(r1)) {
        step = H.next(r48); if (step) { r58 = step.value; } else { r48 = r58 = void 0; };
        r59 = r48;
        r3 = r59 === r2;
        r49 = void 0;
        r1 = r3;
        if (!(r3)) {
          r49 = r58;
          r1 = r3;
        }
      }
      r39[8] = r49;
      if (!(r1)) {
        H.close(r48, false);
      }
      r39 = make32075(r39);
      r48 = [];
      r48[0] = r57;
      r48[1] = r56;
      r48[2] = r55;
      r48[3] = r54;
      r48[4] = r53;
      r48[5] = r52;
      r48[6] = r51;
      r48[7] = r50;
      r48[8] = r49;
      r39.__closure = r48;
      r0 = 11546367468319.0;
      r39.__workletHash = r0;
      r39.__initData = r47;
      r16.onBegin = r39;
      r39 = r17[16];
      r47 = [];
      r47[0] = r39;
      r39 = r46.Platform;
      r47[1] = r39;
      r47[2] = r42;
      r39 = r11[9];
      r39 = Reflect.apply(r12, r2, [r39]);
      r39 = r39.StateMachineEvent;
      r47[3] = r39;
      r39 = H.scope(null);
      r39[0] = r2;
      r39[1] = r2;
      r39[2] = r2;
      r52 = r47;
      r48 = H.begin(r52);
      r47 = r52;
      step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
      r47 = r48;
      r1 = r47 === r2;
      r47 = void 0;
      if (!(r1)) {
        r47 = r49;
      }
      r51 = void 0;
      if (!(r1)) {
        r49 = r52;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r50 = r48;
        r3 = r50 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r49;
          r1 = r3;
        }
      }
      r39[0] = r51;
      r50 = void 0;
      if (!(r1)) {
        r49 = r52;
        step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
        r53 = r48;
        r3 = r53 === r2;
        r50 = void 0;
        r1 = r3;
        if (!(r3)) {
          r50 = r49;
          r1 = r3;
        }
      }
      r39[1] = r50;
      r49 = void 0;
      if (!(r1)) {
        step = H.next(r48); if (step) { r52 = step.value; } else { r48 = r52 = void 0; };
        r53 = r48;
        r3 = r53 === r2;
        r49 = void 0;
        r1 = r3;
        if (!(r3)) {
          r49 = r52;
          r1 = r3;
        }
      }
      r39[2] = r49;
      if (!(r1)) {
        H.close(r48, false);
      }
      r39 = make32076(r39);
      r48 = [];
      r48[0] = r51;
      r48[1] = r50;
      r48[2] = r49;
      r39.__closure = r48;
      r0 = 4962601206002.0;
      r39.__workletHash = r0;
      r39.__initData = r47;
      r16.onActivate = r39;
      r47 = r17[17];
      r39 = [];
      r39[0] = r47;
      r46 = r46.Platform;
      r39[1] = r46;
      r39[2] = r45;
      r45 = r11[6];
      r45 = Reflect.apply(r12, r2, [r45]);
      r45 = r45.viewCenterToPressableEvent;
      r39[3] = r45;
      r39[4] = r44;
      r39[5] = r43;
      r39[6] = r42;
      r42 = r11[9];
      r42 = Reflect.apply(r12, r2, [r42]);
      r42 = r42.StateMachineEvent;
      r39[7] = r42;
      r39[8] = r41;
      r39[9] = r40;
      r39[10] = r38;
      r38 = r11[5];
      r38 = Reflect.apply(r12, r2, [r38]);
      r38 = r38.dismissKeyboardForDroppedTap;
      r39[11] = r38;
      r38 = H.scope(null);
      r38[0] = r2;
      r38[1] = r2;
      r38[2] = r2;
      r38[3] = r2;
      r38[4] = r2;
      r38[5] = r2;
      r38[6] = r2;
      r38[7] = r2;
      r38[8] = r2;
      r38[9] = r2;
      r38[10] = r2;
      r52 = r39;
      r40 = H.begin(r52);
      r39 = r52;
      step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
      r39 = r40;
      r1 = r39 === r2;
      r39 = void 0;
      if (!(r1)) {
        r39 = r41;
      }
      r51 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r51 = void 0;
        r1 = r3;
        if (!(r3)) {
          r51 = r41;
          r1 = r3;
        }
      }
      r38[0] = r51;
      r50 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r50 = void 0;
        r1 = r3;
        if (!(r3)) {
          r50 = r41;
          r1 = r3;
        }
      }
      r38[1] = r50;
      r49 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r49 = void 0;
        r1 = r3;
        if (!(r3)) {
          r49 = r41;
          r1 = r3;
        }
      }
      r38[2] = r49;
      r48 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r48 = void 0;
        r1 = r3;
        if (!(r3)) {
          r48 = r41;
          r1 = r3;
        }
      }
      r38[3] = r48;
      r47 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r47 = void 0;
        r1 = r3;
        if (!(r3)) {
          r47 = r41;
          r1 = r3;
        }
      }
      r38[4] = r47;
      r46 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r46 = void 0;
        r1 = r3;
        if (!(r3)) {
          r46 = r41;
          r1 = r3;
        }
      }
      r38[5] = r46;
      r45 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r45 = void 0;
        r1 = r3;
        if (!(r3)) {
          r45 = r41;
          r1 = r3;
        }
      }
      r38[6] = r45;
      r44 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r44 = void 0;
        r1 = r3;
        if (!(r3)) {
          r44 = r41;
          r1 = r3;
        }
      }
      r38[7] = r44;
      r43 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r42 = r40;
        r3 = r42 === r2;
        r43 = void 0;
        r1 = r3;
        if (!(r3)) {
          r43 = r41;
          r1 = r3;
        }
      }
      r38[8] = r43;
      r42 = void 0;
      if (!(r1)) {
        r41 = r52;
        step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
        r53 = r40;
        r3 = r53 === r2;
        r42 = void 0;
        r1 = r3;
        if (!(r3)) {
          r42 = r41;
          r1 = r3;
        }
      }
      r38[9] = r42;
      r41 = void 0;
      if (!(r1)) {
        step = H.next(r40); if (step) { r52 = step.value; } else { r40 = r52 = void 0; };
        r53 = r40;
        r3 = r53 === r2;
        r41 = void 0;
        r1 = r3;
        if (!(r3)) {
          r41 = r52;
          r1 = r3;
        }
      }
      r38[10] = r41;
      if (!(r1)) {
        H.close(r40, false);
      }
      r38 = make32077(r38);
      r40 = [];
      r40[0] = r51;
      r40[1] = r50;
      r40[2] = r49;
      r40[3] = r48;
      r40[4] = r47;
      r40[5] = r46;
      r40[6] = r45;
      r40[7] = r44;
      r40[8] = r43;
      r40[9] = r42;
      r40[10] = r41;
      r38.__closure = r40;
      r0 = 16106438735434.0;
      r38.__workletHash = r0;
      r38.__initData = r39;
      r16.onFinalize = r38;
      r16.enabled = r4;
      r16.simultaneousWith = r37;
      r16.block = r36;
      r16.requireToFail = r35;
      r16.hitSlop = r27;
      r30 = Reflect.apply(r30, r2, [r16]);
      r16 = r11[10];
      r16 = Reflect.apply(r12, r2, [r16]);
      r16 = r16.useSimultaneousGestures;
      r33 = Reflect.apply(r16, r2, [r30, r33, r34]);
      if (!(!(r29 == r6))) {
        r29 = r10;
      }
      r16 = r15;
      if (!(!(typeof r16 === "function"))) {
        r10 = {pressed: null};
        r10.pressed = r29;
        r16 = Reflect.apply(r15, r2, [r10]);
      }
      r15 = r14;
      if (!(!(typeof r15 === "function"))) {
        r10 = {pressed: null};
        r10.pressed = r29;
        r15 = Reflect.apply(r14, r2, [r10]);
      }
      r29 = r9.useMemo;
      r14 = [];
      r14[0] = r20;
      r10 = make23355(r8);
      r14 = Reflect.apply(r29, r2, [r10, r14]);
      r10 = r9.useCallback;
      r9 = [];
      r9[0] = r13;
      r8 = make23356(r8);
      r29 = Reflect.apply(r10, r2, [r8, r9]);
      r8 = r11[11];
      r8 = Reflect.apply(r12, r2, [r8]);
      r8 = r8.getTVProps;
      r30 = Reflect.apply(r8, r2, [r32]);
      r13 = r17[4];
      r10 = r13.jsx;
      r8 = r11[12];
      r8 = Reflect.apply(r12, r2, [r8]);
      r9 = r8.GestureDetector;
      r8 = {gesture: null, children: null};
      r8.gesture = r33;
      r13 = r13.jsxs;
      r11 = r11[13];
      r11 = Reflect.apply(r12, r2, [r11]);
      r12 = r11.PureNativeButton;
      r11 = {};
      r62 = r11;
      r61 = r32;
      r32 = H.spread(r62, r61);
      H.own(r11, "ref", r31);
      r62 = r11;
      r61 = r30;
      r30 = H.spread(r62, r61);
      H.own(r11, "onLayout", r29);
      r7 = r28 !== r7;
      H.own(r11, "accessible", r7);
      H.own(r11, "hitSlop", r27);
      H.own(r11, "enabled", r4);
      if (!(!(r26 == r6))) {
        r26 = void 0;
      }
      H.own(r11, "touchSoundDisabled", r26);
      H.own(r11, "rippleColor", r14);
      r4 = r20 == r6;
      r14 = void 0;
      if (!(r4)) {
        r14 = r20.radius;
      }
      if (!(!(r14 == r6))) {
        r14 = void 0;
      }
      H.own(r11, "rippleRadius", r14);
      r4 = r20 == r6;
      r14 = void 0;
      if (!(r4)) {
        r14 = r20.borderless;
      }
      if (!(!(r14 == r6))) {
        r14 = void 0;
      }
      H.own(r11, "borderless", r14);
      r4 = r20 == r6;
      r14 = void 0;
      if (!(r4)) {
        r14 = r20.foreground;
      }
      if (!(!(r14 == r6))) {
        r14 = void 0;
      }
      r20 = {};
      H.own(r11, "foreground", r14);
      r14 = [];
      r14[0] = r20;
      r14[1] = r16;
      H.own(r11, "style", r14);
      r16 = r17[6];
      r14 = void 0;
      if (r16) {
        r20 = r25;
        if (r25) {
          r20 = r25;
          if (!(!(r18 === r5))) {
            r20 = r17[7];
          }
        }
        r14 = r20;
      }
      H.own(r11, "testOnly_onPress", r14);
      r14 = void 0;
      if (r16) {
        r20 = r24;
        if (r24) {
          r20 = r24;
          if (!(!(r18 === r5))) {
            r20 = r17[7];
          }
        }
        r14 = r20;
      }
      H.own(r11, "testOnly_onPressIn", r14);
      r14 = void 0;
      if (r16) {
        r20 = r23;
        if (r23) {
          r20 = r23;
          if (!(!(r18 === r5))) {
            r20 = r17[7];
          }
        }
        r14 = r20;
      }
      H.own(r11, "testOnly_onPressOut", r14);
      r14 = void 0;
      if (r16) {
        r20 = r22;
        if (r22) {
          r20 = r22;
          if (!(!(r18 === r5))) {
            r20 = r17[7];
          }
        }
        r14 = r20;
      }
      H.own(r11, "testOnly_onLongPress", r14);
      r14 = void 0;
      if (r16) {
        r20 = r21;
        if (r21) {
          r20 = r21;
          if (!(!(r18 === r5))) {
            r20 = r17[7];
          }
        }
        r14 = r20;
      }
      H.own(r11, "testOnly_onHoverIn", r14);
      r14 = void 0;
      if (r16) {
        r16 = r19;
        if (r19) {
          r16 = r19;
          if (!(!(r18 === r5))) {
            r16 = r17[7];
          }
        }
        r14 = r16;
      }
      H.own(r11, "testOnly_onHoverOut", r14);
      r14 = [];
      r14[0] = r15;
      r14[1] = r6;
      H.own(r11, "children", r14);
      r11 = Reflect.apply(r13, r2, [r12, r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      return r8;
    }, env);
  }

  // F23342
  function make23342(env) {
    return H.capture(function fn23342() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[0];
      if (!(typeof r4 === "number")) {
        r1 = null;
        r2 = r4;
        if (!(!(r2 == r1))) {
          r3 = env.p;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[6];
          r1 = void 0;
          r3 = Reflect.apply(r5, r1, [r3]);
          r3 = r3.numberAsInset;
          r0 = 0;
          r2 = Reflect.apply(r3, r1, [r0]);
        }
      } else {
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[6];
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.numberAsInset;
        r2 = Reflect.apply(r3, r1, [r4]);
      }
      return r2;
    }, env);
  }

  // F23343
  function make23343(env) {
    return H.capture(function fn23343() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[1];
      if (!(typeof r3 === "number")) {
        r0 = null;
        r1 = r3;
        if (!(!(r1 == r0))) {
          r1 = {};
        }
      } else {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[6];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.numberAsInset;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F23344
  function make23344(env) {
    return H.capture(function fn23344() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[11];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23345
  function make23345(env) {
    return H.capture(function fn23345() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[12];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23346
  function make23346(env) {
    return H.capture(function fn23346(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = r4[7];
      if (r3) {
        r3 = r4[20];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        r3 = r4[11];
        r5 = globalThis;
        r5 = H.globalValue("setTimeout");
        r4 = r4[2];
        r1 = null;
        if (!(!(r4 == r1))) {
          r6 = env.p;
          r4 = r6[5];
        }
        r2 = make32065(r2);
        r2 = Reflect.apply(r5, r0, [r2, r4]);
        r3.current = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23347
  function make23347(env) {
    return H.capture(function fn23347(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = arg1;
      r4 = r3[5];
      r2 = null;
      if (!(r4 == r2)) {
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r5]);
      }
      r4 = r3[22];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r5]);
      r4 = r3[10];
      r1 = true;
      r4 = Reflect.apply(r4, r0, [r1]);
      r3 = r3[12];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r2;
      }
      return r0;
    }, env);
  }

  // F23348
  function make23348(env) {
    return H.capture(function fn23348() {
      const value = env[15];
      value.current = false;
      const value2 = env[18];
      value2.current = null;
      const value3 = env[20];
      value3();
      const value4 = env[21];
      value4();
      const value5 = env[10];
      value5(false);
      return void 0;
    }, env);
  }

  // F23349
  function make23349(env) {
    return H.capture(function fn23349() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[18];
      r3 = r2.current;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[5];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.isKeyboardDismissingTap;
        r1 = r1[14];
        r1 = Reflect.apply(r3, r0, [r1]);
        r2.current = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23350
  function make23350(env) {
    return H.capture(function fn23350(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = false;
      }
      r4 = env;
      if (!(r5)) {
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[6];
        r5 = Reflect.apply(r6, r1, [r5]);
        r9 = r5.isTouchWithinInset;
        r5 = r4[17];
        r8 = r5.current;
        r6 = r4[19];
        r5 = r7.nativeEvent;
        r10 = r5.changedTouches;
        r5 = r10.at;
        r0 = -1;
        r5 = Reflect.apply(r5, r10, [r0]);
        r5 = Reflect.apply(r9, r1, [r8, r6, r5]);
        if (!(r5)) {
          return r1;
        }
      }
      r5 = r4[15];
      r2 = true;
      r5.current = r2;
      r5 = r4[13];
      r5.current = r2;
      r5 = r4[16];
      r5.current = r7;
      r6 = r4[3];
      if (!(r6)) {
        r5 = r4[23];
        r5 = Reflect.apply(r5, r1, [r7]);
      } else {
        r4 = r4[12];
        r5 = globalThis;
        r5 = H.globalValue("setTimeout");
        r3 = make32066(r3);
        r3 = Reflect.apply(r5, r1, [r3, r6]);
        r4.current = r3;
      }
      return r1;
    }, env);
  }

  // F23351
  function make23351(env) {
    return H.capture(function fn23351(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = true;
      }
      r2 = env;
      r5 = r2[15];
      r4 = r5.current;
      if (!(r4)) {
        return r0;
      }
      r4 = arg1;
      r1 = false;
      r5.current = r1;
      r5 = r2[12];
      r5 = r5.current;
      if (r5) {
        r5 = r2[23];
        r5 = Reflect.apply(r5, r0, [r4]);
      }
      r5 = r2[6];
      r1 = null;
      if (!(r5 == r1)) {
        r5 = Reflect.apply(r5, r0, [r4]);
      }
      r5 = r2[13];
      r5 = r5.current;
      if (r5) {
        if (r3) {
          r3 = r2[4];
          if (!(r3 == r1)) {
            r3 = Reflect.apply(r3, r0, [r4]);
          }
        }
      }
      r2 = r2[24];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F23352
  function make23352(env) {
    return H.capture(function fn23352() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_PressableStateMachine = value4.PressableStateMachine;
      const value5 = Reflect.construct(get_PressableStateMachine, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F23353
  function make23353(env) {
    return H.capture(function fn23353() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_getStatesConfig = value4.getStatesConfig;
      const value5 = env[25];
      const value6 = env[26];
      const value7 = env[28];
      const value8 = get_getStatesConfig(value5, value6, value7);
      const value9 = env[27];
      const get_setStates = value9.setStates;
      Reflect.apply(get_setStates, value9, [value8]);
      return void 0;
    }, env);
  }

  // F23354
  function make23354(env) {
    return H.capture(function fn23354() {
      return make32067(env);
    }, env);
  }

  // F23355
  function make23355(env) {
    return H.capture(function fn23355() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r4 = r2[9];
      r3 = "transparent";
      if (r4) {
        r3 = void 0;
      }
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.color;
      }
      if (!(!(r2 == r0))) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F23356
  function make23356(env) {
    return H.capture(function fn23356(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = arg1;
      r3 = r2[8];
      r0 = null;
      if (!(r3 == r0)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r2 = r2[17];
      r1 = r1.nativeEvent;
      r1 = r1.layout;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32065
  function make32065(env) {
    return H.capture(function fn32065() {
      const get_p = env.p;
      const value = get_p[11];
      value.current = null;
      const value2 = get_p[13];
      value2.current = false;
      const value3 = get_p[7];
      const value4 = env[0];
      value3(value4);
      return void 0;
    }, env);
  }

  // F32066
  function make32066(env) {
    return H.capture(function fn32066() {
      const get_p = env.p;
      const value = get_p[23];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F32067
  function make32067(env) {
    return H.capture(function fn32067() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[11];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r2.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1[12];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r2.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1[29];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r2.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r1 = r1[30];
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

  // F32068 · pnpm_StatefulPressableTsx1
  function make32068(env) {
    return H.capture(function pnpm_StatefulPressableTsx1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = H.scope(env);
      r6 = arg1;
      r1[0] = r6;
      r3 = r2[0];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r3.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r4 = r2[1];
      if (!(r4)) {
        r5 = r2[3];
        r0 = null;
        if (!(r5 == r0)) {
          r3 = r2[4];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r6]);
          r3 = Reflect.apply(r5, r0, [r3]);
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2[2];
      r3 = globalThis;
      r3 = H.globalValue("setTimeout");
      r0 = void 0;
      r1 = make36716(r1);
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r2.current = r1;
      return r0;
    }, env);
  }

  // F32069 · pnpm_StatefulPressableTsx2
  function make32069(env) {
    return H.capture(function pnpm_StatefulPressableTsx2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = H.scope(env);
      r6 = arg1;
      r1[0] = r6;
      r3 = r2[0];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r3.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r4 = r2[1];
      if (!(r4)) {
        r5 = r2[3];
        r0 = null;
        if (!(r5 == r0)) {
          r3 = r2[4];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r6]);
          r3 = Reflect.apply(r5, r0, [r3]);
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2[2];
      r3 = globalThis;
      r3 = H.globalValue("setTimeout");
      r0 = void 0;
      r1 = make36717(r1);
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r2.current = r1;
      return r0;
    }, env);
  }

  // F32070 · pnpm_StatefulPressableTsx3
  function make32070(env) {
    return H.capture(function pnpm_StatefulPressableTsx3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[1];
      r2 = r2.current;
      if (!(r2)) {
        r3 = arg1;
        r2 = r1[2];
        r4 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[3];
        r2 = r3.handleEvent;
        r1 = r1[4];
        r1 = r1.LONG_PRESS_TOUCHES_DOWN;
        r1 = Reflect.apply(r2, r3, [r1, r4]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F32071 · pnpm_StatefulPressableTsx4
  function make32071(env) {
    return H.capture(function pnpm_StatefulPressableTsx4() {
      const value = env[0];
      value();
      return void 0;
    }, env);
  }

  // F32072 · pnpm_StatefulPressableTsx5
  function make32072(env) {
    return H.capture(function pnpm_StatefulPressableTsx5(arg1) {
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      const get_reset = value3.reset;
      Reflect.apply(get_reset, value3, []);
      const value4 = env[2];
      value4(value2, false);
      return void 0;
    }, env);
  }

  // F32073 · pnpm_StatefulPressableTsx6
  function make32073(env) {
    return H.capture(function pnpm_StatefulPressableTsx6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r3 = r2.OS;
      r2 = "web";
      if (!(!(r3 === r2))) {
        r2 = arg1;
        r4 = r1[1];
        r3 = r4.handleEvent;
        r2 = r2.canceled;
        r5 = r1[2];
        if (!(r2)) {
          r2 = r5.FINALIZE;
        } else {
          r2 = r5.CANCEL;
        }
        r2 = Reflect.apply(r3, r4, [r2]);
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32074 · pnpm_StatefulPressableTsx7
  function make32074(env) {
    return H.capture(function pnpm_StatefulPressableTsx7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r5 = r3.OS;
      r4 = "macos";
      if (!(r5 === r4)) {
        r4 = r3.OS;
        r3 = "web";
        if (!(r4 === r3)) {
          r4 = arg1;
          r3 = r2[1];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r4]);
          r5 = r2[2];
          r4 = r5.reset;
          r4 = Reflect.apply(r4, r5, []);
          r2 = r2[3];
          r1 = false;
          r2 = Reflect.apply(r2, r0, [r3, r1]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F32075 · pnpm_StatefulPressableTsx8
  function make32075(env) {
    return H.capture(function pnpm_StatefulPressableTsx8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
            r3 = r2[1];
            r3 = r3.current;
            if (r3) { block = 167; continue; }
            r3 = r2[2];
            r4 = r3.isTV;
            if (r4) { block = 135; continue; }
            r4 = r3.OS;
            r3 = "android";
            if (!(r4 === r3)) { block = 62; continue; }
            r3 = r2[6];
            if (r3) { block = 89; continue; }
          case 62:
            r5 = r2[7];
            r4 = r5.handleEvent;
            r3 = r2[8];
            r3 = r3.NATIVE_BEGIN;
            r3 = Reflect.apply(r4, r5, [r3]);
            return r0;
          case 89:
            r6 = r2[7];
            r5 = r6.handleEvent;
            r3 = r2[8];
            r4 = r3.NATIVE_BEGIN;
            r7 = r2[4];
            r3 = r2[5];
            r3 = r3.current;
            r3 = Reflect.apply(r7, r0, [r3]);
            r3 = Reflect.apply(r5, r6, [r4, r3]);
            return r0;
          case 135:
            r3 = r2[3];
            r4 = r2[4];
            r2 = r2[5];
            r2 = r2.current;
            r2 = Reflect.apply(r4, r0, [r2]);
            r1 = true;
            r2 = Reflect.apply(r3, r0, [r2, r1]);
            return r0;
          case 167:
            return r0;
        }
      }
    }, env);
  }

  // F32076 · pnpm_StatefulPressableTsx9
  function make32076(env) {
    return H.capture(function pnpm_StatefulPressableTsx9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r3 = r2.isTV;
      if (!(r3)) {
        r3 = r2.OS;
        r2 = "android";
        if (!(r3 === r2)) {
          r3 = r1[1];
          r2 = r3.handleEvent;
          r1 = r1[2];
          r1 = r1.NATIVE_START;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32077 · pnpm_StatefulPressableTsx10
  function make32077(env) {
    return H.capture(function pnpm_StatefulPressableTsx10(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r5 = r3.OS;
            r4 = "web";
            if (r5 === r4) { block = 245; continue; }
            r5 = arg1;
            r3 = r3.isTV;
            if (r3) { block = 196; continue; }
            r6 = r2[5];
            r4 = r6.handleEvent;
            r3 = r5.canceled;
            r7 = r2[6];
            if (r3) { block = 70; continue; }
            r3 = r7.FINALIZE;
            block = 76; continue;
          case 70:
            r3 = r7.CANCEL;
          case 76:
            r3 = Reflect.apply(r4, r6, [r3]);
            r3 = r5.canceled;
            if (!r3) { block = 102; continue; }
            r3 = r2[7];
            r3 = r3.current;
            if (r3) { block = 145; continue; }
          case 102:
            r3 = r5.canceled;
            if (r3) { block = 133; continue; }
            r3 = r2[9];
            r3 = r3.current;
            if (!r3) { block = 133; continue; }
            r3 = r2[10];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
          case 133:
            r3 = r2[4];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
            return r0;
          case 145:
            r4 = r2[1];
            r3 = r2[8];
            r3 = r3.current;
            r0 = null;
            if (!(r3 == r0)) { block = 184; continue; }
            r7 = r2[2];
            r6 = r2[3];
            r6 = r6.current;
            r0 = void 0;
            r3 = Reflect.apply(r7, r0, [r6]);
          case 184:
            r1 = false;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3, r1]);
            return r0;
          case 196:
            r4 = r2[1];
            r6 = r2[2];
            r3 = r2[3];
            r3 = r3.current;
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r5 = r5.canceled;
            r1 = !r5;
            r3 = Reflect.apply(r4, r0, [r3, r1]);
            r2 = r2[4];
            r2 = Reflect.apply(r2, r0, []);
            return r0;
          case 245:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F36716
  function make36716(env) {
    return H.capture(function fn36716() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = env.p;
      r4 = r5[3];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = env;
        r5 = r5[4];
        r3 = r3[0];
        r3 = Reflect.apply(r5, r0, [r3]);
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F36717
  function make36717(env) {
    return H.capture(function fn36717() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = env.p;
      r4 = r5[3];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = env;
        r5 = r5[4];
        r3 = r3[0];
        r3 = Reflect.apply(r5, r0, [r3]);
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  return make1707(void 0);
};
