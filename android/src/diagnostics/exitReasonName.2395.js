// Metro 2395 · exitReasonName
module.exports = function(H) {
  // F2396
  function make2396(env) {
    return H.capture(function module2395(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_exitReasonName = make16575(scope);
      scope[2] = fn_exitReasonName;
      scope[4] = make16576(void 0);
      const fn_parseLastExit = make16577(scope);
      scope[5] = fn_parseLastExit;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.exitReasonName = fn_exitReasonName;
      exports.lastExitReason = make16578(scope);
      exports.parseLastExit = fn_parseLastExit;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = {"1": "EXIT_SELF", "2": "SIGNALED", "3": "LOW_MEMORY", "4": "CRASH", "5": "CRASH_NATIVE", "6": "ANR", "7": "INITIALIZATION_FAILURE", "8": "PERMISSION_CHANGE", "9": "EXCESSIVE_RESOURCE_USAGE", "10": "USER_REQUESTED", "11": "USER_STOPPED", "12": "DEPENDENCY_DIED", "13": "OTHER", "14": "FREEZER", "15": "PACKAGE_STATE_CHANGE", "16": "PACKAGE_UPDATED"};
      scope[1] = value5;
      scope[3] = 300;
      return void 0;
    }, env);
  }

  // F16575 · exitReasonName
  function make16575(env) {
    return H.capture(function exitReasonName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = env;
      r0 = r0[1];
      r0 = r0[r3];
      if (!(r0)) {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "REASON_";
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F16576 · positiveOf
  function make16576(env) {
    return H.capture(function positiveOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = void 0;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = void 0;
        if (r5) {
          r0 = 0;
          r2 = r4 > r0;
          r3 = void 0;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F16577 · parseLastExit
  function make16577(env) {
    return H.capture(function parseLastExit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r2 = void 0;
              r0 = void 0;
              if (!(typeof r5 === "string")) { block = 330; continue; }
              r1 = r5.length;
              r7 = 0;
              if (r1 === r7) { block = 330; continue; }
              handler = 324;
              r1 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r0 = Reflect.apply(r3, r4, [r5]);
              handler = -1;
              r3 = r0;
              if (!r3) { block = 320; continue; }
              r3 = r0;
              if (!(typeof r3 === "object")) { block = 320; continue; }
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r1 = r0;
              r1 = Reflect.apply(r3, r4, [r1]);
              if (r1) { block = 320; continue; }
              r4 = env;
              r1 = r0;
              r3 = r4[4];
              r0 = r1.code;
              r6 = Reflect.apply(r3, r2, [r0]);
              if (r6 === r2) { block = 316; continue; }
              r0 = {code: null, reason: null};
              r0.code = r6;
              r5 = r4[2];
              r5 = Reflect.apply(r5, r2, [r6]);
              r0.reason = r5;
              r5 = r1.at;
              r5 = Reflect.apply(r3, r2, [r5]);
              if (r5 === r2) { block = 162; continue; }
              r0.at = r5;
            case 162:
              handler = -1;
              r5 = r1.importance;
              r6 = "";
              r9 = r6;
              if (!(typeof r5 === "string")) { block = 198; continue; }
              r8 = r1.importance;
              r5 = r8.trim;
              r9 = Reflect.apply(r5, r8, []);
            case 198:
              handler = -1;
              if (!r9) { block = 221; continue; }
              r8 = r9.slice;
              r5 = 40;
              r5 = Reflect.apply(r8, r9, [r7, r5]);
              r0.importance = r5;
            case 221:
              handler = -1;
              r5 = r1.description;
              if (!(typeof r5 === "string")) { block = 248; continue; }
              r8 = r1.description;
              r5 = r8.trim;
              r6 = Reflect.apply(r5, r8, []);
            case 248:
              handler = -1;
              if (!r6) { block = 272; continue; }
              r5 = r6.slice;
              r4 = r4[3];
              r4 = Reflect.apply(r5, r6, [r7, r4]);
              r0.description = r4;
            case 272:
              handler = -1;
              r4 = r1.pssKb;
              r4 = Reflect.apply(r3, r2, [r4]);
              if (r4 === r2) { block = 293; continue; }
              r0.pssKb = r4;
            case 293:
              handler = -1;
              r1 = r1.rssKb;
              r1 = Reflect.apply(r3, r2, [r1]);
              if (r1 === r2) { block = 314; continue; }
              r0.rssKb = r1;
            case 314:
              handler = -1;
              return r0;
            case 316:
              handler = -1;
              r0 = null;
              return r0;
            case 320:
              handler = -1;
              r0 = null;
              return r0;
            case 324:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 330:
              handler = -1;
              r0 = null;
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

  // F16578 · lastExitReason
  function make16578(env) {
    return H.capture(function lastExitReason() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = void 0;
              r2 = void 0;
              r3 = r1[6];
              r0 = r3;
              if (!(r3 === r4)) { block = 127; continue; }
              r3 = null;
              r0 = null;
              r1[6] = r3;
              handler = 116;
              r5 = r1[0];
              r6 = r5.NativeModules;
              r7 = r6 == r3;
              r5 = void 0;
              if (r7) { block = 50; continue; }
              r5 = r6.DSHAppMeta;
            case 50:
              handler = 116;
              r2 = r5;
              r6 = r5 == r3;
              r3 = void 0;
              if (r6) { block = 68; continue; }
              r3 = r5.getLastExitReason;
            case 68:
              handler = 116;
              if (!(typeof r3 === "function")) { block = 107; continue; }
              r3 = r1[5];
              r5 = r2;
              r2 = r5.getLastExitReason;
              r2 = Reflect.apply(r2, r5, []);
              r2 = Reflect.apply(r3, r4, [r2]);
              r0 = r2;
              r1[6] = r2;
              block = 118; continue;
            case 107:
              handler = 116;
              r2 = r1[6];
              r0 = r2;
              handler = -1;
              return r2;
            case 116:
              handler = -1;
              r2 = caught;
            case 118:
              handler = -1;
              r1 = r1[6];
              r0 = r1;
              return r1;
            case 127:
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

  return make2396(void 0);
};
