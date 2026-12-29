// Metro 104 · setUpPerformance
module.exports = function(H) {
  // F105
  function make105(env) {
    return H.capture(function module104(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3988(scope);
      scope[3] = false;
      return void 0;
    }, env);
  }

  // F3988 · setUpPerformance
  function make3988(env) {
    return H.capture(function setUpPerformance() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[3];
      if (!(r0)) {
        r0 = true;
        r1[3] = r0;
        r3 = r1[1];
        r2 = r1[2];
        r4 = r2[0];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r4 = r4.default;
        r5 = r1[0];
        r6 = void 0;
        r9 = r6;
        r4 = Reflect.construct(r4, []);
        r4 = H.isObject(r4) ? r4 : r6;
        r5.performance = r4;
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "EventCounts";
        r4 = make19369(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "Performance";
        r4 = make19370(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceEntry";
        r4 = make19371(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceEventTiming";
        r4 = make19372(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceLongTaskTiming";
        r4 = make19373(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceMark";
        r4 = make19374(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceMeasure";
        r4 = make19375(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceObserver";
        r4 = make19376(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceObserverEntryList";
        r4 = make19377(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "PerformanceResourceTiming";
        r4 = make19378(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r2 = r2[1];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.polyfillGlobal;
        r2 = "TaskAttributionTiming";
        r1 = make19379(r1);
        r1 = Reflect.apply(r3, r0, [r2, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19369
  function make19369(env) {
    return H.capture(function fn19369() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.EventCounts_public;
    }, env);
  }

  // F19370
  function make19370(env) {
    return H.capture(function fn19370() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.Performance_public;
    }, env);
  }

  // F19371
  function make19371(env) {
    return H.capture(function fn19371() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.PerformanceEntry_public;
    }, env);
  }

  // F19372
  function make19372(env) {
    return H.capture(function fn19372() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.PerformanceEventTiming_public;
    }, env);
  }

  // F19373
  function make19373(env) {
    return H.capture(function fn19373() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.PerformanceLongTaskTiming_public;
    }, env);
  }

  // F19374
  function make19374(env) {
    return H.capture(function fn19374() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.PerformanceMark;
    }, env);
  }

  // F19375
  function make19375(env) {
    return H.capture(function fn19375() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.PerformanceMeasure_public;
    }, env);
  }

  // F19376
  function make19376(env) {
    return H.capture(function fn19376() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.PerformanceObserver;
    }, env);
  }

  // F19377
  function make19377(env) {
    return H.capture(function fn19377() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.PerformanceObserverEntryList_public;
    }, env);
  }

  // F19378
  function make19378(env) {
    return H.capture(function fn19378() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.PerformanceResourceTiming_public;
    }, env);
  }

  // F19379
  function make19379(env) {
    return H.capture(function fn19379() {
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.TaskAttributionTiming_public;
    }, env);
  }

  return make105(void 0);
};
