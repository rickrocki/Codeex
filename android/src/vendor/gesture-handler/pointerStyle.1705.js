// Metro 1705 · pointerStyle
module.exports = function(H) {
  // F1706
  function make1706(env) {
    return H.capture(function module1705(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pointerStyle = void 0;
      const value2 = {};
      exports.pointerStyle = value2;
      return void 0;
    }, env);
  }

  return make1706(void 0);
};
