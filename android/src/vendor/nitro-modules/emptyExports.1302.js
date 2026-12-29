// Metro 1302 · emptyExports
module.exports = function(H) {
  // F1303
  function make1303(env) {
    return H.capture(function module1302(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make1303(void 0);
};
