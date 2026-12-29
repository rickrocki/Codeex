// Metro 2045 · isDev
module.exports = function(H) {
  // F2046
  function make2046(env) {
    return H.capture(function module2045(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isDev = void 0;
      exports.isDev = false;
      return void 0;
    }, env);
  }

  return make2046(void 0);
};
