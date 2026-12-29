// Metro 1357 · emptyExports
module.exports = function(H) {
  // F1358
  function make1358(env) {
    return H.capture(function module1357(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      return void 0;
    }, env);
  }

  return make1358(void 0);
};
