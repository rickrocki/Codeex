// Metro 937 · SVG_CIRCLE_PROPERTIES_CONFIG
module.exports = function(H) {
  // F938
  function make938(env) {
    return H.capture(function module937(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_CIRCLE_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      H.own(value2, "cx", true);
      H.own(value2, "cy", true);
      H.own(value2, "r", true);
      exports.SVG_CIRCLE_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make938(void 0);
};
