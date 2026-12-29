// Metro 1067 · FePointLight
module.exports = function(H) {
  // F1068
  function make1068(env) {
    return H.capture(function module1067(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.default = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.Component;
      r1 = H.derived(make8004(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make8005(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r3 = "FePointLight";
      H.own(r1, "displayName", r3);
      r3 = {};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F8004 · FePointLight
  function make8004(env) {
    return H.capture(function FePointLight() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F8005 · render
  function make8005(env) {
    return H.capture(function render() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_warnUnimplementedFilter = value4.warnUnimplementedFilter;
      get_warnUnimplementedFilter();
      return null;
    }, env);
  }

  return make1068(void 0);
};
