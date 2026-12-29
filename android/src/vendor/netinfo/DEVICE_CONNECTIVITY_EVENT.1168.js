// Metro 1168 · DEVICE_CONNECTIVITY_EVENT
module.exports = function(H) {
  // F1169
  function make1169(env) {
    return H.capture(function module1168(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVICE_CONNECTIVITY_EVENT = void 0;
      exports.DEVICE_CONNECTIVITY_EVENT = "netInfo.networkStatusDidChange";
      return void 0;
    }, env);
  }

  return make1169(void 0);
};
