// Metro 1301 · emptyExports
module.exports = function(H) {
  // F1302
  function make1302(env) {
    return H.capture(function module1301(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make1302(void 0);
};
