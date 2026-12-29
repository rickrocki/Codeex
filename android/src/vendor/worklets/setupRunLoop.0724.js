// Metro 724 · setupRunLoop
module.exports = function(H) {
  // F725
  function make725(env) {
    return H.capture(function module724(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r7 = metroRequire;
      r5 = exports;
      r4 = dependencies;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r5, r8, r6]);
      r2 = void 0;
      r5.setupRunLoop = r2;
      r6 = [];
      r8 = {code: "(function setupRunLoop_Pnpm_indexTs1(animationQueuePollingRate){let[setupTaskQueue,setupQueueMicrotask,setupSetTimeout,setupRequestAnimationFrame,setupSetImmediate,setupSetInterval]=this.__closure;setupTaskQueue();setupQueueMicrotask();setupSetTimeout();setupRequestAnimationFrame(animationQueuePollingRate);setupSetImmediate();setupSetInterval();})"};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.setupTaskQueue;
      r6[1] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.setupQueueMicrotask;
      r6[2] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.setupSetTimeout;
      r6[3] = r8;
      r8 = r4[3];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.setupRequestAnimationFrame;
      r6[4] = r8;
      r8 = r4[4];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.setupSetImmediate;
      r6[5] = r8;
      r4 = r4[5];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.setupSetInterval;
      r6[6] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r14 = r6;
      r7 = H.begin(r14);
      r6 = r14;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r13 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[4] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r14;
          r1 = r3;
        }
      }
      r4[5] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20580(r4);
      r7 = [];
      r7[0] = r13;
      r7[1] = r12;
      r7[2] = r11;
      r7[3] = r10;
      r7[4] = r9;
      r7[5] = r8;
      r4.__closure = r7;
      r0 = 16318616616210.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.setupRunLoop = r4;
      return r2;
    }, env);
  }

  // F20580 · setupRunLoop
  function make20580(env) {
    return H.capture(function setupRunLoop(arg1) {
      "use strict";
      const value = env[0];
      value();
      const value2 = env[1];
      value2();
      const value3 = env[2];
      value3();
      const value4 = env[3];
      value4(arg1);
      const value5 = env[4];
      value5();
      const value6 = env[5];
      value6();
      return void 0;
    }, env);
  }

  return make725(void 0);
};
