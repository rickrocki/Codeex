// Metro 2481 · consumeSettingsExtensionsRequest
module.exports = function(H) {
  // F2482
  function make2482(env) {
    return H.capture(function module2481(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.consumeSettingsExtensionsRequest = make17074(scope);
      exports.openExtensionPage = make17076(scope);
      exports.openSettingsExtensions = make17073(scope);
      exports.subscribeExtensionPage = make17077(scope);
      exports.subscribeSettingsExtensions = make17075(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      scope[1] = false;
      const global_Set2 = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F17073 · openSettingsExtensions
  function make17073(env) {
    return H.capture(function openSettingsExtensions() {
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

  // F17074 · consumeSettingsExtensionsRequest
  function make17074(env) {
    return H.capture(function consumeSettingsExtensionsRequest() {
      const value = env[1];
      env[1] = false;
      return value;
    }, env);
  }

  // F17075 · subscribeSettingsExtensions
  function make17075(env) {
    return H.capture(function subscribeSettingsExtensions(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27442(scope);
    }, env);
  }

  // F17076 · openExtensionPage
  function make17076(env) {
    return H.capture(function openExtensionPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = env;
              r0 = r0[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 18:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 46; continue; }
              handler = 39;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 18; continue;
            case 39:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 46:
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

  // F17077 · subscribeExtensionPage
  function make17077(env) {
    return H.capture(function subscribeExtensionPage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27443(scope);
    }, env);
  }

  // F27442
  function make27442(env) {
    return H.capture(function fn27442() {
      const get_p = env.p;
      const value = get_p[0];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27443
  function make27443(env) {
    return H.capture(function fn27443() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2482(void 0);
};
