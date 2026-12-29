// Metro 952 · process
module.exports = function(H) {
  // F953
  function make953(env) {
    return H.capture(function module952(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_PATTERN_PROPERTIES_CONFIG = void 0;
      const value2 = {x: true, y: true, width: true, height: true, patternUnits: null, patternContentUnits: null};
      const value3 = {process: null};
      value3.process = make7500(void 0);
      value2.patternUnits = value3;
      const value4 = {process: null};
      value4.process = make7501(void 0);
      value2.patternContentUnits = value4;
      exports.SVG_PATTERN_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  // F7500 · process
  function make7500(env) {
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

  // F7501 · process
  function make7501(env) {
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

  return make953(void 0);
};
