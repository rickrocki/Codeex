// Metro 2922 · useSettled
module.exports = function(H) {
  // F2923
  function make2923(env) {
    return H.capture(function module2922(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSettled = make18773(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18773 · useSettled
  function make18773(env) {
    return H.capture(function useSettled(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = H.scope(null);
            r11 = arg1;
            r8[0] = r11;
            r12 = arg2;
            r8[1] = r12;
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[1];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r0 = 4;
            r10 = Reflect.apply(r5, r2, [r0]);
            r5 = r4[2];
            r4 = r5.useState;
            r1 = false;
            r4 = Reflect.apply(r4, r2, [r1]);
            r9 = r4;
            r6 = H.begin(r9);
            r4 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r4 = r6;
            r1 = r4 === r2;
            r4 = void 0;
            if (r1) { block = 99; continue; }
            r4 = r7;
          case 99:
            r7 = void 0;
            if (r1) { block = 129; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r13 = r6;
            r3 = r13 === r2;
            r7 = void 0;
            r1 = r3;
            if (r3) { block = 129; continue; }
            r7 = r9;
            r1 = r3;
          case 129:
            r8[2] = r7;
            if (r1) { block = 139; continue; }
            H.close(r6, false);
          case 139:
            r6 = r10[0];
            if (!(r6 === r12)) { block = 165; continue; }
            r6 = r10[1];
            if (!(r6 === r11)) { block = 165; continue; }
            r7 = r10[2];
            r6 = r10[3];
            block = 215; continue;
          case 165:
            r8 = make29664(r8);
            r9 = [];
            r9[0] = r12;
            r9[1] = r11;
            r0 = 0;
            r10[r0] = r12;
            r0 = 1;
            r10[r0] = r11;
            r0 = 2;
            r10[r0] = r8;
            r0 = 3;
            r10[r0] = r9;
            r6 = r9;
            r7 = r8;
          case 215:
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r2, [r7, r6]);
            return r4;
        }
      }
    }, env);
  }

  // F29664 · t0
  function make29664(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[0];
      if (!(r2)) {
        r2 = r3[2];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r5 = H.globalValue("setTimeout");
      r4 = r3[1];
      r0 = void 0;
      r3 = make35440(r3);
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      r2[0] = r3;
      r2 = make35441(r2);
      return r2;
    }, env);
  }

  // F35440
  function make35440(env) {
    return H.capture(function fn35440() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F35441
  function make35441(env) {
    return H.capture(function fn35441() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make2923(void 0);
};
