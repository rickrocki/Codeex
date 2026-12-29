// Metro 626 · isReducedMotionEnabledInSystem
module.exports = function(H) {
  // F627
  function make627(env) {
    return H.capture(function module626(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = global;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ReducedMotionManager = void 0;
      exports.isReducedMotionEnabledInSystem = make6129(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_createReducedMotionManager = imported.createReducedMotionManager;
      const get__REANIMATED_IS_REDUCED_MOTION = global._REANIMATED_IS_REDUCED_MOTION;
      const value3 = !get__REANIMATED_IS_REDUCED_MOTION;
      const value4 = !value3;
      const value5 = get_createReducedMotionManager(value4);
      exports.ReducedMotionManager = value5;
      return void 0;
    }, env);
  }

  // F6129 · isReducedMotionEnabledInSystem
  function make6129(env) {
    return H.capture(function isReducedMotionEnabledInSystem() {
      "use strict";
      const value = env[0];
      const get__REANIMATED_IS_REDUCED_MOTION = value._REANIMATED_IS_REDUCED_MOTION;
      const value2 = !get__REANIMATED_IS_REDUCED_MOTION;
      return !value2;
    }, env);
  }

  return make627(void 0);
};
