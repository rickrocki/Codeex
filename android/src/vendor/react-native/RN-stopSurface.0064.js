// Metro 64 · RN-stopSurface
module.exports = function(H) {
  // F65
  function make65(env) {
    return H.capture(function module64(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = global;
      r5 = metroRequire;
      r3 = exports;
      r4 = dependencies;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r7, r2]);
      r0 = void 0;
      r3.default = r0;
      r2 = r4[0];
      r2 = Reflect.apply(r5, r0, [r2]);
      r7 = r2.stopSurface;
      r6.RN$stopSurface = r7;
      r6 = r6.RN$Bridgeless;
      r1 = true;
      if (!(r6 === r1)) {
        r4 = r4[1];
        r4 = Reflect.apply(r5, r0, [r4]);
        r6 = r4.BatchedBridge;
        r5 = r6.registerCallableModule;
        r4 = "ReactFabric";
        r4 = Reflect.apply(r5, r6, [r4, r2]);
      }
      r3.default = r2;
      return r0;
    }, env);
  }

  return make65(void 0);
};
