// Metro 198 · coerceDisplayMode
module.exports = function(H) {
  // F199
  function make199(env) {
    return H.capture(function module198(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.coerceDisplayMode = make4450(scope);
      exports.default = void 0;
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value2 = {VISIBLE: 1, SUSPENDED: 2, HIDDEN: 3};
      const value3 = Reflect.apply(get_freeze, global_Object2, [value2]);
      scope[0] = value3;
      exports.default = value3;
      return void 0;
    }, env);
  }

  // F4450 · coerceDisplayMode
  function make4450(env) {
    return H.capture(function coerceDisplayMode(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = env;
      r0 = r0[0];
      r1 = r0.SUSPENDED;
      if (!(r1 === r2)) {
        r1 = r0.HIDDEN;
        if (!(r1 === r2)) {
          r1 = r0.VISIBLE;
          return r1;
        }
        r1 = r0.HIDDEN;
        return r1;
      }
      r0 = r0.SUSPENDED;
      return r0;
    }, env);
  }

  return make199(void 0);
};
