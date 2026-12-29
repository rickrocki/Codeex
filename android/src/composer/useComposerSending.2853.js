// Metro 2853 · useComposerSending
module.exports = function(H) {
  // F2854
  function make2854(env) {
    return H.capture(function module2853(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerSending = make18523(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18523 · useComposerSending
  function make18523(env) {
    return H.capture(function useComposerSending(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r7 = H.scope(env);
      r9 = arg1;
      r7[0] = r9;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 5;
      r8 = Reflect.apply(r3, r1, [r0]);
      r3 = r8[0];
      if (!(!(r3 === r9))) {
        r5 = r8[1];
      } else {
        r3 = make29334(r7);
        r0 = 0;
        r8[r0] = r9;
        r0 = 1;
        r8[r0] = r3;
        r5 = r3;
      }
      r3 = r8[2];
      if (!(!(r3 === r9))) {
        r4 = r8[3];
        r3 = r8[4];
      } else {
        r6 = make29335(r7);
        r7 = make29336(r7);
        r0 = 2;
        r8[r0] = r9;
        r0 = 3;
        r8[r0] = r6;
        r0 = 4;
        r8[r0] = r7;
        r3 = r7;
        r4 = r6;
      }
      r2 = r2[2];
      r2 = r2.useSyncExternalStore;
      r2 = Reflect.apply(r2, r1, [r5, r4, r3]);
      return r2;
    }, env);
  }

  // F29334 · t0
  function make29334(env) {
    return H.capture(function t0(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeSending = value4.subscribeSending;
      const value5 = env[0];
      return get_subscribeSending(value5, arg1);
    }, env);
  }

  // F29335 · t1
  function make29335(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_isSendingOf = value4.isSendingOf;
      const value5 = env[0];
      return get_isSendingOf(value5);
    }, env);
  }

  // F29336 · t2
  function make29336(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_isSendingOf = value4.isSendingOf;
      const value5 = env[0];
      return get_isSendingOf(value5);
    }, env);
  }

  return make2854(void 0);
};
