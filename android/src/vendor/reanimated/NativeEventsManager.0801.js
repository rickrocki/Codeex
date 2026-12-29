// Metro 801 · NativeEventsManager
module.exports = function(H) {
  // F802
  function make802(env) {
    return H.capture(function module801(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7031(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "NativeEventsManager", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7032(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "createAnimatedComponent", value3]);
      return void 0;
    }, env);
  }

  // F7031 · get
  function make7031(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.NativeEventsManager;
    }, env);
  }

  // F7032 · get
  function make7032(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.createAnimatedComponent;
    }, env);
  }

  return make802(void 0);
};
