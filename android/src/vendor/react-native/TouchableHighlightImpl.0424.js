// Metro 424 · TouchableHighlightImpl
module.exports = function(H) {
  // F425
  function make425(env) {
    return H.capture(function module424(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3 = r4[6];
      r7 = Reflect.apply(r5, r0, [r3]);
      r6 = r7.default;
      r3 = r4[7];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r1[4] = r3;
      r1[5] = r3;
      r4 = r4[8];
      r4 = Reflect.apply(r5, r0, [r4]);
      r1[6] = r4;
      r3 = r3.Component;
      r3 = H.derived(make5435(r1), r3); r4 = r3.prototype;
      r6 = r4;
      r5 = "_createPressabilityConfig";
      r4 = make5436(r1);
      H.own(r6, r5, r4, false);
      r5 = "_createExtraStyles";
      r4 = make5437(r0);
      H.own(r6, r5, r4, false);
      r5 = "_showUnderlay";
      r4 = make5438(r0);
      H.own(r6, r5, r4, false);
      r5 = "_hideUnderlay";
      r4 = make5439(r0);
      H.own(r6, r5, r4, false);
      r5 = "_hasPressHandler";
      r4 = make5440(r0);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make5441(r1);
      H.own(r6, r5, r4, false);
      r5 = "componentDidMount";
      r4 = make5442(r0);
      H.own(r6, r5, r4, false);
      r5 = "componentDidUpdate";
      r4 = make5443(r0);
      H.own(r6, r5, r4, false);
      r5 = "componentWillUnmount";
      r4 = make5444(r0);
      H.own(r6, r5, r4, false);
      r1[8] = r3;
      r1[7] = r3;
      r1 = make5445(r1);
      r3 = "TouchableHighlight";
      r1.displayName = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5435 · TouchableHighlightImpl
  function make5435(env) {
    return H.capture(function TouchableHighlightImpl() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[8];
      r4 = H.proto(r1);
      r2 = new.target;
      r7 = void 0;
      r8 = r4;
      r6 = r2;
      r1 = Reflect.construct(r8, arguments, r6);
      r0 = false;
      H.own(r1, "_isMounted", r0);
      r2 = {pressability: null, extraStyles: null};
      r3 = r3[1];
      r5 = r3.default;
      r3 = r1._createPressabilityConfig;
      r8 = Reflect.apply(r3, r1, []);
      r4 = void 0;
      r9 = r4;
      r3 = Reflect.construct(r5, [r8]);
      r3 = H.isObject(r3) ? r3 : r4;
      r2.pressability = r3;
      r3 = r1.props;
      r4 = r3.testOnly_pressed;
      r0 = true;
      r3 = null;
      if (!(!(r4 === r0))) {
        r4 = r1._createExtraStyles;
        r3 = Reflect.apply(r4, r1, []);
      }
      r2.extraStyles = r3;
      H.own(r1, "state", r2);
      return r1;
    }, env);
  }

  // F5436 · _createPressabilityConfig
  function make5436(env) {
    return H.capture(function _createPressabilityConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r1 = {cancelable: null, disabled: null, hitSlop: null, delayLongPress: null, delayPressIn: null, delayPressOut: null, minPressDuration: 0, pressRectOffset: null, android_disableSound: null, onBlur: null, onFocus: null, onLongPress: null, onPress: null, onPressIn: null, onPressOut: null};
      r4 = r3.props;
      r4 = r4.rejectResponderTermination;
      r0 = !r4;
      r1.cancelable = r0;
      r4 = r3.props;
      r4 = r4.disabled;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r3.props;
        r5 = r4.accessibilityState;
        r0 = r5 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.disabled;
        }
      } else {
        r5 = r3.props;
        r4 = r5.disabled;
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
      r4 = r3.props;
      r4 = r4.touchSoundDisabled;
      r1.android_disableSound = r4;
      r4 = make19890(r2);
      r1.onBlur = r4;
      r4 = make19891(r2);
      r1.onFocus = r4;
      r3 = r3.props;
      r3 = r3.onLongPress;
      r1.onLongPress = r3;
      r3 = make19892(r2);
      r1.onPress = r3;
      r3 = make19893(r2);
      r1.onPressIn = r3;
      r2 = make19894(r2);
      r1.onPressOut = r2;
      return r1;
    }, env);
  }

  // F5437 · _createExtraStyles
  function make5437(env) {
    return H.capture(function _createExtraStyles() {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = this;
      r2 = r3.props;
      r5 = r2.activeOpacity;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = 0.85;
      }
      r2 = {child: null, underlay: null};
      r4 = {opacity: null};
      r4.opacity = r5;
      r2.child = r4;
      r4 = r3.props;
      r5 = r4.underlayColor;
      r4 = "black";
      r1 = void 0;
      if (!(r5 === r1)) {
        r3 = r3.props;
        r4 = r3.underlayColor;
      }
      r3 = {backgroundColor: null};
      r3.backgroundColor = r4;
      r2.underlay = r3;
      return r2;
    }, env);
  }

  // F5438 · _showUnderlay
  function make5438(env) {
    return H.capture(function _showUnderlay() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = r1._isMounted;
            if (!r2) { block = 25; continue; }
            r2 = r1._hasPressHandler;
            r2 = Reflect.apply(r2, r1, []);
            if (r2) { block = 29; continue; }
          case 25:
            r0 = void 0;
            return r0;
          case 29:
            r3 = r1.setState;
            r2 = {extraStyles: null};
            r4 = r1._createExtraStyles;
            r4 = Reflect.apply(r4, r1, []);
            r2.extraStyles = r4;
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r1.props;
            r2 = r2.onShowUnderlay;
            r0 = null;
            if (r2 == r0) { block = 92; continue; }
            r2 = r1.props;
            r1 = r2.onShowUnderlay;
            r1 = Reflect.apply(r1, r2, []);
          case 92:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F5439 · _hideUnderlay
  function make5439(env) {
    return H.capture(function _hideUnderlay() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._hideTimeout;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._hideTimeout;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._hideTimeout = r1;
      }
      r3 = r2.props;
      r3 = r3.testOnly_pressed;
      r0 = true;
      if (!(r3 === r0)) {
        r3 = r2._hasPressHandler;
        r3 = Reflect.apply(r3, r2, []);
        if (r3) {
          r4 = r2.setState;
          r3 = {extraStyles: null};
          r3 = Reflect.apply(r4, r2, [r3]);
          r3 = r2.props;
          r3 = r3.onHideUnderlay;
          if (!(r3 == r1)) {
            r3 = r2.props;
            r2 = r3.onHideUnderlay;
            r2 = Reflect.apply(r2, r3, []);
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5440 · _hasPressHandler
  function make5440(env) {
    return H.capture(function _hasPressHandler() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = this;
      r4 = r3.props;
      r4 = r4.onPress;
      r1 = null;
      r0 = r4 != r1;
      if (!(r0)) {
        r4 = r3.props;
        r4 = r4.onPressIn;
        r0 = r4 != r1;
      }
      if (!(r0)) {
        r4 = r3.props;
        r4 = r4.onPressOut;
        r0 = r4 != r1;
      }
      if (!(r0)) {
        r3 = r3.props;
        r3 = r3.onLongPress;
        r0 = r3 != r1;
      }
      return r0;
    }, env);
  }

  // F5441 · render
  function make5441(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r7 = this;
      r9 = env;
      r8 = r9[5];
      r6 = r8.Children;
      r5 = r6.only;
      r4 = r7.props;
      r4 = r4.children;
      r10 = Reflect.apply(r5, r6, [r4]);
      r4 = r7.state;
      r5 = r4.pressability;
      r4 = r5.getEventHandlers;
      r6 = Reflect.apply(r4, r5, []);
      r4 = r6.onBlur;
      r4 = r6.onFocus;
      r20 = {};
      r2 = null;
      r18 = Object.setPrototypeOf({onBlur: 0, onFocus: 0}, r2);
      r19 = r6;
      r12 = H.spread(r20, r19, r18);
      r4 = r7.props;
      r4 = r4.disabled;
      if (!(!(r4 == r2))) {
        r4 = r7.props;
        r14 = r4.accessibilityState;
      } else {
        r4 = {};
        r5 = r7.props;
        r19 = r5.accessibilityState;
        r20 = r4;
        r5 = H.spread(r20, r19);
        r5 = r7.props;
        r5 = r5.disabled;
        H.own(r4, "disabled", r5);
        r14 = r4;
      }
      r4 = r7.props;
      r4 = r4["aria-valuemax"];
      if (!(!(r4 == r2))) {
        r5 = r7.props;
        r6 = r5.accessibilityValue;
        r1 = r6 == r2;
        r5 = void 0;
        if (!(r1)) {
          r5 = r6.max;
        }
        r4 = r5;
      }
      r13 = {max: null, min: null, now: null, text: null};
      r13.max = r4;
      r4 = r7.props;
      r4 = r4["aria-valuemin"];
      if (!(!(r4 == r2))) {
        r5 = r7.props;
        r6 = r5.accessibilityValue;
        r1 = r6 == r2;
        r5 = void 0;
        if (!(r1)) {
          r5 = r6.min;
        }
        r4 = r5;
      }
      r13.min = r4;
      r4 = r7.props;
      r4 = r4["aria-valuenow"];
      if (!(!(r4 == r2))) {
        r5 = r7.props;
        r6 = r5.accessibilityValue;
        r1 = r6 == r2;
        r5 = void 0;
        if (!(r1)) {
          r5 = r6.now;
        }
        r4 = r5;
      }
      r13.now = r4;
      r4 = r7.props;
      r4 = r4["aria-valuetext"];
      if (!(!(r4 == r2))) {
        r5 = r7.props;
        r6 = r5.accessibilityValue;
        r1 = r6 == r2;
        r5 = void 0;
        if (!(r1)) {
          r5 = r6.text;
        }
        r4 = r5;
      }
      r13.text = r4;
      r4 = r7.props;
      r5 = r4["aria-live"];
      r11 = "none";
      r4 = "off";
      if (!(r5 === r4)) {
        r4 = r7.props;
        r4 = r4["aria-live"];
        if (!(!(r4 == r2))) {
          r5 = r7.props;
          r4 = r5.accessibilityLiveRegion;
        }
        r11 = r4;
      }
      r4 = r7.props;
      r15 = r4["aria-label"];
      if (!(!(r15 == r2))) {
        r4 = r7.props;
        r15 = r4.accessibilityLabel;
      }
      r4 = r9[6];
      r6 = r4.jsxs;
      r4 = r9[0];
      r5 = r4.default;
      r4 = {accessible: null, accessibilityLabel: null, accessibilityHint: null, accessibilityLanguage: null, accessibilityRole: null, accessibilityState: null, accessibilityValue: null, accessibilityActions: null, onAccessibilityAction: null, importantForAccessibility: null, accessibilityViewIsModal: null, accessibilityLiveRegion: null, accessibilityElementsHidden: null, style: null, onLayout: null, hitSlop: null, nextFocusDown: null, nextFocusForward: null, nextFocusLeft: null, nextFocusRight: null, nextFocusUp: null, focusable: null, nativeID: null, testID: null, ref: null};
      r16 = r7.props;
      r16 = r16.accessible;
      r0 = false;
      r1 = r16 !== r0;
      r4.accessible = r1;
      r4.accessibilityLabel = r15;
      r15 = r7.props;
      r15 = r15.accessibilityHint;
      r4.accessibilityHint = r15;
      r15 = r7.props;
      r15 = r15.accessibilityLanguage;
      r4.accessibilityLanguage = r15;
      r15 = r7.props;
      r15 = r15.accessibilityRole;
      r4.accessibilityRole = r15;
      r4.accessibilityState = r14;
      r4.accessibilityValue = r13;
      r13 = r7.props;
      r13 = r13.accessibilityActions;
      r4.accessibilityActions = r13;
      r13 = r7.props;
      r13 = r13.onAccessibilityAction;
      r4.onAccessibilityAction = r13;
      r13 = r7.props;
      r14 = r13["aria-hidden"];
      r13 = "no-hide-descendants";
      r1 = true;
      if (!(r14 === r1)) {
        r14 = r7.props;
        r13 = r14.importantForAccessibility;
      }
      r4.importantForAccessibility = r13;
      r13 = r7.props;
      r13 = r13["aria-modal"];
      if (!(!(r13 == r2))) {
        r14 = r7.props;
        r13 = r14.accessibilityViewIsModal;
      }
      r4.accessibilityViewIsModal = r13;
      r4.accessibilityLiveRegion = r11;
      r11 = r7.props;
      r11 = r11["aria-hidden"];
      if (!(!(r11 == r2))) {
        r13 = r7.props;
        r11 = r13.accessibilityElementsHidden;
      }
      r4.accessibilityElementsHidden = r11;
      r11 = r9[2];
      r16 = r11.default;
      r15 = r16.compose;
      r13 = r7.props;
      r14 = r13.style;
      r13 = r7.state;
      r17 = r13.extraStyles;
      r3 = r17 == r2;
      r1 = void 0;
      r13 = void 0;
      if (!(r3)) {
        r13 = r17.underlay;
      }
      r13 = Reflect.apply(r15, r16, [r14, r13]);
      r4.style = r13;
      r13 = r7.props;
      r13 = r13.onLayout;
      r4.onLayout = r13;
      r13 = r7.props;
      r13 = r13.hitSlop;
      r4.hitSlop = r13;
      r13 = r7.props;
      r13 = r13.nextFocusDown;
      r4.nextFocusDown = r13;
      r13 = r7.props;
      r13 = r13.nextFocusForward;
      r4.nextFocusForward = r13;
      r13 = r7.props;
      r13 = r13.nextFocusLeft;
      r4.nextFocusLeft = r13;
      r13 = r7.props;
      r13 = r13.nextFocusRight;
      r4.nextFocusRight = r13;
      r13 = r7.props;
      r13 = r13.nextFocusUp;
      r4.nextFocusUp = r13;
      r13 = r7.props;
      r13 = r13.focusable;
      r0 = r13 !== r0;
      if (r0) {
        r13 = r7.props;
        r13 = r13.onPress;
        r0 = r13 !== r1;
      }
      if (r0) {
        r13 = r7.props;
        r13 = r13.disabled;
        r0 = !r13;
      }
      r4.focusable = r0;
      r13 = r7.props;
      r13 = r13.id;
      if (!(!(r13 == r2))) {
        r14 = r7.props;
        r13 = r14.nativeID;
      }
      r4.nativeID = r13;
      r13 = r7.props;
      r13 = r13.testID;
      r4.testID = r13;
      r13 = r7.props;
      r13 = r13.hostRef;
      r4.ref = r13;
      r20 = r4;
      r19 = r12;
      r12 = H.spread(r20, r19);
      r13 = r10.type;
      r12 = r8.Fragment;
      r8 = r10;
      if (!(r13 === r12)) {
        r9 = r9[4];
        r9 = r9.cloneElement;
        r14 = r11.default;
        r13 = r14.compose;
        r11 = r10.props;
        r12 = r11.style;
        r7 = r7.state;
        r7 = r7.extraStyles;
        r0 = r7 == r2;
        r11 = void 0;
        if (!(r0)) {
          r11 = r7.child;
        }
        r7 = {style: null};
        r11 = Reflect.apply(r13, r14, [r12, r11]);
        r7.style = r11;
        r8 = Reflect.apply(r9, r1, [r10, r7]);
      }
      r7 = [];
      r7[0] = r8;
      r7[1] = r2;
      H.own(r4, "children", r7);
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F5442 · componentDidMount
  function make5442(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      this._isMounted = true;
      const get_state = this.state;
      const get_pressability = get_state.pressability;
      const get_configure = get_pressability.configure;
      const get__createPressabilityConfig = this._createPressabilityConfig;
      const value = Reflect.apply(get__createPressabilityConfig, this, []);
      Reflect.apply(get_configure, get_pressability, [value]);
      return void 0;
    }, env);
  }

  // F5443 · componentDidUpdate
  function make5443(env) {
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

  // F5444 · componentWillUnmount
  function make5444(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r0 = false;
      r1._isMounted = r0;
      r2 = r1._hideTimeout;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1._hideTimeout;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r1 = r1.state;
      r2 = r1.pressability;
      r1 = r2.reset;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5445 · TouchableHighlight
  function make5445(env) {
    return H.capture(function TouchableHighlight(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[6];
      const get_jsx = value4.jsx;
      const value5 = env[7];
      const value6 = {};
      H.spread(value6, value3);
      H.own(value6, "hostRef", get_ref);
      return get_jsx(value5, value6);
    }, env);
  }

  // F19890 · onBlur
  function make19890(env) {
    return H.capture(function onBlur(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = env.p;
      r2 = r2[3];
      r2 = r2.default;
      r2 = r2.isTV;
      if (r2) {
        r3 = r1[0];
        r2 = r3._hideUnderlay;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = r1[0];
      r2 = r1.props;
      r2 = r2.onBlur;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r2 = r1.props;
        r1 = r2.onBlur;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19891 · onFocus
  function make19891(env) {
    return H.capture(function onFocus(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = env.p;
      r2 = r2[3];
      r2 = r2.default;
      r2 = r2.isTV;
      if (r2) {
        r3 = r1[0];
        r2 = r3._showUnderlay;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = r1[0];
      r2 = r1.props;
      r2 = r2.onFocus;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r2 = r1.props;
        r1 = r2.onFocus;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19892 · onPress
  function make19892(env) {
    return H.capture(function onPress(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[0];
      r5 = r3._hideTimeout;
      r2 = null;
      if (!(r5 == r2)) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r3._hideTimeout;
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r5 = env.p;
      r5 = r5[3];
      r5 = r5.default;
      r5 = r5.isTV;
      if (!(r5)) {
        r5 = r3._showUnderlay;
        r5 = Reflect.apply(r5, r3, []);
        r5 = globalThis;
        r6 = H.globalValue("setTimeout");
        r5 = r3.props;
        r5 = r5.delayPressOut;
        if (!(!(r5 == r2))) {
          r5 = 0;
        }
        r4 = make30576(r4);
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4, r5]);
        r3._hideTimeout = r4;
      }
      r4 = r3.props;
      r4 = r4.onPress;
      if (!(r4 == r2)) {
        r5 = arg1;
        r4 = r3.props;
        r3 = r4.onPress;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F19893 · onPressIn
  function make19893(env) {
    return H.capture(function onPressIn(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[0];
      r3 = r2._hideTimeout;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._hideTimeout;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._hideTimeout = r1;
      }
      r3 = r2._showUnderlay;
      r3 = Reflect.apply(r3, r2, []);
      r3 = r2.props;
      r3 = r3.onPressIn;
      if (!(r3 == r1)) {
        r4 = arg1;
        r3 = r2.props;
        r2 = r3.onPressIn;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19894 · onPressOut
  function make19894(env) {
    return H.capture(function onPressOut(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1._hideTimeout;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1._hideUnderlay;
        r2 = Reflect.apply(r2, r1, []);
      }
      r2 = r1.props;
      r2 = r2.onPressOut;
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

  // F30576
  function make30576(env) {
    return H.capture(function fn30576() {
      "use strict";
      const value = env[0];
      const get__hideUnderlay = value._hideUnderlay;
      Reflect.apply(get__hideUnderlay, value, []);
      return void 0;
    }, env);
  }

  return make425(void 0);
};
