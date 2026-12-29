// Metro 860 · updateProps
module.exports = function(H) {
  // F861
  function make861(env) {
    return H.capture(function module860(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make7311(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "updateProps", value2]);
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

  // F7311 · get
  function make7311(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      return value.default;
    }, env);
  }

  return make861(void 0);
};
