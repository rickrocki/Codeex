// Metro 2347 · billedInputTokens
module.exports = function(H) {
  // F2348
  function make2348(env) {
    return H.capture(function module2347(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.billedInputTokens = make16337(void 0);
      exports.cacheHitPercent = make16338(void 0);
      exports.formatTokensPerSecond = make16336(void 0);
      return void 0;
    }, env);
  }

  // F16336 · formatTokensPerSecond
  function make16336(env) {
    return H.capture(function formatTokensPerSecond(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r0 = 0;
      r3 = arg1;
      r7 = Reflect.apply(r5, r6, [r0, r3]);
      r0 = 10;
      if (!(r7 >= r0)) {
        r3 = H.globalValue("String");
        r6 = H.globalValue("Math");
        r5 = r6.round;
        r1 = r7 * r0;
        r5 = Reflect.apply(r5, r6, [r1]);
        r0 = r5 / r0;
        r2 = void 0;
        r3 = Reflect.apply(r3, r2, [r0]);
      } else {
        r5 = H.globalValue("String");
        r6 = H.globalValue("Math");
        r4 = r6.round;
        r4 = Reflect.apply(r4, r6, [r7]);
        r2 = void 0;
        r3 = Reflect.apply(r5, r2, [r4]);
      }
      return r3;
    }, env);
  }

  // F16337 · billedInputTokens
  function make16337(env) {
    return H.capture(function billedInputTokens(arg1) {
      const get_uncachedInputTokens = arg1.uncachedInputTokens;
      const get_cacheReadTokens = arg1.cacheReadTokens;
      const value = get_uncachedInputTokens + get_cacheReadTokens;
      const get_cacheWriteTokens = arg1.cacheWriteTokens;
      return value + get_cacheWriteTokens;
    }, env);
  }

  // F16338 · cacheHitPercent
  function make16338(env) {
    return H.capture(function cacheHitPercent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = r4.uncachedInputTokens;
      r1 = r4.cacheReadTokens;
      r2 = r2 + r1;
      r1 = r4.cacheWriteTokens;
      r5 = r2 + r1;
      r0 = 0;
      r1 = null;
      if (!(r5 === r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Math");
        r2 = r3.round;
        r4 = r4.cacheReadTokens;
        r4 = r4 / r5;
        r0 = 100;
        r0 = r4 * r0;
        r1 = Reflect.apply(r2, r3, [r0]);
      }
      return r1;
    }, env);
  }

  return make2348(void 0);
};
