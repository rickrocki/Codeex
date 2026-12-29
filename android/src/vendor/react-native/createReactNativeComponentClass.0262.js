// Metro 262 · createReactNativeComponentClass
module.exports = function(H) {
  // F263
  function make263(env) {
    return H.capture(function module262(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_ReactNativeViewConfigRegistry = imported.ReactNativeViewConfigRegistry;
      const get_register = get_ReactNativeViewConfigRegistry.register;
      scope[0] = get_register;
      exports.default = make4661(scope);
      return void 0;
    }, env);
  }

  // F4661 · createReactNativeComponentClass
  function make4661(env) {
    return H.capture(function createReactNativeComponentClass(arg1, arg2) {
      "use strict";
      const value = env[0];
      return value(arg1, arg2);
    }, env);
  }

  return make263(void 0);
};
