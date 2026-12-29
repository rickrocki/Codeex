// Metro 2321 · erudaSource
module.exports = function(H) {
  // F2322
  function make2322(env) {
    return H.capture(function module2321(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERUDA_SOURCE = void 0;
      const value2 = H.text[50];
      exports.ERUDA_SOURCE = value2;
      return void 0;
    }, env);
  }

  return make2322(void 0);
};
