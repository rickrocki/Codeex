// Metro 2392 · clearLatencyHistory
module.exports = function(H) {
  // F2393
  function make2393(env) {
    return H.capture(function module2392(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[11] = make16555(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_LATENCY_SAMPLES = void 0;
      exports.LATENCY_HISTORY_WINDOW_MS = void 0;
      exports.LATENCY_WATCH_INTERVAL_MS = void 0;
      exports.clearLatencyHistory = make16561(scope);
      exports.latencySampleTargets = make16565(scope);
      exports.latencySamples = make16558(scope);
      exports.recordLatencySample = make16556(scope);
      exports.recordRouteLatencySample = make16557(scope);
      exports.routeLatencySamples = make16559(scope);
      exports.subscribeLatencyHistory = make16562(scope);
      exports.subscribeLatencyWatch = make16566(scope);
      exports.subscribeRouteLatencyHistory = make16560(scope);
      exports.watchLatency = make16563(scope);
      exports.watchSparklines = make16564(scope);
      exports.LATENCY_HISTORY_WINDOW_MS = 600000;
      scope[0] = 600000;
      scope[1] = 900;
      exports.LATENCY_WATCH_INTERVAL_MS = 2000;
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value2 = [];
      const value3 = Reflect.apply(get_freeze, global_Object2, [value2]);
      scope[2] = value3;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      const global_Object3 = H.globalValue("Object");
      const get_freeze2 = global_Object3.freeze;
      const value6 = [];
      const value7 = Reflect.apply(get_freeze2, global_Object3, [value6]);
      exports.EMPTY_LATENCY_SAMPLES = value7;
      scope[4] = value7;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Set2 = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      const global_Map2 = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[7] = value13;
      const global_Set3 = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set3, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[8] = value15;
      scope[9] = null;
      const global_Map3 = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map3, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[10] = value17;
      return void 0;
    }, env);
  }

  // F16555 · appendSample
  function make16555(env) {
    return H.capture(function appendSample(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg3;
            if (r7) { block = 10; continue; }
            r1 = void 0;
            return r1;
          case 10:
            r5 = arg5;
            r3 = r5.at;
            if (!(typeof r3 === "number")) { block = 52; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Number");
            r4 = r6.isFinite;
            r3 = r5.at;
            r3 = Reflect.apply(r4, r6, [r3]);
            if (r3) { block = 71; continue; }
          case 52:
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r8 = Reflect.apply(r3, r4, []);
            block = 76; continue;
          case 71:
            r8 = r5.at;
          case 76:
            r4 = H.scope(env);
            r6 = arg4;
            r4[0] = r8;
            r3 = null;
            if (!(typeof r6 === "number")) { block = 133; continue; }
            r9 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r6]);
            r3 = null;
            if (!r9) { block = 133; continue; }
            r0 = 0;
            r1 = r6 >= r0;
            r3 = null;
            if (!r1) { block = 133; continue; }
            r3 = r6;
          case 133:
            r6 = arg1;
            r9 = r6.get;
            r11 = Reflect.apply(r9, r6, [r7]);
            if (r11) { block = 153; continue; }
            r11 = [];
          case 153:
            r9 = r11.length;
            r0 = 1;
            r0 = r9 - r0;
            r10 = r11[r0];
            if (!r10) { block = 184; continue; }
            r9 = r10.at;
            if (r9 === r8) { block = 442; continue; }
          case 184:
            r9 = r11;
            if (!r10) { block = 206; continue; }
            r10 = r10.at;
            r9 = r11;
            if (!(r8 < r10)) { block = 206; continue; }
            r9 = [];
          case 206:
            r10 = r5.channel;
            r1 = void 0;
            r11 = void 0;
            if (!r10) { block = 238; continue; }
            r12 = r5.channel;
            r10 = "unknown";
            r11 = void 0;
            if (r12 === r10) { block = 238; continue; }
            r11 = r5.channel;
          case 238:
            r12 = "lan";
            r10 = void 0;
            if (!(r11 === r12)) { block = 263; continue; }
            r12 = r5.kind;
            r10 = void 0;
            if (!r12) { block = 263; continue; }
            r10 = r5.kind;
          case 263:
            r5 = {at: null, ms: null};
            r5.at = r8;
            r5.ms = r3;
            if (r11) { block = 284; continue; }
            r3 = {};
            block = 297; continue;
          case 284:
            r8 = {channel: null};
            r8.channel = r11;
            r3 = r8;
          case 297:
            r15 = r5;
            r14 = r3;
            r3 = H.spread(r15, r14);
            if (r10) { block = 314; continue; }
            r8 = {};
            block = 327; continue;
          case 314:
            r3 = {kind: null};
            r3.kind = r10;
            r8 = r3;
          case 327:
            r3 = env;
            r15 = r5;
            r14 = r8;
            r8 = H.spread(r15, r14);
            r8 = [];
            r13 = 0;
            r15 = r8;
            r14 = r9;
            r0 = H.append(r15, r14, r13);
            H.own(r8, r0, r5, true);
            r5 = r8.filter;
            r4 = make27120(r4);
            r8 = Reflect.apply(r5, r8, [r4]);
            r4 = r6.set;
            r5 = r8.length;
            r2 = r3[1];
            r3 = r8;
            if (!(r5 > r2)) { block = 416; continue; }
            r5 = r8.slice;
            r9 = r8.length;
            r0 = r9 - r2;
            r3 = Reflect.apply(r5, r8, [r0]);
          case 416:
            r5 = arg2;
            r3 = Reflect.apply(r4, r6, [r7, r3]);
            r4 = r5.forEach;
            r3 = make27121(r1);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
          case 442:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F16556 · recordLatencySample
  function make16556(env) {
    return H.capture(function recordLatencySample(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = arguments[2];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = {};
      }
      r2 = env;
      r10 = arg1;
      r9 = arg2;
      r4 = r2[11];
      r12 = r2[3];
      r11 = r2[5];
      r13 = void 0;
      r8 = r7;
      r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
      return r0;
    }, env);
  }

  // F16557 · recordRouteLatencySample
  function make16557(env) {
    return H.capture(function recordRouteLatencySample(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = arguments[2];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = {};
      }
      r2 = env;
      r10 = arg1;
      r9 = arg2;
      r4 = r2[11];
      r12 = r2[7];
      r11 = r2[8];
      r13 = void 0;
      r8 = r7;
      r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
      return r0;
    }, env);
  }

  // F16558 · latencySamples
  function make16558(env) {
    return H.capture(function latencySamples(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      if (!(r3)) {
        r0 = r1[4];
        return r0;
      }
      r2 = r1[3];
      r0 = r2.get;
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r0 = r1[4];
      }
      return r0;
    }, env);
  }

  // F16559 · routeLatencySamples
  function make16559(env) {
    return H.capture(function routeLatencySamples(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      if (!(r3)) {
        r0 = r1[4];
        return r0;
      }
      r2 = r1[7];
      r0 = r2.get;
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r0 = r1[4];
      }
      return r0;
    }, env);
  }

  // F16560 · subscribeRouteLatencyHistory
  function make16560(env) {
    return H.capture(function subscribeRouteLatencyHistory(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[8];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27122(scope);
    }, env);
  }

  // F16561 · clearLatencyHistory
  function make16561(env) {
    return H.capture(function clearLatencyHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r5 = r1[3];
      r3 = r5.delete;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r5 = r1[7];
        r3 = r5.delete;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (!(r3)) {
          r0 = void 0;
          return r0;
        }
      }
      r3 = r1[9];
      if (!(!(r3 === r4))) {
        r0 = null;
        if (!(r3 === r0)) {
          r1[9] = r0;
          r5 = r1[6];
          r4 = r5.forEach;
          r0 = void 0;
          r3 = make27130(r0);
          r3 = Reflect.apply(r4, r5, [r3]);
        }
      }
      r4 = r1[10];
      r3 = r4.forEach;
      r2 = make27123(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      r4 = r1[5];
      r3 = r4.forEach;
      r0 = void 0;
      r2 = make27124(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = r1[8];
      r2 = r3.forEach;
      r1 = make27125(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F16562 · subscribeLatencyHistory
  function make16562(env) {
    return H.capture(function subscribeLatencyHistory(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27126(scope);
    }, env);
  }

  // F16563 · watchLatency
  function make16563(env) {
    return H.capture(function watchLatency(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      if (!(r2)) {
        r2 = null;
      }
      r1 = env;
      r3 = r1[9];
      if (!(r3 === r2)) {
        r1[9] = r2;
        r3 = r1[6];
        r2 = r3.forEach;
        r0 = void 0;
        r1 = make27130(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16564 · watchSparklines
  function make16564(env) {
    return H.capture(function watchSparklines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (r5) { block = 10; continue; }
            r1 = void 0;
            return r1;
          case 10:
            r2 = env;
            r6 = H.scope(null);
            r11 = arg2;
            r3 = globalThis;
            r8 = H.globalValue("Array");
            r7 = r8.from;
            r10 = H.globalValue("Set");
            r9 = r11.filter;
            r4 = H.globalValue("Boolean");
            r13 = Reflect.apply(r9, r11, [r4]);
            r9 = void 0;
            r14 = r9;
            r4 = Reflect.construct(r10, [r13]);
            r4 = H.isObject(r4) ? r4 : r9;
            r8 = Reflect.apply(r7, r8, [r4]);
            r4 = r2[10];
            r7 = r4.get;
            r7 = Reflect.apply(r7, r4, [r5]);
            r6[0] = r7;
            r9 = r8.length;
            r0 = 0;
            if (r9 === r0) { block = 176; continue; }
            if (!r7) { block = 142; continue; }
            r9 = r7.length;
            r7 = r8.length;
            if (!(r9 === r7)) { block = 142; continue; }
            r7 = r8.every;
            r6 = make27127(r6);
            r6 = Reflect.apply(r7, r8, [r6]);
            if (r6) { block = 172; continue; }
          case 142:
            r6 = r4.set;
            r7 = H.globalValue("Object");
            r3 = r7.freeze;
            r3 = Reflect.apply(r3, r7, [r8]);
            r3 = Reflect.apply(r6, r4, [r5, r3]);
            block = 193; continue;
          case 172:
            r1 = void 0;
            return r1;
          case 176:
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (r3) { block = 193; continue; }
            r1 = void 0;
            return r1;
          case 193:
            r4 = r2[6];
            r3 = r4.forEach;
            r1 = void 0;
            r2 = make27130(r1);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F16565 · latencySampleTargets
  function make16565(env) {
    return H.capture(function latencySampleTargets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = H.scope(null);
      r1 = [];
      r3[0] = r1;
      r5 = r2[10];
      r4 = r5.forEach;
      r3 = make27128(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r3 = r2[9];
      if (r3) {
        r4 = r1.includes;
        r3 = r2[9];
        r3 = Reflect.apply(r4, r1, [r3]);
        if (!(r3)) {
          r4 = r1.unshift;
          r3 = r2[9];
          r3 = Reflect.apply(r4, r1, [r3]);
        }
      }
      r3 = r1.length;
      r0 = 0;
      if (!(r3 > r0)) {
        r1 = r2[2];
      }
      return r1;
    }, env);
  }

  // F16566 · subscribeLatencyWatch
  function make16566(env) {
    return H.capture(function subscribeLatencyWatch(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27129(scope);
    }, env);
  }

  // F27120
  function make27120(env) {
    return H.capture(function fn27120(arg1) {
      const get_at = arg1.at;
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = value - value2;
      return get_at >= value3;
    }, env);
  }

  // F27121
  function make27121(env) {
    return H.capture(function fn27121(arg1) {
      return arg1();
    }, env);
  }

  // F27122
  function make27122(env) {
    return H.capture(function fn27122() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27123
  function make27123(env) {
    return H.capture(function fn27123(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r5 = r4.includes;
            r3 = r2[0];
            r3 = Reflect.apply(r5, r4, [r3]);
            if (!r3) { block = 247; continue; }
            r5 = arg2;
            r3 = r4.filter;
            r2 = make34082(r2);
            r11 = Reflect.apply(r3, r4, [r2]);
            r6 = H.scope(null);
            r1 = void 0;
            r6[0] = r1;
            if (!r5) { block = 247; continue; }
            r2 = env.p;
            r3 = globalThis;
            r8 = H.globalValue("Array");
            r7 = r8.from;
            r10 = H.globalValue("Set");
            r9 = r11.filter;
            r4 = H.globalValue("Boolean");
            r13 = Reflect.apply(r9, r11, [r4]);
            r9 = void 0;
            r14 = r9;
            r4 = Reflect.construct(r10, [r13]);
            r4 = H.isObject(r4) ? r4 : r9;
            r8 = Reflect.apply(r7, r8, [r4]);
            r4 = r2[10];
            r7 = r4.get;
            r7 = Reflect.apply(r7, r4, [r5]);
            r6[0] = r7;
            r9 = r8.length;
            r0 = 0;
            if (r9 === r0) { block = 215; continue; }
            if (!r7) { block = 185; continue; }
            r9 = r7.length;
            r7 = r8.length;
            if (!(r9 === r7)) { block = 185; continue; }
            r7 = r8.every;
            r6 = make27127(r6);
            r6 = Reflect.apply(r7, r8, [r6]);
            if (r6) { block = 247; continue; }
          case 185:
            r6 = r4.set;
            r7 = H.globalValue("Object");
            r3 = r7.freeze;
            r3 = Reflect.apply(r3, r7, [r8]);
            r3 = Reflect.apply(r6, r4, [r5, r3]);
            block = 228; continue;
          case 215:
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (!r3) { block = 247; continue; }
          case 228:
            r4 = r2[6];
            r3 = r4.forEach;
            r2 = make27130(r1);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 247:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F27124
  function make27124(env) {
    return H.capture(function fn27124(arg1) {
      return arg1();
    }, env);
  }

  // F27125
  function make27125(env) {
    return H.capture(function fn27125(arg1) {
      return arg1();
    }, env);
  }

  // F27126
  function make27126(env) {
    return H.capture(function fn27126() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27127
  function make27127(env) {
    return H.capture(function fn27127(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F27128
  function make27128(env) {
    return H.capture(function fn27128(arg1) {
      const get_forEach = arg1.forEach;
      const value = make34083(env);
      return Reflect.apply(get_forEach, arg1, [value]);
    }, env);
  }

  // F27129
  function make27129(env) {
    return H.capture(function fn27129() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27130
  function make27130(env) {
    return H.capture(function fn27130(arg1) {
      return arg1();
    }, env);
  }

  // F34082
  function make34082(env) {
    return H.capture(function fn34082(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F34083
  function make34083(env) {
    return H.capture(function fn34083(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      r1 = r2.includes;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2393(void 0);
};
