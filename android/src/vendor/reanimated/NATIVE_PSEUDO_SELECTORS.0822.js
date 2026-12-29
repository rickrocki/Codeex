// Metro 822 · NATIVE_PSEUDO_SELECTORS
module.exports = function(H) {
  // F823
  function make823(env) {
    return H.capture(function module822(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NATIVE_PSEUDO_SELECTORS = void 0;
      exports.NATIVE_PSEUDO_SELECTORS_PRIORITY = void 0;
      exports.PRESS_PSEUDO_SELECTORS = void 0;
      const value2 = [":focus-within", ":focus", ":hover", ":active", ":active-deepest"];
      exports.NATIVE_PSEUDO_SELECTORS_PRIORITY = value2;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.NATIVE_PSEUDO_SELECTORS = value4;
      const value5 = [":active", ":active-deepest"];
      exports.PRESS_PSEUDO_SELECTORS = value5;
      return void 0;
    }, env);
  }

  return make823(void 0);
};
