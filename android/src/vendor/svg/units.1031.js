// Metro 1031 · units
module.exports = function(H) {
  // F1032
  function make1032(env) {
    return H.capture(function module1031(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.units = void 0;
      const value2 = {objectBoundingBox: 0, userSpaceOnUse: 1};
      exports.units = value2;
      exports.default = value2;
      return void 0;
    }, env);
  }

  return make1032(void 0);
};
