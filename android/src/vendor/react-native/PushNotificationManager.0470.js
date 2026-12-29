// Metro 470 · PushNotificationManager
module.exports = function(H) {
  // F471
  function make471(env) {
    return H.capture(function module470(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_get = value4.get;
      const value5 = Reflect.apply(get_get, value4, ["PushNotificationManager"]);
      exports.default = value5;
      return void 0;
    }, env);
  }

  return make471(void 0);
};
