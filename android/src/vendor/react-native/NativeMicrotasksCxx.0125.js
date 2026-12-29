// Metro 125 · NativeMicrotasksCxx
module.exports = function(H) {
  // F126
  function make126(env) {
    return H.capture(function module125(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_getEnforcing = value4.getEnforcing;
      const value5 = Reflect.apply(get_getEnforcing, value4, ["NativeMicrotasksCxx"]);
      exports.default = value5;
      return void 0;
    }, env);
  }

  return make126(void 0);
};
