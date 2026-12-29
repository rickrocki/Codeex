// Metro 951 · SVG_PATH_PROPERTIES_CONFIG
module.exports = function(H) {
  // F952
  function make952(env) {
    return H.capture(function module951(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_PATH_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      const value4 = {process: null};
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const get_processSVGPath = imported2.processSVGPath;
      value4.process = get_processSVGPath;
      H.own(value2, "d", value4);
      exports.SVG_PATH_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make952(void 0);
};
