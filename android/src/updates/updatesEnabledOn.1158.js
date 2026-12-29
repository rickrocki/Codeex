// Metro 1158 · updatesEnabledOn
module.exports = function(H) {
  // F1159
  function make1159(env) {
    return H.capture(function module1158(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.updatesEnabledOn = make8858(void 0);
      return void 0;
    }, env);
  }

  // F8858 · updatesEnabledOn
  function make8858(env) {
    return H.capture(function updatesEnabledOn(arg1) {
      var r0, r1, r2;
      r0 = false;
      return r0;
    }, env);
  }

  return make1159(void 0);
};
