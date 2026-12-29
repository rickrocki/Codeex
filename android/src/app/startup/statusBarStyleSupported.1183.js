// Metro 1183 · statusBarStyleSupported
module.exports = function(H) {
  // F1184
  function make1184(env) {
    return H.capture(function module1183(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.statusBarStyleSupported = make8972(void 0);
      return void 0;
    }, env);
  }

  // F8972 · statusBarStyleSupported
  function make8972(env) {
    return H.capture(function statusBarStyleSupported(arg1) {
      return arg1 !== "harmony";
    }, env);
  }

  return make1184(void 0);
};
