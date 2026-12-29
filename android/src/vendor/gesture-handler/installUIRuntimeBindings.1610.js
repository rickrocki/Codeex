// Metro 1610 · installUIRuntimeBindings
module.exports = function(H) {
  // F1611
  function make1611(env) {
    return H.capture(function module1610(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.installUIRuntimeBindings = make11549(scope);
      return void 0;
    }, env);
  }

  // F11549 · installUIRuntimeBindings
  function make11549(env) {
    return H.capture(function installUIRuntimeBindings(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ghQueueMicrotask = value4.ghQueueMicrotask;
      const value5 = make23169(scope);
      get_ghQueueMicrotask(value5);
      return void 0;
    }, env);
  }

  // F23169
  function make23169(env) {
    return H.capture(function fn23169() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = globalThis;
              r3 = H.globalValue("globalThis");
              r0 = env;
              r4 = r0[0];
              r0 = null;
              r5 = r4 == r0;
              r2 = void 0;
              r0 = void 0;
              if (r5) { block = 32; continue; }
              r0 = Reflect.apply(r4, r2, []);
            case 32:
              handler = -1;
              r3.__RNGH_UI_WORKLET_RUNTIME_HOLDER = r0;
              handler = 88;
              r0 = env.p;
              r3 = r0[0];
              r0 = r0[1];
              r0 = r0[1];
              r0 = Reflect.apply(r3, r2, [r0]);
              r3 = r0.NativeProxy;
              r0 = r3.installUIRuntimeBindings;
              r0 = Reflect.apply(r0, r3, []);
              handler = -1;
              r0 = H.globalValue("globalThis");
              r0.__RNGH_UI_WORKLET_RUNTIME_HOLDER = r2;
              return r2;
            case 88:
              handler = -1;
              r0 = caught;
              r1 = H.globalValue("globalThis");
              r1.__RNGH_UI_WORKLET_RUNTIME_HOLDER = r2;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1611(void 0);
};
