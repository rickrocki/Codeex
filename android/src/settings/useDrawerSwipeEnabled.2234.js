// Metro 2234 · useDrawerSwipeEnabled
module.exports = function(H) {
  // F2235
  function make2235(env) {
    return H.capture(function module2234(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerSwipeEnabled = make15751(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15751 · useDrawerSwipeEnabled
  function make15751(env) {
    return H.capture(function useDrawerSwipeEnabled() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeDrawerSwipeEnabled = value5.subscribeDrawerSwipeEnabled;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getDrawerSwipeEnabled = value7.getDrawerSwipeEnabled;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getDrawerSwipeEnabled2 = value9.getDrawerSwipeEnabled;
      return get_useSyncExternalStore(get_subscribeDrawerSwipeEnabled, get_getDrawerSwipeEnabled, get_getDrawerSwipeEnabled2);
    }, env);
  }

  return make2235(void 0);
};
