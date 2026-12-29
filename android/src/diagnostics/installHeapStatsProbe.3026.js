// Metro 3026 · installHeapStatsProbe
module.exports = function(H) {
  // F3027
  function make3027(env) {
    return H.capture(function module3026(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.installHeapStatsProbe = make19223(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[3] = value4;
      scope[4] = "@dsh/heapstats/v1";
      return void 0;
    }, env);
  }

  // F19223 · installHeapStatsProbe
  function make19223(env) {
    return H.capture(function installHeapStatsProbe() {
      const global_setInterval = H.globalValue("setInterval");
      const value = make30420(env);
      global_setInterval(value, 2000);
      return void 0;
    }, env);
  }

  // F30420
  function make30420(env) {
    return H.capture(function fn30420() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r10 = void 0;
              r9 = void 0;
              r7 = r2[1];
              r6 = r2[2];
              r1 = r6[2];
              r1 = Reflect.apply(r7, r0, [r1]);
              r1 = r1.isDebugProbeEnabled;
              r1 = Reflect.apply(r1, r0, []);
              r3 = r6[3];
              r3 = Reflect.apply(r7, r0, [r3]);
              r3 = r3.setAllocMeterEnabled;
              r3 = Reflect.apply(r3, r0, [r1]);
              if (r1) { block = 61; continue; }
              return r0;
            case 61:
              handler = 394;
              r10 = r2[0];
              r5 = null;
              r9 = null;
              handler = 116;
              r1 = r10;
              r4 = r1.HermesInternal;
              r3 = r4 == r5;
              r1 = void 0;
              if (r3) { block = 105; continue; }
              r3 = r4.getInstrumentedStats;
              r8 = r3 == r5;
              r1 = void 0;
              if (r8) { block = 105; continue; }
              r1 = Reflect.apply(r3, r4, []);
            case 105:
              handler = 116;
              if (!(r1 == r5)) { block = 111; continue; }
              r1 = null;
            case 111:
              handler = 116;
              r9 = r1;
              block = 120; continue;
            case 116:
              handler = 394;
              r1 = caught;
              r9 = null;
            case 120:
              handler = 394;
              r8 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r1 = {at: null, gc: null, hasStats: null, heap: null, allocated: null, gcs: null};
              r12 = H.globalValue("Date");
              r11 = r12.now;
              r11 = Reflect.apply(r11, r12, []);
              r1.at = r11;
              r10 = r10.gc;
              r10 = typeof r10;
              r1.gc = r10;
              r11 = r9;
              r10 = r11 !== r5;
              r1.hasStats = r10;
              r10 = null;
              if (!r11) { block = 200; continue; }
              r11 = r9;
              r10 = r11.js_heapSize;
            case 200:
              handler = 394;
              r1.heap = r10;
              r11 = r9;
              r10 = null;
              if (!r11) { block = 221; continue; }
              r11 = r9;
              r10 = r11.js_totalAllocatedBytes;
            case 221:
              handler = 394;
              r1.allocated = r10;
              r10 = r9;
              r5 = null;
              if (!r10) { block = 241; continue; }
              r5 = r9.js_numGCs;
            case 241:
              handler = 394;
              r1.gcs = r5;
              r5 = Reflect.apply(r3, r4, [r1]);
              r1 = r2[3];
              r4 = r1.default;
              r3 = r4.setItem;
              r2 = r2[4];
              r4 = Reflect.apply(r3, r4, [r2, r5]);
              r3 = r4.catch;
              r2 = make35891(r0);
              r2 = Reflect.apply(r3, r4, [r2]);
              r4 = r1.default;
              r3 = r4.setItem;
              r5 = H.globalValue("JSON");
              r2 = r5.stringify;
              r1 = {at: null, totals: null};
              r9 = H.globalValue("Date");
              r8 = r9.now;
              r8 = Reflect.apply(r8, r9, []);
              r1.at = r8;
              r6 = r6[3];
              r6 = Reflect.apply(r7, r0, [r6]);
              r6 = r6.allocMeterSnapshot;
              r6 = Reflect.apply(r6, r0, []);
              r1.totals = r6;
              r2 = Reflect.apply(r2, r5, [r1]);
              r1 = "@dsh/allocmeter/v1";
              r3 = Reflect.apply(r3, r4, [r1, r2]);
              r2 = r3.catch;
              r1 = make35892(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 396; continue;
            case 394:
              handler = -1;
              r1 = caught;
            case 396:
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

  // F35891
  function make35891(env) {
    return H.capture(function fn35891() {
      return void 0;
    }, env);
  }

  // F35892
  function make35892(env) {
    return H.capture(function fn35892() {
      return void 0;
    }, env);
  }

  return make3027(void 0);
};
