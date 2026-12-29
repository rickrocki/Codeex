// Metro 2493 · consumeNewChatDraft
module.exports = function(H) {
  // F2494
  function make2494(env) {
    return H.capture(function module2493(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.consumeNewChatDraft = make17117(scope);
      exports.consumeNewChatDraftRequest = make17122(scope);
      exports.requestNewChatDraft = make17116(scope);
      exports.requestNewChatDraftForDevice = make17121(scope);
      exports.seedNewChatDraft = make17119(scope);
      exports.seededNewChatDraft = make17120(scope);
      exports.stashPendingNewSessionDraft = make17124(scope);
      exports.subscribeNewChatDraft = make17118(scope);
      exports.subscribeNewChatDraftRequest = make17123(scope);
      exports.takePendingNewSessionDraft = make17125(scope);
      scope[0] = null;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      scope[3] = null;
      const global_Set2 = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      scope[5] = null;
      return void 0;
    }, env);
  }

  // F17116 · requestNewChatDraft
  function make17116(env) {
    return H.capture(function requestNewChatDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r0[0] = r3;
              r0 = r0[1];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 50; continue; }
              handler = 43;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 22; continue;
            case 43:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 50:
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

  // F17117 · consumeNewChatDraft
  function make17117(env) {
    return H.capture(function consumeNewChatDraft() {
      const value = env[0];
      env[0] = null;
      return value;
    }, env);
  }

  // F17118 · subscribeNewChatDraft
  function make17118(env) {
    return H.capture(function subscribeNewChatDraft(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27459(scope);
    }, env);
  }

  // F17119 · seedNewChatDraft
  function make17119(env) {
    return H.capture(function seedNewChatDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r1 = env;
      r3 = arg2;
      r2 = r1[2];
      r1 = r2.set;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      return r0;
    }, env);
  }

  // F17120 · seededNewChatDraft
  function make17120(env) {
    return H.capture(function seededNewChatDraft(arg1) {
      const value = env[2];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F17121 · requestNewChatDraftForDevice
  function make17121(env) {
    return H.capture(function requestNewChatDraftForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r0[3] = r3;
              r0 = r0[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 50; continue; }
              handler = 43;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 22; continue;
            case 43:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 50:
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

  // F17122 · consumeNewChatDraftRequest
  function make17122(env) {
    return H.capture(function consumeNewChatDraftRequest() {
      const value = env[3];
      env[3] = null;
      return value;
    }, env);
  }

  // F17123 · subscribeNewChatDraftRequest
  function make17123(env) {
    return H.capture(function subscribeNewChatDraftRequest(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27460(scope);
    }, env);
  }

  // F17124 · stashPendingNewSessionDraft
  function make17124(env) {
    return H.capture(function stashPendingNewSessionDraft(arg1) {
      env[5] = arg1;
      return void 0;
    }, env);
  }

  // F17125 · takePendingNewSessionDraft
  function make17125(env) {
    return H.capture(function takePendingNewSessionDraft() {
      const value = env[5];
      env[5] = null;
      return value;
    }, env);
  }

  // F27459
  function make27459(env) {
    return H.capture(function fn27459() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27460
  function make27460(env) {
    return H.capture(function fn27460() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2494(void 0);
};
