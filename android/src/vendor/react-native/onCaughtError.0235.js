// Metro 235 · onCaughtError
module.exports = function(H) {
  // F236
  function make236(env) {
    return H.capture(function module235(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make4604(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.onCaughtError = make4606(scope);
      exports.onRecoverableError = make4607(scope);
      exports.onUncaughtError = make4605(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      return void 0;
    }, env);
  }

  // F4604 · getExtendedError
  function make4604(env) {
    return H.capture(function getExtendedError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = globalThis;
              r0 = H.globalValue("Error");
              r1 = r3 instanceof r0;
              r0 = r3;
              if (r1) { block = 93; continue; }
              r1 = env;
              if (typeof r3 === "string") { block = 65; continue; }
              r2 = r1[0];
              r5 = r2.SyntheticError;
              r4 = void 0;
              r6 = "Unspecified error";
              r7 = r4;
              r2 = Reflect.construct(r5, [r6]);
              r0 = H.isObject(r2) ? r2 : r4;
              block = 93; continue;
            case 65:
              handler = -1;
              r1 = r1[0];
              r1 = r1.SyntheticError;
              r2 = void 0;
              r7 = r2;
              r6 = r3;
              r1 = Reflect.construct(r1, [r6]);
              r0 = H.isObject(r1) ? r1 : r2;
            case 93:
              handler = 118;
              r1 = arg2;
              r1 = r1.componentStack;
              r0.componentStack = r1;
              r1 = true;
              r0.isComponentError = r1;
              block = 120; continue;
            case 118:
              handler = -1;
              r1 = caught;
            case 120:
              handler = -1;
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

  // F4605 · onUncaughtError
  function make4605(env) {
    return H.capture(function onUncaughtError(arg1, arg2) {
      const value = env[1];
      const value2 = value(arg1, arg2);
      const value3 = env[0];
      const get_default = value3.default;
      const get_handleException = get_default.handleException;
      Reflect.apply(get_handleException, get_default, [value2, true]);
      return void 0;
    }, env);
  }

  // F4606 · onCaughtError
  function make4606(env) {
    return H.capture(function onCaughtError(arg1, arg2) {
      const value = env[1];
      const value2 = value(arg1, arg2);
      const value3 = env[0];
      const get_default = value3.default;
      const get_handleException = get_default.handleException;
      Reflect.apply(get_handleException, get_default, [value2, false]);
      return void 0;
    }, env);
  }

  // F4607 · onRecoverableError
  function make4607(env) {
    return H.capture(function onRecoverableError(arg1, arg2) {
      const value = env[1];
      value(arg1, arg2);
      return void 0;
    }, env);
  }

  return make236(void 0);
};
