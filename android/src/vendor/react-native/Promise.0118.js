// Metro 118 · Promise
module.exports = function(H) {
  // F119
  function make119(env) {
    return H.capture(function module118(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r3 = global;
      r6 = metroRequire;
      r4[0] = r6;
      r5 = dependencies;
      r4[1] = r5;
      r0 = null;
      r2 = r3 == r0;
      r1 = void 0;
      r7 = void 0;
      if (!(r2)) {
        r9 = r3.HermesInternal;
        r2 = r9 == r0;
        r7 = void 0;
        if (!(r2)) {
          r8 = r9.hasPromise;
          r0 = r8 == r0;
          r7 = void 0;
          if (!(r0)) {
            r7 = Reflect.apply(r8, r9, []);
          }
        }
      }
      if (!(r7)) {
        r5 = r5[0];
        r7 = Reflect.apply(r6, r1, [r5]);
        r6 = r7.polyfillGlobal;
        r5 = "Promise";
        r4 = make4078(r4);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
      } else {
        r3 = r3.Promise;
      }
      return r1;
    }, env);
  }

  // F4078
  function make4078(env) {
    return H.capture(function fn4078() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  return make119(void 0);
};
