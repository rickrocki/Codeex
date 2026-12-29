// Metro 719 · setupQueueMicrotask
module.exports = function(H) {
  // F720
  function make720(env) {
    return H.capture(function module719(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.setupQueueMicrotask = r1;
      r6 = [];
      r3 = {code: "(function setupQueueMicrotask_Pnpm_queueMicrotaskPolyfillTs1(){globalThis.queueMicrotask=globalThis.HermesInternal.enqueueJob;})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20575(r1);
      r0 = 10179751347972.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.setupQueueMicrotask = r3;
      return r1;
    }, env);
  }

  // F20575 · setupQueueMicrotask
  function make20575(env) {
    return H.capture(function setupQueueMicrotask() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const global_globalThis2 = H.globalValue("globalThis");
      const get_HermesInternal = global_globalThis2.HermesInternal;
      const get_enqueueJob = get_HermesInternal.enqueueJob;
      global_globalThis.queueMicrotask = get_enqueueJob;
      return void 0;
    }, env);
  }

  return make720(void 0);
};
