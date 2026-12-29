// Metro 374 · AndroidHorizontalScrollContentView
module.exports = function(H) {
  // F375
  function make375(env) {
    return H.capture(function module374(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value5 = {uiViewClassName: "AndroidHorizontalScrollContentView", validAttributes: null};
      const value6 = {removeClippedSubviews: true};
      value5.validAttributes = value6;
      exports.__INTERNAL_VIEW_CONFIG = value5;
      scope[0] = value5;
      const get_get = get_NativeComponentRegistry.get;
      const value7 = make5306(scope);
      const value8 = Reflect.apply(get_get, get_NativeComponentRegistry, ["AndroidHorizontalScrollContentView", value7]);
      exports.default = value8;
      return void 0;
    }, env);
  }

  // F5306
  function make5306(env) {
    return H.capture(function fn5306() {
      return env[0];
    }, env);
  }

  return make375(void 0);
};
