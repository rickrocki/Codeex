// Metro 839 · normalizeCSSTransitionProperties
module.exports = function(H) {
  // F840
  function make840(env) {
    return H.capture(function module839(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7203(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "normalizeCSSTransitionProperties", value2]);
      return void 0;
    }, env);
  }

  // F7203 · get
  function make7203(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.normalizeCSSTransitionProperties;
    }, env);
  }

  return make840(void 0);
};
