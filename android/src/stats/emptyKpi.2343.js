// Metro 2343 · emptyKpi
module.exports = function(H) {
  // F2344
  function make2344(env) {
    return H.capture(function module2343(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make16314(void 0);
      const fn_emptyKpi = make16315(void 0);
      scope[1] = fn_emptyKpi;
      scope[2] = make16316(void 0);
      scope[3] = make16317(scope);
      scope[4] = make16318(void 0);
      scope[5] = make16319(scope);
      scope[6] = make16320(scope);
      scope[7] = make16321(scope);
      scope[8] = make16322(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.emptyKpi = fn_emptyKpi;
      exports.mergeOverviews = make16323(scope);
      return void 0;
    }, env);
  }

  // F16314 · num
  function make16314(env) {
    return H.capture(function num(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r3 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = 0;
        if (r4) {
          r1 = r3 > r0;
          r2 = 0;
          if (r1) {
            r2 = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F16315 · emptyKpi
  function make16315(env) {
    return H.capture(function emptyKpi() {
      return {sessions: 0, uncachedInputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 0, turns: 0, steps: 0, llmMs: 0, toolMs: 0, activeMs: 0, days: 0};
    }, env);
  }

  // F16316 · addKpi
  function make16316(env) {
    return H.capture(function addKpi(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg2;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r3 = arg1;
          r4 = r3.sessions;
          r6 = r5.sessions;
          r0 = 0;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.sessions = r2;
          r4 = r3.uncachedInputTokens;
          r6 = r5.uncachedInputTokens;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.uncachedInputTokens = r2;
          r4 = r3.cacheReadTokens;
          r6 = r5.cacheReadTokens;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.cacheReadTokens = r2;
          r4 = r3.cacheWriteTokens;
          r6 = r5.cacheWriteTokens;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.cacheWriteTokens = r2;
          r4 = r3.outputTokens;
          r6 = r5.outputTokens;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.outputTokens = r2;
          r4 = r3.turns;
          r6 = r5.turns;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.turns = r2;
          r4 = r3.steps;
          r6 = r5.steps;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.steps = r2;
          r4 = r3.llmMs;
          r6 = r5.llmMs;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.llmMs = r2;
          r4 = r3.toolMs;
          r6 = r5.toolMs;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          r2 = r4 + r2;
          r3.toolMs = r2;
          r4 = r3.activeMs;
          r6 = r5.activeMs;
          r2 = 0;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r2 = 0;
            if (r7) {
              r1 = r6 > r0;
              r2 = 0;
              if (r1) {
                r2 = r6;
              }
            }
          }
          if (!(r2)) {
            r7 = r5.llmMs;
            r6 = 0;
            if (!(!(typeof r7 === "number"))) {
              r8 = globalThis;
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r8 = Reflect.apply(r8, r9, [r7]);
              r6 = 0;
              if (r8) {
                r1 = r7 > r0;
                r6 = 0;
                if (r1) {
                  r6 = r7;
                }
              }
            }
            r7 = r5.toolMs;
            r5 = 0;
            if (!(!(typeof r7 === "number"))) {
              r8 = globalThis;
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r8 = Reflect.apply(r8, r9, [r7]);
              r5 = 0;
              if (r8) {
                r1 = r7 > r0;
                r5 = 0;
                if (r1) {
                  r5 = r7;
                }
              }
            }
            r2 = r6 + r5;
          }
          r2 = r4 + r2;
          r3.activeMs = r2;
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F16317 · mergeDays
  function make16317(env) {
    return H.capture(function mergeDays(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r20 = r2;
              r1 = Reflect.construct(r1, []);
              r2 = H.isObject(r1) ? r1 : r2;
              r5 = arg1;
              r3 = H.begin(r5);
              r4 = null;
              r1 = "";
            case 44:
              handler = -1;
              r10 = r5;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r0) { block = 433; continue; }
              handler = 426;
              r8 = r10;
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r10 = r10.days;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 95; continue; }
              r12 = [];
              block = 104; continue;
            case 95:
              handler = 426;
              r10 = r8;
              r12 = r10.days;
            case 104:
              handler = 426;
              r10 = r12;
              r11 = H.begin(r10);
            case 110:
              handler = 426;
              r12 = r10;
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r13 = r11;
              if (r13 === r0) { block = 421; continue; }
              handler = 414;
              r7 = r12;
              if (!r12) { block = 409; continue; }
              r12 = r7;
              r12 = r12.day;
              if (!(typeof r12 === "string")) { block = 409; continue; }
              r12 = r7;
              r12 = r12.day;
              if (r12 === r1) { block = 409; continue; }
              r13 = r2.get;
              r12 = r7;
              r12 = r12.day;
              r14 = Reflect.apply(r13, r2, [r12]);
              if (!(r14 == r4)) { block = 218; continue; }
              r12 = {day: null, uncachedInputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 0, requests: 0, turns: 0};
              r13 = r7;
              r13 = r13.day;
              r12.day = r13;
              r14 = r12;
            case 218:
              handler = 414;
              r15 = r14.uncachedInputTokens;
              r16 = r9[0];
              r12 = r7;
              r13 = r12.uncachedInputTokens;
              r13 = Reflect.apply(r16, r0, [r13]);
              r13 = r15 + r13;
              r14.uncachedInputTokens = r13;
              r15 = r14.cacheReadTokens;
              r13 = r12.cacheReadTokens;
              r13 = Reflect.apply(r16, r0, [r13]);
              r13 = r15 + r13;
              r14.cacheReadTokens = r13;
              r15 = r14.cacheWriteTokens;
              r13 = r12.cacheWriteTokens;
              r13 = Reflect.apply(r16, r0, [r13]);
              r13 = r15 + r13;
              r14.cacheWriteTokens = r13;
              r15 = r14.outputTokens;
              r13 = r12.outputTokens;
              r13 = Reflect.apply(r16, r0, [r13]);
              r13 = r15 + r13;
              r14.outputTokens = r13;
              r15 = r14.requests;
              r13 = r12.requests;
              r13 = Reflect.apply(r16, r0, [r13]);
              r13 = r15 + r13;
              r14.requests = r13;
              r15 = r14.turns;
              r13 = r12.turns;
              r13 = Reflect.apply(r16, r0, [r13]);
              r13 = r15 + r13;
              r14.turns = r13;
              r13 = r2.set;
              r12 = r12.day;
              r12 = Reflect.apply(r13, r2, [r12, r14]);
              block = 110; continue;
            case 409:
              handler = 414;
              block = 110; continue;
            case 414:
              handler = 426;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 421:
              handler = 426;
              block = 44; continue;
            case 426:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 433:
              handler = -1;
              r1 = r2.values;
              r18 = Reflect.apply(r1, r2, []);
              r2 = [];
              r17 = 0;
              r19 = r2;
              r1 = H.append(r19, r18, r17);
              r1 = r2.sort;
              r0 = make26837(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F16318 · clipDaysToWindow
  function make16318(env) {
    return H.capture(function clipDaysToWindow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg2;
      r3 = r6[0];
      r1 = null;
      r2 = r3 == r1;
      r1 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.range;
      }
      r3 = arg1;
      r4 = "all";
      if (!(r5 === r4)) {
        r5 = r6.reduce;
        r0 = 0;
        r4 = make26838(r1);
        r5 = Reflect.apply(r5, r6, [r4, r0]);
        r4 = r3;
        if (!(!(r5 > r0))) {
          r6 = r3.length;
          r4 = r3;
          if (!(!(r6 > r5))) {
            r6 = r3.slice;
            r5 = -r5;
            r4 = Reflect.apply(r6, r3, [r5]);
          }
        }
        return r4;
      }
      return r3;
    }, env);
  }

  // F16319 · mergeHeat
  function make16319(env) {
    return H.capture(function mergeHeat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r21 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r6 = arg1;
              r4 = H.begin(r6);
              r5 = null;
              r1 = "";
            case 44:
              handler = -1;
              r11 = r6;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r12 = r4;
              if (r12 === r0) { block = 247; continue; }
              handler = 240;
              r9 = r11;
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r11 = r11.heatmap;
              r11 = Reflect.apply(r12, r13, [r11]);
              if (r11) { block = 95; continue; }
              r13 = [];
              block = 104; continue;
            case 95:
              handler = 240;
              r11 = r9;
              r13 = r11.heatmap;
            case 104:
              handler = 240;
              r11 = r13;
              r12 = H.begin(r11);
            case 110:
              handler = 240;
              r13 = r11;
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r14 = r12;
              if (r14 === r0) { block = 235; continue; }
              handler = 228;
              r8 = r13;
              if (!r13) { block = 226; continue; }
              r13 = r8;
              r13 = r13.day;
              if (!(typeof r13 === "string")) { block = 226; continue; }
              r13 = r8;
              r13 = r13.day;
              if (r13 === r1) { block = 226; continue; }
              r15 = r3.set;
              r13 = r8;
              r14 = r13.day;
              r16 = r3.get;
              r13 = r13.day;
              r16 = Reflect.apply(r16, r3, [r13]);
              if (!(r16 == r5)) { block = 196; continue; }
              r16 = 0;
            case 196:
              handler = 228;
              r17 = r10[0];
              r13 = r8;
              r13 = r13.tokens;
              r13 = Reflect.apply(r17, r0, [r13]);
              r13 = r16 + r13;
              r13 = Reflect.apply(r15, r3, [r14, r13]);
              block = 110; continue;
            case 226:
              handler = 228;
              block = 110; continue;
            case 228:
              handler = 240;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 235:
              handler = 240;
              block = 44; continue;
            case 240:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 247:
              handler = -1;
              r1 = r3.entries;
              r19 = Reflect.apply(r1, r3, []);
              r3 = [];
              r20 = r3;
              r18 = 0;
              r1 = H.append(r20, r19, r18);
              r2 = r3.map;
              r1 = make26839(r0);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.sort;
              r0 = make26840(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F16320 · mergeSessions
  function make16320(env) {
    return H.capture(function mergeSessions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r9 = arg2;
              r8 = arg3;
              r1 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = [];
              r7 = arg1;
              r3 = H.begin(r7);
              r6 = null;
              r5 = "";
              r4 = globalThis;
              r2 = -1;
            case 41:
              handler = -1;
              r14 = r7;
              step = H.next(r3); if (step) { r15 = step.value; } else { r3 = r15 = void 0; };
              r14 = r3;
              if (r14 === r1) { block = 352; continue; }
              handler = 345;
              r12 = r15;
              r14 = r8.get;
              r14 = Reflect.apply(r14, r8, [r15]);
              if (!(r14 == r6)) { block = 78; continue; }
              r14 = r2;
            case 78:
              handler = 345;
              r11 = r9[r14];
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r12;
              r14 = r14.sessions;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 116; continue; }
              r16 = [];
              block = 125; continue;
            case 116:
              handler = 345;
              r14 = r12;
              r16 = r14.sessions;
            case 125:
              handler = 345;
              r14 = r16;
              r15 = H.begin(r14);
            case 131:
              handler = 345;
              r16 = r14;
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r17 = r15;
              if (r17 === r1) { block = 340; continue; }
              handler = 333;
              r10 = r16;
              if (!r16) { block = 328; continue; }
              r16 = r10;
              r16 = r16.sessionId;
              if (!(typeof r16 === "string")) { block = 328; continue; }
              r16 = r10;
              r16 = r16.sessionId;
              if (r16 === r5) { block = 328; continue; }
              r17 = r0.push;
              r16 = {};
              r18 = r10;
              r22 = r16;
              r21 = r18;
              r19 = H.spread(r22, r21);
              r19 = r13[0];
              r20 = r18.billedTokens;
              r20 = Reflect.apply(r19, r1, [r20]);
              H.own(r16, "billedTokens", r20);
              r20 = r18.turns;
              r20 = Reflect.apply(r19, r1, [r20]);
              H.own(r16, "turns", r20);
              r18 = r18.lastAt;
              r18 = Reflect.apply(r19, r1, [r18]);
              H.own(r16, "lastAt", r18);
              r19 = r11;
              r20 = r19 == r6;
              r18 = void 0;
              if (r20) { block = 280; continue; }
              r18 = r19.deviceId;
            case 280:
              handler = 333;
              if (r18) { block = 287; continue; }
              r18 = {};
              block = 308; continue;
            case 287:
              handler = 333;
              r19 = {deviceId: null};
              r20 = r11;
              r20 = r20.deviceId;
              r19.deviceId = r20;
              r18 = r19;
            case 308:
              handler = 333;
              r22 = r16;
              r21 = r18;
              r18 = H.spread(r22, r21);
              r16 = Reflect.apply(r17, r0, [r16]);
              block = 131; continue;
            case 328:
              handler = 333;
              block = 131; continue;
            case 333:
              handler = 345;
              r14 = caught;
              H.close(r15, true);
              throw r14;
            case 340:
              handler = 345;
              block = 41; continue;
            case 345:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 352:
              handler = -1;
              r2 = r0.sort;
              r1 = make26841(r1);
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F16321 · mergeModels
  function make16321(env) {
    return H.capture(function mergeModels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r19 = env;
              r0 = void 0;
              r1 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r32 = r3;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r3;
              r1 = false;
              r8 = arg1;
              r4 = H.begin(r8);
              r6 = "";
              r5 = "\u0000";
              r3 = null;
            case 68:
              handler = -1;
              r20 = r8;
              step = H.next(r4); if (step) { r20 = step.value; } else { r4 = r20 = void 0; };
              r21 = r4;
              if (r21 === r0) { block = 752; continue; }
              handler = 745;
              r18 = r20;
              r22 = H.globalValue("Array");
              r21 = r22.isArray;
              r20 = r20.models;
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 115; continue; }
              block = 68; continue;
            case 115:
              handler = 745;
              r1 = true;
              r20 = r18;
              r22 = r20.models;
              r20 = r22;
              r21 = H.begin(r20);
            case 132:
              handler = 745;
              r22 = r20;
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r23 = r21;
              if (r23 === r0) { block = 740; continue; }
              handler = 733;
              r17 = r22;
              if (!r22) { block = 728; continue; }
              r22 = r17;
              if (!(typeof r22 === "object")) { block = 728; continue; }
              r22 = r17;
              r23 = r22.provider;
              r22 = r6;
              if (!(typeof r23 === "string")) { block = 196; continue; }
              r23 = r17;
              r22 = r23.provider;
            case 196:
              handler = 733;
              r16 = r22;
              r22 = r17;
              r23 = r22.model;
              r22 = r6;
              if (!(typeof r23 === "string")) { block = 226; continue; }
              r23 = r17;
              r22 = r23.model;
            case 226:
              handler = 733;
              r15 = r22;
              r22 = r16;
              if (!r22) { block = 241; continue; }
              r22 = r15;
              if (r22) { block = 243; continue; }
            case 241:
              handler = 733;
              block = 132; continue;
            case 243:
              handler = 733;
              r24 = r16;
              r23 = r15;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r23 = Reflect.apply(r22, r6, [r24, r5, r23]);
              r14 = r23;
              r22 = r2.get;
              r24 = Reflect.apply(r22, r2, [r23]);
              if (!(r24 == r3)) { block = 311; continue; }
              r22 = {provider: null, model: null, uncachedInputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 0, billedTokens: 0, turns: 0, requests: 0, lastAt: 0};
              r23 = r16;
              r22.provider = r23;
              r23 = r15;
              r22.model = r23;
              r24 = r22;
            case 311:
              handler = 733;
              r13 = r24;
              r25 = r24.uncachedInputTokens;
              r28 = r19[0];
              r22 = r17;
              r23 = r22.uncachedInputTokens;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = r25 + r23;
              r24.uncachedInputTokens = r23;
              r25 = r24.cacheReadTokens;
              r23 = r22.cacheReadTokens;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = r25 + r23;
              r24.cacheReadTokens = r23;
              r25 = r24.cacheWriteTokens;
              r23 = r22.cacheWriteTokens;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = r25 + r23;
              r24.cacheWriteTokens = r23;
              r25 = r24.outputTokens;
              r23 = r22.outputTokens;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = r25 + r23;
              r24.outputTokens = r23;
              r25 = r24.billedTokens;
              r23 = r22.billedTokens;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = r25 + r23;
              r24.billedTokens = r23;
              r25 = r24.turns;
              r23 = r22.turns;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = r25 + r23;
              r24.turns = r23;
              r25 = r24.requests;
              r23 = r22.requests;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = r25 + r23;
              r24.requests = r23;
              r27 = H.globalValue("Math");
              r26 = r27.max;
              r25 = r24.lastAt;
              r23 = r22.lastAt;
              r23 = Reflect.apply(r28, r0, [r23]);
              r23 = Reflect.apply(r26, r27, [r25, r23]);
              r24.lastAt = r23;
              r23 = r22.providerName;
              r22 = r6;
              if (!(typeof r23 === "string")) { block = 576; continue; }
              r23 = r17;
              r22 = r23.providerName;
            case 576:
              handler = 733;
              r12 = r22;
              r22 = r17;
              r23 = r22.modelName;
              r22 = r6;
              if (!(typeof r23 === "string")) { block = 608; continue; }
              r23 = r17;
              r22 = r23.modelName;
            case 608:
              handler = 733;
              r11 = r22;
              r22 = r12;
              if (!r22) { block = 629; continue; }
              r23 = r13;
              r22 = r12;
              r23.providerName = r22;
            case 629:
              handler = 733;
              r22 = r11;
              if (!r22) { block = 647; continue; }
              r23 = r13;
              r22 = r11;
              r23.modelName = r22;
            case 647:
              handler = 733;
              r22 = r17;
              r23 = r22.vendor;
              r22 = r6;
              if (!(typeof r23 === "string")) { block = 676; continue; }
              r23 = r17;
              r22 = r23.vendor;
            case 676:
              handler = 733;
              r10 = r22;
              if (!r22) { block = 706; continue; }
              r22 = r13;
              r22 = r22.vendor;
              if (r22) { block = 706; continue; }
              r23 = r13;
              r22 = r10;
              r23.vendor = r22;
            case 706:
              handler = 733;
              r24 = r2.set;
              r23 = r14;
              r22 = r13;
              r22 = Reflect.apply(r24, r2, [r23, r22]);
              block = 132; continue;
            case 728:
              handler = 733;
              block = 132; continue;
            case 733:
              handler = 745;
              r20 = caught;
              H.close(r21, true);
              throw r20;
            case 740:
              handler = 745;
              block = 68; continue;
            case 745:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 752:
              handler = -1;
              if (r1) { block = 757; continue; }
              return r0;
            case 757:
              handler = -1;
              r1 = r2.values;
              r30 = Reflect.apply(r1, r2, []);
              r3 = [];
              r29 = 0;
              r31 = r3;
              r1 = H.append(r31, r30, r29);
              r2 = r3.filter;
              r1 = make26842(r0);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.sort;
              r0 = make26843(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F16322 · mergeVendors
  function make16322(env) {
    return H.capture(function mergeVendors(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = {};
              r5 = arg1;
              r4 = H.begin(r5);
              r2 = globalThis;
              r3 = "";
            case 24:
              handler = -1;
              r10 = r5;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r11 = r4;
              if (r11 === r0) { block = 343; continue; }
              handler = 336;
              r10 = r10.vendors;
              r9 = r10;
              if (!r10) { block = 331; continue; }
              r10 = r9;
              if (!(typeof r10 === "object")) { block = 331; continue; }
              r12 = H.globalValue("Object");
              r11 = r12.entries;
              r10 = r9;
              r12 = Reflect.apply(r11, r12, [r10]);
              r10 = r12;
              r11 = H.begin(r10);
            case 92:
              handler = 336;
              r12 = r10;
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r12 = r11;
              if (r12 === r0) { block = 326; continue; }
              handler = 319;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r0;
              r14 = void 0;
              if (r13) { block = 137; continue; }
              r14 = r16;
            case 137:
              handler = 319;
              r8 = r14;
              r14 = void 0;
              if (r13) { block = 170; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r0;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 170; continue; }
              r14 = r16;
              r13 = r15;
            case 170:
              handler = 319;
              r7 = r14;
              if (r13) { block = 179; continue; }
              H.close(r12, false);
            case 179:
              handler = 319;
              r12 = r8;
              if (!r12) { block = 314; continue; }
              r12 = r8;
              r12 = r1[r12];
              if (r12) { block = 314; continue; }
              r12 = r7;
              if (!r12) { block = 309; continue; }
              r12 = r7;
              if (!(typeof r12 === "object")) { block = 309; continue; }
              r12 = r7;
              r13 = r12.icon;
              r12 = r3;
              if (!(typeof r13 === "string")) { block = 242; continue; }
              r13 = r7;
              r12 = r13.icon;
            case 242:
              handler = 319;
              r6 = r12;
              if (r12) { block = 253; continue; }
              block = 92; continue;
            case 253:
              handler = 319;
              r13 = r8;
              r12 = r7;
              r12 = r12.name;
              r14 = r3;
              if (!(typeof r12 === "string")) { block = 283; continue; }
              r12 = r7;
              r14 = r12.name;
            case 283:
              handler = 319;
              r12 = {name: null, icon: null};
              r12.name = r14;
              r14 = r6;
              r12.icon = r14;
              r1[r13] = r12;
              block = 92; continue;
            case 309:
              handler = 319;
              block = 92; continue;
            case 314:
              handler = 319;
              block = 92; continue;
            case 319:
              handler = 336;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 326:
              handler = 336;
              block = 24; continue;
            case 331:
              handler = 336;
              block = 24; continue;
            case 336:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 343:
              handler = -1;
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r2 = Reflect.apply(r2, r3, [r1]);
              r3 = r2.length;
              r2 = 0;
              r2 = r3 > r2;
              r0 = void 0;
              if (!r2) { block = 378; continue; }
              r0 = r1;
            case 378:
              handler = -1;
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

  // F16323 · mergeOverviews
  function make16323(env) {
    return H.capture(function mergeOverviews(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arguments[1];
              r4 = void 0;
              if (!(r5 === r4)) { block = 13; continue; }
              r5 = [];
            case 13:
              handler = -1;
              r1 = env;
              r0 = H.scope(null);
              r7 = arg1;
              r0[0] = r4;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r20 = void 0;
              r19 = void 0;
              r17 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = void 0;
              r11 = void 0;
              r3 = r7.filter;
              r2 = make26844(r4);
              r3 = Reflect.apply(r3, r7, [r2]);
              r2 = r1[1];
              r10 = Reflect.apply(r2, r4, []);
              r2 = r3;
              r7 = H.begin(r2);
            case 78:
              handler = -1;
              r16 = r2;
              step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
              r18 = r7;
              if (r18 === r4) { block = 117; continue; }
              handler = 110;
              r18 = r1[2];
              r16 = r16.kpi;
              r16 = Reflect.apply(r18, r4, [r10, r16]);
              block = 78; continue;
            case 110:
              handler = -1;
              r2 = caught;
              H.close(r7, true);
              throw r2;
            case 117:
              handler = -1;
              r16 = globalThis;
              r2 = H.globalValue("Map");
              r7 = void 0;
              r27 = r7;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r7;
              r0[0] = r2;
              r7 = r3.forEach;
              r0 = make26845(r0);
              r0 = Reflect.apply(r7, r3, [r0]);
              r20 = -1;
              r0 = r3;
              r7 = H.begin(r0);
              r18 = 0;
            case 173:
              handler = -1;
              r21 = r0;
              step = H.next(r7); if (step) { r21 = step.value; } else { r7 = r21 = void 0; };
              r22 = r7;
              if (r22 === r4) { block = 378; continue; }
              handler = 371;
              r19 = r21;
              r21 = r21.composition;
              if (!r21) { block = 366; continue; }
              r21 = r19;
              r21 = r21.composition;
              if (!(typeof r21 === "object")) { block = 366; continue; }
              r23 = H.globalValue("Array");
              r22 = r23.isArray;
              r21 = r19;
              r21 = r21.heatmap;
              r21 = Reflect.apply(r22, r23, [r21]);
              if (r21) { block = 256; continue; }
              r23 = [];
              block = 265; continue;
            case 256:
              handler = 371;
              r21 = r19;
              r23 = r21.heatmap;
            case 265:
              handler = 371;
              r22 = r23.reduce;
              r21 = make26846(r4);
              r22 = Reflect.apply(r22, r23, [r21, r18]);
              r17 = r22;
              r21 = r20;
              if (!(r22 > r21)) { block = 361; continue; }
              r20 = r17;
              r21 = r19;
              r15 = r21.composition;
              r22 = r21.compositionSessionId;
              r21 = void 0;
              if (!(typeof r22 === "string")) { block = 329; continue; }
              r22 = r19;
              r21 = r22.compositionSessionId;
            case 329:
              handler = 371;
              r14 = r21;
              r22 = r1[0];
              r12 = r22;
              r21 = r19;
              r21 = r21.compositionAt;
              r21 = Reflect.apply(r22, r4, [r21]);
              if (r21) { block = 358; continue; }
              r21 = void 0;
            case 358:
              handler = 371;
              r13 = r21;
            case 361:
              handler = 371;
              block = 173; continue;
            case 366:
              handler = 371;
              block = 173; continue;
            case 371:
              handler = -1;
              r0 = caught;
              H.close(r7, true);
              throw r0;
            case 378:
              handler = -1;
              r9 = 0;
              r8 = 0;
              r6 = 0;
              r0 = r3;
              r7 = H.begin(r0);
            case 390:
              handler = -1;
              r16 = r0;
              step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
              r17 = r7;
              if (r17 === r4) { block = 531; continue; }
              handler = 524;
              r11 = r16;
              r17 = r9;
              r19 = r1[0];
              r12 = r19;
              r16 = r16.retired;
              if (!r16) { block = 444; continue; }
              r20 = r11;
              r20 = r20.retired;
              r16 = r20.sessions;
            case 444:
              handler = 524;
              r16 = Reflect.apply(r19, r4, [r16]);
              r9 = r17 + r16;
              r17 = r8;
              r19 = r12;
              r16 = r11;
              r16 = r16.retired;
              if (!r16) { block = 486; continue; }
              r20 = r11;
              r20 = r20.retired;
              r16 = r20.tokens;
            case 486:
              handler = 524;
              r16 = Reflect.apply(r19, r4, [r16]);
              r8 = r17 + r16;
              r17 = r6;
              r19 = r12;
              r16 = r11;
              r16 = r16.untrackedBilled;
              r16 = Reflect.apply(r19, r4, [r16]);
              r6 = r17 + r16;
              block = 390; continue;
            case 524:
              handler = -1;
              r0 = caught;
              H.close(r7, true);
              throw r0;
            case 531:
              handler = -1;
              r7 = r1[4];
              r0 = r1[3];
              r0 = Reflect.apply(r0, r4, [r3]);
              r7 = Reflect.apply(r7, r4, [r0, r3]);
              r11 = r7.filter;
              r0 = make26847(r4);
              r0 = Reflect.apply(r11, r7, [r0]);
              r0 = r0.length;
              r10.days = r0;
              r0 = r1[7];
              r12 = Reflect.apply(r0, r4, [r3]);
              r0 = r1[8];
              r11 = Reflect.apply(r0, r4, [r3]);
              r0 = {generatedAt: null, range: null, kpi: null, days: null, heatmap: null};
              r17 = r3.reduce;
              r16 = make26848(r4);
              r16 = Reflect.apply(r17, r3, [r16, r18]);
              r0.generatedAt = r16;
              r18 = r3[0];
              r17 = null;
              r19 = r18 == r17;
              r16 = void 0;
              if (r19) { block = 646; continue; }
              r16 = r18.range;
            case 646:
              handler = -1;
              if (!(r16 == r17)) { block = 654; continue; }
              r16 = "all";
            case 654:
              handler = -1;
              r0.range = r16;
              r0.kpi = r10;
              r0.days = r7;
              r7 = r1[5];
              r7 = Reflect.apply(r7, r4, [r3]);
              r0.heatmap = r7;
              r7 = r15;
              if (r7) { block = 689; continue; }
              r7 = {};
              block = 702; continue;
            case 689:
              handler = -1;
              r10 = {composition: null};
              r10.composition = r15;
              r7 = r10;
            case 702:
              handler = -1;
              r26 = r0;
              r25 = r7;
              r7 = H.spread(r26, r25);
              r7 = r14;
              if (r7) { block = 722; continue; }
              r7 = {};
              block = 735; continue;
            case 722:
              handler = -1;
              r10 = {compositionSessionId: null};
              r10.compositionSessionId = r14;
              r7 = r10;
            case 735:
              handler = -1;
              r26 = r0;
              r25 = r7;
              r7 = H.spread(r26, r25);
              r7 = r13;
              if (r7) { block = 755; continue; }
              r7 = {};
              block = 768; continue;
            case 755:
              handler = -1;
              r10 = {compositionAt: null};
              r10.compositionAt = r13;
              r7 = r10;
            case 768:
              handler = -1;
              r26 = r0;
              r25 = r7;
              r7 = H.spread(r26, r25);
              if (r12) { block = 785; continue; }
              r7 = {};
              block = 798; continue;
            case 785:
              handler = -1;
              r10 = {models: null};
              r10.models = r12;
              r7 = r10;
            case 798:
              handler = -1;
              r26 = r0;
              r25 = r7;
              r7 = H.spread(r26, r25);
              if (r11) { block = 815; continue; }
              r7 = {};
              block = 828; continue;
            case 815:
              handler = -1;
              r10 = {vendors: null};
              r10.vendors = r11;
              r7 = r10;
            case 828:
              handler = -1;
              r26 = r0;
              r25 = r7;
              r7 = H.spread(r26, r25);
              r7 = {sessions: null, tokens: null};
              r7.sessions = r9;
              r7.tokens = r8;
              H.own(r0, "retired", r7);
              H.own(r0, "untrackedBilled", r6);
              r1 = r1[6];
              r1 = Reflect.apply(r1, r4, [r3, r5, r2]);
              H.own(r0, "sessions", r1);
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

  // F26837
  function make26837(env) {
    return H.capture(function fn26837(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.day;
      r6 = r4.day;
      r3 = r7 < r6;
      r0 = -1;
      if (!(r3)) {
        r5 = r5.day;
        r4 = r4.day;
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F26838
  function make26838(env) {
    return H.capture(function fn26838(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("Math");
      r2 = r3.max;
      r5 = H.globalValue("Array");
      r4 = r5.isArray;
      r1 = r0.days;
      r4 = Reflect.apply(r4, r5, [r1]);
      r1 = 0;
      if (r4) {
        r0 = r0.days;
        r1 = r0.length;
      }
      r0 = arg1;
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      return r0;
    }, env);
  }

  // F26839
  function make26839(env) {
    return H.capture(function fn26839(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {day: null, tokens: null};
      r3.day = r5;
      r3.tokens = r4;
      return r3;
    }, env);
  }

  // F26840
  function make26840(env) {
    return H.capture(function fn26840(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.day;
      r6 = r4.day;
      r3 = r7 < r6;
      r0 = -1;
      if (!(r3)) {
        r5 = r5.day;
        r4 = r4.day;
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F26841
  function make26841(env) {
    return H.capture(function fn26841(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = arg1;
      r5 = r4.gone;
      r3 = true;
      r1 = 0;
      if (!(!(r5 === r3))) {
        r1 = 1;
      }
      r5 = arg2;
      r6 = r5.gone;
      r0 = 0;
      if (!(!(r6 === r3))) {
        r0 = 1;
      }
      if (!(!(r1 === r0))) {
        r7 = r5.billedTokens;
        r6 = r4.billedTokens;
        if (!(!(r7 === r6))) {
          r7 = r5.lastAt;
          r6 = r4.lastAt;
          r6 = r7 - r6;
          return r6;
        }
        r5 = r5.billedTokens;
        r4 = r4.billedTokens;
        r4 = r5 - r4;
        return r4;
      }
      r1 = r1 - r0;
      return r1;
    }, env);
  }

  // F26842
  function make26842(env) {
    return H.capture(function fn26842(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.billedTokens;
      r0 = 0;
      r1 = r4 > r0;
      if (!(r1)) {
        r3 = r3.turns;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F26843
  function make26843(env) {
    return H.capture(function fn26843(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = arg2;
      r3 = r2.billedTokens;
      r0 = r1.billedTokens;
      r0 = r3 - r0;
      if (!(r0)) {
        r2 = r2.lastAt;
        r1 = r1.lastAt;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F26844
  function make26844(env) {
    return H.capture(function fn26844(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      if (r1) {
        r1 = typeof r2 === "object";
      }
      return r1;
    }, env);
  }

  // F26845
  function make26845(env) {
    return H.capture(function fn26845(arg1, arg2) {
      const value = env[0];
      const get_set = value.set;
      return Reflect.apply(get_set, value, [arg1, arg2]);
    }, env);
  }

  // F26846
  function make26846(env) {
    return H.capture(function fn26846(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg2;
      r2 = r3;
      if (r2) {
        r2 = r3.tokens;
      }
      r0 = 0;
      r3 = 0;
      if (!(!(typeof r2 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r2]);
        r3 = 0;
        if (r4) {
          r1 = r2 > r0;
          r3 = 0;
          if (r1) {
            r3 = r2;
          }
        }
      }
      r2 = arg1;
      r2 = r2 + r3;
      return r2;
    }, env);
  }

  // F26847
  function make26847(env) {
    return H.capture(function fn26847(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r3 = r2.uncachedInputTokens;
      r0 = 0;
      r4 = 0;
      if (!(!(typeof r3 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r3]);
        r4 = 0;
        if (r5) {
          r1 = r3 > r0;
          r4 = 0;
          if (r1) {
            r4 = r3;
          }
        }
      }
      r5 = r2.cacheReadTokens;
      r3 = 0;
      if (!(!(typeof r5 === "number"))) {
        r6 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r6 = Reflect.apply(r6, r7, [r5]);
        r3 = 0;
        if (r6) {
          r1 = r5 > r0;
          r3 = 0;
          if (r1) {
            r3 = r5;
          }
        }
      }
      r4 = r4 + r3;
      r5 = r2.cacheWriteTokens;
      r3 = 0;
      if (!(!(typeof r5 === "number"))) {
        r6 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r6 = Reflect.apply(r6, r7, [r5]);
        r3 = 0;
        if (r6) {
          r1 = r5 > r0;
          r3 = 0;
          if (r1) {
            r3 = r5;
          }
        }
      }
      r3 = r4 + r3;
      r4 = r2.outputTokens;
      r2 = 0;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r4]);
        r2 = 0;
        if (r5) {
          r1 = r4 > r0;
          r2 = 0;
          if (r1) {
            r2 = r4;
          }
        }
      }
      r2 = r3 + r2;
      r1 = r2 > r0;
      return r1;
    }, env);
  }

  // F26848
  function make26848(env) {
    return H.capture(function fn26848(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r2 = arg2;
      r2 = r2.generatedAt;
      r0 = 0;
      r3 = 0;
      if (!(!(typeof r2 === "number"))) {
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r6 = Reflect.apply(r6, r7, [r2]);
        r3 = 0;
        if (r6) {
          r1 = r2 > r0;
          r3 = 0;
          if (r1) {
            r3 = r2;
          }
        }
      }
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      return r2;
    }, env);
  }

  return make2344(void 0);
};
