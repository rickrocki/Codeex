// Metro 1640 · LegacyPressable
module.exports = function(H) {
  // F1641
  function make1641(env) {
    return H.capture(function module1640(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value9 = {code: "(function pnpm_PressableTsx1(event){let[hoverOutTimeout,delayHoverIn,hoverInTimeout,onHoverIn,gestureToPressableEvent]=this.__closure;var _onHoverIn2;if(hoverOutTimeout.current){clearTimeout(hoverOutTimeout.current);}if(delayHoverIn){hoverInTimeout.current=setTimeout(function(){var _onHoverIn;return(_onHoverIn=onHoverIn)===null||_onHoverIn===void 0?void 0:_onHoverIn(gestureToPressableEvent(event));},delayHoverIn);return;}(_onHoverIn2=onHoverIn)===null||_onHoverIn2===void 0||_onHoverIn2(gestureToPressableEvent(event));})"};
      scope[7] = value9;
      const value10 = {code: "(function pnpm_PressableTsx2(event){let[hoverInTimeout,delayHoverOut,hoverOutTimeout,onHoverOut,gestureToPressableEvent]=this.__closure;var _onHoverOut2;if(hoverInTimeout.current){clearTimeout(hoverInTimeout.current);}if(delayHoverOut){hoverOutTimeout.current=setTimeout(function(){var _onHoverOut;return(_onHoverOut=onHoverOut)===null||_onHoverOut===void 0?void 0:_onHoverOut(gestureToPressableEvent(event));},delayHoverOut);return;}(_onHoverOut2=onHoverOut)===null||_onHoverOut2===void 0||_onHoverOut2(gestureToPressableEvent(event));})"};
      scope[8] = value10;
      const value11 = {code: "(function pnpm_PressableTsx3(event){let[gestureTouchToPressableEvent,stateMachine,StateMachineEvent]=this.__closure;const pressableEvent=gestureTouchToPressableEvent(event);stateMachine.handleEvent(StateMachineEvent.LONG_PRESS_TOUCHES_DOWN,pressableEvent);})"};
      scope[9] = value11;
      const value12 = {code: "(function pnpm_PressableTsx4(){let[Platform,isScreenReaderEnabled,stateMachine,handleFinalize]=this.__closure;if(Platform.OS==='android'&&!isScreenReaderEnabled){stateMachine.reset();handleFinalize();}})"};
      scope[10] = value12;
      const value13 = {code: "(function pnpm_PressableTsx5(event){let[gestureTouchToPressableEvent,stateMachine,handlePressOut]=this.__closure;const pressableEvent=gestureTouchToPressableEvent(event);stateMachine.reset();handlePressOut(pressableEvent,false);})"};
      scope[11] = value13;
      const value14 = {code: "(function pnpm_PressableTsx6(_event,success){let[Platform,stateMachine,StateMachineEvent,handleFinalize]=this.__closure;if(Platform.OS==='web'){if(success){stateMachine.handleEvent(StateMachineEvent.FINALIZE);}else{stateMachine.handleEvent(StateMachineEvent.CANCEL);}handleFinalize();}})"};
      scope[12] = value14;
      const value15 = {code: "(function pnpm_PressableTsx7(event){let[Platform,gestureTouchToPressableEvent,stateMachine,handlePressOut]=this.__closure;if(Platform.OS!=='macos'&&Platform.OS!=='web'){const pressableEvent=gestureTouchToPressableEvent(event);stateMachine.reset();handlePressOut(pressableEvent,false);}})"};
      scope[13] = value15;
      const value16 = {code: "(function pnpm_PressableTsx8(){let[Platform,isScreenReaderEnabled,stateMachine,StateMachineEvent,viewCenterToPressableEvent,dimensions]=this.__closure;if(Platform.OS==='android'&&isScreenReaderEnabled){stateMachine.handleEvent(StateMachineEvent.NATIVE_BEGIN,viewCenterToPressableEvent(dimensions.current));return;}stateMachine.handleEvent(StateMachineEvent.NATIVE_BEGIN);})"};
      scope[14] = value16;
      const value17 = {code: "(function pnpm_PressableTsx9(){let[Platform,stateMachine,StateMachineEvent]=this.__closure;if(Platform.OS!=='android'){stateMachine.handleEvent(StateMachineEvent.NATIVE_START);}})"};
      scope[15] = value17;
      const value18 = {code: "(function pnpm_PressableTsx10(_event,success){let[Platform,stateMachine,StateMachineEvent,handleFinalize]=this.__closure;if(Platform.OS!=='web'){if(success){stateMachine.handleEvent(StateMachineEvent.FINALIZE);}else{stateMachine.handleEvent(StateMachineEvent.CANCEL);}if(Platform.OS!=='ios'){handleFinalize();}}})"};
      scope[16] = value18;
      exports.default = make11607(scope);
      return void 0;
    }, env);
  }

  // F11607 · LegacyPressable
  function make11607(env) {
    return H.capture(function LegacyPressable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r0 = H.scope(env);
              r27 = arg1;
              r22 = r27.testOnly_pressed;
              r21 = r27.hitSlop;
              r0[0] = r21;
              r5 = r27.pressRetentionOffset;
              r0[1] = r5;
              r31 = r27.delayHoverIn;
              r0[2] = r31;
              r1 = r27.delayHoverOut;
              r0[3] = r1;
              r29 = r27.delayLongPress;
              r0[4] = r29;
              r4 = r27.unstable_pressDelay;
              r0[5] = r4;
              r12 = r27.onHoverIn;
              r0[6] = r12;
              r10 = r27.onHoverOut;
              r0[7] = r10;
              r16 = r27.onPress;
              r0[8] = r16;
              r15 = r27.onPressIn;
              r0[9] = r15;
              r14 = r27.onPressOut;
              r0[10] = r14;
              r13 = r27.onLongPress;
              r0[11] = r13;
              r6 = r27.onLayout;
              r0[12] = r6;
              r9 = r27.style;
              r2 = r27.children;
              r19 = r27.android_disableSound;
              r18 = r27.android_ripple;
              r0[13] = r18;
              r17 = r27.disabled;
              r23 = r27.accessible;
              r24 = r27.simultaneousWithExternalGesture;
              r20 = r27.requireExternalGestureToFail;
              r11 = r27.blocksExternalGesture;
              r26 = r27.ref;
              r37 = {};
              r8 = null;
              r35 = Object.setPrototypeOf({testOnly_pressed: 0, hitSlop: 0, pressRetentionOffset: 0, delayHoverIn: 0, delayHoverOut: 0, delayLongPress: 0, unstable_pressDelay: 0, onHoverIn: 0, onHoverOut: 0, onPress: 0, onPressIn: 0, onPressOut: 0, onLongPress: 0, onLayout: 0, style: 0, children: 0, android_disableSound: 0, android_ripple: 0, disabled: 0, accessible: 0, simultaneousWithExternalGesture: 0, requireExternalGestureToFail: 0, blocksExternalGesture: 0, ref: 0}, r8);
              r36 = r27;
              r27 = H.spread(r37, r36, r35);
              r3 = {simultaneousWithExternalGesture: null, requireExternalGestureToFail: null, blocksExternalGesture: null};
              r3.simultaneousWithExternalGesture = r24;
              r3.requireExternalGestureToFail = r20;
              r3.blocksExternalGesture = r11;
              r0[14] = r3;
              r20 = r7[2];
              r11 = r20.useState;
              if (!(r22 == r8)) { block = 265; continue; }
              r22 = false;
            case 265:
              handler = -1;
              r3 = void 0;
              r11 = Reflect.apply(r11, r3, [r22]);
              r28 = r11;
              r22 = H.begin(r28);
              r11 = r28;
              step = H.next(r22); if (step) { r25 = step.value; } else { r22 = r25 = void 0; };
              r11 = r22;
              r24 = r11 === r3;
              r11 = void 0;
              if (r24) { block = 300; continue; }
              r11 = r25;
            case 300:
              handler = -1;
              r25 = void 0;
              if (r24) { block = 330; continue; }
              step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
              r28 = r22;
              r28 = r28 === r3;
              r25 = void 0;
              r24 = r28;
              if (r28) { block = 330; continue; }
              r25 = r30;
              r24 = r28;
            case 330:
              handler = -1;
              r0[15] = r25;
              if (r24) { block = 340; continue; }
              H.close(r22, false);
            case 340:
              handler = -1;
              r22 = r20.useRef;
              r22 = Reflect.apply(r22, r3, [r8]);
              r0[16] = r22;
              r22 = r20.useRef;
              r22 = Reflect.apply(r22, r3, [r8]);
              r0[17] = r22;
              r22 = r20.useRef;
              r25 = true;
              r22 = Reflect.apply(r22, r3, [r25]);
              r0[18] = r22;
              r24 = r20.useRef;
              r22 = false;
              r24 = Reflect.apply(r24, r3, [r22]);
              r0[19] = r24;
              r28 = r20.useRef;
              r24 = {width: 0, height: 0};
              r24 = Reflect.apply(r28, r3, [r24]);
              r0[20] = r24;
              r28 = r20.useMemo;
              r24 = [];
              r24[0] = r21;
              r21 = make23208(r0);
              r33 = Reflect.apply(r28, r3, [r21, r24]);
              r0[21] = r33;
              r24 = r20.useMemo;
              r21 = [];
              r21[0] = r5;
              r5 = make23209(r0);
              r28 = Reflect.apply(r24, r3, [r5, r21]);
              r24 = r7[0];
              r5 = r7[1];
              r21 = r5[5];
              r21 = Reflect.apply(r24, r3, [r21]);
              r21 = r21.addInsets;
              r21 = Reflect.apply(r21, r3, [r33, r28]);
              r0[22] = r21;
              r32 = r20.useCallback;
              r30 = [];
              r28 = make23210(r0);
              r28 = Reflect.apply(r32, r3, [r28, r30]);
              r0[23] = r28;
              r34 = r20.useCallback;
              r32 = [];
              r30 = make23211(r0);
              r34 = Reflect.apply(r34, r3, [r30, r32]);
              r0[24] = r34;
              r32 = r20.useCallback;
              r30 = [];
              r30[0] = r13;
              r30[1] = r28;
              r30[2] = r29;
              r29 = make23212(r0);
              r29 = Reflect.apply(r32, r3, [r29, r30]);
              r0[25] = r29;
              r32 = r20.useCallback;
              r30 = [];
              r30[0] = r15;
              r30[1] = r29;
              r29 = make23213(r0);
              r29 = Reflect.apply(r32, r3, [r29, r30]);
              r0[26] = r29;
              r32 = r20.useCallback;
              r30 = [];
              r30[0] = r34;
              r30[1] = r28;
              r28 = make23214(r0);
              r28 = Reflect.apply(r32, r3, [r28, r30]);
              r0[27] = r28;
              r32 = r20.useCallback;
              r30 = [];
              r30[0] = r29;
              r30[1] = r33;
              r30[2] = r4;
              r4 = make23215(r0);
              r4 = Reflect.apply(r32, r3, [r4, r30]);
              r0[28] = r4;
              r32 = r20.useCallback;
              r30 = [];
              r30[0] = r28;
              r30[1] = r29;
              r30[2] = r16;
              r30[3] = r14;
              r29 = make23216(r0);
              r29 = Reflect.apply(r32, r3, [r29, r30]);
              r0[29] = r29;
              r33 = r20.useMemo;
              r32 = [];
              r30 = make23217(r7);
              r30 = Reflect.apply(r33, r3, [r30, r32]);
              r0[30] = r30;
              r5 = r5[7];
              r5 = Reflect.apply(r24, r3, [r5]);
              r5 = r5.useIsScreenReaderEnabled;
              r5 = Reflect.apply(r5, r3, []);
              r0[31] = r5;
              r32 = r20.useEffect;
              r24 = [];
              r24[0] = r4;
              r24[1] = r29;
              r24[2] = r30;
              r24[3] = r5;
              r4 = make23218(r0);
              r4 = Reflect.apply(r32, r3, [r4, r24]);
              r4 = r20.useRef;
              r4 = Reflect.apply(r4, r3, [r8]);
              r0[32] = r4;
              r4 = r20.useRef;
              r4 = Reflect.apply(r4, r3, [r8]);
              r0[33] = r4;
              r24 = r20.useMemo;
              r4 = [];
              r4[0] = r31;
              r4[1] = r1;
              r4[2] = r12;
              r4[3] = r10;
              r1 = make23219(r0);
              r1 = Reflect.apply(r24, r3, [r1, r4]);
              r31 = r20.useMemo;
              r24 = [];
              r24[0] = r30;
              r24[1] = r28;
              r24[2] = r29;
              r24[3] = r5;
              r4 = make23220(r0);
              r4 = Reflect.apply(r31, r3, [r4, r24]);
              r24 = r20.useMemo;
              r20 = [];
              r20[0] = r30;
              r20[1] = r29;
              r20[2] = r28;
              r20[3] = r5;
              r5 = make23221(r0);
              r5 = Reflect.apply(r24, r3, [r5, r20]);
              r20 = r17 !== r25;
              r0[34] = r20;
              r29 = [];
              r29[0] = r5;
              r29[1] = r4;
              r29[2] = r1;
              r5 = make23222(r0);
              r1 = r29;
              r4 = H.begin(r1);
            case 987:
              handler = -1;
              r17 = r1;
              step = H.next(r4); if (step) { r17 = step.value; } else { r4 = r17 = void 0; };
              r24 = r4;
              if (r24 === r3) { block = 1015; continue; }
              handler = 1008;
              r17 = Reflect.apply(r5, r3, [r17]);
              block = 987; continue;
            case 1008:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 1015:
              handler = -1;
              r5 = r7[0];
              r4 = r7[1];
              r1 = r4[9];
              r1 = Reflect.apply(r5, r3, [r1]);
              r24 = r1.GestureObjects;
              r17 = r24.Simultaneous;
              r1 = [];
              r35 = 0;
              r37 = r1;
              r36 = r29;
              r28 = H.append(r37, r36, r35);
              r37 = r17;
              r36 = r1;
              r35 = r24;
              r28 = Reflect.apply(r37, r35, r36);
              r17 = r9;
              if (!(typeof r17 === "function")) { block = 1099; continue; }
              r1 = {pressed: null};
              r1.pressed = r11;
              r17 = Reflect.apply(r9, r3, [r1]);
            case 1099:
              handler = -1;
              r9 = r2;
              if (!(typeof r9 === "function")) { block = 1125; continue; }
              r1 = {pressed: null};
              r1.pressed = r11;
              r9 = Reflect.apply(r2, r3, [r1]);
            case 1125:
              handler = -1;
              r1 = r7[2];
              r24 = r1.useMemo;
              r11 = [];
              r11[0] = r18;
              r2 = make23223(r0);
              r11 = Reflect.apply(r24, r3, [r2, r11]);
              r2 = r1.useCallback;
              r1 = [];
              r1[0] = r6;
              r0 = make23224(r0);
              r24 = Reflect.apply(r2, r3, [r0, r1]);
              r6 = r7[4];
              r2 = r6.jsx;
              r0 = r4[11];
              r0 = Reflect.apply(r5, r3, [r0]);
              r1 = r0.GestureDetector;
              r0 = {gesture: null, children: null};
              r0.gesture = r28;
              r6 = r6.jsxs;
              r4 = r4[12];
              r4 = Reflect.apply(r5, r3, [r4]);
              r5 = r4.ButtonComponent;
              r4 = {};
              r37 = r4;
              r36 = r27;
              r27 = H.spread(r37, r36);
              H.own(r4, "ref", r26);
              H.own(r4, "needsOffscreenAlphaCompositing", r25);
              H.own(r4, "onLayout", r24);
              r22 = r23 !== r22;
              H.own(r4, "accessible", r22);
              H.own(r4, "hitSlop", r21);
              H.own(r4, "enabled", r20);
              if (!(r19 == r8)) { block = 1289; continue; }
              r19 = void 0;
            case 1289:
              handler = -1;
              H.own(r4, "touchSoundDisabled", r19);
              H.own(r4, "rippleColor", r11);
              r19 = r18 == r8;
              r11 = void 0;
              if (r19) { block = 1316; continue; }
              r11 = r18.radius;
            case 1316:
              handler = -1;
              if (!(r11 == r8)) { block = 1322; continue; }
              r11 = void 0;
            case 1322:
              handler = -1;
              H.own(r4, "rippleRadius", r11);
              r19 = r18 == r8;
              r11 = void 0;
              if (r19) { block = 1343; continue; }
              r11 = r18.borderless;
            case 1343:
              handler = -1;
              if (!(r11 == r8)) { block = 1349; continue; }
              r11 = void 0;
            case 1349:
              handler = -1;
              H.own(r4, "borderless", r11);
              r19 = r18 == r8;
              r11 = void 0;
              if (r19) { block = 1370; continue; }
              r11 = r18.foreground;
            case 1370:
              handler = -1;
              if (!(r11 == r8)) { block = 1376; continue; }
              r11 = void 0;
            case 1376:
              handler = -1;
              r18 = {};
              H.own(r4, "foreground", r11);
              r11 = [];
              r11[0] = r18;
              r11[1] = r17;
              H.own(r4, "style", r11);
              r11 = r7[6];
              r7 = void 0;
              if (!r11) { block = 1414; continue; }
              r7 = r16;
            case 1414:
              handler = -1;
              H.own(r4, "testOnly_onPress", r7);
              r7 = void 0;
              if (!r11) { block = 1428; continue; }
              r7 = r15;
            case 1428:
              handler = -1;
              H.own(r4, "testOnly_onPressIn", r7);
              r7 = void 0;
              if (!r11) { block = 1442; continue; }
              r7 = r14;
            case 1442:
              handler = -1;
              H.own(r4, "testOnly_onPressOut", r7);
              r7 = void 0;
              if (!r11) { block = 1456; continue; }
              r7 = r13;
            case 1456:
              handler = -1;
              H.own(r4, "testOnly_onLongPress", r7);
              r7 = void 0;
              if (!r11) { block = 1470; continue; }
              r7 = r12;
            case 1470:
              handler = -1;
              H.own(r4, "testOnly_onHoverIn", r7);
              r7 = void 0;
              if (!r11) { block = 1484; continue; }
              r7 = r10;
            case 1484:
              handler = -1;
              H.own(r4, "testOnly_onHoverOut", r7);
              r7 = [];
              r7[0] = r9;
              r7[1] = r8;
              H.own(r4, "children", r7);
              r4 = Reflect.apply(r6, r3, [r5, r4]);
              r0.children = r4;
              r0 = Reflect.apply(r2, r3, [r1, r0]);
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

  // F23208
  function make23208(env) {
    return H.capture(function fn23208() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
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
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.numberAsInset;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F23209
  function make23209(env) {
    return H.capture(function fn23209() {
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
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.numberAsInset;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F23210
  function make23210(env) {
    return H.capture(function fn23210() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[16];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r0 = null;
        r2.current = r0;
        r1 = r1[18];
        r0 = true;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23211
  function make23211(env) {
    return H.capture(function fn23211() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[17];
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

  // F23212
  function make23212(env) {
    return H.capture(function fn23212(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = r4[11];
      if (r3) {
        r3 = r4[23];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        r3 = r4[16];
        r5 = globalThis;
        r5 = H.globalValue("setTimeout");
        r4 = r4[4];
        r1 = null;
        if (!(!(r4 == r1))) {
          r6 = env.p;
          r4 = r6[5];
        }
        r2 = make32024(r2);
        r2 = Reflect.apply(r5, r0, [r2, r4]);
        r3.current = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23213
  function make23213(env) {
    return H.capture(function fn23213(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = arg1;
      r4 = r3[9];
      r2 = null;
      if (!(r4 == r2)) {
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r5]);
      }
      r4 = r3[25];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r5]);
      r4 = r3[15];
      r1 = true;
      r4 = Reflect.apply(r4, r0, [r1]);
      r3 = r3[17];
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

  // F23214
  function make23214(env) {
    return H.capture(function fn23214() {
      const value = env[19];
      value.current = false;
      const value2 = env[23];
      value2();
      const value3 = env[24];
      value3();
      const value4 = env[15];
      value4(false);
      return void 0;
    }, env);
  }

  // F23215
  function make23215(env) {
    return H.capture(function fn23215(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[5];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r9 = r5.isTouchWithinInset;
      r5 = r4[20];
      r8 = r5.current;
      r6 = r4[21];
      r5 = r7.nativeEvent;
      r10 = r5.changedTouches;
      r5 = r10.at;
      r0 = -1;
      r5 = Reflect.apply(r5, r10, [r0]);
      r5 = Reflect.apply(r9, r1, [r8, r6, r5]);
      if (!(r5)) {
        return r1;
      }
      r5 = r4[19];
      r2 = true;
      r5.current = r2;
      r6 = r4[5];
      if (!(r6)) {
        r5 = r4[26];
        r5 = Reflect.apply(r5, r1, [r7]);
      } else {
        r4 = r4[17];
        r5 = globalThis;
        r5 = H.globalValue("setTimeout");
        r3 = make32025(r3);
        r3 = Reflect.apply(r5, r1, [r3, r6]);
        r4.current = r3;
      }
      return r1;
    }, env);
  }

  // F23216
  function make23216(env) {
    return H.capture(function fn23216(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = true;
      }
      r2 = env;
      r5 = r2[19];
      r4 = r5.current;
      if (!(r4)) {
        return r0;
      }
      r4 = arg1;
      r1 = false;
      r5.current = r1;
      r5 = r2[17];
      r5 = r5.current;
      if (r5) {
        r5 = r2[26];
        r5 = Reflect.apply(r5, r0, [r4]);
      }
      r5 = r2[10];
      r1 = null;
      if (!(r5 == r1)) {
        r5 = Reflect.apply(r5, r0, [r4]);
      }
      r5 = r2[18];
      r5 = r5.current;
      if (r5) {
        if (r3) {
          r3 = r2[8];
          if (!(r3 == r1)) {
            r3 = Reflect.apply(r3, r0, [r4]);
          }
        }
      }
      r2 = r2[27];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F23217
  function make23217(env) {
    return H.capture(function fn23217() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_PressableStateMachine = value4.PressableStateMachine;
      const value5 = Reflect.construct(get_PressableStateMachine, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F23218
  function make23218(env) {
    return H.capture(function fn23218() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_getStatesConfig = value4.getStatesConfig;
      const value5 = env[28];
      const value6 = env[29];
      const value7 = env[31];
      const value8 = get_getStatesConfig(value5, value6, value7);
      const value9 = env[30];
      const get_setStates = value9.setStates;
      Reflect.apply(get_setStates, value9, [value8]);
      return void 0;
    }, env);
  }

  // F23219
  function make23219(env) {
    return H.capture(function fn23219() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r9 = env;
      r7 = env.p;
      r8 = r7[0];
      r4 = r7[1];
      r5 = r4[9];
      r2 = void 0;
      r5 = Reflect.apply(r8, r2, [r5]);
      r6 = r5.GestureObjects;
      r5 = r6.Hover;
      r6 = Reflect.apply(r5, r6, []);
      r5 = r6.manualActivation;
      r1 = true;
      r6 = Reflect.apply(r5, r6, [r1]);
      r5 = r6.cancelsTouchesInView;
      r1 = false;
      r12 = Reflect.apply(r5, r6, [r1]);
      r6 = r12.onBegin;
      r5 = r7[7];
      r13 = [];
      r13[0] = r5;
      r10 = r9[33];
      r13[1] = r10;
      r5 = r9[2];
      r13[2] = r5;
      r11 = r9[32];
      r13[3] = r11;
      r5 = r9[6];
      r13[4] = r5;
      r5 = r4[5];
      r5 = Reflect.apply(r8, r2, [r5]);
      r5 = r5.gestureToPressableEvent;
      r13[5] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
      r20 = r13;
      r14 = H.begin(r20);
      r13 = r20;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r19 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r15;
          r1 = r3;
        }
      }
      r5[0] = r19;
      r18 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r15;
          r1 = r3;
        }
      }
      r5[1] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r5[2] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r20;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r21 = r14;
        r3 = r21 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r5[3] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r20 = step.value; } else { r14 = r20 = void 0; };
        r21 = r14;
        r3 = r21 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r20;
          r1 = r3;
        }
      }
      r5[4] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r5 = make36699(r5);
      r14 = [];
      r14[0] = r19;
      r14[1] = r18;
      r14[2] = r17;
      r14[3] = r16;
      r14[4] = r15;
      r5.__closure = r14;
      r0 = 2197594387164.0;
      r5.__workletHash = r0;
      r5.__initData = r13;
      r6 = Reflect.apply(r6, r12, [r5]);
      r5 = r6.onFinalize;
      r12 = r7[8];
      r7 = [];
      r7[0] = r12;
      r7[1] = r11;
      r11 = r9[3];
      r7[2] = r11;
      r7[3] = r10;
      r9 = r9[7];
      r7[4] = r9;
      r4 = r4[5];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.gestureToPressableEvent;
      r7[5] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r14 = r7;
      r8 = H.begin(r14);
      r7 = r14;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r13 = void 0;
      if (!(r1)) {
        r9 = r14;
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
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r14;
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
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r14;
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
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r15 = r8;
        r3 = r15 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
        r15 = r8;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r14;
          r1 = r3;
        }
      }
      r4[4] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36700(r4);
      r8 = [];
      r8[0] = r13;
      r8[1] = r12;
      r8[2] = r11;
      r8[3] = r10;
      r8[4] = r9;
      r4.__closure = r8;
      r0 = 15483873706614.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F23220
  function make23220(env) {
    return H.capture(function fn23220() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r5 = env;
      r7 = env.p;
      r9 = r7[0];
      r8 = r7[1];
      r4 = r8[9];
      r2 = void 0;
      r4 = Reflect.apply(r9, r2, [r4]);
      r6 = r4.GestureObjects;
      r4 = r6.LongPress;
      r10 = Reflect.apply(r4, r6, []);
      r6 = r10.minDuration;
      r4 = r8[4];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.INT32_MAX;
      r10 = Reflect.apply(r6, r10, [r4]);
      r6 = r10.maxDistance;
      r4 = r8[4];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.INT32_MAX;
      r6 = Reflect.apply(r6, r10, [r4]);
      r4 = r6.cancelsTouchesInView;
      r1 = false;
      r11 = Reflect.apply(r4, r6, [r1]);
      r6 = r11.onTouchesDown;
      r4 = r7[9];
      r12 = [];
      r12[0] = r4;
      r4 = r8[5];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.gestureTouchToPressableEvent;
      r12[1] = r4;
      r10 = r5[30];
      r12[2] = r10;
      r4 = r8[8];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.StateMachineEvent;
      r12[3] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r17 = r12;
      r13 = H.begin(r17);
      r12 = r17;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r14;
      }
      r16 = void 0;
      if (!(r1)) {
        r14 = r17;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r17;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r18 = r13;
        r3 = r18 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
        r18 = r13;
        r3 = r18 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r17;
          r1 = r3;
        }
      }
      r4[2] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r4 = make36701(r4);
      r13 = [];
      r13[0] = r16;
      r13[1] = r15;
      r13[2] = r14;
      r4.__closure = r13;
      r0 = 609256038395.0;
      r4.__workletHash = r0;
      r4.__initData = r12;
      r13 = Reflect.apply(r6, r11, [r4]);
      r12 = r13.onTouchesUp;
      r4 = r7[10];
      r14 = [];
      r14[0] = r4;
      r11 = r7[3];
      r4 = r11.Platform;
      r14[1] = r4;
      r4 = r5[31];
      r14[2] = r4;
      r14[3] = r10;
      r4 = r5[27];
      r14[4] = r4;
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
      r6 = make36702(r6);
      r15 = [];
      r15[0] = r19;
      r15[1] = r18;
      r15[2] = r17;
      r15[3] = r16;
      r6.__closure = r15;
      r0 = 17273070663319.0;
      r6.__workletHash = r0;
      r6.__initData = r14;
      r12 = Reflect.apply(r12, r13, [r6]);
      r6 = r12.onTouchesCancelled;
      r14 = r7[11];
      r13 = [];
      r13[0] = r14;
      r14 = r8[5];
      r14 = Reflect.apply(r9, r2, [r14]);
      r14 = r14.gestureTouchToPressableEvent;
      r13[1] = r14;
      r13[2] = r10;
      r5 = r5[29];
      r13[3] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r18 = r13;
      r14 = H.begin(r18);
      r13 = r18;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r17 = void 0;
      if (!(r1)) {
        r15 = r18;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r5[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r18;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r5[1] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r18;
          r1 = r3;
        }
      }
      r5[2] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r5 = make36703(r5);
      r14 = [];
      r14[0] = r17;
      r14[1] = r16;
      r14[2] = r15;
      r5.__closure = r14;
      r0 = 468722124596.0;
      r5.__workletHash = r0;
      r5.__initData = r13;
      r6 = Reflect.apply(r6, r12, [r5]);
      r5 = r6.onFinalize;
      r12 = r7[12];
      r7 = [];
      r7[0] = r12;
      r11 = r11.Platform;
      r7[1] = r11;
      r7[2] = r10;
      r8 = r8[8];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.StateMachineEvent;
      r7[3] = r8;
      r7[4] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r13 = r7;
      r8 = H.begin(r13);
      r7 = r13;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r12 = void 0;
      if (!(r1)) {
        r9 = r13;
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
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r13;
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
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r13;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r13;
          r1 = r3;
        }
      }
      r4[3] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36704(r4);
      r8 = [];
      r8[0] = r12;
      r8[1] = r11;
      r8[2] = r10;
      r8[3] = r9;
      r4.__closure = r8;
      r0 = 16463885478272.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F23221
  function make23221(env) {
    return H.capture(function fn23221() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r4 = env;
      r7 = env.p;
      r9 = r7[0];
      r8 = r7[1];
      r5 = r8[9];
      r2 = void 0;
      r5 = Reflect.apply(r9, r2, [r5]);
      r6 = r5.GestureObjects;
      r5 = r6.Native;
      r12 = Reflect.apply(r5, r6, []);
      r6 = r12.onTouchesCancelled;
      r5 = r7[13];
      r13 = [];
      r13[0] = r5;
      r11 = r7[3];
      r5 = r11.Platform;
      r13[1] = r5;
      r5 = r8[5];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.gestureTouchToPressableEvent;
      r13[2] = r5;
      r10 = r4[30];
      r13[3] = r10;
      r5 = r4[29];
      r13[4] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r19 = r13;
      r14 = H.begin(r19);
      r13 = r19;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r18 = void 0;
      if (!(r1)) {
        r15 = r19;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r15;
          r1 = r3;
        }
      }
      r5[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r19;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r5[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r19;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r20 = r14;
        r3 = r20 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r5[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
        r20 = r14;
        r3 = r20 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r19;
          r1 = r3;
        }
      }
      r5[3] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r5 = make36705(r5);
      r14 = [];
      r14[0] = r18;
      r14[1] = r17;
      r14[2] = r16;
      r14[3] = r15;
      r5.__closure = r14;
      r0 = 10748986980398.0;
      r5.__workletHash = r0;
      r5.__initData = r13;
      r12 = Reflect.apply(r6, r12, [r5]);
      r6 = r12.onBegin;
      r5 = r7[14];
      r13 = [];
      r13[0] = r5;
      r5 = r11.Platform;
      r13[1] = r5;
      r5 = r4[31];
      r13[2] = r5;
      r13[3] = r10;
      r5 = r8[8];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.StateMachineEvent;
      r13[4] = r5;
      r5 = r8[5];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.viewCenterToPressableEvent;
      r13[5] = r5;
      r5 = r4[20];
      r13[6] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
      r5[5] = r2;
      r21 = r13;
      r14 = H.begin(r21);
      r13 = r21;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r20 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r15;
          r1 = r3;
        }
      }
      r5[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r15;
          r1 = r3;
        }
      }
      r5[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r15;
          r1 = r3;
        }
      }
      r5[2] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r5[3] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r22 = r14;
        r3 = r22 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r5[4] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r21 = step.value; } else { r14 = r21 = void 0; };
        r22 = r14;
        r3 = r22 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r21;
          r1 = r3;
        }
      }
      r5[5] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r5 = make36706(r5);
      r14 = [];
      r14[0] = r20;
      r14[1] = r19;
      r14[2] = r18;
      r14[3] = r17;
      r14[4] = r16;
      r14[5] = r15;
      r5.__closure = r14;
      r0 = 5621213784566.0;
      r5.__workletHash = r0;
      r5.__initData = r13;
      r12 = Reflect.apply(r6, r12, [r5]);
      r6 = r12.onStart;
      r5 = r7[15];
      r13 = [];
      r13[0] = r5;
      r5 = r11.Platform;
      r13[1] = r5;
      r13[2] = r10;
      r5 = r8[8];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.StateMachineEvent;
      r13[3] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r18 = r13;
      r14 = H.begin(r18);
      r13 = r18;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r17 = void 0;
      if (!(r1)) {
        r15 = r18;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r5[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r18;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r5[1] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r18;
          r1 = r3;
        }
      }
      r5[2] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r5 = make36707(r5);
      r14 = [];
      r14[0] = r17;
      r14[1] = r16;
      r14[2] = r15;
      r5.__closure = r14;
      r0 = 1749228919026.0;
      r5.__workletHash = r0;
      r5.__initData = r13;
      r6 = Reflect.apply(r6, r12, [r5]);
      r5 = r6.onFinalize;
      r12 = r7[16];
      r7 = [];
      r7[0] = r12;
      r11 = r11.Platform;
      r7[1] = r11;
      r7[2] = r10;
      r8 = r8[8];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.StateMachineEvent;
      r7[3] = r8;
      r4 = r4[27];
      r7[4] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r13 = r7;
      r8 = H.begin(r13);
      r7 = r13;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r12 = void 0;
      if (!(r1)) {
        r9 = r13;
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
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r13;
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
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r13;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r13;
          r1 = r3;
        }
      }
      r4[3] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36708(r4);
      r8 = [];
      r8[0] = r12;
      r8[1] = r11;
      r8[2] = r10;
      r8[3] = r9;
      r4.__closure = r8;
      r0 = 15562564620826.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.shouldActivateOnStart;
      r1 = false;
      r4 = Reflect.apply(r4, r5, [r1]);
      return r4;
    }, env);
  }

  // F23222 · _loop
  function make23222(env) {
    return H.capture(function _loop(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const get_enabled = arg1.enabled;
      const value = env[34];
      Reflect.apply(get_enabled, arg1, [value]);
      const get_runOnJS = arg1.runOnJS;
      Reflect.apply(get_runOnJS, arg1, [true]);
      const get_hitSlop = arg1.hitSlop;
      const value2 = env[22];
      Reflect.apply(get_hitSlop, arg1, [value2]);
      const global_Object = H.globalValue("Object");
      const get_entries = global_Object.entries;
      const value3 = env[14];
      const value4 = Reflect.apply(get_entries, global_Object, [value3]);
      const get_forEach = value4.forEach;
      const value5 = make32026(scope);
      Reflect.apply(get_forEach, value4, [value5]);
      return void 0;
    }, env);
  }

  // F23223
  function make23223(env) {
    return H.capture(function fn23223() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r4 = r2[13];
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

  // F23224
  function make23224(env) {
    return H.capture(function fn23224(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = arg1;
      r3 = r2[12];
      r0 = null;
      if (!(r3 == r0)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r2 = r2[20];
      r1 = r1.nativeEvent;
      r1 = r1.layout;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32024
  function make32024(env) {
    return H.capture(function fn32024() {
      const get_p = env.p;
      const value = get_p[18];
      value.current = false;
      const value2 = get_p[11];
      const value3 = env[0];
      value2(value3);
      return void 0;
    }, env);
  }

  // F32025
  function make32025(env) {
    return H.capture(function fn32025() {
      const get_p = env.p;
      const value = get_p[26];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F32026
  function make32026(env) {
    return H.capture(function fn32026(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r4 = env.p;
      r7 = r4[0];
      r4 = r4[1];
      r4 = r4[10];
      r4 = Reflect.apply(r7, r1, [r4]);
      r4 = r4.applyRelationProp;
      r3 = r3[0];
      r3 = Reflect.apply(r4, r1, [r3, r6, r5]);
      return r1;
    }, env);
  }

  // F36699 · pnpm_PressableTsx1
  function make36699(env) {
    return H.capture(function pnpm_PressableTsx1(arg1) {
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
      r1 = make38306(r1);
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r2.current = r1;
      return r0;
    }, env);
  }

  // F36700 · pnpm_PressableTsx2
  function make36700(env) {
    return H.capture(function pnpm_PressableTsx2(arg1) {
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
      r1 = make38307(r1);
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r2.current = r1;
      return r0;
    }, env);
  }

  // F36701 · pnpm_PressableTsx3
  function make36701(env) {
    return H.capture(function pnpm_PressableTsx3(arg1) {
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      const get_handleEvent = value3.handleEvent;
      const value4 = env[2];
      const get_LONG_PRESS_TOUCHES_DOWN = value4.LONG_PRESS_TOUCHES_DOWN;
      Reflect.apply(get_handleEvent, value3, [get_LONG_PRESS_TOUCHES_DOWN, value2]);
      return void 0;
    }, env);
  }

  // F36702 · pnpm_PressableTsx4
  function make36702(env) {
    return H.capture(function pnpm_PressableTsx4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r3 = r2.OS;
      r2 = "android";
      if (!(!(r3 === r2))) {
        r2 = r1[1];
        if (!(r2)) {
          r3 = r1[2];
          r2 = r3.reset;
          r2 = Reflect.apply(r2, r3, []);
          r1 = r1[3];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36703 · pnpm_PressableTsx5
  function make36703(env) {
    return H.capture(function pnpm_PressableTsx5(arg1) {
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

  // F36704 · pnpm_PressableTsx6
  function make36704(env) {
    return H.capture(function pnpm_PressableTsx6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r3 = r2.OS;
      r2 = "web";
      if (!(!(r3 === r2))) {
        r5 = arg2;
        r4 = r1[1];
        r3 = r4.handleEvent;
        r2 = r1[2];
        if (!(r5)) {
          r5 = r2.CANCEL;
          r5 = Reflect.apply(r3, r4, [r5]);
        } else {
          r2 = r2.FINALIZE;
          r2 = Reflect.apply(r3, r4, [r2]);
        }
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36705 · pnpm_PressableTsx7
  function make36705(env) {
    return H.capture(function pnpm_PressableTsx7(arg1) {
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

  // F36706 · pnpm_PressableTsx8
  function make36706(env) {
    return H.capture(function pnpm_PressableTsx8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[0];
            r3 = r2.OS;
            r2 = "android";
            if (!(r3 === r2)) { block = 28; continue; }
            r2 = r1[1];
            if (r2) { block = 57; continue; }
          case 28:
            r4 = r1[2];
            r3 = r4.handleEvent;
            r2 = r1[3];
            r2 = r2.NATIVE_BEGIN;
            r2 = Reflect.apply(r3, r4, [r2]);
            r0 = void 0;
            return r0;
          case 57:
            r4 = r1[2];
            r3 = r4.handleEvent;
            r2 = r1[3];
            r2 = r2.NATIVE_BEGIN;
            r5 = r1[4];
            r1 = r1[5];
            r1 = r1.current;
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r1]);
            r1 = Reflect.apply(r3, r4, [r2, r1]);
            return r0;
        }
      }
    }, env);
  }

  // F36707 · pnpm_PressableTsx9
  function make36707(env) {
    return H.capture(function pnpm_PressableTsx9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r3 = r2.OS;
      r2 = "android";
      if (!(r3 === r2)) {
        r3 = r1[1];
        r2 = r3.handleEvent;
        r1 = r1[2];
        r1 = r1.NATIVE_START;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36708 · pnpm_PressableTsx10
  function make36708(env) {
    return H.capture(function pnpm_PressableTsx10(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[0];
      r4 = r2.OS;
      r3 = "web";
      if (!(r4 === r3)) {
        r6 = arg2;
        r5 = r1[1];
        r4 = r5.handleEvent;
        r3 = r1[2];
        if (!(r6)) {
          r6 = r3.CANCEL;
          r6 = Reflect.apply(r4, r5, [r6]);
        } else {
          r3 = r3.FINALIZE;
          r3 = Reflect.apply(r4, r5, [r3]);
        }
        r3 = r2.OS;
        r2 = "ios";
        if (!(r3 === r2)) {
          r1 = r1[3];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38306
  function make38306(env) {
    return H.capture(function fn38306() {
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

  // F38307
  function make38307(env) {
    return H.capture(function fn38307() {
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

  return make1641(void 0);
};
