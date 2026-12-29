// Metro 1581 · bindings-ReactNative
module.exports = function(H) {
  // F1582
  function make1582(env) {
    return H.capture(function module1581(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r0 = void 0;
      r4.default = r0;
      r3 = dependencies;
      r5 = r3[0];
      r3 = metroRequire;
      r5 = Reflect.apply(r3, r0, [r5]);
      r6 = r5.NativeModules;
      r1 = null;
      r2 = r6 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r6.PlatformConstants;
      }
      if (!(!(r3 == r1))) {
        r5 = r5.Platform;
        r3 = r5.constants;
      }
      r4.default = r3;
      return r0;
    }, env);
  }

  return make1582(void 0);
};
