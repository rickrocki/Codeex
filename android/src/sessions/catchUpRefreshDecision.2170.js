// Metro 2170 · catchUpRefreshDecision
module.exports = function(H) {
  // F2171
  function make2171(env) {
    return H.capture(function module2170(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CATCH_UP_REFRESH_SETTLE_MS = void 0;
      exports.LIST_RETRY_LADDER_MS = void 0;
      exports.OPTIMISTIC_SESSION_FRESH_MIN_INTERVAL_MS = void 0;
      exports.SIGNAL_REFRESH_DEBOUNCE_MS = void 0;
      exports.SIGNAL_REFRESH_IDLE_MIN_INTERVAL_MS = void 0;
      exports.SIGNAL_REFRESH_MIN_INTERVAL_MS = void 0;
      exports.SIGNAL_REPLAY_VERIFY_MS = void 0;
      exports.catchUpRefreshDecision = make15289(scope);
      exports.listRetryDelayMs = make15290(scope);
      exports.optimisticFreshDue = make15292(scope);
      exports.refreshPlan = make15288(void 0);
      exports.replayVerifyDue = make15291(scope);
      exports.shouldSurfaceRefreshError = make15287(scope);
      exports.signalRefreshDelayMs = make15293(scope);
      exports.CATCH_UP_REFRESH_SETTLE_MS = 3000;
      scope[2] = 3000;
      const value2 = [2000, 5000, 10000];
      exports.LIST_RETRY_LADDER_MS = value2;
      scope[3] = value2;
      exports.SIGNAL_REFRESH_DEBOUNCE_MS = 250;
      scope[4] = 250;
      exports.SIGNAL_REFRESH_MIN_INTERVAL_MS = 2500;
      scope[5] = 2500;
      exports.SIGNAL_REFRESH_IDLE_MIN_INTERVAL_MS = 800;
      scope[6] = 800;
      exports.SIGNAL_REPLAY_VERIFY_MS = 10000;
      scope[7] = 10000;
      exports.OPTIMISTIC_SESSION_FRESH_MIN_INTERVAL_MS = 5000;
      scope[8] = 5000;
      return void 0;
    }, env);
  }

  // F15287 · shouldSurfaceRefreshError
  function make15287(env) {
    return H.capture(function shouldSurfaceRefreshError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg2;
      if (!(r2)) {
        r3 = arg1;
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r0 = r3 instanceof r4;
        if (!(r0)) {
          r0 = true;
          return r0;
        }
        r4 = env;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[0];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.isHostNotReady;
        r4 = Reflect.apply(r4, r0, [r3]);
        if (!(r4)) {
          r4 = "code";
          r1 = r4 in r3;
          r5 = void 0;
          if (r1) {
            r5 = r3.code;
          }
          if (!(r5 === r0)) {
            r4 = ["timeout", "unauthorized", "http-401", "http-403", "http-404", "http-408", "http-502", "http-503", "http-504", "host-unavailable"];
            r3 = r4.includes;
            r2 = H.globalValue("String");
            r2 = Reflect.apply(r2, r0, [r5]);
            r2 = Reflect.apply(r3, r4, [r2]);
            r0 = !r2;
            return r0;
          }
          r0 = false;
          return r0;
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F15288 · refreshPlan
  function make15288(env) {
    return H.capture(function refreshPlan(arg1, arg2) {
      var r0, r1;
      r0 = arg1;
      if (!(r0)) {
        r0 = "run";
        return r0;
      }
      r1 = arg2;
      r0 = "join";
      if (r1) {
        r0 = "await-then-run";
      }
      return r0;
    }, env);
  }

  // F15289 · catchUpRefreshDecision
  function make15289(env) {
    return H.capture(function catchUpRefreshDecision(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.force;
      if (r2) {
        r2 = r1.fresh;
        if (!(r2)) {
          r2 = r1.hasInFlight;
          if (!(r2)) {
            r2 = env;
            r1 = r1.sinceLastDone;
            r0 = r2[2];
            if (!(r1 < r0)) {
              r1 = "run";
              return r1;
            }
            r1 = "settled";
            return r1;
          }
          r1 = "ride";
          return r1;
        }
      }
      r1 = "run";
      return r1;
    }, env);
  }

  // F15290 · listRetryDelayMs
  function make15290(env) {
    return H.capture(function listRetryDelayMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r4 = globalThis;
      r7 = H.globalValue("Number");
      r5 = r7.isFinite;
      r5 = Reflect.apply(r5, r7, [r6]);
      r0 = 0;
      if (r5) {
        r2 = 1;
        r3 = r6 >= r2;
        r0 = 0;
        if (r3) {
          r5 = H.globalValue("Math");
          r4 = r5.floor;
          r4 = Reflect.apply(r4, r5, [r6]);
          r0 = r4 - r2;
        }
      }
      r4 = env;
      r4 = r4[3];
      r4 = r4[r0];
      r3 = null;
      if (!(!(r4 == r3))) {
        r4 = null;
      }
      return r4;
    }, env);
  }

  // F15291 · replayVerifyDue
  function make15291(env) {
    return H.capture(function replayVerifyDue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r5 = Reflect.apply(r3, r4, []);
      }
      r3 = arg1;
      r0 = 0;
      r1 = r3 > r0;
      r1 = !r1;
      if (!(r1)) {
        r4 = env;
        r3 = r5 - r3;
        r2 = r4[7];
        r1 = r3 >= r2;
      }
      return r1;
    }, env);
  }

  // F15292 · optimisticFreshDue
  function make15292(env) {
    return H.capture(function optimisticFreshDue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r5 = Reflect.apply(r3, r4, []);
      }
      r3 = arg1;
      r0 = 0;
      r1 = r3 > r0;
      r1 = !r1;
      if (!(r1)) {
        r4 = env;
        r3 = r5 - r3;
        r2 = r4[8];
        r1 = r3 >= r2;
      }
      return r1;
    }, env);
  }

  // F15293 · signalRefreshDelayMs
  function make15293(env) {
    return H.capture(function signalRefreshDelayMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[1];
            r2 = void 0;
            if (!(r9 === r2)) { block = 26; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r9 = Reflect.apply(r3, r4, []);
          case 26:
            r4 = arguments[2];
            if (!(r4 === r2)) { block = 35; continue; }
            r4 = false;
          case 35:
            r3 = env;
            if (r4) { block = 47; continue; }
            r1 = r3[6];
            block = 51; continue;
          case 47:
            r1 = r3[5];
          case 51:
            r5 = arg1;
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r5]);
            if (!r6) { block = 81; continue; }
            r0 = 0;
            if (r5 > r0) { block = 95; continue; }
          case 81:
            r6 = H.globalValue("Number");
            r6 = r6.POSITIVE_INFINITY;
            block = 116; continue;
          case 95:
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r5 = r9 - r5;
            r6 = Reflect.apply(r7, r8, [r0, r5]);
          case 116:
            if (r6 >= r1) { block = 147; continue; }
            r5 = H.globalValue("Math");
            r4 = r5.max;
            r2 = r3[4];
            r0 = r1 - r6;
            r4 = Reflect.apply(r4, r5, [r2, r0]);
            return r4;
          case 147:
            r2 = r3[4];
            return r2;
        }
      }
    }, env);
  }

  return make2171(void 0);
};
