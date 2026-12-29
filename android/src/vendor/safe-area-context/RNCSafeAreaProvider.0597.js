// Metro 597 · RNCSafeAreaProvider
module.exports = function(H) {
  // F598
  function make598(env) {
    return H.capture(function module597(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value5 = {uiViewClassName: "RNCSafeAreaProvider", directEventTypes: null, validAttributes: null};
      const value6 = {topInsetsChange: null};
      const value7 = {registrationName: "onInsetsChange"};
      value6.topInsetsChange = value7;
      value5.directEventTypes = value6;
      const value8 = {};
      const value9 = dependencies[3];
      const imported4 = metroRequire(value9);
      const get_ConditionallyIgnoredEventHandlers = imported4.ConditionallyIgnoredEventHandlers;
      const value10 = {onInsetsChange: true};
      const value11 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported4, [value10]);
      H.spread(value8, value11);
      value5.validAttributes = value8;
      exports.__INTERNAL_VIEW_CONFIG = value5;
      scope[0] = value5;
      const get_get = get_NativeComponentRegistry.get;
      const value12 = make5802(scope);
      const value13 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNCSafeAreaProvider", value12]);
      exports.default = value13;
      return void 0;
    }, env);
  }

  // F5802
  function make5802(env) {
    return H.capture(function fn5802() {
      return env[0];
    }, env);
  }

  return make598(void 0);
};
