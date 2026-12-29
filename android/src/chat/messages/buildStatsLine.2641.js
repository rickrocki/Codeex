// Metro 2641 · buildStatsLine
module.exports = function(H) {
  // F2642
  function make2642(env) {
    return H.capture(function module2641(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildStatsLine = make17766(scope);
      exports.formatDuration = make17765(scope);
      exports.formatMessageClock = make17767(scope);
      exports.sourceStatsText = void 0;
      const fn_sourceStatsText = make17768(scope);
      scope[2] = fn_sourceStatsText;
      exports.sourceStatsText = fn_sourceStatsText;
      scope[3] = 2000;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[4] = value3;
      const global_WeakMap = H.globalValue("WeakMap");
      const value4 = Reflect.construct(global_WeakMap, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[5] = value5;
      scope[6] = 1;
      return void 0;
    }, env);
  }

  // F17765 · formatDuration
  function make17765(env) {
    return H.capture(function formatDuration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[1];
      r3 = void 0;
      if (!(!(r6 === r3))) {
        r4 = env;
        r6 = r4[2];
      }
      r10 = arg1;
      r4 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r9 = H.globalValue("Math");
      r5 = r9.floor;
      r0 = 1000;
      r0 = r10 / r0;
      r5 = Reflect.apply(r5, r9, [r0]);
      r2 = 0;
      r5 = Reflect.apply(r7, r8, [r2, r5]);
      r8 = H.globalValue("Math");
      r7 = r8.floor;
      r0 = 60;
      r1 = r5 / r0;
      r7 = Reflect.apply(r7, r8, [r1]);
      r0 = r5 % r0;
      if (!(r7 > r2)) {
        r8 = {seconds: null};
        r8.seconds = r0;
        r5 = "chat.stats.durationSeconds";
        r5 = Reflect.apply(r6, r3, [r5, r8]);
        return r5;
      }
      r5 = {minutes: null, seconds: null};
      r5.minutes = r7;
      r4 = H.globalValue("String");
      r8 = Reflect.apply(r4, r3, [r0]);
      r7 = r8.padStart;
      r4 = "0";
      r0 = 2;
      r4 = Reflect.apply(r7, r8, [r0, r4]);
      r5.seconds = r4;
      r4 = "chat.stats.durationMinutes";
      r4 = Reflect.apply(r6, r3, [r4, r5]);
      return r4;
    }, env);
  }

  // F17766 · buildStatsLine
  function make17766(env) {
    return H.capture(function buildStatsLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arguments[2];
            r3 = void 0;
            if (!(r9 === r3)) { block = 16; continue; }
            r9 = r6[2];
          case 16:
            r12 = arg1;
            r8 = [];
            r5 = r12.steps;
            r2 = 0;
            if (!(r5 > r2)) { block = 925; continue; }
            r7 = r8.push;
            r10 = {turns: null, steps: null};
            r5 = r12.turns;
            r10.turns = r5;
            r5 = r12.steps;
            r10.steps = r5;
            r5 = "chat.stats.turnSteps";
            r5 = Reflect.apply(r9, r3, [r5, r10]);
            r5 = Reflect.apply(r7, r8, [r5]);
            r11 = [];
            r5 = r12.llmMs;
            if (!(r5 > r2)) { block = 304; continue; }
            r7 = r11.push;
            r17 = r12.llmMs;
            r15 = r9;
            if (!(r9 === r3)) { block = 123; continue; }
            r15 = r6[2];
          case 123:
            r5 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r16 = H.globalValue("Math");
            r10 = r16.floor;
            r0 = 1000;
            r0 = r17 / r0;
            r10 = Reflect.apply(r10, r16, [r0]);
            r13 = Reflect.apply(r13, r14, [r2, r10]);
            r14 = H.globalValue("Math");
            r10 = r14.floor;
            r0 = 60;
            r1 = r13 / r0;
            r10 = Reflect.apply(r10, r14, [r1]);
            r0 = r13 % r0;
            if (r10 > r2) { block = 221; continue; }
            r14 = {seconds: null};
            r14.seconds = r0;
            r13 = "chat.stats.durationSeconds";
            r13 = Reflect.apply(r15, r3, [r13, r14]);
            block = 277; continue;
          case 221:
            r14 = {minutes: null, seconds: null};
            r14.minutes = r10;
            r10 = H.globalValue("String");
            r17 = Reflect.apply(r10, r3, [r0]);
            r16 = r17.padStart;
            r10 = "0";
            r0 = 2;
            r10 = Reflect.apply(r16, r17, [r0, r10]);
            r14.seconds = r10;
            r10 = "chat.stats.durationMinutes";
            r13 = Reflect.apply(r15, r3, [r10, r14]);
          case 277:
            r5 = H.globalValue("HermesInternal");
            r10 = r5.concat;
            r5 = "LLM ";
            r5 = Reflect.apply(r10, r5, [r13]);
            r5 = Reflect.apply(r7, r11, [r5]);
          case 304:
            r5 = r12.toolMs;
            if (!(r5 > r2)) { block = 518; continue; }
            r7 = r11.push;
            r17 = r12.toolMs;
            r14 = r9;
            if (!(r9 === r3)) { block = 339; continue; }
            r14 = r6[2];
          case 339:
            r10 = globalThis;
            r15 = H.globalValue("Math");
            r13 = r15.max;
            r16 = H.globalValue("Math");
            r5 = r16.floor;
            r0 = 1000;
            r0 = r17 / r0;
            r5 = Reflect.apply(r5, r16, [r0]);
            r5 = Reflect.apply(r13, r15, [r2, r5]);
            r15 = H.globalValue("Math");
            r13 = r15.floor;
            r0 = 60;
            r1 = r5 / r0;
            r15 = Reflect.apply(r13, r15, [r1]);
            r0 = r5 % r0;
            if (r15 > r2) { block = 437; continue; }
            r13 = {seconds: null};
            r13.seconds = r0;
            r5 = "chat.stats.durationSeconds";
            r5 = Reflect.apply(r14, r3, [r5, r13]);
            block = 493; continue;
          case 437:
            r13 = {minutes: null, seconds: null};
            r13.minutes = r15;
            r10 = H.globalValue("String");
            r16 = Reflect.apply(r10, r3, [r0]);
            r15 = r16.padStart;
            r10 = "0";
            r0 = 2;
            r10 = Reflect.apply(r15, r16, [r0, r10]);
            r13.seconds = r10;
            r10 = "chat.stats.durationMinutes";
            r5 = Reflect.apply(r14, r3, [r10, r13]);
          case 493:
            r10 = {duration: null};
            r10.duration = r5;
            r5 = "chat.stats.toolTime";
            r5 = Reflect.apply(r9, r3, [r5, r10]);
            r5 = Reflect.apply(r7, r11, [r5]);
          case 518:
            r5 = r11.length;
            if (!(r5 > r2)) { block = 551; continue; }
            r7 = r8.push;
            r10 = r11.join;
            r5 = " · ";
            r5 = Reflect.apply(r10, r11, [r5]);
            r5 = Reflect.apply(r7, r8, [r5]);
          case 551:
            r11 = [];
            r5 = r12.ttftSteps;
            if (!(r5 > r2)) { block = 779; continue; }
            r7 = r11.push;
            r10 = r12.ttftMs;
            r5 = r12.ttftSteps;
            r17 = r10 / r5;
            r14 = r9;
            if (!(r14 === r3)) { block = 600; continue; }
            r14 = r6[2];
          case 600:
            r10 = globalThis;
            r15 = H.globalValue("Math");
            r13 = r15.max;
            r16 = H.globalValue("Math");
            r5 = r16.floor;
            r0 = 1000;
            r0 = r17 / r0;
            r5 = Reflect.apply(r5, r16, [r0]);
            r5 = Reflect.apply(r13, r15, [r2, r5]);
            r15 = H.globalValue("Math");
            r13 = r15.floor;
            r0 = 60;
            r1 = r5 / r0;
            r15 = Reflect.apply(r13, r15, [r1]);
            r0 = r5 % r0;
            if (r15 > r2) { block = 698; continue; }
            r13 = {seconds: null};
            r13.seconds = r0;
            r5 = "chat.stats.durationSeconds";
            r5 = Reflect.apply(r14, r3, [r5, r13]);
            block = 754; continue;
          case 698:
            r13 = {minutes: null, seconds: null};
            r13.minutes = r15;
            r10 = H.globalValue("String");
            r16 = Reflect.apply(r10, r3, [r0]);
            r15 = r16.padStart;
            r10 = "0";
            r0 = 2;
            r10 = Reflect.apply(r15, r16, [r0, r10]);
            r13.seconds = r10;
            r10 = "chat.stats.durationMinutes";
            r5 = Reflect.apply(r14, r3, [r10, r13]);
          case 754:
            r10 = {duration: null};
            r10.duration = r5;
            r5 = "chat.stats.ttftAvg";
            r5 = Reflect.apply(r9, r3, [r5, r10]);
            r5 = Reflect.apply(r7, r11, [r5]);
          case 779:
            r5 = r12.decodeMs;
            if (!(r5 > r2)) { block = 892; continue; }
            r5 = r12.decodeTokens;
            if (!(r5 > r2)) { block = 892; continue; }
            r7 = r11.push;
            r10 = r6[0];
            r5 = r6[1];
            r5 = r5[3];
            r5 = Reflect.apply(r10, r3, [r5]);
            r5 = r5.formatTokensPerSecond;
            r10 = r12.decodeTokens;
            r12 = r12.decodeMs;
            r0 = 1000;
            r0 = r12 / r0;
            r0 = r10 / r0;
            r13 = Reflect.apply(r5, r3, [r0]);
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r12 = r5.concat;
            r10 = " tok/s";
            r5 = "";
            r5 = Reflect.apply(r12, r5, [r13, r10]);
            r5 = Reflect.apply(r7, r11, [r5]);
          case 892:
            r5 = r11.length;
            if (!(r5 > r2)) { block = 925; continue; }
            r7 = r8.push;
            r10 = r11.join;
            r5 = " · ";
            r5 = Reflect.apply(r10, r11, [r5]);
            r5 = Reflect.apply(r7, r8, [r5]);
          case 925:
            r5 = arg2;
            if (!r5) { block = 1135; continue; }
            r11 = r6[0];
            r10 = r6[1];
            r6 = r10[3];
            r6 = Reflect.apply(r11, r3, [r6]);
            r6 = r6.billedInputTokens;
            r6 = Reflect.apply(r6, r3, [r5]);
            if (r6 > r2) { block = 979; continue; }
            r6 = r5.outputTokens;
            if (!(r6 > r2)) { block = 1135; continue; }
          case 979:
            r6 = r10[3];
            r6 = Reflect.apply(r11, r3, [r6]);
            r6 = r6.cacheHitPercent;
            r6 = Reflect.apply(r6, r3, [r5]);
            r4 = null;
            if (r6 === r4) { block = 1035; continue; }
            r7 = r8.push;
            r12 = {percent: null};
            r12.percent = r6;
            r6 = "chat.stats.cacheHit";
            r6 = Reflect.apply(r9, r3, [r6, r12]);
            r6 = Reflect.apply(r7, r8, [r6]);
          case 1035:
            r6 = r8.push;
            r7 = {input: null, output: null};
            r12 = r10[4];
            r12 = Reflect.apply(r11, r3, [r12]);
            r13 = r12.formatTokens;
            r12 = r10[3];
            r12 = Reflect.apply(r11, r3, [r12]);
            r12 = r12.billedInputTokens;
            r12 = Reflect.apply(r12, r3, [r5]);
            r12 = Reflect.apply(r13, r3, [r12]);
            r7.input = r12;
            r10 = r10[4];
            r10 = Reflect.apply(r11, r3, [r10]);
            r10 = r10.formatTokens;
            r5 = r5.outputTokens;
            r5 = Reflect.apply(r10, r3, [r5]);
            r7.output = r5;
            r5 = "chat.stats.tokens";
            r5 = Reflect.apply(r9, r3, [r5, r7]);
            r5 = Reflect.apply(r6, r8, [r5]);
          case 1135:
            r5 = r8.length;
            r3 = r5 > r2;
            r5 = null;
            if (!r3) { block = 1165; continue; }
            r7 = r8.join;
            r6 = " | ";
            r5 = Reflect.apply(r7, r8, [r6]);
          case 1165:
            return r5;
        }
      }
    }, env);
  }

  // F17767 · formatMessageClock
  function make17767(env) {
    return H.capture(function formatMessageClock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r7 = arguments[1];
            r3 = void 0;
            if (!(r7 === r3)) { block = 16; continue; }
            r7 = r11[2];
          case 16:
            r9 = globalThis;
            r5 = H.globalValue("Date");
            r6 = void 0;
            r23 = r6;
            r5 = Reflect.construct(r5, []);
            r16 = H.isObject(r5) ? r5 : r6;
            r5 = r16.getFullYear;
            r22 = Reflect.apply(r5, r16, []);
            r5 = r16.getMonth;
            r5 = Reflect.apply(r5, r16, []);
            r1 = 1;
            r20 = r5 + r1;
            r5 = r16.getDate;
            r18 = Reflect.apply(r5, r16, []);
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r5 = "-";
            r6 = "";
            r23 = r6;
            r21 = r5;
            r19 = r5;
            r10 = Reflect.apply(r8, r23, [r22, r21, r20, r19, r18]);
            r12 = r11[5];
            r5 = r12.get;
            r8 = Reflect.apply(r5, r12, [r7]);
            r14 = r7;
            if (!(r8 === r3)) { block = 157; continue; }
            r5 = r11[6];
            r5 = H.numeric(r5);
            r7 = H.inc(r5);
            r11[6] = r7;
            r7 = r12.set;
            r7 = Reflect.apply(r7, r12, [r14, r5]);
            r8 = r5;
          case 157:
            r17 = arg1;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "|";
            r23 = r6;
            r22 = r17;
            r21 = r5;
            r20 = r10;
            r19 = r5;
            r18 = r8;
            r8 = Reflect.apply(r7, r23, [r22, r21, r20, r19, r18]);
            r7 = r11[4];
            r5 = r7.get;
            r5 = Reflect.apply(r5, r7, [r8]);
            if (!(r5 === r3)) { block = 688; continue; }
            r10 = H.globalValue("Date");
            r12 = void 0;
            r23 = r12;
            r22 = r17;
            r10 = Reflect.construct(r10, [r22]);
            r15 = H.globalValue("Number");
            r13 = r15.isFinite;
            r13 = Reflect.apply(r13, r15, [r17]);
            if (!r13) { block = 686; continue; }
            r15 = H.isObject(r10) ? r10 : r12;
            r13 = H.globalValue("Number");
            r12 = r13.isNaN;
            r10 = r15.getTime;
            r10 = Reflect.apply(r10, r15, []);
            r10 = Reflect.apply(r12, r13, [r10]);
            if (r10) { block = 686; continue; }
            r10 = r15.getHours;
            r12 = Reflect.apply(r10, r15, []);
            r10 = H.globalValue("String");
            r12 = Reflect.apply(r10, r3, [r12]);
            r10 = r12.padStart;
            r17 = "0";
            r0 = 2;
            r13 = Reflect.apply(r10, r12, [r0, r17]);
            r10 = r15.getMinutes;
            r12 = Reflect.apply(r10, r15, []);
            r10 = H.globalValue("String");
            r12 = Reflect.apply(r10, r3, [r12]);
            r10 = r12.padStart;
            r12 = Reflect.apply(r10, r12, [r0, r17]);
            r9 = H.globalValue("HermesInternal");
            r10 = r9.concat;
            r9 = ":";
            r10 = Reflect.apply(r10, r6, [r13, r9, r12]);
            r9 = r15.getFullYear;
            r12 = Reflect.apply(r9, r15, []);
            r9 = r16.getFullYear;
            r9 = Reflect.apply(r9, r16, []);
            r2 = r12 === r9;
            if (!r2) { block = 447; continue; }
            r9 = r15.getMonth;
            r12 = Reflect.apply(r9, r15, []);
            r9 = r16.getMonth;
            r9 = Reflect.apply(r9, r16, []);
            r2 = r12 === r9;
          case 447:
            if (!r2) { block = 474; continue; }
            r9 = r15.getDate;
            r12 = Reflect.apply(r9, r15, []);
            r9 = r16.getDate;
            r9 = Reflect.apply(r9, r16, []);
            r2 = r12 === r9;
          case 474:
            r9 = r10;
            if (r2) { block = 606; continue; }
            r13 = {month: null, day: null, clock: null};
            r12 = r15.getMonth;
            r12 = Reflect.apply(r12, r15, []);
            r12 = r12 + r1;
            r13.month = r12;
            r12 = r15.getDate;
            r12 = Reflect.apply(r12, r15, []);
            r13.day = r12;
            r13.clock = r10;
            r10 = r15.getFullYear;
            r12 = Reflect.apply(r10, r15, []);
            r10 = r16.getFullYear;
            r10 = Reflect.apply(r10, r16, []);
            if (r12 === r10) { block = 593; continue; }
            r12 = {};
            r22 = r12;
            r21 = r13;
            r10 = H.spread(r22, r21);
            r10 = r15.getFullYear;
            r10 = Reflect.apply(r10, r15, []);
            H.own(r12, "year", r10);
            r10 = "chat.time.otherYear";
            r10 = Reflect.apply(r14, r3, [r10, r12]);
            block = 603; continue;
          case 593:
            r12 = "chat.time.todayClock";
            r10 = Reflect.apply(r14, r3, [r12, r13]);
          case 603:
            r9 = r10;
          case 606:
            r10 = r7.set;
            r10 = Reflect.apply(r10, r7, [r8, r9]);
            r10 = r7.size;
            r2 = r11[3];
            if (!(r10 > r2)) { block = 684; continue; }
          case 630:
            r10 = r11[4];
            r12 = r10.keys;
            r13 = Reflect.apply(r12, r10, []);
            r12 = r13.next;
            r12 = Reflect.apply(r12, r13, []);
            r13 = r12.value;
            if (r13 === r3) { block = 684; continue; }
            r12 = r10.delete;
            r12 = Reflect.apply(r12, r10, [r13]);
            r10 = r10.size;
            r2 = r11[3];
            if (r10 > r2) { block = 630; continue; }
          case 684:
            return r9;
          case 686:
            return r6;
          case 688:
            r6 = r7.delete;
            r6 = Reflect.apply(r6, r7, [r8]);
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r8, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F17768 · sourceStatsText
  function make17768(env) {
    return H.capture(function sourceStatsText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make2642(void 0);
};
