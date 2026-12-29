// Metro 781 · findNodeHandle
module.exports = function(H) {
  // F782
  function make782(env) {
    return H.capture(function module781(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make6906(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "findNodeHandle", value2]);
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F6906 · get
  function make6906(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      return value.findNodeHandle;
    }, env);
  }

  return make782(void 0);
};
