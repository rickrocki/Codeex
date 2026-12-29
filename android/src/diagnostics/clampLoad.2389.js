// Metro 2389 · clampLoad
module.exports = function(H) {
  // F2390
  function make2390(env) {
    return H.capture(function module2389(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = H.scope(env);
      r8 = metroRequire;
      r3[0] = r8;
      r7 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r1 = void 0;
      r4 = make16533(r1);
      r3[3] = r4;
      r4 = make16534(r3);
      r3[5] = r4;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r7, r9, r6]);
      r6 = make16532(r1);
      r7.clampLoad = r6;
      r6 = make16531(r1);
      r7.makeFault = r6;
      r6 = r5[0];
      r7 = Reflect.apply(r8, r1, [r6]);
      r6 = r7.default;
      r5 = r5[1];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r3[2] = r5;
      r4 = H.globalValue("globalThis");
      r5 = r4.__dshTestProbeSeq;
      if (!(r5)) {
        r5 = 0;
      }
      r0 = 1;
      r5 = r5 + r0;
      r4.__dshTestProbeSeq = r5;
      r4 = r4.__dshTestProbeSeq;
      r3[4] = r4;
      r2 = null;
      r3[6] = r2;
      return r1;
    }, env);
  }

  // F16531 · makeFault
  function make16531(env) {
    return H.capture(function makeFault(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = "rejection";
            if (r3 === r4) { block = 27; continue; }
            r7 = "uncaught";
            r4 = "error";
            if (!(r3 === r4)) { block = 30; continue; }
          case 27:
            r7 = r3;
          case 30:
            r4 = arg2;
            r3 = "probe";
            r6 = r3;
            if (!(typeof r4 === "string")) { block = 79; continue; }
            r5 = r4.length;
            r0 = 0;
            r2 = r5 > r0;
            r6 = r3;
            if (!r2) { block = 79; continue; }
            r3 = r4.slice;
            r1 = 80;
            r6 = Reflect.apply(r3, r4, [r0, r1]);
          case 79:
            r10 = arg3;
            r3 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r5 = ":";
            r15 = "__dshTestProbe:";
            r14 = r7;
            r13 = r5;
            r12 = r6;
            r11 = r5;
            r5 = Reflect.apply(r8, r15, [r14, r13, r12, r11, r10]);
            r3 = H.globalValue("Error");
            r4 = void 0;
            r15 = r4;
            r14 = r5;
            r3 = Reflect.construct(r3, [r14]);
            r4 = H.isObject(r3) ? r3 : r4;
            r3 = "TestProbeFault";
            r4.name = r3;
            r3 = {kind: null, tag: null, message: null, error: null};
            r3.kind = r7;
            r3.tag = r6;
            r3.message = r5;
            r3.error = r4;
            return r3;
        }
      }
    }, env);
  }

  // F16532 · clampLoad
  function make16532(env) {
    return H.capture(function clampLoad(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 14; continue; }
            if (typeof r4 === "object") { block = 16; continue; }
          case 14:
            r4 = {};
          case 16:
            r6 = r4.cpu;
            r5 = globalThis;
            r3 = H.globalValue("Number");
            r2 = void 0;
            r12 = Reflect.apply(r3, r2, [r6]);
            r6 = H.globalValue("Number");
            r3 = r6.isFinite;
            r3 = Reflect.apply(r3, r6, [r12]);
            r6 = 50;
            if (!r3) { block = 114; continue; }
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r11 = H.globalValue("Math");
            r3 = r11.round;
            r3 = Reflect.apply(r3, r11, [r12]);
            r0 = 100;
            r3 = Reflect.apply(r9, r10, [r0, r3]);
            r0 = 0;
            r6 = Reflect.apply(r7, r8, [r0, r3]);
          case 114:
            r3 = {cpu: null, memMB: null, ms: null};
            r3.cpu = r6;
            r7 = r4.memMB;
            r6 = H.globalValue("Number");
            r13 = Reflect.apply(r6, r2, [r7]);
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r7 = Reflect.apply(r6, r7, [r13]);
            r0 = 0;
            r6 = 0;
            if (!r7) { block = 221; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r12 = H.globalValue("Math");
            r7 = r12.round;
            r7 = Reflect.apply(r7, r12, [r13]);
            r1 = 48;
            r7 = Reflect.apply(r10, r11, [r1, r7]);
            r6 = Reflect.apply(r8, r9, [r0, r7]);
          case 221:
            r3.memMB = r6;
            r6 = r4.ms;
            r4 = H.globalValue("Number");
            r11 = Reflect.apply(r4, r2, [r6]);
            r6 = H.globalValue("Number");
            r4 = r6.isFinite;
            r6 = Reflect.apply(r4, r6, [r11]);
            r4 = 800;
            if (!r6) { block = 326; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r10 = H.globalValue("Math");
            r5 = r10.round;
            r5 = Reflect.apply(r5, r10, [r11]);
            r0 = 10000;
            r5 = Reflect.apply(r8, r9, [r0, r5]);
            r0 = 100;
            r4 = Reflect.apply(r6, r7, [r0, r5]);
          case 326:
            r3.ms = r4;
            return r3;
        }
      }
    }, env);
  }

  // F16533 · jsHeap
  function make16533(env) {
    return H.capture(function jsHeap() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r1 = void 0;
              handler = 129;
              r2 = globalThis;
              r4 = H.globalValue("globalThis");
              r5 = r4.performance;
              r4 = null;
              r6 = r5 == r4;
              r3 = void 0;
              if (r6) { block = 35; continue; }
              r3 = r5.memory;
            case 35:
              handler = 129;
              r0 = r3;
              if (!r3) { block = 47; continue; }
              r3 = r0.usedJSHeapSize;
            case 47:
              handler = 129;
              r1 = r3;
              r0 = null;
              if (!(typeof r3 === "number")) { block = 127; continue; }
              r6 = H.globalValue("Number");
              r5 = r6.isFinite;
              r3 = r1;
              r3 = Reflect.apply(r5, r6, [r3]);
              r0 = null;
              if (!r3) { block = 127; continue; }
              r5 = r1;
              r3 = 0;
              r3 = r5 > r3;
              r0 = null;
              if (!r3) { block = 127; continue; }
              r3 = H.globalValue("Math");
              r2 = r3.round;
              r4 = r1;
              r1 = 1048576;
              r1 = r4 / r1;
              r0 = Reflect.apply(r2, r3, [r1]);
            case 127:
              handler = -1;
              return r0;
            case 129:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F16534 · metrics
  function make16534(env) {
    return H.capture(function metrics() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = env;
      r11 = globalThis;
      r5 = H.globalValue("globalThis");
      r8 = r9[0];
      r7 = r9[1];
      r4 = r7[2];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.readDiagnosticRing;
      r10 = Reflect.apply(r4, r1, []);
      r4 = r7[3];
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.actionTraceStats;
      r6 = Reflect.apply(r4, r1, []);
      r4 = r5.nativeFabricUIManager;
      if (r4) {
        r4 = r5.__REACT_DEVTOOLS_GLOBAL_HOOK__;
      }
      r3 = !r4;
      r3 = !r3;
      r4 = {at: null, generation: null, appVersion: null, runtimeVersion: null, jsHeapMB: null, actionTrace: null, actionTraceGen: null, observability: null, subsystems: null};
      r12 = H.globalValue("Date");
      r11 = r12.now;
      r11 = Reflect.apply(r11, r12, []);
      r4.at = r11;
      r11 = r9[4];
      r4.generation = r11;
      r11 = r7[4];
      r11 = Reflect.apply(r8, r1, [r11]);
      r11 = r11.APP_VERSION;
      r4.appVersion = r11;
      r11 = r7[4];
      r11 = Reflect.apply(r8, r1, [r11]);
      r11 = r11.RUNTIME_VERSION;
      r4.runtimeVersion = r11;
      r9 = r9[3];
      r9 = Reflect.apply(r9, r1, []);
      r4.jsHeapMB = r9;
      r4.actionTrace = r6;
      r9 = r7[3];
      r9 = Reflect.apply(r8, r1, [r9]);
      r9 = r9.actionTraceGeneration;
      r9 = Reflect.apply(r9, r1, []);
      r4.actionTraceGen = r9;
      r9 = {diagnosticRing: null, actionTrace: null, actionTraceGen: null, frameTrace: null};
      r10 = r10.length;
      r9.diagnosticRing = r10;
      r10 = r6.count;
      r9.actionTrace = r10;
      r10 = r7[3];
      r10 = Reflect.apply(r8, r1, [r10]);
      r10 = r10.actionTraceGeneration;
      r10 = Reflect.apply(r10, r1, []);
      r9.actionTraceGen = r10;
      r10 = "unsupported";
      if (r3) {
        r10 = "available";
      }
      r9.frameTrace = r10;
      r4.observability = r9;
      r9 = r5.ErrorUtils;
      if (r9) {
        r5 = r5.ErrorUtils;
        r5 = r5.setGlobalHandler;
        r9 = typeof r5 === "function";
      }
      r5 = {errorGuard: null, crashRecord: true, actionTrace: null, frameTrace: null};
      r2 = !r9;
      r2 = !r2;
      r5.errorGuard = r2;
      r7 = r7[3];
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = r7.actionTraceGeneration;
      r7 = Reflect.apply(r7, r1, []);
      r0 = 0;
      r1 = r7 > r0;
      if (!(r1)) {
        r6 = r6.count;
        r1 = r6 > r0;
      }
      r5.actionTrace = r1;
      r5.frameTrace = r3;
      r4.subsystems = r5;
      return r4;
    }, env);
  }

  return make2390(void 0);
};
