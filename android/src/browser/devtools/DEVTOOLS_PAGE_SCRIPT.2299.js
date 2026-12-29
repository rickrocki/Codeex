// Metro 2299 · DEVTOOLS_PAGE_SCRIPT
module.exports = function(H) {
  // F2300
  function make2300(env) {
    return H.capture(function module2299(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVTOOLS_PAGE_SCRIPT = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_DEVTOOLS_NETWORK_SCRIPT = imported.DEVTOOLS_NETWORK_SCRIPT;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = H.text[37];
      const value4 = H.text[38];
      const value5 = Reflect.apply(get_concat, value4, [get_DEVTOOLS_NETWORK_SCRIPT, value3]);
      exports.DEVTOOLS_PAGE_SCRIPT = value5;
      return void 0;
    }, env);
  }

  return make2300(void 0);
};
