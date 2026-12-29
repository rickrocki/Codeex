// Metro 2738 · useSessionReadRevision
module.exports = function(H) {
  // F2739
  function make2739(env) {
    return H.capture(function module2738(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSessionReadRevision = make18147(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18147 · useSessionReadRevision
  function make18147(env) {
    return H.capture(function useSessionReadRevision(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(env);
            r3 = arg1;
            r6 = r2[0];
            r4 = r2[1];
            r4 = r4[1];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 6;
            r6 = Reflect.apply(r4, r1, [r0]);
            r8 = r3.deviceId;
            r5[0] = r8;
            r7 = r3.instanceId;
            r5[1] = r7;
            r3 = r6[0];
            if (!(r3 === r8)) { block = 81; continue; }
            r3 = r6[1];
            if (!(r3 === r7)) { block = 81; continue; }
            r4 = r6[2];
            block = 109; continue;
          case 81:
            r3 = make28744(r5);
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r7;
            r0 = 2;
            r6[r0] = r3;
            r4 = r3;
          case 109:
            r3 = r6[3];
            if (!(r3 === r8)) { block = 131; continue; }
            r3 = r6[4];
            if (!(r3 === r7)) { block = 131; continue; }
            r3 = r6[5];
            block = 160; continue;
          case 131:
            r5 = make28745(r5);
            r0 = 3;
            r6[r0] = r8;
            r0 = 4;
            r6[r0] = r7;
            r0 = 5;
            r6[r0] = r5;
            r3 = r5;
          case 160:
            r2 = r2[2];
            r2 = r2.useSyncExternalStore;
            r2 = Reflect.apply(r2, r1, [r4, r3, r3]);
            return r2;
        }
      }
    }, env);
  }

  // F28744 · t0
  function make28744(env) {
    return H.capture(function t0(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeSessionReadRevision = value4.subscribeSessionReadRevision;
      const value5 = {deviceId: null, instanceId: null};
      const value6 = env[0];
      value5.deviceId = value6;
      const value7 = env[1];
      value5.instanceId = value7;
      return get_subscribeSessionReadRevision(arg1, value5);
    }, env);
  }

  // F28745 · t1
  function make28745(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_sessionReadRevision = value4.sessionReadRevision;
      const value5 = {deviceId: null, instanceId: null};
      const value6 = env[0];
      value5.deviceId = value6;
      const value7 = env[1];
      value5.instanceId = value7;
      return get_sessionReadRevision(value5);
    }, env);
  }

  return make2739(void 0);
};
