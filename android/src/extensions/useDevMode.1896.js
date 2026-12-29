// Metro 1896 · useDevMode
module.exports = function(H) {
  // F1897
  function make1897(env) {
    return H.capture(function module1896(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDevMode = make13404(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F13404 · useDevMode
  function make13404(env) {
    return H.capture(function useDevMode() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeDevMode = value5.subscribeDevMode;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getDevMode = value7.getDevMode;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getDevMode2 = value9.getDevMode;
      return get_useSyncExternalStore(get_subscribeDevMode, get_getDevMode, get_getDevMode2);
    }, env);
  }

  return make1897(void 0);
};
