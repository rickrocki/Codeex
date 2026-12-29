// Metro 484 · useColorScheme
module.exports = function(H) {
  // F485
  function make485(env) {
    return H.capture(function module484(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5564(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = make5565(scope);
      return void 0;
    }, env);
  }

  // F5564 · useColorScheme
  function make5564(env) {
    return H.capture(function useColorScheme() {
      "use strict";
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[3];
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[1];
      const value6 = value3(value5);
      const get_getColorScheme = value6.getColorScheme;
      return get_useSyncExternalStore(value2, get_getColorScheme);
    }, env);
  }

  // F5565 · subscribe
  function make5565(env) {
    return H.capture(function subscribe(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_addChangeListener = value4.addChangeListener;
      const value5 = get_addChangeListener(arg1);
      scope[0] = value5;
      return make19941(scope);
    }, env);
  }

  // F19941
  function make19941(env) {
    return H.capture(function fn19941() {
      "use strict";
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make485(void 0);
};
