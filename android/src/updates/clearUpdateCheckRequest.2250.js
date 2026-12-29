// Metro 2250 · clearUpdateCheckRequest
module.exports = function(H) {
  // F2251
  function make2251(env) {
    return H.capture(function module2250(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make15798(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearUpdateCheckRequest = make15806(scope);
      exports.clearUpdateModalRequest = make15802(scope);
      exports.getUpdateCheckRequested = make15803(scope);
      exports.getUpdateModalRequested = make15799(scope);
      exports.requestUpdateCheck = make15805(scope);
      exports.requestUpdateModal = make15801(scope);
      exports.subscribeUpdateCheckRequest = make15804(scope);
      exports.subscribeUpdateModalRequest = make15800(scope);
      scope[0] = false;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      scope[3] = false;
      const global_Set2 = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F15798 · emit
  function make15798(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[1];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F15799 · getUpdateModalRequested
  function make15799(env) {
    return H.capture(function getUpdateModalRequested() {
      return env[0];
    }, env);
  }

  // F15800 · subscribeUpdateModalRequest
  function make15800(env) {
    return H.capture(function subscribeUpdateModalRequest(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26206(scope);
    }, env);
  }

  // F15801 · requestUpdateModal
  function make15801(env) {
    return H.capture(function requestUpdateModal() {
      env[0] = true;
      const value = env[2];
      value();
      return void 0;
    }, env);
  }

  // F15802 · clearUpdateModalRequest
  function make15802(env) {
    return H.capture(function clearUpdateModalRequest() {
      env[0] = false;
      const value = env[2];
      value();
      return void 0;
    }, env);
  }

  // F15803 · getUpdateCheckRequested
  function make15803(env) {
    return H.capture(function getUpdateCheckRequested() {
      return env[3];
    }, env);
  }

  // F15804 · subscribeUpdateCheckRequest
  function make15804(env) {
    return H.capture(function subscribeUpdateCheckRequest(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26207(scope);
    }, env);
  }

  // F15805 · requestUpdateCheck
  function make15805(env) {
    return H.capture(function requestUpdateCheck() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = true;
              r0[3] = r1;
              r0 = r0[4];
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

  // F15806 · clearUpdateCheckRequest
  function make15806(env) {
    return H.capture(function clearUpdateCheckRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = false;
              r0[3] = r1;
              r0 = r0[4];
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

  // F26206
  function make26206(env) {
    return H.capture(function fn26206() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26207
  function make26207(env) {
    return H.capture(function fn26207() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2251(void 0);
};
