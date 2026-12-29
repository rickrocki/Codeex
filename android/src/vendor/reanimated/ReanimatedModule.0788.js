// Metro 788 · ReanimatedModule
module.exports = function(H) {
  // F789
  function make789(env) {
    return H.capture(function module788(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = metroRequire;
      r2 = exports;
      r3 = dependencies;
      r1 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r7, [r2, r5, r1]);
      r0 = void 0;
      r2.ReanimatedModule = r0;
      r1 = r3[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.IS_JEST;
      if (!(r1)) {
        r1 = r3[2];
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.createNativeReanimatedModule;
        r1 = Reflect.apply(r1, r0, []);
      } else {
        r3 = r3[1];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.createJSReanimatedModule;
        r1 = Reflect.apply(r3, r0, []);
      }
      r2.ReanimatedModule = r1;
      return r0;
    }, env);
  }

  return make789(void 0);
};
