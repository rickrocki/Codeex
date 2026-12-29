// Metro 2944 · localContextTokens
module.exports = function(H) {
  // F2945
  function make2945(env) {
    return H.capture(function module2944(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.localContextTokens = make18979(scope);
      exports.localSessionStats = make18980(void 0);
      return void 0;
    }, env);
  }

  // F18979 · localContextTokens
  function make18979(env) {
    return H.capture(function localContextTokens(arg1) {
      const get_reduce = arg1.reduce;
      const value = make29792(env);
      return Reflect.apply(get_reduce, arg1, [value, 0]);
    }, env);
  }

  // F18980 · localSessionStats
  function make18980(env) {
    return H.capture(function localSessionStats(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = void 0;
              r17 = void 0;
              r5 = 0;
              r8 = 0;
              r7 = 0;
              r3 = 0;
              r2 = 0;
              r6 = 0;
              r4 = 0;
              r0 = false;
              r9 = {uncachedInputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0};
              r15 = arg1;
              r10 = H.begin(r15);
              r13 = 1;
              r12 = "assistant";
              r11 = null;
              r1 = "user";
            case 49:
              handler = -1;
              r18 = r15;
              step = H.next(r10); if (step) { r18 = step.value; } else { r10 = r18 = void 0; };
              r19 = r10;
              if (r19 === r16) { block = 379; continue; }
              handler = 372;
              r17 = r18;
              r18 = r18.role;
              if (!(r18 === r1)) { block = 85; continue; }
              r18 = r8;
              r8 = r18 + r13;
            case 85:
              handler = 372;
              r19 = r7;
              r18 = r17;
              r20 = r18.timing;
              r21 = r20 == r11;
              r18 = void 0;
              if (r21) { block = 112; continue; }
              r18 = r20.steps;
            case 112:
              handler = 372;
              if (!(r18 == r11)) { block = 136; continue; }
              r20 = r17;
              r21 = r20.role;
              r20 = 0;
              if (!(r21 === r12)) { block = 133; continue; }
              r20 = r13;
            case 133:
              handler = 372;
              r18 = r20;
            case 136:
              handler = 372;
              r7 = r19 + r18;
              r18 = r17;
              r18 = r18.timing;
              if (!r18) { block = 238; continue; }
              r20 = r3;
              r18 = r17;
              r19 = r18.timing;
              r19 = r19.decodeMs;
              r3 = r20 + r19;
              r20 = r2;
              r19 = r18.timing;
              r19 = r19.outputTokens;
              r2 = r20 + r19;
              r18 = r18.timing;
              r18 = r18.ttftMs;
              if (!(r18 > r5)) { block = 238; continue; }
              r19 = r6;
              r18 = r17;
              r18 = r18.timing;
              r18 = r18.ttftMs;
              r6 = r19 + r18;
              r18 = r4;
              r4 = r18 + r13;
            case 238:
              handler = 372;
              r18 = r17;
              r18 = r18.usage;
              if (!r18) { block = 367; continue; }
              r0 = true;
              r20 = r9.uncachedInputTokens;
              r18 = r17;
              r19 = r18.usage;
              r19 = r19.uncachedInputTokens;
              r19 = r20 + r19;
              r9.uncachedInputTokens = r19;
              r20 = r9.outputTokens;
              r19 = r18.usage;
              r19 = r19.outputTokens;
              r19 = r20 + r19;
              r9.outputTokens = r19;
              r20 = r9.cacheReadTokens;
              r19 = r18.usage;
              r19 = r19.cacheReadTokens;
              r19 = r20 + r19;
              r9.cacheReadTokens = r19;
              r19 = r9.cacheWriteTokens;
              r18 = r18.usage;
              r18 = r18.cacheWriteTokens;
              r18 = r19 + r18;
              r9.cacheWriteTokens = r18;
            case 367:
              handler = 372;
              block = 49; continue;
            case 372:
              handler = -1;
              r1 = caught;
              H.close(r10, true);
              throw r1;
            case 379:
              handler = -1;
              r1 = r0;
              if (r1) { block = 396; continue; }
              r1 = r3;
              if (!(r1 === r5)) { block = 396; continue; }
              r1 = {};
              return r1;
            case 396:
              handler = -1;
              if (r0) { block = 403; continue; }
              r1 = {};
              block = 416; continue;
            case 403:
              handler = -1;
              r0 = {tokenUsage: null};
              r0.tokenUsage = r9;
              r1 = r0;
            case 416:
              handler = -1;
              r0 = {};
              r23 = r0;
              r22 = r1;
              r1 = H.spread(r23, r22);
              r1 = {turns: null, steps: null, llmMs: 0, toolMs: 0, ttftMs: null, ttftSteps: null, decodeMs: null, decodeTokens: null};
              r1.turns = r8;
              r1.steps = r7;
              r7 = r4;
              r5 = 0;
              if (!(r5 < r7)) { block = 483; continue; }
              r7 = globalThis;
              r8 = H.globalValue("Math");
              r7 = r8.round;
              r9 = r6;
              r6 = r4;
              r6 = r9 / r6;
              r5 = Reflect.apply(r7, r8, [r6]);
            case 483:
              handler = -1;
              r1.ttftMs = r5;
              r1.ttftSteps = r4;
              r1.decodeMs = r3;
              r1.decodeTokens = r2;
              H.own(r0, "sessionStats", r1);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F29792
  function make29792(env) {
    return H.capture(function fn29792(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_messageContextCost = value4.messageContextCost;
      const get_attachments = arg2.attachments;
      const value5 = get_messageContextCost(arg2, get_attachments);
      return arg1 + value5;
    }, env);
  }

  return make2945(void 0);
};
