// Metro 1633 · TouchableNativeFeedback
module.exports = function(H) {
  // F1634
  function make1634(env) {
    return H.capture(function module1633(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r7 = metroRequire;
      r3 = exports;
      r5 = dependencies;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r6, r2]);
      r0 = void 0;
      r3.default = r0;
      r2 = r5[0];
      r8 = Reflect.apply(r7, r0, [r2]);
      r6 = r8.default;
      r2 = r5[1];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = Reflect.apply(r6, r8, [r2]);
      r6 = r5[2];
      r6 = Reflect.apply(r7, r0, [r6]);
      r4[0] = r6;
      r6 = r5[3];
      r9 = Reflect.apply(r7, r0, [r6]);
      r8 = r9.default;
      r6 = r5[4];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = Reflect.apply(r8, r9, [r6]);
      r4[1] = r6;
      r5 = r5[5];
      r5 = Reflect.apply(r7, r0, [r5]);
      r4[2] = r5;
      r2 = r2.Component;
      r2 = H.derived(make11597(r4), r2); r5 = r2.prototype;
      r8 = r5;
      r7 = "getExtraButtonProps";
      r5 = make11598(r0);
      H.own(r8, r7, r5, false);
      r7 = "render";
      r5 = make11599(r4);
      H.own(r8, r7, r5, false);
      r4[3] = r2;
      r5 = {};
      r6 = r6.default;
      r11 = r6.defaultProps;
      r12 = r5;
      r6 = H.spread(r12, r11);
      r1 = true;
      H.own(r5, "useForeground", r1);
      r6 = {rippleColor: null};
      H.own(r5, "extraButtonProps", r6);
      H.own(r2, "defaultProps", r5);
      r5 = make23201(r0);
      H.own(r2, "SelectableBackground", r5);
      r5 = make23202(r0);
      H.own(r2, "SelectableBackgroundBorderless", r5);
      r5 = make23203(r0);
      H.own(r2, "Ripple", r5);
      r4 = make23204(r4);
      H.own(r2, "canUseNativeForeground", r4);
      r3.default = r2;
      return r0;
    }, env);
  }

  // F11597 · TouchableNativeFeedback
  function make11597(env) {
    return H.capture(function TouchableNativeFeedback() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F11598 · getExtraButtonProps
  function make11598(env) {
    return H.capture(function getExtraButtonProps() {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r1 = {};
            r3 = r2.props;
            r3 = r3.background;
            if (!r3) { block = 108; continue; }
            r5 = r3.type;
            r4 = "RippleAndroid";
            if (r5 === r4) { block = 73; continue; }
            r5 = r3.type;
            r4 = "ThemeAttrAndroid";
            if (!(r5 === r4)) { block = 96; continue; }
            r5 = r3.attribute;
            r4 = "selectableItemBackgroundBorderless";
            r0 = r5 === r4;
            r1.borderless = r0;
            block = 96; continue;
          case 73:
            r4 = r3.borderless;
            r1.borderless = r4;
            r4 = r3.color;
            r1.rippleColor = r4;
          case 96:
            r3 = r3.rippleRadius;
            r1.rippleRadius = r3;
          case 108:
            r2 = r2.props;
            r2 = r2.useForeground;
            r1.foreground = r2;
            return r1;
        }
      }
    }, env);
  }

  // F11599 · render
  function make11599(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = this;
      r7 = r6.props;
      r5 = r7.style;
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = {};
      }
      r2 = env;
      r10 = {};
      r0 = null;
      r8 = Object.setPrototypeOf({style: 0}, r0);
      r9 = r7;
      r9 = H.spread(r10, r9, r8);
      r3 = r2[2];
      r4 = r3.jsx;
      r2 = r2[1];
      r3 = r2.default;
      r2 = {};
      r10 = r2;
      r7 = H.spread(r10, r9);
      H.own(r2, "style", r5);
      r5 = r6.getExtraButtonProps;
      r5 = Reflect.apply(r5, r6, []);
      H.own(r2, "extraButtonProps", r5);
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F23201 · SelectableBackground
  function make23201(env) {
    return H.capture(function SelectableBackground(arg1) {
      "use strict";
      const value = {type: "ThemeAttrAndroid", attribute: "selectableItemBackground", rippleRadius: null};
      value.rippleRadius = arg1;
      return value;
    }, env);
  }

  // F23202 · SelectableBackgroundBorderless
  function make23202(env) {
    return H.capture(function SelectableBackgroundBorderless(arg1) {
      "use strict";
      const value = {type: "ThemeAttrAndroid", attribute: "selectableItemBackgroundBorderless", rippleRadius: null};
      value.rippleRadius = arg1;
      return value;
    }, env);
  }

  // F23203 · Ripple
  function make23203(env) {
    return H.capture(function Ripple(arg1, arg2, arg3) {
      "use strict";
      const value = {type: "RippleAndroid", color: null, borderless: null, rippleRadius: null};
      value.color = arg1;
      value.borderless = arg2;
      value.rippleRadius = arg3;
      return value;
    }, env);
  }

  // F23204 · canUseNativeForeground
  function make23204(env) {
    return H.capture(function canUseNativeForeground() {
      "use strict";
      const value = env[0];
      const get_Platform = value.Platform;
      const get_Version = get_Platform.Version;
      return get_Version >= 23;
    }, env);
  }

  return make1634(void 0);
};
