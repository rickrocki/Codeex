// Metro 774 · bindings-convertLrgbToOklab
module.exports = function(H) {
  // F775
  function make775(env) {
    return H.capture(function module774(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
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
      const value5 = {oklab: null};
      const get_default2 = value4.default;
      value5.oklab = get_default2;
      exports.default = value5;
      return void 0;
    }, env);
  }

  return make775(void 0);
};
