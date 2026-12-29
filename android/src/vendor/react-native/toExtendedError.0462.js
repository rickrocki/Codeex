// Metro 462 · toExtendedError
module.exports = function(H) {
  // F463
  function make463(env) {
    return H.capture(function module462(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5498(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F5498 · toExtendedError
  function make5498(env) {
    return H.capture(function toExtendedError(arg1) {
      const value = env[0];
      const get_default = value.default;
      return get_default(arg1);
    }, env);
  }

  return make463(void 0);
};
