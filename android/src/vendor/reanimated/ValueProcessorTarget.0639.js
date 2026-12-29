// Metro 639 · ValueProcessorTarget
module.exports = function(H) {
  // F640
  function make640(env) {
    return H.capture(function module639(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ValueProcessorTarget = void 0;
      const value2 = {};
      value2.CSS = "css";
      value2.Default = "default";
      exports.ValueProcessorTarget = value2;
      return void 0;
    }, env);
  }

  return make640(void 0);
};
