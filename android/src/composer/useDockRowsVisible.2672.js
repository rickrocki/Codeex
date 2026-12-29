// Metro 2672 · useDockRowsVisible
module.exports = function(H) {
  // F2673
  function make2673(env) {
    return H.capture(function module2672(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDockRowsVisible = make17879(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17879 · useDockRowsVisible
  function make17879(env) {
    return H.capture(function useDockRowsVisible() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeDockRowsVisible = value5.subscribeDockRowsVisible;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getDockRowsVisible = value7.getDockRowsVisible;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getDockRowsVisible2 = value9.getDockRowsVisible;
      return get_useSyncExternalStore(get_subscribeDockRowsVisible, get_getDockRowsVisible, get_getDockRowsVisible2);
    }, env);
  }

  return make2673(void 0);
};
