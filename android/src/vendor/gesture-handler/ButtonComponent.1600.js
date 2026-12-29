// Metro 1600 · ButtonComponent
module.exports = function(H) {
  // F1601
  function make1601(env) {
    return H.capture(function module1600(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ButtonComponent = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_default2 = value4.default;
      exports.ButtonComponent = get_default2;
      exports.default = get_default2;
      return void 0;
    }, env);
  }

  return make1601(void 0);
};
