// Metro 1354 · emptyExports
module.exports = function(H) {
  // F1355
  function make1355(env) {
    return H.capture(function module1354(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make1355(void 0);
};
