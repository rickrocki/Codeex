// Metro 2410 · chatViewModeFor
module.exports = function(H) {
  // F2411
  function make2411(env) {
    return H.capture(function module2410(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chatViewModeFor = make16632(void 0);
      exports.getChatViewMode = make16629(scope);
      exports.setChatViewMode = make16631(scope);
      exports.subscribeChatViewMode = make16630(scope);
      scope[0] = "native";
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F16629 · getChatViewMode
  function make16629(env) {
    return H.capture(function getChatViewMode() {
      var r0;
      r0 = "native";
      return r0;
    }, env);
  }

  // F16630 · subscribeChatViewMode
  function make16630(env) {
    return H.capture(function subscribeChatViewMode(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27192(scope);
    }, env);
  }

  // F16631 · setChatViewMode
  function make16631(env) {
    return H.capture(function setChatViewMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r2 = r0[0];
              if (r2 === r1) { block = 59; continue; }
              r0[0] = r1;
              r0 = r0[1];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 30:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 57; continue; }
              handler = 50;
              r3 = Reflect.apply(r3, r0, []);
              block = 30; continue;
            case 50:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 57:
              handler = -1;
              return r0;
            case 59:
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

  // F16632 · chatViewModeFor
  function make16632(env) {
    return H.capture(function chatViewModeFor(arg1, arg2) {
      var r0, r1;
      r0 = "native";
      return r0;
    }, env);
  }

  // F27192
  function make27192(env) {
    return H.capture(function fn27192() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2411(void 0);
};
