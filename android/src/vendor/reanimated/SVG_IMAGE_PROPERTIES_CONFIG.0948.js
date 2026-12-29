// Metro 948 · SVG_IMAGE_PROPERTIES_CONFIG
module.exports = function(H) {
  // F949
  function make949(env) {
    return H.capture(function module948(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_IMAGE_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      H.own(value2, "width", true);
      H.own(value2, "height", true);
      H.own(value2, "x", true);
      H.own(value2, "y", true);
      exports.SVG_IMAGE_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make949(void 0);
};
