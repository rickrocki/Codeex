// Metro 406 · LayoutConformance
module.exports = function(H) {
  // F407
  function make407(env) {
    return H.capture(function module406(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_get = value4.get;
      const value5 = make5399(void 0);
      const value6 = Reflect.apply(get_get, value4, ["LayoutConformance", value5]);
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F5399
  function make5399(env) {
    return H.capture(function fn5399() {
      const value = {uiViewClassName: "LayoutConformance", validAttributes: null};
      const value2 = {mode: true};
      value.validAttributes = value2;
      return value;
    }, env);
  }

  return make407(void 0);
};
