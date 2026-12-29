// Metro 600 · initialWindowMetrics
module.exports = function(H) {
  // F601
  function make601(env) {
    return H.capture(function module600(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = metroRequire;
      r4 = exports;
      r3 = dependencies;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r4, r6, r5]);
      r1 = void 0;
      r4.initialWindowMetrics = r1;
      r4.initialWindowSafeAreaInsets = r1;
      r5 = r3[0];
      r6 = Reflect.apply(r7, r1, [r5]);
      r5 = r6.default;
      r3 = r3[1];
      r3 = Reflect.apply(r7, r1, [r3]);
      r3 = Reflect.apply(r5, r6, [r3]);
      r6 = r3.default;
      r0 = null;
      r2 = r6 == r0;
      r5 = void 0;
      if (!(r2)) {
        r3 = r6.getConstants;
        r2 = r3 == r0;
        r5 = void 0;
        if (!(r2)) {
          r3 = Reflect.apply(r3, r6, []);
          r2 = r3 == r0;
          r5 = void 0;
          if (!(r2)) {
            r5 = r3.initialWindowMetrics;
          }
        }
      }
      if (!(!(r5 == r0))) {
        r5 = null;
      }
      r4.initialWindowMetrics = r5;
      r0 = r5 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r5.insets;
      }
      r4.initialWindowSafeAreaInsets = r3;
      return r1;
    }, env);
  }

  return make601(void 0);
};
