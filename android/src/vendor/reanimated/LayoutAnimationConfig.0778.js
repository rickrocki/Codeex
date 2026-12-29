// Metro 778 · LayoutAnimationConfig
module.exports = function(H) {
  // F779
  function make779(env) {
    return H.capture(function module778(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r3 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r2 = make6891(r4);
      r4[5] = r2;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r7, r2]);
      r0 = void 0;
      r3.LayoutAnimationConfig = r0;
      r3.SkipEnteringContext = r0;
      r2 = r5[0];
      r2 = Reflect.apply(r6, r0, [r2]);
      r4[2] = r2;
      r5 = r5[1];
      r5 = Reflect.apply(r6, r0, [r5]);
      r4[3] = r5;
      r5 = r2.createContext;
      r1 = null;
      r5 = Reflect.apply(r5, r0, [r1]);
      r3.SkipEnteringContext = r5;
      r4[4] = r5;
      r4[6] = r0;
      r2 = r2.Component;
      r2 = H.derived(make6892(r4), r2); r5 = r2.prototype;
      r7 = r5;
      r6 = "_getMergedRef";
      r5 = make6893(r4);
      H.own(r7, r6, r5, false);
      r6 = "getComponentViewTag";
      r5 = make6894(r4);
      H.own(r7, r6, r5, false);
      r6 = "getMaybeWrappedChildren";
      r5 = make6895(r4);
      H.own(r7, r6, r5, false);
      r6 = "getMaybeRefTrackedChild";
      r5 = make6896(r4);
      H.own(r7, r6, r5, false);
      r6 = "setShouldAnimateExiting";
      r5 = make6897(r4);
      H.own(r7, r6, r5, false);
      r6 = "componentWillUnmount";
      r5 = make6898(r0);
      H.own(r7, r6, r5, false);
      r6 = "render";
      r5 = make6899(r4);
      H.own(r7, r6, r5, false);
      r4[6] = r2;
      r4[7] = r2;
      r3.LayoutAnimationConfig = r2;
      return r0;
    }, env);
  }

  // F6891 · SkipEntering
  function make6891(env) {
    return H.capture(function SkipEntering(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[2];
      const get_useRef = value.useRef;
      const get_shouldSkip = arg1.shouldSkip;
      const value2 = get_useRef(get_shouldSkip);
      scope[0] = value2;
      const get_useEffect = value.useEffect;
      const value3 = [];
      value3[0] = value2;
      const value4 = make20811(scope);
      get_useEffect(value4, value3);
      const value5 = env[3];
      const get_jsx = value5.jsx;
      const value6 = env[4];
      const value7 = {value: null, children: null};
      value7.value = value2;
      const get_children = arg1.children;
      value7.children = get_children;
      return get_jsx(value6, value7);
    }, env);
  }

  // F6892 · LayoutAnimationConfig
  function make6892(env) {
    return H.capture(function LayoutAnimationConfig() {
      "use strict";
      const value = env[7];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      H.own(value3, "_childInstance", null);
      const fn__setChildInstance = make20812(scope);
      H.own(value3, "_setChildInstance", fn__setChildInstance);
      return value3;
    }, env);
  }

  // F6893 · _getMergedRef
  function make6893(env) {
    return H.capture(function _getMergedRef(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r4 = arg1;
            r2 = r1._mergedRef;
            if (!r2) { block = 25; continue; }
            r2 = r1._mergedRefSource;
            if (r2 === r4) { block = 77; continue; }
          case 25:
            r2 = env;
            r1._mergedRefSource = r4;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[2];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.mergeRefs;
            r2 = r1._setChildInstance;
            r2 = Reflect.apply(r3, r0, [r4, r2]);
            r1._mergedRef = r2;
          case 77:
            r1 = r1._mergedRef;
            return r1;
        }
      }
    }, env);
  }

  // F6894 · getComponentViewTag
  function make6894(env) {
    return H.capture(function getComponentViewTag() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.getViewTagFromInstance;
      r2 = this;
      r2 = r2._childInstance;
      r2 = Reflect.apply(r3, r1, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = -1;
      }
      return r2;
    }, env);
  }

  // F6895 · getMaybeWrappedChildren
  function make6895(env) {
    return H.capture(function getMaybeWrappedChildren() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r2 = env;
            r4 = r2[2];
            r6 = r4.Children;
            r5 = r6.count;
            r1 = r3.props;
            r1 = r1.children;
            r1 = Reflect.apply(r5, r6, [r1]);
            r0 = 1;
            if (!(r1 > r0)) { block = 57; continue; }
            r1 = r3.props;
            r1 = r1.skipExiting;
            if (r1) { block = 69; continue; }
          case 57:
            r1 = r3.getMaybeRefTrackedChild;
            r1 = Reflect.apply(r1, r3, []);
            block = 101; continue;
          case 69:
            r5 = r4.Children;
            r4 = r5.map;
            r3 = r3.props;
            r3 = r3.children;
            r2 = make20813(r2);
            r1 = Reflect.apply(r4, r5, [r3, r2]);
          case 101:
            return r1;
        }
      }
    }, env);
  }

  // F6896 · getMaybeRefTrackedChild
  function make6896(env) {
    return H.capture(function getMaybeRefTrackedChild() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = this;
      r1 = r6.props;
      r1 = r1.children;
      r2 = r6.props;
      r2 = r2.skipExiting;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = env;
        r2 = r2[2];
        r3 = r2.isValidElement;
        r3 = Reflect.apply(r3, r0, [r1]);
        if (r3) {
          r4 = r1.type;
          r3 = r2.Fragment;
          if (!(r4 === r3)) {
            r3 = r2.cloneElement;
            r2 = {ref: null};
            r5 = r6._getMergedRef;
            r4 = r1.props;
            r4 = r4.ref;
            r4 = Reflect.apply(r5, r6, [r4]);
            r2.ref = r4;
            r2 = Reflect.apply(r3, r0, [r1, r2]);
            return r2;
          }
        }
      }
      return r1;
    }, env);
  }

  // F6897 · setShouldAnimateExiting
  function make6897(env) {
    return H.capture(function setShouldAnimateExiting() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = this;
      r3 = env;
      r4 = r3[2];
      r7 = r4.Children;
      r6 = r7.count;
      r4 = r5.props;
      r4 = r4.children;
      r4 = Reflect.apply(r6, r7, [r4]);
      r0 = 1;
      if (!(!(r4 === r0))) {
        r6 = r3[0];
        r3 = r3[1];
        r4 = r3[3];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r7 = r4.getViewTagFromInstance;
        r4 = r5._childInstance;
        r4 = Reflect.apply(r7, r1, [r4]);
        r2 = null;
        if (!(!(r4 == r2))) {
          r7 = r3[4];
          r7 = Reflect.apply(r6, r1, [r7]);
          r7 = r7.findNodeHandle;
          r4 = Reflect.apply(r7, r1, [r5]);
        }
        if (r4) {
          r3 = r3[5];
          r3 = Reflect.apply(r6, r1, [r3]);
          r3 = r3.setShouldAnimateExitingForTag;
          r5 = r5.props;
          r5 = r5.skipExiting;
          r2 = !r5;
          r3 = Reflect.apply(r3, r1, [r4, r2]);
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F6898 · componentWillUnmount
  function make6898(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = this;
      r1 = r2.props;
      r1 = r1.skipExiting;
      r0 = void 0;
      if (!(r1 === r0)) {
        r1 = r2.setShouldAnimateExiting;
        r1 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F6899 · render
  function make6899(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r1 = r5.getMaybeWrappedChildren;
      r1 = Reflect.apply(r1, r5, []);
      r2 = r5.props;
      r2 = r2.skipEntering;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = env;
        r3 = r2[3];
        r4 = r3.jsx;
        r3 = r2[5];
        r2 = {shouldSkip: null, children: null};
        r5 = r5.props;
        r5 = r5.skipEntering;
        r2.shouldSkip = r5;
        r2.children = r1;
        r2 = Reflect.apply(r4, r0, [r3, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F20811
  function make20811(env) {
    return H.capture(function fn20811() {
      "use strict";
      const value = env[0];
      value.current = false;
      return void 0;
    }, env);
  }

  // F20812 · _setChildInstance
  function make20812(env) {
    return H.capture(function _setChildInstance(arg1) {
      "use strict";
      const value = env[0];
      value._childInstance = arg1;
      return void 0;
    }, env);
  }

  // F20813
  function make20813(env) {
    return H.capture(function fn20813(arg1) {
      "use strict";
      const value = env[3];
      const get_jsx = value.jsx;
      const value2 = env[6];
      const value3 = {skipExiting: true, children: null};
      value3.children = arg1;
      return get_jsx(value2, value3);
    }, env);
  }

  return make779(void 0);
};
