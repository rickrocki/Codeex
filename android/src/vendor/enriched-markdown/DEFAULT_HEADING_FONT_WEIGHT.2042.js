// Metro 2042 · DEFAULT_HEADING_FONT_WEIGHT
module.exports = function(H) {
  // F2043
  function make2043(env) {
    return H.capture(function module2042(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_HEADING_FONT_WEIGHT = void 0;
      exports.HEADING_DEFAULTS = void 0;
      exports.DEFAULT_HEADING_FONT_WEIGHT = "bold";
      const value2 = {h1: null, h2: null, h3: null, h4: null, h5: null, h6: null};
      const value3 = {fontSize: 30, color: "#111827"};
      value2.h1 = value3;
      const value4 = {fontSize: 24, color: "#111827"};
      value2.h2 = value4;
      const value5 = {fontSize: 20, color: "#111827"};
      value2.h3 = value5;
      const value6 = {fontSize: 18, color: "#111827"};
      value2.h4 = value6;
      const value7 = {fontSize: 16, color: "#374151"};
      value2.h5 = value7;
      const value8 = {fontSize: 14, color: "#4B5563"};
      value2.h6 = value8;
      exports.HEADING_DEFAULTS = value2;
      return void 0;
    }, env);
  }

  return make2043(void 0);
};
