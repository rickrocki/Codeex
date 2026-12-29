// Metro 811 · CSS_EVENT_MASK
module.exports = function(H) {
  // F812
  function make812(env) {
    return H.capture(function module811(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CSS_EVENT_MASK = void 0;
      const value2 = {animationStart: 1, animationEnd: 2, animationIteration: 4, animationCancel: 8, transitionRun: 16, transitionStart: 32, transitionEnd: 64, transitionCancel: 128};
      exports.CSS_EVENT_MASK = value2;
      return void 0;
    }, env);
  }

  return make812(void 0);
};
