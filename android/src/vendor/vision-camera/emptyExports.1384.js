// Metro 1384 · emptyExports
module.exports = function(H) {
  // F1385
  function make1385(env) {
    return H.capture(function module1384(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make1385(void 0);
};
