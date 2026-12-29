// Metro 285 · TouchableOpacity
module.exports = function(H) {
  // F286
  function make286(env) {
    return H.capture(function module285(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = H.scope(env);
      r5 = metroRequire;
      r2 = exports;
      r4 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r2, r6, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r4[0];
      r7 = Reflect.apply(r5, r0, [r3]);
      r6 = r7.default;
      r3 = r4[1];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r1[0] = r3;
      r3 = r4[0];
      r7 = Reflect.apply(r5, r0, [r3]);
      r6 = r7.default;
      r3 = r4[2];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r1[1] = r3;
      r3 = r4[0];
      r7 = Reflect.apply(r5, r0, [r3]);
      r6 = r7.default;
      r3 = r4[3];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r1[2] = r3;
      r3 = r4[0];
      r7 = Reflect.apply(r5, r0, [r3]);
      r6 = r7.default;
      r3 = r4[4];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r1[3] = r3;
      r3 = r4[0];
      r7 = Reflect.apply(r5, r0, [r3]);
      r6 = r7.default;
      r3 = r4[5];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r1[4] = r3;
      r3 = r4[6];
      r7 = Reflect.apply(r5, r0, [r3]);
      r6 = r7.default;
      r3 = r4[7];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r4 = r4[8];
      r4 = Reflect.apply(r5, r0, [r4]);
      r1[5] = r4;
      r3 = r3.Component;
      r3 = H.derived(make4742(r1), r3); r4 = r3.prototype;
      r6 = r4;
      r5 = "_createPressabilityConfig";
      r4 = make4743(r1);
      H.own(r6, r5, r4, false);
      r5 = "_setOpacityTo";
      r4 = make4744(r1);
      H.own(r6, r5, r4, false);
      r5 = "_opacityActive";
      r4 = make4745(r0);
      H.own(r6, r5, r4, false);
      r5 = "_opacityInactive";
      r4 = make4746(r0);
      H.own(r6, r5, r4, false);
      r5 = "_getChildStyleOpacityWithDefault";
      r4 = make4747(r1);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make4748(r1);
      H.own(r6, r5, r4, false);
      r5 = "componentDidUpdate";
      r4 = make4749(r1);
      H.own(r6, r5, r4, false);
      r5 = "componentDidMount";
      r4 = make4750(r0);
      H.own(r6, r5, r4, false);
      r5 = "componentWillUnmount";
      r4 = make4751(r0);
      H.own(r6, r5, r4, false);
      r1[7] = r3;
      r1[6] = r3;
      r1 = make4752(r1);
      r3 = "TouchableOpacity";
      r1.displayName = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4742 · TouchableOpacity
  function make4742(env) {
    return H.capture(function TouchableOpacity() {
      "use strict";
      const value = env[7];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const value4 = {anim: null, pressability: null};
      const value5 = env[0];
      const get_default = value5.default;
      const get_Value = get_default.Value;
      const get__getChildStyleOpacityWithDefault = value3._getChildStyleOpacityWithDefault;
      const value6 = Reflect.apply(get__getChildStyleOpacityWithDefault, value3, []);
      const value7 = Reflect.construct(get_Value, [value6]);
      const value8 = H.isObject(value7) ? value7 : void 0;
      value4.anim = value8;
      const value9 = env[2];
      const get_default2 = value9.default;
      const get__createPressabilityConfig = value3._createPressabilityConfig;
      const value10 = Reflect.apply(get__createPressabilityConfig, value3, []);
      const value11 = Reflect.construct(get_default2, [value10]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      value4.pressability = value12;
      H.own(value3, "state", value4);
      return value3;
    }, env);
  }

  // F4743 · _createPressabilityConfig
  function make4743(env) {
    return H.capture(function _createPressabilityConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r1 = {cancelable: null, disabled: null, hitSlop: null, delayLongPress: null, delayPressIn: null, delayPressOut: null, minPressDuration: 0, pressRectOffset: null, onBlur: null, onFocus: null, onLongPress: null, onPress: null, onPressIn: null, onPressOut: null};
      r4 = r3.props;
      r4 = r4.rejectResponderTermination;
      r0 = !r4;
      r1.cancelable = r0;
      r4 = r3.props;
      r4 = r4.disabled;
      r0 = null;
      if (!(!(r4 == r0))) {
        r5 = r3.props;
        r4 = r5["aria-disabled"];
      }
      if (!(!(r4 == r0))) {
        r5 = r3.props;
        r6 = r5.accessibilityState;
        r0 = r6 == r0;
        r5 = void 0;
        if (!(r0)) {
          r5 = r6.disabled;
        }
        r4 = r5;
      }
      r1.disabled = r4;
      r4 = r3.props;
      r4 = r4.hitSlop;
      r1.hitSlop = r4;
      r4 = r3.props;
      r4 = r4.delayLongPress;
      r1.delayLongPress = r4;
      r4 = r3.props;
      r4 = r4.delayPressIn;
      r1.delayPressIn = r4;
      r4 = r3.props;
      r4 = r4.delayPressOut;
      r1.delayPressOut = r4;
      r4 = r3.props;
      r4 = r4.pressRetentionOffset;
      r1.pressRectOffset = r4;
      r4 = make19586(r2);
      r1.onBlur = r4;
      r4 = make19587(r2);
      r1.onFocus = r4;
      r4 = r3.props;
      r4 = r4.onLongPress;
      r1.onLongPress = r4;
      r3 = r3.props;
      r3 = r3.onPress;
      r1.onPress = r3;
      r3 = make19588(r2);
      r1.onPressIn = r3;
      r2 = make19589(r2);
      r1.onPressOut = r2;
      return r1;
    }, env);
  }

  // F4744 · _setOpacityTo
  function make4744(env) {
    return H.capture(function _setOpacityTo(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      const get_timing = get_default.timing;
      const get_state = this.state;
      const get_anim = get_state.anim;
      const value2 = {toValue: null, duration: null, easing: null, useNativeDriver: true};
      value2.toValue = arg1;
      value2.duration = arg2;
      const value3 = env[1];
      const get_default2 = value3.default;
      const get_inOut = get_default2.inOut;
      const get_default3 = value3.default;
      const get_quad = get_default3.quad;
      const value4 = Reflect.apply(get_inOut, get_default2, [get_quad]);
      value2.easing = value4;
      const value5 = Reflect.apply(get_timing, get_default, [get_anim, value2]);
      const get_start = value5.start;
      Reflect.apply(get_start, value5, []);
      return void 0;
    }, env);
  }

  // F4745 · _opacityActive
  function make4745(env) {
    return H.capture(function _opacityActive(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r4 = r5._setOpacityTo;
      r2 = r5.props;
      r3 = r2.activeOpacity;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0.2;
      }
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4746 · _opacityInactive
  function make4746(env) {
    return H.capture(function _opacityInactive(arg1) {
      "use strict";
      const get__setOpacityTo = this._setOpacityTo;
      const get__getChildStyleOpacityWithDefault = this._getChildStyleOpacityWithDefault;
      const value = Reflect.apply(get__getChildStyleOpacityWithDefault, this, []);
      Reflect.apply(get__setOpacityTo, this, [value, arg1]);
      return void 0;
    }, env);
  }

  // F4747 · _getChildStyleOpacityWithDefault
  function make4747(env) {
    return H.capture(function _getChildStyleOpacityWithDefault() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r2 = r2[3];
      r3 = r2.default;
      r2 = this;
      r2 = r2.props;
      r2 = r2.style;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r1 = null;
      r1 = r2 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.opacity;
      }
      r2 = 1;
      if (!(!(typeof r3 === "number"))) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F4748 · render
  function make4748(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = this;
      r3 = r6.state;
      r4 = r3.pressability;
      r3 = r4.getEventHandlers;
      r5 = Reflect.apply(r3, r4, []);
      r3 = r5.onBlur;
      r3 = r5.onFocus;
      r15 = {};
      r1 = null;
      r13 = Object.setPrototypeOf({onBlur: 0, onFocus: 0}, r1);
      r14 = r5;
      r7 = H.spread(r15, r14, r13);
      r3 = r6.props;
      r3 = r3["aria-busy"];
      if (!(!(r3 == r1))) {
        r4 = r6.props;
        r5 = r4.accessibilityState;
        r0 = r5 == r1;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.busy;
        }
        r3 = r4;
      }
      r4 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
      r4.busy = r3;
      r3 = r6.props;
      r3 = r3["aria-checked"];
      if (!(!(r3 == r1))) {
        r5 = r6.props;
        r8 = r5.accessibilityState;
        r0 = r8 == r1;
        r5 = void 0;
        if (!(r0)) {
          r5 = r8.checked;
        }
        r3 = r5;
      }
      r4.checked = r3;
      r3 = r6.props;
      r3 = r3["aria-disabled"];
      if (!(!(r3 == r1))) {
        r5 = r6.props;
        r8 = r5.accessibilityState;
        r0 = r8 == r1;
        r5 = void 0;
        if (!(r0)) {
          r5 = r8.disabled;
        }
        r3 = r5;
      }
      r4.disabled = r3;
      r3 = r6.props;
      r3 = r3["aria-expanded"];
      if (!(!(r3 == r1))) {
        r5 = r6.props;
        r8 = r5.accessibilityState;
        r0 = r8 == r1;
        r5 = void 0;
        if (!(r0)) {
          r5 = r8.expanded;
        }
        r3 = r5;
      }
      r4.expanded = r3;
      r3 = r6.props;
      r3 = r3["aria-selected"];
      if (!(!(r3 == r1))) {
        r5 = r6.props;
        r8 = r5.accessibilityState;
        r0 = r8 == r1;
        r5 = void 0;
        if (!(r0)) {
          r5 = r8.selected;
        }
        r3 = r5;
      }
      r4.selected = r3;
      r3 = r6.props;
      r3 = r3.disabled;
      r10 = r4;
      if (!(r3 == r1)) {
        r3 = {};
        r15 = r3;
        r14 = r4;
        r4 = H.spread(r15, r14);
        r4 = r6.props;
        r4 = r4.disabled;
        H.own(r3, "disabled", r4);
        r10 = r3;
      }
      r3 = r6.props;
      r3 = r3["aria-valuemax"];
      if (!(!(r3 == r1))) {
        r4 = r6.props;
        r5 = r4.accessibilityValue;
        r0 = r5 == r1;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.max;
        }
        r3 = r4;
      }
      r9 = {max: null, min: null, now: null, text: null};
      r9.max = r3;
      r3 = r6.props;
      r3 = r3["aria-valuemin"];
      if (!(!(r3 == r1))) {
        r4 = r6.props;
        r5 = r4.accessibilityValue;
        r0 = r5 == r1;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.min;
        }
        r3 = r4;
      }
      r9.min = r3;
      r3 = r6.props;
      r3 = r3["aria-valuenow"];
      if (!(!(r3 == r1))) {
        r4 = r6.props;
        r5 = r4.accessibilityValue;
        r0 = r5 == r1;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.now;
        }
        r3 = r4;
      }
      r9.now = r3;
      r3 = r6.props;
      r3 = r3["aria-valuetext"];
      if (!(!(r3 == r1))) {
        r4 = r6.props;
        r5 = r4.accessibilityValue;
        r0 = r5 == r1;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.text;
        }
        r3 = r4;
      }
      r9.text = r3;
      r3 = r6.props;
      r4 = r3["aria-live"];
      r8 = "none";
      r3 = "off";
      if (!(r4 === r3)) {
        r3 = r6.props;
        r3 = r3["aria-live"];
        if (!(!(r3 == r1))) {
          r4 = r6.props;
          r3 = r4.accessibilityLiveRegion;
        }
        r8 = r3;
      }
      r3 = r6.props;
      r11 = r3["aria-label"];
      if (!(!(r11 == r1))) {
        r3 = r6.props;
        r11 = r3.accessibilityLabel;
      }
      r3 = env;
      r4 = r3[5];
      r5 = r4.jsxs;
      r3 = r3[0];
      r3 = r3.default;
      r4 = r3.View;
      r3 = {accessible: null, accessibilityLabel: null, accessibilityHint: null, accessibilityLanguage: null, accessibilityRole: null, accessibilityState: null, accessibilityActions: null, onAccessibilityAction: null, accessibilityValue: null, importantForAccessibility: null, accessibilityViewIsModal: null, accessibilityLiveRegion: null, accessibilityElementsHidden: null, style: null, nativeID: null, testID: null, onLayout: null, nextFocusDown: null, nextFocusForward: null, nextFocusLeft: null, nextFocusRight: null, nextFocusUp: null, hitSlop: null, focusable: null, ref: null};
      r12 = r6.props;
      r12 = r12.accessible;
      r0 = false;
      r2 = r12 !== r0;
      r3.accessible = r2;
      r3.accessibilityLabel = r11;
      r11 = r6.props;
      r11 = r11.accessibilityHint;
      r3.accessibilityHint = r11;
      r11 = r6.props;
      r11 = r11.accessibilityLanguage;
      r3.accessibilityLanguage = r11;
      r11 = r6.props;
      r11 = r11.accessibilityRole;
      r3.accessibilityRole = r11;
      r3.accessibilityState = r10;
      r10 = r6.props;
      r10 = r10.accessibilityActions;
      r3.accessibilityActions = r10;
      r10 = r6.props;
      r10 = r10.onAccessibilityAction;
      r3.onAccessibilityAction = r10;
      r3.accessibilityValue = r9;
      r9 = r6.props;
      r10 = r9["aria-hidden"];
      r9 = "no-hide-descendants";
      r2 = true;
      if (!(r10 === r2)) {
        r10 = r6.props;
        r9 = r10.importantForAccessibility;
      }
      r3.importantForAccessibility = r9;
      r9 = r6.props;
      r9 = r9["aria-modal"];
      if (!(!(r9 == r1))) {
        r10 = r6.props;
        r9 = r10.accessibilityViewIsModal;
      }
      r3.accessibilityViewIsModal = r9;
      r3.accessibilityLiveRegion = r8;
      r8 = r6.props;
      r8 = r8["aria-hidden"];
      if (!(!(r8 == r1))) {
        r9 = r6.props;
        r8 = r9.accessibilityElementsHidden;
      }
      r3.accessibilityElementsHidden = r8;
      r8 = r6.props;
      r9 = r8.style;
      r8 = [];
      r8[0] = r9;
      r9 = {opacity: null};
      r10 = r6.state;
      r10 = r10.anim;
      r9.opacity = r10;
      r8[1] = r9;
      r3.style = r8;
      r8 = r6.props;
      r8 = r8.id;
      if (!(!(r8 == r1))) {
        r9 = r6.props;
        r8 = r9.nativeID;
      }
      r3.nativeID = r8;
      r8 = r6.props;
      r8 = r8.testID;
      r3.testID = r8;
      r8 = r6.props;
      r8 = r8.onLayout;
      r3.onLayout = r8;
      r8 = r6.props;
      r8 = r8.nextFocusDown;
      r3.nextFocusDown = r8;
      r8 = r6.props;
      r8 = r8.nextFocusForward;
      r3.nextFocusForward = r8;
      r8 = r6.props;
      r8 = r8.nextFocusLeft;
      r3.nextFocusLeft = r8;
      r8 = r6.props;
      r8 = r8.nextFocusRight;
      r3.nextFocusRight = r8;
      r8 = r6.props;
      r8 = r8.nextFocusUp;
      r3.nextFocusUp = r8;
      r8 = r6.props;
      r8 = r8.hitSlop;
      r3.hitSlop = r8;
      r8 = r6.props;
      r8 = r8.focusable;
      r0 = r8 !== r0;
      if (r0) {
        r8 = r6.props;
        r8 = r8.onPress;
        r2 = void 0;
        r0 = r8 !== r2;
      }
      if (r0) {
        r8 = r6.props;
        r8 = r8.disabled;
        r0 = !r8;
      }
      r3.focusable = r0;
      r8 = r6.props;
      r8 = r8.hostRef;
      r3.ref = r8;
      r15 = r3;
      r14 = r7;
      r7 = H.spread(r15, r14);
      r6 = r6.props;
      r7 = r6.children;
      r6 = [];
      r6[0] = r7;
      r6[1] = r1;
      H.own(r3, "children", r6);
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F4749 · componentDidUpdate
  function make4749(env) {
    return H.capture(function componentDidUpdate(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = arg1;
            r4 = r5.state;
            r8 = r4.pressability;
            r7 = r8.configure;
            r4 = r5._createPressabilityConfig;
            r4 = Reflect.apply(r4, r5, []);
            r4 = Reflect.apply(r7, r8, [r4]);
            r4 = r5.props;
            r7 = r4.disabled;
            r4 = r6.disabled;
            if (!(r7 === r4)) { block = 135; continue; }
            r4 = env;
            r4 = r4[3];
            r7 = r4.default;
            r6 = r6.style;
            r1 = void 0;
            r7 = Reflect.apply(r7, r1, [r6]);
            r2 = null;
            r3 = r7 == r2;
            r6 = void 0;
            if (r3) { block = 97; continue; }
            r6 = r7.opacity;
          case 97:
            r7 = r4.default;
            r4 = r5.props;
            r4 = r4.style;
            r7 = Reflect.apply(r7, r1, [r4]);
            r2 = r7 == r2;
            r4 = void 0;
            if (r2) { block = 131; continue; }
            r4 = r7.opacity;
          case 131:
            if (r6 === r4) { block = 149; continue; }
          case 135:
            r4 = r5._opacityInactive;
            r0 = 250;
            r4 = Reflect.apply(r4, r5, [r0]);
          case 149:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F4750 · componentDidMount
  function make4750(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      const get_state = this.state;
      const get_pressability = get_state.pressability;
      const get_configure = get_pressability.configure;
      const get__createPressabilityConfig = this._createPressabilityConfig;
      const value = Reflect.apply(get__createPressabilityConfig, this, []);
      Reflect.apply(get_configure, get_pressability, [value]);
      return void 0;
    }, env);
  }

  // F4751 · componentWillUnmount
  function make4751(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      const get_state = this.state;
      const get_pressability = get_state.pressability;
      const get_reset = get_pressability.reset;
      Reflect.apply(get_reset, get_pressability, []);
      const get_state2 = this.state;
      const get_anim = get_state2.anim;
      const get_resetAnimation = get_anim.resetAnimation;
      Reflect.apply(get_resetAnimation, get_anim, []);
      return void 0;
    }, env);
  }

  // F4752 · Touchable
  function make4752(env) {
    return H.capture(function Touchable(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[5];
      const get_jsx = value4.jsx;
      const value5 = env[6];
      const value6 = {};
      H.spread(value6, value3);
      H.own(value6, "hostRef", get_ref);
      return get_jsx(value5, value6);
    }, env);
  }

  // F19586 · onBlur
  function make19586(env) {
    return H.capture(function onBlur(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = env.p;
      r3 = r3[4];
      r3 = r3.default;
      r3 = r3.isTV;
      if (r3) {
        r4 = r2[0];
        r3 = r4._opacityInactive;
        r0 = 250;
        r3 = Reflect.apply(r3, r4, [r0]);
      }
      r2 = r2[0];
      r3 = r2.props;
      r3 = r3.onBlur;
      r1 = null;
      if (!(r3 == r1)) {
        r4 = arg1;
        r3 = r2.props;
        r2 = r3.onBlur;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19587 · onFocus
  function make19587(env) {
    return H.capture(function onFocus(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = env.p;
      r3 = r3[4];
      r3 = r3.default;
      r3 = r3.isTV;
      if (r3) {
        r4 = r2[0];
        r3 = r4._opacityActive;
        r0 = 150;
        r3 = Reflect.apply(r3, r4, [r0]);
      }
      r2 = r2[0];
      r3 = r2.props;
      r3 = r3.onFocus;
      r1 = null;
      if (!(r3 == r1)) {
        r4 = arg1;
        r3 = r2.props;
        r2 = r3.onFocus;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19588 · onPressIn
  function make19588(env) {
    return H.capture(function onPressIn(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = env;
      r3 = r3[0];
      r4 = r3._opacityActive;
      r6 = r5.dispatchConfig;
      r7 = r6.registrationName;
      r0 = 150;
      r6 = "onResponderGrant";
      if (!(!(r7 === r6))) {
        r0 = 0;
      }
      r4 = Reflect.apply(r4, r3, [r0]);
      r4 = r3.props;
      r4 = r4.onPressIn;
      r2 = null;
      if (!(r4 == r2)) {
        r4 = r3.props;
        r3 = r4.onPressIn;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F19589 · onPressOut
  function make19589(env) {
    return H.capture(function onPressOut(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[0];
      r3 = r2._opacityInactive;
      r0 = 250;
      r3 = Reflect.apply(r3, r2, [r0]);
      r3 = r2.props;
      r3 = r3.onPressOut;
      r1 = null;
      if (!(r3 == r1)) {
        r4 = arg1;
        r3 = r2.props;
        r2 = r3.onPressOut;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make286(void 0);
};
