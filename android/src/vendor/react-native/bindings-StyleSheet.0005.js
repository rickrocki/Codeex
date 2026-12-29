// Metro 5 · bindings-StyleSheet
module.exports = function(H) {
  // F6
  function make6(env) {
    return H.capture(function module5(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      exports.default = get_default;
      return void 0;
    }, env);
  }

  return make6(void 0);
};
