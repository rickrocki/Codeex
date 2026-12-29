// Metro 669 · jsVersion
module.exports = function(H) {
  // F670
  function make670(env) {
    return H.capture(function module669(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.jsVersion = void 0;
      exports.jsVersion = "0.14.1";
      return void 0;
    }, env);
  }

  return make670(void 0);
};
