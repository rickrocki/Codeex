// Metro 397 · RCTInputAccessoryView
module.exports = function(H) {
  // F398
  function make398(env) {
    return H.capture(function module397(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value5 = {uiViewClassName: "RCTInputAccessoryView", validAttributes: null};
      const value6 = {backgroundColor: null};
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const get_colorAttribute = imported4.colorAttribute;
      value6.backgroundColor = get_colorAttribute;
      value5.validAttributes = value6;
      exports.__INTERNAL_VIEW_CONFIG = value5;
      scope[0] = value5;
      const get_get = get_NativeComponentRegistry.get;
      const value8 = make5369(scope);
      const value9 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RCTInputAccessoryView", value8]);
      exports.default = value9;
      return void 0;
    }, env);
  }

  // F5369
  function make5369(env) {
    return H.capture(function fn5369() {
      return env[0];
    }, env);
  }

  return make398(void 0);
};
