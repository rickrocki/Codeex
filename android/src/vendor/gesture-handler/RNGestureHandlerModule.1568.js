// Metro 1568 · RNGestureHandlerModule
module.exports = function(H) {
  // F1569
  function make1569(env) {
    return H.capture(function module1568(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_TurboModuleRegistry = imported.TurboModuleRegistry;
      const get_getEnforcing = get_TurboModuleRegistry.getEnforcing;
      const value3 = Reflect.apply(get_getEnforcing, get_TurboModuleRegistry, ["RNGestureHandlerModule"]);
      exports.default = value3;
      return void 0;
    }, env);
  }

  return make1569(void 0);
};
