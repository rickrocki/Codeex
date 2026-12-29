// Metro 1981 · RNViewShot
module.exports = function(H) {
  // F1982
  function make1982(env) {
    return H.capture(function module1981(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = exports;
      r2 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r5, r6, [r3, r4, r2]);
      r0 = void 0;
      r3.default = r0;
      r2 = dependencies;
      r4 = r2[0];
      r2 = metroRequire;
      r4 = Reflect.apply(r2, r0, [r4]);
      r6 = r4.TurboModuleRegistry;
      r5 = r6.get;
      r2 = "RNViewShot";
      r2 = Reflect.apply(r5, r6, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = r4.NativeModules;
        r2 = r4.RNViewShot;
      }
      r3.default = r2;
      return r0;
    }, env);
  }

  return make1982(void 0);
};
