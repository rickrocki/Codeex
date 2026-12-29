// Metro 2230 · useCloseDrawerOnSession
module.exports = function(H) {
  // F2231
  function make2231(env) {
    return H.capture(function module2230(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCloseDrawerOnSession = make15730(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15730 · useCloseDrawerOnSession
  function make15730(env) {
    return H.capture(function useCloseDrawerOnSession() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeCloseDrawerOnSession = value5.subscribeCloseDrawerOnSession;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getCloseDrawerOnSession = value7.getCloseDrawerOnSession;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getCloseDrawerOnSession2 = value9.getCloseDrawerOnSession;
      return get_useSyncExternalStore(get_subscribeCloseDrawerOnSession, get_getCloseDrawerOnSession, get_getCloseDrawerOnSession2);
    }, env);
  }

  return make2231(void 0);
};
