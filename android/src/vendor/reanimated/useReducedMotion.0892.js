// Metro 892 · useReducedMotion
module.exports = function(H) {
  // F893
  function make893(env) {
    return H.capture(function module892(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useReducedMotion = make7383(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_isReducedMotionEnabledInSystem = imported.isReducedMotionEnabledInSystem;
      const value3 = get_isReducedMotionEnabledInSystem();
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F7383 · useReducedMotion
  function make7383(env) {
    return H.capture(function useReducedMotion() {
      "use strict";
      return env[0];
    }, env);
  }

  return make893(void 0);
};
