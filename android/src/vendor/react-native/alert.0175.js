// Metro 175 · alert
module.exports = function(H) {
  // F176
  function make176(env) {
    return H.capture(function module175(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = H.scope(env);
      r2 = global;
      r3 = metroRequire;
      r1[0] = r3;
      r3 = dependencies;
      r1[1] = r3;
      r3 = r2.alert;
      if (!(r3)) {
        r1 = make4383(r1);
        r2.alert = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4383
  function make4383(env) {
    return H.capture(function fn4383(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      const get_alert = get_default.alert;
      const value5 = arg1 + "";
      Reflect.apply(get_alert, get_default, ["Alert", value5]);
      return void 0;
    }, env);
  }

  return make176(void 0);
};
