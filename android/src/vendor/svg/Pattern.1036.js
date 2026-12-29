// Metro 1036 · Pattern
module.exports = function(H) {
  // F1037
  function make1037(env) {
    return H.capture(function module1036(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3[1] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[5];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[2] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[6];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[7];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[3] = r6;
      r4 = r4[8];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[4] = r4;
      r1 = r1.default;
      r1 = H.derived(make7939(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7940(r3);
      H.own(r6, r5, r4, false);
      r3[5] = r1;
      r3 = "Pattern";
      H.own(r1, "displayName", r3);
      r3 = {x: "0%", y: "0%", width: "100%", height: "100%"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7939 · Pattern
  function make7939(env) {
    return H.capture(function Pattern() {
      "use strict";
      const value = env[5];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7940 · render
  function make7940(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r2 = this;
      r6 = env;
      r10 = H.scope(null);
      r10[0] = r2;
      r16 = r2.props;
      r7 = r16.patternTransform;
      r17 = r16.transform;
      r3 = r16.id;
      r15 = r16.x;
      r14 = r16.y;
      r13 = r16.width;
      r12 = r16.height;
      r11 = r16.patternUnits;
      r4 = r16.patternContentUnits;
      r5 = r16.children;
      r9 = r16.viewBox;
      r8 = r16.preserveAspectRatio;
      r2 = r6[0];
      r2 = r2.default;
      if (!(r7)) {
        r7 = r17;
      }
      if (!(r7)) {
        r7 = r16;
      }
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r7]);
      r7 = {x: null, y: null, width: null, height: null, name: null, matrix: null, patternTransform: null, patternUnits: null, patternContentUnits: null};
      r7.x = r15;
      r7.y = r14;
      r7.width = r13;
      r7.height = r12;
      r7.name = r3;
      r7.matrix = r2;
      r7.patternTransform = r2;
      r2 = r11;
      if (r2) {
        r3 = r6[2];
        r3 = r3.default;
        r2 = r3[r11];
      }
      if (!(r2)) {
        r2 = 0;
      }
      r7.patternUnits = r2;
      r2 = 1;
      if (r4) {
        r3 = r6[2];
        r3 = r3.default;
        r2 = r3[r4];
      }
      r7.patternContentUnits = r2;
      r2 = r6[4];
      r4 = r2.jsx;
      r2 = r6[3];
      r3 = r2.default;
      r2 = {ref: null};
      r10 = make21144(r10);
      r2.ref = r10;
      r19 = r2;
      r18 = r7;
      r7 = H.spread(r19, r18);
      r6 = r6[1];
      r7 = r6.default;
      r6 = {viewBox: null, preserveAspectRatio: null};
      r6.viewBox = r9;
      r6.preserveAspectRatio = r8;
      r18 = Reflect.apply(r7, r1, [r6]);
      r19 = r2;
      r6 = H.spread(r19, r18);
      H.own(r2, "children", r5);
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F21144 · ref
  function make21144(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1037(void 0);
};
