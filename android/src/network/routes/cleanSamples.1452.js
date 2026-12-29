// Metro 1452 · cleanSamples
module.exports = function(H) {
  // F1453
  function make1453(env) {
    return H.capture(function module1452(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_cleanSamples = make10221(void 0);
      scope[8] = fn_cleanSamples;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TIMEBASE_CEIL_MS = void 0;
      exports.TIMEBASE_DEFAULT_MS = void 0;
      exports.TIMEBASE_FLOOR_MS = void 0;
      exports.TIMEBASE_SAMPLES = void 0;
      exports.TUNNEL_BASELINE_DEFAULT_MS = void 0;
      exports.backoffStepMs = make10225(scope);
      exports.budgetMs = make10223(scope);
      exports.candidateProbeBudgetMs = make10224(void 0);
      exports.cleanSamples = fn_cleanSamples;
      exports.nextSamples = make10226(scope);
      exports.timebaseMs = make10222(scope);
      exports.TIMEBASE_FLOOR_MS = 2;
      scope[2] = 2;
      exports.TIMEBASE_CEIL_MS = 3000;
      scope[3] = 3000;
      exports.TIMEBASE_DEFAULT_MS = 80;
      scope[4] = 80;
      exports.TIMEBASE_SAMPLES = 7;
      scope[5] = 7;
      const value2 = {request: null, suspect: null, probe: null, writeGrace: null, discovery: null, tunnel: null};
      const value3 = {factor: 100, min: 4000, max: 30000};
      value2.request = value3;
      const value4 = {factor: 31, min: 1200, max: 8000};
      value2.suspect = value4;
      const value5 = {factor: 25, min: 800, max: 4000};
      value2.probe = value5;
      const value6 = {factor: 190, min: 5000, max: 60000};
      value2.writeGrace = value6;
      const value7 = {factor: 250, min: 5000, max: 120000};
      value2.discovery = value7;
      const value8 = {factor: 8, min: 4000, max: 60000};
      value2.tunnel = value8;
      scope[6] = value2;
      exports.TUNNEL_BASELINE_DEFAULT_MS = 1000;
      scope[7] = 1000;
      return void 0;
    }, env);
  }

  // F10221 · cleanSamples
  function make10221(env) {
    return H.capture(function cleanSamples(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r0 = [];
              if (r1) { block = 18; continue; }
              r1 = [];
            case 18:
              handler = -1;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = 0;
              r1 = globalThis;
            case 28:
              handler = -1;
              r7 = r4;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 106; continue; }
              handler = 99;
              r6 = r7;
              if (!(typeof r7 === "number")) { block = 97; continue; }
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r7 = r6;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (!r7) { block = 97; continue; }
              r7 = r6;
              if (r7 < r3) { block = 97; continue; }
              r8 = r0.push;
              r7 = r6;
              r7 = Reflect.apply(r8, r0, [r7]);
              block = 28; continue;
            case 97:
              handler = 99;
              block = 28; continue;
            case 99:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 106:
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

  // F10222 · timebaseMs
  function make10222(env) {
    return H.capture(function timebaseMs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = {};
      }
      r3 = env;
      r5 = r3[8];
      r4 = r4.samples;
      r5 = Reflect.apply(r5, r1, [r4]);
      r4 = r5.slice;
      r2 = r3[5];
      r0 = -r2;
      r5 = Reflect.apply(r4, r5, [r0]);
      r4 = r5.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[0];
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r4.medianOf;
        r8 = Reflect.apply(r4, r1, [r5]);
        r2 = r3[2];
        r1 = r3[3];
        r4 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.min;
        r7 = H.globalValue("Math");
        r4 = r7.max;
        r4 = Reflect.apply(r4, r7, [r8, r2]);
        r4 = Reflect.apply(r5, r6, [r4, r1]);
        return r4;
      }
      r1 = r3[4];
      return r1;
    }, env);
  }

  // F10223 · budgetMs
  function make10223(env) {
    return H.capture(function budgetMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arguments[1];
            r2 = void 0;
            if (!(r8 === r2)) { block = 11; continue; }
            r8 = {};
          case 11:
            r4 = env;
            r6 = arg1;
            r5 = r4[6];
            r5 = r5[r6];
            r10 = r5.factor;
            r11 = r5.min;
            r9 = r5.max;
            r5 = "tunnel";
            if (r6 === r5) { block = 184; continue; }
            r5 = r8;
            if (!(r5 === r2)) { block = 61; continue; }
            r5 = {};
          case 61:
            r6 = r4[8];
            r5 = r5.samples;
            r6 = Reflect.apply(r6, r2, [r5]);
            r5 = r6.slice;
            r3 = r4[5];
            r0 = -r3;
            r6 = Reflect.apply(r5, r6, [r0]);
            r5 = r6.length;
            r0 = 0;
            if (r5 === r0) { block = 178; continue; }
            r7 = r4[0];
            r5 = r4[1];
            r5 = r5[0];
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.medianOf;
            r13 = Reflect.apply(r5, r2, [r6]);
            r3 = r4[2];
            r2 = r4[3];
            r5 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r12 = H.globalValue("Math");
            r5 = r12.max;
            r5 = Reflect.apply(r5, r12, [r13, r3]);
            r7 = Reflect.apply(r6, r7, [r5, r2]);
            block = 182; continue;
          case 178:
            r7 = r4[4];
          case 182:
            block = 293; continue;
          case 184:
            r5 = r8.tunnelBaselineMs;
            if (!(typeof r5 === "number")) { block = 237; continue; }
            r5 = globalThis;
            r12 = H.globalValue("Number");
            r6 = r12.isFinite;
            r5 = r8.tunnelBaselineMs;
            r5 = Reflect.apply(r6, r12, [r5]);
            if (!r5) { block = 237; continue; }
            r5 = r8.tunnelBaselineMs;
            r0 = 0;
            if (r5 > r0) { block = 243; continue; }
          case 237:
            r13 = r4[7];
            block = 249; continue;
          case 243:
            r13 = r8.tunnelBaselineMs;
          case 249:
            r3 = r4[2];
            r2 = r4[3];
            r4 = globalThis;
            r6 = H.globalValue("Math");
            r5 = r6.min;
            r12 = H.globalValue("Math");
            r4 = r12.max;
            r4 = Reflect.apply(r4, r12, [r13, r3]);
            r7 = Reflect.apply(r5, r6, [r4, r2]);
          case 293:
            r4 = globalThis;
            r6 = H.globalValue("Math");
            r5 = r6.round;
            r7 = r7 * r10;
            r10 = r8.stress;
            r0 = 2.5;
            r8 = "dead";
            if (r10 === r8) { block = 355; continue; }
            r0 = 1;
            r8 = "shaky";
            if (!(r10 === r8)) { block = 355; continue; }
            r0 = 1.5;
          case 355:
            r0 = r7 * r0;
            r8 = H.globalValue("Math");
            r7 = r8.min;
            r10 = H.globalValue("Math");
            r4 = r10.max;
            r4 = Reflect.apply(r4, r10, [r0, r11]);
            r4 = Reflect.apply(r7, r8, [r4, r9]);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F10224 · candidateProbeBudgetMs
  function make10224(env) {
    return H.capture(function candidateProbeBudgetMs(rttMs) {
      if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs < 0) return 4000;
      return Math.round(Math.min(Math.max(rttMs * 25, 800), 10000));
    }, env);
  }

  // F10225 · backoffStepMs
  function make10225(env) {
    return H.capture(function backoffStepMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = arguments[1];
      r3 = void 0;
      if (!(!(r8 === r3))) {
        r8 = {};
      }
      r12 = arg1;
      r5 = globalThis;
      r9 = H.globalValue("Math");
      r7 = r9.max;
      r11 = H.globalValue("Math");
      r10 = r11.floor;
      r13 = H.globalValue("Number");
      r6 = r13.isFinite;
      r13 = Reflect.apply(r6, r13, [r12]);
      r0 = 0;
      r6 = 0;
      if (r13) {
        r6 = r12;
      }
      r6 = Reflect.apply(r10, r11, [r6]);
      r13 = Reflect.apply(r7, r9, [r0, r6]);
      r7 = r8;
      if (!(!(r7 === r3))) {
        r7 = {};
      }
      r6 = env;
      r9 = r6[8];
      r7 = r7.samples;
      r9 = Reflect.apply(r9, r3, [r7]);
      r7 = r9.slice;
      r4 = r6[5];
      r1 = -r4;
      r9 = Reflect.apply(r7, r9, [r1]);
      r7 = r9.length;
      if (!(r7 === r0)) {
        r10 = r6[0];
        r7 = r6[1];
        r7 = r7[0];
        r7 = Reflect.apply(r10, r3, [r7]);
        r7 = r7.medianOf;
        r12 = Reflect.apply(r7, r3, [r9]);
        r4 = r6[2];
        r3 = r6[3];
        r10 = H.globalValue("Math");
        r9 = r10.min;
        r11 = H.globalValue("Math");
        r7 = r11.max;
        r7 = Reflect.apply(r7, r11, [r12, r4]);
        r9 = Reflect.apply(r9, r10, [r7, r3]);
      } else {
        r9 = r6[4];
      }
      r0 = 375;
      r1 = r9 * r0;
      r10 = H.globalValue("Math");
      r7 = r10.min;
      r11 = H.globalValue("Math");
      r6 = r11.max;
      r0 = 6000;
      r6 = Reflect.apply(r6, r11, [r1, r0]);
      r0 = 120000;
      r10 = Reflect.apply(r7, r10, [r6, r0]);
      r0 = 12;
      r1 = r9 * r0;
      r11 = H.globalValue("Math");
      r7 = r11.pow;
      r12 = H.globalValue("Math");
      r6 = r12.min;
      r0 = 8;
      r6 = Reflect.apply(r6, r12, [r13, r0]);
      r2 = 2;
      r6 = Reflect.apply(r7, r11, [r2, r6]);
      r1 = r1 * r6;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r2 = r9 * r0;
      r0 = 400;
      r11 = Reflect.apply(r6, r7, [r0, r2]);
      r7 = H.globalValue("Math");
      r6 = r7.round;
      r9 = r8.stress;
      r0 = 2.5;
      r8 = "dead";
      if (!(r9 === r8)) {
        r0 = 1;
        r8 = "shaky";
        if (!(!(r9 === r8))) {
          r0 = 1.5;
        }
      }
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r12 = Reflect.apply(r8, r9, [r11, r10]);
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r11 = H.globalValue("Math");
      r5 = r11.max;
      r0 = r1 * r0;
      r5 = Reflect.apply(r5, r11, [r0, r12]);
      r5 = Reflect.apply(r8, r9, [r5, r10]);
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F10226 · nextSamples
  function make10226(env) {
    return H.capture(function nextSamples(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = arg2;
      r3 = r5[8];
      r1 = void 0;
      r2 = arg1;
      r3 = Reflect.apply(r3, r1, [r2]);
      r2 = r3.slice;
      r1 = r5[5];
      r0 = 1;
      r0 = r1 - r0;
      r0 = -r0;
      r2 = Reflect.apply(r2, r3, [r0]);
      if (!(!(typeof r4 === "number"))) {
        r3 = globalThis;
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (r3) {
          r0 = 0;
          if (!(r4 < r0)) {
            r3 = [];
            r8 = r3;
            r7 = r2;
            r6 = 0;
            r0 = H.append(r8, r7, r6);
            H.own(r3, r0, r4, true);
            return r3;
          }
        }
      }
      return r2;
    }, env);
  }

  return make1453(void 0);
};
