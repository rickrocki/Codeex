// Metro 679 · logger
module.exports = function(H) {
  // F680
  function make680(env) {
    return H.capture(function module679(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.logger = void 0;
      const value2 = {warn: null, error: null};
      value2.warn = make6372(void 0);
      value2.error = make6373(void 0);
      exports.logger = value2;
      return void 0;
    }, env);
  }

  // F6372 · warn
  function make6372(env) {
    return H.capture(function warn(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F6373 · error
  function make6373(env) {
    return H.capture(function error(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  return make680(void 0);
};
