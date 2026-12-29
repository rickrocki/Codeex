// Metro 2236 · useHapticEnabled
module.exports = function(H) {
  // F2237
  function make2237(env) {
    return H.capture(function module2236(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useHapticEnabled = make15761(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15761 · useHapticEnabled
  function make15761(env) {
    return H.capture(function useHapticEnabled() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeHapticEnabled = value5.subscribeHapticEnabled;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getHapticEnabled = value7.getHapticEnabled;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getHapticEnabled2 = value9.getHapticEnabled;
      return get_useSyncExternalStore(get_subscribeHapticEnabled, get_getHapticEnabled, get_getHapticEnabled2);
    }, env);
  }

  return make2237(void 0);
};
