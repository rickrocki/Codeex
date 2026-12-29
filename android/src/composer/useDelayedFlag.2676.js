// Metro 2676 · useDelayedFlag
module.exports = function(H) {
  // F2677
  function make2677(env) {
    return H.capture(function module2676(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_useDelayedFlag = make17911(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.useDelayedFlag = fn_useDelayedFlag;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.default = fn_useDelayedFlag;
      return void 0;
    }, env);
  }

  // F17911 · useDelayedFlag
  function make17911(env) {
    return H.capture(function useDelayedFlag(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = H.scope(null);
            r11 = arg1;
            r6[0] = r11;
            r12 = arg2;
            r6[1] = r12;
            r7 = r4[0];
            r5 = r4[1];
            r5 = r5[2];
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.c;
            r0 = 5;
            r10 = Reflect.apply(r5, r2, [r0]);
            r5 = r4[2];
            r7 = r5.default;
            r4 = r7.useState;
            r4 = Reflect.apply(r4, r7, [r11]);
            r9 = r4;
            r7 = H.begin(r9);
            r4 = r9;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r4 = r7;
            r1 = r4 === r2;
            r4 = void 0;
            if (r1) { block = 102; continue; }
            r4 = r8;
          case 102:
            r6[2] = r4;
            r8 = void 0;
            if (r1) { block = 136; continue; }
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r13 = r7;
            r3 = r13 === r2;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 136; continue; }
            r8 = r9;
            r1 = r3;
          case 136:
            r6[3] = r8;
            if (r1) { block = 146; continue; }
            H.close(r7, false);
          case 146:
            r7 = r10[0];
            if (!(r7 === r12)) { block = 180; continue; }
            r7 = r10[1];
            if (!(r7 === r4)) { block = 180; continue; }
            r7 = r10[2];
            if (!(r7 === r11)) { block = 180; continue; }
            r8 = r10[3];
            r7 = r10[4];
            block = 241; continue;
          case 180:
            r6 = make28336(r6);
            r9 = [];
            r9[0] = r11;
            r9[1] = r4;
            r9[2] = r12;
            r0 = 0;
            r10[r0] = r12;
            r0 = 1;
            r10[r0] = r4;
            r0 = 2;
            r10[r0] = r11;
            r0 = 3;
            r10[r0] = r6;
            r0 = 4;
            r10[r0] = r9;
            r7 = r9;
            r8 = r6;
          case 241:
            r6 = r5.default;
            r5 = r6.useEffect;
            r5 = Reflect.apply(r5, r6, [r8, r7]);
            return r4;
        }
      }
    }, env);
  }

  // F28336 · t0
  function make28336(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r1 = r2[0];
      if (!(r3 === r1)) {
        r1 = H.scope(env);
        r3 = globalThis;
        r4 = H.globalValue("setTimeout");
        r3 = r2[1];
        r0 = void 0;
        r2 = make34777(r2);
        r2 = Reflect.apply(r4, r0, [r2, r3]);
        r1[0] = r2;
        r1 = make34778(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34777
  function make34777(env) {
    return H.capture(function fn34777() {
      const value = env[3];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34778
  function make34778(env) {
    return H.capture(function fn34778() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make2677(void 0);
};
