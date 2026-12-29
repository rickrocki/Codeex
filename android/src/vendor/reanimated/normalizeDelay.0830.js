// Metro 830 · normalizeDelay
module.exports = function(H) {
  // F831
  function make831(env) {
    return H.capture(function module830(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7156(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "normalizeDelay", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7157(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "normalizeDuration", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7158(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "normalizeTimingFunction", value4]);
      return void 0;
    }, env);
  }

  // F7156 · get
  function make7156(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.normalizeDelay;
    }, env);
  }

  // F7157 · get
  function make7157(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.normalizeDuration;
    }, env);
  }

  // F7158 · get
  function make7158(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.normalizeTimingFunction;
    }, env);
  }

  return make831(void 0);
};
