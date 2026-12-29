// Metro 2519 · useStoreRunningSignal
module.exports = function(H) {
  // F2520
  function make2520(env) {
    return H.capture(function module2519(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make17230(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStoreRunningSignal = make17229(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F17229 · useStoreRunningSignal
  function make17229(env) {
    return H.capture(function useStoreRunningSignal(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r5 = arg2;
            r7[1] = r5;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[1];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.c;
            r0 = 3;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 74; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 74; continue; }
            r2 = r4[2];
            block = 121; continue;
          case 74:
            r3 = {read: null, subscribe: null};
            r8 = make27685(r7);
            r3.read = r8;
            r7 = make27686(r7);
            r3.subscribe = r7;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 121:
            return r2;
        }
      }
    }, env);
  }

  // F17230 · _temp
  function make17230(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F27685 · read
  function make27685(env) {
    return H.capture(function read() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[1];
      r1 = null;
      if (r4) {
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.getSessionStore;
        r2 = r2[0];
        r3 = Reflect.apply(r3, r0, [r2]);
        r2 = r3.runningClaim;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F27686 · subscribe
  function make27686(env) {
    return H.capture(function subscribe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[1];
      r3 = env.p;
      if (!(r1)) {
        r1 = r3[2];
      } else {
        r4 = arg1;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.getSessionStore;
        r2 = r2[0];
        r3 = Reflect.apply(r3, r0, [r2]);
        r2 = r3.subscribe;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  return make2520(void 0);
};
