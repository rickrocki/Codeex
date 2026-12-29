// Metro 1305 · version
module.exports = function(H) {
  // F1306
  function make1306(env) {
    return H.capture(function module1305(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.version = void 0;
      exports.version = "0.37.2";
      return void 0;
    }, env);
  }

  return make1306(void 0);
};
