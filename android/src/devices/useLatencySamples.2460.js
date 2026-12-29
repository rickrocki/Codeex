// Metro 2460 · useLatencySamples
module.exports = function(H) {
  // F2461
  function make2461(env) {
    return H.capture(function module2460(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16979(scope);
      scope[7] = make16981(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LATENCY_WATCH_CEILING_MS = void 0;
      exports.LATENCY_WATCH_FACTOR = void 0;
      exports.LATENCY_WATCH_FLOOR_MS = void 0;
      exports.latencyWatchIntervalMs = make16977(scope);
      exports.useLatencySamples = make16978(scope);
      exports.useRouteLatencySamples = make16980(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_LATENCY_WATCH_INTERVAL_MS = imported2.LATENCY_WATCH_INTERVAL_MS;
      exports.LATENCY_WATCH_FLOOR_MS = get_LATENCY_WATCH_INTERVAL_MS;
      scope[3] = get_LATENCY_WATCH_INTERVAL_MS;
      exports.LATENCY_WATCH_CEILING_MS = 30000;
      scope[4] = 30000;
      exports.LATENCY_WATCH_FACTOR = 4;
      scope[5] = 4;
      return void 0;
    }, env);
  }

  // F16977 · latencyWatchIntervalMs
  function make16977(env) {
    return H.capture(function latencyWatchIntervalMs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r11 = env;
      r4 = r11[0];
      r3 = r11[1];
      r5 = r3[2];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r5 = r5.currentNetworkStress;
      r6 = Reflect.apply(r5, r1, []);
      r5 = "dead";
      if (!(r6 === r5)) {
        r3 = r3[2];
        r3 = Reflect.apply(r4, r1, [r3]);
        r3 = r3.recentMedianMs;
        r10 = Reflect.apply(r3, r1, []);
        r0 = 0;
        if (!(r10 > r0)) {
          r3 = r11[3];
          return r3;
        }
        r3 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r1 = r11[4];
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r6 = r11[3];
        r9 = H.globalValue("Math");
        r3 = r9.round;
        r2 = r11[5];
        r0 = r10 * r2;
        r3 = Reflect.apply(r3, r9, [r0]);
        r3 = Reflect.apply(r7, r8, [r6, r3]);
        r3 = Reflect.apply(r4, r5, [r1, r3]);
        return r3;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F16978 · useLatencySamples
  function make16978(env) {
    return H.capture(function useLatencySamples(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = H.scope(env);
      r7 = arg1;
      r5[0] = r7;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 2;
      r6 = Reflect.apply(r3, r1, [r0]);
      r4 = r2[6];
      r3 = r6[0];
      if (!(!(r3 === r7))) {
        r3 = r6[1];
      } else {
        r5 = make27390(r5);
        r0 = 0;
        r6[r0] = r7;
        r0 = 1;
        r6[r0] = r5;
        r3 = r5;
      }
      r2 = r2[2];
      r2 = r2.useSyncExternalStore;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r2;
    }, env);
  }

  // F16979 · _temp
  function make16979(env) {
    return H.capture(function _temp(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_subscribeLatencyHistory = value4.subscribeLatencyHistory;
      return get_subscribeLatencyHistory(arg1);
    }, env);
  }

  // F16980 · useRouteLatencySamples
  function make16980(env) {
    return H.capture(function useRouteLatencySamples(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = H.scope(env);
      r7 = arg1;
      r5[0] = r7;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 2;
      r6 = Reflect.apply(r3, r1, [r0]);
      r4 = r2[7];
      r3 = r6[0];
      if (!(!(r3 === r7))) {
        r3 = r6[1];
      } else {
        r5 = make27391(r5);
        r0 = 0;
        r6[r0] = r7;
        r0 = 1;
        r6[r0] = r5;
        r3 = r5;
      }
      r2 = r2[2];
      r2 = r2.useSyncExternalStore;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r2;
    }, env);
  }

  // F16981 · _temp2
  function make16981(env) {
    return H.capture(function _temp2(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_subscribeRouteLatencyHistory = value4.subscribeRouteLatencyHistory;
      return get_subscribeRouteLatencyHistory(arg1);
    }, env);
  }

  // F27390 · t0
  function make27390(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_latencySamples = value4.latencySamples;
      const value5 = env[0];
      return get_latencySamples(value5);
    }, env);
  }

  // F27391 · t0
  function make27391(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_routeLatencySamples = value4.routeLatencySamples;
      const value5 = env[0];
      return get_routeLatencySamples(value5);
    }, env);
  }

  return make2461(void 0);
};
