// Metro 1204 · useToasts
module.exports = function(H) {
  // F1205
  function make1205(env) {
    return H.capture(function module1204(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make9230(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dismissAllToasts = make9233(scope);
      exports.dismissToast = make9232(scope);
      exports.showToast = make9231(scope);
      exports.useToasts = make9234(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 3200;
      const value3 = [];
      scope[4] = value3;
      scope[5] = 1;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[6] = value5;
      return void 0;
    }, env);
  }

  // F9230 · emit
  function make9230(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = r0[4];
              r0 = r0[6];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 19:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 47; continue; }
              handler = 40;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 19; continue;
            case 40:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 47:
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

  // F9231 · showToast
  function make9231(env) {
    return H.capture(function showToast(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r5 = H.scope(env);
      r8 = arg1;
      r4 = r7[5];
      r4 = H.numeric(r4);
      r6 = H.inc(r4);
      r7[5] = r6;
      r5[0] = r4;
      r6 = {id: null, text: null, tone: null, holdMs: null, actions: null, icon: null};
      r6.id = r4;
      r9 = r8.text;
      r6.text = r9;
      r9 = r8.tone;
      r2 = null;
      if (!(!(r9 == r2))) {
        r9 = "success";
      }
      r6.tone = r9;
      r9 = r8.holdMs;
      if (!(!(r9 == r2))) {
        r9 = r7[3];
      }
      r6.holdMs = r9;
      r9 = r8.actions;
      if (!(!(r9 == r2))) {
        r9 = [];
      }
      r6.actions = r9;
      r8 = r8.icon;
      r6.icon = r8;
      r12 = r7[4];
      r9 = [];
      r1 = 0;
      r13 = r9;
      r11 = 0;
      r0 = H.append(r13, r12, r11);
      H.own(r9, r0, r6, true);
      r8 = r9.slice;
      r0 = -2;
      r8 = Reflect.apply(r8, r9, [r0]);
      r7[4] = r8;
      r7 = r7[7];
      r2 = void 0;
      r3 = Reflect.apply(r7, r2, []);
      r7 = r6.holdMs;
      if (!(!(r7 > r1))) {
        r7 = globalThis;
        r7 = H.globalValue("setTimeout");
        r6 = r6.holdMs;
        r5 = make21886(r5);
        r5 = Reflect.apply(r7, r2, [r5, r6]);
      }
      return r4;
    }, env);
  }

  // F9232 · dismissToast
  function make9232(env) {
    return H.capture(function dismissToast(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r6 = r2[4];
      r5 = r6.some;
      r4 = make21887(r3);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r5 = r2[4];
      r4 = r5.filter;
      r3 = make21888(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2[4] = r3;
      r2 = r2[7];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F9233 · dismissAllToasts
  function make9233(env) {
    return H.capture(function dismissAllToasts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[4];
      r3 = r3.length;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = [];
      r2[4] = r3;
      r2 = r2[7];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F9234 · useToasts
  function make9234(env) {
    return H.capture(function useToasts() {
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
        r8 = make21889(r8);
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

  // F21886
  function make21886(env) {
    return H.capture(function fn21886() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env.p;
      r2 = env;
      r3 = r2[0];
      r2 = H.scope(null);
      r2[0] = r3;
      r5 = r1[4];
      r4 = r5.some;
      r3 = make21887(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      if (r3) {
        r4 = r1[4];
        r3 = r4.filter;
        r2 = make21888(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        r1[4] = r2;
        r1 = r1[7];
        r0 = void 0;
        r0 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21887
  function make21887(env) {
    return H.capture(function fn21887(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F21888
  function make21888(env) {
    return H.capture(function fn21888(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F21889 · t0
  function make21889(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[6];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[4];
      value2(value3);
      return make31357(env);
    }, env);
  }

  // F31357
  function make31357(env) {
    return H.capture(function fn31357() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1205(void 0);
};
