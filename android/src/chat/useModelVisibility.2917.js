// Metro 2917 · useModelVisibility
module.exports = function(H) {
  // F2918
  function make2918(env) {
    return H.capture(function module2917(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useModelVisibility = make18768(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {deviceId: "", instanceId: ""};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F18768 · useModelVisibility
  function make18768(env) {
    return H.capture(function useModelVisibility(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r4 = H.scope(env);
      r7 = arg1;
      r4[0] = r7;
      r0 = null;
      r3 = r7;
      if (!(!(r3 == r0))) {
        r3 = r1[3];
      }
      r4[1] = r3;
      r2 = r1[2];
      r6 = r2.useCallback;
      r8 = r3.deviceId;
      r5 = [];
      r5[0] = r8;
      r3 = r3.instanceId;
      r5[1] = r3;
      r0 = void 0;
      r3 = make29657(r4);
      r3 = Reflect.apply(r6, r0, [r3, r5]);
      r6 = r2.useEffect;
      r5 = [];
      r5[0] = r7;
      r4 = make29658(r4);
      r4 = Reflect.apply(r6, r0, [r4, r5]);
      r2 = r2.useSyncExternalStore;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.subscribeModelVisibility;
      r1 = Reflect.apply(r2, r0, [r1, r3, r3]);
      return r1;
    }, env);
  }

  // F29657
  function make29657(env) {
    return H.capture(function fn29657() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_getModelVisibility = value4.getModelVisibility;
      const value5 = env[1];
      return get_getModelVisibility(value5);
    }, env);
  }

  // F29658
  function make29658(env) {
    return H.capture(function fn29658() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.hydrateModelVisibility;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  return make2918(void 0);
};
