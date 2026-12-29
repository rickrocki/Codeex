// Metro 1966 · mathJaxSource
module.exports = function(H) {
  // F1967
  function make1967(env) {
    return H.capture(function module1966(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MATHJAX_SOURCE = void 0;
      const value2 = H.text[24];
      exports.MATHJAX_SOURCE = value2;
      return void 0;
    }, env);
  }

  return make1967(void 0);
};
