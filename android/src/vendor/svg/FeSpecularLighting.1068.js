// Metro 1068 · FeSpecularLighting
module.exports = function(H) {
  // F1069
  function make1069(env) {
    return H.capture(function module1068(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.default = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make8006(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make8007(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r3 = "FeSpecularLighting";
      H.own(r1, "displayName", r3);
      r3 = {};
      r10 = r1.defaultPrimitiveProps;
      r11 = r3;
      r4 = H.spread(r11, r10);
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F8006 · FeSpecularLighting
  function make8006(env) {
    return H.capture(function FeSpecularLighting() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F8007 · render
  function make8007(env) {
    return H.capture(function render() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_warnUnimplementedFilter = value4.warnUnimplementedFilter;
      get_warnUnimplementedFilter();
      return null;
    }, env);
  }

  return make1069(void 0);
};
