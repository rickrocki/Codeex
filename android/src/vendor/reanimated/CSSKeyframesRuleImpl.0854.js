// Metro 854 · CSSKeyframesRuleImpl
module.exports = function(H) {
  // F855
  function make855(env) {
    return H.capture(function module854(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7290(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "CSSKeyframesRuleImpl", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7291(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "CSSManager", value3]);
      return void 0;
    }, env);
  }

  // F7290 · get
  function make7290(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CSSKeyframesRuleImpl;
    }, env);
  }

  // F7291 · get
  function make7291(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CSSManager;
    }, env);
  }

  return make855(void 0);
};
