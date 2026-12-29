// Metro 2587 · useChatSessionView
module.exports = function(H) {
  // F2588
  function make2588(env) {
    return H.capture(function module2587(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatSessionView = make17542(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17542 · useChatSessionView
  function make17542(env) {
    return H.capture(function useChatSessionView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(null);
            r2 = arg1;
            r5[0] = r2;
            r8 = arg2;
            r9 = r3[0];
            r4 = r3[1];
            r6 = r4[1];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.c;
            r0 = 5;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r6[0];
            if (!(r7 === r8)) { block = 65; continue; }
            r7 = r6[1];
            block = 101; continue;
          case 65:
            r4 = r4[2];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.createSessionSelector;
            r4 = Reflect.apply(r4, r1, [r8]);
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r4;
            r7 = r4;
          case 101:
            r5[1] = r7;
            r4 = r6[2];
            if (!(r4 === r7)) { block = 127; continue; }
            r4 = r6[3];
            if (!(r4 === r2)) { block = 127; continue; }
            r4 = r6[4];
            block = 156; continue;
          case 127:
            r5 = make27960(r5);
            r0 = 2;
            r6[r0] = r7;
            r0 = 3;
            r6[r0] = r2;
            r0 = 4;
            r6[r0] = r5;
            r4 = r5;
          case 156:
            r3 = r3[2];
            r3 = r3.useSyncExternalStore;
            r2 = r2.subscribe;
            r2 = Reflect.apply(r3, r1, [r2, r4, r4]);
            return r2;
        }
      }
    }, env);
  }

  // F27960 · t1
  function make27960(env) {
    return H.capture(function t1() {
      const value = env[1];
      const value2 = env[0];
      const get_getSnapshot = value2.getSnapshot;
      const value3 = Reflect.apply(get_getSnapshot, value2, []);
      return value(value3);
    }, env);
  }

  return make2588(void 0);
};
