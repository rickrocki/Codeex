// Metro 947 · SVG_ELLIPSE_PROPERTIES_CONFIG
module.exports = function(H) {
  // F948
  function make948(env) {
    return H.capture(function module947(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_ELLIPSE_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      H.own(value2, "cx", true);
      H.own(value2, "cy", true);
      H.own(value2, "rx", true);
      H.own(value2, "ry", true);
      exports.SVG_ELLIPSE_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make948(void 0);
};
