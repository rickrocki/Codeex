// Metro 1632 · GenericTouchable
module.exports = function(H) {
  // F1633
  function make1633(env) {
    return H.capture(function module1632(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r2 = exports;
      r4 = dependencies;
      r3[1] = r4;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.TOUCHABLE_STATE = r0;
      r2.default = r0;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[2];
      r6 = Reflect.apply(r5, r0, [r6]);
      r3[2] = r6;
      r4 = r4[3];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r4 = {UNDETERMINED: 0, BEGAN: 1, MOVED_OUTSIDE: 2};
      r2.TOUCHABLE_STATE = r4;
      r3[4] = r4;
      r1 = r1.Component;
      r1 = H.derived(make11586(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "handlePressIn";
      r4 = make11587(r3);
      H.own(r6, r5, r4, false);
      r5 = "handleMoveOutside";
      r4 = make11588(r3);
      H.own(r6, r5, r4, false);
      r5 = "handleGoToUndetermined";
      r4 = make11589(r3);
      H.own(r6, r5, r4, false);
      r5 = "componentDidMount";
      r4 = make11590(r0);
      H.own(r6, r5, r4, false);
      r5 = "reset";
      r4 = make11591(r0);
      H.own(r6, r5, r4, false);
      r5 = "moveToState";
      r4 = make11592(r3);
      H.own(r6, r5, r4, false);
      r5 = "componentWillUnmount";
      r4 = make11593(r0);
      H.own(r6, r5, r4, false);
      r5 = "onMoveIn";
      r4 = make11594(r3);
      H.own(r6, r5, r4, false);
      r5 = "onMoveOut";
      r4 = make11595(r3);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make11596(r3);
      H.own(r6, r5, r4, false);
      r3[5] = r1;
      r3 = {delayLongPress: 600, extraButtonProps: null};
      r4 = {rippleColor: "transparent", exclusive: true};
      r3.extraButtonProps = r4;
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F11586 · GenericTouchable
  function make11586(env) {
    return H.capture(function GenericTouchable() {
      "use strict";
      const value = env[5];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      H.own(value3, "longPressDetected", false);
      H.own(value3, "pointerInside", true);
      const value4 = env[4];
      const get_UNDETERMINED = value4.UNDETERMINED;
      H.own(value3, "STATE", get_UNDETERMINED);
      const fn_onGestureEvent = make23195(scope);
      H.own(value3, "onGestureEvent", fn_onGestureEvent);
      const fn_onHandlerStateChange = make23196(scope);
      H.own(value3, "onHandlerStateChange", fn_onHandlerStateChange);
      const fn_onLongPressDetected = make23197(scope);
      H.own(value3, "onLongPressDetected", fn_onLongPressDetected);
      return value3;
    }, env);
  }

  // F11587 · handlePressIn
  function make11587(env) {
    return H.capture(function handlePressIn() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = r3.props;
      r4 = r4.delayPressIn;
      if (!(r4)) {
        r4 = env;
        r5 = r3.moveToState;
        r4 = r4[4];
        r4 = r4.BEGAN;
        r4 = Reflect.apply(r5, r3, [r4]);
      } else {
        r4 = globalThis;
        r5 = H.globalValue("setTimeout");
        r4 = r3.props;
        r4 = r4.delayPressIn;
        r1 = void 0;
        r2 = make23198(r2);
        r2 = Reflect.apply(r5, r1, [r2, r4]);
        r3.pressInTimeout = r2;
      }
      r2 = r3.props;
      r2 = r2.onLongPress;
      if (r2) {
        r2 = r3.props;
        r4 = r2.delayPressIn;
        if (!(r4)) {
          r4 = 0;
        }
        r2 = r3.props;
        r2 = r2.delayLongPress;
        if (!(r2)) {
          r2 = 0;
        }
        r5 = r4 + r2;
        r2 = globalThis;
        r4 = H.globalValue("setTimeout");
        r2 = r3.onLongPressDetected;
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2, r5]);
        r3.longPressTimeout = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F11588 · handleMoveOutside
  function make11588(env) {
    return H.capture(function handleMoveOutside() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r3 = H.scope(env);
      r3[0] = r2;
      r1 = r2.props;
      r1 = r1.delayPressOut;
      if (!(r1)) {
        r1 = env;
        r4 = r2.moveToState;
        r1 = r1[4];
        r1 = r1.MOVED_OUTSIDE;
        r1 = Reflect.apply(r4, r2, [r1]);
      } else {
        r1 = r2.pressOutTimeout;
        if (!(r1)) {
          r4 = globalThis;
          r5 = H.globalValue("setTimeout");
          r4 = r2.props;
          r4 = r4.delayPressOut;
          r0 = void 0;
          r3 = make23199(r3);
          r1 = Reflect.apply(r5, r0, [r3, r4]);
        }
        r2.pressOutTimeout = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11589 · handleGoToUndetermined
  function make11589(env) {
    return H.capture(function handleGoToUndetermined() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r1 = H.scope(env);
      r1[0] = r2;
      r3 = globalThis;
      r5 = H.globalValue("clearTimeout");
      r4 = r2.pressOutTimeout;
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r2.props;
      r4 = r4.delayPressOut;
      if (!(r4)) {
        r4 = env;
        r6 = r2.STATE;
        r4 = r4[4];
        r5 = r4.UNDETERMINED;
        if (!(!(r6 === r5))) {
          r6 = r2.moveToState;
          r5 = r4.BEGAN;
          r5 = Reflect.apply(r6, r2, [r5]);
        }
        r5 = r2.moveToState;
        r4 = r4.UNDETERMINED;
        r4 = Reflect.apply(r5, r2, [r4]);
      } else {
        r4 = H.globalValue("setTimeout");
        r3 = r2.props;
        r3 = r3.delayPressOut;
        r1 = make23200(r1);
        r1 = Reflect.apply(r4, r0, [r1, r3]);
        r2.pressOutTimeout = r1;
      }
      return r0;
    }, env);
  }

  // F11590 · componentDidMount
  function make11590(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      const get_reset = this.reset;
      Reflect.apply(get_reset, this, []);
      return void 0;
    }, env);
  }

  // F11591 · reset
  function make11591(env) {
    return H.capture(function reset() {
      "use strict";
      this.longPressDetected = false;
      this.pointerInside = true;
      const global_clearTimeout = H.globalValue("clearTimeout");
      const get_pressInTimeout = this.pressInTimeout;
      global_clearTimeout(get_pressInTimeout);
      const global_clearTimeout2 = H.globalValue("clearTimeout");
      const get_pressOutTimeout = this.pressOutTimeout;
      global_clearTimeout2(get_pressOutTimeout);
      const global_clearTimeout3 = H.globalValue("clearTimeout");
      const get_longPressTimeout = this.longPressTimeout;
      global_clearTimeout3(get_longPressTimeout);
      this.pressOutTimeout = void 0;
      this.longPressTimeout = void 0;
      this.pressInTimeout = void 0;
      return void 0;
    }, env);
  }

  // F11592 · moveToState
  function make11592(env) {
    return H.capture(function moveToState(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r1 = arg1;
            r3 = r2.STATE;
            if (r1 === r3) { block = 188; continue; }
            r3 = env;
            r3 = r3[4];
            r4 = r3.BEGAN;
            if (r1 === r4) { block = 128; continue; }
            r4 = r3.MOVED_OUTSIDE;
            if (r1 === r4) { block = 105; continue; }
            r4 = r3.UNDETERMINED;
            if (!(r1 === r4)) { block = 149; continue; }
            r4 = r2.reset;
            r4 = Reflect.apply(r4, r2, []);
            r4 = r2.STATE;
            r3 = r3.BEGAN;
            if (!(r4 === r3)) { block = 149; continue; }
            r4 = r2.props;
            r3 = r4.onPressOut;
            r0 = null;
            if (r3 == r0) { block = 149; continue; }
            r3 = Reflect.apply(r3, r4, []);
            block = 149; continue;
          case 105:
            r4 = r2.props;
            r3 = r4.onPressOut;
            r0 = null;
            if (r3 == r0) { block = 149; continue; }
            r3 = Reflect.apply(r3, r4, []);
            block = 149; continue;
          case 128:
            r4 = r2.props;
            r3 = r4.onPressIn;
            r0 = null;
            if (r3 == r0) { block = 149; continue; }
            r3 = Reflect.apply(r3, r4, []);
          case 149:
            r5 = r2.props;
            r4 = r5.onStateChange;
            r0 = null;
            if (r4 == r0) { block = 178; continue; }
            r3 = r2.STATE;
            r3 = Reflect.apply(r4, r5, [r3, r1]);
          case 178:
            r2.STATE = r1;
            r0 = void 0;
            return r0;
          case 188:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F11593 · componentWillUnmount
  function make11593(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      const get_reset = this.reset;
      Reflect.apply(get_reset, this, []);
      return void 0;
    }, env);
  }

  // F11594 · onMoveIn
  function make11594(env) {
    return H.capture(function onMoveIn() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r4 = r3.STATE;
      r1 = env;
      r1 = r1[4];
      r2 = r1.MOVED_OUTSIDE;
      if (!(!(r4 === r2))) {
        r2 = r3.moveToState;
        r1 = r1.BEGAN;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11595 · onMoveOut
  function make11595(env) {
    return H.capture(function onMoveOut() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = this;
      r1 = globalThis;
      r3 = H.globalValue("clearTimeout");
      r1 = r2.longPressTimeout;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r2.longPressTimeout = r0;
      r3 = r2.STATE;
      r1 = env;
      r1 = r1[4];
      r1 = r1.BEGAN;
      if (!(!(r3 === r1))) {
        r1 = r2.handleMoveOutside;
        r1 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F11596 · render
  function make11596(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = this;
      r3 = r9.props;
      r3 = r3.hitSlop;
      if (!(typeof r3 === "number")) {
        r3 = r9.props;
        r8 = r3.hitSlop;
      } else {
        r3 = {top: null, left: null, bottom: null, right: null};
        r4 = r9.props;
        r4 = r4.hitSlop;
        r3.top = r4;
        r4 = r9.props;
        r4 = r4.hitSlop;
        r3.left = r4;
        r4 = r9.props;
        r4 = r4.hitSlop;
        r3.bottom = r4;
        r4 = r9.props;
        r4 = r4.hitSlop;
        r3.right = r4;
        r8 = r3;
      }
      r2 = null;
      if (!(!(r8 == r2))) {
        r8 = void 0;
      }
      r6 = env;
      r10 = {accessible: null, accessibilityLabel: null, accessibilityHint: null, accessibilityRole: null, accessibilityState: null, accessibilityActions: null, onAccessibilityAction: null, nativeID: null, onLayout: null};
      r3 = r9.props;
      r3 = r3.accessible;
      r1 = false;
      r0 = r3 !== r1;
      r10.accessible = r0;
      r3 = r9.props;
      r3 = r3.accessibilityLabel;
      r10.accessibilityLabel = r3;
      r3 = r9.props;
      r3 = r3.accessibilityHint;
      r10.accessibilityHint = r3;
      r3 = r9.props;
      r3 = r3.accessibilityRole;
      r10.accessibilityRole = r3;
      r3 = r9.props;
      r3 = r3.accessibilityState;
      r10.accessibilityState = r3;
      r3 = r9.props;
      r3 = r3.accessibilityActions;
      r10.accessibilityActions = r3;
      r3 = r9.props;
      r3 = r3.onAccessibilityAction;
      r10.onAccessibilityAction = r3;
      r3 = r9.props;
      r3 = r3.nativeID;
      r10.nativeID = r3;
      r3 = r9.props;
      r3 = r3.onLayout;
      r10.onLayout = r3;
      r7 = r6[3];
      r5 = r7.jsx;
      r4 = r6[0];
      r3 = r6[1];
      r3 = r3[5];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.LegacyBaseButton;
      r3 = {style: null, onHandlerStateChange: null, onGestureEvent: null, hitSlop: null, userSelect: null, shouldActivateOnStart: null, disallowInterruption: null, testID: null, touchSoundDisabled: null, enabled: null};
      r11 = r9.props;
      r11 = r11.containerStyle;
      r3.style = r11;
      r11 = r9.props;
      r12 = r11.disabled;
      r11 = void 0;
      if (!(r12)) {
        r11 = r9.onHandlerStateChange;
      }
      r3.onHandlerStateChange = r11;
      r11 = r9.onGestureEvent;
      r3.onGestureEvent = r11;
      r3.hitSlop = r8;
      r8 = r9.props;
      r8 = r8.userSelect;
      r3.userSelect = r8;
      r8 = r9.props;
      r8 = r8.shouldActivateOnStart;
      r3.shouldActivateOnStart = r8;
      r8 = r9.props;
      r8 = r8.disallowInterruption;
      r3.disallowInterruption = r8;
      r8 = r9.props;
      r8 = r8.testID;
      r3.testID = r8;
      r8 = r9.props;
      r8 = r8.touchSoundDisabled;
      if (!(!(r8 == r2))) {
        r8 = false;
      }
      r3.touchSoundDisabled = r8;
      r8 = r9.props;
      r8 = r8.disabled;
      r1 = !r8;
      r3.enabled = r1;
      r8 = r9.props;
      r13 = r8.extraButtonProps;
      r14 = r3;
      r8 = H.spread(r14, r13);
      r8 = r7.jsx;
      r6 = r6[2];
      r6 = r6.Animated;
      r7 = r6.View;
      r6 = {};
      r14 = r6;
      r13 = r10;
      r10 = H.spread(r14, r13);
      r10 = r9.props;
      r10 = r10.style;
      H.own(r6, "style", r10);
      r9 = r9.props;
      r9 = r9.children;
      H.own(r6, "children", r9);
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      H.own(r3, "children", r6);
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F23195 · onGestureEvent
  function make23195(env) {
    return H.capture(function onGestureEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r2 = r1.pointerInside;
      r1 = env;
      r1 = r1[0];
      r3 = r1.pointerInside;
      if (!(r3 === r2)) {
        if (!(r2)) {
          r3 = r1.onMoveOut;
          r3 = Reflect.apply(r3, r1, []);
        } else {
          r3 = r1.onMoveIn;
          r3 = Reflect.apply(r3, r1, []);
        }
      }
      r1.pointerInside = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23196 · onHandlerStateChange
  function make23196(env) {
    return H.capture(function onHandlerStateChange(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r3 = r3.nativeEvent;
            r7 = r3.state;
            r3 = env.p;
            r8 = r3[0];
            r5 = r3[1];
            r6 = r5[4];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.State;
            r6 = r6.CANCELLED;
            if (r7 === r6) { block = 258; continue; }
            r6 = r5[4];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.State;
            r6 = r6.FAILED;
            if (r7 === r6) { block = 258; continue; }
            r6 = r5[4];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.State;
            r6 = r6.BEGAN;
            if (!(r7 === r6)) { block = 134; continue; }
            r6 = r4[0];
            r10 = r6.STATE;
            r9 = r3[4];
            r9 = r9.UNDETERMINED;
            if (r10 === r9) { block = 246; continue; }
          case 134:
            r5 = r5[4];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.State;
            r5 = r5.END;
            if (!(r7 === r5)) { block = 283; continue; }
            r5 = r4[0];
            r7 = r5.longPressDetected;
            r0 = !r7;
            if (r7) { block = 198; continue; }
            r8 = r5.STATE;
            r7 = r3[4];
            r7 = r7.MOVED_OUTSIDE;
            r0 = r8 !== r7;
          case 198:
            if (!r0) { block = 211; continue; }
            r7 = r5.pressOutTimeout;
            r0 = r7 === r1;
          case 211:
            r7 = r5.handleGoToUndetermined;
            r7 = Reflect.apply(r7, r5, []);
            if (!r0) { block = 283; continue; }
            r7 = r5.props;
            r5 = r7.onPress;
            r0 = null;
            if (r5 == r0) { block = 283; continue; }
            r5 = Reflect.apply(r5, r7, []);
            block = 283; continue;
          case 246:
            r5 = r6.handlePressIn;
            r5 = Reflect.apply(r5, r6, []);
            block = 283; continue;
          case 258:
            r5 = r4[0];
            r4 = r5.moveToState;
            r3 = r3[4];
            r3 = r3.UNDETERMINED;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 283:
            return r1;
        }
      }
    }, env);
  }

  // F23197 · onLongPressDetected
  function make23197(env) {
    return H.capture(function onLongPressDetected() {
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

  // F23198
  function make23198(env) {
    return H.capture(function fn23198() {
      "use strict";
      const value = env[0];
      const get_moveToState = value.moveToState;
      const get_p = env.p;
      const value2 = get_p[4];
      const get_BEGAN = value2.BEGAN;
      Reflect.apply(get_moveToState, value, [get_BEGAN]);
      value.pressInTimeout = void 0;
      return void 0;
    }, env);
  }

  // F23199
  function make23199(env) {
    return H.capture(function fn23199() {
      "use strict";
      const value = env[0];
      const get_moveToState = value.moveToState;
      const get_p = env.p;
      const value2 = get_p[4];
      const get_MOVED_OUTSIDE = value2.MOVED_OUTSIDE;
      Reflect.apply(get_moveToState, value, [get_MOVED_OUTSIDE]);
      value.pressOutTimeout = void 0;
      return void 0;
    }, env);
  }

  // F23200
  function make23200(env) {
    return H.capture(function fn23200() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[0];
      r4 = r1.STATE;
      r2 = env.p;
      r2 = r2[4];
      r3 = r2.UNDETERMINED;
      if (!(!(r4 === r3))) {
        r4 = r1.moveToState;
        r3 = r2.BEGAN;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r3 = r1.moveToState;
      r2 = r2.UNDETERMINED;
      r2 = Reflect.apply(r3, r1, [r2]);
      r0 = void 0;
      r1.pressOutTimeout = r0;
      return r0;
    }, env);
  }

  return make1633(void 0);
};
