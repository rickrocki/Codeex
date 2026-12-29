// Metro 186 · fetchSegment
module.exports = function(H) {
  // F187
  function make187(env) {
    return H.capture(function module186(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn___fetchSegment = make4422(scope);
      global.__fetchSegment = fn___fetchSegment;
      return void 0;
    }, env);
  }

  // F4422 · __fetchSegment
  function make4422(env) {
    return H.capture(function __fetchSegment(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg3;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      const get_fetchSegment = get_default.fetchSegment;
      const value5 = make19518(scope);
      Reflect.apply(get_fetchSegment, get_default, [arg1, arg2, value5]);
      return void 0;
    }, env);
  }

  // F19518
  function make19518(env) {
    return H.capture(function fn19518(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      if (!(r4)) {
        r3 = r2[0];
        r1 = null;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
        return r0;
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r7 = r4.message;
      r5 = void 0;
      r8 = r5;
      r3 = Reflect.construct(r6, [r7]);
      r3 = H.isObject(r3) ? r3 : r5;
      r4 = r4.code;
      r3.code = r4;
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  return make187(void 0);
};
