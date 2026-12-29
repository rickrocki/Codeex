// Metro 1677 · useGestureRelationsUpdater
module.exports = function(H) {
  // F1678
  function make1678(env) {
    return H.capture(function module1677(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useGestureRelationsUpdater = make11734(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F11734 · useGestureRelationsUpdater
  function make11734(env) {
    return H.capture(function useGestureRelationsUpdater(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      value2[0] = arg1;
      const value3 = make23265(scope);
      const value4 = get_useMemo(value3, value2);
      scope[1] = value4;
      const get_useEffect = value.useEffect;
      const value5 = [];
      value5[0] = value4;
      const value6 = make23266(scope);
      get_useEffect(value6, value5);
      return void 0;
    }, env);
  }

  // F23265
  function make23265(env) {
    return H.capture(function fn23265() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r1 = null;
      if (r3) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.configureRelations;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F23266
  function make23266(env) {
    return H.capture(function fn23266() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[1];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = H.scope(env);
      r3 = globalThis;
      r3 = H.globalValue("requestAnimationFrame");
      r2 = make32040(r2);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1[0] = r2;
      r1 = make32041(r1);
      return r1;
    }, env);
  }

  // F32040
  function make32040(env) {
    return H.capture(function fn32040() {
      const value = env[1];
      const get_forEach = value.forEach;
      const get_p = env.p;
      const value2 = make36714(get_p);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F32041
  function make32041(env) {
    return H.capture(function fn32041() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[0];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F36714
  function make36714(env) {
    return H.capture(function fn36714(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_NativeProxy = value4.NativeProxy;
      const get_configureRelations = get_NativeProxy.configureRelations;
      Reflect.apply(get_configureRelations, get_NativeProxy, [arg2, arg1]);
      return void 0;
    }, env);
  }

  return make1678(void 0);
};
