// Metro 602 · emptyExports
module.exports = function(H) {
  // F603
  function make603(env) {
    return H.capture(function module602(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make603(void 0);
};
