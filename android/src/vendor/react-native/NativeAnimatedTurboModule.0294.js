// Metro 294 · NativeAnimatedTurboModule
module.exports = function(H) {
  // F295
  function make295(env) {
    return H.capture(function module294(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = metroRequire;
      r2 = exports;
      r3 = dependencies;
      r1 = globalThis;
      r7 = H.globalValue("Object");
      r5 = r7.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r7, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r3[0];
      r5 = Reflect.apply(r6, r0, [r1]);
      r4 = r5.default;
      r1 = r3[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r4 = r3[2];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r3 = r3[3];
      r3 = Reflect.apply(r6, r0, [r3]);
      r5 = Reflect.apply(r4, r5, [r3]);
      r1 = r1.default;
      r3 = Reflect.apply(r1, r0, []);
      r1 = null;
      if (r3) {
        r4 = r5.get;
        r3 = "NativeAnimatedTurboModule";
        r1 = Reflect.apply(r4, r5, [r3]);
      }
      r2.default = r1;
      return r0;
    }, env);
  }

  return make295(void 0);
};
