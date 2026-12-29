// Metro 2844 · useVoiceActive
module.exports = function(H) {
  // F2845
  function make2845(env) {
    return H.capture(function module2844(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make18500(scope);
      scope[4] = make18501(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.setVoiceActive = make18503(scope);
      exports.useVoiceActive = make18502(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = false;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F18500 · subscribe
  function make18500(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make29316(scope);
    }, env);
  }

  // F18501 · snapshot
  function make18501(env) {
    return H.capture(function snapshot() {
      return env[1];
    }, env);
  }

  // F18502 · useVoiceActive
  function make18502(env) {
    return H.capture(function useVoiceActive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = false;
      return r0;
    }, env);
  }

  // F18503 · setVoiceActive
  function make18503(env) {
    return H.capture(function setVoiceActive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r2 = r0[1];
              if (r2 === r1) { block = 77; continue; }
              r0[1] = r1;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = r0[2];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 48:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 75; continue; }
              handler = 68;
              r3 = Reflect.apply(r3, r0, []);
              block = 48; continue;
            case 68:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 75:
              handler = -1;
              return r0;
            case 77:
              handler = -1;
              r0 = void 0;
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

  // F29316
  function make29316(env) {
    return H.capture(function fn29316() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2845(void 0);
};
