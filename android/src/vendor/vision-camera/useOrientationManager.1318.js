// Metro 1318 · useOrientationManager
module.exports = function(H) {
  // F1319
  function make1319(env) {
    return H.capture(function module1318(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useOrientationManager = make9974(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9974 · useOrientationManager
  function make9974(env) {
    return H.capture(function useOrientationManager(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      value2[0] = arg1;
      const value3 = make22404(scope);
      return get_useMemo(value3, value2);
    }, env);
  }

  // F22404
  function make22404(env) {
    return H.capture(function fn22404() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      if (!(!(r3 == r0))) {
        r0 = void 0;
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.VisionCamera;
      r1 = r2.createOrientationManager;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  return make1319(void 0);
};
