// Metro 2203 · useEntitlement
module.exports = function(H) {
  // F2204
  function make2204(env) {
    return H.capture(function module2203(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useEntitlement = make15556(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15556 · useEntitlement
  function make15556(env) {
    return H.capture(function useEntitlement() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeEntitlement = value5.subscribeEntitlement;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getEntitlementSnapshot = value7.getEntitlementSnapshot;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getEntitlementSnapshot2 = value9.getEntitlementSnapshot;
      return get_useSyncExternalStore(get_subscribeEntitlement, get_getEntitlementSnapshot, get_getEntitlementSnapshot2);
    }, env);
  }

  return make2204(void 0);
};
