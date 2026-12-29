// Metro 332 · clamp
module.exports = function(H) {
  // F333
  function make333(env) {
    return H.capture(function module332(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make5172(void 0);
      return void 0;
    }, env);
  }

  // F5172 · clamp
  function make5172(env) {
    return H.capture(function clamp(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2;
      r0 = arg1;
      r2 = arg2;
      if (!(r2 < r0)) {
        r1 = arg3;
        if (!(r2 > r1)) {
          return r2;
        }
        return r1;
      }
      return r0;
    }, env);
  }

  return make333(void 0);
};
