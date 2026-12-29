// Metro 887 · useDerivedValue
module.exports = function(H) {
  // F888
  function make888(env) {
    return H.capture(function module887(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDerivedValue = make7376(scope);
      return void 0;
    }, env);
  }

  // F7376 · useDerivedValue
  function make7376(env) {
    return H.capture(function useDerivedValue(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.__closure;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = [];
      }
      r1 = env;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.useDerivedValueBase;
      r1 = Reflect.apply(r1, r0, [r3, r0, r2]);
      return r1;
    }, env);
  }

  return make888(void 0);
};
