// Metro 2910 · beginFileOpen
module.exports = function(H) {
  // F2911
  function make2911(env) {
    return H.capture(function module2910(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make18751(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginFileOpen = make18752(scope);
      exports.cancelFileOpen = make18758(scope);
      exports.endFileOpen = make18754(scope);
      exports.fileOpenProgressSnapshot = make18755(scope);
      exports.reportFileOpenProgress = make18753(scope);
      exports.setFileOpenCancelHandler = make18757(scope);
      exports.subscribeFileOpenProgress = make18756(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      scope[1] = null;
      const value4 = -1;
      scope[2] = value4;
      scope[4] = null;
      return void 0;
    }, env);
  }

  // F18751 · notify
  function make18751(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[0];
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

  // F18752 · beginFileOpen
  function make18752(env) {
    return H.capture(function beginFileOpen(arg1) {
      const value = {name: null, loaded: 0, total: null};
      value.name = arg1;
      env[1] = value;
      const value2 = -1;
      env[2] = value2;
      const value3 = env[3];
      value3();
      return void 0;
    }, env);
  }

  // F18753 · reportFileOpenProgress
  function make18753(env) {
    return H.capture(function reportFileOpenProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[2];
            r2 = void 0;
            if (!(r6 === r2)) { block = 11; continue; }
            r6 = false;
          case 11:
            r4 = env;
            r5 = r4[1];
            if (r5) { block = 23; continue; }
            return r2;
          case 23:
            r8 = arg1;
            r7 = arg2;
            r0 = -1;
            r5 = r0;
            if (!r7) { block = 99; continue; }
            r1 = 0;
            r3 = r7 <= r1;
            r5 = r0;
            if (r3) { block = 99; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r12 = H.globalValue("Math");
            r9 = r12.floor;
            r13 = r8 / r7;
            r0 = 100;
            r1 = r13 * r0;
            r9 = Reflect.apply(r9, r12, [r1]);
            r5 = Reflect.apply(r10, r11, [r0, r9]);
          case 99:
            r9 = globalThis;
            r10 = H.globalValue("Boolean");
            r9 = r4[1];
            r9 = r9.waiting;
            r9 = Reflect.apply(r10, r2, [r9]);
            if (!(r9 === r6)) { block = 179; continue; }
            r0 = 0;
            if (!(r5 >= r0)) { block = 140; continue; }
            r9 = r4[2];
            if (r5 === r9) { block = 230; continue; }
          case 140:
            if (!(r5 < r0)) { block = 179; continue; }
            r9 = r4[2];
            if (!(r9 < r0)) { block = 179; continue; }
            r9 = r4[1];
            r9 = r9.loaded;
            if (!(r9 === r8)) { block = 179; continue; }
            r9 = r4[1];
            r9 = r9.total;
            if (r9 === r7) { block = 228; continue; }
          case 179:
            r4[2] = r5;
            r5 = {};
            r14 = r4[1];
            r15 = r5;
            r9 = H.spread(r15, r14);
            H.own(r5, "loaded", r8);
            H.own(r5, "total", r7);
            H.own(r5, "waiting", r6);
            r4[1] = r5;
            r4 = r4[3];
            r3 = Reflect.apply(r4, r2, []);
            return r2;
          case 228:
            return r2;
          case 230:
            return r2;
        }
      }
    }, env);
  }

  // F18754 · endFileOpen
  function make18754(env) {
    return H.capture(function endFileOpen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r4 = r3[1];
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r1 = null;
      r3[1] = r1;
      r0 = -1;
      r3[2] = r0;
      r3 = r3[3];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F18755 · fileOpenProgressSnapshot
  function make18755(env) {
    return H.capture(function fileOpenProgressSnapshot() {
      return env[1];
    }, env);
  }

  // F18756 · subscribeFileOpenProgress
  function make18756(env) {
    return H.capture(function subscribeFileOpenProgress(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make29606(scope);
    }, env);
  }

  // F18757 · setFileOpenCancelHandler
  function make18757(env) {
    return H.capture(function setFileOpenCancelHandler(arg1) {
      env[4] = arg1;
      return void 0;
    }, env);
  }

  // F18758 · cancelFileOpen
  function make18758(env) {
    return H.capture(function cancelFileOpen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = env;
      r2 = r3[4];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = null;
      r3[4] = r1;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F29606
  function make29606(env) {
    return H.capture(function fn29606() {
      const get_p = env.p;
      const value = get_p[0];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2911(void 0);
};
