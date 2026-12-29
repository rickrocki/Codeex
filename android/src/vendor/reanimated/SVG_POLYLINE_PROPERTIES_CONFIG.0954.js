// Metro 954 · SVG_POLYLINE_PROPERTIES_CONFIG
module.exports = function(H) {
  // F955
  function make955(env) {
    return H.capture(function module954(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_POLYLINE_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      const value4 = {process: null};
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const get_processPolylinePoints = imported2.processPolylinePoints;
      value4.process = get_processPolylinePoints;
      H.own(value2, "points", value4);
      exports.SVG_POLYLINE_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make955(void 0);
};
