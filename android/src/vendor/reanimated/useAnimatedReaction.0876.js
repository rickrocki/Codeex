// Metro 876 · useAnimatedReaction
module.exports = function(H) {
  // F877
  function make877(env) {
    return H.capture(function module876(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedReaction = make7359(scope);
      return void 0;
    }, env);
  }

  // F7359 · useAnimatedReaction
  function make7359(env) {
    return H.capture(function useAnimatedReaction(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r3 = r4.__closure;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = [];
      }
      r1 = env;
      r8 = arg2;
      r5 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = r1.useAnimatedReactionBase;
      r10 = void 0;
      r9 = r4;
      r7 = void 0;
      r6 = r3;
      r1 = Reflect.apply(r1, r10, [r9, r8, r7, r6]);
      return r0;
    }, env);
  }

  return make877(void 0);
};
