// Metro 955 · process
module.exports = function(H) {
  // F956
  function make956(env) {
    return H.capture(function module955(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG = void 0;
      const value2 = {r: null, rx: true, ry: true, cx: null, cy: null, fx: true, fy: true, gradient: null, gradientUnits: null};
      const value3 = {process: null};
      value3.process = make7502(void 0);
      value2.r = value3;
      const value4 = {process: null};
      value4.process = make7503(void 0);
      value2.cx = value4;
      const value5 = {process: null};
      value5.process = make7504(void 0);
      value2.cy = value5;
      const value6 = {process: null};
      const value7 = dependencies[0];
      const imported = metroRequire(value7);
      const get_processSVGGradientStops = imported.processSVGGradientStops;
      value6.process = get_processSVGGradientStops;
      value2.gradient = value6;
      const value8 = {process: null};
      value8.process = make7505(void 0);
      value2.gradientUnits = value8;
      exports.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  // F7502 · process
  function make7502(env) {
    return H.capture(function process(arg1) {
      "use strict";
      const value = {rx: null, ry: null};
      value.rx = arg1;
      value.ry = arg1;
      return value;
    }, env);
  }

  // F7503 · process
  function make7503(env) {
    return H.capture(function process(arg1) {
      "use strict";
      const value = {fx: null, cx: null};
      value.fx = arg1;
      value.cx = arg1;
      return value;
    }, env);
  }

  // F7504 · process
  function make7504(env) {
    return H.capture(function process(arg1) {
      "use strict";
      const value = {fy: null, cy: null};
      value.fy = arg1;
      value.cy = arg1;
      return value;
    }, env);
  }

  // F7505 · process
  function make7505(env) {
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

  return make956(void 0);
};
