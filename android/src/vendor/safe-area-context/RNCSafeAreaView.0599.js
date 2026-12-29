// Metro 599 · RNCSafeAreaView
module.exports = function(H) {
  // F600
  function make600(env) {
    return H.capture(function module599(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_NativeComponentRegistry = imported3.NativeComponentRegistry;
      const value5 = {uiViewClassName: "RNCSafeAreaView", validAttributes: null};
      const value6 = {mode: true, edges: true, cornerAdaptation: true};
      value5.validAttributes = value6;
      exports.__INTERNAL_VIEW_CONFIG = value5;
      scope[0] = value5;
      const get_get = get_NativeComponentRegistry.get;
      const value7 = make5804(scope);
      const value8 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNCSafeAreaView", value7]);
      exports.default = value8;
      return void 0;
    }, env);
  }

  // F5804
  function make5804(env) {
    return H.capture(function fn5804() {
      return env[0];
    }, env);
  }

  return make600(void 0);
};
