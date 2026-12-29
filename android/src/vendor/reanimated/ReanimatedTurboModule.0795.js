// Metro 795 · ReanimatedTurboModule
module.exports = function(H) {
  // F796
  function make796(env) {
    return H.capture(function module795(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make7013(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ReanimatedTurboModule", value2]);
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value5;
      return void 0;
    }, env);
  }

  // F7013 · get
  function make7013(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      return value.default;
    }, env);
  }

  return make796(void 0);
};
