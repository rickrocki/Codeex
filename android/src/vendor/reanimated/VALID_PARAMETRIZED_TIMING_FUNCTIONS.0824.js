// Metro 824 · VALID_PARAMETRIZED_TIMING_FUNCTIONS
module.exports = function(H) {
  // F825
  function make825(env) {
    return H.capture(function module824(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VALID_PARAMETRIZED_TIMING_FUNCTIONS = void 0;
      exports.VALID_PREDEFINED_TIMING_FUNCTIONS = void 0;
      const value2 = ["linear", "ease", "ease-in", "ease-out", "ease-in-out", "step-start", "step-end"];
      exports.VALID_PREDEFINED_TIMING_FUNCTIONS = value2;
      const value3 = ["cubic-bezier", "steps", "linear"];
      exports.VALID_PARAMETRIZED_TIMING_FUNCTIONS = value3;
      return void 0;
    }, env);
  }

  return make825(void 0);
};
