// Metro 2756 · useSessionUseTimes
module.exports = function(H) {
  // F2757
  function make2757(env) {
    return H.capture(function module2756(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make18206(scope);
      scope[7] = make18207(scope);
      const fn_sessionUseTimes = make18208(scope);
      scope[8] = fn_sessionUseTimes;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SESSION_USE_TIME_KEY = void 0;
      exports.hydrateSessionUseTimes = make18210(scope);
      exports.noteSessionUse = make18211(scope);
      exports.sessionUseTimes = fn_sessionUseTimes;
      exports.useSessionUseTimes = make18209(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      exports.SESSION_USE_TIME_KEY = "{{SECRET_m2rq8wxd}}";
      scope[2] = "{{SECRET_m2rq8wxd}}";
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[3] = value7;
      const value8 = {};
      scope[4] = value8;
      scope[5] = null;
      return void 0;
    }, env);
  }

  // F18206 · notify
  function make18206(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[3];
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

  // F18207 · subscribe
  function make18207(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28892(scope);
    }, env);
  }

  // F18208 · sessionUseTimes
  function make18208(env) {
    return H.capture(function sessionUseTimes() {
      return env[4];
    }, env);
  }

  // F18209 · useSessionUseTimes
  function make18209(env) {
    return H.capture(function useSessionUseTimes() {
      const value = env[1];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[7];
      const value3 = env[8];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F18210 · hydrateSessionUseTimes
  function make18210(env) {
    return H.capture(function hydrateSessionUseTimes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[5];
      if (!(r1)) {
        r2 = r3[0];
        r5 = r2.default;
        r4 = r5.getItem;
        r2 = r3[2];
        r5 = Reflect.apply(r4, r5, [r2]);
        r4 = r5.then;
        r2 = make28893(r3);
        r5 = Reflect.apply(r4, r5, [r2]);
        r4 = r5.catch;
        r0 = void 0;
        r2 = make28894(r0);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[5] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F18211 · noteSessionUse
  function make18211(env) {
    return H.capture(function noteSessionUse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (r5) {
        r3 = r5.startsWith;
        r2 = "pending-";
        r2 = Reflect.apply(r3, r5, [r2]);
        if (!(r2)) {
          r2 = env;
          r6 = globalThis;
          r4 = H.globalValue("Date");
          r3 = r4.now;
          r4 = Reflect.apply(r3, r4, []);
          r3 = r2[4];
          r3 = r3[r5];
          if (!(r3 === r4)) {
            r3 = {};
            r8 = r2[4];
            r9 = r3;
            r7 = H.spread(r9, r8);
            H.own(r3, r5, r4, true);
            r2[4] = r3;
            r3 = r2[6];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, []);
            r3 = r2[0];
            r5 = r3.default;
            r4 = r5.setItem;
            r3 = r2[2];
            r7 = H.globalValue("JSON");
            r6 = r7.stringify;
            r2 = r2[4];
            r2 = Reflect.apply(r6, r7, [r2]);
            r4 = Reflect.apply(r4, r5, [r3, r2]);
            r3 = r4.catch;
            r2 = make28895(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28892
  function make28892(env) {
    return H.capture(function fn28892() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28893
  function make28893(env) {
    return H.capture(function fn28893(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = arg1;
              r0 = void 0;
              r1 = void 0;
              r2 = void 0;
              r7 = void 0;
              r6 = void 0;
              if (r8) { block = 18; continue; }
              return r0;
            case 18:
              handler = 278;
              r5 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r3 = Reflect.apply(r3, r4, [r8]);
              r1 = r3;
              if (!r3) { block = 276; continue; }
              r3 = r1;
              if (!(typeof r3 === "object")) { block = 276; continue; }
              r8 = H.globalValue("Array");
              r4 = r8.isArray;
              r3 = r1;
              r3 = Reflect.apply(r4, r8, [r3]);
              if (r3) { block = 276; continue; }
              r2 = {};
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r1 = Reflect.apply(r3, r4, [r1]);
              r4 = r1;
              r3 = H.begin(r4);
              r1 = 0;
            case 107:
              handler = 278;
              r8 = r4;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 259; continue; }
              handler = 252;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r0;
              r10 = void 0;
              if (r9) { block = 152; continue; }
              r10 = r12;
            case 152:
              handler = 252;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 185; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r0;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 185; continue; }
              r10 = r12;
              r9 = r11;
            case 185:
              handler = 252;
              r6 = r10;
              if (r9) { block = 194; continue; }
              H.close(r8, false);
            case 194:
              handler = 252;
              r8 = r6;
              if (!(typeof r8 === "number")) { block = 247; continue; }
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r8 = r6;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (!r8) { block = 247; continue; }
              r8 = r6;
              if (!(r8 > r1)) { block = 247; continue; }
              r10 = r2;
              r9 = r7;
              r8 = r6;
              r10[r9] = r8;
            case 247:
              handler = 252;
              block = 107; continue;
            case 252:
              handler = 278;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 259:
              handler = 278;
              r1 = env;
              r1[4] = r2;
              r1 = r1[6];
              r1 = Reflect.apply(r1, r0, []);
              block = 280; continue;
            case 276:
              handler = -1;
              return r0;
            case 278:
              handler = -1;
              r1 = caught;
            case 280:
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

  // F28894
  function make28894(env) {
    return H.capture(function fn28894() {
      return void 0;
    }, env);
  }

  // F28895
  function make28895(env) {
    return H.capture(function fn28895() {
      return void 0;
    }, env);
  }

  return make2757(void 0);
};
