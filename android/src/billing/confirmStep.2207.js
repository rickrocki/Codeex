// Metro 2207 · confirmStep
module.exports = function(H) {
  // F2208
  function make2208(env) {
    return H.capture(function module2207(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CONFIRM_BLOCK_MS = void 0;
      exports.CONFIRM_BUDGET_MS = void 0;
      exports.CONFIRM_INTERVAL_MS = void 0;
      exports.confirmStep = make15598(scope);
      exports.CONFIRM_INTERVAL_MS = 3000;
      scope[0] = 3000;
      exports.CONFIRM_BLOCK_MS = 30000;
      scope[1] = 30000;
      exports.CONFIRM_BUDGET_MS = 90000;
      scope[2] = 90000;
      return void 0;
    }, env);
  }

  // F15598 · confirmStep
  function make15598(env) {
    return H.capture(function confirmStep(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r4 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r3]);
      r0 = 0;
      r6 = 0;
      if (r5) {
        r1 = r3 > r0;
        r6 = 0;
        if (r1) {
          r6 = r3;
        }
      }
      r3 = arg2;
      if (!(r3)) {
        r7 = env;
        r2 = r7[2];
        if (!(r6 >= r2)) {
          r3 = {ask: true, blockBuy: null, delayMs: null};
          r1 = r7[1];
          r1 = r6 < r1;
          r3.blockBuy = r1;
          r5 = H.globalValue("Math");
          r4 = r5.min;
          r1 = r7[0];
          r0 = r2 - r6;
          r4 = Reflect.apply(r4, r5, [r1, r0]);
          r3.delayMs = r4;
          return r3;
        }
      }
      r3 = {ask: false, blockBuy: false, delayMs: 0};
      return r3;
    }, env);
  }

  return make2208(void 0);
};
