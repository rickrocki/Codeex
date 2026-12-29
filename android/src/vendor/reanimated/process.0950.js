// Metro 950 · process
module.exports = function(H) {
  // F951
  function make951(env) {
    return H.capture(function module950(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG = void 0;
      const value2 = {x1: true, x2: true, y1: true, y2: true, gradient: null, gradientUnits: null};
      const value3 = {process: null};
      const value4 = dependencies[0];
      const imported = metroRequire(value4);
      const get_processSVGGradientStops = imported.processSVGGradientStops;
      value3.process = get_processSVGGradientStops;
      value2.gradient = value3;
      const value5 = {process: null};
      value5.process = make7499(void 0);
      value2.gradientUnits = value5;
      exports.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  // F7499 · process
  function make7499(env) {
    return H.capture(function process(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = "userSpaceOnUse";
      r2 = arg1;
      r0 = 0;
      if (!(!(r2 === r3))) {
        r0 = 1;
      }
      return r0;
    }, env);
  }

  return make951(void 0);
};
