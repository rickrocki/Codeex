// Metro 1328 · useTorchModeUpdater
module.exports = function(H) {
  // F1329
  function make1329(env) {
    return H.capture(function module1328(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useTorchModeUpdater = make9985(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9985 · useTorchModeUpdater
  function make9985(env) {
    return H.capture(function useTorchModeUpdater(arg1, arg2, arg3) {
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
      const get_useEffect = value6.useEffect;
      const value7 = [];
      value7[0] = arg1;
      value7[1] = arg2;
      value7[2] = value5;
      const value8 = make22421(scope);
      get_useEffect(value8, value7);
      return void 0;
    }, env);
  }

  // F22421
  function make22421(env) {
    return H.capture(function fn22421() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[0];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r1[1];
        if (!(r3 == r0)) {
          r2 = r4.setTorchMode;
          r3 = Reflect.apply(r2, r4, [r3]);
          r2 = r3.catch;
          r1 = r1[2];
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1329(void 0);
};
