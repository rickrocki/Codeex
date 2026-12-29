// Metro 1702 · Touchable
module.exports = function(H) {
  // F1703
  function make1703(env) {
    return H.capture(function module1702(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Touchable = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[4];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      const value9 = dependencies[5];
      const imported5 = metroRequire(value9);
      scope[4] = imported5;
      const value10 = {rippleColor: "transparent"};
      scope[5] = value10;
      scope[6] = 50;
      scope[7] = 100;
      const value11 = {};
      value11.Undecided = 0;
      value11[0] = "Undecided";
      value11.Passed = 1;
      value11[1] = "Passed";
      value11.Dropped = 2;
      value11[2] = "Dropped";
      value11.DroppedAfterLongPress = 3;
      value11[3] = "DroppedAfterLongPress";
      scope[8] = value11;
      exports.Touchable = make11775(scope);
      return void 0;
    }, env);
  }

  // F11775 · Touchable
  function make11775(env) {
    return H.capture(function Touchable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = arg1;
            r19 = r24.underlayColor;
            r1 = void 0;
            if (!(r19 === r1)) { block = 19; continue; }
            r19 = "transparent";
          case 19:
            r21 = r24.defaultUnderlayOpacity;
            if (!(r21 === r1)) { block = 31; continue; }
            r21 = 0;
          case 31:
            r20 = r24.activeUnderlayOpacity;
            if (!(r20 === r1)) { block = 51; continue; }
            r20 = 0.105;
          case 51:
            r22 = r24.defaultOpacity;
            if (!(r22 === r1)) { block = 64; continue; }
            r22 = 1;
          case 64:
            r15 = r24.animationDuration;
            r23 = r24.androidRipple;
            r14 = r24.delayLongPress;
            if (!(r14 === r1)) { block = 92; continue; }
            r14 = 600;
          case 92:
            r6 = H.scope(env);
            r16 = r24.onLongPress;
            r6[0] = r16;
            r13 = r24.onPress;
            r6[1] = r13;
            r12 = r24.onPressIn;
            r6[2] = r12;
            r11 = r24.onPressOut;
            r6[3] = r11;
            r10 = r24.onHoverIn;
            r6[4] = r10;
            r9 = r24.onHoverOut;
            r6[5] = r9;
            r8 = r24.children;
            r30 = r24.disabled;
            if (!(r30 === r1)) { block = 170; continue; }
            r30 = false;
          case 170:
            r6[6] = r30;
            r25 = r24.cancelOnLeave;
            if (!(r25 === r1)) { block = 186; continue; }
            r25 = true;
          case 186:
            r17 = r24.immediatePressOut;
            if (!(r17 === r1)) { block = 198; continue; }
            r17 = true;
          case 198:
            r5 = env;
            r31 = r24.ref;
            r38 = {};
            r3 = null;
            r36 = Object.setPrototypeOf({underlayColor: 0, defaultUnderlayOpacity: 0, activeUnderlayOpacity: 0, defaultOpacity: 0, animationDuration: 0, androidRipple: 0, delayLongPress: 0, onLongPress: 0, onPress: 0, onPressIn: 0, onPressOut: 0, onHoverIn: 0, onHoverOut: 0, children: 0, disabled: 0, cancelOnLeave: 0, immediatePressOut: 0, ref: 0}, r3);
            r37 = r24;
            r35 = H.spread(r38, r37, r36);
            r7 = r5[2];
            r26 = r7.useState;
            r18 = make23324(r5);
            r27 = Reflect.apply(r26, r1, [r18]);
            r26 = r27;
            r18 = H.begin(r26);
            step = H.next(r18); if (step) { r27 = step.value; } else { r18 = r27 = void 0; };
            r26 = r18;
            r2 = r26 === r1;
            r26 = void 0;
            if (r2) { block = 272; continue; }
            r26 = r27;
          case 272:
            if (r2) { block = 278; continue; }
            H.close(r18, false);
          case 278:
            if (r15 === r1) { block = 758; continue; }
            if (typeof r15 === "number") { block = 686; continue; }
            r18 = "in";
            r2 = r18 in r15;
            r0 = 0;
            r29 = 0;
            if (!r2) { block = 314; continue; }
            r29 = r15.in;
          case 314:
            r18 = "out";
            r2 = r18 in r15;
            r28 = 0;
            if (!r2) { block = 333; continue; }
            r28 = r15.out;
          case 333:
            r18 = r15.tap;
            r2 = r18 == r3;
            r33 = void 0;
            if (r2) { block = 354; continue; }
            r33 = r18.out;
          case 354:
            if (!(r33 == r3)) { block = 361; continue; }
            r33 = r28;
          case 361:
            r27 = r15.tap;
            r2 = r27 == r3;
            r18 = void 0;
            if (r2) { block = 382; continue; }
            r18 = r27.in;
          case 382:
            if (!(r18 == r3)) { block = 389; continue; }
            r18 = r29;
          case 389:
            r27 = globalThis;
            r34 = H.globalValue("Number");
            r32 = r34.isFinite;
            r34 = Reflect.apply(r32, r34, [r18]);
            r32 = r18;
            r18 = 0;
            if (!r34) { block = 427; continue; }
            r2 = r32 >= r0;
            r18 = 0;
            if (!r2) { block = 427; continue; }
            r18 = r32;
          case 427:
            r32 = {tapAnimationInDuration: null, tapAnimationOutDuration: null, longPressAnimationOutDuration: null, hoverAnimationInDuration: null, hoverAnimationOutDuration: null};
            r32.tapAnimationInDuration = r18;
            r34 = H.globalValue("Number");
            r18 = r34.isFinite;
            r34 = Reflect.apply(r18, r34, [r33]);
            r18 = 0;
            if (!r34) { block = 474; continue; }
            r2 = r33 >= r0;
            r18 = 0;
            if (!r2) { block = 474; continue; }
            r18 = r33;
          case 474:
            r32.tapAnimationOutDuration = r18;
            r34 = r15.longPress;
            r2 = r34 == r3;
            r18 = void 0;
            if (r2) { block = 501; continue; }
            r18 = r34.out;
          case 501:
            if (!(r18 == r3)) { block = 508; continue; }
            r18 = r33;
          case 508:
            r34 = H.globalValue("Number");
            r33 = r34.isFinite;
            r34 = Reflect.apply(r33, r34, [r18]);
            r33 = r18;
            r18 = 0;
            if (!r34) { block = 544; continue; }
            r2 = r33 >= r0;
            r18 = 0;
            if (!r2) { block = 544; continue; }
            r18 = r33;
          case 544:
            r32.longPressAnimationOutDuration = r18;
            r33 = r15.hover;
            r2 = r33 == r3;
            r18 = void 0;
            if (r2) { block = 569; continue; }
            r18 = r33.in;
          case 569:
            if (!(r18 == r3)) { block = 576; continue; }
            r18 = r29;
          case 576:
            r33 = H.globalValue("Number");
            r29 = r33.isFinite;
            r33 = Reflect.apply(r29, r33, [r18]);
            r29 = r18;
            r18 = 0;
            if (!r33) { block = 612; continue; }
            r2 = r29 >= r0;
            r18 = 0;
            if (!r2) { block = 612; continue; }
            r18 = r29;
          case 612:
            r32.hoverAnimationInDuration = r18;
            r29 = r15.hover;
            r2 = r29 == r3;
            r18 = void 0;
            if (r2) { block = 637; continue; }
            r18 = r29.out;
          case 637:
            if (!(r18 == r3)) { block = 644; continue; }
            r18 = r28;
          case 644:
            r28 = H.globalValue("Number");
            r27 = r28.isFinite;
            r28 = Reflect.apply(r27, r28, [r18]);
            r27 = r18;
            r18 = 0;
            if (!r28) { block = 680; continue; }
            r2 = r27 >= r0;
            r18 = 0;
            if (!r2) { block = 680; continue; }
            r18 = r27;
          case 680:
            r32.hoverAnimationOutDuration = r18;
            block = 799; continue;
          case 686:
            r18 = globalThis;
            r27 = H.globalValue("Number");
            r18 = r27.isFinite;
            r27 = Reflect.apply(r18, r27, [r15]);
            r0 = 0;
            r18 = 0;
            if (!r27) { block = 723; continue; }
            r2 = r15 >= r0;
            r18 = 0;
            if (!r2) { block = 723; continue; }
            r18 = r15;
          case 723:
            r15 = {tapAnimationInDuration: null, tapAnimationOutDuration: null, longPressAnimationOutDuration: null, hoverAnimationInDuration: null, hoverAnimationOutDuration: null};
            r15.tapAnimationInDuration = r18;
            r15.tapAnimationOutDuration = r18;
            r15.longPressAnimationOutDuration = r18;
            r15.hoverAnimationInDuration = r18;
            r15.hoverAnimationOutDuration = r18;
            r32 = r15;
            block = 799; continue;
          case 758:
            r15 = {tapAnimationInDuration: null, tapAnimationOutDuration: null, longPressAnimationOutDuration: null, hoverAnimationInDuration: null, hoverAnimationOutDuration: null};
            r4 = r5[6];
            r15.tapAnimationInDuration = r4;
            r2 = r5[7];
            r15.tapAnimationOutDuration = r2;
            r15.longPressAnimationOutDuration = r2;
            r15.hoverAnimationInDuration = r4;
            r15.hoverAnimationOutDuration = r2;
            r32 = r15;
          case 799:
            r15 = globalThis;
            r18 = H.globalValue("Number");
            r15 = r18.isFinite;
            r15 = Reflect.apply(r15, r18, [r14]);
            r0 = 0;
            r18 = 0;
            if (!r15) { block = 836; continue; }
            r2 = r14 >= r0;
            r18 = 0;
            if (!r2) { block = 836; continue; }
            r18 = r14;
          case 836:
            r15 = r7.use;
            r28 = r5[0];
            r27 = r5[1];
            r14 = r27[7];
            r14 = Reflect.apply(r28, r1, [r14]);
            r14 = r14.JSResponderContext;
            r33 = Reflect.apply(r15, r1, [r14]);
            r6[7] = r33;
            r15 = r7.useRef;
            r14 = r5[8];
            r14 = r14.Undecided;
            r14 = Reflect.apply(r15, r1, [r14]);
            r6[8] = r14;
            r29 = r7.useCallback;
            r15 = [];
            r15[0] = r30;
            r15[1] = r33;
            r14 = make23325(r6);
            r29 = Reflect.apply(r29, r1, [r14, r15]);
            r15 = r7.useCallback;
            r14 = [];
            r14[0] = r13;
            r13 = make23326(r6);
            r15 = Reflect.apply(r15, r1, [r13, r14]);
            r14 = r7.useCallback;
            r13 = [];
            r13[0] = r33;
            r13[1] = r12;
            r12 = make23327(r6);
            r14 = Reflect.apply(r14, r1, [r12, r13]);
            r13 = r7.useCallback;
            r12 = [];
            r12[0] = r11;
            r11 = make23328(r6);
            r13 = Reflect.apply(r13, r1, [r11, r12]);
            r33 = r7.useCallback;
            r12 = [];
            r12[0] = r16;
            r11 = make23329(r6);
            r12 = Reflect.apply(r33, r1, [r11, r12]);
            r33 = r7.useMemo;
            r11 = [];
            r11[0] = r10;
            r10 = make23330(r6);
            r11 = Reflect.apply(r33, r1, [r10, r11]);
            r33 = r7.useMemo;
            r10 = [];
            r10[0] = r9;
            r9 = make23331(r6);
            r10 = Reflect.apply(r33, r1, [r9, r10]);
            r9 = r7.useCallback;
            r7 = [];
            r6 = make23332(r6);
            r9 = Reflect.apply(r9, r1, [r6, r7]);
            if (!(r23 === r1)) { block = 1104; continue; }
            r33 = r5[5];
            block = 1192; continue;
          case 1104:
            r2 = r23 == r3;
            r7 = void 0;
            if (r2) { block = 1118; continue; }
            r7 = r23.color;
          case 1118:
            r6 = {rippleColor: null, rippleRadius: null, borderless: null, foreground: null};
            r6.rippleColor = r7;
            r2 = r23 == r3;
            r7 = void 0;
            if (r2) { block = 1147; continue; }
            r7 = r23.radius;
          case 1147:
            r6.rippleRadius = r7;
            r2 = r23 == r3;
            r7 = void 0;
            if (r2) { block = 1166; continue; }
            r7 = r23.borderless;
          case 1166:
            r6.borderless = r7;
            r2 = r23 == r3;
            r7 = void 0;
            if (r2) { block = 1185; continue; }
            r7 = r23.foreground;
          case 1185:
            r6.foreground = r7;
            r33 = r6;
          case 1192:
            r6 = r27[8];
            r6 = Reflect.apply(r28, r1, [r6]);
            r6 = r6.getTVProps;
            r34 = Reflect.apply(r6, r1, [r35]);
            r6 = r24.hitSlop;
            if (typeof r6 === "number") { block = 1232; continue; }
            r23 = r24.hitSlop;
            block = 1281; continue;
          case 1232:
            r6 = {top: null, left: null, bottom: null, right: null};
            r7 = r24.hitSlop;
            r6.top = r7;
            r7 = r24.hitSlop;
            r6.left = r7;
            r7 = r24.hitSlop;
            r6.bottom = r7;
            r7 = r24.hitSlop;
            r6.right = r7;
            r23 = r6;
          case 1281:
            r6 = r5[4];
            r7 = r6.jsx;
            r5 = r5[3];
            r6 = r5.default;
            r5 = {};
            r38 = r5;
            r37 = r35;
            r35 = H.spread(r38, r37);
            r38 = r5;
            r37 = r34;
            r34 = H.spread(r38, r37);
            r38 = r5;
            r37 = r33;
            r33 = H.spread(r38, r37);
            r38 = r5;
            r37 = r32;
            r32 = H.spread(r38, r37);
            if (!(r31 == r3)) { block = 1347; continue; }
            r31 = null;
          case 1347:
            H.own(r5, "ref", r31);
            r3 = !r30;
            H.own(r5, "enabled", r3);
            H.own(r5, "onStartShouldSetResponderCapture", r29);
            r27 = r27[9];
            r27 = Reflect.apply(r28, r1, [r27]);
            r27 = r27.getModuleId;
            r27 = Reflect.apply(r27, r1, []);
            H.own(r5, "moduleId", r27);
            H.own(r5, "handlerTag", r26);
            H.own(r5, "cancelOnLeave", r25);
            r24 = r24.testID;
            H.own(r5, "gestureTestID", r24);
            H.own(r5, "gestureHitSlop", r23);
            H.own(r5, "defaultOpacity", r22);
            H.own(r5, "defaultUnderlayOpacity", r21);
            H.own(r5, "activeUnderlayOpacity", r20);
            H.own(r5, "underlayColor", r19);
            H.own(r5, "longPressDuration", r18);
            H.own(r5, "immediatePressOut", r17);
            r3 = r16 !== r1;
            H.own(r5, "hasLongPressHandler", r3);
            H.own(r5, "onButtonPress", r15);
            H.own(r5, "onButtonPressIn", r14);
            H.own(r5, "onButtonPressOut", r13);
            H.own(r5, "onButtonLongPress", r12);
            H.own(r5, "onButtonHoverIn", r11);
            H.own(r5, "onButtonHoverOut", r10);
            H.own(r5, "onButtonInteractionFinished", r9);
            H.own(r5, "children", r8);
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F23324
  function make23324(env) {
    return H.capture(function fn23324() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_getNextHandlerTag = value4.getNextHandlerTag;
      return get_getNextHandlerTag();
    }, env);
  }

  // F23325
  function make23325(env) {
    return H.capture(function fn23325() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[6];
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[7];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.updateResponderEventValue;
        r2 = r2[7];
        r1 = true;
        r2 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F23326
  function make23326(env) {
    return H.capture(function fn23326(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = env.p;
      r4 = r3[8];
      r5 = r4.current;
      r4 = r2[8];
      r6 = r4.Dropped;
      r0 = r5 === r6;
      if (!(r0)) {
        r4 = r4.DroppedAfterLongPress;
        r0 = r5 === r4;
      }
      if (!(r0)) {
        r4 = r3[1];
        r0 = null;
        if (!(r4 == r0)) {
          r3 = arg1;
          r3 = r3.nativeEvent;
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
        }
        r0 = void 0;
        return r0;
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[7];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.dismissKeyboardForDroppedTap;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F23327
  function make23327(env) {
    return H.capture(function fn23327(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = r2[8];
      r7 = r4.current;
      r5 = env.p;
      r3 = r5[8];
      r6 = r3.Undecided;
      if (!(!(r7 === r6))) {
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[7];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.isKeyboardDismissingTap;
        r5 = r2[7];
        r5 = Reflect.apply(r6, r0, [r5]);
        if (!(r5)) {
          r5 = r3.Passed;
        } else {
          r5 = r3.Dropped;
        }
        r4.current = r5;
      }
      r4 = r4.current;
      r5 = r3.Dropped;
      r0 = r4 === r5;
      if (!(r0)) {
        r3 = r3.DroppedAfterLongPress;
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r3 = r2[2];
        r0 = null;
        if (!(r3 == r0)) {
          r2 = arg1;
          r2 = r2.nativeEvent;
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23328
  function make23328(env) {
    return H.capture(function fn23328(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[8];
      r4 = r3.current;
      r3 = env.p;
      r3 = r3[8];
      r5 = r3.Dropped;
      r0 = r4 === r5;
      if (!(r0)) {
        r3 = r3.DroppedAfterLongPress;
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r3 = r2[3];
        r0 = null;
        if (!(r3 == r0)) {
          r2 = arg1;
          r2 = r2.nativeEvent;
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23329
  function make23329(env) {
    return H.capture(function fn23329(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[8];
      r6 = r3.current;
      r2 = env.p;
      r2 = r2[8];
      r5 = r2.Dropped;
      r0 = r6 === r5;
      if (!(r0)) {
        r5 = r2.DroppedAfterLongPress;
        r0 = r6 === r5;
      }
      if (!(r0)) {
        r5 = r4[0];
        r0 = null;
        if (!(r5 == r0)) {
          r4 = arg1;
          r4 = r4.nativeEvent;
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2.DroppedAfterLongPress;
      r3.current = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23330
  function make23330(env) {
    return H.capture(function fn23330() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[4];
      r0 = void 0;
      if (r2) {
        r0 = make32059(r1);
      }
      return r0;
    }, env);
  }

  // F23331
  function make23331(env) {
    return H.capture(function fn23331() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[5];
      r0 = void 0;
      if (r2) {
        r0 = make32060(r1);
      }
      return r0;
    }, env);
  }

  // F23332
  function make23332(env) {
    return H.capture(function fn23332() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[8];
      r5 = r2.current;
      r3 = env.p;
      r1 = r3[8];
      r4 = r1.DroppedAfterLongPress;
      if (!(!(r5 === r4))) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[7];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.dismissKeyboardForDroppedTap;
        r3 = Reflect.apply(r3, r0, []);
      }
      r1 = r1.Undecided;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32059
  function make32059(env) {
    return H.capture(function fn32059(arg1) {
      const value = env[4];
      const get_nativeEvent = arg1.nativeEvent;
      return value(get_nativeEvent);
    }, env);
  }

  // F32060
  function make32060(env) {
    return H.capture(function fn32060(arg1) {
      const value = env[5];
      const get_nativeEvent = arg1.nativeEvent;
      return value(get_nativeEvent);
    }, env);
  }

  return make1703(void 0);
};
