// Metro 128 · setTimeout
module.exports = function(H) {
  // F129
  function make129(env) {
    return H.capture(function module128(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = H.scope(env);
      r3 = global;
      r8[0] = r3;
      r7 = metroRequire;
      r8[1] = r7;
      r4 = exports;
      r6 = dependencies;
      r8[2] = r6;
      r3 = make4113(r8);
      r8[16] = r3;
      r3 = make4114(r8);
      r8[17] = r3;
      r3 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r9, r10, [r4, r5, r3]);
      r1 = void 0;
      r4.default = r1;
      r3 = r6[0];
      r9 = Reflect.apply(r7, r1, [r3]);
      r5 = r9.default;
      r3 = r6[1];
      r3 = Reflect.apply(r7, r1, [r3]);
      r3 = Reflect.apply(r5, r9, [r3]);
      r8[3] = r3;
      r0 = 16.666666666666668;
      r8[4] = r0;
      r0 = 1;
      r8[5] = r0;
      r5 = [];
      r8[6] = r5;
      r5 = [];
      r8[7] = r5;
      r5 = [];
      r8[8] = r5;
      r5 = [];
      r8[9] = r5;
      r5 = [];
      r8[10] = r5;
      r5 = [];
      r8[11] = r5;
      r5 = {};
      r8[12] = r5;
      r8[13] = r0;
      r5 = [];
      r8[14] = r5;
      r2 = false;
      r8[15] = r2;
      r5 = {setTimeout: null, setInterval: null, queueReactNativeMicrotask: null, requestAnimationFrame: null, requestIdleCallback: null, cancelIdleCallback: null, clearTimeout: null, clearInterval: null, clearReactNativeMicrotask: null, cancelAnimationFrame: null, callTimers: null, callIdleCallbacks: null, callReactNativeMicrotasks: null, emitTimeDriftWarning: null};
      r9 = make4115(r8);
      r5.setTimeout = r9;
      r9 = make4116(r8);
      r5.setInterval = r9;
      r9 = make4117(r8);
      r5.queueReactNativeMicrotask = r9;
      r9 = make4118(r8);
      r5.requestAnimationFrame = r9;
      r9 = make4119(r8);
      r5.requestIdleCallback = r9;
      r9 = make4120(r8);
      r5.cancelIdleCallback = r9;
      r9 = make4121(r8);
      r5.clearTimeout = r9;
      r9 = make4122(r8);
      r5.clearInterval = r9;
      r9 = make4123(r8);
      r5.clearReactNativeMicrotask = r9;
      r9 = make4124(r8);
      r5.cancelAnimationFrame = r9;
      r9 = make4125(r8);
      r5.callTimers = r9;
      r9 = make4126(r8);
      r5.callIdleCallbacks = r9;
      r9 = make4127(r8);
      r5.callReactNativeMicrotasks = r9;
      r9 = make4128(r8);
      r5.emitTimeDriftWarning = r9;
      r8[18] = r5;
      r8 = r3.default;
      r3 = r5;
      if (!(r8)) {
        r8 = {callReactNativeMicrotasks: null, queueReactNativeMicrotask: null};
        r9 = r5.callReactNativeMicrotasks;
        r8.callReactNativeMicrotasks = r9;
        r9 = r5.queueReactNativeMicrotask;
        r8.queueReactNativeMicrotask = r9;
        r3 = r8;
      }
      r6 = r6[4];
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r6.default;
      r6 = r7.setReactNativeMicrotasksCallback;
      r5 = r5.callReactNativeMicrotasks;
      r5 = Reflect.apply(r6, r7, [r5]);
      r4.default = r3;
      return r1;
    }, env);
  }

  // F4113 · _callReactNativeMicrotasksPass
  function make4113(env) {
    return H.capture(function _callReactNativeMicrotasksPass() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r8 = r7[10];
            r8 = r8.length;
            r3 = 0;
            if (r8 === r3) { block = 185; continue; }
            r9 = r7[10];
            r8 = [];
            r7[10] = r8;
            r8 = r9.length;
            r5 = r3 < r8;
            r2 = 1;
            r6 = void 0;
            r4 = -1;
            r0 = 0;
            if (!r5) { block = 170; continue; }
          case 58:
            r12 = r9[r0];
            r8 = H.scope(env);
            r8[0] = r3;
            r8[1] = r6;
            r8[2] = r6;
            r8[3] = r6;
            r8[4] = r6;
            r10 = r7[13];
            r5 = r12 > r10;
            r11 = r7[8];
            r10 = r11.indexOf;
            r12 = Reflect.apply(r10, r11, [r12]);
            r8[2] = r12;
            r1 = r0;
            if (r12 === r4) { block = 157; continue; }
            r10 = r7[7];
            r10 = r10[r12];
            r8[3] = r10;
            r11 = r7[6];
            r11 = r11[r12];
            r8[4] = r11;
            if (!r11) { block = 157; continue; }
            if (!r10) { block = 157; continue; }
            r8 = make19399(r8);
            r5 = Reflect.apply(r8, r6, []);
          case 157:
            r0 = r1 + r2;
            r8 = r9.length;
            if (r0 < r8) { block = 58; continue; }
          case 170:
            r7 = r7[10];
            r7 = r7.length;
            r6 = r7 > r3;
            return r6;
          case 185:
            r6 = false;
            return r6;
        }
      }
    }, env);
  }

  // F4114 · _clearIndex
  function make4114(env) {
    return H.capture(function _clearIndex(arg1) {
      const value = env[8];
      value[arg1] = null;
      const value2 = env[6];
      value2[arg1] = null;
      const value3 = env[7];
      value3[arg1] = null;
      const value4 = env[9];
      const get_push = value4.push;
      Reflect.apply(get_push, value4, [arg1]);
      return void 0;
    }, env);
  }

  // F4115 · setTimeout
  function make4115(env) {
    return H.capture(function setTimeout(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = H.scope(null);
      r2 = arg1;
      r4[0] = r2;
      r12 = 2;
      r2 = H.rest(arguments, r12);
      r4[1] = r2;
      r2 = r3[13];
      r2 = H.numeric(r2);
      r5 = H.inc(r2);
      r3[13] = r5;
      r6 = r3[9];
      r5 = r6.pop;
      r7 = Reflect.apply(r5, r6, []);
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r5 = r3[8];
        r7 = r5.length;
      }
      r6 = arg2;
      r5 = make19400(r4);
      r4 = r3[8];
      r4[r7] = r2;
      r4 = r3[6];
      r4[r7] = r5;
      r5 = r3[7];
      r4 = "setTimeout";
      r5[r7] = r4;
      if (!(r6)) {
        r6 = 0;
      }
      r4 = globalThis;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r10 = Reflect.apply(r4, r5, []);
      r7 = r3[1];
      r4 = r3[2];
      r4 = r4[3];
      r8 = Reflect.apply(r7, r1, [r4]);
      r3 = r3[3];
      r7 = r3.default;
      r4 = "NativeTiming is available";
      r4 = Reflect.apply(r8, r1, [r7, r4]);
      r4 = r3.default;
      r3 = r4.createTimer;
      r9 = false;
      r13 = r4;
      r12 = r2;
      r11 = r6;
      r3 = Reflect.apply(r3, r13, [r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  // F4116 · setInterval
  function make4116(env) {
    return H.capture(function setInterval(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = H.scope(null);
      r2 = arg1;
      r4[0] = r2;
      r12 = 2;
      r2 = H.rest(arguments, r12);
      r4[1] = r2;
      r2 = r3[13];
      r2 = H.numeric(r2);
      r5 = H.inc(r2);
      r3[13] = r5;
      r6 = r3[9];
      r5 = r6.pop;
      r7 = Reflect.apply(r5, r6, []);
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r5 = r3[8];
        r7 = r5.length;
      }
      r6 = arg2;
      r5 = make19401(r4);
      r4 = r3[8];
      r4[r7] = r2;
      r4 = r3[6];
      r4[r7] = r5;
      r5 = r3[7];
      r4 = "setInterval";
      r5[r7] = r4;
      if (!(r6)) {
        r6 = 0;
      }
      r4 = globalThis;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r10 = Reflect.apply(r4, r5, []);
      r7 = r3[1];
      r4 = r3[2];
      r4 = r4[3];
      r8 = Reflect.apply(r7, r1, [r4]);
      r3 = r3[3];
      r7 = r3.default;
      r4 = "NativeTiming is available";
      r4 = Reflect.apply(r8, r1, [r7, r4]);
      r4 = r3.default;
      r3 = r4.createTimer;
      r9 = true;
      r13 = r4;
      r12 = r2;
      r11 = r6;
      r3 = Reflect.apply(r3, r13, [r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  // F4117 · queueReactNativeMicrotask
  function make4117(env) {
    return H.capture(function queueReactNativeMicrotask(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = H.scope(null);
      r2 = arg1;
      r4[0] = r2;
      r7 = 1;
      r2 = H.rest(arguments, r7);
      r4[1] = r2;
      r2 = r3[13];
      r2 = H.numeric(r2);
      r5 = H.inc(r2);
      r3[13] = r5;
      r6 = r3[9];
      r5 = r6.pop;
      r6 = Reflect.apply(r5, r6, []);
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r5 = r3[8];
        r6 = r5.length;
      }
      r5 = make19402(r4);
      r4 = r3[8];
      r4[r6] = r2;
      r4 = r3[6];
      r4[r6] = r5;
      r5 = r3[7];
      r4 = "queueReactNativeMicrotask";
      r5[r6] = r4;
      r4 = r3[10];
      r3 = r4.push;
      r3 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F4118 · requestAnimationFrame
  function make4118(env) {
    return H.capture(function requestAnimationFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = r3[13];
      r2 = H.numeric(r2);
      r4 = H.inc(r2);
      r3[13] = r4;
      r5 = r3[9];
      r4 = r5.pop;
      r6 = Reflect.apply(r4, r5, []);
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r4 = r3[8];
        r6 = r4.length;
      }
      r5 = arg1;
      r4 = r3[8];
      r4[r6] = r2;
      r4 = r3[6];
      r4[r6] = r5;
      r5 = r3[7];
      r4 = "requestAnimationFrame";
      r5[r6] = r4;
      r4 = globalThis;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r9 = Reflect.apply(r4, r5, []);
      r6 = r3[1];
      r4 = r3[2];
      r4 = r4[3];
      r7 = Reflect.apply(r6, r1, [r4]);
      r3 = r3[3];
      r6 = r3.default;
      r4 = "NativeTiming is available";
      r4 = Reflect.apply(r7, r1, [r6, r4]);
      r4 = r3.default;
      r3 = r4.createTimer;
      r8 = false;
      r10 = 1;
      r12 = r4;
      r11 = r2;
      r3 = Reflect.apply(r3, r12, [r11, r10, r9, r8]);
      return r2;
    }, env);
  }

  // F4119 · requestIdleCallback
  function make4119(env) {
    return H.capture(function requestIdleCallback(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r5 = H.scope(env);
      r7 = arg1;
      r5[0] = r7;
      r3 = r4[11];
      r3 = r3.length;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r6 = r4[1];
        r3 = r4[2];
        r3 = r3[3];
        r1 = void 0;
        r9 = Reflect.apply(r6, r1, [r3]);
        r3 = r4[3];
        r8 = r3.default;
        r6 = "NativeTiming is available";
        r6 = Reflect.apply(r9, r1, [r8, r6]);
        r6 = r3.default;
        r3 = r6.setSendIdleEvents;
        r1 = true;
        r3 = Reflect.apply(r3, r6, [r1]);
      }
      r3 = arg2;
      r8 = r3;
      if (r8) {
        r8 = r3.timeout;
      }
      r1 = null;
      if (!(r8 == r1)) {
        r7 = make19403(r5);
      }
      r3 = r4[13];
      r3 = H.numeric(r3);
      r6 = H.inc(r3);
      r4[13] = r6;
      r9 = r4[9];
      r6 = r9.pop;
      r9 = Reflect.apply(r6, r9, []);
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r6 = r4[8];
        r9 = r6.length;
      }
      r6 = r4[8];
      r6[r9] = r3;
      r6 = r4[6];
      r6[r9] = r7;
      r7 = r4[7];
      r6 = "requestIdleCallback";
      r7[r9] = r6;
      r5[1] = r3;
      r7 = r4[11];
      r6 = r7.push;
      r6 = Reflect.apply(r6, r7, [r3]);
      if (!(r8 == r1)) {
        r7 = r4[18];
        r6 = r7.setTimeout;
        r5 = make19404(r5);
        r5 = Reflect.apply(r6, r7, [r5, r8]);
        r4 = r4[12];
        r4[r3] = r5;
      }
      return r3;
    }, env);
  }

  // F4120 · cancelIdleCallback
  function make4120(env) {
    return H.capture(function cancelIdleCallback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = arg1;
      r1 = null;
      if (!(r4 == r1)) {
        r6 = r2[8];
        r3 = r6.indexOf;
        r7 = Reflect.apply(r3, r6, [r4]);
        r0 = -1;
        if (!(r7 === r0)) {
          r3 = r2[7];
          r5 = r3[r7];
          r6[r7] = r1;
          r6 = r2[6];
          r6[r7] = r1;
          r3[r7] = r1;
          r6 = r2[9];
          r3 = r6.push;
          r3 = Reflect.apply(r3, r6, [r7]);
          r3 = "queueReactNativeMicrotask";
          if (!(r5 === r3)) {
            r3 = "requestIdleCallback";
            if (!(r5 === r3)) {
              r5 = r2[1];
              r3 = r2[2];
              r3 = r3[3];
              r1 = void 0;
              r7 = Reflect.apply(r5, r1, [r3]);
              r3 = r2[3];
              r6 = r3.default;
              r5 = "NativeTiming is available";
              r5 = Reflect.apply(r7, r1, [r6, r5]);
              r5 = r3.default;
              r3 = r5.deleteTimer;
              r3 = Reflect.apply(r3, r5, [r4]);
            }
          }
        }
      }
      r5 = r2[11];
      r3 = r5.indexOf;
      r6 = Reflect.apply(r3, r5, [r4]);
      r0 = -1;
      if (!(r6 === r0)) {
        r5 = r2[11];
        r3 = r5.splice;
        r0 = 1;
        r3 = Reflect.apply(r3, r5, [r6, r0]);
      }
      r3 = r2[12];
      r7 = r3[r4];
      if (r7) {
        r6 = r2[18];
        r5 = r6.clearTimeout;
        r5 = Reflect.apply(r5, r6, [r7]);
        r1 = delete r3[r4];
      }
      r3 = r2[11];
      r3 = r3.length;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r4 = r2[1];
        r3 = r2[2];
        r3 = r3[3];
        r1 = void 0;
        r5 = Reflect.apply(r4, r1, [r3]);
        r2 = r2[3];
        r4 = r2.default;
        r3 = "NativeTiming is available";
        r3 = Reflect.apply(r5, r1, [r4, r3]);
        r3 = r2.default;
        r2 = r3.setSendIdleEvents;
        r1 = false;
        r2 = Reflect.apply(r2, r3, [r1]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4121 · clearTimeout
  function make4121(env) {
    return H.capture(function clearTimeout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r1 = null;
      if (!(r4 == r1)) {
        r2 = env;
        r6 = r2[8];
        r3 = r6.indexOf;
        r7 = Reflect.apply(r3, r6, [r4]);
        r0 = -1;
        if (!(r7 === r0)) {
          r3 = r2[7];
          r5 = r3[r7];
          r6[r7] = r1;
          r6 = r2[6];
          r6[r7] = r1;
          r3[r7] = r1;
          r6 = r2[9];
          r3 = r6.push;
          r3 = Reflect.apply(r3, r6, [r7]);
          r3 = "queueReactNativeMicrotask";
          if (!(r5 === r3)) {
            r3 = "requestIdleCallback";
            if (!(r5 === r3)) {
              r5 = r2[1];
              r3 = r2[2];
              r3 = r3[3];
              r1 = void 0;
              r6 = Reflect.apply(r5, r1, [r3]);
              r2 = r2[3];
              r5 = r2.default;
              r3 = "NativeTiming is available";
              r3 = Reflect.apply(r6, r1, [r5, r3]);
              r3 = r2.default;
              r2 = r3.deleteTimer;
              r2 = Reflect.apply(r2, r3, [r4]);
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4122 · clearInterval
  function make4122(env) {
    return H.capture(function clearInterval(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r1 = null;
      if (!(r4 == r1)) {
        r2 = env;
        r6 = r2[8];
        r3 = r6.indexOf;
        r7 = Reflect.apply(r3, r6, [r4]);
        r0 = -1;
        if (!(r7 === r0)) {
          r3 = r2[7];
          r5 = r3[r7];
          r6[r7] = r1;
          r6 = r2[6];
          r6[r7] = r1;
          r3[r7] = r1;
          r6 = r2[9];
          r3 = r6.push;
          r3 = Reflect.apply(r3, r6, [r7]);
          r3 = "queueReactNativeMicrotask";
          if (!(r5 === r3)) {
            r3 = "requestIdleCallback";
            if (!(r5 === r3)) {
              r5 = r2[1];
              r3 = r2[2];
              r3 = r3[3];
              r1 = void 0;
              r6 = Reflect.apply(r5, r1, [r3]);
              r2 = r2[3];
              r5 = r2.default;
              r3 = "NativeTiming is available";
              r3 = Reflect.apply(r6, r1, [r5, r3]);
              r3 = r2.default;
              r2 = r3.deleteTimer;
              r2 = Reflect.apply(r2, r3, [r4]);
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4123 · clearReactNativeMicrotask
  function make4123(env) {
    return H.capture(function clearReactNativeMicrotask(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = arg1;
      r1 = null;
      if (!(r5 == r1)) {
        r6 = r2[8];
        r3 = r6.indexOf;
        r7 = Reflect.apply(r3, r6, [r5]);
        r0 = -1;
        if (!(r7 === r0)) {
          r3 = r2[7];
          r4 = r3[r7];
          r6[r7] = r1;
          r6 = r2[6];
          r6[r7] = r1;
          r3[r7] = r1;
          r6 = r2[9];
          r3 = r6.push;
          r3 = Reflect.apply(r3, r6, [r7]);
          r3 = "queueReactNativeMicrotask";
          if (!(r4 === r3)) {
            r3 = "requestIdleCallback";
            if (!(r4 === r3)) {
              r4 = r2[1];
              r3 = r2[2];
              r3 = r3[3];
              r1 = void 0;
              r7 = Reflect.apply(r4, r1, [r3]);
              r3 = r2[3];
              r6 = r3.default;
              r4 = "NativeTiming is available";
              r4 = Reflect.apply(r7, r1, [r6, r4]);
              r4 = r3.default;
              r3 = r4.deleteTimer;
              r3 = Reflect.apply(r3, r4, [r5]);
            }
          }
        }
      }
      r4 = r2[10];
      r3 = r4.indexOf;
      r4 = Reflect.apply(r3, r4, [r5]);
      r0 = -1;
      if (!(r4 === r0)) {
        r3 = r2[10];
        r2 = r3.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r3, [r4, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4124 · cancelAnimationFrame
  function make4124(env) {
    return H.capture(function cancelAnimationFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r1 = null;
      if (!(r4 == r1)) {
        r2 = env;
        r6 = r2[8];
        r3 = r6.indexOf;
        r7 = Reflect.apply(r3, r6, [r4]);
        r0 = -1;
        if (!(r7 === r0)) {
          r3 = r2[7];
          r5 = r3[r7];
          r6[r7] = r1;
          r6 = r2[6];
          r6[r7] = r1;
          r3[r7] = r1;
          r6 = r2[9];
          r3 = r6.push;
          r3 = Reflect.apply(r3, r6, [r7]);
          r3 = "queueReactNativeMicrotask";
          if (!(r5 === r3)) {
            r3 = "requestIdleCallback";
            if (!(r5 === r3)) {
              r5 = r2[1];
              r3 = r2[2];
              r3 = r3[3];
              r1 = void 0;
              r6 = Reflect.apply(r5, r1, [r3]);
              r2 = r2[3];
              r5 = r2.default;
              r3 = "NativeTiming is available";
              r3 = Reflect.apply(r6, r1, [r5, r3]);
              r3 = r2.default;
              r2 = r3.deleteTimer;
              r2 = Reflect.apply(r2, r3, [r4]);
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4125 · callTimers
  function make4125(env) {
    return H.capture(function callTimers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arg1;
            r11 = r10[1];
            r8 = r10[2];
            r8 = r8[3];
            r6 = void 0;
            r11 = Reflect.apply(r11, r6, [r8]);
            r12 = r9.length;
            r8 = "Cannot call `callTimers` with an empty list of IDs.";
            r3 = 0;
            r5 = r12 !== r3;
            r8 = Reflect.apply(r11, r6, [r5, r8]);
            r8 = r10[14];
            r8.length = r3;
            r8 = r9.length;
            r5 = r3 < r8;
            r1 = 1;
            r4 = -1;
            r0 = 0;
            if (!r5) { block = 193; continue; }
          case 81:
            r13 = r9[r0];
            r8 = H.scope(env);
            r8[0] = r3;
            r8[1] = r6;
            r8[2] = r6;
            r8[3] = r6;
            r8[4] = r6;
            r11 = r10[13];
            r5 = r13 > r11;
            r12 = r10[8];
            r11 = r12.indexOf;
            r13 = Reflect.apply(r11, r12, [r13]);
            r8[2] = r13;
            r2 = r0;
            if (r13 === r4) { block = 180; continue; }
            r11 = r10[7];
            r11 = r11[r13];
            r8[3] = r11;
            r12 = r10[6];
            r12 = r12[r13];
            r8[4] = r12;
            if (!r12) { block = 180; continue; }
            if (!r11) { block = 180; continue; }
            r8 = make19399(r8);
            r5 = Reflect.apply(r8, r6, []);
          case 180:
            r0 = r2 + r1;
            r8 = r9.length;
            if (r0 < r8) { block = 81; continue; }
          case 193:
            r11 = r10[14];
            r9 = r11.length;
            if (r9 > r3) { block = 208; continue; }
            return r6;
          case 208:
            r8 = r11;
            if (!(r9 > r1)) { block = 281; continue; }
            r7 = r1 < r9;
            r5 = null;
            r0 = r1;
            r8 = r11;
            if (!r7) { block = 281; continue; }
          case 230:
            r14 = r10[18];
            r13 = r14.setTimeout;
            r16 = make19405(r6);
            r15 = r16.bind;
            r11 = r10[14];
            r12 = r11[r0];
            r12 = Reflect.apply(r15, r16, [r5, r12]);
            r12 = Reflect.apply(r13, r14, [r12, r3]);
            r0 = r0 + r1;
            r8 = r11;
            if (r0 < r9) { block = 230; continue; }
          case 281:
            r8 = r8[0];
            throw r8;
        }
      }
    }, env);
  }

  // F4126 · callIdleCallbacks
  function make4126(env) {
    return H.capture(function callIdleCallbacks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r10 = arg1;
            r6 = r7[4];
            r8 = globalThis;
            r9 = H.globalValue("Date");
            r8 = r9.now;
            r8 = Reflect.apply(r8, r9, []);
            r8 = r8 - r10;
            r3 = r6 - r8;
            r6 = r7[5];
            if (r3 < r6) { block = 317; continue; }
            r8 = r7[14];
            r3 = 0;
            r8.length = r3;
            r8 = r7[11];
            r8 = r8.length;
            if (!(r8 > r3)) { block = 223; continue; }
            r9 = r7[11];
            r8 = [];
            r7[11] = r8;
            r8 = r9.length;
            r5 = r3 < r8;
            r2 = 1;
            r6 = void 0;
            r4 = -1;
            r0 = 0;
            if (!r5) { block = 223; continue; }
          case 111:
            r13 = r9[r0];
            r8 = H.scope(env);
            r8[0] = r10;
            r8[1] = r6;
            r8[2] = r6;
            r8[3] = r6;
            r8[4] = r6;
            r11 = r7[13];
            r5 = r13 > r11;
            r12 = r7[8];
            r11 = r12.indexOf;
            r13 = Reflect.apply(r11, r12, [r13]);
            r8[2] = r13;
            r1 = r0;
            if (r13 === r4) { block = 210; continue; }
            r11 = r7[7];
            r11 = r11[r13];
            r8[3] = r11;
            r12 = r7[6];
            r12 = r12[r13];
            r8[4] = r12;
            if (!r12) { block = 210; continue; }
            if (!r11) { block = 210; continue; }
            r8 = make19399(r8);
            r5 = Reflect.apply(r8, r6, []);
          case 210:
            r0 = r1 + r2;
            r8 = r9.length;
            if (r0 < r8) { block = 111; continue; }
          case 223:
            r8 = r7[11];
            r8 = r8.length;
            if (!(r8 === r3)) { block = 294; continue; }
            r9 = r7[1];
            r8 = r7[2];
            r8 = r8[3];
            r6 = void 0;
            r11 = Reflect.apply(r9, r6, [r8]);
            r8 = r7[3];
            r10 = r8.default;
            r9 = "NativeTiming is available";
            r9 = Reflect.apply(r11, r6, [r10, r9]);
            r9 = r8.default;
            r8 = r9.setSendIdleEvents;
            r6 = false;
            r8 = Reflect.apply(r8, r9, [r6]);
          case 294:
            r9 = r7[14];
            r8 = r9.forEach;
            r7 = make19406(r7);
            r7 = Reflect.apply(r8, r9, [r7]);
            r6 = void 0;
            return r6;
          case 317:
            r6 = void 0;
            return r6;
        }
      }
    }, env);
  }

  // F4127 · callReactNativeMicrotasks
  function make4127(env) {
    return H.capture(function callReactNativeMicrotasks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[14];
            r0 = 0;
            r4.length = r0;
            r4 = r3[16];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, []);
            if (!r2) { block = 39; continue; }
          case 28:
            r4 = r3[16];
            r2 = Reflect.apply(r4, r1, []);
            if (r2) { block = 28; continue; }
          case 39:
            r5 = r3[14];
            r4 = r5.forEach;
            r3 = make19407(r3);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
        }
      }
    }, env);
  }

  // F4128 · emitTimeDriftWarning
  function make4128(env) {
    return H.capture(function emitTimeDriftWarning(arg1) {
      var r0, r1, r2;
      r2 = env;
      r0 = r2[15];
      r1 = void 0;
      if (!(r0)) {
        r0 = true;
        r2[15] = r0;
        return r1;
      }
      return r1;
    }, env);
  }

  // F19399 · doCallTimer
  function make19399(env) {
    return H.capture(function doCallTimer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[3];
              r1 = "setInterval";
              if (r2 === r1) { block = 33; continue; }
              r3 = env.p;
              r5 = r3[17];
              r4 = r0[2];
              r3 = void 0;
              r3 = Reflect.apply(r5, r3, [r4]);
            case 33:
              handler = 158;
              r3 = "setTimeout";
              if (r2 === r3) { block = 146; continue; }
              if (r2 === r1) { block = 146; continue; }
              r1 = "queueReactNativeMicrotask";
              if (r2 === r1) { block = 146; continue; }
              r1 = "requestAnimationFrame";
              if (r2 === r1) { block = 111; continue; }
              r1 = "requestIdleCallback";
              if (!(r2 === r1)) { block = 156; continue; }
              r3 = r0[4];
              r2 = {timeRemaining: null, didTimeout: null};
              r1 = make30448(r0);
              r2.timeRemaining = r1;
              r1 = r0[1];
              r1 = !r1;
              r1 = !r1;
              r2.didTimeout = r1;
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r2]);
              block = 156; continue;
            case 111:
              handler = 158;
              r3 = r0[4];
              r1 = env.p;
              r1 = r1[0];
              r2 = r1.performance;
              r1 = r2.now;
              r2 = Reflect.apply(r1, r2, []);
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r2]);
              block = 156; continue;
            case 146:
              handler = 158;
              r1 = r0[4];
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
            case 156:
              handler = 158;
              block = 206; continue;
            case 158:
              handler = -1;
              r4 = caught;
              r0 = env.p;
              r2 = r0[14];
              r1 = r2.push;
              r5 = r0[1];
              r0 = r0[2];
              r3 = r0[2];
              r0 = void 0;
              r3 = Reflect.apply(r5, r0, [r3]);
              r0 = r3.default;
              r0 = Reflect.apply(r0, r3, [r4]);
              r0 = Reflect.apply(r1, r2, [r0]);
            case 206:
              handler = -1;
              r0 = void 0;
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

  // F19400
  function make19400(env) {
    return H.capture(function fn19400() {
      const value = env[0];
      const get_apply = value.apply;
      const value2 = env[1];
      return Reflect.apply(get_apply, value, [void 0, value2]);
    }, env);
  }

  // F19401
  function make19401(env) {
    return H.capture(function fn19401() {
      const value = env[0];
      const get_apply = value.apply;
      const value2 = env[1];
      return Reflect.apply(get_apply, value, [void 0, value2]);
    }, env);
  }

  // F19402
  function make19402(env) {
    return H.capture(function fn19402() {
      const value = env[0];
      const get_apply = value.apply;
      const value2 = env[1];
      return Reflect.apply(get_apply, value, [void 0, value2]);
    }, env);
  }

  // F19403
  function make19403(env) {
    return H.capture(function fn19403(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = env.p;
      r3 = r4[12];
      r2 = r1[1];
      r6 = r3[r2];
      if (r6) {
        r5 = r4[18];
        r4 = r5.clearTimeout;
        r4 = Reflect.apply(r4, r5, [r6]);
        r0 = delete r3[r2];
      }
      r2 = arg1;
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F19404
  function make19404(env) {
    return H.capture(function fn19404() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env.p;
      r6 = r3[11];
      r4 = r6.indexOf;
      r5 = env;
      r5 = r5[1];
      r7 = Reflect.apply(r4, r6, [r5]);
      r1 = -1;
      if (!(!(r7 > r1))) {
        r6 = r3[11];
        r4 = r6.splice;
        r0 = 1;
        r4 = Reflect.apply(r4, r6, [r7, r0]);
        r4 = r3[0];
        r6 = r4.performance;
        r4 = r6.now;
        r6 = Reflect.apply(r4, r6, []);
        r4 = H.scope(r3);
        r4[0] = r6;
        r2 = true;
        r4[1] = r2;
        r2 = void 0;
        r4[2] = r2;
        r4[3] = r2;
        r4[4] = r2;
        r7 = r3[8];
        r6 = r7.indexOf;
        r8 = Reflect.apply(r6, r7, [r5]);
        r4[2] = r8;
        if (!(r8 === r1)) {
          r6 = r3[7];
          r6 = r6[r8];
          r4[3] = r6;
          r7 = r3[6];
          r7 = r7[r8];
          r4[4] = r7;
          if (r7) {
            if (r6) {
              r4 = make19399(r4);
              r2 = Reflect.apply(r4, r2, []);
            }
          }
        }
      }
      r4 = r3[12];
      r2 = delete r4[r5];
      r4 = r3[11];
      r4 = r4.length;
      r1 = 0;
      if (!(!(r4 === r1))) {
        r5 = r3[1];
        r4 = r3[2];
        r4 = r4[3];
        r2 = void 0;
        r6 = Reflect.apply(r5, r2, [r4]);
        r3 = r3[3];
        r5 = r3.default;
        r4 = "NativeTiming is available";
        r4 = Reflect.apply(r6, r2, [r5, r4]);
        r4 = r3.default;
        r3 = r4.setSendIdleEvents;
        r2 = false;
        r3 = Reflect.apply(r3, r4, [r2]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F19405
  function make19405(env) {
    return H.capture(function fn19405(arg1) {
      throw arg1;
    }, env);
  }

  // F19406
  function make19406(env) {
    return H.capture(function fn19406(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[18];
      const get_setTimeout = value.setTimeout;
      const value2 = make30449(scope);
      return Reflect.apply(get_setTimeout, value, [value2, 0]);
    }, env);
  }

  // F19407
  function make19407(env) {
    return H.capture(function fn19407(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[18];
      const get_setTimeout = value.setTimeout;
      const value2 = make30450(scope);
      return Reflect.apply(get_setTimeout, value, [value2, 0]);
    }, env);
  }

  // F30448 · timeRemaining
  function make30448(env) {
    return H.capture(function timeRemaining() {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_p = env.p;
      const value = get_p[4];
      const value2 = get_p[0];
      const get_performance = value2.performance;
      const get_now = get_performance.now;
      const value3 = Reflect.apply(get_now, get_performance, []);
      const value4 = env[0];
      const value5 = value3 - value4;
      const value6 = value - value5;
      return Reflect.apply(get_max, global_Math, [0, value6]);
    }, env);
  }

  // F30449
  function make30449(env) {
    return H.capture(function fn30449() {
      const value = env[0];
      throw value;
    }, env);
  }

  // F30450
  function make30450(env) {
    return H.capture(function fn30450() {
      const value = env[0];
      throw value;
    }, env);
  }

  return make129(void 0);
};
