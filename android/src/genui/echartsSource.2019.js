// Metro 2019 · echartsSource
module.exports = function(H) {
  // F2020
  function make2020(env) {
    return H.capture(function module2019(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ECHARTS_SOURCE = void 0;
      const value2 = H.text[30];
      exports.ECHARTS_SOURCE = value2;
      return void 0;
    }, env);
  }

  return make2020(void 0);
};
