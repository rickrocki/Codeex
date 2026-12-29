// Metro 1034 · maskType
module.exports = function(H) {
  // F1035
  function make1035(env) {
    return H.capture(function module1034(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.maskType = void 0;
      const value2 = {luminance: 0, alpha: 1};
      exports.maskType = value2;
      return void 0;
    }, env);
  }

  return make1035(void 0);
};
