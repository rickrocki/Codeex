// Metro 632 · FONT_WEIGHT_MAPPINGS
module.exports = function(H) {
  // F633
  function make633(env) {
    return H.capture(function module632(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FONT_WEIGHT_MAPPINGS = void 0;
      const value2 = {thin: "100", ultralight: "200", light: "300", normal: "400", regular: "400", medium: "500", condensed: "500", semibold: "600", bold: "700", condensedBold: "700", heavy: "800", black: "900"};
      exports.FONT_WEIGHT_MAPPINGS = value2;
      return void 0;
    }, env);
  }

  return make633(void 0);
};
