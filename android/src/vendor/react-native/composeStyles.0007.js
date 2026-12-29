// Metro 7 · composeStyles
module.exports = function(H) {
  // F8
  function make8(env) {
    return H.capture(function module7(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3169(void 0);
      return void 0;
    }, env);
  }

  // F3169 · composeStyles
  function make3169(env) {
    return H.capture(function composeStyles(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = arg2;
      r0 = null;
      if (!(r2 == r0)) {
        if (!(r1 == r0)) {
          r3 = [];
          r3[0] = r2;
          r3[1] = r1;
          return r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  return make8(void 0);
};
