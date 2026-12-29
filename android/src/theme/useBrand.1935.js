// Metro 1935 · useBrand
module.exports = function(H) {
  // F1936
  function make1936(env) {
    return H.capture(function module1935(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useBrand = make13612(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F13612 · useBrand
  function make13612(env) {
    return H.capture(function useBrand() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeBrand = value5.subscribeBrand;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getBrand = value7.getBrand;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getBrand2 = value9.getBrand;
      return get_useSyncExternalStore(get_subscribeBrand, get_getBrand, get_getBrand2);
    }, env);
  }

  return make1936(void 0);
};
