// Metro 2851 · useDraftText
module.exports = function(H) {
  // F2852
  function make2852(env) {
    return H.capture(function module2851(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDraftText = make18521(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18521 · useDraftText
  function make18521(env) {
    return H.capture(function useDraftText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = H.scope(env);
      r7 = arg1;
      r5[0] = r7;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 4;
      r6 = Reflect.apply(r3, r1, [r0]);
      r3 = r6[0];
      if (!(!(r3 === r7))) {
        r4 = r6[1];
      } else {
        r3 = make29328(r5);
        r0 = 0;
        r6[r0] = r7;
        r0 = 1;
        r6[r0] = r3;
        r4 = r3;
      }
      r3 = r6[2];
      if (!(!(r3 === r7))) {
        r3 = r6[3];
      } else {
        r5 = make29329(r5);
        r0 = 2;
        r6[r0] = r7;
        r0 = 3;
        r6[r0] = r5;
        r3 = r5;
      }
      r2 = r2[2];
      r2 = r2.useSyncExternalStore;
      r2 = Reflect.apply(r2, r1, [r4, r3, r3]);
      return r2;
    }, env);
  }

  // F29328 · t0
  function make29328(env) {
    return H.capture(function t0(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeDraft = value4.subscribeDraft;
      const value5 = env[0];
      return get_subscribeDraft(value5, arg1);
    }, env);
  }

  // F29329 · t1
  function make29329(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_draftTextOf = value4.draftTextOf;
      const value5 = env[0];
      return get_draftTextOf(value5);
    }, env);
  }

  return make2852(void 0);
};
