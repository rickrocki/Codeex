// Metro 2393 · channelChanges
module.exports = function(H) {
  // F2394
  function make2394(env) {
    return H.capture(function module2393(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LATENCY_BREAK_GAP_MS = void 0;
      exports.LATENCY_FAILURE_TICK_WIDTH = void 0;
      exports.LATENCY_SERIES_WINDOW_MS = void 0;
      exports.channelChanges = make16572(void 0);
      exports.latencyFailureRuns = make16569(void 0);
      exports.latencyFailureTicks = make16571(scope);
      exports.latencySamplesInWindow = make16567(void 0);
      exports.latencySeriesPath = make16570(scope);
      exports.latencyStats = make16568(void 0);
      exports.LATENCY_SERIES_WINDOW_MS = 300000;
      exports.LATENCY_BREAK_GAP_MS = 120000;
      scope[2] = 120000;
      scope[3] = 2;
      const get_5 = 1.5;
      exports.LATENCY_FAILURE_TICK_WIDTH = get_5;
      scope[4] = get_5;
      return void 0;
    }, env);
  }

  // F16567 · latencySamplesInWindow
  function make16567(env) {
    return H.capture(function latencySamplesInWindow(arg1, arg2) {
      const scope = H.scope(env);
      const get_fromAt = arg2.fromAt;
      scope[0] = get_fromAt;
      const get_toAt = arg2.toAt;
      scope[1] = get_toAt;
      const get_filter = arg1.filter;
      const value = make27131(scope);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F16568 · latencyStats
  function make16568(env) {
    return H.capture(function latencyStats(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r5 = arg1;
      r6 = [];
      r4[0] = r6;
      r0 = 0;
      r4[1] = r0;
      r7 = r5.forEach;
      r3 = make27132(r4);
      r3 = Reflect.apply(r7, r5, [r3]);
      r3 = r6.length;
      if (!(r3 === r0)) {
        r7 = r6.reduce;
        r2 = void 0;
        r3 = make27133(r2);
        r7 = Reflect.apply(r7, r6, [r3, r0]);
        r3 = {total: null, ok: null, failed: null, fastest: null, slowest: null, average: null};
        r8 = r5.length;
        r3.total = r8;
        r8 = r6.length;
        r3.ok = r8;
        r1 = r4[1];
        r3.failed = r1;
        r8 = globalThis;
        r11 = H.globalValue("Math");
        r10 = r11.min;
        r9 = [];
        r14 = r9;
        r13 = r6;
        r12 = 0;
        r1 = H.append(r14, r13, r12);
        r14 = r10;
        r13 = r9;
        r12 = r11;
        r9 = Reflect.apply(r14, r12, r13);
        r3.fastest = r9;
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r8 = [];
        r14 = r8;
        r13 = r6;
        r12 = 0;
        r0 = H.append(r14, r13, r12);
        r14 = r9;
        r13 = r8;
        r12 = r10;
        r8 = Reflect.apply(r14, r12, r13);
        r3.slowest = r8;
        r6 = r6.length;
        r6 = r7 / r6;
        r3.average = r6;
        return r3;
      }
      r3 = {total: null, ok: 0, failed: null};
      r5 = r5.length;
      r3.total = r5;
      r0 = r4[1];
      r3.failed = r0;
      return r3;
    }, env);
  }

  // F16569 · latencyFailureRuns
  function make16569(env) {
    return H.capture(function latencyFailureRuns(arg1) {
      const scope = H.scope(env);
      scope[0] = 0;
      scope[1] = false;
      const get_forEach = arg1.forEach;
      const value = make27134(scope);
      Reflect.apply(get_forEach, arg1, [value]);
      return scope[0];
    }, env);
  }

  // F16570 · latencySeriesPath
  function make16570(env) {
    return H.capture(function latencySeriesPath(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_width = arg2.width;
      scope[1] = get_width;
      const get_height = arg2.height;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = get_height - 4;
      const value2 = Reflect.apply(get_max, global_Math, [1, value]);
      scope[2] = value2;
      const value3 = [];
      scope[3] = value3;
      scope[4] = null;
      scope[5] = false;
      const get_forEach = arg1.forEach;
      const value4 = make27135(scope);
      Reflect.apply(get_forEach, arg1, [value4]);
      const get_join = value3.join;
      return Reflect.apply(get_join, value3, [" "]);
    }, env);
  }

  // F16571 · latencyFailureTicks
  function make16571(env) {
    return H.capture(function latencyFailureTicks(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = [];
      scope[1] = value;
      const get_forEach = arg1.forEach;
      const value2 = make27136(scope);
      Reflect.apply(get_forEach, arg1, [value2]);
      return value;
    }, env);
  }

  // F16572 · channelChanges
  function make16572(env) {
    return H.capture(function channelChanges(arg1) {
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const get_forEach = arg1.forEach;
      const value2 = make27137(scope);
      Reflect.apply(get_forEach, arg1, [value2]);
      return value;
    }, env);
  }

  // F27131
  function make27131(env) {
    return H.capture(function fn27131(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.at;
      r4 = r2[0];
      r0 = r5 >= r4;
      if (r0) {
        r3 = r3.at;
        r2 = r2[1];
        r0 = r3 <= r2;
      }
      return r0;
    }, env);
  }

  // F27132
  function make27132(env) {
    return H.capture(function fn27132(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r5 = r3.ms;
            if (!(typeof r5 === "number")) { block = 59; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r5 = r3.ms;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!r5) { block = 59; continue; }
            r5 = r3.ms;
            r0 = 0;
            if (r5 >= r0) { block = 76; continue; }
          case 59:
            r1 = r4[1];
            r0 = 1;
            r0 = r1 + r0;
            r4[1] = r0;
            block = 96; continue;
          case 76:
            r5 = r4[0];
            r4 = r5.push;
            r3 = r3.ms;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 96:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F27133
  function make27133(env) {
    return H.capture(function fn27133(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F27134
  function make27134(env) {
    return H.capture(function fn27134(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r6 = r4.ms;
      r5 = typeof r6 === "number";
      if (!(!(typeof r6 === "number"))) {
        r6 = globalThis;
        r8 = H.globalValue("Number");
        r7 = r8.isFinite;
        r6 = r4.ms;
        r5 = Reflect.apply(r7, r8, [r6]);
      }
      if (r5) {
        r4 = r4.ms;
        r0 = 0;
        r5 = r4 >= r0;
      }
      r4 = env;
      r2 = !r5;
      if (!(r5)) {
        r3 = r4[1];
        if (!(r3)) {
          r1 = r4[0];
          r0 = 1;
          r0 = r1 + r0;
          r4[0] = r0;
        }
      }
      r4[1] = r2;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F27135
  function make27135(env) {
    return H.capture(function fn27135(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = arg1;
      r5 = r6.ms;
      r7 = typeof r5 === "number";
      if (!(!(typeof r5 === "number"))) {
        r5 = globalThis;
        r9 = H.globalValue("Number");
        r8 = r9.isFinite;
        r5 = r6.ms;
        r7 = Reflect.apply(r8, r9, [r5]);
      }
      if (r7) {
        r5 = r6.ms;
        r0 = 0;
        r7 = r5 >= r0;
      }
      r5 = env;
      if (!(r7)) {
        r2 = false;
        r5[5] = r2;
      } else {
        r7 = r5[4];
        if (!(r7)) {
          r7 = globalThis;
          r7 = H.globalValue("Number");
          r7 = r7.POSITIVE_INFINITY;
        } else {
          r9 = r6.at;
          r8 = r5[4];
          r8 = r8.at;
          r7 = r9 - r8;
        }
        r2 = r5[5];
        if (r2) {
          r8 = env.p;
          r3 = r8[2];
          r2 = r7 <= r3;
        }
        r10 = r6.at;
        r7 = r5[0];
        r13 = r5[1];
        r8 = r7.fromAt;
        r9 = r7.toAt;
        r7 = globalThis;
        r12 = H.globalValue("Math");
        r11 = r12.max;
        r9 = r9 - r8;
        r1 = 1;
        r9 = Reflect.apply(r11, r12, [r1, r9]);
        r8 = r10 - r8;
        r8 = r8 / r9;
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r12 = H.globalValue("Math");
        r11 = r12.min;
        r8 = r8 * r13;
        r8 = Reflect.apply(r11, r12, [r13, r8]);
        r0 = 0;
        r11 = Reflect.apply(r9, r10, [r0, r8]);
        r8 = env.p;
        r3 = r8[3];
        r9 = r8[0];
        r8 = r8[1];
        r8 = r8[0];
        r4 = void 0;
        r8 = Reflect.apply(r9, r4, [r8]);
        r9 = r8.latencyRatio;
        r8 = r6.ms;
        r9 = Reflect.apply(r9, r4, [r8]);
        r8 = r5[2];
        r8 = r9 * r8;
        r0 = r3 + r8;
        r9 = r5[3];
        r8 = r9.push;
        r14 = "M";
        if (r2) {
          r14 = "L";
        }
        r10 = r11.toFixed;
        r17 = Reflect.apply(r10, r11, [r1]);
        r10 = r0.toFixed;
        r15 = Reflect.apply(r10, r0, [r1]);
        r7 = H.globalValue("HermesInternal");
        r11 = r7.concat;
        r16 = " ";
        r19 = "";
        r18 = r14;
        r7 = Reflect.apply(r11, r19, [r18, r17, r16, r15]);
        r7 = Reflect.apply(r8, r9, [r7]);
        r2 = true;
        r5[5] = r2;
      }
      r5[4] = r6;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F27136
  function make27136(env) {
    return H.capture(function fn27136(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r5 = r4.ms;
            r3 = typeof r5 === "number";
            if (!(typeof r5 === "number")) { block = 46; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r5 = r4.ms;
            r3 = Reflect.apply(r6, r7, [r5]);
          case 46:
            if (!r3) { block = 61; continue; }
            r5 = r4.ms;
            r0 = 0;
            r3 = r5 >= r0;
          case 61:
            if (r3) { block = 229; continue; }
            r3 = env;
            r6 = r4.at;
            r5 = r3[0];
            r9 = r5.width;
            r4 = r5.fromAt;
            r5 = r5.toAt;
            r7 = globalThis;
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r5 = r5 - r4;
            r0 = 1;
            r5 = Reflect.apply(r8, r10, [r0, r5]);
            r4 = r6 - r4;
            r4 = r4 / r5;
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r8 = H.globalValue("Math");
            r7 = r8.min;
            r4 = r4 * r9;
            r4 = Reflect.apply(r7, r8, [r9, r4]);
            r1 = 0;
            r5 = Reflect.apply(r5, r6, [r1, r4]);
            r4 = r3[1];
            r3 = r4.length;
            if (!(r3 > r1)) { block = 211; continue; }
            r3 = r4.length;
            r0 = r3 - r0;
            r3 = r4[r0];
            r3 = r5 - r3;
            r6 = env.p;
            r2 = r6[4];
            if (r3 < r2) { block = 225; continue; }
          case 211:
            r3 = r4.push;
            r3 = Reflect.apply(r3, r4, [r5]);
            r2 = void 0;
            return r2;
          case 225:
            r2 = void 0;
            return r2;
          case 229:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F27137
  function make27137(env) {
    return H.capture(function fn27137(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r3 = r7.channel;
            if (!r3) { block = 170; continue; }
            r1 = "unknown";
            if (r3 === r1) { block = 170; continue; }
            r0 = void 0;
            r1 = "lan";
            r2 = void 0;
            if (!(r3 === r1)) { block = 42; continue; }
            r2 = r7.kind;
          case 42:
            r1 = env;
            r4 = r1[1];
            if (!(r3 === r4)) { block = 61; continue; }
            r4 = r1[2];
            if (r2 === r4) { block = 168; continue; }
          case 61:
            r6 = r1[0];
            r5 = r6.push;
            r4 = {at: null, channel: null};
            r7 = r7.at;
            r4.at = r7;
            r4.channel = r3;
            if (r2) { block = 96; continue; }
            r7 = {};
            block = 109; continue;
          case 96:
            r8 = {kind: null};
            r8.kind = r2;
            r7 = r8;
          case 109:
            r11 = r4;
            r10 = r7;
            r7 = H.spread(r11, r10);
            r9 = r1[1];
            if (r9) { block = 130; continue; }
            r7 = {};
            block = 143; continue;
          case 130:
            r8 = {previous: null};
            r8.previous = r9;
            r7 = r8;
          case 143:
            r11 = r4;
            r10 = r7;
            r7 = H.spread(r11, r10);
            r4 = Reflect.apply(r5, r6, [r4]);
            r1[1] = r3;
            r1[2] = r2;
            return r0;
          case 168:
            return r0;
          case 170:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make2394(void 0);
};
