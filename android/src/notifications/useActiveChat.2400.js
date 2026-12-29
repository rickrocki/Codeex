// Metro 2400 · useActiveChat
module.exports = function(H) {
  // F2401
  function make2401(env) {
    return H.capture(function module2400(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_getActiveChat = make16597(scope);
      scope[3] = fn_getActiveChat;
      const fn_subscribeActiveChat = make16599(scope);
      scope[4] = fn_subscribeActiveChat;
      scope[5] = make16601(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chatKeyOf = make16602(void 0);
      exports.getActiveChat = fn_getActiveChat;
      exports.setActiveChat = make16598(scope);
      exports.subscribeActiveChat = fn_subscribeActiveChat;
      exports.useActiveChat = make16600(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = null;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F16597 · getActiveChat
  function make16597(env) {
    return H.capture(function getActiveChat() {
      return env[1];
    }, env);
  }

  // F16598 · setActiveChat
  function make16598(env) {
    return H.capture(function setActiveChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = arg1;
              r1 = r4;
              if (!(typeof r1 === "function")) { block = 28; continue; }
              r3 = r0[1];
              r2 = void 0;
              r1 = Reflect.apply(r4, r2, [r3]);
            case 28:
              handler = -1;
              r2 = r0[1];
              if (r1 === r2) { block = 94; continue; }
              r0[1] = r1;
              r6 = r0[2];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 65:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 92; continue; }
              handler = 85;
              r3 = Reflect.apply(r3, r0, []);
              block = 65; continue;
            case 85:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 92:
              handler = -1;
              return r0;
            case 94:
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

  // F16599 · subscribeActiveChat
  function make16599(env) {
    return H.capture(function subscribeActiveChat(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27155(scope);
    }, env);
  }

  // F16600 · useActiveChat
  function make16600(env) {
    return H.capture(function useActiveChat() {
      const value = env[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[4];
      const value3 = env[3];
      const value4 = env[5];
      return get_useSyncExternalStore(value2, value3, value4);
    }, env);
  }

  // F16601 · _temp
  function make16601(env) {
    return H.capture(function _temp() {
      return null;
    }, env);
  }

  // F16602 · chatKeyOf
  function make16602(env) {
    return H.capture(function chatKeyOf(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = "";
      if (r2) {
        r1 = r2.chatKey;
        if (!(r1)) {
          r1 = r2.sessionId;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F27155
  function make27155(env) {
    return H.capture(function fn27155() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2401(void 0);
};
