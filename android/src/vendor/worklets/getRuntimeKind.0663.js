// Metro 663 · getRuntimeKind
module.exports = function(H) {
  // F664
  function make664(env) {
    return H.capture(function module663(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r6 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r6, r5, r3]);
      r1 = void 0;
      r6.RuntimeKind = r1;
      r6.getRuntimeKind = r1;
      r6.isRNRuntime = r1;
      r6.isUIRuntime = r1;
      r6.isWorkerRuntime = r1;
      r6.isWorkletRuntime = r1;
      r3 = {};
      r0 = 1;
      r3.ReactNative = r0;
      r5 = "ReactNative";
      r3[r0] = r5;
      r0 = 2;
      r3.UI = r0;
      r5 = "UI";
      r3[r0] = r5;
      r0 = 3;
      r3.Worker = r0;
      r5 = "Worker";
      r3[r0] = r5;
      r6.RuntimeKind = r3;
      r8 = [];
      r5 = {code: "(function getRuntimeKind_Pnpm_runtimeKindTs1(){return globalThis.__RUNTIME_KIND;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make20450(r1);
      r0 = 14246769391097.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6.getRuntimeKind = r5;
      r8 = [];
      r5 = {code: "(function isRNRuntime_Pnpm_runtimeKindTs2(){return globalThis.__RUNTIME_KIND===1;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make20451(r1);
      r0 = 267943890542.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6.isRNRuntime = r5;
      r8 = [];
      r5 = {code: "(function isWorkletRuntime_Pnpm_runtimeKindTs3(){return globalThis.__RUNTIME_KIND!==1;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make20452(r1);
      r0 = 9385234667507.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6.isWorkletRuntime = r5;
      r8 = [];
      r5 = {code: "(function isUIRuntime_Pnpm_runtimeKindTs4(){return globalThis.__RUNTIME_KIND===2;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make20453(r1);
      r0 = 15353895308651.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6.isUIRuntime = r5;
      r8 = [];
      r5 = {code: "(function isWorkerRuntime_Pnpm_runtimeKindTs5(){return globalThis.__RUNTIME_KIND===3;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make20454(r1);
      r0 = 15479002839105.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6.isWorkerRuntime = r5;
      r5 = H.globalValue("globalThis");
      r5 = r5.__RUNTIME_KIND;
      if (!(!(r5 === r1))) {
        r4 = H.globalValue("globalThis");
        r3 = r3.ReactNative;
        r4.__RUNTIME_KIND = r3;
      }
      return r1;
    }, env);
  }

  // F20450 · getRuntimeKind
  function make20450(env) {
    return H.capture(function getRuntimeKind() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      return global_globalThis.__RUNTIME_KIND;
    }, env);
  }

  // F20451 · isRNRuntime
  function make20451(env) {
    return H.capture(function isRNRuntime() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___RUNTIME_KIND = global_globalThis.__RUNTIME_KIND;
      return get___RUNTIME_KIND === 1;
    }, env);
  }

  // F20452 · isWorkletRuntime
  function make20452(env) {
    return H.capture(function isWorkletRuntime() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___RUNTIME_KIND = global_globalThis.__RUNTIME_KIND;
      return get___RUNTIME_KIND !== 1;
    }, env);
  }

  // F20453 · isUIRuntime
  function make20453(env) {
    return H.capture(function isUIRuntime() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___RUNTIME_KIND = global_globalThis.__RUNTIME_KIND;
      return get___RUNTIME_KIND === 2;
    }, env);
  }

  // F20454 · isWorkerRuntime
  function make20454(env) {
    return H.capture(function isWorkerRuntime() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___RUNTIME_KIND = global_globalThis.__RUNTIME_KIND;
      return get___RUNTIME_KIND === 3;
    }, env);
  }

  return make664(void 0);
};
