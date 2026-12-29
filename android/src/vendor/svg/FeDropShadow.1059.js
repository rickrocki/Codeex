// Metro 1059 · FeDropShadow
module.exports = function(H) {
  // F1060
  function make1060(env) {
    return H.capture(function module1059(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r2 = exports;
      r4 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[0] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[2];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[1] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[2] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[3] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[5];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[4] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[6];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[5] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[7];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[0];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[8];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[6] = r6;
      r4 = r4[9];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[7] = r4;
      r1 = r1.default;
      r1 = H.derived(make7988(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7989(r3);
      H.own(r6, r5, r4, false);
      r3[8] = r1;
      r3 = "FeDropShadow";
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

  // F7988 · FeDropShadow
  function make7988(env) {
    return H.capture(function FeDropShadow() {
      "use strict";
      const value = env[8];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7989 · render
  function make7989(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r11 = this;
      r1 = r11.props;
      r7 = r1.stdDeviation;
      r12 = r1.in;
      r0 = void 0;
      if (!(!(r12 === r0))) {
        r12 = "SourceGraphic";
      }
      r8 = env;
      r14 = r1.dx;
      r13 = r1.dy;
      r9 = r1.result;
      r10 = r8[7];
      r3 = r10.jsxs;
      r1 = r8[0];
      r1 = r1.default;
      r2 = r1.Fragment;
      r1 = {children: null};
      r6 = r10.jsx;
      r4 = r8[2];
      r5 = r4.default;
      r4 = {in: null, stdDeviation: null};
      r4.in = r12;
      r4.stdDeviation = r7;
      r5 = Reflect.apply(r6, r0, [r5, r4]);
      r4 = [];
      r4[0] = r5;
      r7 = r10.jsx;
      r5 = r8[5];
      r6 = r5.default;
      r5 = {dx: null, dy: null, result: "offsetblur"};
      r5.dx = r14;
      r5.dy = r13;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r4[1] = r5;
      r7 = r10.jsx;
      r5 = r8[1];
      r6 = r5.default;
      r5 = {floodColor: null, floodOpacity: null};
      r13 = r11.props;
      r13 = r13.floodColor;
      r5.floodColor = r13;
      r11 = r11.props;
      r11 = r11.floodOpacity;
      r5.floodOpacity = r11;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r4[2] = r5;
      r7 = r10.jsx;
      r5 = r8[6];
      r6 = r5.default;
      r5 = {in2: "offsetblur", operator: "in"};
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r4[3] = r5;
      r7 = r10.jsxs;
      r5 = r8[3];
      r6 = r5.default;
      r5 = {result: null, children: null};
      r5.result = r9;
      r13 = r10.jsx;
      r9 = r8[4];
      r11 = r9.default;
      r8 = {};
      r11 = Reflect.apply(r13, r0, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r11 = r10.jsx;
      r10 = r9.default;
      r9 = {in: null};
      r9.in = r12;
      r9 = Reflect.apply(r11, r0, [r10, r9]);
      r8[1] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r4[4] = r5;
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  return make1060(void 0);
};
