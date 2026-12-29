// Metro 1625 · Wrap
module.exports = function(H) {
  // F1626
  function make1626(env) {
    return H.capture(function module1625(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = H.scope(env);
      r6 = metroRequire;
      r7[0] = r6;
      r4 = exports;
      r3 = dependencies;
      r7[1] = r3;
      r5 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r10, [r4, r8, r5]);
      r0 = void 0;
      r4.AnimatedWrap = r0;
      r4.Wrap = r0;
      r5 = r3[0];
      r9 = Reflect.apply(r6, r0, [r5]);
      r8 = r9.default;
      r5 = r3[1];
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r7[2] = r5;
      r5 = r5.default;
      r5 = r5.Component;
      r5 = H.derived(make11571(r7), r5); r8 = r5.prototype;
      r10 = r8;
      r9 = "getHostInstance";
      r8 = make11572(r0);
      H.own(r10, r9, r8, false);
      r9 = "getAnimatableRef";
      r8 = make11573(r7);
      H.own(r10, r9, r8, false);
      r9 = "detachChildRef";
      r8 = make11574(r7);
      H.own(r10, r9, r8, false);
      r9 = "attachChildRef";
      r8 = make11575(r7);
      H.own(r10, r9, r8, false);
      r9 = "componentDidUpdate";
      r8 = make11576(r0);
      H.own(r10, r9, r8, false);
      r9 = "render";
      r8 = make11577(r7);
      H.own(r10, r9, r8, false);
      r7[3] = r5;
      r4.Wrap = r5;
      r3 = r3[5];
      r3 = Reflect.apply(r6, r0, [r3]);
      r6 = r3.Reanimated;
      r1 = null;
      r2 = r6 == r1;
      r3 = void 0;
      if (!(r2)) {
        r7 = r6.default;
        r2 = r7 == r1;
        r3 = void 0;
        if (!(r2)) {
          r6 = r7.createAnimatedComponent;
          r3 = Reflect.apply(r6, r7, [r5]);
        }
      }
      if (!(!(r3 == r1))) {
        r3 = r5;
      }
      r4.AnimatedWrap = r3;
      return r0;
    }, env);
  }

  // F11571 · Wrap
  function make11571(env) {
    return H.capture(function Wrap() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      H.own(value3, "childInstance", null);
      H.own(value3, "hostInstance", null);
      H.own(value3, "childRef", void 0);
      H.own(value3, "attachedChildRef", void 0);
      H.own(value3, "childRefCleanup", void 0);
      const fn_handleChildRef = make23190(scope);
      H.own(value3, "handleChildRef", fn_handleChildRef);
      return value3;
    }, env);
  }

  // F11572 · getHostInstance
  function make11572(env) {
    return H.capture(function getHostInstance() {
      "use strict";
      return this.hostInstance;
    }, env);
  }

  // F11573 · getAnimatableRef
  function make11573(env) {
    return H.capture(function getAnimatableRef() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r1 = env;
      r4 = r1[0];
      r2 = r1[1];
      r1 = r2[2];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.reanimatedRefreshesAnimatableRef;
      r5 = Reflect.apply(r1, r0, []);
      r1 = r3;
      if (r5) {
        r2 = r2[3];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.resolveHostInstance;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F11574 · detachChildRef
  function make11574(env) {
    return H.capture(function detachChildRef() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r3 = r2.childRefCleanup;
            r0 = void 0;
            if (!(r3 === r0)) { block = 66; continue; }
            r3 = r2.attachedChildRef;
            if (!r3) { block = 76; continue; }
            r3 = env;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[3];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.assignRef;
            r3 = r2.attachedChildRef;
            r1 = null;
            r3 = Reflect.apply(r4, r0, [r3, r1]);
            block = 76; continue;
          case 66:
            r3 = r2.childRefCleanup;
            r3 = Reflect.apply(r3, r2, []);
          case 76:
            r2.childRefCleanup = r0;
            r2.attachedChildRef = r0;
            return r0;
        }
      }
    }, env);
  }

  // F11575 · attachChildRef
  function make11575(env) {
    return H.capture(function attachChildRef(arg1) {
      "use strict";
      const get_childRef = this.childRef;
      this.attachedChildRef = get_childRef;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_assignRef = value4.assignRef;
      const get_attachedChildRef = this.attachedChildRef;
      const value5 = get_assignRef(get_attachedChildRef, arg1);
      this.childRefCleanup = value5;
      return void 0;
    }, env);
  }

  // F11576 · componentDidUpdate
  function make11576(env) {
    return H.capture(function componentDidUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = r3.childRef;
      r1 = r3.attachedChildRef;
      if (!(r2 === r1)) {
        r1 = r3.childInstance;
        r0 = null;
        if (!(r1 === r0)) {
          r1 = r3.detachChildRef;
          r1 = Reflect.apply(r1, r3, []);
          r2 = r3.attachChildRef;
          r1 = r3.childInstance;
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11577 · render
  function make11577(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = void 0;
              r4 = void 0;
              handler = 115;
              r1 = this;
              r2 = r0[2];
              r5 = r2.default;
              r7 = r5.Children;
              r6 = r7.only;
              r5 = r1.props;
              r5 = r5.children;
              r4 = Reflect.apply(r6, r7, [r5]);
              handler = -1;
              r6 = r4;
              r4 = r6.props;
              r4 = r4.ref;
              r1.childRef = r4;
              r5 = r2.default;
              r4 = r5.cloneElement;
              r2 = {collapsable: false, ref: null};
              r1 = r1.handleChildRef;
              r2.ref = r1;
              r1 = r6.props;
              r1 = r1.children;
              r1 = Reflect.apply(r4, r5, [r6, r2, r1]);
              return r1;
            case 115:
              handler = -1;
              r1 = caught;
              r1 = globalThis;
              r2 = H.globalValue("Error");
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[4];
              r0 = Reflect.apply(r1, r3, [r0]);
              r1 = r0.tagMessage;
              r0 = "GestureDetector got more than one view as a child. If you want the gesture to work on multiple views, wrap them with a common parent and attach the gesture to that view.";
              r10 = Reflect.apply(r1, r3, [r0]);
              r1 = void 0;
              r11 = r1;
              r0 = Reflect.construct(r2, [r10]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F23190 · handleChildRef
  function make23190(env) {
    return H.capture(function handleChildRef(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = env;
      r3 = r2[0];
      r3.childInstance = r4;
      r2 = env.p;
      r6 = r2[0];
      r2 = r2[1];
      r5 = r2[3];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.preferHostInstance;
      r5 = Reflect.apply(r5, r0, [r4]);
      r2 = r2[3];
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.isHostInstance;
      r6 = Reflect.apply(r2, r0, [r5]);
      r1 = null;
      r2 = null;
      if (r6) {
        r2 = r5;
      }
      r3.hostInstance = r2;
      r2 = r3.detachChildRef;
      r2 = Reflect.apply(r2, r3, []);
      if (!(r4 === r1)) {
        if (!(r4 === r0)) {
          r2 = r3.attachChildRef;
          r2 = Reflect.apply(r2, r3, [r4]);
        }
      }
      return r0;
    }, env);
  }

  return make1626(void 0);
};
