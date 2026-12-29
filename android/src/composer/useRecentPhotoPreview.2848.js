// Metro 2848 · useRecentPhotoPreview
module.exports = function(H) {
  // F2849
  function make2849(env) {
    return H.capture(function module2848(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useRecentPhotoPreview = make18510(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18510 · useRecentPhotoPreview
  function make18510(env) {
    return H.capture(function useRecentPhotoPreview() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeRecentPhotoPreview = value5.subscribeRecentPhotoPreview;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getRecentPhotoPreview = value7.getRecentPhotoPreview;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getRecentPhotoPreview2 = value9.getRecentPhotoPreview;
      return get_useSyncExternalStore(get_subscribeRecentPhotoPreview, get_getRecentPhotoPreview, get_getRecentPhotoPreview2);
    }, env);
  }

  return make2849(void 0);
};
