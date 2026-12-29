// Metro 2051 · usePressability
module.exports = function(H) {
  // F2052
  function make2052(env) {
    return H.capture(function module2051(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = metroRequire;
      r3 = exports;
      r4 = dependencies;
      r2 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r3, r6, r2]);
      r0 = void 0;
      r3.usePressability = r0;
      r2 = r4[0];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.default;
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = r4[0];
        r2 = Reflect.apply(r5, r0, [r4]);
      }
      r3.usePressability = r2;
      return r0;
    }, env);
  }

  return make2052(void 0);
};
