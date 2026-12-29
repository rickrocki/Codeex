// Metro 449 · bindings-bindings-DeviceInfo
module.exports = function(H) {
  // F450
  function make450(env) {
    return H.capture(function module449(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_default2 = value4.default;
      exports.default = get_default2;
      return void 0;
    }, env);
  }

  return make450(void 0);
};
