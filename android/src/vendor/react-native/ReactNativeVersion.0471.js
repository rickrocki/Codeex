// Metro 471 · ReactNativeVersion
module.exports = function(H) {
  // F472
  function make472(env) {
    return H.capture(function module471(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.default = r2;
      r5.version = r2;
      r6 = make5544(r2); r4 = r6.prototype;
      r7 = "getVersionString";
      r4 = make5545(r2);
      H.own(r6, r7, r4, false);
      r1 = 0;
      H.own(r6, "major", r1);
      r0 = 89;
      H.own(r6, "minor", r0);
      H.own(r6, "patch", r1);
      r3 = null;
      H.own(r6, "prerelease", r3);
      r5.default = r6;
      r4 = {major: null, minor: null, patch: null, prerelease: null};
      r7 = r6.major;
      r4.major = r7;
      r7 = r6.minor;
      r4.minor = r7;
      r7 = r6.patch;
      r4.patch = r7;
      r6 = r6.prerelease;
      r4.prerelease = r6;
      r5.version = r4;
      return r2;
    }, env);
  }

  // F5544 · ReactNativeVersion
  function make5544(env) {
    return H.capture(function ReactNativeVersion() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F5545 · getVersionString
  function make5545(env) {
    return H.capture(function getVersionString() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = this;
      r7 = r1.major;
      r6 = r1.minor;
      r5 = r1.patch;
      r2 = r1.prerelease;
      r0 = null;
      r0 = r2 != r0;
      r4 = "";
      r3 = r4;
      if (r0) {
        r8 = r1.prerelease;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "-";
        r3 = Reflect.apply(r2, r1, [r8]);
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = ".";
      r15 = r4;
      r14 = r7;
      r13 = r1;
      r12 = r6;
      r11 = r1;
      r10 = r5;
      r9 = r3;
      r1 = Reflect.apply(r2, r15, [r14, r13, r12, r11, r10, r9]);
      return r1;
    }, env);
  }

  return make472(void 0);
};
