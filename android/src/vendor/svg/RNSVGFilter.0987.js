// Metro 987 · RNSVGFilter
module.exports = function(H) {
  // F988
  function make988(env) {
    return H.capture(function module987(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = {uiViewClassName: "RNSVGFilter", validAttributes: null};
      const value5 = {name: true, x: true, y: true, height: true, width: true, filterUnits: true, primitiveUnits: true};
      value4.validAttributes = value5;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value6 = make7727(scope);
      const value7 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGFilter", value6]);
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F7727
  function make7727(env) {
    return H.capture(function fn7727() {
      return env[0];
    }, env);
  }

  return make988(void 0);
};
