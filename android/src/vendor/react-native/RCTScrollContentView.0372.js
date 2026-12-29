// Metro 372 · RCTScrollContentView
module.exports = function(H) {
  // F373
  function make373(env) {
    return H.capture(function module372(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = {uiViewClassName: "RCTScrollContentView", bubblingEventTypes: null, directEventTypes: null, validAttributes: null};
      const value6 = {};
      value5.bubblingEventTypes = value6;
      const value7 = {};
      value5.directEventTypes = value7;
      const value8 = {};
      value5.validAttributes = value8;
      exports.__INTERNAL_VIEW_CONFIG = value5;
      scope[0] = value5;
      const get_get = value4.get;
      const value9 = make5304(scope);
      const value10 = Reflect.apply(get_get, value4, ["RCTScrollContentView", value9]);
      exports.default = value10;
      return void 0;
    }, env);
  }

  // F5304
  function make5304(env) {
    return H.capture(function fn5304() {
      return env[0];
    }, env);
  }

  return make373(void 0);
};
