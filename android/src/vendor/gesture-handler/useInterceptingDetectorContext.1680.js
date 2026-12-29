// Metro 1680 · useInterceptingDetectorContext
module.exports = function(H) {
  // F1681
  function make1681(env) {
    return H.capture(function module1680(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.InterceptingDetectorContext = void 0;
      exports.InterceptingDetectorMode = void 0;
      exports.useInterceptingDetectorContext = make11737(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = {};
      value3.DEFAULT = 0;
      value3[0] = "DEFAULT";
      value3.ANIMATED = 1;
      value3[1] = "ANIMATED";
      value3.REANIMATED = 2;
      value3[2] = "REANIMATED";
      exports.InterceptingDetectorMode = value3;
      const get_createContext = imported.createContext;
      const value4 = get_createContext(null);
      exports.InterceptingDetectorContext = value4;
      scope[1] = value4;
      return void 0;
    }, env);
  }

  // F11737 · useInterceptingDetectorContext
  function make11737(env) {
    return H.capture(function useInterceptingDetectorContext() {
      const value = env[0];
      const get_use = value.use;
      const value2 = env[1];
      return get_use(value2);
    }, env);
  }

  return make1681(void 0);
};
