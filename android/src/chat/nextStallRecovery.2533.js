// Metro 2533 · nextStallRecovery
module.exports = function(H) {
  // F2534
  function make2534(env) {
    return H.capture(function module2533(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.INITIAL_STALL_RECOVERY = void 0;
      exports.STREAM_STALL_BACKOFF_CAP_MS = void 0;
      exports.STREAM_STALL_CHECK_MS = void 0;
      exports.STREAM_STALL_RECOVER_MS = void 0;
      exports.nextStallRecovery = make17286(void 0);
      exports.shouldRecoverStall = make17285(scope);
      exports.stallBackoffMs = make17284(scope);
      exports.STREAM_STALL_RECOVER_MS = 25000;
      scope[0] = 25000;
      exports.STREAM_STALL_BACKOFF_CAP_MS = 240000;
      scope[1] = 240000;
      exports.STREAM_STALL_CHECK_MS = 3000;
      const value2 = {tries: 0, lastAt: 0};
      exports.INITIAL_STALL_RECOVERY = value2;
      return void 0;
    }, env);
  }

  // F17284 · stallBackoffMs
  function make17284(env) {
    return H.capture(function stallBackoffMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r4 = Reflect.apply(r4, r5, [r7]);
      r0 = 0;
      r5 = 0;
      if (r4) {
        r1 = r7 > r0;
        r5 = 0;
        if (r1) {
          r6 = H.globalValue("Math");
          r4 = r6.floor;
          r5 = Reflect.apply(r4, r6, [r7]);
        }
      }
      r6 = env;
      r4 = H.globalValue("Math");
      r3 = r4.min;
      r1 = r6[1];
      r2 = r6[0];
      r9 = 2;
      r8 = r5;
      r0 = r9 ** r8;
      r0 = r2 * r0;
      r3 = Reflect.apply(r3, r4, [r1, r0]);
      return r3;
    }, env);
  }

  // F17285 · shouldRecoverStall
  function make17285(env) {
    return H.capture(function shouldRecoverStall(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r10 = r4.running;
            r7 = r4.lastFrameAt;
            r6 = r4.now;
            r5 = r4.state;
            r9 = r4.connected;
            r8 = r4.toolRunning;
            r4 = r4.thinking;
            if (!r10) { block = 48; continue; }
            if (r9) { block = 52; continue; }
          case 48:
            r1 = false;
            return r1;
          case 52:
            r1 = true;
            if (r8 === r1) { block = 306; continue; }
            if (r4 === r1) { block = 306; continue; }
            r4 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r7]);
            if (!r8) { block = 302; continue; }
            r0 = 0;
            if (r7 <= r0) { block = 302; continue; }
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 124; continue; }
            r2 = false;
            return r2;
          case 124:
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r8 = r5.tries;
            r8 = Reflect.apply(r9, r10, [r8]);
            r10 = 0;
            if (!r8) { block = 172; continue; }
            r8 = r5.tries;
            r2 = r8 > r0;
            r10 = 0;
            if (!r2) { block = 172; continue; }
            r10 = r5.tries;
          case 172:
            r8 = env;
            r7 = r6 - r7;
            r3 = r8[0];
            if (r7 < r3) { block = 298; continue; }
            r7 = r5.lastAt;
            if (!(r7 > r0)) { block = 292; continue; }
            r5 = r5.lastAt;
            r5 = r6 - r5;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r10]);
            r7 = 0;
            if (!r6) { block = 253; continue; }
            r2 = r10 > r0;
            r7 = 0;
            if (!r2) { block = 253; continue; }
            r9 = H.globalValue("Math");
            r6 = r9.floor;
            r7 = Reflect.apply(r6, r9, [r10]);
          case 253:
            r6 = H.globalValue("Math");
            r4 = r6.min;
            r2 = r8[1];
            r12 = 2;
            r11 = r7;
            r0 = r12 ** r11;
            r0 = r3 * r0;
            r4 = Reflect.apply(r4, r6, [r2, r0]);
            if (r5 < r4) { block = 294; continue; }
          case 292:
            return r1;
          case 294:
            r1 = false;
            return r1;
          case 298:
            r1 = false;
            return r1;
          case 302:
            r1 = false;
            return r1;
          case 306:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F17286 · nextStallRecovery
  function make17286(env) {
    return H.capture(function nextStallRecovery(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r3 = r2.tries;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0;
      r4 = 0;
      if (r3) {
        r3 = r2.tries;
        r1 = r3 > r0;
        r4 = 0;
        if (r1) {
          r4 = r2.tries;
        }
      }
      r3 = arg2;
      r2 = {tries: null, lastAt: null};
      r0 = 1;
      r4 = r4 + r0;
      r2.tries = r4;
      r2.lastAt = r3;
      return r2;
    }, env);
  }

  return make2534(void 0);
};
