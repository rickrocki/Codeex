// Metro 1040 · RadialGradient
module.exports = function(H) {
  // F1041
  function make1041(env) {
    return H.capture(function module1040(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[0] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[5];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[1] = r6;
      r4 = r4[6];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[2] = r4;
      r1 = r1.default;
      r1 = H.derived(make7946(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7947(r3);
      H.own(r6, r5, r4, false);
      r3[3] = r1;
      r3 = "RadialGradient";
      H.own(r1, "displayName", r3);
      r3 = {cx: "50%", cy: "50%", r: "50%"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7946 · RadialGradient
  function make7946(env) {
    return H.capture(function RadialGradient() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7947 · render
  function make7947(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = this;
      r8 = H.scope(null);
      r8[0] = r6;
      r5 = r6.props;
      r9 = r5.rx;
      r3 = r5.ry;
      r4 = r5.r;
      r2 = r5.cx;
      r1 = r5.cy;
      r11 = r5.fx;
      r0 = void 0;
      if (!(!(r11 === r0))) {
        r11 = r2;
      }
      r10 = r5.fy;
      if (!(!(r10 === r0))) {
        r10 = r1;
      }
      r7 = {fx: null, fy: null, rx: null, ry: null, cx: null, cy: null};
      r7.fx = r11;
      r7.fy = r10;
      if (!(r9)) {
        r9 = r4;
      }
      r7.rx = r9;
      if (!(r3)) {
        r3 = r4;
      }
      r4 = env;
      r7.ry = r3;
      r7.cx = r2;
      r7.cy = r1;
      r1 = r4[2];
      r3 = r1.jsx;
      r1 = r4[1];
      r2 = r1.default;
      r1 = {ref: null};
      r8 = make21147(r8);
      r1.ref = r8;
      r13 = r1;
      r12 = r7;
      r7 = H.spread(r13, r12);
      r4 = r4[0];
      r4 = r4.default;
      r12 = Reflect.apply(r4, r0, [r5, r6]);
      r13 = r1;
      r4 = H.spread(r13, r12);
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F21147 · ref
  function make21147(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1041(void 0);
};
