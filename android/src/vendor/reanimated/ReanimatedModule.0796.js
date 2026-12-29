// Metro 796 · ReanimatedModule
module.exports = function(H) {
  // F797
  function make797(env) {
    return H.capture(function module796(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_TurboModuleRegistry = imported.TurboModuleRegistry;
      const get_get = get_TurboModuleRegistry.get;
      const value3 = Reflect.apply(get_get, get_TurboModuleRegistry, ["ReanimatedModule"]);
      exports.default = value3;
      return void 0;
    }, env);
  }

  return make797(void 0);
};
