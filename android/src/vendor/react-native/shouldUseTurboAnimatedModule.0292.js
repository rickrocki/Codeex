// Metro 292 · shouldUseTurboAnimatedModule
module.exports = function(H) {
  // F293
  function make293(env) {
    return H.capture(function module292(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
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
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      exports.default = make4813(scope);
      return void 0;
    }, env);
  }

  // F4813 · shouldUseTurboAnimatedModule
  function make4813(env) {
    return H.capture(function shouldUseTurboAnimatedModule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r1 = r2.cxxNativeAnimatedEnabled;
      r1 = Reflect.apply(r1, r2, []);
      r0 = false;
      if (!(r1)) {
        return r0;
      }
      return r0;
    }, env);
  }

  return make293(void 0);
};
