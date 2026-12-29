// Metro 94 · warnForStyleProps
module.exports = function(H) {
  // F95
  function make95(env) {
    return H.capture(function module94(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3930(void 0);
      return void 0;
    }, env);
  }

  // F3930 · warnForStyleProps
  function make3930(env) {
    return H.capture(function warnForStyleProps(arg1, arg2) {
      return void 0;
    }, env);
  }

  return make95(void 0);
};
