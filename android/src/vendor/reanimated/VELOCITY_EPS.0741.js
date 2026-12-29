// Metro 741 · VELOCITY_EPS
module.exports = function(H) {
  // F742
  function make742(env) {
    return H.capture(function module741(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make6623(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "SLOPE_FACTOR", value2]);
      exports.VELOCITY_EPS = void 0;
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make6624(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "isValidRubberBandConfig", value3]);
      exports.VELOCITY_EPS = 1;
      return void 0;
    }, env);
  }

  // F6623 · get
  function make6623(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.SLOPE_FACTOR;
    }, env);
  }

  // F6624 · get
  function make6624(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isValidRubberBandConfig;
    }, env);
  }

  return make742(void 0);
};
