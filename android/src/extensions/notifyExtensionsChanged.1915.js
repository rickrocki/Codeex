// Metro 1915 · notifyExtensionsChanged
module.exports = function(H) {
  // F1916
  function make1916(env) {
    return H.capture(function module1915(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.notifyExtensionsChanged = make13545(scope);
      exports.subscribeExtensionsChanged = make13546(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F13545 · notifyExtensionsChanged
  function make13545(env) {
    return H.capture(function notifyExtensionsChanged() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[0];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F13546 · subscribeExtensionsChanged
  function make13546(env) {
    return H.capture(function subscribeExtensionsChanged(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24420(scope);
    }, env);
  }

  // F24420
  function make24420(env) {
    return H.capture(function fn24420() {
      const get_p = env.p;
      const value = get_p[0];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1916(void 0);
};
