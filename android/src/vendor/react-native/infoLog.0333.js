// Metro 333 · infoLog
module.exports = function(H) {
  // F334
  function make334(env) {
    return H.capture(function module333(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make5173(void 0);
      return void 0;
    }, env);
  }

  // F5173 · infoLog
  function make5173(env) {
    return H.capture(function infoLog() {
      "use strict";
      const value = H.rest(arguments, 0);
      const global_console = H.globalValue("console");
      const get_log = global_console.log;
      const value2 = [];
      H.append(value2, value, 0);
      return Reflect.apply(get_log, global_console, value2);
    }, env);
  }

  return make334(void 0);
};
