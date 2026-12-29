// Metro 1638 · getModuleId
module.exports = function(H) {
  // F1639
  function make1639(env) {
    return H.capture(function module1638(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getModuleId = make11605(scope);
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

  // F11605 · getModuleId
  function make11605(env) {
    return H.capture(function getModuleId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1[0];
        r3 = r2.default;
        r2 = r3.getModuleId;
        r2 = Reflect.apply(r2, r3, []);
        r1[1] = r2;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  return make1639(void 0);
};
