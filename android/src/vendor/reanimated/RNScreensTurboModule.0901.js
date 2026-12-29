// Metro 901 · RNScreensTurboModule
module.exports = function(H) {
  // F902
  function make902(env) {
    return H.capture(function module901(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r2 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r6, r7, [r3, r5, r2]);
      r1 = void 0;
      r3.RNScreensTurboModule = r1;
      r2 = {code: "(function pnpm_RNScreensTurboModuleTs1(){let[logger,defaultReturnValue]=this.__closure;logger.warn('RNScreensTurboModule has not been found. Check that you have installed `react-native-screens@3.30.0` or newer in your project and rebuilt your app.');return defaultReturnValue;})"};
      r4[2] = r2;
      r2 = global;
      r2 = r2.RNScreensTurboModule;
      if (!(r2)) {
        r5 = make7390(r4);
        r4 = {startTransition: null, updateTransition: null, finishTransition: null};
        r0 = 0;
        r6 = {topScreenId: -1, belowTopScreenId: -1, canStartTransition: false};
        r6 = Reflect.apply(r5, r0, [r6]);
        r4.startTransition = r6;
        r6 = Reflect.apply(r5, r0, []);
        r4.updateTransition = r6;
        r5 = Reflect.apply(r5, r0, []);
        r4.finishTransition = r5;
        r2 = r4;
      }
      r3.RNScreensTurboModule = r2;
      return r1;
    }, env);
  }

  // F7390 · noopFactory
  function make7390(env) {
    return H.capture(function noopFactory(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = env;
      r6 = r4[2];
      r5 = [];
      r5[0] = r6;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r2 = void 0;
      r4 = Reflect.apply(r6, r2, [r4]);
      r4 = r4.logger;
      r5[1] = r4;
      r4 = arg1;
      r5[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r9 = r5;
      r6 = H.begin(r9);
      r5 = r9;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r8 = void 0;
      if (!(r1)) {
        r7 = r9;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r10 = r6;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[0] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r3 = r10 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r9;
          r1 = r3;
        }
      }
      r4[1] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make31054(r4);
      r6 = [];
      r6[0] = r8;
      r6[1] = r7;
      r4.__closure = r6;
      r0 = 2287509312493.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F31054 · pnpm_RNScreensTurboModuleTs1
  function make31054(env) {
    return H.capture(function pnpm_RNScreensTurboModuleTs1() {
      "use strict";
      const value = env[0];
      const get_warn = value.warn;
      Reflect.apply(get_warn, value, ["RNScreensTurboModule has not been found. Check that you have installed `react-native-screens@3.30.0` or newer in your project and rebuilt your app."]);
      return env[1];
    }, env);
  }

  return make902(void 0);
};
