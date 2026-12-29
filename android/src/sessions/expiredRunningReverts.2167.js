// Metro 2167 · expiredRunningReverts
module.exports = function(H) {
  // F2168
  function make2168(env) {
    return H.capture(function module2167(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.expiredRunningReverts = make15283(void 0);
      exports.paintedRunning = make15282(void 0);
      exports.pickListedRunning = make15281(void 0);
      exports.pickRunningClaim = make15280(void 0);
      return void 0;
    }, env);
  }

  // F15280 · pickRunningClaim
  function make15280(env) {
    return H.capture(function pickRunningClaim(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r2 = arg2;
      if (!(r1)) {
        r0 = null;
        r3 = r2;
        if (!(!(r2 == r0))) {
          r3 = null;
        }
        return r3;
      }
      if (!(r2)) {
        return r1;
      }
      r4 = r2.at;
      r3 = r1.at;
      if (!(!(r4 > r3))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F15281 · pickListedRunning
  function make15281(env) {
    return H.capture(function pickListedRunning(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = arg3;
      if (r3) {
        r2 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r4 = r3.at;
        r4 = Reflect.apply(r5, r6, [r4]);
        if (r4) {
          r4 = r3.at;
          r0 = 0;
          if (!(r4 <= r0)) {
            r5 = arg2;
            r4 = H.globalValue("Number");
            r2 = r4.isFinite;
            r2 = Reflect.apply(r2, r4, [r5]);
            if (r2) {
              if (!(r5 <= r0)) {
                r4 = r3.at;
                r2 = r1;
                if (!(!(r4 > r5))) {
                  r2 = r3.running;
                }
                return r2;
              }
            }
            return r1;
          }
        }
      }
      return r1;
    }, env);
  }

  // F15282 · paintedRunning
  function make15282(env) {
    return H.capture(function paintedRunning(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.listed;
            r7 = r5.listedAt;
            r8 = r5.liveAt;
            r3 = r5.liveRunning;
            r2 = r5.claim;
            r5 = r5.now;
            r9 = r2.at;
            r0 = 0;
            r6 = 0;
            if (!(typeof r9 === "number")) { block = 88; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r9 = r2.at;
            r9 = Reflect.apply(r10, r11, [r9]);
            r6 = 0;
            if (!r9) { block = 88; continue; }
            r6 = r2.at;
          case 88:
            if (!(r8 > r0)) { block = 96; continue; }
            if (r8 > r6) { block = 173; continue; }
          case 96:
            if (!(r7 > r0)) { block = 104; continue; }
            if (r7 > r6) { block = 161; continue; }
          case 104:
            r6 = r2.running;
            r1 = true;
            if (!(r6 === r1)) { block = 149; continue; }
            r2 = r2.expiresAt;
            if (r2 > r5) { block = 137; continue; }
            r2 = {running: null, settled: true};
            r2.running = r4;
            return r2;
          case 137:
            r2 = {running: true, settled: false};
            return r2;
          case 149:
            r2 = {running: false, settled: false};
            return r2;
          case 161:
            r2 = {running: null, settled: true};
            r2.running = r4;
            return r2;
          case 173:
            r2 = {running: null, settled: true};
            r2.running = r3;
            return r2;
        }
      }
    }, env);
  }

  // F15283 · expiredRunningReverts
  function make15283(env) {
    return H.capture(function expiredRunningReverts(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg2;
              r4 = arg3;
              r3 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = [];
              r1 = arg1;
              r2 = H.begin(r1);
            case 22:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r3) { block = 110; continue; }
              handler = 103;
              r7 = r8;
              r8 = r8.expiresAt;
              if (r8 > r4) { block = 101; continue; }
              r8 = r7;
              r8 = r8.sessionId;
              r8 = Reflect.apply(r5, r3, [r8]);
              r6 = r8;
              if (!r8) { block = 99; continue; }
              r8 = r6;
              r8 = r8.running;
              if (r8) { block = 99; continue; }
              r9 = r0.push;
              r8 = r7;
              r8 = r8.sessionId;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 22; continue;
            case 99:
              handler = 103;
              block = 22; continue;
            case 101:
              handler = 103;
              block = 22; continue;
            case 103:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 110:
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

  return make2168(void 0);
};
