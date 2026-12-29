// Metro 847 · VALID_TRANSITION_BEHAVIORS
module.exports = function(H) {
  // F848
  function make848(env) {
    return H.capture(function module847(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VALID_TRANSITION_BEHAVIORS = void 0;
      const value2 = ["normal", "allow-discrete"];
      exports.VALID_TRANSITION_BEHAVIORS = value2;
      return void 0;
    }, env);
  }

  return make848(void 0);
};
