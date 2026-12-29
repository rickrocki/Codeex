// Metro 106 · MemoryInfo
module.exports = function(H) {
  // F107
  function make107(env) {
    return H.capture(function module106(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2 = Symbol("#jsHeapSizeLimit");
      r3[0] = r2;
      r2 = Symbol("#totalJSHeapSize");
      r3[1] = r2;
      r2 = Symbol("#usedJSHeapSize");
      r3[2] = r2;
      r2 = make4003(r3); r4 = r2.prototype;
      r5 = r4;
      r6 = "jsHeapSizeLimit";
      r4 = make4004(r3);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "totalJSHeapSize";
      r4 = make4005(r3);
      H.accessors(r5, r6, r4, r0, false);
      r4 = "usedJSHeapSize";
      r3 = make4006(r3);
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

  // F4003 · MemoryInfo
  function make4003(env) {
    return H.capture(function MemoryInfo(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r6 = r2[0];
      r0 = r6 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r6, r0, false);
        r5 = r2[1];
        H.own(r1, r5, r0, false);
        r3 = r2[2];
        H.own(r1, r3, r0, false);
        r2 = arg1;
        r0 = null;
        if (!(r2 == r0)) {
          r4 = r2.jsHeapSizeLimit;
          H.setPrivate(r1, r6, r4);
          r4 = r2.totalJSHeapSize;
          H.setPrivate(r1, r5, r4);
          r2 = r2.usedJSHeapSize;
          H.setPrivate(r1, r3, r2);
        }
        return r1;
      }
      r7 = "Cannot initialize private field twice.";
      r1 = H.invalid(r7);
    }, env);
  }

  // F4004 · get jsHeapSizeLimit
  function make4004(env) {
    return H.capture(function fn4004() {
      "use strict";
      const value = env[0];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4005 · get totalJSHeapSize
  function make4005(env) {
    return H.capture(function fn4005() {
      "use strict";
      const value = env[1];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4006 · get usedJSHeapSize
  function make4006(env) {
    return H.capture(function fn4006() {
      "use strict";
      const value = env[2];
      return H.readPrivate(this, value);
    }, env);
  }

  return make107(void 0);
};
