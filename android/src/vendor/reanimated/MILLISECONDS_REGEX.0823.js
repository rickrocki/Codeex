// Metro 823 · MILLISECONDS_REGEX
module.exports = function(H) {
  // F824
  function make824(env) {
    return H.capture(function module823(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MILLISECONDS_REGEX = void 0;
      exports.PERCENTAGE_REGEX = void 0;
      exports.SECONDS_REGEX = void 0;
      const value2 = new RegExp("^-?(\\d*\\.)?\\d+%$", "");
      exports.PERCENTAGE_REGEX = value2;
      const value3 = new RegExp("^-?(\\d*\\.)?\\d+ms$", "");
      exports.MILLISECONDS_REGEX = value3;
      const value4 = new RegExp("^-?(\\d*\\.)?\\d+s$", "");
      exports.SECONDS_REGEX = value4;
      return void 0;
    }, env);
  }

  return make824(void 0);
};
