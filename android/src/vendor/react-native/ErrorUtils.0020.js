// Metro 20 · ErrorUtils
module.exports = function(H) {
  // F21
  function make21(env) {
    return H.capture(function module20(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const get_ErrorUtils = global.ErrorUtils;
      exports.default = get_ErrorUtils;
      return void 0;
    }, env);
  }

  return make21(void 0);
};
