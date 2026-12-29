// Metro 382 · StatusBar
module.exports = function(H) {
  // F383
  function make383(env) {
    return H.capture(function module382(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = H.scope(env);
      r9 = metroRequire;
      r4 = exports;
      r3 = dependencies;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r8 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r10, [r4, r7, r6]);
      r1 = void 0;
      r4.default = r1;
      r6 = r3[0];
      r8 = Reflect.apply(r9, r1, [r6]);
      r7 = r8.default;
      r6 = r3[1];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r5[0] = r6;
      r6 = r3[2];
      r8 = Reflect.apply(r9, r1, [r6]);
      r7 = r8.default;
      r6 = r3[3];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r6 = r3[2];
      r8 = Reflect.apply(r9, r1, [r6]);
      r7 = r8.default;
      r6 = r3[4];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r5[1] = r6;
      r7 = r3[2];
      r10 = Reflect.apply(r9, r1, [r7]);
      r8 = r10.default;
      r7 = r3[5];
      r7 = Reflect.apply(r9, r1, [r7]);
      r7 = Reflect.apply(r8, r10, [r7]);
      r7 = r3[0];
      r8 = Reflect.apply(r9, r1, [r7]);
      r7 = r8.default;
      r3 = r3[6];
      r3 = Reflect.apply(r9, r1, [r3]);
      r3 = Reflect.apply(r7, r8, [r3]);
      r5[2] = r1;
      r3 = r3.Component;
      r3 = H.derived(make5326(r5), r3); r7 = r3.prototype;
      r9 = r7;
      r8 = "setHidden";
      r7 = make5327(r5);
      H.own(r3, r8, r7, false);
      r8 = "setBarStyle";
      r7 = make5328(r5);
      H.own(r3, r8, r7, false);
      r8 = "getVerticalBarEdgeIOS";
      r7 = make5329(r1);
      H.own(r3, r8, r7, false);
      r8 = "pushStackEntry";
      r7 = make5330(r5);
      H.own(r3, r8, r7, false);
      r8 = "popStackEntry";
      r7 = make5331(r5);
      H.own(r3, r8, r7, false);
      r8 = "replaceStackEntry";
      r7 = make5332(r5);
      H.own(r3, r8, r7, false);
      r8 = "componentDidMount";
      r7 = make5333(r5);
      H.own(r9, r8, r7, false);
      r8 = "componentWillUnmount";
      r7 = make5334(r5);
      H.own(r9, r8, r7, false);
      r8 = "componentDidUpdate";
      r7 = make5335(r5);
      H.own(r9, r8, r7, false);
      r8 = "render";
      r7 = make5336(r1);
      H.own(r9, r8, r7, false);
      r5[2] = r3;
      r5[3] = r3;
      r7 = [];
      H.own(r3, "_propsStack", r7);
      r7 = {barStyle: null, hidden: null};
      r8 = {value: "default", animated: false};
      r7.barStyle = r8;
      r8 = {value: false, animated: false, transition: "fade"};
      r7.hidden = r8;
      H.own(r3, "_defaultProps", r7);
      r2 = null;
      H.own(r3, "_updateImmediate", r2);
      H.own(r3, "_currentValues", r2);
      r0 = 0;
      H.own(r3, "_mountedCount", r0);
      H.own(r3, "_appearanceSubscription", r2);
      r7 = r6.default;
      r6 = r7.getConstants;
      r6 = Reflect.apply(r6, r7, []);
      r6 = r6.HEIGHT;
      H.own(r3, "currentHeight", r6);
      r5 = make19843(r5);
      H.own(r3, "_updatePropsStack", r5);
      r4.default = r3;
      return r1;
    }, env);
  }

  // F5326 · StatusBar
  function make5326(env) {
    return H.capture(function StatusBar() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "_stackEntry", null);
      return value3;
    }, env);
  }

  // F5327 · setHidden
  function make5327(env) {
    return H.capture(function setHidden(arg1, arg2) {
      "use strict";
      arg2 == null;
      const value = env[2];
      const get__defaultProps = value._defaultProps;
      const get_hidden = get__defaultProps.hidden;
      get_hidden.value = arg1;
      const value2 = env[1];
      const get_default = value2.default;
      const get_setHidden = get_default.setHidden;
      Reflect.apply(get_setHidden, get_default, [arg1]);
      return void 0;
    }, env);
  }

  // F5328 · setBarStyle
  function make5328(env) {
    return H.capture(function setBarStyle(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r0 = null;
      r2 = arg2;
      r0 = r2 == r0;
      r2 = r1[2];
      r2 = r2._defaultProps;
      r2 = r2.barStyle;
      r2.value = r3;
      r2 = "auto";
      if (!(!(r3 === r2))) {
        r4 = r1[0];
        r2 = r4.getColorScheme;
        r5 = Reflect.apply(r2, r4, []);
        r2 = "dark-content";
        r4 = "dark";
        if (!(!(r5 === r4))) {
          r2 = "light-content";
        }
        r3 = r2;
      }
      r1 = r1[1];
      r2 = r1.default;
      r1 = r2.setStyle;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5329 · getVerticalBarEdgeIOS
  function make5329(env) {
    return H.capture(function getVerticalBarEdgeIOS() {
      "use strict";
      return null;
    }, env);
  }

  // F5330 · pushStackEntry
  function make5330(env) {
    return H.capture(function pushStackEntry(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r5 = r6.animated;
      r3 = null;
      if (!(!(r5 == r3))) {
        r5 = false;
      }
      r4 = r6.showHideTransition;
      if (!(!(r4 == r3))) {
        r4 = "fade";
      }
      r1 = r6.barStyle;
      r0 = r1 != r3;
      r2 = null;
      if (r0) {
        r1 = {value: null, animated: null};
        r7 = r6.barStyle;
        r1.value = r7;
        r1.animated = r5;
        r2 = r1;
      }
      r1 = {barStyle: null, hidden: null};
      r1.barStyle = r2;
      r2 = r6.hidden;
      r0 = r2 != r3;
      r3 = null;
      if (r0) {
        r2 = {value: null, animated: null, transition: null};
        r6 = r6.hidden;
        r2.value = r6;
        r2.animated = r5;
        r2.transition = r4;
        r3 = r2;
      }
      r2 = env;
      r1.hidden = r3;
      r3 = r2[2];
      r4 = r3._propsStack;
      r2 = r4.push;
      r2 = Reflect.apply(r2, r4, [r1]);
      r2 = r3._updatePropsStack;
      r2 = Reflect.apply(r2, r3, []);
      return r1;
    }, env);
  }

  // F5331 · popStackEntry
  function make5331(env) {
    return H.capture(function popStackEntry(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[2];
      r5 = r3._propsStack;
      r4 = r5.indexOf;
      r2 = arg1;
      r5 = Reflect.apply(r4, r5, [r2]);
      r0 = -1;
      if (!(r5 === r0)) {
        r4 = r3._propsStack;
        r2 = r4.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r5, r0]);
      }
      r2 = r3._updatePropsStack;
      r2 = Reflect.apply(r2, r3, []);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5332 · replaceStackEntry
  function make5332(env) {
    return H.capture(function replaceStackEntry(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg2;
      r6 = r7.animated;
      r4 = null;
      if (!(!(r6 == r4))) {
        r6 = false;
      }
      r5 = r7.showHideTransition;
      if (!(!(r5 == r4))) {
        r5 = "fade";
      }
      r2 = r7.barStyle;
      r1 = r2 != r4;
      r3 = null;
      if (r1) {
        r2 = {value: null, animated: null};
        r8 = r7.barStyle;
        r2.value = r8;
        r2.animated = r6;
        r3 = r2;
      }
      r2 = {barStyle: null, hidden: null};
      r2.barStyle = r3;
      r3 = r7.hidden;
      r1 = r3 != r4;
      r4 = null;
      if (r1) {
        r3 = {value: null, animated: null, transition: null};
        r7 = r7.hidden;
        r3.value = r7;
        r3.animated = r6;
        r3.transition = r5;
        r4 = r3;
      }
      r3 = env;
      r6 = arg1;
      r2.hidden = r4;
      r4 = r3[2];
      r5 = r4._propsStack;
      r3 = r5.indexOf;
      r5 = Reflect.apply(r3, r5, [r6]);
      r0 = -1;
      if (!(r5 === r0)) {
        r3 = r4._propsStack;
        r3[r5] = r2;
      }
      r3 = r4._updatePropsStack;
      r3 = Reflect.apply(r3, r4, []);
      return r2;
    }, env);
  }

  // F5333 · componentDidMount
  function make5333(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r2 = env;
      r3 = r2[2];
      r6 = r3.pushStackEntry;
      r4 = r5.props;
      r4 = Reflect.apply(r6, r3, [r4]);
      r5._stackEntry = r4;
      r4 = r3._mountedCount;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r5 = r2[0];
        r4 = r5.addChangeListener;
        r2 = make19842(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3._appearanceSubscription = r2;
      }
      r2 = r3._mountedCount;
      r2 = H.inc(r2);
      r3._mountedCount = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5334 · componentWillUnmount
  function make5334(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r2 = env;
      r4 = r3._stackEntry;
      r1 = null;
      if (!(r4 == r1)) {
        r5 = r2[2];
        r4 = r5.popStackEntry;
        r3 = r3._stackEntry;
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r2 = r2[2];
      r3 = r2._mountedCount;
      r3 = H.dec(r3);
      r2._mountedCount = r3;
      r3 = r2._appearanceSubscription;
      if (!(r3 == r1)) {
        r3 = r2._mountedCount;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r4 = r2._appearanceSubscription;
          r3 = r4.remove;
          r3 = Reflect.apply(r3, r4, []);
          r2._appearanceSubscription = r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5335 · componentDidUpdate
  function make5335(env) {
    return H.capture(function componentDidUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r1 = r2._stackEntry;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = env;
        r5 = r1[2];
        r4 = r5.replaceStackEntry;
        r3 = r2._stackEntry;
        r1 = r2.props;
        r1 = Reflect.apply(r4, r5, [r3, r1]);
        r2._stackEntry = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5336 · render
  function make5336(env) {
    return H.capture(function render() {
      "use strict";
      return null;
    }, env);
  }

  // F19841
  function make19841(env) {
    return H.capture(function fn19841(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r7 = arg2;
            r5 = r7;
            r2 = null;
            r6 = H.keys(r5); r0 = 0; r1 = r6 && r6.length;
            if (r6 === void 0) { block = 49; continue; }
          case 19:
            r4 = r6[r0++];
            if (r4 === void 0) { block = 49; continue; }
            r9 = r4;
            r8 = r7[r9];
            if (r8 == r2) { block = 19; continue; }
            r8 = r7[r9];
            r3[r9] = r8;
            block = 19; continue;
          case 49:
            return r3;
        }
      }
    }, env);
  }

  // F19842
  function make19842(env) {
    return H.capture(function fn19842() {
      "use strict";
      const value = env[2];
      const get__updatePropsStack = value._updatePropsStack;
      Reflect.apply(get__updatePropsStack, value, []);
      return void 0;
    }, env);
  }

  // F19843 · _updatePropsStack
  function make19843(env) {
    return H.capture(function _updatePropsStack() {
      "use strict";
      const global_clearImmediate = H.globalValue("clearImmediate");
      const value = env[2];
      const get__updateImmediate = value._updateImmediate;
      global_clearImmediate(get__updateImmediate);
      const global_setImmediate = H.globalValue("setImmediate");
      const value2 = make30559(env);
      const value3 = global_setImmediate(value2);
      value._updateImmediate = value3;
      return void 0;
    }, env);
  }

  // F30559
  function make30559(env) {
    return H.capture(function fn30559() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[2];
            r5 = r3._currentValues;
            r8 = r3._propsStack;
            r10 = r3._defaultProps;
            r7 = r8.reduce;
            r6 = {};
            r11 = r6;
            r2 = H.spread(r11, r10);
            r1 = void 0;
            r2 = make19841(r1);
            r2 = Reflect.apply(r7, r8, [r2, r6]);
            r6 = r2.barStyle;
            r7 = r6.value;
            r6 = "auto";
            if (!(r7 === r6)) { block = 133; continue; }
            r6 = {};
            r10 = r2.barStyle;
            r11 = r6;
            r7 = H.spread(r11, r10);
            r8 = r4[0];
            r7 = r8.getColorScheme;
            r9 = Reflect.apply(r7, r8, []);
            r7 = "dark-content";
            r8 = "dark";
            if (!(r9 === r8)) { block = 121; continue; }
            r7 = "light-content";
          case 121:
            H.own(r6, "value", r7);
            r2.barStyle = r6;
          case 133:
            r4 = r4[1];
            r8 = r4.default;
            r7 = r8.setStyle;
            r6 = r2.barStyle;
            r6 = r6.value;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!r5) { block = 204; continue; }
            r5 = r5.hidden;
            r0 = null;
            r0 = r5 == r0;
            r6 = void 0;
            if (r0) { block = 189; continue; }
            r6 = r5.value;
          case 189:
            r5 = r2.hidden;
            r5 = r5.value;
            if (r6 === r5) { block = 231; continue; }
          case 204:
            r6 = r4.default;
            r5 = r6.setHidden;
            r4 = r2.hidden;
            r4 = r4.value;
            r4 = Reflect.apply(r5, r6, [r4]);
          case 231:
            r3._currentValues = r2;
            return r1;
        }
      }
    }, env);
  }

  return make383(void 0);
};
