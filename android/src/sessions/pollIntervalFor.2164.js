// Metro 2164 · pollIntervalFor
module.exports = function(H) {
  // F2165
  function make2165(env) {
    return H.capture(function module2164(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ACTIVE_POLL_INTERVAL_MS = void 0;
      exports.IDLE_POLL_INTERVAL_MS = void 0;
      exports.SIGNAL_POLL_INTERVAL_MS = void 0;
      exports.SLOW_POLL_INTERVAL_MS = void 0;
      exports.SUSPEND_RETRY_MS = void 0;
      exports.pollIntervalFor = make15260(scope);
      exports.pollPhaseOffsetMs = make15261(void 0);
      exports.pollTier = make15259(void 0);
      exports.ACTIVE_POLL_INTERVAL_MS = 15000;
      scope[0] = 15000;
      exports.IDLE_POLL_INTERVAL_MS = 60000;
      scope[1] = 60000;
      exports.SIGNAL_POLL_INTERVAL_MS = 45000;
      scope[2] = 45000;
      exports.SLOW_POLL_INTERVAL_MS = 300000;
      scope[3] = 300000;
      exports.SUSPEND_RETRY_MS = 30000;
      return void 0;
    }, env);
  }

  // F15259 · pollTier
  function make15259(env) {
    return H.capture(function pollTier(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r6 = r4.budget;
            r2 = null;
            r3 = r6 == r2;
            r5 = void 0;
            if (r3) { block = 26; continue; }
            r5 = r6.probeCadence;
          case 26:
            if (!(r5 == r2)) { block = 61; continue; }
            r7 = r4.stress;
            if (!(r7 == r2)) { block = 44; continue; }
            r7 = "good";
          case 44:
            r0 = 2;
            r6 = "good";
            if (!(r7 === r6)) { block = 58; continue; }
            r0 = 1;
          case 58:
            r5 = r0;
          case 61:
            r0 = 1;
            if (r5 > r0) { block = 96; continue; }
            r5 = r4.isCurrent;
            if (r5) { block = 90; continue; }
            r6 = r4.anyRunning;
            r5 = "idle";
            if (!r6) { block = 94; continue; }
          case 90:
            r5 = "active";
          case 94:
            return r5;
          case 96:
            r5 = r4.isCurrent;
            if (r5) { block = 124; continue; }
            r5 = r4.anyRunning;
            r4 = "slow";
            if (!r5) { block = 122; continue; }
            r4 = "idle";
          case 122:
            return r4;
          case 124:
            r4 = "active";
            return r4;
        }
      }
    }, env);
  }

  // F15260 · pollIntervalFor
  function make15260(env) {
    return H.capture(function pollIntervalFor(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.tier;
      r4 = "slow";
      if (!(r5 === r4)) {
        r4 = r3.signalLive;
        if (!(r4)) {
          r4 = r3.tier;
          r3 = "idle";
          if (!(r4 === r3)) {
            r0 = r2[0];
          } else {
            r0 = r2[1];
          }
          return r0;
        }
        r0 = r2[2];
        return r0;
      }
      r0 = r2[3];
      return r0;
    }, env);
  }

  // F15261 · pollPhaseOffsetMs
  function make15261(env) {
    return H.capture(function pollPhaseOffsetMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg2;
            r0 = 0;
            if (r5 > r0) { block = 11; continue; }
            return r0;
          case 11:
            r10 = arg1;
            r6 = r10.length;
            r4 = r0 < r6;
            r8 = 2166136261.0;
            r9 = globalThis;
            r2 = 16777619;
            r1 = 1;
            r0 = 0;
            r6 = r8;
            if (!r4) { block = 101; continue; }
          case 52:
            r7 = r10.charCodeAt;
            r7 = Reflect.apply(r7, r10, [r0]);
            r12 = r8 ^ r7;
            r11 = H.globalValue("Math");
            r7 = r11.imul;
            r8 = Reflect.apply(r7, r11, [r12, r2]);
            r0 = r0 + r1;
            r7 = r10.length;
            r6 = r8;
            if (r0 < r7) { block = 52; continue; }
          case 101:
            r1 = r6 >>> 0;
            r1 = r1 % r5;
            return r1;
        }
      }
    }, env);
  }

  return make2165(void 0);
};
