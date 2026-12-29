// Metro 1401 · emptyExports
module.exports = function(H) {
  // F1402
  function make1402(env) {
    return H.capture(function module1401(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make1402(void 0);
};
