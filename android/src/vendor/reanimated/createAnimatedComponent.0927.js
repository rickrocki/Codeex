// Metro 927 · createAnimatedComponent
module.exports = function(H) {
  // F928
  function make928(env) {
    return H.capture(function module927(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7448(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "createAnimatedComponent", value2]);
      return void 0;
    }, env);
  }

  // F7448 · get
  function make7448(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.createAnimatedComponent;
    }, env);
  }

  return make928(void 0);
};
