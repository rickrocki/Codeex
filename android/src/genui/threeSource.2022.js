// Metro 2022 · threeSource
module.exports = function(H) {
  // F2023
  function make2023(env) {
    return H.capture(function module2022(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.THREE_SOURCE = void 0;
      const value2 = H.text[32];
      exports.THREE_SOURCE = value2;
      return void 0;
    }, env);
  }

  return make2023(void 0);
};
