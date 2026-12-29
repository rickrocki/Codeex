// Metro 942 · processPercentage
module.exports = function(H) {
  // F943
  function make943(env) {
    return H.capture(function module942(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.processPercentage = void 0;
      exports.processPercentage = make7481(void 0);
      return void 0;
    }, env);
  }

  // F7481 · processPercentage
  function make7481(env) {
    return H.capture(function processPercentage(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!(typeof r5 === "string")) { block = 31; continue; }
            r6 = r5.endsWith;
            r4 = "%";
            r4 = Reflect.apply(r6, r5, [r4]);
            if (r4) { block = 36; continue; }
          case 31:
            r0 = +r5;
            block = 65; continue;
          case 36:
            r4 = r5.slice;
            r2 = -1;
            r1 = 0;
            r4 = Reflect.apply(r4, r5, [r1, r2]);
            r2 = +r4;
            r1 = 100;
            r0 = r2 / r1;
          case 65:
            r5 = globalThis;
            r4 = H.globalValue("isNaN");
            r3 = void 0;
            r6 = Reflect.apply(r4, r3, [r0]);
            r1 = 1;
            r4 = r1;
            if (r6) { block = 115; continue; }
            r4 = r1;
            if (r4 < r0) { block = 115; continue; }
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r1 = 0;
            r4 = Reflect.apply(r5, r6, [r0, r1]);
          case 115:
            return r4;
        }
      }
    }, env);
  }

  return make943(void 0);
};
