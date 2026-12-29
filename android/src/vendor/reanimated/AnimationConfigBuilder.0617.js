// Metro 617 · AnimationConfigBuilder
module.exports = function(H) {
  // F618
  function make618(env) {
    return H.capture(function module617(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make6051(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "AnimationConfigBuilder", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make6052(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "BaseAnimationBuilder", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make6053(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "ComplexAnimationBuilder", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make6054(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "Keyframe", value5]);
      return void 0;
    }, env);
  }

  // F6051 · get
  function make6051(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.AnimationConfigBuilder;
    }, env);
  }

  // F6052 · get
  function make6052(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.BaseAnimationBuilder;
    }, env);
  }

  // F6053 · get
  function make6053(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ComplexAnimationBuilder;
    }, env);
  }

  // F6054 · get
  function make6054(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.Keyframe;
    }, env);
  }

  return make618(void 0);
};
