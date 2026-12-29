// Metro 2828 · useComposerHint
module.exports = function(H) {
  // F2829
  function make2829(env) {
    return H.capture(function module2828(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make18442(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.showComposerHint = make18443(scope);
      exports.useComposerHint = make18444(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 2600;
      scope[4] = null;
      scope[5] = 1;
      scope[6] = null;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[7] = value4;
      return void 0;
    }, env);
  }

  // F18442 · emit
  function make18442(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[7];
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

  // F18443 · showComposerHint
  function make18443(env) {
    return H.capture(function showComposerHint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = {id: null, text: null};
      r4 = r2[5];
      r4 = H.numeric(r4);
      r5 = H.inc(r4);
      r2[5] = r5;
      r3.id = r4;
      r4 = arg1;
      r3.text = r4;
      r2[4] = r3;
      r3 = r2[6];
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[6];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r3 = globalThis;
      r4 = H.globalValue("setTimeout");
      r1 = r2[3];
      r0 = void 0;
      r3 = make29232(r2);
      r3 = Reflect.apply(r4, r0, [r3, r1]);
      r2[6] = r3;
      r2 = r2[8];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F18444 · useComposerHint
  function make18444(env) {
    return H.capture(function useComposerHint() {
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
      r4 = r4[4];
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
        r8 = make29233(r8);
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

  // F29232
  function make29232(env) {
    return H.capture(function fn29232() {
      env[6] = null;
      env[4] = null;
      const value = env[8];
      value();
      return void 0;
    }, env);
  }

  // F29233 · t0
  function make29233(env) {
    return H.capture(function t0() {
      const scope = H.scope(env);
      const fn_listener = make35189(env);
      scope[0] = fn_listener;
      const get_p = env.p;
      const value = get_p[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [fn_listener]);
      const value2 = env[0];
      const value3 = get_p[4];
      value2(value3);
      return make35190(scope);
    }, env);
  }

  // F35189 · listener
  function make35189(env) {
    return H.capture(function listener() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[4];
      return value(value2);
    }, env);
  }

  // F35190
  function make35190(env) {
    return H.capture(function fn35190() {
      const value = env.p.p;
      const value2 = value[7];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return void 0;
    }, env);
  }

  return make2829(void 0);
};
