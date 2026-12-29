// Metro 2495 · consumeAutoSendRequest
module.exports = function(H) {
  // F2496
  function make2496(env) {
    return H.capture(function module2495(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.consumeAutoSendRequest = make17130(scope);
      exports.requestAutoSend = make17129(scope);
      exports.subscribeAutoSendRequest = make17131(scope);
      scope[0] = "";
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F17129 · requestAutoSend
  function make17129(env) {
    return H.capture(function requestAutoSend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              if (r3) { block = 10; continue; }
              r0 = void 0;
              return r0;
            case 10:
              handler = -1;
              r0 = env;
              r0[0] = r3;
              r0 = r0[1];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 29:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 57; continue; }
              handler = 50;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 29; continue;
            case 50:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 57:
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

  // F17130 · consumeAutoSendRequest
  function make17130(env) {
    return H.capture(function consumeAutoSendRequest() {
      const value = env[0];
      env[0] = "";
      return value;
    }, env);
  }

  // F17131 · subscribeAutoSendRequest
  function make17131(env) {
    return H.capture(function subscribeAutoSendRequest(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27461(scope);
    }, env);
  }

  // F27461
  function make27461(env) {
    return H.capture(function fn27461() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2496(void 0);
};
