// Metro 107 · ReactNativeStartupTiming
module.exports = function(H) {
  // F108
  function make108(env) {
    return H.capture(function module107(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = exports;
      r2 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r5, r6, [r1, r4, r2]);
      r0 = void 0;
      r1.default = r0;
      r2 = Symbol("#startTime");
      r3[0] = r2;
      r2 = Symbol("#initializeRuntimeStart");
      r3[1] = r2;
      r2 = Symbol("#executeJavaScriptBundleEntryPointStart");
      r3[2] = r2;
      r2 = Symbol("#endTime");
      r3[3] = r2;
      r2 = make4007(r3); r4 = r2.prototype;
      r5 = r4;
      r6 = "startTime";
      r4 = make4008(r3);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "endTime";
      r4 = make4009(r3);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "initializeRuntimeStart";
      r4 = make4010(r3);
      H.accessors(r5, r6, r4, r0, false);
      r4 = "executeJavaScriptBundleEntryPointStart";
      r3 = make4011(r3);
      H.accessors(r5, r4, r3, r0, false);
      r1.default = r2;
      r1 = dependencies;
      r3 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r3]);
      r1 = r1.setPlatformObject;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F4007 · ReactNativeStartupTiming
  function make4007(env) {
    return H.capture(function ReactNativeStartupTiming(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r7 = r2[0];
      r0 = r7 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r7, r0, false);
        r6 = r2[1];
        H.own(r1, r6, r0, false);
        r5 = r2[2];
        H.own(r1, r5, r0, false);
        r3 = r2[3];
        H.own(r1, r3, r0, false);
        r2 = arg1;
        r0 = null;
        if (!(r2 == r0)) {
          r4 = r2.startTime;
          H.setPrivate(r1, r7, r4);
          r4 = r2.initializeRuntimeStart;
          H.setPrivate(r1, r6, r4);
          r4 = r2.executeJavaScriptBundleEntryPointStart;
          H.setPrivate(r1, r5, r4);
          r2 = r2.endTime;
          H.setPrivate(r1, r3, r2);
        }
        return r1;
      }
      r8 = "Cannot initialize private field twice.";
      r1 = H.invalid(r8);
    }, env);
  }

  // F4008 · get startTime
  function make4008(env) {
    return H.capture(function fn4008() {
      "use strict";
      const value = env[0];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4009 · get endTime
  function make4009(env) {
    return H.capture(function fn4009() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4010 · get initializeRuntimeStart
  function make4010(env) {
    return H.capture(function fn4010() {
      "use strict";
      const value = env[1];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4011 · get executeJavaScriptBundleEntryPointStart
  function make4011(env) {
    return H.capture(function fn4011() {
      "use strict";
      const value = env[2];
      return H.readPrivate(this, value);
    }, env);
  }

  return make108(void 0);
};
