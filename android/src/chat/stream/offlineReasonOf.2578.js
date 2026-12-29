// Metro 2578 · offlineReasonOf
module.exports = function(H) {
  // F2579
  function make2579(env) {
    return H.capture(function module2578(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.offlineReasonOf = make17524(scope);
      return void 0;
    }, env);
  }

  // F17524 · offlineReasonOf
  function make17524(env) {
    return H.capture(function offlineReasonOf(api) {
      const metroRequire = env[0], deps = env[1];
      const { isNetworkOnline } = metroRequire(deps[0]);
      if (!isNetworkOnline()) return 'network';
      if (api) {
        const { getSessionStore } = metroRequire(deps[1]);
        if (getSessionStore(api).isSuspended()) return 'device';
      }
      return null;
    }, env);
  }

  return make2579(void 0);
};
