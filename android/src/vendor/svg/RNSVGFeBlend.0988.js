// Metro 988 · RNSVGFeBlend
module.exports = function(H) {
  // F989
  function make989(env) {
    return H.capture(function module988(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = {uiViewClassName: "RNSVGFeBlend", validAttributes: null};
      const value5 = {x: true, y: true, width: true, height: true, result: true, in1: true, in2: true, mode: true};
      value4.validAttributes = value5;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value6 = make7728(scope);
      const value7 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGFeBlend", value6]);
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F7728
  function make7728(env) {
    return H.capture(function fn7728() {
      return env[0];
    }, env);
  }

  return make989(void 0);
};
