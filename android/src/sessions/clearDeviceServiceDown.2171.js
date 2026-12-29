// Metro 2171 · clearDeviceServiceDown
module.exports = function(H) {
  // F2172
  function make2172(env) {
    return H.capture(function module2171(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make15297(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearDeviceServiceDown = make15299(scope);
      exports.getDeviceServiceDownFlags = make15296(scope);
      exports.isHostNotReady = make15294(scope);
      exports.noteDeviceServiceDown = make15298(scope);
      exports.subscribeDeviceServiceDown = make15295(scope);
      const global_Set = H.globalValue("Set");
      const value2 = ["err.host.injectMissing", "err.net.internalUnknown"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[1] = value6;
      const global_Set3 = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set3, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[2] = value8;
      return void 0;
    }, env);
  }

  // F15294 · isHostNotReady
  function make15294(env) {
    return H.capture(function isHostNotReady(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r4 = r1.i18nKey;
          r1 = typeof r4 === "string";
          if (!(!(typeof r4 === "string"))) {
            r2 = env;
            r3 = r2[0];
            r2 = r3.has;
            r1 = Reflect.apply(r2, r3, [r4]);
          }
          return r1;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F15295 · subscribeDeviceServiceDown
  function make15295(env) {
    return H.capture(function subscribeDeviceServiceDown(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25859(scope);
    }, env);
  }

  // F15296 · getDeviceServiceDownFlags
  function make15296(env) {
    return H.capture(function getDeviceServiceDownFlags() {
      return env[1];
    }, env);
  }

  // F15297 · emit
  function make15297(env) {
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

  // F15298 · noteDeviceServiceDown
  function make15298(env) {
    return H.capture(function noteDeviceServiceDown(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (r4) {
        r1 = env;
        r3 = r1[1];
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = true;
        if (!(r0 === r2)) {
          r2 = globalThis;
          r5 = H.globalValue("Set");
          r6 = r1[1];
          r3 = void 0;
          r7 = r3;
          r2 = Reflect.construct(r5, [r6]);
          r2 = H.isObject(r2) ? r2 : r3;
          r3 = r2.add;
          r3 = Reflect.apply(r3, r2, [r4]);
          r1[1] = r2;
          r1 = r1[3];
          r0 = void 0;
          r0 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15299 · clearDeviceServiceDown
  function make15299(env) {
    return H.capture(function clearDeviceServiceDown(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (r4) {
        r1 = env;
        r3 = r1[1];
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = false;
        if (!(r0 === r2)) {
          r2 = globalThis;
          r5 = H.globalValue("Set");
          r6 = r1[1];
          r3 = void 0;
          r7 = r3;
          r2 = Reflect.construct(r5, [r6]);
          r2 = H.isObject(r2) ? r2 : r3;
          r3 = r2.delete;
          r3 = Reflect.apply(r3, r2, [r4]);
          r1[1] = r2;
          r1 = r1[3];
          r0 = void 0;
          r0 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25859
  function make25859(env) {
    return H.capture(function fn25859() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2172(void 0);
};
