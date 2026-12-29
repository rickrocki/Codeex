// Metro 2232 · useScreenAlwaysOn
module.exports = function(H) {
  // F2233
  function make2233(env) {
    return H.capture(function module2232(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useScreenAlwaysOn = make15740(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15740 · useScreenAlwaysOn
  function make15740(env) {
    return H.capture(function useScreenAlwaysOn() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeScreenAlwaysOn = value5.subscribeScreenAlwaysOn;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getScreenAlwaysOn = value7.getScreenAlwaysOn;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getScreenAlwaysOn2 = value9.getScreenAlwaysOn;
      return get_useSyncExternalStore(get_subscribeScreenAlwaysOn, get_getScreenAlwaysOn, get_getScreenAlwaysOn2);
    }, env);
  }

  return make2233(void 0);
};
