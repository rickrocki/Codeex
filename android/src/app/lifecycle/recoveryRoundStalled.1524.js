// Metro 1524 · recoveryRoundStalled
module.exports = function(H) {
  // F1525
  function make1525(env) {
    return H.capture(function module1524(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RECOVERY_RETRY_LIMIT = void 0;
      exports.RECOVERY_ROUND_BUDGET_MS = void 0;
      exports.RESUME_AUTO_RETRY_MS = void 0;
      exports.RESUME_BANNER_SHOW_DELAY_MS = void 0;
      exports.RESUME_LONG_GAP_MS = void 0;
      exports.RESUME_STALLED_MS = void 0;
      exports.recoveryRoundStalled = make10990(scope);
      exports.resumeHasTarget = make10989(void 0);
      exports.resumeKindOf = make10988(scope);
      exports.resumePickedUp = make10987(void 0);
      exports.RESUME_LONG_GAP_MS = 30000;
      scope[0] = 30000;
      exports.RECOVERY_ROUND_BUDGET_MS = 12000;
      scope[1] = 12000;
      exports.RECOVERY_RETRY_LIMIT = 3;
      exports.RESUME_STALLED_MS = 8000;
      exports.RESUME_AUTO_RETRY_MS = 8000;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_SYNC_NOTICE_SHOW_DELAY_MS = imported.SYNC_NOTICE_SHOW_DELAY_MS;
      exports.RESUME_BANNER_SHOW_DELAY_MS = get_SYNC_NOTICE_SHOW_DELAY_MS;
      return void 0;
    }, env);
  }

  // F10987 · resumePickedUp
  function make10987(env) {
    return H.capture(function resumePickedUp(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.signal;
      r1 = void 0;
      r0 = r4 !== r1;
      if (!(r0)) {
        r4 = r3.list;
        r0 = r4 !== r1;
      }
      if (!(r0)) {
        r3 = r3.stream;
        r0 = r3 !== r1;
      }
      return r0;
    }, env);
  }

  // F10988 · resumeKindOf
  function make10988(env) {
    return H.capture(function resumeKindOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r6 = r2.backgroundedAt;
      r3 = r2.now;
      r4 = globalThis;
      r7 = H.globalValue("Number");
      r5 = r7.isFinite;
      r5 = Reflect.apply(r5, r7, [r6]);
      if (r5) {
        r0 = 0;
        if (!(r6 <= r0)) {
          r7 = H.globalValue("Number");
          r5 = r7.isFinite;
          r5 = Reflect.apply(r5, r7, [r3]);
          if (!(r5)) {
            r1 = null;
            return r1;
          }
          r5 = H.globalValue("Math");
          r4 = r5.max;
          r3 = r3 - r6;
          r3 = Reflect.apply(r4, r5, [r0, r3]);
          r2 = r2.longGapMs;
          r1 = null;
          if (!(!(r2 == r1))) {
            r4 = env;
            r2 = r4[0];
          }
          r1 = r3 >= r2;
          r2 = "brief";
          if (r1) {
            r2 = "long";
          }
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F10989 · resumeHasTarget
  function make10989(env) {
    return H.capture(function resumeHasTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (r2) {
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F10990 · recoveryRoundStalled
  function make10990(env) {
    return H.capture(function recoveryRoundStalled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = r2.roundStartedAt;
            r6 = r2.landedAt;
            r3 = r2.now;
            r5 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r4]);
            if (!r7) { block = 130; continue; }
            r0 = 0;
            if (r4 <= r0) { block = 130; continue; }
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            if (!r7) { block = 74; continue; }
            if (r6 >= r4) { block = 126; continue; }
          case 74:
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r3]);
            if (r5) { block = 97; continue; }
            r1 = false;
            return r1;
          case 97:
            r3 = r3 - r4;
            r2 = r2.budgetMs;
            r1 = null;
            if (!(r2 == r1)) { block = 120; continue; }
            r4 = env;
            r2 = r4[1];
          case 120:
            r1 = r3 >= r2;
            return r1;
          case 126:
            r1 = false;
            return r1;
          case 130:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  return make1525(void 0);
};
