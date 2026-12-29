// Metro 2836 · useVoiceDictation
module.exports = function(H) {
  // F2837
  function make2837(env) {
    return H.capture(function module2836(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make18475(scope);
      scope[4] = make18478(scope);
      scope[5] = make18479(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginVoiceDictation = make18476(scope);
      exports.endVoiceDictation = make18477(scope);
      exports.useVoiceDictation = make18480(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = {dictating: false, base: ""};
      scope[1] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F18475 · emit
  function make18475(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[2];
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

  // F18476 · beginVoiceDictation
  function make18476(env) {
    return H.capture(function beginVoiceDictation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = {dictating: true, base: null};
            r3 = arg1;
            r2.base = r3;
            r4 = r2.dictating;
            r3 = r1[1];
            r3 = r3.dictating;
            if (!(r4 === r3)) { block = 54; continue; }
            r4 = r2.base;
            r3 = r1[1];
            r3 = r3.base;
            if (r4 === r3) { block = 68; continue; }
          case 54:
            r1[1] = r2;
            r1 = r1[3];
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, []);
          case 68:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F18477 · endVoiceDictation
  function make18477(env) {
    return H.capture(function endVoiceDictation() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = {dictating: false, base: null};
            r3 = r1[1];
            r3 = r3.base;
            r2.base = r3;
            r4 = r2.dictating;
            r3 = r1[1];
            r3 = r3.dictating;
            if (!(r4 === r3)) { block = 64; continue; }
            r4 = r2.base;
            r3 = r1[1];
            r3 = r3.base;
            if (r4 === r3) { block = 78; continue; }
          case 64:
            r1[1] = r2;
            r1 = r1[3];
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, []);
          case 78:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F18478 · subscribe
  function make18478(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make29296(scope);
    }, env);
  }

  // F18479 · snapshot
  function make18479(env) {
    return H.capture(function snapshot() {
      return env[1];
    }, env);
  }

  // F18480 · useVoiceDictation
  function make18480(env) {
    return H.capture(function useVoiceDictation() {
      const value = env[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[4];
      const value3 = env[5];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F29296
  function make29296(env) {
    return H.capture(function fn29296() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2837(void 0);
};
