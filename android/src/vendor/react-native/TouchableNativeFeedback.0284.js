// Metro 284 · TouchableNativeFeedback
module.exports = function(H) {
  // F285
  function make285(env) {
    return H.capture(function module284(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r5 = metroRequire;
      r4[0] = r5;
      r2 = exports;
      r3 = dependencies;
      r4[1] = r3;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r3[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r3[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = r3[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r3[2];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r4[2] = r1;
      r1 = r3[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r3[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r4[3] = r1;
      r1 = r3[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r3[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = r3[5];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r3[6];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r4[4] = r1;
      r4[5] = r1;
      r3 = r3[7];
      r3 = Reflect.apply(r5, r0, [r3]);
      r4[8] = r0;
      r1 = r1.Component;
      r1 = H.derived(make4733(r4), r1); r3 = r1.prototype;
      r6 = r3;
      r5 = "_createPressabilityConfig";
      r3 = make4734(r0);
      H.own(r6, r5, r3, false);
      r5 = "_dispatchPressedStateChange";
      r3 = make4735(r4);
      H.own(r6, r5, r3, false);
      r5 = "_dispatchHotspotUpdate";
      r3 = make4736(r4);
      H.own(r6, r5, r3, false);
      r5 = "render";
      r3 = make4737(r4);
      H.own(r6, r5, r3, false);
      r5 = "componentDidUpdate";
      r3 = make4738(r0);
      H.own(r6, r5, r3, false);
      r5 = "componentDidMount";
      r3 = make4739(r0);
      H.own(r6, r5, r3, false);
      r5 = "componentWillUnmount";
      r3 = make4740(r0);
      H.own(r6, r5, r3, false);
      r4[8] = r1;
      r4[9] = r1;
      r3 = make19582(r0);
      H.own(r1, "SelectableBackground", r3);
      r3 = make19583(r0);
      H.own(r1, "SelectableBackgroundBorderless", r3);
      r3 = make19584(r4);
      H.own(r1, "Ripple", r3);
      r3 = make19585(r0);
      H.own(r1, "canUseNativeForeground", r3);
      r4[6] = r1;
      r3 = make4741(r4);
      r4[7] = r3;
      r3 = "TouchableNativeFeedback";
      r1.displayName = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4733 · TouchableNativeFeedback
  function make4733(env) {
    return H.capture(function TouchableNativeFeedback() {
      "use strict";
      const value = env[9];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const value4 = {pressability: null};
      const value5 = env[2];
      const get_default = value5.default;
      const get__createPressabilityConfig = value3._createPressabilityConfig;
      const value6 = Reflect.apply(get__createPressabilityConfig, value3, []);
      const value7 = Reflect.construct(get_default, [value6]);
      const value8 = H.isObject(value7) ? value7 : void 0;
      value4.pressability = value8;
      H.own(value3, "state", value4);
      return value3;
    }, env);
  }

  // F4734 · _createPressabilityConfig
  function make4734(env) {
    return H.capture(function _createPressabilityConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = this;
      r3 = H.scope(env);
      r3[0] = r4;
      r2 = r4.props;
      r5 = r2["aria-disabled"];
      r1 = null;
      if (!(!(r5 == r1))) {
        r2 = r4.props;
        r6 = r2.accessibilityState;
        r0 = r6 == r1;
        r2 = void 0;
        if (!(r0)) {
          r2 = r6.disabled;
        }
        r5 = r2;
      }
      r2 = {cancelable: null, disabled: null, hitSlop: null, delayLongPress: null, delayPressIn: null, delayPressOut: null, minPressDuration: 0, pressRectOffset: null, android_disableSound: null, onLongPress: null, onPress: null, onPressIn: null, onPressMove: null, onPressOut: null};
      r6 = r4.props;
      r6 = r6.rejectResponderTermination;
      r0 = !r6;
      r2.cancelable = r0;
      r6 = r4.props;
      r6 = r6.disabled;
      if (!(r6 == r1)) {
        r6 = r4.props;
        r5 = r6.disabled;
      }
      r2.disabled = r5;
      r5 = r4.props;
      r5 = r5.hitSlop;
      r2.hitSlop = r5;
      r5 = r4.props;
      r5 = r5.delayLongPress;
      r2.delayLongPress = r5;
      r5 = r4.props;
      r5 = r5.delayPressIn;
      r2.delayPressIn = r5;
      r5 = r4.props;
      r5 = r5.delayPressOut;
      r2.delayPressOut = r5;
      r5 = r4.props;
      r5 = r5.pressRetentionOffset;
      r2.pressRectOffset = r5;
      r5 = r4.props;
      r5 = r5.touchSoundDisabled;
      r2.android_disableSound = r5;
      r5 = r4.props;
      r5 = r5.onLongPress;
      r2.onLongPress = r5;
      r4 = r4.props;
      r4 = r4.onPress;
      r2.onPress = r4;
      r4 = make19579(r3);
      r2.onPressIn = r4;
      r4 = make19580(r3);
      r2.onPressMove = r4;
      r3 = make19581(r3);
      r2.onPressOut = r3;
      return r2;
    }, env);
  }

  // F4735 · _dispatchPressedStateChange
  function make4735(env) {
    return H.capture(function _dispatchPressedStateChange(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[8];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r5 = r4.findHostInstance_DEPRECATED;
      r4 = this;
      r5 = Reflect.apply(r5, r0, [r4]);
      r1 = null;
      if (!(r5 == r1)) {
        r4 = arg1;
        r2 = r2[9];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.Commands;
        r2 = r3.setPressed;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
      }
      return r0;
    }, env);
  }

  // F4736 · _dispatchHotspotUpdate
  function make4736(env) {
    return H.capture(function _dispatchHotspotUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = arg1;
      r4 = r4.nativeEvent;
      r7 = r4.locationX;
      r6 = r4.locationY;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[8];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r8 = r5.findHostInstance_DEPRECATED;
      r5 = this;
      r5 = Reflect.apply(r8, r1, [r5]);
      r2 = null;
      if (!(r5 == r2)) {
        r3 = r3[9];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.Commands;
        r3 = r4.hotspotUpdate;
        if (!(!(r7 == r2))) {
          r7 = 0;
        }
        if (!(!(r6 == r2))) {
          r6 = 0;
        }
        r3 = Reflect.apply(r3, r4, [r5, r7, r6]);
      }
      return r1;
    }, env);
  }

  // F4737 · render
  function make4737(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = this;
            r15 = env;
            r6 = r15[5];
            r8 = r6.Children;
            r7 = r8.only;
            r6 = r10.props;
            r6 = r6.children;
            r9 = Reflect.apply(r7, r8, [r6]);
            r6 = r9.props;
            r6 = r6.children;
            r8 = [];
            r8[0] = r6;
            r6 = r10.state;
            r7 = r6.pressability;
            r6 = r7.getEventHandlers;
            r11 = Reflect.apply(r6, r7, []);
            r6 = r11.onBlur;
            r6 = r11.onFocus;
            r22 = {};
            r3 = null;
            r20 = Object.setPrototypeOf({onBlur: 0, onFocus: 0}, r3);
            r21 = r11;
            r16 = H.spread(r22, r21, r20);
            r6 = r10.props;
            r6 = r6["aria-busy"];
            if (!(r6 == r3)) { block = 152; continue; }
            r7 = r10.props;
            r11 = r7.accessibilityState;
            r2 = r11 == r3;
            r7 = void 0;
            if (r2) { block = 149; continue; }
            r7 = r11.busy;
          case 149:
            r6 = r7;
          case 152:
            r7 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
            r7.busy = r6;
            r6 = r10.props;
            r6 = r6["aria-checked"];
            if (!(r6 == r3)) { block = 209; continue; }
            r11 = r10.props;
            r12 = r11.accessibilityState;
            r2 = r12 == r3;
            r11 = void 0;
            if (r2) { block = 206; continue; }
            r11 = r12.checked;
          case 206:
            r6 = r11;
          case 209:
            r7.checked = r6;
            r6 = r10.props;
            r6 = r6["aria-disabled"];
            if (!(r6 == r3)) { block = 255; continue; }
            r11 = r10.props;
            r12 = r11.accessibilityState;
            r2 = r12 == r3;
            r11 = void 0;
            if (r2) { block = 252; continue; }
            r11 = r12.disabled;
          case 252:
            r6 = r11;
          case 255:
            r7.disabled = r6;
            r6 = r10.props;
            r6 = r6["aria-expanded"];
            if (!(r6 == r3)) { block = 302; continue; }
            r11 = r10.props;
            r12 = r11.accessibilityState;
            r2 = r12 == r3;
            r11 = void 0;
            if (r2) { block = 299; continue; }
            r11 = r12.expanded;
          case 299:
            r6 = r11;
          case 302:
            r7.expanded = r6;
            r6 = r10.props;
            r6 = r6["aria-selected"];
            if (!(r6 == r3)) { block = 348; continue; }
            r11 = r10.props;
            r12 = r11.accessibilityState;
            r2 = r12 == r3;
            r11 = void 0;
            if (r2) { block = 345; continue; }
            r11 = r12.selected;
          case 345:
            r6 = r11;
          case 348:
            r7.selected = r6;
            r6 = r10.props;
            r6 = r6.disabled;
            r13 = r7;
            if (r6 == r3) { block = 400; continue; }
            r6 = {};
            r22 = r6;
            r21 = r7;
            r7 = H.spread(r22, r21);
            r7 = r10.props;
            r7 = r7.disabled;
            H.own(r6, "disabled", r7);
            r13 = r6;
          case 400:
            r6 = r10.props;
            r6 = r6["aria-valuemax"];
            if (!(r6 == r3)) { block = 443; continue; }
            r7 = r10.props;
            r11 = r7.accessibilityValue;
            r2 = r11 == r3;
            r7 = void 0;
            if (r2) { block = 440; continue; }
            r7 = r11.max;
          case 440:
            r6 = r7;
          case 443:
            r12 = {max: null, min: null, now: null, text: null};
            r12.max = r6;
            r6 = r10.props;
            r6 = r6["aria-valuemin"];
            if (!(r6 == r3)) { block = 500; continue; }
            r7 = r10.props;
            r11 = r7.accessibilityValue;
            r2 = r11 == r3;
            r7 = void 0;
            if (r2) { block = 497; continue; }
            r7 = r11.min;
          case 497:
            r6 = r7;
          case 500:
            r12.min = r6;
            r6 = r10.props;
            r6 = r6["aria-valuenow"];
            if (!(r6 == r3)) { block = 547; continue; }
            r7 = r10.props;
            r11 = r7.accessibilityValue;
            r2 = r11 == r3;
            r7 = void 0;
            if (r2) { block = 544; continue; }
            r7 = r11.now;
          case 544:
            r6 = r7;
          case 547:
            r12.now = r6;
            r6 = r10.props;
            r6 = r6["aria-valuetext"];
            if (!(r6 == r3)) { block = 594; continue; }
            r7 = r10.props;
            r11 = r7.accessibilityValue;
            r2 = r11 == r3;
            r7 = void 0;
            if (r2) { block = 591; continue; }
            r7 = r11.text;
          case 591:
            r6 = r7;
          case 594:
            r12.text = r6;
            r6 = r10.props;
            r7 = r6["aria-live"];
            r11 = "none";
            r6 = "off";
            if (r7 === r6) { block = 650; continue; }
            r6 = r10.props;
            r6 = r6["aria-live"];
            if (!(r6 == r3)) { block = 647; continue; }
            r7 = r10.props;
            r6 = r7.accessibilityLiveRegion;
          case 647:
            r11 = r6;
          case 650:
            r6 = r10.props;
            r14 = r6["aria-label"];
            if (!(r14 == r3)) { block = 675; continue; }
            r6 = r10.props;
            r14 = r6.accessibilityLabel;
          case 675:
            r6 = r15[4];
            r7 = r6.cloneElement;
            r6 = [];
            r6[0] = r9;
            r9 = {};
            r22 = r9;
            r21 = r16;
            r16 = H.spread(r22, r21);
            r18 = r15[7];
            r16 = r10.props;
            r16 = r16.background;
            r2 = void 0;
            if (r16 === r2) { block = 739; continue; }
            r16 = r10.props;
            r17 = r16.background;
            block = 753; continue;
          case 739:
            r19 = r15[8];
            r16 = r19.SelectableBackground;
            r17 = Reflect.apply(r16, r19, []);
          case 753:
            r16 = r10.props;
            r16 = r16.useForeground;
            if (typeof r18 === "function") { block = 782; continue; }
            r22 = "Trying to call a non-function";
            r18 = H.invalid(r22);
          case 782:
            r5 = true;
            if (!(r16 === r5)) { block = 805; continue; }
            r16 = r15[6];
            r15 = r16.canUseNativeForeground;
            r15 = Reflect.apply(r15, r16, []);
            if (r15) { block = 817; continue; }
          case 805:
            r15 = {nativeBackgroundAndroid: null};
            r15.nativeBackgroundAndroid = r17;
            block = 830; continue;
          case 817:
            r16 = {nativeForegroundAndroid: null};
            r16.nativeForegroundAndroid = r17;
            r15 = r16;
          case 830:
            r22 = r9;
            r21 = r15;
            r15 = H.spread(r22, r21);
            r15 = r10.props;
            r15 = r15.accessible;
            r1 = false;
            r4 = r15 !== r1;
            H.own(r9, "accessible", r4);
            r15 = r10.props;
            r15 = r15.accessibilityHint;
            H.own(r9, "accessibilityHint", r15);
            r15 = r10.props;
            r15 = r15.accessibilityLanguage;
            H.own(r9, "accessibilityLanguage", r15);
            H.own(r9, "accessibilityLabel", r14);
            r14 = r10.props;
            r14 = r14.accessibilityRole;
            H.own(r9, "accessibilityRole", r14);
            H.own(r9, "accessibilityState", r13);
            r13 = r10.props;
            r13 = r13.accessibilityActions;
            H.own(r9, "accessibilityActions", r13);
            r13 = r10.props;
            r13 = r13.onAccessibilityAction;
            H.own(r9, "onAccessibilityAction", r13);
            H.own(r9, "accessibilityValue", r12);
            r12 = r10.props;
            r13 = r12["aria-hidden"];
            r12 = "no-hide-descendants";
            if (r13 === r5) { block = 997; continue; }
            r13 = r10.props;
            r12 = r13.importantForAccessibility;
          case 997:
            H.own(r9, "importantForAccessibility", r12);
            r12 = r10.props;
            r12 = r12["aria-modal"];
            if (!(r12 == r3)) { block = 1029; continue; }
            r13 = r10.props;
            r12 = r13.accessibilityViewIsModal;
          case 1029:
            H.own(r9, "accessibilityViewIsModal", r12);
            H.own(r9, "accessibilityLiveRegion", r11);
            r11 = r10.props;
            r11 = r11["aria-hidden"];
            if (!(r11 == r3)) { block = 1067; continue; }
            r12 = r10.props;
            r11 = r12.accessibilityElementsHidden;
          case 1067:
            H.own(r9, "accessibilityElementsHidden", r11);
            r11 = r10.props;
            r11 = r11.hitSlop;
            H.own(r9, "hitSlop", r11);
            r11 = r10.props;
            r11 = r11.focusable;
            r1 = r11 !== r1;
            if (!r1) { block = 1121; continue; }
            r11 = r10.props;
            r11 = r11.onPress;
            r1 = r11 !== r2;
          case 1121:
            if (!r1) { block = 1137; continue; }
            r11 = r10.props;
            r11 = r11.disabled;
            r1 = !r11;
          case 1137:
            H.own(r9, "focusable", r1);
            r11 = r10.props;
            r11 = r11.id;
            if (!(r11 == r3)) { block = 1168; continue; }
            r12 = r10.props;
            r11 = r12.nativeID;
          case 1168:
            H.own(r9, "nativeID", r11);
            r11 = r10.props;
            r11 = r11.nextFocusDown;
            H.own(r9, "nextFocusDown", r11);
            r11 = r10.props;
            r11 = r11.nextFocusForward;
            H.own(r9, "nextFocusForward", r11);
            r11 = r10.props;
            r11 = r11.nextFocusLeft;
            H.own(r9, "nextFocusLeft", r11);
            r11 = r10.props;
            r11 = r11.nextFocusRight;
            H.own(r9, "nextFocusRight", r11);
            r11 = r10.props;
            r11 = r11.nextFocusUp;
            H.own(r9, "nextFocusUp", r11);
            r11 = r10.props;
            r11 = r11.onLayout;
            H.own(r9, "onLayout", r11);
            r10 = r10.props;
            r10 = r10.testID;
            H.own(r9, "testID", r10);
            r6[1] = r9;
            r20 = 2;
            r22 = r6;
            r21 = r8;
            r0 = H.append(r22, r21, r20);
            r22 = r7;
            r21 = r6;
            r20 = void 0;
            r6 = Reflect.apply(r22, r20, r21);
            return r6;
        }
      }
    }, env);
  }

  // F4738 · componentDidUpdate
  function make4738(env) {
    return H.capture(function componentDidUpdate(arg1, arg2) {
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

  // F4739 · componentDidMount
  function make4739(env) {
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

  // F4740 · componentWillUnmount
  function make4740(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      const get_state = this.state;
      const get_pressability = get_state.pressability;
      const get_reset = get_pressability.reset;
      Reflect.apply(get_reset, get_pressability, []);
      return void 0;
    }, env);
  }

  // F4741 · getBackgroundProp
  function make4741(env) {
    return H.capture(function getBackgroundProp(arg1, arg2) {
    }, env);
  }

  // F19579 · onPressIn
  function make19579(env) {
    return H.capture(function onPressIn(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r1 = r1[0];
      r2 = r1._dispatchHotspotUpdate;
      r2 = Reflect.apply(r2, r1, [r3]);
      r2 = r1._dispatchPressedStateChange;
      r0 = true;
      r2 = Reflect.apply(r2, r1, [r0]);
      r2 = r1.props;
      r2 = r2.onPressIn;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = r1.props;
        r1 = r2.onPressIn;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19580 · onPressMove
  function make19580(env) {
    return H.capture(function onPressMove(arg1) {
      "use strict";
      const value = env[0];
      const get__dispatchHotspotUpdate = value._dispatchHotspotUpdate;
      Reflect.apply(get__dispatchHotspotUpdate, value, [arg1]);
      return void 0;
    }, env);
  }

  // F19581 · onPressOut
  function make19581(env) {
    return H.capture(function onPressOut(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1._dispatchPressedStateChange;
      r0 = false;
      r2 = Reflect.apply(r2, r1, [r0]);
      r2 = r1.props;
      r2 = r2.onPressOut;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r2 = r1.props;
        r1 = r2.onPressOut;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19582 · SelectableBackground
  function make19582(env) {
    return H.capture(function SelectableBackground(arg1) {
      "use strict";
      const value = {type: "ThemeAttrAndroid", attribute: "selectableItemBackground", rippleRadius: null};
      value.rippleRadius = arg1;
      return value;
    }, env);
  }

  // F19583 · SelectableBackgroundBorderless
  function make19583(env) {
    return H.capture(function SelectableBackgroundBorderless(arg1) {
      "use strict";
      const value = {type: "ThemeAttrAndroid", attribute: "selectableItemBackgroundBorderless", rippleRadius: null};
      value.rippleRadius = arg1;
      return value;
    }, env);
  }

  // F19584 · Ripple
  function make19584(env) {
    return H.capture(function Ripple(arg1, arg2, arg3) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const value2 = get_default(arg1);
      const value3 = {type: "RippleAndroid", color: null, borderless: null, rippleRadius: null};
      value3.color = value2;
      value3.borderless = arg2;
      value3.rippleRadius = arg3;
      return value3;
    }, env);
  }

  // F19585 · canUseNativeForeground
  function make19585(env) {
    return H.capture(function canUseNativeForeground() {
      "use strict";
      return true;
    }, env);
  }

  return make285(void 0);
};
