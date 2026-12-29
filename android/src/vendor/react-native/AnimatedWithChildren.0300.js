// Metro 300 · AnimatedWithChildren
module.exports = function(H) {
  // F301
  function make301(env) {
    return H.capture(function module300(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r7 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r6 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r1[0];
      r6 = Reflect.apply(r7, r0, [r3]);
      r5 = r6.default;
      r3 = r1[1];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r3]);
      r5 = r1[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r1 = r1[2];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r3 = r3.default;
      r3 = r3.API;
      r5 = r3.connectAnimatedNodes;
      r4[0] = r5;
      r3 = r3.disconnectAnimatedNodes;
      r4[1] = r3;
      r1 = r1.default;
      r1 = H.derived(make4879(r4), r1); r3 = r1.prototype;
      r6 = "__makeNative";
      r5 = make4880(r4);
      H.own(r3, r6, r5, false);
      r6 = "__addChild";
      r5 = make4881(r4);
      H.own(r3, r6, r5, false);
      r6 = "__removeChild";
      r5 = make4882(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getChildren";
      r5 = make4883(r0);
      H.own(r3, r6, r5, false);
      r6 = "__callListeners";
      r5 = make4884(r4);
      H.own(r3, r6, r5, false);
      r4[3] = r1;
      r4[2] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4879 · AnimatedWithChildren
  function make4879(env) {
    return H.capture(function AnimatedWithChildren() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const value4 = [];
      H.own(value3, "_children", value4);
      return value3;
    }, env);
  }

  // F4880 · __makeNative
  function make4880(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r5 = env;
            r6 = arg1;
            r8 = r7.__isNative;
            if (r8) { block = 110; continue; }
            r3 = true;
            r7.__isNative = r3;
            r9 = r7._children;
            r8 = r9.length;
            r0 = 0;
            if (!(r8 > r0)) { block = 110; continue; }
            r4 = r0 < r8;
            r3 = void 0;
            r1 = 1;
            r0 = 0;
            if (!r4) { block = 110; continue; }
          case 57:
            r13 = r9[r0];
            r10 = r13.__makeNative;
            r10 = Reflect.apply(r10, r13, [r6]);
            r12 = r5[0];
            r10 = r7.__getNativeTag;
            r11 = Reflect.apply(r10, r7, []);
            r10 = r13.__getNativeTag;
            r10 = Reflect.apply(r10, r13, []);
            r10 = Reflect.apply(r12, r3, [r11, r10]);
            r0 = r0 + r1;
            if (r0 < r8) { block = 57; continue; }
          case 110:
            r5 = r5[2];
            r5 = H.proto(r5);
            r5 = Reflect.get(r5, "__makeNative", r7);
            r5 = Reflect.apply(r5, r7, [r6]);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4881 · __addChild
  function make4881(env) {
    return H.capture(function __addChild(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = this;
      r2 = r3._children;
      r2 = r2.length;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = r3.__attach;
        r2 = Reflect.apply(r2, r3, []);
      }
      r5 = arg1;
      r4 = r3._children;
      r2 = r4.push;
      r2 = Reflect.apply(r2, r4, [r5]);
      r2 = r3.__isNative;
      if (r2) {
        r2 = env;
        r6 = r5.__makeNative;
        r4 = r3.__getPlatformConfig;
        r4 = Reflect.apply(r4, r3, []);
        r4 = Reflect.apply(r6, r5, [r4]);
        r4 = r2[0];
        r2 = r3.__getNativeTag;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r5.__getNativeTag;
        r2 = Reflect.apply(r2, r5, []);
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r3, r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4882 · __removeChild
  function make4882(env) {
    return H.capture(function __removeChild(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = this;
      r7 = arg1;
      r4 = r3._children;
      r2 = r4.indexOf;
      r5 = Reflect.apply(r2, r4, [r7]);
      r0 = -1;
      if (!(r5 === r0)) {
        r2 = r3.__isNative;
        if (r2) {
          r2 = r7.__isNative;
          if (r2) {
            r2 = env;
            r6 = r2[1];
            r2 = r3.__getNativeTag;
            r4 = Reflect.apply(r2, r3, []);
            r2 = r7.__getNativeTag;
            r2 = Reflect.apply(r2, r7, []);
            r1 = void 0;
            r2 = Reflect.apply(r6, r1, [r4, r2]);
          }
        }
        r4 = r3._children;
        r2 = r4.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r5, r0]);
        r2 = r3._children;
        r2 = r2.length;
        r0 = 0;
        if (!(!(r2 === r0))) {
          r2 = r3.__detach;
          r2 = Reflect.apply(r2, r3, []);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4883 · __getChildren
  function make4883(env) {
    return H.capture(function __getChildren() {
      "use strict";
      return this._children;
    }, env);
  }

  // F4884 · __callListeners
  function make4884(env) {
    return H.capture(function __callListeners(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r5 = env;
            r5 = r5[2];
            r5 = H.proto(r5);
            r6 = Reflect.get(r5, "__callListeners", r4);
            r5 = arg1;
            r5 = Reflect.apply(r6, r4, [r5]);
            r5 = r4.__isNative;
            if (r5) { block = 107; continue; }
            r5 = r4._children;
            r4 = r5.length;
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 107; continue; }
          case 62:
            r8 = r5[r0];
            r6 = r8.__getValue;
            r1 = r0;
            if (!r6) { block = 99; continue; }
            r7 = r8.__callListeners;
            r6 = r8.__getValue;
            r6 = Reflect.apply(r6, r8, []);
            r6 = Reflect.apply(r7, r8, [r6]);
          case 99:
            r0 = r1 + r2;
            if (r0 < r4) { block = 62; continue; }
          case 107:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  return make301(void 0);
};
