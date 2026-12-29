// Metro 2546 · useChatListFrozen
module.exports = function(H) {
  // F2547
  function make2547(env) {
    return H.capture(function module2546(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[10] = make17365(scope);
      const fn_isChatListFrozen = make17366(scope);
      scope[11] = fn_isChatListFrozen;
      scope[12] = make17372(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.installDebugFreeze = make17373(scope);
      exports.isCacheWriteFrozen = make17368(scope);
      exports.isChatListFrozen = fn_isChatListFrozen;
      exports.isChatPageFrozen = make17367(scope);
      exports.isDebugProbeEnabled = make17371(scope);
      exports.isProjectionFrozen = make17369(scope);
      exports.isStreamEventsFrozen = make17370(scope);
      exports.useChatListFrozen = make17374(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      scope[1] = value5;
      scope[2] = "@dsh/debug-freeze/v1";
      scope[3] = false;
      scope[4] = false;
      scope[5] = false;
      scope[6] = false;
      scope[7] = false;
      scope[8] = false;
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[9] = value7;
      return void 0;
    }, env);
  }

  // F17365 · publish
  function make17365(env) {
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
              r6 = r0[9];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 28:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 55; continue; }
              handler = 48;
              r3 = Reflect.apply(r3, r0, []);
              block = 28; continue;
            case 48:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 55:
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

  // F17366 · isChatListFrozen
  function make17366(env) {
    return H.capture(function isChatListFrozen() {
      return env[3];
    }, env);
  }

  // F17367 · isChatPageFrozen
  function make17367(env) {
    return H.capture(function isChatPageFrozen() {
      return env[4];
    }, env);
  }

  // F17368 · isCacheWriteFrozen
  function make17368(env) {
    return H.capture(function isCacheWriteFrozen() {
      return env[5];
    }, env);
  }

  // F17369 · isProjectionFrozen
  function make17369(env) {
    return H.capture(function isProjectionFrozen() {
      return env[6];
    }, env);
  }

  // F17370 · isStreamEventsFrozen
  function make17370(env) {
    return H.capture(function isStreamEventsFrozen() {
      return env[8];
    }, env);
  }

  // F17371 · isDebugProbeEnabled
  function make17371(env) {
    return H.capture(function isDebugProbeEnabled() {
      return env[7];
    }, env);
  }

  // F17372 · subscribe
  function make17372(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27820(scope);
    }, env);
  }

  // F17373 · installDebugFreeze
  function make17373(env) {
    return H.capture(function installDebugFreeze() {
      const value = env[1];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[2];
      const value3 = Reflect.apply(get_getItem, get_default, [value2]);
      const get_then = value3.then;
      const value4 = make27821(env);
      const value5 = Reflect.apply(get_then, value3, [value4]);
      const get_catch = value5.catch;
      const value6 = make27822(void 0);
      Reflect.apply(get_catch, value5, [value6]);
      return void 0;
    }, env);
  }

  // F17374 · useChatListFrozen
  function make17374(env) {
    return H.capture(function useChatListFrozen() {
      const value = env[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[12];
      const value3 = env[11];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F27820
  function make27820(env) {
    return H.capture(function fn27820() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27821
  function make27821(env) {
    return H.capture(function fn27821(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = arg1;
              r0 = void 0;
              r1 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r4 = void 0;
              r3 = void 0;
              r2 = void 0;
              if (r10) { block = 24; continue; }
              return r0;
            case 24:
              handler = 284;
              r8 = globalThis;
              r9 = H.globalValue("JSON");
              r8 = r9.parse;
              r9 = Reflect.apply(r8, r9, [r10]);
              r1 = r9;
              r8 = null;
              r11 = r9 == r8;
              r10 = void 0;
              if (r11) { block = 64; continue; }
              r10 = r9.chatList;
            case 64:
              handler = 284;
              r9 = true;
              r7 = r10 === r9;
              r11 = r1;
              r12 = r11 == r8;
              r10 = void 0;
              if (r12) { block = 90; continue; }
              r10 = r11.chatPage;
            case 90:
              handler = 284;
              r6 = r10 === r9;
              r11 = r1;
              r12 = r11 == r8;
              r10 = void 0;
              if (r12) { block = 112; continue; }
              r10 = r11.cacheWrite;
            case 112:
              handler = 284;
              r5 = r10 === r9;
              r11 = r1;
              r12 = r11 == r8;
              r10 = void 0;
              if (r12) { block = 134; continue; }
              r10 = r11.projection;
            case 134:
              handler = 284;
              r4 = r10 === r9;
              r11 = r1;
              r12 = r11 == r8;
              r10 = void 0;
              if (r12) { block = 156; continue; }
              r10 = r11.probe;
            case 156:
              handler = 284;
              r3 = r10 === r9;
              r10 = r1 == r8;
              r8 = void 0;
              if (r10) { block = 177; continue; }
              r8 = r1.streamEvents;
            case 177:
              handler = 284;
              r1 = env;
              r2 = r8 === r9;
              r9 = r7;
              r8 = r1[3];
              if (!(r9 === r8)) { block = 250; continue; }
              r9 = r6;
              r8 = r1[4];
              if (!(r9 === r8)) { block = 250; continue; }
              r9 = r5;
              r8 = r1[5];
              if (!(r9 === r8)) { block = 250; continue; }
              r9 = r4;
              r8 = r1[6];
              if (!(r9 === r8)) { block = 250; continue; }
              r9 = r3;
              r8 = r1[7];
              if (!(r9 === r8)) { block = 250; continue; }
              r9 = r2;
              r8 = r1[8];
              if (r9 === r8) { block = 282; continue; }
            case 250:
              handler = 284;
              r1[3] = r7;
              r1[4] = r6;
              r1[5] = r5;
              r1[6] = r4;
              r1[7] = r3;
              r1[8] = r2;
              r1 = r1[10];
              r1 = Reflect.apply(r1, r0, []);
            case 282:
              handler = 284;
              block = 286; continue;
            case 284:
              handler = -1;
              r1 = caught;
            case 286:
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

  // F27822
  function make27822(env) {
    return H.capture(function fn27822() {
      return void 0;
    }, env);
  }

  return make2547(void 0);
};
