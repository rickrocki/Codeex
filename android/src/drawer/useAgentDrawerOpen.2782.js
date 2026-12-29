// Metro 2782 · useAgentDrawerOpen
module.exports = function(H) {
  // F2783
  function make2783(env) {
    return H.capture(function module2782(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAgentDrawerOpen = make18299(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18299 · useAgentDrawerOpen
  function make18299(env) {
    return H.capture(function useAgentDrawerOpen() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeAgentDrawerOpen = value5.subscribeAgentDrawerOpen;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getAgentDrawerOpen = value7.getAgentDrawerOpen;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getAgentDrawerOpen2 = value9.getAgentDrawerOpen;
      return get_useSyncExternalStore(get_subscribeAgentDrawerOpen, get_getAgentDrawerOpen, get_getAgentDrawerOpen2);
    }, env);
  }

  return make2783(void 0);
};
