// Metro 2450 · hasBackgroundUpdate
module.exports = function(H) {
  // F2451
  function make2451(env) {
    return H.capture(function module2450(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hasBackgroundUpdate = make16931(scope);
      exports.runBackgroundUpdate = make16930(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_startTransition = value4.startTransition;
      scope[0] = get_startTransition;
      return void 0;
    }, env);
  }

  // F16930 · runBackgroundUpdate
  function make16930(env) {
    return H.capture(function runBackgroundUpdate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = env;
      r1 = r1[0];
      if (!(typeof r1 === "function")) {
        r0 = void 0;
        r3 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F16931 · hasBackgroundUpdate
  function make16931(env) {
    return H.capture(function hasBackgroundUpdate() {
      const value = env[0];
      return typeof value === "function";
    }, env);
  }

  return make2451(void 0);
};
