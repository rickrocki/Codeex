// Metro 736 · GentleSpringConfig
module.exports = function(H) {
  // F737
  function make737(env) {
    return H.capture(function module736(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GentleSpringConfig = void 0;
      exports.GentleSpringConfigWithDuration = void 0;
      exports.Reanimated3DefaultSpringConfig = void 0;
      exports.Reanimated3DefaultSpringConfigWithDuration = void 0;
      exports.SnappySpringConfig = void 0;
      exports.SnappySpringConfigWithDuration = void 0;
      exports.WigglySpringConfig = void 0;
      exports.WigglySpringConfigWithDuration = void 0;
      const value2 = {damping: 10, mass: 1, stiffness: 100};
      exports.Reanimated3DefaultSpringConfig = value2;
      const value3 = {duration: 1333, dampingRatio: 0.5};
      exports.Reanimated3DefaultSpringConfigWithDuration = value3;
      const value4 = {damping: 90, mass: 4, stiffness: 900};
      exports.WigglySpringConfig = value4;
      const value5 = {duration: 550, dampingRatio: 0.75};
      exports.WigglySpringConfigWithDuration = value5;
      const value6 = {damping: 120, mass: 4, stiffness: 900};
      exports.GentleSpringConfig = value6;
      const value7 = {duration: 550, dampingRatio: 1};
      exports.GentleSpringConfigWithDuration = value7;
      const value8 = {damping: 110, mass: 4, stiffness: 900, overshootClamping: true};
      exports.SnappySpringConfig = value8;
      const value9 = {duration: 550, dampingRatio: 0.92, overshootClamping: true};
      exports.SnappySpringConfigWithDuration = value9;
      return void 0;
    }, env);
  }

  return make737(void 0);
};
