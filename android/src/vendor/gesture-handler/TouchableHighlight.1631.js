// Metro 1631 · TouchableHighlight
module.exports = function(H) {
  // F1632
  function make1632(env) {
    return H.capture(function module1631(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4[0] = r2;
      r5 = r6[2];
      r5 = Reflect.apply(r7, r1, [r5]);
      r4[1] = r5;
      r5 = r6[0];
      r9 = Reflect.apply(r7, r1, [r5]);
      r8 = r9.default;
      r5 = r6[3];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r4[2] = r5;
      r6 = r6[4];
      r6 = Reflect.apply(r7, r1, [r6]);
      r4[3] = r6;
      r2 = r2.Component;
      r2 = H.derived(make11583(r4), r2); r6 = r2.prototype;
      r8 = r6;
      r7 = "renderChildren";
      r6 = make11584(r4);
      H.own(r8, r7, r6, false);
      r7 = "render";
      r6 = make11585(r4);
      H.own(r8, r7, r6, false);
      r4[4] = r2;
      r4 = {};
      r5 = r5.default;
      r11 = r5.defaultProps;
      r12 = r4;
      r5 = H.spread(r12, r11);
      r0 = 0.85;
      H.own(r4, "activeOpacity", r0);
      r0 = 100;
      H.own(r4, "delayPressOut", r0);
      r5 = "black";
      H.own(r4, "underlayColor", r5);
      H.own(r2, "defaultProps", r4);
      r3.default = r2;
      return r1;
    }, env);
  }

  // F11583 · TouchableHighlight
  function make11583(env) {
    return H.capture(function TouchableHighlight(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[4];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const scope = H.scope(env);
      scope[0] = value4;
      const fn_showUnderlay = make23191(scope);
      H.own(value4, "showUnderlay", fn_showUnderlay);
      const fn_hasPressHandler = make23192(scope);
      H.own(value4, "hasPressHandler", fn_hasPressHandler);
      const fn_hideUnderlay = make23193(scope);
      H.own(value4, "hideUnderlay", fn_hideUnderlay);
      const fn_onStateChange = make23194(scope);
      H.own(value4, "onStateChange", fn_onStateChange);
      const value5 = {extraChildStyle: null, extraUnderlayStyle: null};
      value4.state = value5;
      return value4;
    }, env);
  }

  // F11584 · renderChildren
  function make11584(env) {
    return H.capture(function renderChildren() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = this;
      r1 = env;
      r2 = r6.props;
      r2 = r2.children;
      if (!(r2)) {
        r2 = r1[3];
        r4 = r2.jsx;
        r2 = r1[1];
        r3 = r2.View;
        r0 = void 0;
        r2 = {};
        r2 = Reflect.apply(r4, r0, [r3, r2]);
        return r2;
      }
      r4 = r1[0];
      r3 = r4.Children;
      r2 = r3.only;
      r1 = r6.props;
      r1 = r1.children;
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r4.cloneElement;
      r1 = r6.state;
      r1 = r1.extraChildStyle;
      r5 = r3.props;
      r7 = r5.style;
      if (!(r1)) {
        r5 = r7;
      } else {
        r1 = [];
        r1[0] = r7;
        r6 = r6.state;
        r6 = r6.extraChildStyle;
        r1[1] = r6;
        r5 = r1;
      }
      r1 = {style: null};
      r1.style = r5;
      r1 = Reflect.apply(r2, r4, [r3, r1]);
      return r1;
    }, env);
  }

  // F11585 · render
  function make11585(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = this;
      r5 = r6.props;
      r8 = r5.style;
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = {};
      }
      r2 = env;
      r11 = {};
      r0 = null;
      r9 = Object.setPrototypeOf({style: 0}, r0);
      r10 = r5;
      r10 = H.spread(r11, r10, r9);
      r3 = r6.state;
      r7 = r3.extraUnderlayStyle;
      r3 = r2[3];
      r4 = r3.jsx;
      r2 = r2[2];
      r3 = r2.default;
      r2 = {};
      r11 = r2;
      r5 = H.spread(r11, r10);
      r5 = [];
      r5[0] = r8;
      r5[1] = r7;
      H.own(r2, "style", r5);
      r5 = r6.onStateChange;
      H.own(r2, "onStateChange", r5);
      r5 = r6.renderChildren;
      r5 = Reflect.apply(r5, r6, []);
      H.own(r2, "children", r5);
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F23191 · showUnderlay
  function make23191(env) {
    return H.capture(function showUnderlay() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r1 = r1[0];
      r2 = r1.hasPressHandler;
      r2 = Reflect.apply(r2, r1, []);
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r1.setState;
      r2 = {extraChildStyle: null, extraUnderlayStyle: null};
      r4 = {opacity: null};
      r5 = r1.props;
      r5 = r5.activeOpacity;
      r4.opacity = r5;
      r2.extraChildStyle = r4;
      r4 = {backgroundColor: null};
      r5 = r1.props;
      r5 = r5.underlayColor;
      r4.backgroundColor = r5;
      r2.extraUnderlayStyle = r4;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r1.props;
      r1 = r2.onShowUnderlay;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23192 · hasPressHandler
  function make23192(env) {
    return H.capture(function hasPressHandler() {
      "use strict";
      var r0, r1, r2;
      r0 = env;
      r1 = r0[0];
      r0 = r1.props;
      r0 = r0.onPress;
      if (!(r0)) {
        r2 = r1.props;
        r0 = r2.onPressIn;
      }
      if (!(r0)) {
        r2 = r1.props;
        r0 = r2.onPressOut;
      }
      if (!(r0)) {
        r1 = r1.props;
        r0 = r1.onLongPress;
      }
      return r0;
    }, env);
  }

  // F23193 · hideUnderlay
  function make23193(env) {
    return H.capture(function hideUnderlay() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.setState;
      r2 = {extraChildStyle: null, extraUnderlayStyle: null};
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r1.props;
      r1 = r2.onHideUnderlay;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23194 · onStateChange
  function make23194(env) {
    return H.capture(function onStateChange(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg2;
            r2 = env.p;
            r2 = r2[2];
            r4 = r2.TOUCHABLE_STATE;
            r4 = r4.BEGAN;
            if (r3 === r4) { block = 77; continue; }
            r4 = r2.TOUCHABLE_STATE;
            r4 = r4.UNDETERMINED;
            if (r3 === r4) { block = 61; continue; }
            r2 = r2.TOUCHABLE_STATE;
            r2 = r2.MOVED_OUTSIDE;
            if (!(r3 === r2)) { block = 91; continue; }
          case 61:
            r3 = r1[0];
            r2 = r3.hideUnderlay;
            r2 = Reflect.apply(r2, r3, []);
            block = 91; continue;
          case 77:
            r2 = r1[0];
            r1 = r2.showUnderlay;
            r1 = Reflect.apply(r1, r2, []);
          case 91:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make1632(void 0);
};
