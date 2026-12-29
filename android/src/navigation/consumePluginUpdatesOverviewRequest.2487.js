// Metro 2487 · consumePluginUpdatesOverviewRequest
module.exports = function(H) {
  // F2488
  function make2488(env) {
    return H.capture(function module2487(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.consumePluginUpdatesOverviewRequest = make17103(scope);
      exports.openPluginUpdatesOverview = make17102(scope);
      exports.subscribePluginUpdatesOverview = make17104(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      scope[1] = false;
      return void 0;
    }, env);
  }

  // F17102 · openPluginUpdatesOverview
  function make17102(env) {
    return H.capture(function openPluginUpdatesOverview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = true;
              r0[1] = r1;
              r0 = r0[0];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 21:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 48; continue; }
              handler = 41;
              r3 = Reflect.apply(r3, r0, []);
              block = 21; continue;
            case 41:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 48:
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

  // F17103 · consumePluginUpdatesOverviewRequest
  function make17103(env) {
    return H.capture(function consumePluginUpdatesOverviewRequest() {
      const value = env[1];
      env[1] = false;
      return value;
    }, env);
  }

  // F17104 · subscribePluginUpdatesOverview
  function make17104(env) {
    return H.capture(function subscribePluginUpdatesOverview(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27451(scope);
    }, env);
  }

  // F27451
  function make27451(env) {
    return H.capture(function fn27451() {
      const get_p = env.p;
      const value = get_p[0];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2488(void 0);
};
