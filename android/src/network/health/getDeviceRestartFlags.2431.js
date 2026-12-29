// Metro 2431 · getDeviceRestartFlags
module.exports = function(H) {
  // F2432
  function make2432(env) {
    return H.capture(function module2431(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make16793(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getDeviceRestartFlags = make16792(scope);
      exports.reconcileDeviceRestartFlags = make16794(scope);
      exports.subscribeDeviceRestart = make16791(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const global_Set2 = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      return void 0;
    }, env);
  }

  // F16791 · subscribeDeviceRestart
  function make16791(env) {
    return H.capture(function subscribeDeviceRestart(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27272(scope);
    }, env);
  }

  // F16792 · getDeviceRestartFlags
  function make16792(env) {
    return H.capture(function getDeviceRestartFlags() {
      return env[0];
    }, env);
  }

  // F16793 · emit
  function make16793(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[1];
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

  // F16794 · reconcileDeviceRestartFlags
  function make16794(env) {
    return H.capture(function reconcileDeviceRestartFlags(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r14 = r2;
              r1 = Reflect.construct(r1, []);
              r2 = H.isObject(r1) ? r1 : r2;
              r1 = arg1;
              r3 = H.begin(r1);
            case 35:
              handler = -1;
              r6 = r1;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 147; continue; }
              handler = 140;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 77; continue; }
              r8 = r10;
            case 77:
              handler = 140;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 110; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 110; continue; }
              r8 = r10;
              r7 = r9;
            case 110:
              handler = 140;
              r4 = r8;
              if (r7) { block = 119; continue; }
              H.close(r6, false);
            case 119:
              handler = 140;
              r6 = r4;
              if (!r6) { block = 138; continue; }
              r7 = r2.add;
              r6 = r5;
              r6 = Reflect.apply(r7, r2, [r6]);
            case 138:
              handler = 140;
              block = 35; continue;
            case 140:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 147:
              handler = -1;
              r1 = env;
              r4 = r2.size;
              r3 = r1[0];
              r3 = r3.size;
              if (!(r4 === r3)) { block = 203; continue; }
              r5 = [];
              r11 = 0;
              r13 = r5;
              r12 = r2;
              r3 = H.append(r13, r12, r11);
              r4 = r5.every;
              r3 = make27273(r1);
              r3 = Reflect.apply(r4, r5, [r3]);
              if (r3) { block = 217; continue; }
            case 203:
              handler = -1;
              r1[0] = r2;
              r1 = r1[2];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 217:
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

  // F27272
  function make27272(env) {
    return H.capture(function fn27272() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27273
  function make27273(env) {
    return H.capture(function fn27273(arg1) {
      const value = env[0];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  return make2432(void 0);
};
