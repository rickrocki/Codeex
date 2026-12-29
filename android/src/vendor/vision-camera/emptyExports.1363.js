// Metro 1363 · emptyExports
module.exports = function(H) {
  // F1364
  function make1364(env) {
    return H.capture(function module1363(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make1364(void 0);
};
