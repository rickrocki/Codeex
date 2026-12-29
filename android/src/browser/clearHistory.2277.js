// Metro 2277 · clearHistory
module.exports = function(H) {
  // F2278
  function make2278(env) {
    return H.capture(function module2277(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r5 = H.scope(env);
      r10 = metroRequire;
      r8 = exports;
      r4 = dependencies;
      r6 = make16003(r5);
      r5[12] = r6;
      r1 = void 0;
      r6 = make16004(r1);
      r5[13] = r6;
      r6 = make16005(r1);
      r5[14] = r6;
      r6 = make16006(r5);
      r5[15] = r6;
      r6 = make16007(r5);
      r5[16] = r6;
      r6 = make16008(r5);
      r5[17] = r6;
      r6 = make16009(r5);
      r5[18] = r6;
      r6 = make16010(r5);
      r5[19] = r6;
      r6 = make16016(r5);
      r5[20] = r6;
      r6 = make16018(r5);
      r5[21] = r6;
      r6 = make16020(r5);
      r5[22] = r6;
      r6 = make16022(r5);
      r5[23] = r6;
      r6 = make16024(r5);
      r5[24] = r6;
      r6 = make16026(r5);
      r5[25] = r6;
      r6 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r9 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r11, r12, [r8, r9, r7]);
      r8.MAX_BROWSER_HISTORY = r1;
      r7 = make16023(r5);
      r8.clearHistory = r7;
      r7 = make16021(r5);
      r8.clearHistoryBefore = r7;
      r7 = make16025(r5);
      r8.flushHistory = r7;
      r7 = make16012(r1);
      r8.historyDayBucketOf = r7;
      r7 = make16011(r5);
      r8.listHistory = r7;
      r7 = make16013(r1);
      r8.msUntilNextLocalDay = r7;
      r7 = make16015(r5);
      r8.recordVisit = r7;
      r7 = make16017(r5);
      r8.removeHistory = r7;
      r7 = make16019(r5);
      r8.removeHistoryByUrl = r7;
      r7 = make16014(r5);
      r8.subscribeHistory = r7;
      r7 = r4[0];
      r11 = Reflect.apply(r10, r1, [r7]);
      r9 = r11.default;
      r7 = r4[1];
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = Reflect.apply(r9, r11, [r7]);
      r5[0] = r7;
      r7 = r4[0];
      r9 = Reflect.apply(r10, r1, [r7]);
      r7 = r9.default;
      r4 = r4[2];
      r4 = Reflect.apply(r10, r1, [r4]);
      r4 = Reflect.apply(r7, r9, [r4]);
      r5[1] = r4;
      r7 = "dsh.browser.history.v1";
      r5[2] = r7;
      r0 = 1000;
      r8.MAX_BROWSER_HISTORY = r0;
      r5[3] = r0;
      r0 = 500;
      r5[4] = r0;
      r8 = [];
      r5[5] = r8;
      r2 = false;
      r5[6] = r2;
      r3 = null;
      r5[7] = r3;
      r5[8] = r3;
      r5[9] = r2;
      r9 = H.globalValue("Promise");
      r8 = r9.resolve;
      r8 = Reflect.apply(r8, r9, []);
      r5[10] = r8;
      r6 = H.globalValue("Set");
      r8 = void 0;
      r16 = r8;
      r6 = Reflect.construct(r6, []);
      r6 = H.isObject(r6) ? r6 : r8;
      r5[11] = r6;
      r6 = r5[7];
      if (!(!(r6 === r3))) {
        r6 = r4.default;
        r4 = r6.getItem;
        r7 = Reflect.apply(r4, r6, [r7]);
        r6 = r7.then;
        r4 = make26461(r5);
        r7 = Reflect.apply(r6, r7, [r4]);
        r6 = r7.catch;
        r4 = make26462(r1);
        r7 = Reflect.apply(r6, r7, [r4]);
        r6 = r7.finally;
        r4 = make26463(r5);
        r4 = Reflect.apply(r6, r7, [r4]);
        r5[7] = r4;
      }
      return r1;
    }, env);
  }

  // F16003 · notify
  function make16003(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[11];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F16004 · newId
  function make16004(env) {
    return H.capture(function newId(arg1) {
      const get_toString = arg1.toString;
      const value = Reflect.apply(get_toString, arg1, [36]);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value2 = Reflect.apply(get_random, global_Math, []);
      const get_toString2 = value2.toString;
      const value3 = Reflect.apply(get_toString2, value2, [36]);
      const get_slice = value3.slice;
      const value4 = Reflect.apply(get_slice, value3, [2, 8]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "hist-", [value, "-", value4]);
    }, env);
  }

  // F16005 · isEntry
  function make16005(env) {
    return H.capture(function isEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r4 = r3.id;
          r2 = typeof r4 === "string";
          if (!(!(typeof r4 === "string"))) {
            r4 = r3.id;
            r4 = r4.length;
            r0 = 0;
            r2 = r4 > r0;
          }
          if (r2) {
            r4 = r3.url;
            r2 = typeof r4 === "string";
          }
          if (r2) {
            r5 = r3.url;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            r4 = r4.length;
            r0 = 0;
            r2 = r4 > r0;
          }
          if (r2) {
            r4 = r3.title;
            r2 = typeof r4 === "string";
          }
          if (r2) {
            r4 = r3.visitedAt;
            r2 = typeof r4 === "number";
          }
          if (r2) {
            r4 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r3 = r3.visitedAt;
            r2 = Reflect.apply(r4, r5, [r3]);
          }
          return r2;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F16006 · parse
  function make16006(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r2 = void 0;
              r3 = void 0;
              if (r5) { block = 16; continue; }
              r0 = [];
              return r0;
            case 16:
              handler = 162;
              r4 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r3 = Reflect.apply(r0, r1, [r5]);
              handler = -1;
              r5 = H.globalValue("Array");
              r1 = r5.isArray;
              r0 = r3;
              r0 = Reflect.apply(r1, r5, [r0]);
              if (r0) { block = 62; continue; }
              r0 = [];
              return r0;
            case 62:
              handler = -1;
              r0 = env;
              r1 = H.scope(null);
              r4 = H.globalValue("Set");
              r5 = void 0;
              r8 = r5;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r5;
              r1[0] = r4;
              r5 = r3;
              r4 = r5.filter;
              r3 = r0[14];
              r4 = Reflect.apply(r4, r5, [r3]);
              r3 = r4.sort;
              r2 = make26459(r2);
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.filter;
              r1 = make26460(r1);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.slice;
              r1 = r0[3];
              r0 = 0;
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              return r0;
            case 162:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F16007 · ensureLoaded
  function make16007(env) {
    return H.capture(function ensureLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = r4[6];
      if (!(r1)) {
        r2 = r4[7];
        r1 = null;
        if (!(!(r2 === r1))) {
          r3 = r4[1];
          r6 = r3.default;
          r5 = r6.getItem;
          r3 = r4[2];
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.then;
          r3 = make26461(r4);
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.catch;
          r0 = void 0;
          r3 = make26462(r0);
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.finally;
          r3 = make26463(r4);
          r3 = Reflect.apply(r5, r6, [r3]);
          r4[7] = r3;
          r2 = r3;
        }
        if (!(!(r2 == r1))) {
          r3 = globalThis;
          r4 = H.globalValue("Promise");
          r3 = r4.resolve;
          r2 = Reflect.apply(r3, r4, []);
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r2 = Reflect.apply(r2, r3, []);
      return r2;
    }, env);
  }

  // F16008 · cancelTimer
  function make16008(env) {
    return H.capture(function cancelTimer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[8];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[8];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2[8] = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F16009 · writeNow
  function make16009(env) {
    return H.capture(function writeNow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[9];
      if (!(r0)) {
        r1 = r2[10];
        return r1;
      }
      r0 = false;
      r2[9] = r0;
      r4 = r2[10];
      r3 = r4.then;
      r1 = make26464(r2);
      r4 = Reflect.apply(r3, r4, [r1]);
      r3 = r4.catch;
      r1 = make26465(r2);
      r1 = Reflect.apply(r3, r4, [r1]);
      r2[10] = r1;
      return r1;
    }, env);
  }

  // F16010 · schedule
  function make16010(env) {
    return H.capture(function schedule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = true;
      r3[9] = r0;
      r2 = r3[8];
      r0 = null;
      if (!(!(r2 === r0))) {
        r2 = globalThis;
        r4 = H.globalValue("setTimeout");
        r1 = r3[4];
        r0 = void 0;
        r2 = make26466(r3);
        r2 = Reflect.apply(r4, r0, [r2, r1]);
        r3[8] = r2;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16011 · listHistory
  function make16011(env) {
    return H.capture(function listHistory() {
      return env[5];
    }, env);
  }

  // F16012 · historyDayBucketOf
  function make16012(env) {
    return H.capture(function historyDayBucketOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = globalThis;
      r3 = H.globalValue("Date");
      r2 = void 0;
      r14 = arg1;
      r15 = r2;
      r1 = Reflect.construct(r3, [r14]);
      r10 = H.isObject(r1) ? r1 : r2;
      r3 = H.globalValue("Date");
      r2 = void 0;
      r14 = arg2;
      r15 = r2;
      r1 = Reflect.construct(r3, [r14]);
      r11 = H.isObject(r1) ? r1 : r2;
      r6 = H.globalValue("Date");
      r1 = r10.getFullYear;
      r14 = Reflect.apply(r1, r10, []);
      r1 = r10.getMonth;
      r13 = Reflect.apply(r1, r10, []);
      r1 = r10.getDate;
      r12 = Reflect.apply(r1, r10, []);
      r2 = void 0;
      r15 = r2;
      r1 = Reflect.construct(r6, [r14, r13, r12]);
      r2 = H.isObject(r1) ? r1 : r2;
      r1 = r2.getTime;
      r2 = Reflect.apply(r1, r2, []);
      r3 = H.globalValue("Math");
      r1 = r3.round;
      r9 = H.globalValue("Date");
      r8 = r9.UTC;
      r5 = r11.getFullYear;
      r7 = Reflect.apply(r5, r11, []);
      r5 = r11.getMonth;
      r6 = Reflect.apply(r5, r11, []);
      r5 = r11.getDate;
      r5 = Reflect.apply(r5, r11, []);
      r5 = Reflect.apply(r8, r9, [r7, r6, r5]);
      r9 = H.globalValue("Date");
      r8 = r9.UTC;
      r4 = r10.getFullYear;
      r7 = Reflect.apply(r4, r10, []);
      r4 = r10.getMonth;
      r6 = Reflect.apply(r4, r10, []);
      r4 = r10.getDate;
      r4 = Reflect.apply(r4, r10, []);
      r4 = Reflect.apply(r8, r9, [r7, r6, r4]);
      r4 = r5 - r4;
      r0 = 86400000;
      r0 = r4 / r0;
      r1 = Reflect.apply(r1, r3, [r0]);
      r0 = 0;
      if (!(r1 <= r0)) {
        r0 = 1;
        if (!(r1 === r0)) {
          r0 = 7;
          if (!(r1 <= r0)) {
            r1 = {kind: "date", dayStart: null};
            r1.dayStart = r2;
            return r1;
          }
          r1 = {kind: "earlier", dayStart: null};
          r1.dayStart = r2;
          return r1;
        }
        r1 = {kind: "yesterday", dayStart: null};
        r1.dayStart = r2;
        return r1;
      }
      r1 = {kind: "today", dayStart: null};
      r1.dayStart = r2;
      return r1;
    }, env);
  }

  // F16013 · msUntilNextLocalDay
  function make16013(env) {
    return H.capture(function msUntilNextLocalDay() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r5 = Reflect.apply(r2, r3, []);
      }
      r2 = globalThis;
      r3 = H.globalValue("Date");
      r4 = void 0;
      r12 = r4;
      r11 = r5;
      r3 = Reflect.construct(r3, [r11]);
      r4 = H.isObject(r3) ? r3 : r4;
      r8 = H.globalValue("Date");
      r3 = r4.getFullYear;
      r11 = Reflect.apply(r3, r4, []);
      r3 = r4.getMonth;
      r10 = Reflect.apply(r3, r4, []);
      r3 = r4.getDate;
      r3 = Reflect.apply(r3, r4, []);
      r0 = 1;
      r9 = r3 + r0;
      r4 = void 0;
      r12 = r4;
      r3 = Reflect.construct(r8, [r11, r10, r9]);
      r6 = H.isObject(r3) ? r3 : r4;
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r2 = r6.getTime;
      r2 = Reflect.apply(r2, r6, []);
      r2 = r2 - r5;
      r0 = 1000;
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      return r2;
    }, env);
  }

  // F16014 · subscribeHistory
  function make16014(env) {
    return H.capture(function subscribeHistory(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[11];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26467(scope);
    }, env);
  }

  // F16015 · recordVisit
  function make16015(env) {
    return H.capture(function recordVisit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16016 · _recordVisit
  function make16016(env) {
    return H.capture(function _recordVisit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26468(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16017 · removeHistory
  function make16017(env) {
    return H.capture(function removeHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16018 · _removeHistory
  function make16018(env) {
    return H.capture(function _removeHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26469(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16019 · removeHistoryByUrl
  function make16019(env) {
    return H.capture(function removeHistoryByUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16020 · _removeHistoryByUrl
  function make16020(env) {
    return H.capture(function _removeHistoryByUrl() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26470(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16021 · clearHistoryBefore
  function make16021(env) {
    return H.capture(function clearHistoryBefore(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16022 · _clearHistoryBefore
  function make16022(env) {
    return H.capture(function _clearHistoryBefore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26471(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16023 · clearHistory
  function make16023(env) {
    return H.capture(function clearHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16024 · _clearHistory
  function make16024(env) {
    return H.capture(function _clearHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26472(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16025 · flushHistory
  function make16025(env) {
    return H.capture(function flushHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16026 · _flushHistory
  function make16026(env) {
    return H.capture(function _flushHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26473(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F26459
  function make26459(env) {
    return H.capture(function fn26459(arg1, arg2) {
      const get_visitedAt = arg2.visitedAt;
      const get_visitedAt2 = arg1.visitedAt;
      return get_visitedAt - get_visitedAt2;
    }, env);
  }

  // F26460
  function make26460(env) {
    return H.capture(function fn26460(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = env;
      r3 = r2[0];
      r4 = r3.has;
      r2 = r1.url;
      r2 = Reflect.apply(r4, r3, [r2]);
      if (!(r2)) {
        r2 = r3.add;
        r1 = r1.url;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F26461
  function make26461(env) {
    return H.capture(function fn26461(arg1) {
      const value = env[15];
      const value2 = value(arg1);
      env[5] = value2;
      const value3 = env[12];
      value3();
      return void 0;
    }, env);
  }

  // F26462
  function make26462(env) {
    return H.capture(function fn26462() {
      return void 0;
    }, env);
  }

  // F26463
  function make26463(env) {
    return H.capture(function fn26463() {
      env[6] = true;
      env[7] = null;
      return void 0;
    }, env);
  }

  // F26464
  function make26464(env) {
    return H.capture(function fn26464() {
      const value = env[1];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[2];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value3 = env[5];
      const value4 = Reflect.apply(get_stringify, global_JSON, [value3]);
      return Reflect.apply(get_setItem, get_default, [value2, value4]);
    }, env);
  }

  // F26465
  function make26465(env) {
    return H.capture(function fn26465() {
      env[9] = true;
      return void 0;
    }, env);
  }

  // F26466
  function make26466(env) {
    return H.capture(function fn26466() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = null;
      r2[8] = r0;
      r0 = r2[9];
      if (r0) {
        r0 = false;
        r2[9] = r0;
        r4 = r2[10];
        r3 = r4.then;
        r1 = make26464(r2);
        r4 = Reflect.apply(r3, r4, [r1]);
        r3 = r4.catch;
        r1 = make26465(r2);
        r1 = Reflect.apply(r3, r4, [r1]);
        r2[10] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26467
  function make26467(env) {
    return H.capture(function fn26467() {
      const get_p = env.p;
      const value = get_p[11];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26468
  function make26468(env) {
    return H.capture(function fn26468(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make33749(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26469
  function make26469(env) {
    return H.capture(function fn26469(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33750(scope));
    }, env);
  }

  // F26470
  function make26470(env) {
    return H.capture(function fn26470(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33751(scope));
    }, env);
  }

  // F26471
  function make26471(env) {
    return H.capture(function fn26471(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33752(scope));
    }, env);
  }

  // F26472
  function make26472(env) {
    return H.capture(function fn26472() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33753(scope));
    }, env);
  }

  // F26473
  function make26473(env) {
    return H.capture(function fn26473() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33754(scope));
    }, env);
  }

  // F33749 · ?anon_0_
  function make33749(env) {
    return H.capture(function fn33749(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 685; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 648; continue; }
              handler = 637;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r8 = 0;
              if (r8 === r7) { block = 510; continue; }
              r5 = 1;
              if (r5 === r7) { block = 310; continue; }
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 282; continue; }
              r10 = r1[4];
              r7 = r1[5];
              r9 = globalThis;
              r11 = H.globalValue("Date");
              r9 = r11.now;
              r9 = Reflect.apply(r9, r11, []);
              r10[4] = r9;
              r11 = {id: null, url: null, title: null, visitedAt: null};
              r13 = r7[13];
              r12 = r10[4];
              r9 = void 0;
              r12 = Reflect.apply(r13, r9, [r12]);
              r11.id = r12;
              r12 = r10[3];
              r11.url = r12;
              r13 = r10[1];
              r12 = r13.trim;
              r12 = Reflect.apply(r12, r13, []);
              r11.title = r12;
              r12 = r10[4];
              r11.visitedAt = r12;
              r10[5] = r11;
              r11 = r10[5];
              r12 = [];
              r12[0] = r11;
              r1[3] = r5;
              r13 = r7[5];
              r11 = r13.filter;
              r10 = make37330(r10);
              r15 = Reflect.apply(r11, r13, [r10]);
              r14 = r1[3];
              r16 = r12;
              r10 = H.append(r16, r15, r14);
              r1[3] = r10;
              r11 = r12.slice;
              r10 = r7[3];
              r10 = Reflect.apply(r11, r12, [r8, r10]);
              r7[5] = r10;
              r10 = r7[12];
              r10 = Reflect.apply(r10, r9, []);
              r7 = r7[19];
              r7 = Reflect.apply(r7, r9, []);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 282:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 301:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 310:
              handler = 637;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 482; continue; }
              r7 = r1[4];
              r9 = r7[2];
              if (r9) { block = 463; continue; }
              r10 = r7[0];
              r9 = r10.trim;
              r9 = Reflect.apply(r9, r10, []);
              r7[3] = r9;
              r7 = r7[3];
              r7 = r7.length;
              if (r7 === r8) { block = 444; continue; }
              r7 = r1[4];
              r9 = new RegExp("^https?:\\/\\/", "i");
              r8 = r9.test;
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              if (!r7) { block = 444; continue; }
              r7 = r1[5];
              r8 = r7[16];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 444:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 463:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 482:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 501:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 510:
              handler = 637;
              r5 = 1;
              if (r3 === r5) { block = 628; continue; }
              if (r3 === r4) { block = 609; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 570; continue; }
              r9 = false;
            case 570:
              handler = 637;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 609:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 628:
              handler = 637;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 637:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 648:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 683; continue; }
              if (r3 === r4) { block = 671; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 671:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 683:
              handler = -1;
              throw r0;
            case 685:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33750 · ?anon_0_
  function make33750(env) {
    return H.capture(function fn33750(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 367; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 330; continue; }
              handler = 319;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r8 = r7[5];
              r7 = r8.some;
              r5 = make37331(r5);
              r5 = Reflect.apply(r7, r8, [r5]);
              if (r5) { block = 122; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 122:
              handler = 319;
              r7 = r1[1];
              r5 = r1[2];
              r9 = r5[5];
              r8 = r9.filter;
              r7 = make37332(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r5[5] = r7;
              r8 = r5[12];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r5 = r5[19];
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 190:
              handler = 319;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 319;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 218:
              handler = 319;
              r5 = 1;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 291; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r7[16];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 291:
              handler = 319;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 310:
              handler = 319;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 319:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 330:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 353; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 353:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 365:
              handler = -1;
              throw r0;
            case 367:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33751 · ?anon_0_
  function make33751(env) {
    return H.capture(function fn33751(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 420; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 383; continue; }
              handler = 372;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r10 = 0;
              if (r10 === r5) { block = 219; continue; }
              r5 = 1;
              if (r3 === r5) { block = 210; continue; }
              if (r3 === r4) { block = 191; continue; }
              r5 = r1[1];
              r8 = r1[2];
              r7 = r8[5];
              r7 = r7.length;
              r5[1] = r7;
              r11 = r8[5];
              r9 = r11.filter;
              r7 = make37333(r5);
              r7 = Reflect.apply(r9, r11, [r7]);
              r8[5] = r7;
              r8 = r5[1];
              r7 = r7.length;
              r7 = r8 - r7;
              r5[2] = r7;
              r5 = r5[2];
              if (!(r5 > r10)) { block = 164; continue; }
              r5 = r1[2];
              r8 = r5[12];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r5 = r5[19];
              r5 = Reflect.apply(r5, r7, []);
            case 164:
              handler = 372;
              r5 = r1[1];
              r7 = r5[2];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 191:
              handler = 372;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 210:
              handler = 372;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 219:
              handler = 372;
              r5 = 1;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r7 = env.p;
              r1[2] = r7;
              r11 = H.scope(null);
              r1[1] = r11;
              r12 = r1[0];
              r8 = void 0;
              r11[0] = r8;
              r11[1] = r8;
              r11[2] = r8;
              r9 = r12.trim;
              r9 = Reflect.apply(r9, r12, []);
              r11[0] = r9;
              r9 = r9.length;
              if (r9 === r10) { block = 325; continue; }
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 325:
              handler = 372;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 344:
              handler = 372;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 363:
              handler = 372;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 372:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 383:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 406; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 406:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 418:
              handler = -1;
              throw r0;
            case 420:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33752 · ?anon_0_
  function make33752(env) {
    return H.capture(function fn33752(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 419; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 382; continue; }
              handler = 371;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r7 = 0;
              if (r7 === r5) { block = 219; continue; }
              r5 = 1;
              if (r3 === r5) { block = 210; continue; }
              if (r3 === r4) { block = 191; continue; }
              r5 = r1[1];
              r9 = r1[2];
              r8 = r9[5];
              r8 = r8.length;
              r5[1] = r8;
              r11 = r9[5];
              r10 = r11.filter;
              r8 = make37334(r5);
              r8 = Reflect.apply(r10, r11, [r8]);
              r9[5] = r8;
              r9 = r5[1];
              r8 = r8.length;
              r8 = r9 - r8;
              r5[2] = r8;
              r5 = r5[2];
              if (!(r5 > r7)) { block = 164; continue; }
              r5 = r1[2];
              r8 = r5[12];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r5 = r5[19];
              r5 = Reflect.apply(r5, r7, []);
            case 164:
              handler = 371;
              r5 = r1[1];
              r7 = r5[2];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 191:
              handler = 371;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 210:
              handler = 371;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 219:
              handler = 371;
              r5 = 1;
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 343; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r11 = r1[0];
              r9[0] = r11;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9 = globalThis;
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r9 = Reflect.apply(r9, r10, [r11]);
              if (r9) { block = 308; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: 0, done: true};
              return r9;
            case 308:
              handler = 371;
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 343:
              handler = 371;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 362:
              handler = 371;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 371:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 382:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 405; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 405:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 417:
              handler = -1;
              throw r0;
            case 419:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33753 · ?anon_0_
  function make33753(env) {
    return H.capture(function fn33753() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 359; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 322; continue; }
              handler = 311;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 228; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 311;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 311;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 311;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 200; continue; }
              r7 = r1[0];
              r9 = r7[17];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r9 = [];
              r7[5] = r9;
              r9 = r7[12];
              r9 = Reflect.apply(r9, r8, []);
              r9 = true;
              r7[9] = r9;
              r7 = r7[18];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 200:
              handler = 311;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 219:
              handler = 311;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 228:
              handler = 311;
              r5 = 1;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7[16];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 283:
              handler = 311;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 302:
              handler = 311;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 311:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 322:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 345; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 345:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 357:
              handler = -1;
              throw r0;
            case 359:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33754 · ?anon_0_
  function make33754(env) {
    return H.capture(function fn33754() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 337; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 300; continue; }
              handler = 289;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 206; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 289;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 289;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 289;
              if (r3 === r5) { block = 197; continue; }
              if (r3 === r4) { block = 178; continue; }
              r7 = r1[0];
              r9 = r7[17];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[18];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 178:
              handler = 289;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 197:
              handler = 289;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 206:
              handler = 289;
              r5 = 1;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 261; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7[16];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 261:
              handler = 289;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 280:
              handler = 289;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 289:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 300:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 323; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 323:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 335:
              handler = -1;
              throw r0;
            case 337:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37330
  function make37330(env) {
    return H.capture(function fn37330(arg1) {
      const get_url = arg1.url;
      const value = env[3];
      return get_url !== value;
    }, env);
  }

  // F37331
  function make37331(env) {
    return H.capture(function fn37331(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37332
  function make37332(env) {
    return H.capture(function fn37332(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F37333
  function make37333(env) {
    return H.capture(function fn37333(arg1) {
      const get_url = arg1.url;
      const value = env[0];
      return get_url !== value;
    }, env);
  }

  // F37334
  function make37334(env) {
    return H.capture(function fn37334(arg1) {
      const get_visitedAt = arg1.visitedAt;
      const value = env[0];
      return get_visitedAt >= value;
    }, env);
  }

  return make2278(void 0);
};
