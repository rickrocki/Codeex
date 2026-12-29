// Metro 246 · getConstants
module.exports = function(H) {
  // F247
  function make247(env) {
    return H.capture(function module246(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_getEnforcing = value4.getEnforcing;
      const value5 = Reflect.apply(get_getEnforcing, value4, ["SourceCode"]);
      scope[0] = value5;
      scope[1] = null;
      const value6 = {getConstants: null};
      value6.getConstants = make4629(scope);
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F4629 · getConstants
  function make4629(env) {
    return H.capture(function getConstants() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = r1[0];
        r2 = r3.getConstants;
        r2 = Reflect.apply(r2, r3, []);
        r1[1] = r2;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  return make247(void 0);
};
