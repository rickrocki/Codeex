// Metro 896 · ScreenTransition
module.exports = function(H) {
  // F897
  function make897(env) {
    return H.capture(function module896(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7387(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ScreenTransition", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7388(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "finishScreenTransition", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7389(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "startScreenTransition", value4]);
      return void 0;
    }, env);
  }

  // F7387 · get
  function make7387(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ScreenTransition;
    }, env);
  }

  // F7388 · get
  function make7388(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.finishScreenTransition;
    }, env);
  }

  // F7389 · get
  function make7389(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.startScreenTransition;
    }, env);
  }

  return make897(void 0);
};
