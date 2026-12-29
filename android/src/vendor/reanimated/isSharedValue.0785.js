// Metro 785 · isSharedValue
module.exports = function(H) {
  // F786
  function make786(env) {
    return H.capture(function module785(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.isSharedValue = r1;
      r6 = [];
      r3 = {code: "(function isSharedValue_Pnpm_isSharedValueTs1(value){return(value===null||value===void 0?void 0:value._isReanimatedSharedValue)===true;})"};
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
      r3 = make20817(r1);
      r0 = 13980042946770.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.isSharedValue = r3;
      return r1;
    }, env);
  }

  // F20817 · isSharedValue
  function make20817(env) {
    return H.capture(function isSharedValue(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2._isReanimatedSharedValue;
      }
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  return make786(void 0);
};
