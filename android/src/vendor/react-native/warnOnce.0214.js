// Metro 214 · warnOnce
module.exports = function(H) {
  // F215
  function make215(env) {
    return H.capture(function module214(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {};
      scope[0] = value2;
      exports.default = make4505(scope);
      return void 0;
    }, env);
  }

  // F4505 · warnOnce
  function make4505(env) {
    return H.capture(function warnOnce(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r4 = r2[r3];
      r1 = void 0;
      if (!(r4)) {
        r0 = true;
        r2[r3] = r0;
        return r1;
      }
      return r1;
    }, env);
  }

  return make215(void 0);
};
