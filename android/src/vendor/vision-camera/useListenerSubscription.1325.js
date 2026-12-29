// Metro 1325 · useListenerSubscription
module.exports = function(H) {
  // F1326
  function make1326(env) {
    return H.capture(function module1325(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useListenerSubscription = make9982(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9982 · useListenerSubscription
  function make9982(env) {
    return H.capture(function useListenerSubscription(arg1, arg2, arg3) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_useStableCallback = value4.useStableCallback;
      const value5 = get_useStableCallback(arg3);
      scope[2] = value5;
      const value6 = env[2];
      const get_useLayoutEffect = value6.useLayoutEffect;
      const value7 = [];
      value7[0] = value5;
      value7[1] = arg1;
      value7[2] = arg2;
      const value8 = make22418(scope);
      get_useLayoutEffect(value8, value7);
      return void 0;
    }, env);
  }

  // F22418
  function make22418(env) {
    return H.capture(function fn22418() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r2[2];
        if (!(r3 == r0)) {
          r1 = H.scope(null);
          r2 = r2[1];
          r2 = r4[r2];
          r2 = Reflect.apply(r2, r4, [r3]);
          r1[0] = r2;
          r1 = make31608(r1);
          return r1;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31608
  function make31608(env) {
    return H.capture(function fn31608() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make1326(void 0);
};
