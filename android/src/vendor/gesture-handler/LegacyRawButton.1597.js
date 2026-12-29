// Metro 1597 · LegacyRawButton
module.exports = function(H) {
  // F1598
  function make1598(env) {
    return H.capture(function module1597(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = H.scope(env);
      r8 = metroRequire;
      r1[0] = r8;
      r2 = exports;
      r7 = dependencies;
      r1[1] = r7;
      r3 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r5, r6, [r2, r4, r3]);
      r0 = void 0;
      r2.LegacyBaseButton = r0;
      r2.LegacyBorderlessButton = r0;
      r2.LegacyPureNativeButton = r0;
      r2.LegacyRawButton = r0;
      r2.LegacyRectButton = r0;
      r3 = r7[0];
      r5 = Reflect.apply(r8, r0, [r3]);
      r4 = r5.default;
      r3 = r7[1];
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      r4 = r7[2];
      r4 = Reflect.apply(r8, r0, [r4]);
      r1[2] = r4;
      r5 = r7[3];
      r9 = Reflect.apply(r8, r0, [r5]);
      r6 = r9.default;
      r5 = r7[4];
      r5 = Reflect.apply(r8, r0, [r5]);
      r6 = Reflect.apply(r6, r9, [r5]);
      r5 = r7[3];
      r10 = Reflect.apply(r8, r0, [r5]);
      r9 = r10.default;
      r5 = r7[5];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = Reflect.apply(r9, r10, [r5]);
      r1[3] = r5;
      r7 = r7[6];
      r7 = Reflect.apply(r8, r0, [r7]);
      r1[4] = r7;
      r7 = r6.default;
      r6 = r5.default;
      r5 = {shouldCancelWhenOutside: false, shouldActivateOnStart: false};
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r1[5] = r5;
      r5 = make11521(r1);
      r1[6] = r5;
      r2.LegacyRawButton = r5;
      r6 = r3.Component;
      r8 = H.derived(make11522(r1), r6); r5 = r8.prototype;
      r7 = r5;
      r6 = "render";
      r5 = make11523(r1);
      H.own(r7, r6, r5, false);
      r1[14] = r8;
      r5 = {delayLongPress: 600};
      H.own(r8, "defaultProps", r5);
      r1[7] = r8;
      r7 = r4.Animated;
      r5 = r7.createAnimatedComponent;
      r5 = Reflect.apply(r5, r7, [r8]);
      r1[8] = r5;
      r5 = make11524(r1);
      r1[9] = r5;
      r2.LegacyBaseButton = r5;
      r5 = make11525(r1);
      r1[10] = r5;
      r7 = r4.StyleSheet;
      r5 = r7.create;
      r4 = {underlay: null};
      r8 = {position: "absolute", left: 0, right: 0, bottom: 0, top: 0};
      r4.underlay = r8;
      r4 = Reflect.apply(r5, r7, [r4]);
      r1[11] = r4;
      r4 = r3.Component;
      r4 = H.derived(make11526(r1), r4); r5 = r4.prototype;
      r7 = r5;
      r5 = make11527(r1);
      H.own(r7, r6, r5, false);
      r1[15] = r4;
      r5 = {activeOpacity: 0.105, underlayColor: "black"};
      H.own(r4, "defaultProps", r5);
      r1[12] = r4;
      r4 = make11528(r1);
      r2.LegacyRectButton = r4;
      r3 = r3.Component;
      r3 = H.derived(make11529(r1), r3); r4 = r3.prototype;
      r5 = r4;
      r4 = make11530(r1);
      H.own(r5, r6, r4, false);
      r1[16] = r3;
      r4 = {activeOpacity: 0.3, borderless: true};
      H.own(r3, "defaultProps", r4);
      r1[13] = r3;
      r3 = make11531(r1);
      r2.LegacyBorderlessButton = r3;
      r1 = make11532(r1);
      r2.LegacyPureNativeButton = r1;
      return r0;
    }, env);
  }

  // F11521 · LegacyRawButton
  function make11521(env) {
    return H.capture(function LegacyRawButton(arg1) {
      const value = env[4];
      const get_jsx = value.jsx;
      const value2 = env[5];
      const value3 = {};
      H.spread(value3, arg1);
      H.own(value3, "needsOffscreenAlphaCompositing", true);
      return get_jsx(value2, value3);
    }, env);
  }

  // F11522 · InnerBaseButton
  function make11522(env) {
    return H.capture(function InnerBaseButton(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[14];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const scope = H.scope(env);
      scope[0] = value4;
      const fn_handleEvent = make23147(scope);
      H.own(value4, "handleEvent", fn_handleEvent);
      const fn_onLongPress = make23148(scope);
      H.own(value4, "onLongPress", fn_onLongPress);
      const fn_onHandlerStateChange = make23149(scope);
      H.own(value4, "onHandlerStateChange", fn_onHandlerStateChange);
      const fn_onGestureEvent = make23150(scope);
      H.own(value4, "onGestureEvent", fn_onGestureEvent);
      value4.lastIsPressed = false;
      value4.longPressDetected = false;
      return value4;
    }, env);
  }

  // F11523 · render
  function make11523(env) {
    return H.capture(function render() {
      "use strict";
      const get_props = this.props;
      const get_rippleColor = get_props.rippleColor;
      const value = {};
      const value2 = Object.setPrototypeOf({rippleColor: 0}, null);
      const value3 = H.spread(value, get_props, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[6];
      const value6 = {ref: null, rippleColor: null};
      const get_props2 = this.props;
      const get_innerRef = get_props2.innerRef;
      value6.ref = get_innerRef;
      value6.rippleColor = get_rippleColor;
      H.spread(value6, value3);
      const get_onGestureEvent = this.onGestureEvent;
      H.own(value6, "onGestureEvent", get_onGestureEvent);
      const get_onHandlerStateChange = this.onHandlerStateChange;
      H.own(value6, "onHandlerStateChange", get_onHandlerStateChange);
      return get_jsx(value5, value6);
    }, env);
  }

  // F11524 · LegacyBaseButton
  function make11524(env) {
    return H.capture(function LegacyBaseButton(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[7];
      const value6 = {innerRef: null};
      value6.innerRef = get_ref;
      H.spread(value6, value3);
      return get_jsx(value5, value6);
    }, env);
  }

  // F11525 · AnimatedBaseButton
  function make11525(env) {
    return H.capture(function AnimatedBaseButton(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[8];
      const value6 = {innerRef: null};
      value6.innerRef = get_ref;
      H.spread(value6, value3);
      return get_jsx(value5, value6);
    }, env);
  }

  // F11526 · InnerRectButton
  function make11526(env) {
    return H.capture(function InnerRectButton(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[15];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const scope = H.scope(null);
      scope[0] = value4;
      const fn_onActiveStateChange = make23151(scope);
      H.own(value4, "onActiveStateChange", fn_onActiveStateChange);
      const value5 = env[2];
      const get_Animated = value5.Animated;
      const get_Value = get_Animated.Value;
      const value6 = Reflect.construct(get_Value, [0]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      value4.opacity = value7;
      return value4;
    }, env);
  }

  // F11527 · render
  function make11527(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r11 = this;
      r8 = env;
      r4 = r11.props;
      r5 = r4.children;
      r3 = r4.style;
      r1 = r4.activeOpacity;
      r15 = {};
      r0 = null;
      r13 = Object.setPrototypeOf({children: 0, style: 0, activeOpacity: 0}, r0);
      r14 = r4;
      r7 = H.spread(r15, r14, r13);
      r4 = r8[2];
      r2 = r4.StyleSheet;
      r1 = r2.flatten;
      r10 = Reflect.apply(r1, r2, [r3]);
      if (!(!(r10 == r0))) {
        r10 = {};
      }
      r6 = r8[4];
      r3 = r6.jsxs;
      r2 = r8[9];
      r1 = {};
      r15 = r1;
      r14 = r7;
      r7 = H.spread(r15, r14);
      r7 = r11.props;
      r7 = r7.innerRef;
      H.own(r1, "ref", r7);
      H.own(r1, "style", r10);
      r7 = r11.onActiveStateChange;
      H.own(r1, "onActiveStateChange", r7);
      r7 = r6.jsx;
      r4 = r4.Animated;
      r6 = r4.View;
      r4 = {style: null};
      r8 = r8[11];
      r9 = r8.underlay;
      r8 = [];
      r8[0] = r9;
      r9 = {opacity: null};
      r12 = r11.opacity;
      r9.opacity = r12;
      r8[1] = r9;
      r9 = {backgroundColor: null, borderRadius: null, borderTopLeftRadius: null, borderTopRightRadius: null, borderBottomLeftRadius: null, borderBottomRightRadius: null};
      r11 = r11.props;
      r11 = r11.underlayColor;
      r9.backgroundColor = r11;
      r11 = r10.borderRadius;
      r9.borderRadius = r11;
      r11 = r10.borderTopLeftRadius;
      r9.borderTopLeftRadius = r11;
      r11 = r10.borderTopRightRadius;
      r9.borderTopRightRadius = r11;
      r11 = r10.borderBottomLeftRadius;
      r9.borderBottomLeftRadius = r11;
      r10 = r10.borderBottomRightRadius;
      r9.borderBottomRightRadius = r10;
      r8[2] = r9;
      r4.style = r8;
      r0 = void 0;
      r6 = Reflect.apply(r7, r0, [r6, r4]);
      r4 = [];
      r4[0] = r6;
      r4[1] = r5;
      H.own(r1, "children", r4);
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F11528 · LegacyRectButton
  function make11528(env) {
    return H.capture(function LegacyRectButton(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[12];
      const value6 = {innerRef: null};
      value6.innerRef = get_ref;
      H.spread(value6, value3);
      return get_jsx(value5, value6);
    }, env);
  }

  // F11529 · InnerBorderlessButton
  function make11529(env) {
    return H.capture(function InnerBorderlessButton(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[16];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const scope = H.scope(null);
      scope[0] = value4;
      const fn_onActiveStateChange = make23152(scope);
      H.own(value4, "onActiveStateChange", fn_onActiveStateChange);
      const value5 = env[2];
      const get_Animated = value5.Animated;
      const get_Value = get_Animated.Value;
      const value6 = Reflect.construct(get_Value, [1]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      value4.opacity = value7;
      return value4;
    }, env);
  }

  // F11530 · render
  function make11530(env) {
    return H.capture(function render() {
      "use strict";
      const get_props = this.props;
      const get_children = get_props.children;
      const get_style = get_props.style;
      const get_innerRef = get_props.innerRef;
      get_props.activeOpacity;
      const value = {};
      const value2 = Object.setPrototypeOf({children: 0, style: 0, innerRef: 0, activeOpacity: 0}, null);
      const value3 = H.spread(value, get_props, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[10];
      const value6 = {};
      H.spread(value6, value3);
      H.own(value6, "innerRef", get_innerRef);
      const get_onActiveStateChange = this.onActiveStateChange;
      H.own(value6, "onActiveStateChange", get_onActiveStateChange);
      const value7 = [];
      value7[0] = get_style;
      value7[1] = false;
      H.own(value6, "style", value7);
      H.own(value6, "children", get_children);
      return get_jsx(value5, value6);
    }, env);
  }

  // F11531 · LegacyBorderlessButton
  function make11531(env) {
    return H.capture(function LegacyBorderlessButton(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[13];
      const value6 = {innerRef: null};
      value6.innerRef = get_ref;
      H.spread(value6, value3);
      return get_jsx(value5, value6);
    }, env);
  }

  // F11532 · LegacyPureNativeButton
  function make11532(env) {
    return H.capture(function LegacyPureNativeButton(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[3];
      const get_default = value5.default;
      const value6 = {};
      H.spread(value6, value3);
      H.own(value6, "ref", get_ref);
      H.own(value6, "needsOffscreenAlphaCompositing", true);
      return get_jsx(get_default, value6);
    }, env);
  }

  // F23147 · handleEvent
  function make23147(env) {
    return H.capture(function handleEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r2 = r2.nativeEvent;
            r5 = r2.state;
            r8 = r2.oldState;
            r6 = r2.pointerInside;
            r3 = r6;
            if (!r3) { block = 108; continue; }
            r2 = env.p;
            r7 = r2[0];
            r4 = r2[1];
            r4 = r4[7];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.State;
            r4 = r4.BEGAN;
            r0 = r5 === r4;
            if (r0) { block = 105; continue; }
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[7];
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.State;
            r2 = r2.ACTIVE;
            r0 = r5 === r2;
          case 105:
            r3 = r0;
          case 108:
            r2 = env;
            r2 = r2[0];
            r4 = r2.lastIsPressed;
            if (r3 === r4) { block = 155; continue; }
            r4 = r2.props;
            r4 = r4.onActiveStateChange;
            if (!r4) { block = 155; continue; }
            r7 = r2.props;
            r4 = r7.onActiveStateChange;
            r4 = Reflect.apply(r4, r7, [r3]);
          case 155:
            r4 = r2.longPressDetected;
            if (r4) { block = 272; continue; }
            r4 = env.p;
            r9 = r4[0];
            r7 = r4[1];
            r7 = r7[7];
            r0 = void 0;
            r7 = Reflect.apply(r9, r0, [r7]);
            r7 = r7.State;
            r7 = r7.ACTIVE;
            if (!(r8 === r7)) { block = 272; continue; }
            r7 = r4[0];
            r4 = r4[1];
            r4 = r4[7];
            r4 = Reflect.apply(r7, r0, [r4]);
            r4 = r4.State;
            r4 = r4.CANCELLED;
            if (r5 === r4) { block = 272; continue; }
            r4 = r2.lastIsPressed;
            if (!r4) { block = 272; continue; }
            r4 = r2.props;
            r4 = r4.onPress;
            if (!r4) { block = 272; continue; }
            r7 = r2.props;
            r4 = r7.onPress;
            r4 = Reflect.apply(r4, r7, [r6]);
          case 272:
            r4 = r2.lastIsPressed;
            if (r4) { block = 389; continue; }
            r4 = env.p;
            r7 = r4[0];
            r4 = r4[1];
            r4 = r4[7];
            r0 = void 0;
            r4 = Reflect.apply(r7, r0, [r4]);
            r4 = r4.State;
            r4 = r4.BEGAN;
            if (!(r5 === r4)) { block = 389; continue; }
            if (!r6) { block = 389; continue; }
            r1 = false;
            r2.longPressDetected = r1;
            r4 = r2.props;
            r4 = r4.onLongPress;
            if (!r4) { block = 607; continue; }
            r4 = globalThis;
            r8 = H.globalValue("setTimeout");
            r7 = r2.onLongPress;
            r4 = r2.props;
            r4 = r4.delayLongPress;
            r4 = Reflect.apply(r8, r0, [r7, r4]);
            r2.longPressTimeout = r4;
            block = 607; continue;
          case 389:
            r4 = env.p;
            r8 = r4[0];
            r7 = r4[1];
            r7 = r7[7];
            r0 = void 0;
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.ACTIVE;
            if (!(r5 === r7)) { block = 470; continue; }
            if (r6) { block = 470; continue; }
            r6 = r2.longPressTimeout;
            if (r6 === r0) { block = 470; continue; }
            r6 = globalThis;
            r7 = H.globalValue("clearTimeout");
            r6 = r2.longPressTimeout;
            r6 = Reflect.apply(r7, r0, [r6]);
            r2.longPressTimeout = r0;
            block = 607; continue;
          case 470:
            r6 = r2.longPressTimeout;
            if (r6 === r0) { block = 607; continue; }
            r7 = r4[0];
            r6 = r4[1];
            r6 = r6[7];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.State;
            r6 = r6.END;
            if (r5 === r6) { block = 582; continue; }
            r7 = r4[0];
            r6 = r4[1];
            r6 = r6[7];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.State;
            r6 = r6.CANCELLED;
            if (r5 === r6) { block = 582; continue; }
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[7];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.State;
            r4 = r4.FAILED;
            if (!(r5 === r4)) { block = 607; continue; }
          case 582:
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r2.longPressTimeout;
            r4 = Reflect.apply(r5, r0, [r4]);
            r2.longPressTimeout = r0;
          case 607:
            r2.lastIsPressed = r3;
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F23148 · onLongPress
  function make23148(env) {
    return H.capture(function onLongPress() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[0];
      r0 = true;
      r1.longPressDetected = r0;
      r2 = r1.props;
      r1 = r2.onLongPress;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23149 · onHandlerStateChange
  function make23149(env) {
    return H.capture(function onHandlerStateChange(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      r4 = r2.props;
      r1 = r4.onHandlerStateChange;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r4, [r3]);
      }
      r1 = r2.handleEvent;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23150 · onGestureEvent
  function make23150(env) {
    return H.capture(function onGestureEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      r4 = r2.props;
      r1 = r4.onGestureEvent;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r4, [r3]);
      }
      r1 = r2.handleEvent;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23151 · onActiveStateChange
  function make23151(env) {
    return H.capture(function onActiveStateChange(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.props;
      r2 = r3.onActiveStateChange;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23152 · onActiveStateChange
  function make23152(env) {
    return H.capture(function onActiveStateChange(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.props;
      r2 = r3.onActiveStateChange;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1598(void 0);
};
