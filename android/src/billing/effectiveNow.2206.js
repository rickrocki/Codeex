// Metro 2206 · effectiveNow
module.exports = function(H) {
  // F2207
  function make2207(env) {
    return H.capture(function module2206(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_TRIAL = void 0;
      exports.TRIAL_MS = void 0;
      exports.effectiveNow = make15590(void 0);
      exports.isTrialExpired = make15594(scope);
      exports.observeClock = make15589(void 0);
      exports.parseTrialState = make15597(scope);
      exports.remainingMs = make15595(scope);
      exports.remainingParts = make15596(void 0);
      exports.resetTrialForPaidMode = make15591(void 0);
      exports.tightenTrialStart = make15592(void 0);
      exports.trialNeverExpires = make15593(void 0);
      const get_0 = 2592000000.0;
      exports.TRIAL_MS = get_0;
      scope[0] = get_0;
      const value2 = {startedAt: null, maxSeenAt: 0, paidResetAt: null};
      exports.EMPTY_TRIAL = value2;
      scope[1] = value2;
      return void 0;
    }, env);
  }

  // F15589 · observeClock
  function make15589(env) {
    return H.capture(function observeClock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = arg1;
      r2 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("Number");
      r1 = r3.isFinite;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (r1) {
        r1 = r0.maxSeenAt;
        if (!(r2 <= r1)) {
          r1 = {};
          r5 = r1;
          r4 = r0;
          r3 = H.spread(r5, r4);
          H.own(r1, "maxSeenAt", r2);
          return r1;
        }
      }
      return r0;
    }, env);
  }

  // F15590 · effectiveNow
  function make15590(env) {
    return H.capture(function effectiveNow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = arg2;
      r2 = globalThis;
      r3 = H.globalValue("Number");
      r2 = r3.isFinite;
      r3 = Reflect.apply(r2, r3, [r0]);
      r2 = r1.maxSeenAt;
      if (!(r3)) {
        return r2;
      }
      if (!(r0 > r2)) {
        r0 = r1.maxSeenAt;
      }
      return r0;
    }, env);
  }

  // F15591 · resetTrialForPaidMode
  function make15591(env) {
    return H.capture(function resetTrialForPaidMode(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r2 = arg3;
      if (r2) {
        r2 = r1.paidResetAt;
        r0 = null;
        if (!(!(r2 === r0))) {
          r3 = arg2;
          r2 = globalThis;
          r5 = H.globalValue("Number");
          r4 = r5.isFinite;
          r5 = Reflect.apply(r4, r5, [r3]);
          r4 = r1;
          if (r5) {
            r5 = r1.maxSeenAt;
            r4 = r1;
            if (!(r3 <= r5)) {
              r5 = {};
              r8 = r5;
              r7 = r1;
              r6 = H.spread(r8, r7);
              H.own(r5, "maxSeenAt", r3);
              r4 = r5;
            }
          }
          r5 = H.globalValue("Number");
          r2 = r5.isFinite;
          r2 = Reflect.apply(r2, r5, [r3]);
          r6 = r4.maxSeenAt;
          if (!(r2)) {
            r5 = r6;
          } else {
            r2 = r3;
            if (!(r2 > r6)) {
              r2 = r4.maxSeenAt;
            }
            r5 = r2;
          }
          r2 = {startedAt: null, maxSeenAt: null, paidResetAt: null};
          r2.startedAt = r5;
          r4 = r4.maxSeenAt;
          r2.maxSeenAt = r4;
          r2.paidResetAt = r3;
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F15592 · tightenTrialStart
  function make15592(env) {
    return H.capture(function tightenTrialStart(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = arg2;
            r1 = null;
            if (r4 === r1) { block = 103; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Number");
            r3 = r5.isFinite;
            r3 = Reflect.apply(r3, r5, [r4]);
            if (!r3) { block = 103; continue; }
            r0 = 0;
            if (r4 <= r0) { block = 103; continue; }
            r3 = r2.startedAt;
            if (r3 === r1) { block = 59; continue; }
            r3 = r2.startedAt;
            if (r3 <= r4) { block = 101; continue; }
          case 59:
            r3 = {};
            r7 = r3;
            r6 = r2;
            r5 = H.spread(r7, r6);
            H.own(r3, "startedAt", r4);
            r5 = r2.maxSeenAt;
            if (!(r5 > r4)) { block = 93; continue; }
            r4 = r2.maxSeenAt;
          case 93:
            H.own(r3, "maxSeenAt", r4);
            return r3;
          case 101:
            return r2;
          case 103:
            return r2;
        }
      }
    }, env);
  }

  // F15593 · trialNeverExpires
  function make15593(env) {
    return H.capture(function trialNeverExpires(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.testBuild;
      if (!(r1)) {
        r3 = r2.packageName;
        r1 = typeof r3 === "string";
        if (!(!(typeof r3 === "string"))) {
          r4 = r2.packageName;
          r3 = r4.endsWith;
          r2 = ".debug";
          r1 = Reflect.apply(r3, r4, [r2]);
        }
        return r1;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F15594 · isTrialExpired
  function make15594(env) {
    return H.capture(function isTrialExpired(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.startedAt;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = arg2;
        r3 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r3 = Reflect.apply(r3, r4, [r2]);
        r4 = r1.maxSeenAt;
        if (!(r3)) {
          r3 = r4;
        } else {
          if (!(r2 > r4)) {
            r2 = r1.maxSeenAt;
          }
          r3 = r2;
        }
        r2 = env;
        r1 = r1.startedAt;
        r1 = r3 - r1;
        r0 = r2[0];
        r0 = r1 >= r0;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F15595 · remainingMs
  function make15595(env) {
    return H.capture(function remainingMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r7 = arg1;
      r4 = r7.startedAt;
      r2 = null;
      if (!(r4 === r2)) {
        r6 = arg2;
        r4 = r7.startedAt;
        r2 = r3[0];
        r5 = r4 + r2;
        r4 = globalThis;
        r8 = H.globalValue("Number");
        r4 = r8.isFinite;
        r4 = Reflect.apply(r4, r8, [r6]);
        r8 = r7.maxSeenAt;
        if (!(r4)) {
          r4 = r8;
        } else {
          if (!(r6 > r8)) {
            r6 = r7.maxSeenAt;
          }
          r4 = r6;
        }
        r1 = r5 - r4;
        r0 = 0;
        if (!(!(r0 < r1))) {
          r0 = r1;
        }
        return r0;
      }
      r2 = r3[0];
      return r2;
    }, env);
  }

  // F15596 · remainingParts
  function make15596(env) {
    return H.capture(function remainingParts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r3 = {kind: "forever", value: 0};
        return r3;
      }
      r0 = 0;
      if (!(r5 <= r0)) {
        r4 = H.globalValue("Math");
        r3 = r4.floor;
        r0 = 86400000;
        r0 = r5 / r0;
        r3 = Reflect.apply(r3, r4, [r0]);
        r0 = 1;
        if (!(r3 >= r0)) {
          r4 = H.globalValue("Math");
          r2 = r4.floor;
          r1 = 3600000;
          r1 = r5 / r1;
          r4 = Reflect.apply(r2, r4, [r1]);
          if (!(r4 >= r0)) {
            r2 = {kind: "lastDay", value: 0};
            return r2;
          }
          r2 = {kind: "hours", value: null};
          r2.value = r4;
          return r2;
        }
        r2 = {kind: "days", value: null};
        r2.value = r3;
        return r2;
      }
      r2 = {kind: "expired", value: 0};
      return r2;
    }, env);
  }

  // F15597 · parseTrialState
  function make15597(env) {
    return H.capture(function parseTrialState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r3 = r5.startedAt;
          r1 = null;
          r6 = null;
          if (!(!(typeof r3 === "number"))) {
            r3 = globalThis;
            r7 = H.globalValue("Number");
            r4 = r7.isFinite;
            r3 = r5.startedAt;
            r3 = Reflect.apply(r4, r7, [r3]);
            r6 = null;
            if (r3) {
              r3 = r5.startedAt;
              r0 = 0;
              r2 = r3 > r0;
              r6 = null;
              if (r2) {
                r6 = r5.startedAt;
              }
            }
          }
          r3 = r5.maxSeenAt;
          r0 = 0;
          r7 = 0;
          if (!(!(typeof r3 === "number"))) {
            r3 = globalThis;
            r8 = H.globalValue("Number");
            r4 = r8.isFinite;
            r3 = r5.maxSeenAt;
            r3 = Reflect.apply(r4, r8, [r3]);
            r7 = 0;
            if (r3) {
              r3 = r5.maxSeenAt;
              r2 = r3 > r0;
              r7 = 0;
              if (r2) {
                r7 = r5.maxSeenAt;
              }
            }
          }
          r3 = {startedAt: null, maxSeenAt: null, paidResetAt: null};
          r3.startedAt = r6;
          r4 = r7;
          if (!(r6 === r1)) {
            r4 = r7;
            if (!(!(r6 > r4))) {
              r4 = r6;
            }
          }
          r3.maxSeenAt = r4;
          r6 = r5.paidResetAt;
          r4 = null;
          if (!(!(typeof r6 === "number"))) {
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r6 = r5.paidResetAt;
            r6 = Reflect.apply(r7, r8, [r6]);
            r4 = null;
            if (r6) {
              r6 = r5.paidResetAt;
              r2 = r6 > r0;
              r4 = null;
              if (r2) {
                r4 = r5.paidResetAt;
              }
            }
          }
          r3.paidResetAt = r4;
          return r3;
        }
      }
      r3 = env;
      r3 = r3[1];
      return r3;
    }, env);
  }

  return make2207(void 0);
};
