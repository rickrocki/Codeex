// Metro 124 · setTimeout
module.exports = function(H) {
  // F125
  function make125(env) {
    return H.capture(function module124(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r3 = metroRequire;
      r1[0] = r3;
      r2 = dependencies;
      r1[1] = r2;
      r4 = global;
      r4 = r4.RN$Bridgeless;
      r0 = true;
      if (!(r4 === r0)) {
        r4 = H.scope(r1);
        r7 = "setTimeout";
        r4[0] = r7;
        r5 = r2[0];
        r0 = void 0;
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = H.scope(r1);
        r7 = "clearTimeout";
        r4[0] = r7;
        r5 = r2[0];
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = H.scope(r1);
        r7 = "setInterval";
        r4[0] = r7;
        r5 = r2[0];
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = H.scope(r1);
        r7 = "clearInterval";
        r4[0] = r7;
        r5 = r2[0];
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = H.scope(r1);
        r7 = "requestAnimationFrame";
        r4[0] = r7;
        r5 = r2[0];
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = H.scope(r1);
        r7 = "cancelAnimationFrame";
        r4[0] = r7;
        r5 = r2[0];
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = H.scope(r1);
        r7 = "requestIdleCallback";
        r4[0] = r7;
        r5 = r2[0];
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = H.scope(r1);
        r7 = "cancelIdleCallback";
        r4[0] = r7;
        r5 = r2[0];
        r6 = Reflect.apply(r3, r0, [r5]);
        r5 = r6.polyfillGlobal;
        r4 = make19397(r4);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r4 = r2[0];
        r7 = Reflect.apply(r3, r0, [r4]);
        r6 = r7.polyfillGlobal;
        r5 = "queueMicrotask";
        r4 = make4108(r1);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r4 = r2[0];
        r7 = Reflect.apply(r3, r0, [r4]);
        r6 = r7.polyfillGlobal;
        r5 = "setImmediate";
        r4 = make4109(r1);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r4 = r2[0];
        r7 = Reflect.apply(r3, r0, [r4]);
        r6 = r7.polyfillGlobal;
        r5 = "clearImmediate";
        r4 = make4110(r1);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
      } else {
        r4 = r2[0];
        r0 = void 0;
        r7 = Reflect.apply(r3, r0, [r4]);
        r6 = r7.polyfillGlobal;
        r5 = "queueMicrotask";
        r4 = make4103(r1);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r4 = r2[0];
        r7 = Reflect.apply(r3, r0, [r4]);
        r6 = r7.polyfillGlobal;
        r5 = "setImmediate";
        r4 = make4104(r1);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r4 = r2[0];
        r7 = Reflect.apply(r3, r0, [r4]);
        r6 = r7.polyfillGlobal;
        r5 = "clearImmediate";
        r4 = make4105(r1);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r4 = r2[0];
        r7 = Reflect.apply(r3, r0, [r4]);
        r6 = r7.polyfillGlobal;
        r5 = "requestIdleCallback";
        r4 = make4106(r1);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r2 = r2[0];
        r4 = Reflect.apply(r3, r0, [r2]);
        r3 = r4.polyfillGlobal;
        r2 = "cancelIdleCallback";
        r1 = make4107(r1);
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4103
  function make4103(env) {
    return H.capture(function fn4103() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_default = value4.default;
      return get_default.queueMicrotask;
    }, env);
  }

  // F4104
  function make4104(env) {
    return H.capture(function fn4104() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.setImmediate;
    }, env);
  }

  // F4105
  function make4105(env) {
    return H.capture(function fn4105() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.clearImmediate;
    }, env);
  }

  // F4106
  function make4106(env) {
    return H.capture(function fn4106() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_default = value4.default;
      return get_default.requestIdleCallback;
    }, env);
  }

  // F4107
  function make4107(env) {
    return H.capture(function fn4107() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_default = value4.default;
      return get_default.cancelIdleCallback;
    }, env);
  }

  // F4108
  function make4108(env) {
    return H.capture(function fn4108() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4109
  function make4109(env) {
    return H.capture(function fn4109() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_default = value4.default;
      return get_default.queueReactNativeMicrotask;
    }, env);
  }

  // F4110
  function make4110(env) {
    return H.capture(function fn4110() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_default = value4.default;
      return get_default.clearReactNativeMicrotask;
    }, env);
  }

  // F19397
  function make19397(env) {
    return H.capture(function fn19397() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_default = value4.default;
      const value5 = env[0];
      return get_default[value5];
    }, env);
  }

  return make125(void 0);
};
