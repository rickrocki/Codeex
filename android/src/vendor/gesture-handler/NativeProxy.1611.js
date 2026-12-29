// Metro 1611 · NativeProxy
module.exports = function(H) {
  // F1612
  function make1612(env) {
    return H.capture(function module1611(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r6 = H.scope(env);
      r9 = metroRequire;
      r6[0] = r9;
      r5 = exports;
      r4 = dependencies;
      r6[1] = r4;
      r7 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r5, r8, r7]);
      r2 = void 0;
      r5.NativeProxy = r2;
      r7 = r4[0];
      r8 = Reflect.apply(r9, r2, [r7]);
      r7 = r8.default;
      r4 = r4[1];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = Reflect.apply(r7, r8, [r4]);
      r6[2] = r4;
      r4 = r4.default;
      r7 = r4.flushOperations;
      r9 = r4.updateGestureHandlerConfig;
      r4 = {createGestureHandler: null, setGestureHandlerConfig: null, updateGestureHandlerConfig: null, dropGestureHandler: null, configureRelations: null, installUIRuntimeBindings: null};
      r8 = make11550(r6);
      r4.createGestureHandler = r8;
      r8 = make11551(r6);
      r4.setGestureHandlerConfig = r8;
      r8 = [];
      r10 = {code: "(function pnpm_NativeProxyTs1(handlerTag,newConfig){let[updateGestureHandlerConfig,flushOperations]=this.__closure;updateGestureHandlerConfig(handlerTag,newConfig);flushOperations();})"};
      r8[0] = r10;
      r8[1] = r9;
      r8[2] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r12;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r7[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r7[1] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r7 = make23172(r7);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r7.__closure = r9;
      r0 = 15385858546028.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r4.updateGestureHandlerConfig = r7;
      r7 = make11552(r6);
      r4.dropGestureHandler = r7;
      r7 = make11553(r6);
      r4.configureRelations = r7;
      r6 = make11554(r6);
      r4.installUIRuntimeBindings = r6;
      r5.NativeProxy = r4;
      return r2;
    }, env);
  }

  // F11550 · createGestureHandler
  function make11550(env) {
    return H.capture(function createGestureHandler(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_scheduleOperationToBeFlushed = value4.scheduleOperationToBeFlushed;
      const value5 = make23170(scope);
      get_scheduleOperationToBeFlushed(value5);
      return void 0;
    }, env);
  }

  // F11551 · setGestureHandlerConfig
  function make11551(env) {
    return H.capture(function setGestureHandlerConfig(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_scheduleOperationToBeFlushed = value4.scheduleOperationToBeFlushed;
      const value5 = make23171(scope);
      get_scheduleOperationToBeFlushed(value5);
      return void 0;
    }, env);
  }

  // F11552 · dropGestureHandler
  function make11552(env) {
    return H.capture(function dropGestureHandler(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_scheduleOperationToBeFlushed = value4.scheduleOperationToBeFlushed;
      const value5 = make23173(scope);
      get_scheduleOperationToBeFlushed(value5);
      return void 0;
    }, env);
  }

  // F11553 · configureRelations
  function make11553(env) {
    return H.capture(function configureRelations(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_scheduleOperationToBeFlushed = value4.scheduleOperationToBeFlushed;
      const value5 = make23174(scope);
      get_scheduleOperationToBeFlushed(value5);
      return void 0;
    }, env);
  }

  // F11554 · installUIRuntimeBindings
  function make11554(env) {
    return H.capture(function installUIRuntimeBindings() {
      const value = env[2];
      const get_default = value.default;
      const get_installUIRuntimeBindings = get_default.installUIRuntimeBindings;
      return Reflect.apply(get_installUIRuntimeBindings, get_default, []);
    }, env);
  }

  // F23170
  function make23170(env) {
    return H.capture(function fn23170() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r4 = r5.createGestureHandler;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r1[2];
      if (!(r1)) {
        r1 = {};
      }
      r1 = Reflect.apply(r4, r5, [r3, r2, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23171
  function make23171(env) {
    return H.capture(function fn23171() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_setGestureHandlerConfig = get_default.setGestureHandlerConfig;
      const value2 = env[0];
      const value3 = env[1];
      Reflect.apply(get_setGestureHandlerConfig, get_default, [value2, value3]);
      return void 0;
    }, env);
  }

  // F23172 · pnpm_NativeProxyTs1
  function make23172(env) {
    return H.capture(function pnpm_NativeProxyTs1(arg1, arg2) {
      const value = env[0];
      value(arg1, arg2);
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  // F23173
  function make23173(env) {
    return H.capture(function fn23173() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_dropGestureHandler = get_default.dropGestureHandler;
      const value2 = env[0];
      Reflect.apply(get_dropGestureHandler, get_default, [value2]);
      return void 0;
    }, env);
  }

  // F23174
  function make23174(env) {
    return H.capture(function fn23174() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_configureRelations = get_default.configureRelations;
      const value2 = env[0];
      const value3 = env[1];
      Reflect.apply(get_configureRelations, get_default, [value2, value3]);
      return void 0;
    }, env);
  }

  return make1612(void 0);
};
