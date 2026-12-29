// Metro 1188 · useFeedbackPage
module.exports = function(H) {
  // F1189
  function make1189(env) {
    return H.capture(function module1188(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeFeedbackPage = make8982(scope);
      exports.openFeedbackPage = make8978(scope);
      exports.setFeedbackScreenActive = make8980(scope);
      exports.takeFeedbackIntent = make8979(scope);
      exports.useFeedbackPage = make8983(scope);
      exports.useFeedbackScreenVisible = make8981(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = false;
      scope[4] = null;
      scope[5] = false;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[6] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[7] = value6;
      return void 0;
    }, env);
  }

  // F8978 · openFeedbackPage
  function make8978(env) {
    return H.capture(function openFeedbackPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = null;
              if (!(r1 == r0)) { block = 11; continue; }
              r1 = null;
            case 11:
              handler = -1;
              r0 = env;
              r0[4] = r1;
              r3 = true;
              r0[3] = r3;
              r0 = r0[6];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 36:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 64; continue; }
              handler = 57;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 36; continue;
            case 57:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 64:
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

  // F8979 · takeFeedbackIntent
  function make8979(env) {
    return H.capture(function takeFeedbackIntent() {
      const value = env[4];
      env[4] = null;
      return value;
    }, env);
  }

  // F8980 · setFeedbackScreenActive
  function make8980(env) {
    return H.capture(function setFeedbackScreenActive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r1 = r0[5];
              if (r1 === r3) { block = 60; continue; }
              r0[5] = r3;
              r0 = r0[7];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 30:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 58; continue; }
              handler = 51;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 30; continue;
            case 51:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 58:
              handler = -1;
              return r0;
            case 60:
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

  // F8981 · useFeedbackScreenVisible
  function make8981(env) {
    return H.capture(function useFeedbackScreenVisible() {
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
      r4 = r4[5];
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
        r8 = make21712(r8);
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

  // F8982 · closeFeedbackPage
  function make8982(env) {
    return H.capture(function closeFeedbackPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[3];
              if (r1) { block = 14; continue; }
              r1 = void 0;
              return r1;
            case 14:
              handler = -1;
              r3 = false;
              r0[3] = r3;
              r0 = r0[6];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 32:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 60; continue; }
              handler = 53;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 32; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F8983 · useFeedbackPage
  function make8983(env) {
    return H.capture(function useFeedbackPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r6 = env;
      r5 = r6[0];
      r4 = r6[1];
      r4 = r4[1];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.c;
      r0 = 2;
      r10 = Reflect.apply(r4, r2, [r0]);
      r5 = r6[2];
      r4 = r5.useState;
      r1 = r6[3];
      r4 = Reflect.apply(r4, r2, [r1]);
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
        r8 = make21713(r8);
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

  // F21712 · t0
  function make21712(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[7];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[5];
      value2(value3);
      return make31272(env);
    }, env);
  }

  // F21713 · t0
  function make21713(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[6];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[3];
      value2(value3);
      return make31273(env);
    }, env);
  }

  // F31272
  function make31272(env) {
    return H.capture(function fn31272() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F31273
  function make31273(env) {
    return H.capture(function fn31273() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1189(void 0);
};
