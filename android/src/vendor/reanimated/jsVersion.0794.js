// Metro 794 · jsVersion
module.exports = function(H) {
  // F795
  function make795(env) {
    return H.capture(function module794(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.jsVersion = void 0;
      exports.jsVersion = "4.8.1";
      return void 0;
    }, env);
  }

  return make795(void 0);
};
