// Metro 2889 · useListedSessionTitle
module.exports = function(H) {
  // F2890
  function make2890(env) {
    return H.capture(function module2889(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useListedSessionTitle = make18667(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18667 · useListedSessionTitle
  function make18667(env) {
    return H.capture(function useListedSessionTitle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(null);
            r4 = arg1;
            r8 = arg2;
            r5[0] = r8;
            r9 = r2[0];
            r3 = r2[1];
            r6 = r3[1];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.c;
            r0 = 7;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r6[0];
            if (!(r7 === r4)) { block = 65; continue; }
            r7 = r6[1];
            block = 101; continue;
          case 65:
            r3 = r3[2];
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = r3.getSessionStore;
            r3 = Reflect.apply(r3, r1, [r4]);
            r0 = 0;
            r6[r0] = r4;
            r0 = 1;
            r6[r0] = r3;
            r7 = r3;
          case 101:
            r5[1] = r7;
            r3 = r6[2];
            if (!(r3 === r7)) { block = 119; continue; }
            r4 = r6[3];
            block = 141; continue;
          case 119:
            r3 = make29513(r5);
            r0 = 2;
            r6[r0] = r7;
            r0 = 3;
            r6[r0] = r3;
            r4 = r3;
          case 141:
            r3 = r6[4];
            if (!(r3 === r8)) { block = 163; continue; }
            r3 = r6[5];
            if (!(r3 === r7)) { block = 163; continue; }
            r3 = r6[6];
            block = 192; continue;
          case 163:
            r5 = make29514(r5);
            r0 = 4;
            r6[r0] = r8;
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r5;
            r3 = r5;
          case 192:
            r2 = r2[2];
            r2 = r2.useSyncExternalStore;
            r2 = Reflect.apply(r2, r1, [r4, r3, r3]);
            return r2;
        }
      }
    }, env);
  }

  // F29513 · t1
  function make29513(env) {
    return H.capture(function t1(arg1) {
      const value = env[1];
      const get_subscribe = value.subscribe;
      return Reflect.apply(get_subscribe, value, [arg1]);
    }, env);
  }

  // F29514 · t2
  function make29514(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[0];
      if (!(r1)) {
        r1 = "";
        return r1;
      }
      r3 = r0[1];
      r1 = r3.getSnapshot;
      r1 = Reflect.apply(r1, r3, []);
      r2 = r1.items;
      r1 = r2.find;
      r0 = make35337(r0);
      r2 = Reflect.apply(r1, r2, [r0]);
      r0 = "";
      if (r2) {
        r1 = r3.decorateSession;
        r1 = Reflect.apply(r1, r3, [r2]);
        r2 = r1.title;
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F35337
  function make35337(env) {
    return H.capture(function fn35337(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  return make2890(void 0);
};
