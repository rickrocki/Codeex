// Metro 1331 · createPromiseHook
module.exports = function(H) {
  // F1332
  function make1332(env) {
    return H.capture(function module1331(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createPromiseHook = make9988(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F9988 · createPromiseHook
  function make9988(env) {
    return H.capture(function createPromiseHook(arg1) {
      const scope = H.scope(env);
      scope[2] = make22425(scope);
      scope[3] = make22426(scope);
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[1] = value2;
      const value3 = arg1();
      const get_then = value3.then;
      const value4 = make22427(scope);
      const value5 = Reflect.apply(get_then, value3, [value4]);
      const get_catch = value5.catch;
      const value6 = make22428(void 0);
      Reflect.apply(get_catch, value5, [value6]);
      return make22429(scope);
    }, env);
  }

  // F22425 · subscribe
  function make22425(env) {
    return H.capture(function subscribe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = H.scope(env);
      r4 = arg1;
      r1[0] = r4;
      r3 = r2[0];
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = r2[1];
        r2 = r3.add;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = make31615(r1);
        return r1;
      }
      r0 = void 0;
      r1 = make31614(r0);
      return r1;
    }, env);
  }

  // F22426 · getSnapshot
  function make22426(env) {
    return H.capture(function getSnapshot() {
      return env[0];
    }, env);
  }

  // F22427
  function make22427(env) {
    return H.capture(function fn22427(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = arg1;
              r2[0] = r0;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.from;
              r2 = r2[1];
              r0 = Reflect.apply(r0, r1, [r2]);
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 50:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 77; continue; }
              handler = 70;
              r3 = Reflect.apply(r3, r0, []);
              block = 50; continue;
            case 70:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 77:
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

  // F22428
  function make22428(env) {
    return H.capture(function fn22428(arg1) {
      throw arg1;
    }, env);
  }

  // F22429
  function make22429(env) {
    return H.capture(function fn22429() {
      const get_p = env.p;
      const value = get_p[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[2];
      const value3 = env[3];
      return get_useSyncExternalStore(value2, value3);
    }, env);
  }

  // F31614
  function make31614(env) {
    return H.capture(function fn31614() {
      return void 0;
    }, env);
  }

  // F31615
  function make31615(env) {
    return H.capture(function fn31615() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1332(void 0);
};
