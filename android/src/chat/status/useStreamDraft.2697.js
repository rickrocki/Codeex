// Metro 2697 · useStreamDraft
module.exports = function(H) {
  // F2698
  function make2698(env) {
    return H.capture(function module2697(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStreamDraft = make17965(scope);
      exports.useStreamDraftPresence = make17966(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17965 · useStreamDraft
  function make17965(env) {
    return H.capture(function useStreamDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r8 = H.scope(env);
      r10 = arg1;
      r8[0] = r10;
      r6 = r3[0];
      r2 = r3[1];
      r4 = r2[1];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.c;
      r0 = 3;
      r9 = Reflect.apply(r4, r1, [r0]);
      r4 = r9[0];
      if (!(!(r4 === r10))) {
        r5 = r9[1];
        r4 = r9[2];
      } else {
        r7 = make28476(r8);
        r8 = make28477(r8);
        r0 = 0;
        r9[r0] = r10;
        r0 = 1;
        r9[r0] = r7;
        r0 = 2;
        r9[r0] = r8;
        r4 = r8;
        r5 = r7;
      }
      r3 = r3[2];
      r3 = r3.useSyncExternalStore;
      r2 = r2[2];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r2.subscribeStreamDrafts;
      r2 = Reflect.apply(r3, r1, [r2, r5, r4]);
      return r2;
    }, env);
  }

  // F17966 · useStreamDraftPresence
  function make17966(env) {
    return H.capture(function useStreamDraftPresence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r8 = H.scope(env);
      r10 = arg1;
      r8[0] = r10;
      r6 = r3[0];
      r2 = r3[1];
      r4 = r2[1];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.c;
      r0 = 3;
      r9 = Reflect.apply(r4, r1, [r0]);
      r4 = r9[0];
      if (!(!(r4 === r10))) {
        r5 = r9[1];
        r4 = r9[2];
      } else {
        r7 = make28478(r8);
        r8 = make28479(r8);
        r0 = 0;
        r9[r0] = r10;
        r0 = 1;
        r9[r0] = r7;
        r0 = 2;
        r9[r0] = r8;
        r4 = r8;
        r5 = r7;
      }
      r3 = r3[2];
      r3 = r3.useSyncExternalStore;
      r2 = r2[2];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r2.subscribeStreamDrafts;
      r2 = Reflect.apply(r3, r1, [r2, r5, r4]);
      return r2;
    }, env);
  }

  // F28476 · t0
  function make28476(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_streamDraftSnapshot = value4.streamDraftSnapshot;
      const value5 = env[0];
      return get_streamDraftSnapshot(value5);
    }, env);
  }

  // F28477 · t1
  function make28477(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_streamDraftSnapshot = value4.streamDraftSnapshot;
      const value5 = env[0];
      return get_streamDraftSnapshot(value5);
    }, env);
  }

  // F28478 · t0
  function make28478(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_streamDraftPresence = value4.streamDraftPresence;
      const value5 = env[0];
      return get_streamDraftPresence(value5);
    }, env);
  }

  // F28479 · t1
  function make28479(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_streamDraftPresence = value4.streamDraftPresence;
      const value5 = env[0];
      return get_streamDraftPresence(value5);
    }, env);
  }

  return make2698(void 0);
};
