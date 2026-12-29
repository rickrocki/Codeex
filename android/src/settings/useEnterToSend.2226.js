// Metro 2226 · useEnterToSend
module.exports = function(H) {
  // F2227
  function make2227(env) {
    return H.capture(function module2226(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useEnterToSend = make15710(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15710 · useEnterToSend
  function make15710(env) {
    return H.capture(function useEnterToSend() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeEnterToSend = value5.subscribeEnterToSend;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getEnterToSend = value7.getEnterToSend;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getEnterToSend2 = value9.getEnterToSend;
      return get_useSyncExternalStore(get_subscribeEnterToSend, get_getEnterToSend, get_getEnterToSend2);
    }, env);
  }

  return make2227(void 0);
};
