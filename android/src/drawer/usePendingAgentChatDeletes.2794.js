// Metro 2794 · usePendingAgentChatDeletes
module.exports = function(H) {
  // F2795
  function make2795(env) {
    return H.capture(function module2794(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make18333(scope);
      scope[7] = make18335(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deleteAgentChatNow = make18334(scope);
      exports.usePendingAgentChatDeletes = make18336(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      const value5 = [];
      scope[4] = value5;
      const global_Set2 = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      scope[8] = make18337(scope);
      return void 0;
    }, env);
  }

  // F18333 · publish
  function make18333(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = r0[3];
              r1 = [];
              r5 = 0;
              r7 = r1;
              r2 = H.append(r7, r6, r5);
              r0[4] = r1;
              r0 = r0[5];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 36:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 63; continue; }
              handler = 56;
              r3 = Reflect.apply(r3, r0, []);
              block = 36; continue;
            case 56:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 63:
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

  // F18334 · deleteAgentChatNow
  function make18334(env) {
    return H.capture(function deleteAgentChatNow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = H.scope(env);
      r5 = arg2;
      r2[0] = r5;
      r7 = r3[3];
      r4 = r7.has;
      r4 = Reflect.apply(r4, r7, [r5]);
      r0 = void 0;
      if (!(r4)) {
        r4 = arg1;
        r6 = r7.add;
        r6 = Reflect.apply(r6, r7, [r5]);
        r6 = r3[6];
        r1 = Reflect.apply(r6, r0, []);
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.deleteLocalAgentChat;
        r5 = Reflect.apply(r3, r0, [r4, r5]);
        r4 = r5.catch;
        r3 = make29067(r0);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.finally;
        r2 = make29068(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F18335 · subscribe
  function make18335(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make29069(scope);
    }, env);
  }

  // F18336 · usePendingAgentChatDeletes
  function make18336(env) {
    return H.capture(function usePendingAgentChatDeletes() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[7];
      const value3 = env[8];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F18337 · snapshotOf
  function make18337(env) {
    return H.capture(function snapshotOf() {
      return env[4];
    }, env);
  }

  // F29067
  function make29067(env) {
    return H.capture(function fn29067() {
      return void 0;
    }, env);
  }

  // F29068
  function make29068(env) {
    return H.capture(function fn29068() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      const value3 = get_p[6];
      value3();
      return void 0;
    }, env);
  }

  // F29069
  function make29069(env) {
    return H.capture(function fn29069() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2795(void 0);
};
