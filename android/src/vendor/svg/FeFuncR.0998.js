// Metro 998 · FeFuncR
module.exports = function(H) {
  // F999
  function make999(env) {
    return H.capture(function module998(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.FeFuncA = r0;
      r2.FeFuncB = r0;
      r2.FeFuncG = r0;
      r2.FeFuncR = r0;
      r2.default = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r4 = r1.default;
      r4 = H.derived(make7806(r3), r4); r1 = r4.prototype;
      r6 = r1;
      r5 = "render";
      r1 = make7807(r3);
      H.own(r6, r5, r1, false);
      r3[2] = r4;
      r1 = {type: "identity", tableValues: null, slope: 1, intercept: 0, amplitude: 1, exponent: 1, offset: 0};
      r5 = [];
      r1.tableValues = r5;
      H.own(r4, "defaultProps", r1);
      r2.default = r4;
      r1 = H.derived(make7808(r3), r4);
      r3[3] = r1;
      r5 = "FeFuncR";
      H.own(r1, "displayName", r5);
      r2.FeFuncR = r1;
      r1 = H.derived(make7809(r3), r4);
      r3[4] = r1;
      r5 = "FeFuncG";
      H.own(r1, "displayName", r5);
      r2.FeFuncG = r1;
      r1 = H.derived(make7810(r3), r4);
      r3[5] = r1;
      r5 = "FeFuncB";
      H.own(r1, "displayName", r5);
      r2.FeFuncB = r1;
      r1 = H.derived(make7811(r3), r4);
      r3[6] = r1;
      r3 = "FeFuncA";
      H.own(r1, "displayName", r3);
      r2.FeFuncA = r1;
      return r0;
    }, env);
  }

  // F7806 · FeComponentTransferFunction
  function make7806(env) {
    return H.capture(function FeComponentTransferFunction() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "channel", "UNKNOWN");
      return value3;
    }, env);
  }

  // F7807 · render
  function make7807(env) {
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

  // F7808 · FeFuncR
  function make7808(env) {
    return H.capture(function FeFuncR() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "channel", "R");
      return value3;
    }, env);
  }

  // F7809 · FeFuncG
  function make7809(env) {
    return H.capture(function FeFuncG() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "channel", "G");
      return value3;
    }, env);
  }

  // F7810 · FeFuncB
  function make7810(env) {
    return H.capture(function FeFuncB() {
      "use strict";
      const value = env[5];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "channel", "B");
      return value3;
    }, env);
  }

  // F7811 · FeFuncA
  function make7811(env) {
    return H.capture(function FeFuncA() {
      "use strict";
      const value = env[6];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "channel", "A");
      return value3;
    }, env);
  }

  return make999(void 0);
};
