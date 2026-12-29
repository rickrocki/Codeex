// Metro 2050 · toHeadingLevel
module.exports = function(H) {
  // F2051
  function make2051(env) {
    return H.capture(function module2050(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.toHeadingLevel = make14454(scope);
      const global_Set = H.globalValue("Set");
      const value2 = [1, 2, 3, 4, 5, 6];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F14454 · toHeadingLevel
  function make14454(env) {
    return H.capture(function toHeadingLevel(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r0 = env;
      r2 = r0[0];
      r0 = r2.has;
      r2 = Reflect.apply(r0, r2, [r1]);
      r0 = 1;
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2051(void 0);
};
