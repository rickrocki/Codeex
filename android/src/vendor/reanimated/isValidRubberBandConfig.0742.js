// Metro 742 · isValidRubberBandConfig
module.exports = function(H) {
  // F743
  function make743(env) {
    return H.capture(function module742(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.SLOPE_FACTOR = r1;
      r4.isValidRubberBandConfig = r1;
      r0 = 0.1;
      r4.SLOPE_FACTOR = r0;
      r6 = [];
      r3 = {code: "(function isValidRubberBandConfig_Pnpm_utilsCommonTs1(config){return!!config.rubberBandEffect&&Array.isArray(config.clamp)&&config.clamp.length===2;})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20629(r1);
      r0 = 2508176012714.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.isValidRubberBandConfig = r3;
      return r1;
    }, env);
  }

  // F20629 · isValidRubberBandConfig
  function make20629(env) {
    return H.capture(function isValidRubberBandConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.rubberBandEffect;
      r1 = !r2;
      r2 = !r1;
      if (r2) {
        r4 = globalThis;
        r6 = H.globalValue("Array");
        r5 = r6.isArray;
        r4 = r3.clamp;
        r2 = Reflect.apply(r5, r6, [r4]);
      }
      if (r2) {
        r3 = r3.clamp;
        r3 = r3.length;
        r0 = 2;
        r2 = r3 === r0;
      }
      return r2;
    }, env);
  }

  return make743(void 0);
};
