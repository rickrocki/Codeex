// Metro 953 · SVG_POLYGON_PROPERTIES_CONFIG
module.exports = function(H) {
  // F954
  function make954(env) {
    return H.capture(function module953(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_POLYGON_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      const value4 = {process: null};
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const get_processPolygonPoints = imported2.processPolygonPoints;
      value4.process = get_processPolygonPoints;
      H.own(value2, "points", value4);
      exports.SVG_POLYGON_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make954(void 0);
};
