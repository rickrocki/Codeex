// Metro 1634 · TouchableOpacity
module.exports = function(H) {
  // F1635
  function make1635(env) {
    return H.capture(function module1634(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r7 = metroRequire;
      r3 = exports;
      r6 = dependencies;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r5, r2]);
      r1 = void 0;
      r3.default = r1;
      r2 = r6[0];
      r8 = Reflect.apply(r7, r1, [r2]);
      r5 = r8.default;
      r2 = r6[1];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r5, r8, [r2]);
      r5 = r6[2];
      r5 = Reflect.apply(r7, r1, [r5]);
      r4[0] = r5;
      r5 = r6[0];
      r9 = Reflect.apply(r7, r1, [r5]);
      r8 = r9.default;
      r5 = r6[3];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r4[1] = r5;
      r6 = r6[4];
      r6 = Reflect.apply(r7, r1, [r6]);
      r4[2] = r6;
      r2 = r2.Component;
      r2 = H.derived(make11600(r4), r2); r6 = r2.prototype;
      r8 = r6;
      r7 = "render";
      r6 = make11601(r4);
      H.own(r8, r7, r6, false);
      r4[3] = r2;
      r4 = {};
      r5 = r5.default;
      r11 = r5.defaultProps;
      r12 = r4;
      r5 = H.spread(r12, r11);
      r0 = 0.2;
      H.own(r4, "activeOpacity", r0);
      H.own(r2, "defaultProps", r4);
      r3.default = r2;
      return r1;
    }, env);
  }

  // F11600 · TouchableOpacity
  function make11600(env) {
    return H.capture(function TouchableOpacity() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_getChildStyleOpacityWithDefault = make23205(scope);
      H.own(value3, "getChildStyleOpacityWithDefault", fn_getChildStyleOpacityWithDefault);
      const value4 = env[0];
      const get_Animated = value4.Animated;
      const get_Value = get_Animated.Value;
      const get_getChildStyleOpacityWithDefault = value3.getChildStyleOpacityWithDefault;
      const value5 = Reflect.apply(get_getChildStyleOpacityWithDefault, value3, []);
      const value6 = Reflect.construct(get_Value, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      H.own(value3, "opacity", value7);
      const fn_setOpacityTo = make23206(scope);
      H.own(value3, "setOpacityTo", fn_setOpacityTo);
      const fn_onStateChange = make23207(scope);
      H.own(value3, "onStateChange", fn_onStateChange);
      return value3;
    }, env);
  }

  // F11601 · render
  function make11601(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = this;
      r4 = r6.props;
      r9 = r4.style;
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = {};
      }
      r5 = env;
      r13 = {};
      r1 = null;
      r11 = Object.setPrototypeOf({style: 0}, r1);
      r12 = r4;
      r12 = H.spread(r13, r12, r11);
      r7 = r5[2];
      r4 = r7.jsx;
      r2 = r5[1];
      r3 = r2.default;
      r2 = {};
      r13 = r2;
      r8 = H.spread(r13, r12);
      r8 = [];
      r8[0] = r9;
      r9 = {opacity: null};
      r10 = r6.opacity;
      r9.opacity = r10;
      r8[1] = r9;
      H.own(r2, "style", r8);
      r8 = r6.onStateChange;
      H.own(r2, "onStateChange", r8);
      r8 = r6.props;
      r8 = r8.children;
      if (!(r8)) {
        r8 = r7.jsx;
        r5 = r5[0];
        r7 = r5.View;
        r5 = {};
        r5 = Reflect.apply(r8, r0, [r7, r5]);
      } else {
        r6 = r6.props;
        r5 = r6.children;
      }
      H.own(r2, "children", r5);
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F23205 · getChildStyleOpacityWithDefault
  function make23205(env) {
    return H.capture(function getChildStyleOpacityWithDefault() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r1 = r1[0];
      r3 = r1.StyleSheet;
      r2 = r3.flatten;
      r1 = env;
      r1 = r1[0];
      r1 = r1.props;
      r1 = r1.style;
      r2 = Reflect.apply(r2, r3, [r1]);
      if (!(r2)) {
        r2 = {};
      }
      r1 = r2.opacity;
      r0 = null;
      r0 = r1 == r0;
      r1 = 1;
      if (!(r0)) {
        r3 = r2.opacity;
        r2 = r3.valueOf;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F23206 · setOpacityTo
  function make23206(env) {
    return H.capture(function setOpacityTo(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env.p;
      r6 = r1[0];
      r4 = r6.Animated;
      r3 = r4.timing;
      r1 = env;
      r5 = r1[0];
      r2 = r5.opacity;
      r1 = {toValue: null, duration: null, easing: null, useNativeDriver: null};
      r7 = arg1;
      r1.toValue = r7;
      r7 = arg2;
      r1.duration = r7;
      r8 = r6.Easing;
      r7 = r8.inOut;
      r6 = r6.Easing;
      r6 = r6.quad;
      r6 = Reflect.apply(r7, r8, [r6]);
      r1.easing = r6;
      r5 = r5.props;
      r5 = r5.useNativeAnimations;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = true;
      }
      r1.useNativeDriver = r5;
      r2 = Reflect.apply(r3, r4, [r2, r1]);
      r1 = r2.start;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23207 · onStateChange
  function make23207(env) {
    return H.capture(function onStateChange(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg2;
            r3 = env.p;
            r3 = r3[1];
            r5 = r3.TOUCHABLE_STATE;
            r5 = r5.BEGAN;
            if (r4 === r5) { block = 92; continue; }
            r5 = r3.TOUCHABLE_STATE;
            r5 = r5.UNDETERMINED;
            if (r4 === r5) { block = 61; continue; }
            r3 = r3.TOUCHABLE_STATE;
            r3 = r3.MOVED_OUTSIDE;
            if (!(r4 === r3)) { block = 121; continue; }
          case 61:
            r5 = r2[0];
            r4 = r5.setOpacityTo;
            r3 = r5.getChildStyleOpacityWithDefault;
            r3 = Reflect.apply(r3, r5, []);
            r0 = 150;
            r3 = Reflect.apply(r4, r5, [r3, r0]);
            block = 121; continue;
          case 92:
            r4 = r2[0];
            r3 = r4.setOpacityTo;
            r2 = r4.props;
            r2 = r2.activeOpacity;
            r0 = 0;
            r2 = Reflect.apply(r3, r4, [r2, r0]);
          case 121:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make1635(void 0);
};
