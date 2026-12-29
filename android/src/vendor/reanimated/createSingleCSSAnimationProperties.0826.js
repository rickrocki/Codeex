// Metro 826 · createSingleCSSAnimationProperties
module.exports = function(H) {
  // F827
  function make827(env) {
    return H.capture(function module826(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7140(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "createSingleCSSAnimationProperties", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7141(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "getAnimationSettingsUpdates", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7142(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "normalizeAnimationKeyframes", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make7143(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "normalizeSingleCSSAnimationSettings", value5]);
      return void 0;
    }, env);
  }

  // F7140 · get
  function make7140(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.createSingleCSSAnimationProperties;
    }, env);
  }

  // F7141 · get
  function make7141(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.getAnimationSettingsUpdates;
    }, env);
  }

  // F7142 · get
  function make7142(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.normalizeAnimationKeyframes;
    }, env);
  }

  // F7143 · get
  function make7143(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.normalizeSingleCSSAnimationSettings;
    }, env);
  }

  return make827(void 0);
};
