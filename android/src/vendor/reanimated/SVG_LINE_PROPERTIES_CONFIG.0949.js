// Metro 949 · SVG_LINE_PROPERTIES_CONFIG
module.exports = function(H) {
  // F950
  function make950(env) {
    return H.capture(function module949(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_LINE_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      H.own(value2, "x1", true);
      H.own(value2, "y1", true);
      H.own(value2, "x2", true);
      H.own(value2, "y2", true);
      exports.SVG_LINE_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make950(void 0);
};
