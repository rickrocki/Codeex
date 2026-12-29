// Metro 1033 · Mask
module.exports = function(H) {
  // F1034
  function make1034(env) {
    return H.capture(function module1033(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r2 = exports;
      r4 = dependencies;
      r3[1] = r4;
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
      r3[2] = r1;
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
      r3[3] = r6;
      r4 = r4[6];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[4] = r4;
      r1 = r1.default;
      r1 = H.derived(make7935(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7936(r3);
      H.own(r6, r5, r4, false);
      r3[5] = r1;
      r3 = "Mask";
      H.own(r1, "displayName", r3);
      r3 = {x: "0%", y: "0%", width: "100%", height: "100%"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7935 · Mask
  function make7935(env) {
    return H.capture(function Mask() {
      "use strict";
      const value = env[5];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7936 · render
  function make7936(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = this;
      r3 = env;
      r12 = H.scope(null);
      r12[0] = r10;
      r9 = r10.props;
      r15 = r9.x;
      r13 = r9.y;
      r5 = r9.width;
      r4 = r9.height;
      r11 = r9.maskUnits;
      r8 = r9.maskContentUnits;
      r6 = r9.children;
      r14 = r9.style;
      r7 = {x: null, y: null, width: null, height: null, maskUnits: null, maskContentUnits: null, maskType: null};
      r7.x = r15;
      r7.y = r13;
      r7.width = r5;
      r7.height = r4;
      r0 = void 0;
      r4 = 0;
      if (!(r11 === r0)) {
        r5 = r3[2];
        r5 = r5.default;
        r4 = r5[r11];
      }
      r7.maskUnits = r4;
      r4 = 1;
      if (!(r8 === r0)) {
        r5 = r3[2];
        r5 = r5.default;
        r4 = r5[r8];
      }
      r7.maskContentUnits = r4;
      r11 = r3[0];
      r8 = r3[1];
      r4 = r8[7];
      r4 = Reflect.apply(r11, r0, [r4]);
      r5 = r4.maskType;
      r1 = null;
      r2 = r9 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r9.maskType;
      }
      if (!(r4)) {
        r1 = r14 == r1;
        r13 = void 0;
        if (!(r1)) {
          r13 = r14.maskType;
        }
        r4 = r13;
      }
      if (!(r4)) {
        r4 = "luminance";
      }
      r4 = r5[r4];
      r7.maskType = r4;
      r4 = r3[4];
      r5 = r4.jsx;
      r3 = r3[3];
      r4 = r3.default;
      r3 = {ref: null};
      r12 = make21142(r12);
      r3.ref = r12;
      r8 = r8[8];
      r8 = Reflect.apply(r11, r0, [r8]);
      r8 = r8.withoutXY;
      r16 = Reflect.apply(r8, r0, [r10, r9]);
      r17 = r3;
      r8 = H.spread(r17, r16);
      r17 = r3;
      r16 = r7;
      r7 = H.spread(r17, r16);
      H.own(r3, "children", r6);
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F21142 · ref
  function make21142(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1034(void 0);
};
