// Metro 2300 · DEVTOOLS_NETWORK_SCRIPT
module.exports = function(H) {
  // F2301
  function make2301(env) {
    return H.capture(function module2300(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVTOOLS_NETWORK_SCRIPT = void 0;
      const value2 = H.text[39];
      exports.DEVTOOLS_NETWORK_SCRIPT = value2;
      return void 0;
    }, env);
  }

  return make2301(void 0);
};
