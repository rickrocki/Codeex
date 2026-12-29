// Metro 2739 · useArchivedView
module.exports = function(H) {
  // F2740
  function make2740(env) {
    return H.capture(function module2739(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_setArchivedView = make18149(scope);
      scope[5] = fn_setArchivedView;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isArchivedView = make18148(scope);
      exports.setArchivedView = fn_setArchivedView;
      exports.toggleArchivedView = make18150(scope);
      exports.useArchivedView = make18151(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = false;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F18148 · isArchivedView
  function make18148(env) {
    return H.capture(function isArchivedView() {
      return env[3];
    }, env);
  }

  // F18149 · setArchivedView
  function make18149(env) {
    return H.capture(function setArchivedView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = arg1;
              r1 = r3[3];
              if (r0 === r1) { block = 96; continue; }
              r3[3] = r0;
              r0 = r0;
              r2 = r3[0];
              r0 = r3[1];
              r0 = r0[1];
              r1 = void 0;
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = r0.exitDrawerSelection;
              r0 = Reflect.apply(r0, r1, []);
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 62:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 94; continue; }
              handler = 87;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 62; continue;
            case 87:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 94:
              handler = -1;
              return r0;
            case 96:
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

  // F18150 · toggleArchivedView
  function make18150(env) {
    return H.capture(function toggleArchivedView() {
      const value = env[5];
      const value2 = env[3];
      const value3 = !value2;
      value(value3);
      return void 0;
    }, env);
  }

  // F18151 · useArchivedView
  function make18151(env) {
    return H.capture(function useArchivedView() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[2];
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
        r8 = make28746(r8);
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

  // F28746 · t0
  function make28746(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[3];
      value2(value3);
      return make34975(env);
    }, env);
  }

  // F34975
  function make34975(env) {
    return H.capture(function fn34975() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2740(void 0);
};
