// Metro 2621 · buildComposerStatsGroups
module.exports = function(H) {
  // F2622
  function make2622(env) {
    return H.capture(function module2621(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make17665(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "billedInputTokens", value2]);
      exports.buildComposerStatsGroups = make17664(scope);
      exports.buildComposerStatsLine = make17663(scope);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make17666(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "cacheHitPercent", value3]);
      exports.contextOccupancy = make17662(void 0);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make17667(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "formatTokensPerSecond", value4]);
      scope[2] = make17668(scope);
      return void 0;
    }, env);
  }

  // F17662 · contextOccupancy
  function make17662(env) {
    return H.capture(function contextOccupancy(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg1;
      r3 = null;
      if (!(r5)) {
        return r3;
      }
      r6 = r5.projectedTokens;
      if (!(!(r6 == r3))) {
        r6 = r5.pressureTokens;
      }
      r2 = void 0;
      if (!(r6 === r2)) {
        r4 = r5.contextWindow;
        if (!(r4 === r2)) {
          r4 = r5.contextWindow;
          r0 = 0;
          if (!(r4 <= r0)) {
            r4 = {percent: null, usedTokens: null, contextWindow: null};
            r7 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r10 = H.globalValue("Math");
            r7 = r10.round;
            r11 = r5.contextWindow;
            r11 = r6 / r11;
            r0 = 100;
            r1 = r11 * r0;
            r7 = Reflect.apply(r7, r10, [r1]);
            r7 = Reflect.apply(r8, r9, [r0, r7]);
            r4.percent = r7;
            r4.usedTokens = r6;
            r5 = r5.contextWindow;
            r4.contextWindow = r5;
            return r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F17663 · buildComposerStatsLine
  function make17663(env) {
    return H.capture(function buildComposerStatsLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r7 = arguments[1];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = r3[2];
      }
      r4 = arg1;
      if (!(r4)) {
        r2 = null;
        return r2;
      }
      r6 = [];
      r10 = r4.sessionStats;
      if (r10) {
        r5 = r10.steps;
        r0 = 0;
        if (!(!(r5 > r0))) {
          r8 = r6.push;
          r9 = {turns: null, steps: null};
          r5 = r10.turns;
          r9.turns = r5;
          r5 = r10.steps;
          r9.steps = r5;
          r5 = "chat.stats.turnSteps";
          r5 = Reflect.apply(r7, r1, [r5, r9]);
          r5 = Reflect.apply(r8, r6, [r5]);
        }
      }
      if (r10) {
        r5 = r10.decodeMs;
        r0 = 0;
        if (!(!(r5 > r0))) {
          r5 = r10.decodeTokens;
          if (!(!(r5 > r0))) {
            r8 = r6.push;
            r9 = r3[0];
            r5 = r3[1];
            r5 = r5[0];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.formatTokensPerSecond;
            r9 = r10.decodeTokens;
            r10 = r10.decodeMs;
            r0 = 1000;
            r0 = r10 / r0;
            r0 = r9 / r0;
            r11 = Reflect.apply(r5, r1, [r0]);
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r10 = r5.concat;
            r9 = " tok/s";
            r5 = "";
            r5 = Reflect.apply(r10, r5, [r11, r9]);
            r5 = Reflect.apply(r8, r6, [r5]);
          }
        }
      }
      r4 = r4.tokenUsage;
      if (r4) {
        r5 = r3[0];
        r3 = r3[1];
        r8 = r3[0];
        r8 = Reflect.apply(r5, r1, [r8]);
        r8 = r8.billedInputTokens;
        r9 = Reflect.apply(r8, r1, [r4]);
        r8 = r4.outputTokens;
        r11 = r9 + r8;
        r0 = 0;
        if (!(!(r11 > r0))) {
          r9 = r6.push;
          r10 = {tokens: null};
          r8 = r3[4];
          r8 = Reflect.apply(r5, r1, [r8]);
          r8 = r8.formatTokens;
          r8 = Reflect.apply(r8, r1, [r11]);
          r10.tokens = r8;
          r8 = "chat.stats.usageTokens";
          r8 = Reflect.apply(r7, r1, [r8, r10]);
          r8 = Reflect.apply(r9, r6, [r8]);
        }
        r3 = r3[0];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.cacheHitPercent;
        r3 = Reflect.apply(r3, r1, [r4]);
        r2 = null;
        if (!(r3 === r2)) {
          r4 = r6.push;
          r5 = {percent: null};
          r5.percent = r3;
          r3 = "chat.stats.cacheHit";
          r3 = Reflect.apply(r7, r1, [r3, r5]);
          r3 = Reflect.apply(r4, r6, [r3]);
        }
      }
      r3 = r6.length;
      r0 = 0;
      r1 = r3 > r0;
      r3 = null;
      if (r1) {
        r5 = r6.join;
        r4 = " · ";
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F17664 · buildComposerStatsGroups
  function make17664(env) {
    return H.capture(function buildComposerStatsGroups(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r7 = arguments[1];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = r4[2];
      }
      r5 = arg1;
      r3 = [];
      if (!(r5)) {
        return r3;
      }
      r11 = [];
      r10 = r5.sessionStats;
      if (r10) {
        r6 = r10.steps;
        r0 = 0;
        if (!(!(r6 > r0))) {
          r8 = r11.push;
          r9 = {turns: null, steps: null};
          r6 = r10.turns;
          r9.turns = r6;
          r6 = r10.steps;
          r9.steps = r6;
          r6 = "chat.stats.turnSteps";
          r6 = Reflect.apply(r7, r1, [r6, r9]);
          r6 = Reflect.apply(r8, r11, [r6]);
        }
      }
      if (r10) {
        r6 = r10.decodeMs;
        r0 = 0;
        if (!(!(r6 > r0))) {
          r6 = r10.decodeTokens;
          if (!(!(r6 > r0))) {
            r8 = r11.push;
            r9 = r4[0];
            r6 = r4[1];
            r6 = r6[0];
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.formatTokensPerSecond;
            r9 = r10.decodeTokens;
            r10 = r10.decodeMs;
            r0 = 1000;
            r0 = r10 / r0;
            r0 = r9 / r0;
            r12 = Reflect.apply(r6, r1, [r0]);
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r9 = " tok/s";
            r6 = "";
            r6 = Reflect.apply(r10, r6, [r12, r9]);
            r6 = Reflect.apply(r8, r11, [r6]);
          }
        }
      }
      r6 = r11.length;
      r0 = 0;
      if (!(!(r6 > r0))) {
        r8 = r3.push;
        r6 = {key: "perf", text: null};
        r10 = r11.join;
        r9 = " · ";
        r9 = Reflect.apply(r10, r11, [r9]);
        r6.text = r9;
        r6 = Reflect.apply(r8, r3, [r6]);
      }
      r5 = r5.tokenUsage;
      if (r5) {
        r8 = [];
        r6 = r4[0];
        r4 = r4[1];
        r9 = r4[0];
        r9 = Reflect.apply(r6, r1, [r9]);
        r9 = r9.billedInputTokens;
        r10 = Reflect.apply(r9, r1, [r5]);
        r9 = r5.outputTokens;
        r11 = r10 + r9;
        if (!(!(r11 > r0))) {
          r10 = r8.push;
          r9 = r4[4];
          r9 = Reflect.apply(r6, r1, [r9]);
          r9 = r9.formatTokens;
          r13 = Reflect.apply(r9, r1, [r11]);
          r9 = globalThis;
          r9 = H.globalValue("HermesInternal");
          r12 = r9.concat;
          r11 = " tok";
          r9 = "";
          r9 = Reflect.apply(r12, r9, [r13, r11]);
          r9 = Reflect.apply(r10, r8, [r9]);
        }
        r4 = r4[0];
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r4.cacheHitPercent;
        r4 = Reflect.apply(r4, r1, [r5]);
        r2 = null;
        if (!(r4 === r2)) {
          r5 = r8.push;
          r6 = {percent: null};
          r6.percent = r4;
          r4 = "chat.stats.cacheHit";
          r4 = Reflect.apply(r7, r1, [r4, r6]);
          r4 = Reflect.apply(r5, r8, [r4]);
        }
        r4 = r8.length;
        if (!(!(r4 > r0))) {
          r5 = r3.push;
          r4 = {key: "usage", text: null};
          r7 = r8.join;
          r6 = " · ";
          r6 = Reflect.apply(r7, r8, [r6]);
          r4.text = r6;
          r4 = Reflect.apply(r5, r3, [r4]);
        }
      }
      return r3;
    }, env);
  }

  // F17665 · get
  function make17665(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.billedInputTokens;
    }, env);
  }

  // F17666 · get
  function make17666(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.cacheHitPercent;
    }, env);
  }

  // F17667 · get
  function make17667(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.formatTokensPerSecond;
    }, env);
  }

  // F17668 · sourceStatsText
  function make17668(env) {
    return H.capture(function sourceStatsText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[2];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[3];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make2622(void 0);
};
