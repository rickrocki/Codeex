// Metro 932 · initializeReanimatedModule
module.exports = function(H) {
  // F933
  function make933(env) {
    return H.capture(function module932(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r3 = H.scope(env);
      r4 = global;
      r3[0] = r4;
      r5 = metroRequire;
      r3[1] = r5;
      r8 = exports;
      r4 = dependencies;
      r3[2] = r4;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r8, r9, r7]);
      r7 = make7452(r3);
      r8.initializeReanimatedModule = r7;
      r7 = H.globalValue("globalThis");
      r6 = make7453(r3);
      r7.__toggleSlowAnimationsOnUIRuntime = r6;
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.runOnUISync;
      r7 = [];
      r5 = {code: "(function pnpm_initializersNativeTs1(){global._tagToJSPropNamesMapping={};})"};
      r7[0] = r5;
      r5 = r7;
      r6 = H.begin(r5);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7;
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r3 = make21017(r3);
      r0 = 4559181787150.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r3 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F7452 · initializeReanimatedModule
  function make7452(env) {
    return H.capture(function initializeReanimatedModule(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r5 = "[Reanimated] Tried to initialize Reanimated without a valid ReanimatedModule";
        r6 = r2;
        r1 = Reflect.construct(r3, [r5]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r3 = env;
      r2 = r3[1];
      r1 = r3[2];
      r4 = r1[0];
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r4]);
      r4 = r4.setCSSEventHandler;
      r3 = make21016(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r1[1];
      r3 = Reflect.apply(r2, r0, [r3]);
      r4 = r3.getStaticFeatureFlag;
      r3 = "EXPERIMENTAL_CSS_ANIMATIONS_FOR_SVG_COMPONENTS";
      r3 = Reflect.apply(r4, r0, [r3]);
      if (r3) {
        r1 = r1[2];
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.initSvgCssSupport;
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F7453
  function make7453(env) {
    return H.capture(function fn7453() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_toggleSlowAnimationsOnUIRuntime = value4.toggleSlowAnimationsOnUIRuntime;
      return get_toggleSlowAnimationsOnUIRuntime();
    }, env);
  }

  // F21016
  function make21016(env) {
    return H.capture(function fn21016(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_cssCallbacksRegistry = value4.cssCallbacksRegistry;
      const get_dispatch = get_cssCallbacksRegistry.dispatch;
      return Reflect.apply(get_dispatch, get_cssCallbacksRegistry, [arg1]);
    }, env);
  }

  // F21017 · pnpm_initializersNativeTs1
  function make21017(env) {
    return H.capture(function pnpm_initializersNativeTs1() {
      "use strict";
      const value = env[0];
      const value2 = {};
      value._tagToJSPropNamesMapping = value2;
      return void 0;
    }, env);
  }

  return make933(void 0);
};
