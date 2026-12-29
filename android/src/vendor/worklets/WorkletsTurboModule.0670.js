// Metro 670 · WorkletsTurboModule
module.exports = function(H) {
  // F671
  function make671(env) {
    return H.capture(function module670(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = metroRequire;
      r2 = exports;
      r3 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.WorkletsTurboModule = r0;
      r1 = H.globalValue("globalThis");
      r6 = r1.__RUNTIME_KIND;
      r1 = r3[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.RuntimeKind;
      r5 = r1.ReactNative;
      r1 = null;
      if (!(!(r6 === r5))) {
        r3 = r3[1];
        r3 = Reflect.apply(r4, r0, [r3]);
        r1 = r3.default;
      }
      r2.WorkletsTurboModule = r1;
      return r0;
    }, env);
  }

  return make671(void 0);
};
