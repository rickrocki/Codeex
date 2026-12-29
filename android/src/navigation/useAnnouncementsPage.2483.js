// Metro 2483 · useAnnouncementsPage
module.exports = function(H) {
  // F2484
  function make2484(env) {
    return H.capture(function module2483(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeAnnouncements = make17082(scope);
      exports.openAnnouncements = make17081(scope);
      exports.useAnnouncementsPage = make17083(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = null;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F17081 · openAnnouncements
  function make17081(env) {
    return H.capture(function openAnnouncements() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = {at: null};
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r1 = Reflect.apply(r1, r2, []);
              r0.at = r1;
              r3[3] = r0;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 46:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 78; continue; }
              handler = 71;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 46; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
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

  // F17082 · closeAnnouncements
  function make17082(env) {
    return H.capture(function closeAnnouncements() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = null;
              r3[3] = r0;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 21:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 53; continue; }
              handler = 46;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 21; continue;
            case 46:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 53:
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

  // F17083 · useAnnouncementsPage
  function make17083(env) {
    return H.capture(function useAnnouncementsPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[3];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make27445(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F27445 · t0
  function make27445(env) {
    return H.capture(function t0() {
      const scope = H.scope(env);
      const fn_listener = make34296(env);
      scope[0] = fn_listener;
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [fn_listener]);
      return make34297(scope);
    }, env);
  }

  // F34296 · listener
  function make34296(env) {
    return H.capture(function listener(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  // F34297
  function make34297(env) {
    return H.capture(function fn34297() {
      const value = env.p.p;
      const value2 = value[4];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return void 0;
    }, env);
  }

  return make2484(void 0);
};
