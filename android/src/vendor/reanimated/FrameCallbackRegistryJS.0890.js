// Metro 890 · FrameCallbackRegistryJS
module.exports = function(H) {
  // F891
  function make891(env) {
    return H.capture(function module890(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = global;
      r3[0] = r1;
      r1 = metroRequire;
      r3[1] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[2] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = {code: "(function pnpm_FrameCallbackRegistryJSNativeTs1(){let[callback,callbackId]=this.__closure;global._frameCallbackRegistry.registerFrameCallback(callback,callbackId);})"};
      r3[3] = r1;
      r1 = {code: "(function pnpm_FrameCallbackRegistryJSNativeTs2(){let[callbackId]=this.__closure;global._frameCallbackRegistry.unregisterFrameCallback(callbackId);})"};
      r3[4] = r1;
      r1 = {code: "(function pnpm_FrameCallbackRegistryJSNativeTs3(){let[callbackId,state]=this.__closure;global._frameCallbackRegistry.manageStateFrameCallback(callbackId,state);})"};
      r3[5] = r1;
      r1 = make7379(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "registerFrameCallback";
      r4 = make7380(r3);
      H.own(r5, r6, r4, false);
      r6 = "unregisterFrameCallback";
      r4 = make7381(r3);
      H.own(r5, r6, r4, false);
      r4 = "manageStateFrameCallback";
      r3 = make7382(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7379 · FrameCallbackRegistryJS
  function make7379(env) {
    return H.capture(function FrameCallbackRegistryJS() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_scheduleOnUI = value4.scheduleOnUI;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_prepareUIRegistry = value6.prepareUIRegistry;
      get_scheduleOnUI(get_prepareUIRegistry);
      return Object.setPrototypeOf({nextCallbackId: 0}, get_prototype);
    }, env);
  }

  // F7380 · registerFrameCallback
  function make7380(env) {
    return H.capture(function registerFrameCallback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r5 = arg1;
      if (!(r5)) {
        r0 = -1;
        return r0;
      }
      r8 = this;
      r7 = env;
      r4 = r8.nextCallbackId;
      r6 = r8.nextCallbackId;
      r6 = H.inc(r6);
      r8.nextCallbackId = r6;
      r8 = r7[1];
      r6 = r7[2];
      r6 = r6[0];
      r2 = void 0;
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.scheduleOnUI;
      r8 = r7[3];
      r7 = [];
      r7[0] = r8;
      r7[1] = r5;
      r7[2] = r4;
      r5 = H.scope(env);
      r5[0] = r2;
      r5[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r5[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r5[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r5 = make31040(r5);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r5.__closure = r8;
      r0 = 8689632951430.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r5 = Reflect.apply(r6, r2, [r5]);
      return r4;
    }, env);
  }

  // F7381 · unregisterFrameCallback
  function make7381(env) {
    return H.capture(function unregisterFrameCallback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = env;
      r6 = r4[1];
      r5 = r4[2];
      r5 = r5[0];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.scheduleOnUI;
      r4 = r4[4];
      r6 = [];
      r6[0] = r4;
      r4 = arg1;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make31041(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 1464960073982.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F7382 · manageStateFrameCallback
  function make7382(env) {
    return H.capture(function manageStateFrameCallback(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r4 = env;
      r6 = r4[1];
      r5 = r4[2];
      r5 = r5[0];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.scheduleOnUI;
      r4 = r4[5];
      r6 = [];
      r6[0] = r4;
      r4 = arg1;
      r6[1] = r4;
      r4 = arg2;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r9 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make31042(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 14677492491387.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F31040 · pnpm_FrameCallbackRegistryJSNativeTs1
  function make31040(env) {
    return H.capture(function pnpm_FrameCallbackRegistryJSNativeTs1() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__frameCallbackRegistry = value._frameCallbackRegistry;
      const get_registerFrameCallback = get__frameCallbackRegistry.registerFrameCallback;
      const value2 = env[0];
      const value3 = env[1];
      Reflect.apply(get_registerFrameCallback, get__frameCallbackRegistry, [value2, value3]);
      return void 0;
    }, env);
  }

  // F31041 · pnpm_FrameCallbackRegistryJSNativeTs2
  function make31041(env) {
    return H.capture(function pnpm_FrameCallbackRegistryJSNativeTs2() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__frameCallbackRegistry = value._frameCallbackRegistry;
      const get_unregisterFrameCallback = get__frameCallbackRegistry.unregisterFrameCallback;
      const value2 = env[0];
      Reflect.apply(get_unregisterFrameCallback, get__frameCallbackRegistry, [value2]);
      return void 0;
    }, env);
  }

  // F31042 · pnpm_FrameCallbackRegistryJSNativeTs3
  function make31042(env) {
    return H.capture(function pnpm_FrameCallbackRegistryJSNativeTs3() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__frameCallbackRegistry = value._frameCallbackRegistry;
      const get_manageStateFrameCallback = get__frameCallbackRegistry.manageStateFrameCallback;
      const value2 = env[0];
      const value3 = env[1];
      Reflect.apply(get_manageStateFrameCallback, get__frameCallbackRegistry, [value2, value3]);
      return void 0;
    }, env);
  }

  return make891(void 0);
};
