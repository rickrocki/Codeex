// Metro 2447 · createDeviceSnapshotSource
module.exports = function(H) {
  // F2448
  function make2448(env) {
    return H.capture(function module2447(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVICE_SNAPSHOT_PUBLISH_MS = void 0;
      exports.createDeviceSnapshotSource = make16927(scope);
      exports.DEVICE_SNAPSHOT_PUBLISH_MS = 120;
      scope[0] = 120;
      return void 0;
    }, env);
  }

  // F16927 · createDeviceSnapshotSource
  function make16927(env) {
    return H.capture(function createDeviceSnapshotSource() {
      const scope = H.scope(env);
      const value = {current: null};
      const value2 = {};
      value.current = value2;
      scope[0] = value;
      const get_current = value.current;
      scope[1] = get_current;
      scope[2] = null;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      const fn_cancel = make27343(scope);
      scope[4] = fn_cancel;
      const fn_flush = make27344(scope);
      scope[5] = fn_flush;
      const value5 = {latest: null, getSnapshot: null, subscribe: null, replace: null, flush: null, cancel: null};
      value5.latest = value;
      value5.getSnapshot = make27345(scope);
      value5.subscribe = make27346(scope);
      value5.replace = make27347(scope);
      value5.flush = fn_flush;
      value5.cancel = fn_cancel;
      return value5;
    }, env);
  }

  // F27343 · cancel
  function make27343(env) {
    return H.capture(function cancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[2];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[2];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2[2] = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27344 · flush
  function make27344(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[4];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              r4 = r1[1];
              r2 = r1[0];
              r3 = r2.current;
              if (r4 === r3) { block = 78; continue; }
              r2 = r2.current;
              r1[1] = r2;
              r3 = r1[3];
              r1 = r3;
              r2 = H.begin(r1);
            case 49:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 76; continue; }
              handler = 69;
              r3 = Reflect.apply(r3, r0, []);
              block = 49; continue;
            case 69:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 76:
              handler = -1;
              return r0;
            case 78:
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

  // F27345 · getSnapshot
  function make27345(env) {
    return H.capture(function getSnapshot() {
      return env[1];
    }, env);
  }

  // F27346 · subscribe
  function make27346(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make34236(scope);
    }, env);
  }

  // F27347 · replace
  function make27347(env) {
    return H.capture(function replace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r2 = r3[0];
      r5 = r2.current;
      if (!(r4 === r5)) {
        r2.current = r4;
        r2 = r3[2];
        r0 = null;
        if (!(!(r2 === r0))) {
          r2 = globalThis;
          r4 = H.globalValue("setTimeout");
          r2 = r3[5];
          r5 = env.p;
          r1 = r5[0];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2, r1]);
          r3[2] = r2;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34236
  function make34236(env) {
    return H.capture(function fn34236() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2448(void 0);
};
