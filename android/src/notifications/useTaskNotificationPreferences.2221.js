// Metro 2221 · useTaskNotificationPreferences
module.exports = function(H) {
  // F2222
  function make2222(env) {
    return H.capture(function module2221(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useTaskNotificationPreferences = make15703(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15703 · useTaskNotificationPreferences
  function make15703(env) {
    return H.capture(function useTaskNotificationPreferences() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeTaskNotificationPreferences = value5.subscribeTaskNotificationPreferences;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getTaskNotificationPreferences = value7.getTaskNotificationPreferences;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getTaskNotificationPreferences2 = value9.getTaskNotificationPreferences;
      return get_useSyncExternalStore(get_subscribeTaskNotificationPreferences, get_getTaskNotificationPreferences, get_getTaskNotificationPreferences2);
    }, env);
  }

  return make2222(void 0);
};
