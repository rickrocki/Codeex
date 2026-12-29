// Metro 1704 · PressableWithTouchable
module.exports = function(H) {
  // F1705
  function make1705(env) {
    return H.capture(function module1704(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_isTestEnv = imported4.isTestEnv;
      const value7 = get_isTestEnv();
      scope[4] = value7;
      scope[5] = make11777(void 0);
      scope[6] = 500;
      const value8 = {in: 50, out: 100, tap: null};
      const value9 = {in: 130};
      value8.tap = value9;
      scope[7] = value8;
      exports.default = make11778(scope);
      return void 0;
    }, env);
  }

  // F11777 · noop
  function make11777(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F11778 · PressableWithTouchable
  function make11778(env) {
    return H.capture(function PressableWithTouchable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      r23 = H.scope(env);
      r26 = arg1;
      r10 = r26.testOnly_pressed;
      r27 = r26.hitSlop;
      r37 = r26.pressRetentionOffset;
      r11 = r26.delayHoverIn;
      r23[0] = r11;
      r13 = r26.delayHoverOut;
      r23[1] = r13;
      r22 = r26.delayLongPress;
      r16 = r26.unstable_pressDelay;
      r23[2] = r16;
      r17 = r26.onHoverIn;
      r23[3] = r17;
      r15 = r26.onHoverOut;
      r23[4] = r15;
      r21 = r26.onPress;
      r23[5] = r21;
      r20 = r26.onPressIn;
      r23[6] = r20;
      r19 = r26.onPressOut;
      r23[7] = r19;
      r18 = r26.onLongPress;
      r23[8] = r18;
      r8 = r26.onLayout;
      r23[9] = r8;
      r12 = r26.style;
      r9 = r26.children;
      r30 = r26.android_disableSound;
      r28 = r26.android_ripple;
      r33 = r26.disabled;
      r34 = r26.accessible;
      r35 = r26.ref;
      r25 = r26.immediatePressOut;
      r1 = void 0;
      if (!(!(r25 === r1))) {
        r25 = false;
      }
      r14 = env;
      r40 = {};
      r6 = null;
      r38 = Object.setPrototypeOf({testOnly_pressed: 0, hitSlop: 0, pressRetentionOffset: 0, delayHoverIn: 0, delayHoverOut: 0, delayLongPress: 0, unstable_pressDelay: 0, onHoverIn: 0, onHoverOut: 0, onPress: 0, onPressIn: 0, onPressOut: 0, onLongPress: 0, onLayout: 0, style: 0, children: 0, android_disableSound: 0, android_ripple: 0, disabled: 0, accessible: 0, ref: 0, immediatePressOut: 0}, r6);
      r39 = r26;
      r26 = H.spread(r40, r39, r38);
      r8 = r26.cancelable;
      r8 = r26.dimensionsAfterResize;
      r8 = r26.simultaneousWith;
      r8 = r26.requireToFail;
      r8 = r26.block;
      r40 = {};
      r38 = Object.setPrototypeOf({cancelable: 0, dimensionsAfterResize: 0, simultaneousWith: 0, requireToFail: 0, block: 0}, r6);
      r39 = r26;
      r36 = H.spread(r40, r39, r38);
      r24 = r14[2];
      r8 = r24.useState;
      r5 = false;
      r8 = Reflect.apply(r8, r1, [r5]);
      r31 = r8;
      r26 = H.begin(r31);
      r8 = r31;
      step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
      r8 = r26;
      r2 = r8 === r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r29;
      }
      r29 = void 0;
      if (!(r2)) {
        step = H.next(r26); if (step) { r31 = step.value; } else { r26 = r31 = void 0; };
        r32 = r26;
        r3 = r32 === r1;
        r29 = void 0;
        r2 = r3;
        if (!(r3)) {
          r29 = r31;
          r2 = r3;
        }
      }
      r23[10] = r29;
      if (!(r2)) {
        H.close(r26, false);
      }
      r29 = r24.useRef;
      r26 = {press: null, hoverIn: null, hoverOut: null};
      r26 = Reflect.apply(r29, r1, [r26]);
      r23[11] = r26;
      r29 = r24.useRef;
      r26 = {width: 0, height: 0};
      r26 = Reflect.apply(r29, r1, [r26]);
      r23[12] = r26;
      r26 = r24.useRef;
      r26 = Reflect.apply(r26, r1, [r5]);
      r23[13] = r26;
      r29 = r24.useEffect;
      r26 = [];
      r24 = make23333(r23);
      r24 = Reflect.apply(r29, r1, [r24, r26]);
      r24 = void 0;
      if (r28) {
        r29 = r28.color;
        if (!(!(r29 == r6))) {
          r29 = void 0;
        }
        r26 = {color: null, borderless: null, radius: null, foreground: null};
        r26.color = r29;
        r29 = r28.borderless;
        if (!(!(r29 == r6))) {
          r29 = void 0;
        }
        r26.borderless = r29;
        r29 = r28.radius;
        if (!(!(r29 == r6))) {
          r29 = void 0;
        }
        r26.radius = r29;
        r28 = r28.foreground;
        if (!(!(r28 == r6))) {
          r28 = void 0;
        }
        r26.foreground = r28;
        r24 = r26;
      }
      if (!(typeof r27 === "number")) {
        r31 = r27;
        if (!(!(r31 == r6))) {
          r28 = r14[0];
          r26 = r14[1];
          r26 = r26[4];
          r26 = Reflect.apply(r28, r1, [r26]);
          r26 = r26.numberAsInset;
          r0 = 0;
          r31 = Reflect.apply(r26, r1, [r0]);
        }
      } else {
        r28 = r14[0];
        r26 = r14[1];
        r26 = r26[4];
        r26 = Reflect.apply(r28, r1, [r26]);
        r26 = r26.numberAsInset;
        r31 = Reflect.apply(r26, r1, [r27]);
      }
      r23[14] = r31;
      r28 = r14[0];
      r26 = r14[1];
      r27 = r26[4];
      r27 = Reflect.apply(r28, r1, [r27]);
      r29 = r27.addInsets;
      if (!(typeof r37 === "number")) {
        r27 = r37;
        if (!(!(r27 == r6))) {
          r32 = r26[4];
          r32 = Reflect.apply(r28, r1, [r32]);
          r32 = r32.numberAsInset;
          r0 = 0;
          r27 = Reflect.apply(r32, r1, [r0]);
        }
      } else {
        r32 = r26[4];
        r32 = Reflect.apply(r28, r1, [r32]);
        r32 = r32.numberAsInset;
        r27 = Reflect.apply(r32, r1, [r37]);
      }
      r32 = Reflect.apply(r29, r1, [r31, r27]);
      if (!(!(r22 == r6))) {
        r22 = r14[6];
      }
      if (!(!(r16 == r6))) {
        r16 = 0;
      }
      r29 = r22 + r16;
      r16 = make23335(r23);
      r23[15] = r16;
      r22 = void 0;
      if (r21) {
        r22 = make23338(r23);
      }
      r16 = void 0;
      if (r18) {
        r16 = make23339(r23);
      }
      r3 = r17 != r6;
      if (!(r3)) {
        r2 = r15 != r6;
        if (r2) {
          r4 = !r13;
          r2 = !r4;
        }
        r3 = r2;
      }
      r2 = r15 != r6;
      if (!(r2)) {
        r4 = r17 != r6;
        if (r4) {
          r7 = !r11;
          r4 = !r7;
        }
        r2 = r4;
      }
      r13 = void 0;
      if (r3) {
        r13 = make23340(r23);
      }
      r11 = void 0;
      if (r2) {
        r11 = make23341(r23);
      }
      if (!(!(r10 == r6))) {
        r10 = r8;
      }
      r27 = r12;
      if (!(!(typeof r27 === "function"))) {
        r8 = {pressed: null};
        r8.pressed = r10;
        r27 = Reflect.apply(r12, r1, [r8]);
      }
      r12 = r9;
      if (!(!(typeof r12 === "function"))) {
        r8 = {pressed: null};
        r8.pressed = r10;
        r12 = Reflect.apply(r9, r1, [r8]);
      }
      r31 = make23334(r23);
      r8 = r14[3];
      r10 = r8.jsxs;
      r8 = r26[5];
      r8 = Reflect.apply(r28, r1, [r8]);
      r9 = r8.Touchable;
      r8 = {};
      r40 = r8;
      r39 = r36;
      r36 = H.spread(r40, r39);
      H.own(r8, "ref", r35);
      r5 = r34 !== r5;
      H.own(r8, "accessible", r5);
      r5 = true;
      r5 = r33 === r5;
      H.own(r8, "disabled", r5);
      H.own(r8, "hitSlop", r32);
      H.own(r8, "onLayout", r31);
      H.own(r8, "androidRipple", r24);
      if (!(!(r30 == r6))) {
        r30 = void 0;
      }
      r24 = make23336(r23);
      r23 = make23337(r23);
      H.own(r8, "touchSoundDisabled", r30);
      H.own(r8, "delayLongPress", r29);
      r26 = r26[6];
      r26 = Reflect.apply(r28, r1, [r26]);
      r28 = r26.pointerStyle;
      r26 = [];
      r26[0] = r28;
      r26[1] = r27;
      H.own(r8, "style", r26);
      r26 = r14[7];
      H.own(r8, "animationDuration", r26);
      H.own(r8, "immediatePressOut", r25);
      H.own(r8, "onPressIn", r24);
      H.own(r8, "onPressOut", r23);
      H.own(r8, "onPress", r22);
      H.own(r8, "onLongPress", r16);
      H.own(r8, "onHoverIn", r13);
      H.own(r8, "onHoverOut", r11);
      r13 = r14[4];
      r11 = void 0;
      if (r13) {
        r16 = r21;
        if (r21) {
          r16 = r21;
          if (r5) {
            r16 = r14[5];
          }
        }
        r11 = r16;
      }
      H.own(r8, "testOnly_onPress", r11);
      r11 = void 0;
      if (r13) {
        r16 = r20;
        if (r20) {
          r16 = r20;
          if (r5) {
            r16 = r14[5];
          }
        }
        r11 = r16;
      }
      H.own(r8, "testOnly_onPressIn", r11);
      r11 = void 0;
      if (r13) {
        r16 = r19;
        if (r19) {
          r16 = r19;
          if (r5) {
            r16 = r14[5];
          }
        }
        r11 = r16;
      }
      H.own(r8, "testOnly_onPressOut", r11);
      r11 = void 0;
      if (r13) {
        r16 = r18;
        if (r18) {
          r16 = r18;
          if (r5) {
            r16 = r14[5];
          }
        }
        r11 = r16;
      }
      H.own(r8, "testOnly_onLongPress", r11);
      r11 = void 0;
      if (r13) {
        r16 = r17;
        if (r17) {
          r16 = r17;
          if (r5) {
            r16 = r14[5];
          }
        }
        r11 = r16;
      }
      H.own(r8, "testOnly_onHoverIn", r11);
      r11 = void 0;
      if (r13) {
        r13 = r15;
        if (r15) {
          r13 = r15;
          if (r5) {
            r13 = r14[5];
          }
        }
        r11 = r13;
      }
      H.own(r8, "testOnly_onHoverOut", r11);
      r11 = [];
      r11[0] = r12;
      r11[1] = r6;
      H.own(r8, "children", r11);
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      return r8;
    }, env);
  }

  // F23333
  function make23333(env) {
    return H.capture(function fn23333() {
      return make32061(env);
    }, env);
  }

  // F23334 · handleLayout
  function make23334(env) {
    return H.capture(function handleLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = arg1;
      r3 = r2[9];
      r0 = null;
      if (!(r3 == r0)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r2 = r2[12];
      r1 = r1.nativeEvent;
      r1 = r1.layout;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23335 · firePressIn
  function make23335(env) {
    return H.capture(function firePressIn(arg1) {
    }, env);
  }

  // F23336 · handlePressIn
  function make23336(env) {
    return H.capture(function handlePressIn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r5 = r3[13];
      r4 = env.p;
      r7 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r0 = void 0;
      r4 = Reflect.apply(r7, r0, [r4]);
      r10 = r4.isTouchWithinInset;
      r4 = r3[12];
      r9 = r4.current;
      r8 = r3[14];
      r7 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
      r4 = r6.x;
      r7.locationX = r4;
      r4 = r6.y;
      r7.locationY = r4;
      r4 = r6.absoluteX;
      r7.pageX = r4;
      r4 = r6.absoluteY;
      r7.pageY = r4;
      r4 = globalThis;
      r12 = H.globalValue("Date");
      r11 = r12.now;
      r11 = Reflect.apply(r11, r12, []);
      r7.timestamp = r11;
      r11 = [];
      r7.touches = r11;
      r11 = [];
      r7.changedTouches = r11;
      r7 = Reflect.apply(r10, r0, [r9, r8, r7]);
      r5.current = r7;
      r5 = r5.current;
      if (!(r5)) {
        return r0;
      }
      r5 = r3[2];
      if (!(r5)) {
        r7 = r3[15];
        if (!(typeof r7 === "function")) {
          r15 = "Trying to call a non-function";
          r7 = H.invalid(r15);
        }
        r7 = r3[10];
        r1 = true;
        r7 = Reflect.apply(r7, r0, [r1]);
        r7 = r3[6];
        r1 = null;
        if (!(r7 == r1)) {
          r10 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
          r8 = r6.x;
          r10.locationX = r8;
          r8 = r6.y;
          r10.locationY = r8;
          r8 = r6.absoluteX;
          r10.pageX = r8;
          r6 = r6.absoluteY;
          r10.pageY = r6;
          r8 = H.globalValue("Date");
          r6 = r8.now;
          r6 = Reflect.apply(r6, r8, []);
          r10.timestamp = r6;
          r6 = [];
          r10.touches = r6;
          r6 = [];
          r10.changedTouches = r6;
          r6 = {nativeEvent: null};
          r8 = {};
          r15 = r8;
          r14 = r10;
          r9 = H.spread(r15, r14);
          r9 = [];
          r9[0] = r10;
          H.own(r8, "touches", r9);
          r9 = [];
          r9[0] = r10;
          H.own(r8, "changedTouches", r9);
          r6.nativeEvent = r8;
          r6 = Reflect.apply(r7, r0, [r6]);
        }
        return r0;
      }
      r3 = r3[11];
      r6 = r3.current;
      r6 = r6.press;
      if (r6) {
        r7 = H.globalValue("clearTimeout");
        r6 = r3.current;
        r6 = r6.press;
        r6 = Reflect.apply(r7, r0, [r6]);
      }
      r3 = r3.current;
      r4 = H.globalValue("setTimeout");
      r2 = make32062(r2);
      r2 = Reflect.apply(r4, r0, [r2, r5]);
      r3.press = r2;
      return r0;
    }, env);
  }

  // F23337 · handlePressOut
  function make23337(env) {
    return H.capture(function handlePressOut(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = r4[13];
      r3 = r3.current;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r3 = arg1;
      r6 = r4[11];
      r5 = r6.current;
      r5 = r5.press;
      if (r5) {
        r5 = globalThis;
        r8 = H.globalValue("clearTimeout");
        r7 = r6.current;
        r7 = r7.press;
        r0 = void 0;
        r7 = Reflect.apply(r8, r0, [r7]);
        r6 = r6.current;
        r1 = null;
        r6.press = r1;
        r6 = r4[15];
        if (!(typeof r6 === "function")) {
          r11 = "Trying to call a non-function";
          r6 = H.invalid(r11);
        }
        r6 = r4[10];
        r2 = true;
        r6 = Reflect.apply(r6, r0, [r2]);
        r6 = r4[6];
        if (!(r6 == r1)) {
          r9 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
          r7 = r3.x;
          r9.locationX = r7;
          r7 = r3.y;
          r9.locationY = r7;
          r7 = r3.absoluteX;
          r9.pageX = r7;
          r7 = r3.absoluteY;
          r9.pageY = r7;
          r7 = H.globalValue("Date");
          r5 = r7.now;
          r5 = Reflect.apply(r5, r7, []);
          r9.timestamp = r5;
          r5 = [];
          r9.touches = r5;
          r5 = [];
          r9.changedTouches = r5;
          r5 = {nativeEvent: null};
          r7 = {};
          r11 = r7;
          r10 = r9;
          r8 = H.spread(r11, r10);
          r8 = [];
          r8[0] = r9;
          H.own(r7, "touches", r8);
          r8 = [];
          r8[0] = r9;
          H.own(r7, "changedTouches", r8);
          r5.nativeEvent = r7;
          r5 = Reflect.apply(r6, r0, [r5]);
        }
      }
      r5 = r4[10];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r4 = r4[7];
      r1 = null;
      if (!(r4 == r1)) {
        r7 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
        r5 = r3.x;
        r7.locationX = r5;
        r5 = r3.y;
        r7.locationY = r5;
        r5 = r3.absoluteX;
        r7.pageX = r5;
        r3 = r3.absoluteY;
        r7.pageY = r3;
        r3 = globalThis;
        r5 = H.globalValue("Date");
        r3 = r5.now;
        r3 = Reflect.apply(r3, r5, []);
        r7.timestamp = r3;
        r3 = [];
        r7.touches = r3;
        r3 = [];
        r7.changedTouches = r3;
        r3 = {nativeEvent: null};
        r5 = {};
        r11 = r5;
        r10 = r7;
        r6 = H.spread(r11, r10);
        r6 = [];
        r6[0] = r7;
        H.own(r5, "touches", r6);
        r6 = [];
        r6[0] = r7;
        H.own(r5, "changedTouches", r6);
        r3.nativeEvent = r5;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F23338
  function make23338(env) {
    return H.capture(function fn23338(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[13];
      r1 = r1.current;
      if (r1) {
        r1 = arg1;
        r2 = r2[5];
        r5 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
        r3 = r1.x;
        r5.locationX = r3;
        r3 = r1.y;
        r5.locationY = r3;
        r3 = r1.absoluteX;
        r5.pageX = r3;
        r1 = r1.absoluteY;
        r5.pageY = r1;
        r1 = globalThis;
        r3 = H.globalValue("Date");
        r1 = r3.now;
        r1 = Reflect.apply(r1, r3, []);
        r5.timestamp = r1;
        r1 = [];
        r5.touches = r1;
        r1 = [];
        r5.changedTouches = r1;
        r1 = {nativeEvent: null};
        r3 = {};
        r7 = r3;
        r6 = r5;
        r4 = H.spread(r7, r6);
        r4 = [];
        r4[0] = r5;
        H.own(r3, "touches", r4);
        r4 = [];
        r4[0] = r5;
        H.own(r3, "changedTouches", r4);
        r1.nativeEvent = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23339
  function make23339(env) {
    return H.capture(function fn23339(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = r4[13];
      r3 = r3.current;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r3 = arg1;
      r6 = r4[11];
      r5 = r6.current;
      r5 = r5.press;
      if (r5) {
        r5 = globalThis;
        r8 = H.globalValue("clearTimeout");
        r7 = r6.current;
        r7 = r7.press;
        r0 = void 0;
        r7 = Reflect.apply(r8, r0, [r7]);
        r6 = r6.current;
        r2 = null;
        r6.press = r2;
        r6 = r4[15];
        if (!(typeof r6 === "function")) {
          r11 = "Trying to call a non-function";
          r6 = H.invalid(r11);
        }
        r6 = r4[10];
        r1 = true;
        r6 = Reflect.apply(r6, r0, [r1]);
        r6 = r4[6];
        if (!(r6 == r2)) {
          r9 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
          r7 = r3.x;
          r9.locationX = r7;
          r7 = r3.y;
          r9.locationY = r7;
          r7 = r3.absoluteX;
          r9.pageX = r7;
          r7 = r3.absoluteY;
          r9.pageY = r7;
          r7 = H.globalValue("Date");
          r5 = r7.now;
          r5 = Reflect.apply(r5, r7, []);
          r9.timestamp = r5;
          r5 = [];
          r9.touches = r5;
          r5 = [];
          r9.changedTouches = r5;
          r5 = {nativeEvent: null};
          r7 = {};
          r11 = r7;
          r10 = r9;
          r8 = H.spread(r11, r10);
          r8 = [];
          r8[0] = r9;
          H.own(r7, "touches", r8);
          r8 = [];
          r8[0] = r9;
          H.own(r7, "changedTouches", r8);
          r5.nativeEvent = r7;
          r5 = Reflect.apply(r6, r0, [r5]);
        }
      }
      r4 = r4[8];
      r7 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
      r5 = r3.x;
      r7.locationX = r5;
      r5 = r3.y;
      r7.locationY = r5;
      r5 = r3.absoluteX;
      r7.pageX = r5;
      r3 = r3.absoluteY;
      r7.pageY = r3;
      r3 = globalThis;
      r5 = H.globalValue("Date");
      r3 = r5.now;
      r3 = Reflect.apply(r3, r5, []);
      r7.timestamp = r3;
      r3 = [];
      r7.touches = r3;
      r3 = [];
      r7.changedTouches = r3;
      r3 = {nativeEvent: null};
      r5 = {};
      r11 = r5;
      r10 = r7;
      r6 = H.spread(r11, r10);
      r6 = [];
      r6[0] = r7;
      H.own(r5, "touches", r6);
      r6 = [];
      r6[0] = r7;
      H.own(r5, "changedTouches", r6);
      r3.nativeEvent = r5;
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F23340
  function make23340(env) {
    return H.capture(function fn23340(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r2 = r4[11];
      r5 = r2.current;
      r5 = r5.hoverOut;
      if (r5) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r2.current;
        r5 = r5.hoverOut;
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r2.current;
        r0 = null;
        r5.hoverOut = r0;
      }
      r5 = r4[3];
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r4 = r4[0];
      if (!(r4)) {
        r8 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
        r6 = r3.x;
        r8.locationX = r6;
        r6 = r3.y;
        r8.locationY = r6;
        r6 = r3.absoluteX;
        r8.pageX = r6;
        r3 = r3.absoluteY;
        r8.pageY = r3;
        r3 = globalThis;
        r6 = H.globalValue("Date");
        r3 = r6.now;
        r3 = Reflect.apply(r3, r6, []);
        r8.timestamp = r3;
        r3 = [];
        r8.touches = r3;
        r3 = [];
        r8.changedTouches = r3;
        r3 = {nativeEvent: null};
        r6 = {};
        r10 = r6;
        r9 = r8;
        r7 = H.spread(r10, r9);
        r7 = [];
        r7[0] = r8;
        H.own(r6, "touches", r7);
        r7 = [];
        r7[0] = r8;
        H.own(r6, "changedTouches", r7);
        r3.nativeEvent = r6;
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        return r0;
      }
      r2 = r2.current;
      r3 = globalThis;
      r3 = H.globalValue("setTimeout");
      r0 = void 0;
      r1 = make32063(r1);
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r2.hoverIn = r1;
      return r0;
    }, env);
  }

  // F23341
  function make23341(env) {
    return H.capture(function fn23341(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r2 = r4[11];
      r5 = r2.current;
      r5 = r5.hoverIn;
      if (r5) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r2.current;
        r5 = r5.hoverIn;
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r2.current;
        r0 = null;
        r5.hoverIn = r0;
      }
      r5 = r4[4];
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r4 = r4[1];
      if (!(r4)) {
        r8 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
        r6 = r3.x;
        r8.locationX = r6;
        r6 = r3.y;
        r8.locationY = r6;
        r6 = r3.absoluteX;
        r8.pageX = r6;
        r3 = r3.absoluteY;
        r8.pageY = r3;
        r3 = globalThis;
        r6 = H.globalValue("Date");
        r3 = r6.now;
        r3 = Reflect.apply(r3, r6, []);
        r8.timestamp = r3;
        r3 = [];
        r8.touches = r3;
        r3 = [];
        r8.changedTouches = r3;
        r3 = {nativeEvent: null};
        r6 = {};
        r10 = r6;
        r9 = r8;
        r7 = H.spread(r10, r9);
        r7 = [];
        r7[0] = r8;
        H.own(r6, "touches", r7);
        r7 = [];
        r7[0] = r8;
        H.own(r6, "changedTouches", r7);
        r3.nativeEvent = r6;
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        return r0;
      }
      r2 = r2.current;
      r3 = globalThis;
      r3 = H.globalValue("setTimeout");
      r0 = void 0;
      r1 = make32064(r1);
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r2.hoverOut = r1;
      return r0;
    }, env);
  }

  // F32061
  function make32061(env) {
    return H.capture(function fn32061() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[11];
      r1 = r1.current;
      r2 = r1.press;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.press;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1.hoverIn;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.hoverIn;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1.hoverOut;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.hoverOut;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32062
  function make32062(env) {
    return H.capture(function fn32062() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env.p;
      r3 = r4[11];
      r3 = r3.current;
      r2 = null;
      r3.press = r2;
      r5 = r4[15];
      r3 = env;
      r3 = r3[0];
      if (!(typeof r5 === "function")) {
        r9 = "Trying to call a non-function";
        r5 = H.invalid(r9);
      }
      r5 = r4[10];
      r1 = true;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r4 = r4[6];
      if (!(r4 == r2)) {
        r7 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
        r5 = r3.x;
        r7.locationX = r5;
        r5 = r3.y;
        r7.locationY = r5;
        r5 = r3.absoluteX;
        r7.pageX = r5;
        r3 = r3.absoluteY;
        r7.pageY = r3;
        r3 = globalThis;
        r5 = H.globalValue("Date");
        r3 = r5.now;
        r3 = Reflect.apply(r3, r5, []);
        r7.timestamp = r3;
        r3 = [];
        r7.touches = r3;
        r3 = [];
        r7.changedTouches = r3;
        r3 = {nativeEvent: null};
        r5 = {};
        r9 = r5;
        r8 = r7;
        r6 = H.spread(r9, r8);
        r6 = [];
        r6[0] = r7;
        H.own(r5, "touches", r6);
        r6 = [];
        r6[0] = r7;
        H.own(r5, "changedTouches", r6);
        r3.nativeEvent = r5;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F32063
  function make32063(env) {
    return H.capture(function fn32063() {
      const get_p = env.p;
      const value = get_p[11];
      const get_current = value.current;
      get_current.hoverIn = null;
      const value2 = get_p[3];
      const value3 = env[0];
      const value4 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
      const get_x = value3.x;
      value4.locationX = get_x;
      const get_y = value3.y;
      value4.locationY = get_y;
      const get_absoluteX = value3.absoluteX;
      value4.pageX = get_absoluteX;
      const get_absoluteY = value3.absoluteY;
      value4.pageY = get_absoluteY;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value5 = Reflect.apply(get_now, global_Date, []);
      value4.timestamp = value5;
      const value6 = [];
      value4.touches = value6;
      const value7 = [];
      value4.changedTouches = value7;
      const value8 = {nativeEvent: null};
      const value9 = {};
      H.spread(value9, value4);
      const value10 = [];
      value10[0] = value4;
      H.own(value9, "touches", value10);
      const value11 = [];
      value11[0] = value4;
      H.own(value9, "changedTouches", value11);
      value8.nativeEvent = value9;
      value2(value8);
      return void 0;
    }, env);
  }

  // F32064
  function make32064(env) {
    return H.capture(function fn32064() {
      const get_p = env.p;
      const value = get_p[11];
      const get_current = value.current;
      get_current.hoverOut = null;
      const value2 = get_p[4];
      const value3 = env[0];
      const value4 = {identifier: 0, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null, force: void 0};
      const get_x = value3.x;
      value4.locationX = get_x;
      const get_y = value3.y;
      value4.locationY = get_y;
      const get_absoluteX = value3.absoluteX;
      value4.pageX = get_absoluteX;
      const get_absoluteY = value3.absoluteY;
      value4.pageY = get_absoluteY;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value5 = Reflect.apply(get_now, global_Date, []);
      value4.timestamp = value5;
      const value6 = [];
      value4.touches = value6;
      const value7 = [];
      value4.changedTouches = value7;
      const value8 = {nativeEvent: null};
      const value9 = {};
      H.spread(value9, value4);
      const value10 = [];
      value10[0] = value4;
      H.own(value9, "touches", value10);
      const value11 = [];
      value11[0] = value4;
      H.own(value9, "changedTouches", value11);
      value8.nativeEvent = value9;
      value2(value8);
      return void 0;
    }, env);
  }

  return make1705(void 0);
};
