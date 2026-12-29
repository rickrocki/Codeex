// Metro 2767 · useDrawerAttentionHeight
module.exports = function(H) {
  // F2768
  function make2768(env) {
    return H.capture(function module2767(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make18254(scope);
      scope[6] = make18255(scope);
      const fn_drawerAttentionHeight = make18259(scope);
      scope[8] = fn_drawerAttentionHeight;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.drawerAttentionHeight = fn_drawerAttentionHeight;
      exports.drawerListPrefix = make18258(scope);
      exports.publishDrawerAttentionHeight = make18256(scope);
      exports.publishDrawerHeaderHeight = make18257(scope);
      exports.useDrawerAttentionHeight = make18260(scope);
      exports.useDrawerListPrefix = make18261(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = 0;
      scope[2] = 0;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      scope[5] = make18262(scope);
      scope[7] = make18263(void 0);
      return void 0;
    }, env);
  }

  // F18254 · subscribe
  function make18254(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28931(scope);
    }, env);
  }

  // F18255 · setIfChanged
  function make18255(env) {
    return H.capture(function setIfChanged(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = globalThis;
              r2 = H.globalValue("Math");
              r1 = r2.abs;
              r0 = arg2;
              r0 = r3 - r0;
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = 0.5;
              if (r1 < r0) { block = 94; continue; }
              r1 = env;
              r2 = arg3;
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, [r3]);
              r3 = r1[3];
              r1 = r3;
              r2 = H.begin(r1);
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

  // F18256 · publishDrawerAttentionHeight
  function make18256(env) {
    return H.capture(function publishDrawerAttentionHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[7];
      if (!(typeof r4 === "function")) {
        r9 = "Trying to call a non-function";
        r4 = H.invalid(r9);
      }
      r4 = arg1;
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      r6 = 0;
      if (r5) {
        r1 = r4 > r0;
        r6 = 0;
        if (r1) {
          r6 = r4;
        }
      }
      r5 = r3[6];
      r4 = r3[1];
      r1 = void 0;
      r3 = make28932(r3);
      r2 = Reflect.apply(r5, r1, [r6, r4, r3]);
      return r1;
    }, env);
  }

  // F18257 · publishDrawerHeaderHeight
  function make18257(env) {
    return H.capture(function publishDrawerHeaderHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[7];
      if (!(typeof r4 === "function")) {
        r9 = "Trying to call a non-function";
        r4 = H.invalid(r9);
      }
      r4 = arg1;
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      r6 = 0;
      if (r5) {
        r1 = r4 > r0;
        r6 = 0;
        if (r1) {
          r6 = r4;
        }
      }
      r5 = r3[6];
      r4 = r3[2];
      r1 = void 0;
      r3 = make28933(r3);
      r2 = Reflect.apply(r5, r1, [r6, r4, r3]);
      return r1;
    }, env);
  }

  // F18258 · drawerListPrefix
  function make18258(env) {
    return H.capture(function drawerListPrefix() {
      const value = env[1];
      const value2 = env[2];
      return value + value2;
    }, env);
  }

  // F18259 · drawerAttentionHeight
  function make18259(env) {
    return H.capture(function drawerAttentionHeight() {
      return env[1];
    }, env);
  }

  // F18260 · useDrawerAttentionHeight
  function make18260(env) {
    return H.capture(function useDrawerAttentionHeight() {
      const value = env[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[4];
      const value3 = env[8];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F18261 · useDrawerListPrefix
  function make18261(env) {
    return H.capture(function useDrawerListPrefix() {
      const value = env[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[4];
      const value3 = env[5];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F18262 · getSnapshot
  function make18262(env) {
    return H.capture(function getSnapshot() {
      const value = env[1];
      const value2 = env[2];
      return value + value2;
    }, env);
  }

  // F18263 · normalize
  function make18263(env) {
    return H.capture(function normalize(arg1) {
    }, env);
  }

  // F28931
  function make28931(env) {
    return H.capture(function fn28931() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28932
  function make28932(env) {
    return H.capture(function fn28932(arg1) {
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F28933
  function make28933(env) {
    return H.capture(function fn28933(arg1) {
      env[2] = arg1;
      return void 0;
    }, env);
  }

  return make2768(void 0);
};
