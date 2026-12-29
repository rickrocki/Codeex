// Metro 603 · useGuardedError
module.exports = function(H) {
  // F604
  function make604(env) {
    return H.capture(function module603(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make5806(scope);
      scope[4] = make5807(scope);
      scope[5] = make5808(scope);
      scope[9] = make5810(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useGuardedError = make5805(scope);
      exports.useHasNoticeHub = make5809(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[6] = 0;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[7] = value4;
      scope[8] = make5811(scope);
      return void 0;
    }, env);
  }

  // F5805 · useGuardedError
  function make5805(env) {
    return H.capture(function useGuardedError() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 5;
      r6 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r8 = r5.useState;
      r7 = r4[5];
      r7 = Reflect.apply(r8, r2, [r7]);
      r9 = r7;
      r8 = H.begin(r9);
      r7 = r9;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r9 = H.scope(env);
      r9[0] = r10;
      if (!(r1)) {
        H.close(r8, false);
      }
      r12 = r6[0];
      r8 = globalThis;
      r13 = H.globalValue("Symbol");
      r10 = r13.for;
      r11 = "react.memo_cache_sentinel";
      r10 = Reflect.apply(r10, r13, [r11]);
      if (!(r12 === r10)) {
        r12 = r6[0];
        r10 = r6[1];
      } else {
        r9 = make20255(r9);
        r13 = [];
        r0 = 0;
        r6[r0] = r9;
        r0 = 1;
        r6[r0] = r13;
        r10 = r13;
        r12 = r9;
      }
      r9 = r5.useEffect;
      r9 = Reflect.apply(r9, r2, [r12, r10]);
      r9 = r6[2];
      r10 = H.globalValue("Symbol");
      r8 = r10.for;
      r8 = Reflect.apply(r8, r10, [r11]);
      if (!(r9 === r8)) {
        r9 = r6[2];
      } else {
        r8 = [];
        r0 = 2;
        r6[r0] = r8;
        r9 = r8;
      }
      r8 = r5.useEffect;
      r5 = r4[4];
      r5 = Reflect.apply(r8, r2, [r5, r9]);
      r8 = r4[3];
      r4 = r6[3];
      if (!(!(r4 === r7))) {
        r4 = r6[4];
      } else {
        r5 = {error: null, dismiss: null};
        r5.error = r7;
        r5.dismiss = r8;
        r0 = 3;
        r6[r0] = r7;
        r0 = 4;
        r6[r0] = r5;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F5806 · _temp3
  function make5806(env) {
    return H.capture(function _temp3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_clearError = value4.clearError;
      get_clearError();
      return void 0;
    }, env);
  }

  // F5807 · _temp2
  function make5807(env) {
    return H.capture(function _temp2() {
      const value = env[6];
      const value2 = value + 1;
      env[6] = value2;
      const value3 = env[8];
      value3();
      return make20256(env);
    }, env);
  }

  // F5808 · _temp
  function make5808(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_getLatestError = value4.getLatestError;
      return get_getLatestError();
    }, env);
  }

  // F5809 · useHasNoticeHub
  function make5809(env) {
    return H.capture(function useHasNoticeHub() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step, caught;
      r0 = env;
      r2 = r0[0];
      r1 = r0[1];
      r1 = r1[1];
      r6 = void 0;
      r1 = Reflect.apply(r2, r6, [r1]);
      r2 = r1.c;
      r1 = 3;
      r9 = Reflect.apply(r2, r6, [r1]);
      r3 = r0[2];
      r1 = r3.useState;
      r2 = 0;
      r5 = Reflect.apply(r1, r6, [r2]);
      r4 = r5;
      r1 = H.begin(r4);
      r5 = r4;
      step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
      r5 = r1;
      r5 = r5 === r6;
      r7 = void 0;
      if (!(r5)) {
        step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
        r4 = r1;
        r4 = r4 === r6;
        r7 = void 0;
        r5 = r4;
        if (!(r4)) {
          r7 = r8;
          r5 = r4;
        }
      }
      r4 = H.scope(env);
      r4[0] = r7;
      if (!(r5)) {
        r5 = r1;
        H.close(r5, false);
      }
      r5 = r9[0];
      if (!(!(r5 === r7))) {
        r5 = r9[1];
      } else {
        r4 = make20257(r4);
        r9[r2] = r7;
        r7 = 1;
        r9[r7] = r4;
        r5 = r4;
      }
      r7 = r9[2];
      r4 = globalThis;
      r10 = H.globalValue("Symbol");
      r8 = r10.for;
      r4 = "react.memo_cache_sentinel";
      r4 = Reflect.apply(r8, r10, [r4]);
      if (!(r7 === r4)) {
        r4 = r9[2];
      } else {
        r7 = [];
        r8 = 2;
        r9[r8] = r7;
        r4 = r7;
      }
      r3 = r3.useEffect;
      r3 = Reflect.apply(r3, r6, [r5, r4]);
      r0 = r0[6];
      r0 = r0 > r2;
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F5810 · _temp4
  function make5810(env) {
    return H.capture(function _temp4(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F5811 · notifyHubs
  function make5811(env) {
    return H.capture(function notifyHubs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = r0[7];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 28:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 55; continue; }
              handler = 48;
              r3 = Reflect.apply(r3, r0, []);
              block = 28; continue;
            case 48:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 55:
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

  // F20255 · t0
  function make20255(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeErrors = value4.subscribeErrors;
      const value5 = make30800(env);
      return get_subscribeErrors(value5);
    }, env);
  }

  // F20256
  function make20256(env) {
    return H.capture(function fn20256() {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[6];
      const value2 = value - 1;
      const value3 = Reflect.apply(get_max, global_Math, [0, value2]);
      env[6] = value3;
      const value4 = env[8];
      value4();
      return void 0;
    }, env);
  }

  // F20257 · t0
  function make20257(env) {
    return H.capture(function t0() {
      const scope = H.scope(env);
      const fn_rerender = make30801(env);
      scope[0] = fn_rerender;
      const get_p = env.p;
      const value = get_p[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [fn_rerender]);
      const value2 = env[0];
      const value3 = get_p[9];
      value2(value3);
      return make30802(scope);
    }, env);
  }

  // F30800
  function make30800(env) {
    return H.capture(function fn30800(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      r1 = null;
      if (r3) {
        r4 = r3.message;
        r1 = null;
        if (r4) {
          r1 = r3;
        }
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F30801 · rerender
  function make30801(env) {
    return H.capture(function rerender() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[9];
      value(value2);
      return void 0;
    }, env);
  }

  // F30802
  function make30802(env) {
    return H.capture(function fn30802() {
      const value = env.p.p;
      const value2 = value[7];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return void 0;
    }, env);
  }

  return make604(void 0);
};
