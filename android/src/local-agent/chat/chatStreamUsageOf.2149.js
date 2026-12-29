// Metro 2149 · chatStreamUsageOf
module.exports = function(H) {
  // F2150
  function make2150(env) {
    return H.capture(function module2149(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chatStreamUsageOf = make15119(void 0);
      return void 0;
    }, env);
  }

  // F15119 · chatStreamUsageOf
  function make15119(env) {
    return H.capture(function chatStreamUsageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 341; continue; }
            if (!(typeof r2 === "object")) { block = 341; continue; }
            r2 = r2.usage;
            if (!r2) { block = 337; continue; }
            if (!(typeof r2 === "object")) { block = 337; continue; }
            r3 = r2.prompt_tokens;
            r0 = 0;
            r5 = 0;
            if (!(typeof r3 === "number")) { block = 92; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Number");
            r4 = r6.isFinite;
            r4 = Reflect.apply(r4, r6, [r3]);
            r5 = 0;
            if (!r4) { block = 92; continue; }
            r1 = r3 > r0;
            r5 = 0;
            if (!r1) { block = 92; continue; }
            r5 = r3;
          case 92:
            r3 = r2.completion_tokens;
            r4 = 0;
            if (!(typeof r3 === "number")) { block = 145; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r3]);
            r4 = 0;
            if (!r6) { block = 145; continue; }
            r1 = r3 > r0;
            r4 = 0;
            if (!r1) { block = 145; continue; }
            r4 = r3;
          case 145:
            if (!(r5 === r0)) { block = 156; continue; }
            if (r4 === r0) { block = 333; continue; }
          case 156:
            r3 = r2.prompt_tokens_details;
            r7 = 0;
            if (!r3) { block = 233; continue; }
            r7 = 0;
            if (!(typeof r3 === "object")) { block = 233; continue; }
            r6 = r3.cached_tokens;
            r3 = 0;
            if (!(typeof r6 === "number")) { block = 230; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r6]);
            r3 = 0;
            if (!r8) { block = 230; continue; }
            r1 = r6 > r0;
            r3 = 0;
            if (!r1) { block = 230; continue; }
            r3 = r6;
          case 230:
            r7 = r3;
          case 233:
            r9 = globalThis;
            r6 = H.globalValue("Math");
            r3 = r6.min;
            r8 = r2.prompt_cache_hit_tokens;
            r2 = 0;
            if (!(typeof r8 === "number")) { block = 297; continue; }
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r8]);
            r2 = 0;
            if (!r9) { block = 297; continue; }
            r1 = r8 > r0;
            r2 = 0;
            if (!r1) { block = 297; continue; }
            r2 = r8;
          case 297:
            if (r2) { block = 303; continue; }
            r2 = r7;
          case 303:
            r3 = Reflect.apply(r3, r6, [r5, r2]);
            r2 = {inputTokens: null, outputTokens: null, cachedInputTokens: null};
            r2.inputTokens = r5;
            r2.outputTokens = r4;
            r2.cachedInputTokens = r3;
            return r2;
          case 333:
            r1 = void 0;
            return r1;
          case 337:
            r1 = void 0;
            return r1;
          case 341:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make2150(void 0);
};
