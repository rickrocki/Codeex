// Metro 991 · RNSVGFeFlood
module.exports = function(H) {
  // F992
  function make992(env) {
    return H.capture(function module991(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_NativeComponentRegistry = imported.NativeComponentRegistry;
      const value4 = {uiViewClassName: "RNSVGFeFlood", validAttributes: null};
      const value5 = {x: true, y: true, width: true, height: true, result: true, floodColor: true, floodOpacity: true};
      value4.validAttributes = value5;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value6 = make7731(scope);
      const value7 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGFeFlood", value6]);
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F7731
  function make7731(env) {
    return H.capture(function fn7731() {
      return env[0];
    }, env);
  }

  return make992(void 0);
};
