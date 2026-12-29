// Metro 1002 · SVGMatrix
module.exports = function(H) {
  // F1003
  function make1003(env) {
    return H.capture(function module1002(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r4 = exports;
      r6 = dependencies;
      r5[1] = r6;
      r3 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r9, r10, [r4, r8, r2]);
      r1 = void 0;
      r4.SVGMatrix = r1;
      r4.SVGPoint = r1;
      r4.default = r1;
      r2 = make7820(r1);
      r4.invert = r2;
      r2 = make7821(r1);
      r4.matrixTransform = r2;
      r2 = make7819(r1);
      r4.multiplyMatrices = r2;
      r4.ownerSVGElement = r1;
      r2 = r6[0];
      r2 = Reflect.apply(r7, r1, [r2]);
      r8 = r6[1];
      r10 = Reflect.apply(r7, r1, [r8]);
      r9 = r10.default;
      r8 = r6[2];
      r8 = Reflect.apply(r7, r1, [r8]);
      r8 = Reflect.apply(r9, r10, [r8]);
      r5[2] = r8;
      r8 = r6[1];
      r10 = Reflect.apply(r7, r1, [r8]);
      r9 = r10.default;
      r8 = r6[3];
      r8 = Reflect.apply(r7, r1, [r8]);
      r8 = Reflect.apply(r9, r10, [r8]);
      r5[3] = r8;
      r6 = r6[4];
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[4] = r6;
      r3 = H.globalValue("Math");
      r3 = r3.PI;
      r0 = 180;
      r0 = r3 / r0;
      r5[5] = r0;
      r5[8] = r1;
      r3 = make7822(r1); r6 = r3.prototype;
      r8 = r6;
      r7 = "multiply";
      r6 = make7823(r5);
      H.own(r8, r7, r6, false);
      r7 = "inverse";
      r6 = make7824(r5);
      H.own(r8, r7, r6, false);
      r7 = "translate";
      r6 = make7825(r5);
      H.own(r8, r7, r6, false);
      r7 = "scale";
      r6 = make7826(r5);
      H.own(r8, r7, r6, false);
      r7 = "scaleNonUniform";
      r6 = make7827(r5);
      H.own(r8, r7, r6, false);
      r7 = "rotate";
      r6 = make7828(r5);
      H.own(r8, r7, r6, false);
      r7 = "rotateFromVector";
      r6 = make7829(r5);
      H.own(r8, r7, r6, false);
      r7 = "flipX";
      r6 = make7830(r5);
      H.own(r8, r7, r6, false);
      r7 = "flipY";
      r6 = make7831(r5);
      H.own(r8, r7, r6, false);
      r7 = "skewX";
      r6 = make7832(r5);
      H.own(r8, r7, r6, false);
      r7 = "skewY";
      r6 = make7833(r5);
      H.own(r8, r7, r6, false);
      r5[8] = r3;
      r5[6] = r3;
      r4.SVGMatrix = r3;
      r5[9] = r1;
      r3 = make7834(r1); r6 = r3.prototype;
      r8 = r6;
      r7 = "matrixTransform";
      r6 = make7835(r5);
      H.own(r8, r7, r6, false);
      r5[9] = r3;
      r5[7] = r3;
      r4.SVGPoint = r3;
      r3 = {createSVGPoint: null, createSVGMatrix: null};
      r6 = make7836(r5);
      r3.createSVGPoint = r6;
      r6 = make7837(r5);
      r3.createSVGMatrix = r6;
      r4.ownerSVGElement = r3;
      r2 = r2.Component;
      r2 = H.derived(make7838(r5), r2); r6 = r2.prototype;
      r8 = r6;
      r7 = "getNativeScrollRef";
      r6 = make7839(r1);
      H.own(r8, r7, r6, false);
      r5[10] = r2;
      r4.default = r2;
      r2 = r2.prototype;
      r2.ownerSVGElement = r3;
      return r1;
    }, env);
  }

  // F7819 · multiplyMatrices
  function make7819(env) {
    return H.capture(function multiplyMatrices(arg1, arg2) {
      const get_a = arg1.a;
      const get_b = arg1.b;
      const get_c = arg1.c;
      const get_d = arg1.d;
      const get_e = arg1.e;
      const get_f = arg1.f;
      const get_a2 = arg2.a;
      const get_b2 = arg2.b;
      const get_c2 = arg2.c;
      const get_d2 = arg2.d;
      const get_e2 = arg2.e;
      const get_f2 = arg2.f;
      const value = get_a * get_a2;
      const value2 = get_c * get_b2;
      const value3 = value + value2;
      const value4 = get_a * get_c2;
      const value5 = get_c * get_d2;
      const value6 = value4 + value5;
      const value7 = get_a * get_e2;
      const value8 = get_c * get_f2;
      const value9 = value7 + value8;
      const value10 = value9 + get_e;
      const value11 = get_b * get_a2;
      const value12 = get_d * get_b2;
      const value13 = value11 + value12;
      const value14 = get_b * get_c2;
      const value15 = get_d * get_d2;
      const value16 = value14 + value15;
      const value17 = get_b * get_e2;
      const value18 = get_d * get_f2;
      const value19 = value17 + value18;
      const value20 = value19 + get_f;
      const value21 = {a: null, c: null, e: null, b: null, d: null, f: null};
      value21.a = value3;
      value21.c = value6;
      value21.e = value10;
      value21.b = value13;
      value21.d = value16;
      value21.f = value20;
      return value21;
    }, env);
  }

  // F7820 · invert
  function make7820(env) {
    return H.capture(function invert(arg1) {
      const get_a = arg1.a;
      const get_b = arg1.b;
      const get_c = arg1.c;
      const get_d = arg1.d;
      const get_e = arg1.e;
      const get_f = arg1.f;
      const value = get_a * get_d;
      const value2 = get_b * get_c;
      const value3 = value - value2;
      const value4 = {a: null, b: null, c: null, d: null, e: null, f: null};
      const value5 = get_d / value3;
      value4.a = value5;
      const value6 = -get_b;
      const value7 = value6 / value3;
      value4.b = value7;
      const value8 = -get_c;
      const value9 = value8 / value3;
      value4.c = value9;
      const value10 = get_a / value3;
      value4.d = value10;
      const value11 = get_c * get_f;
      const value12 = get_d * get_e;
      const value13 = value11 - value12;
      const value14 = value13 / value3;
      value4.e = value14;
      const value15 = get_a * get_f;
      const value16 = get_b * get_e;
      const value17 = value15 - value16;
      const value18 = -value17;
      const value19 = value18 / value3;
      value4.f = value19;
      return value4;
    }, env);
  }

  // F7821 · matrixTransform
  function make7821(env) {
    return H.capture(function matrixTransform(arg1, arg2) {
      const get_a = arg1.a;
      const get_b = arg1.b;
      const get_c = arg1.c;
      const get_d = arg1.d;
      const get_e = arg1.e;
      const get_f = arg1.f;
      const get_x = arg2.x;
      const get_y = arg2.y;
      const value = {x: null, y: null};
      const value2 = get_a * get_x;
      const value3 = get_c * get_y;
      const value4 = value2 + value3;
      const value5 = value4 + get_e;
      value.x = value5;
      const value6 = get_b * get_x;
      const value7 = get_d * get_y;
      const value8 = value6 + value7;
      const value9 = value8 + get_f;
      value.y = value9;
      return value;
    }, env);
  }

  // F7822 · SVGMatrix
  function make7822(env) {
    return H.capture(function SVGMatrix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r2 = new.target;
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r3 = arg1;
      if (!(r3)) {
        r0 = 1;
        r2.a = r0;
        r1 = 0;
        r2.b = r1;
        r2.c = r1;
        r2.d = r0;
        r2.e = r1;
        r2.f = r1;
      } else {
        r8 = r3.a;
        r7 = r3.b;
        r6 = r3.c;
        r5 = r3.d;
        r4 = r3.e;
        r3 = r3.f;
        r2.a = r8;
        r2.b = r7;
        r2.c = r6;
        r2.d = r5;
        r2.e = r4;
        r2.f = r3;
      }
      return r2;
    }, env);
  }

  // F7823 · multiply
  function make7823(env) {
    return H.capture(function multiply(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = this;
      r1 = arg1;
      r0 = env;
      r0 = r0[8];
      r14 = r2.a;
      r10 = r2.b;
      r5 = r2.c;
      r9 = r2.d;
      r13 = r2.e;
      r2 = r2.f;
      r12 = r1.a;
      r4 = r1.b;
      r11 = r1.c;
      r3 = r1.d;
      r8 = r1.e;
      r1 = r1.f;
      r7 = r14 * r12;
      r6 = r5 * r4;
      r7 = r7 + r6;
      r15 = r14 * r11;
      r6 = r5 * r3;
      r6 = r15 + r6;
      r14 = r14 * r8;
      r5 = r5 * r1;
      r5 = r14 + r5;
      r5 = r5 + r13;
      r12 = r10 * r12;
      r4 = r9 * r4;
      r4 = r12 + r4;
      r11 = r10 * r11;
      r3 = r9 * r3;
      r3 = r11 + r3;
      r8 = r10 * r8;
      r1 = r9 * r1;
      r1 = r8 + r1;
      r2 = r1 + r2;
      r1 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r1.a = r7;
      r1.c = r6;
      r1.e = r5;
      r1.b = r4;
      r1.d = r3;
      r1.f = r2;
      r2 = void 0;
      if (!(typeof r0 === "function")) {
        r16 = "Trying to call a non-function";
        r2 = H.invalid(r16);
      }
      r0 = r0.prototype;
      r0 = H.objectOf(r0);
      r6 = r1.a;
      r5 = r1.b;
      r4 = r1.c;
      r3 = r1.d;
      r2 = r1.e;
      r1 = r1.f;
      r0.a = r6;
      r0.b = r5;
      r0.c = r4;
      r0.d = r3;
      r0.e = r2;
      r0.f = r1;
      return r0;
    }, env);
  }

  // F7824 · inverse
  function make7824(env) {
    return H.capture(function inverse() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = this;
      r0 = env;
      r0 = r0[8];
      r6 = r1.a;
      r5 = r1.b;
      r8 = r1.c;
      r7 = r1.d;
      r2 = r1.e;
      r4 = r1.f;
      r3 = r6 * r7;
      r1 = r5 * r8;
      r3 = r3 - r1;
      r1 = {a: null, b: null, c: null, d: null, e: null, f: null};
      r9 = r7 / r3;
      r1.a = r9;
      r9 = -r5;
      r9 = r9 / r3;
      r1.b = r9;
      r9 = -r8;
      r9 = r9 / r3;
      r1.c = r9;
      r9 = r6 / r3;
      r1.d = r9;
      r8 = r8 * r4;
      r7 = r7 * r2;
      r7 = r8 - r7;
      r7 = r7 / r3;
      r1.e = r7;
      r4 = r6 * r4;
      r2 = r5 * r2;
      r2 = r4 - r2;
      r2 = -r2;
      r2 = r2 / r3;
      r1.f = r2;
      r2 = void 0;
      if (!(typeof r0 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r0 = r0.prototype;
      r0 = H.objectOf(r0);
      r6 = r1.a;
      r5 = r1.b;
      r4 = r1.c;
      r3 = r1.d;
      r2 = r1.e;
      r1 = r1.f;
      r0.a = r6;
      r0.b = r5;
      r0.c = r4;
      r0.d = r3;
      r0.e = r2;
      r0.f = r1;
      return r0;
    }, env);
  }

  // F7825 · translate
  function make7825(env) {
    return H.capture(function translate(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = this;
      r14 = arg1;
      r13 = arg2;
      r8 = env;
      r8 = r8[8];
      r16 = r10.a;
      r12 = r10.b;
      r11 = r10.c;
      r9 = r10.d;
      r15 = r10.e;
      r10 = r10.f;
      r0 = 1;
      r5 = r16 * r0;
      r1 = 0;
      r2 = r11 * r1;
      r6 = r16 * r1;
      r3 = r11 * r0;
      r16 = r16 * r14;
      r11 = r11 * r13;
      r11 = r16 + r11;
      r11 = r11 + r15;
      r7 = r12 * r0;
      r4 = r9 * r1;
      r1 = r12 * r1;
      r0 = r9 * r0;
      r12 = r12 * r14;
      r9 = r9 * r13;
      r9 = r12 + r9;
      r10 = r9 + r10;
      r9 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r2 = r5 + r2;
      r9.a = r2;
      r3 = r6 + r3;
      r9.c = r3;
      r9.e = r11;
      r4 = r7 + r4;
      r9.b = r4;
      r0 = r1 + r0;
      r9.d = r0;
      r9.f = r10;
      r10 = void 0;
      if (!(typeof r8 === "function")) {
        r17 = "Trying to call a non-function";
        r10 = H.invalid(r17);
      }
      r8 = r8.prototype;
      r8 = H.objectOf(r8);
      r14 = r9.a;
      r13 = r9.b;
      r12 = r9.c;
      r11 = r9.d;
      r10 = r9.e;
      r9 = r9.f;
      r8.a = r14;
      r8.b = r13;
      r8.c = r12;
      r8.d = r11;
      r8.e = r10;
      r8.f = r9;
      return r8;
    }, env);
  }

  // F7826 · scale
  function make7826(env) {
    return H.capture(function scale(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = this;
      r11 = arg1;
      r6 = env;
      r6 = r6[8];
      r13 = r7.a;
      r10 = r7.b;
      r12 = r7.c;
      r8 = r7.d;
      r9 = r7.e;
      r7 = r7.f;
      r14 = r13 * r11;
      r0 = 0;
      r1 = r12 * r0;
      r4 = r14 + r1;
      r1 = r13 * r0;
      r14 = r12 * r11;
      r5 = r1 + r14;
      r2 = r13 * r0;
      r1 = r12 * r0;
      r1 = r2 + r1;
      r9 = r1 + r9;
      r12 = r10 * r11;
      r1 = r8 * r0;
      r2 = r12 + r1;
      r1 = r10 * r0;
      r11 = r8 * r11;
      r1 = r1 + r11;
      r3 = r10 * r0;
      r0 = r8 * r0;
      r0 = r3 + r0;
      r8 = r0 + r7;
      r7 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r7.a = r4;
      r7.c = r5;
      r7.e = r9;
      r7.b = r2;
      r7.d = r1;
      r7.f = r8;
      r8 = void 0;
      if (!(typeof r6 === "function")) {
        r15 = "Trying to call a non-function";
        r8 = H.invalid(r15);
      }
      r6 = r6.prototype;
      r6 = H.objectOf(r6);
      r12 = r7.a;
      r11 = r7.b;
      r10 = r7.c;
      r9 = r7.d;
      r8 = r7.e;
      r7 = r7.f;
      r6.a = r12;
      r6.b = r11;
      r6.c = r10;
      r6.d = r9;
      r6.e = r8;
      r6.f = r7;
      return r6;
    }, env);
  }

  // F7827 · scaleNonUniform
  function make7827(env) {
    return H.capture(function scaleNonUniform(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r7 = this;
      r12 = arg1;
      r11 = arg2;
      r6 = env;
      r6 = r6[8];
      r14 = r7.a;
      r10 = r7.b;
      r13 = r7.c;
      r8 = r7.d;
      r9 = r7.e;
      r7 = r7.f;
      r15 = r14 * r12;
      r0 = 0;
      r1 = r13 * r0;
      r4 = r15 + r1;
      r1 = r14 * r0;
      r15 = r13 * r11;
      r5 = r1 + r15;
      r2 = r14 * r0;
      r1 = r13 * r0;
      r1 = r2 + r1;
      r9 = r1 + r9;
      r12 = r10 * r12;
      r1 = r8 * r0;
      r2 = r12 + r1;
      r1 = r10 * r0;
      r11 = r8 * r11;
      r1 = r1 + r11;
      r3 = r10 * r0;
      r0 = r8 * r0;
      r0 = r3 + r0;
      r8 = r0 + r7;
      r7 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r7.a = r4;
      r7.c = r5;
      r7.e = r9;
      r7.b = r2;
      r7.d = r1;
      r7.f = r8;
      r8 = void 0;
      if (!(typeof r6 === "function")) {
        r16 = "Trying to call a non-function";
        r8 = H.invalid(r16);
      }
      r6 = r6.prototype;
      r6 = H.objectOf(r6);
      r12 = r7.a;
      r11 = r7.b;
      r10 = r7.c;
      r9 = r7.d;
      r8 = r7.e;
      r7 = r7.f;
      r6.a = r12;
      r6.b = r11;
      r6.c = r10;
      r6.d = r9;
      r6.e = r8;
      r6.f = r7;
      return r6;
    }, env);
  }

  // F7828 · rotate
  function make7828(env) {
    return H.capture(function rotate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = this;
      r4 = env;
      r9 = arg1;
      r6 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.cos;
      r3 = r4[5];
      r0 = r3 * r9;
      r7 = Reflect.apply(r7, r8, [r0]);
      r8 = H.globalValue("Math");
      r6 = r8.sin;
      r0 = r3 * r9;
      r8 = Reflect.apply(r6, r8, [r0]);
      r4 = r4[8];
      r13 = -r8;
      r15 = r5.a;
      r12 = r5.b;
      r14 = r5.c;
      r6 = r5.d;
      r9 = r5.e;
      r5 = r5.f;
      r11 = r15 * r7;
      r10 = r14 * r8;
      r11 = r11 + r10;
      r16 = r15 * r13;
      r10 = r14 * r7;
      r10 = r16 + r10;
      r0 = 0;
      r2 = r15 * r0;
      r1 = r14 * r0;
      r1 = r2 + r1;
      r9 = r1 + r9;
      r14 = r12 * r7;
      r8 = r6 * r8;
      r8 = r14 + r8;
      r13 = r12 * r13;
      r7 = r6 * r7;
      r7 = r13 + r7;
      r1 = r12 * r0;
      r0 = r6 * r0;
      r0 = r1 + r0;
      r6 = r0 + r5;
      r5 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r5.a = r11;
      r5.c = r10;
      r5.e = r9;
      r5.b = r8;
      r5.d = r7;
      r5.f = r6;
      r6 = void 0;
      if (!(typeof r4 === "function")) {
        r17 = "Trying to call a non-function";
        r6 = H.invalid(r17);
      }
      r4 = r4.prototype;
      r4 = H.objectOf(r4);
      r10 = r5.a;
      r9 = r5.b;
      r8 = r5.c;
      r7 = r5.d;
      r6 = r5.e;
      r5 = r5.f;
      r4.a = r10;
      r4.b = r9;
      r4.c = r8;
      r4.d = r7;
      r4.e = r6;
      r4.f = r5;
      return r4;
    }, env);
  }

  // F7829 · rotateFromVector
  function make7829(env) {
    return H.capture(function rotateFromVector(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r5 = this;
      r4 = env;
      r6 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.atan2;
      r8 = arg2;
      r7 = arg1;
      r9 = Reflect.apply(r9, r10, [r8, r7]);
      r8 = H.globalValue("Math");
      r7 = r8.cos;
      r3 = r4[5];
      r0 = r3 * r9;
      r7 = Reflect.apply(r7, r8, [r0]);
      r8 = H.globalValue("Math");
      r6 = r8.sin;
      r0 = r3 * r9;
      r8 = Reflect.apply(r6, r8, [r0]);
      r4 = r4[8];
      r13 = -r8;
      r15 = r5.a;
      r12 = r5.b;
      r14 = r5.c;
      r6 = r5.d;
      r9 = r5.e;
      r5 = r5.f;
      r11 = r15 * r7;
      r10 = r14 * r8;
      r11 = r11 + r10;
      r16 = r15 * r13;
      r10 = r14 * r7;
      r10 = r16 + r10;
      r0 = 0;
      r2 = r15 * r0;
      r1 = r14 * r0;
      r1 = r2 + r1;
      r9 = r1 + r9;
      r14 = r12 * r7;
      r8 = r6 * r8;
      r8 = r14 + r8;
      r13 = r12 * r13;
      r7 = r6 * r7;
      r7 = r13 + r7;
      r1 = r12 * r0;
      r0 = r6 * r0;
      r0 = r1 + r0;
      r6 = r0 + r5;
      r5 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r5.a = r11;
      r5.c = r10;
      r5.e = r9;
      r5.b = r8;
      r5.d = r7;
      r5.f = r6;
      r6 = void 0;
      if (!(typeof r4 === "function")) {
        r18 = "Trying to call a non-function";
        r6 = H.invalid(r18);
      }
      r4 = r4.prototype;
      r4 = H.objectOf(r4);
      r10 = r5.a;
      r9 = r5.b;
      r8 = r5.c;
      r7 = r5.d;
      r6 = r5.e;
      r5 = r5.f;
      r4.a = r10;
      r4.b = r9;
      r4.c = r8;
      r4.d = r7;
      r4.e = r6;
      r4.f = r5;
      return r4;
    }, env);
  }

  // F7830 · flipX
  function make7830(env) {
    return H.capture(function flipX() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r11 = this;
      r10 = env;
      r10 = r10[8];
      r16 = r11.a;
      r14 = r11.b;
      r15 = r11.c;
      r12 = r11.d;
      r13 = r11.e;
      r11 = r11.f;
      r3 = -1;
      r8 = r16 * r3;
      r0 = 0;
      r5 = r15 * r0;
      r9 = r16 * r0;
      r2 = 1;
      r6 = r15 * r2;
      r4 = r16 * r0;
      r1 = r15 * r0;
      r1 = r4 + r1;
      r13 = r1 + r13;
      r4 = r14 * r3;
      r1 = r12 * r0;
      r3 = r14 * r0;
      r2 = r12 * r2;
      r7 = r14 * r0;
      r0 = r12 * r0;
      r0 = r7 + r0;
      r12 = r0 + r11;
      r11 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r5 = r8 + r5;
      r11.a = r5;
      r6 = r9 + r6;
      r11.c = r6;
      r11.e = r13;
      r1 = r4 + r1;
      r11.b = r1;
      r2 = r3 + r2;
      r11.d = r2;
      r11.f = r12;
      r12 = void 0;
      if (!(typeof r10 === "function")) {
        r17 = "Trying to call a non-function";
        r12 = H.invalid(r17);
      }
      r10 = r10.prototype;
      r10 = H.objectOf(r10);
      r16 = r11.a;
      r15 = r11.b;
      r14 = r11.c;
      r13 = r11.d;
      r12 = r11.e;
      r11 = r11.f;
      r10.a = r16;
      r10.b = r15;
      r10.c = r14;
      r10.d = r13;
      r10.e = r12;
      r10.f = r11;
      return r10;
    }, env);
  }

  // F7831 · flipY
  function make7831(env) {
    return H.capture(function flipY() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r11 = this;
      r10 = env;
      r10 = r10[8];
      r16 = r11.a;
      r14 = r11.b;
      r15 = r11.c;
      r12 = r11.d;
      r13 = r11.e;
      r11 = r11.f;
      r3 = 1;
      r8 = r16 * r3;
      r0 = 0;
      r5 = r15 * r0;
      r9 = r16 * r0;
      r2 = -1;
      r6 = r15 * r2;
      r4 = r16 * r0;
      r1 = r15 * r0;
      r1 = r4 + r1;
      r13 = r1 + r13;
      r4 = r14 * r3;
      r1 = r12 * r0;
      r3 = r14 * r0;
      r2 = r12 * r2;
      r7 = r14 * r0;
      r0 = r12 * r0;
      r0 = r7 + r0;
      r12 = r0 + r11;
      r11 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r5 = r8 + r5;
      r11.a = r5;
      r6 = r9 + r6;
      r11.c = r6;
      r11.e = r13;
      r1 = r4 + r1;
      r11.b = r1;
      r2 = r3 + r2;
      r11.d = r2;
      r11.f = r12;
      r12 = void 0;
      if (!(typeof r10 === "function")) {
        r17 = "Trying to call a non-function";
        r12 = H.invalid(r17);
      }
      r10 = r10.prototype;
      r10 = H.objectOf(r10);
      r16 = r11.a;
      r15 = r11.b;
      r14 = r11.c;
      r13 = r11.d;
      r12 = r11.e;
      r11 = r11.f;
      r10.a = r16;
      r10.b = r15;
      r10.c = r14;
      r10.d = r13;
      r10.e = r12;
      r10.f = r11;
      return r10;
    }, env);
  }

  // F7832 · skewX
  function make7832(env) {
    return H.capture(function skewX(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r10 = this;
      r13 = env;
      r9 = r13[8];
      r11 = globalThis;
      r12 = H.globalValue("Math");
      r11 = r12.tan;
      r8 = r13[5];
      r13 = arg1;
      r1 = r8 * r13;
      r14 = Reflect.apply(r11, r12, [r1]);
      r16 = r10.a;
      r13 = r10.b;
      r15 = r10.c;
      r11 = r10.d;
      r12 = r10.e;
      r10 = r10.f;
      r1 = 1;
      r6 = r16 * r1;
      r0 = 0;
      r4 = r15 * r0;
      r17 = r16 * r14;
      r2 = r15 * r1;
      r7 = r17 + r2;
      r3 = r16 * r0;
      r2 = r15 * r0;
      r2 = r3 + r2;
      r12 = r2 + r12;
      r3 = r13 * r1;
      r2 = r11 * r0;
      r14 = r13 * r14;
      r1 = r11 * r1;
      r1 = r14 + r1;
      r5 = r13 * r0;
      r0 = r11 * r0;
      r0 = r5 + r0;
      r11 = r0 + r10;
      r10 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r4 = r6 + r4;
      r10.a = r4;
      r10.c = r7;
      r10.e = r12;
      r2 = r3 + r2;
      r10.b = r2;
      r10.d = r1;
      r10.f = r11;
      r11 = void 0;
      if (!(typeof r9 === "function")) {
        r18 = "Trying to call a non-function";
        r11 = H.invalid(r18);
      }
      r9 = r9.prototype;
      r9 = H.objectOf(r9);
      r15 = r10.a;
      r14 = r10.b;
      r13 = r10.c;
      r12 = r10.d;
      r11 = r10.e;
      r10 = r10.f;
      r9.a = r15;
      r9.b = r14;
      r9.c = r13;
      r9.d = r12;
      r9.e = r11;
      r9.f = r10;
      return r9;
    }, env);
  }

  // F7833 · skewY
  function make7833(env) {
    return H.capture(function skewY(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r10 = this;
      r13 = env;
      r9 = r13[8];
      r11 = globalThis;
      r12 = H.globalValue("Math");
      r11 = r12.tan;
      r8 = r13[5];
      r13 = arg1;
      r2 = r8 * r13;
      r14 = Reflect.apply(r11, r12, [r2]);
      r16 = r10.a;
      r13 = r10.b;
      r15 = r10.c;
      r11 = r10.d;
      r12 = r10.e;
      r10 = r10.f;
      r2 = 1;
      r1 = r16 * r2;
      r17 = r15 * r14;
      r7 = r1 + r17;
      r0 = 0;
      r6 = r16 * r0;
      r3 = r15 * r2;
      r4 = r16 * r0;
      r1 = r15 * r0;
      r1 = r4 + r1;
      r12 = r1 + r12;
      r1 = r13 * r2;
      r14 = r11 * r14;
      r4 = r1 + r14;
      r1 = r13 * r0;
      r2 = r11 * r2;
      r5 = r13 * r0;
      r0 = r11 * r0;
      r0 = r5 + r0;
      r11 = r0 + r10;
      r10 = {a: null, c: null, e: null, b: null, d: null, f: null};
      r10.a = r7;
      r3 = r6 + r3;
      r10.c = r3;
      r10.e = r12;
      r10.b = r4;
      r2 = r1 + r2;
      r10.d = r2;
      r10.f = r11;
      r11 = void 0;
      if (!(typeof r9 === "function")) {
        r18 = "Trying to call a non-function";
        r11 = H.invalid(r18);
      }
      r9 = r9.prototype;
      r9 = H.objectOf(r9);
      r15 = r10.a;
      r14 = r10.b;
      r13 = r10.c;
      r12 = r10.d;
      r11 = r10.e;
      r10 = r10.f;
      r9.a = r15;
      r9.b = r14;
      r9.c = r13;
      r9.d = r12;
      r9.e = r11;
      r9.f = r10;
      return r9;
    }, env);
  }

  // F7834 · SVGPoint
  function make7834(env) {
    return H.capture(function SVGPoint(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r2 = arg1;
      if (!(r2)) {
        r0 = 0;
        r1.x = r0;
        r1.y = r0;
      } else {
        r3 = r2.x;
        r2 = r2.y;
        r1.x = r3;
        r1.y = r2;
      }
      return r1;
    }, env);
  }

  // F7835 · matrixTransform
  function make7835(env) {
    return H.capture(function matrixTransform(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = this;
      r2 = arg1;
      r0 = env;
      r0 = r0[9];
      r9 = r2.a;
      r6 = r2.b;
      r7 = r2.c;
      r5 = r2.d;
      r8 = r2.e;
      r3 = r2.f;
      r4 = r1.x;
      r2 = r1.y;
      r1 = {x: null, y: null};
      r9 = r9 * r4;
      r7 = r7 * r2;
      r7 = r9 + r7;
      r7 = r7 + r8;
      r1.x = r7;
      r4 = r6 * r4;
      r2 = r5 * r2;
      r2 = r4 + r2;
      r2 = r2 + r3;
      r1.y = r2;
      r2 = void 0;
      if (!(typeof r0 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r0 = r0.prototype;
      r0 = H.objectOf(r0);
      r2 = r1.x;
      r1 = r1.y;
      r0.x = r2;
      r0.y = r1;
      return r0;
    }, env);
  }

  // F7836 · createSVGPoint
  function make7836(env) {
    return H.capture(function createSVGPoint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[7];
      r2 = void 0;
      if (!(typeof r1 === "function")) {
        r3 = "Trying to call a non-function";
        r2 = H.invalid(r3);
      }
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r0 = 0;
      r1.x = r0;
      r1.y = r0;
      return r1;
    }, env);
  }

  // F7837 · createSVGMatrix
  function make7837(env) {
    return H.capture(function createSVGMatrix() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r2 = r2[6];
      r3 = void 0;
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r0 = 1;
      r2.a = r0;
      r1 = 0;
      r2.b = r1;
      r2.c = r1;
      r2.d = r0;
      r2.e = r1;
      r2.f = r1;
      return r2;
    }, env);
  }

  // F7838 · Shape
  function make7838(env) {
    return H.capture(function Shape(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[10];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const scope = H.scope(env);
      scope[0] = value4;
      H.own(value4, "root", null);
      const fn_refMethod = make21066(scope);
      H.own(value4, "refMethod", fn_refMethod);
      const fn_setNativeProps = make21067(scope);
      H.own(value4, "setNativeProps", fn_setNativeProps);
      const fn_getBBox = make21068(scope);
      H.own(value4, "getBBox", fn_getBBox);
      const fn_getCTM = make21069(scope);
      H.own(value4, "getCTM", fn_getCTM);
      const fn_getScreenCTM = make21070(scope);
      H.own(value4, "getScreenCTM", fn_getScreenCTM);
      const fn_isPointInFill = make21071(scope);
      H.own(value4, "isPointInFill", fn_isPointInFill);
      const fn_isPointInStroke = make21072(scope);
      H.own(value4, "isPointInStroke", fn_isPointInStroke);
      const fn_getTotalLength = make21073(scope);
      H.own(value4, "getTotalLength", fn_getTotalLength);
      const fn_getPointAtLength = make21074(scope);
      H.own(value4, "getPointAtLength", fn_getPointAtLength);
      const value5 = env[2];
      const get_default = value5.default;
      get_default(value4);
      return value4;
    }, env);
  }

  // F7839 · getNativeScrollRef
  function make7839(env) {
    return H.capture(function getNativeScrollRef() {
      "use strict";
      return this.root;
    }, env);
  }

  // F21066 · refMethod
  function make21066(env) {
    return H.capture(function refMethod(arg1) {
      "use strict";
      const value = env[0];
      value.root = arg1;
      return void 0;
    }, env);
  }

  // F21067 · setNativeProps
  function make21067(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r7 = r6;
            r2 = void 0;
            r4 = env.p;
            r8 = H.keys(r7); r0 = 0; r1 = r8 && r8.length;
            if (r8 === void 0) { block = 91; continue; }
          case 19:
            r5 = r8[r0++];
            if (r5 === void 0) { block = 91; continue; }
            r10 = r5;
            r11 = r4[0];
            r9 = r4[1];
            r9 = r9[5];
            r9 = Reflect.apply(r11, r2, [r9]);
            r11 = r9.BrushProperties;
            r9 = r11.includes;
            r9 = Reflect.apply(r9, r11, [r10]);
            if (!r9) { block = 19; continue; }
            r9 = r4[3];
            r11 = r9.default;
            r9 = r6[r10];
            r9 = Reflect.apply(r11, r2, [r9]);
            r6[r10] = r9;
            block = 19; continue;
          case 91:
            r4 = env;
            r4 = r4[0];
            r5 = r4.root;
            r3 = null;
            if (r5 == r3) { block = 121; continue; }
            r4 = r5.setNativeProps;
            r4 = Reflect.apply(r4, r5, [r6]);
          case 121:
            return r2;
        }
      }
    }, env);
  }

  // F21068 · getBBox
  function make21068(env) {
    return H.capture(function getBBox(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      if (!(r2)) {
        r2 = {};
      }
      r9 = r2.fill;
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = true;
      }
      r8 = r2.stroke;
      if (!(!(r8 === r0))) {
        r8 = true;
      }
      r7 = r2.markers;
      if (!(!(r7 === r0))) {
        r7 = true;
      }
      r6 = r2.clipped;
      if (!(!(r6 === r0))) {
        r6 = true;
      }
      r3 = env;
      r2 = env.p;
      r4 = r2[4];
      r4 = r4.findNodeHandle;
      r3 = r3[0];
      r3 = r3.root;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = null;
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[6];
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.default;
      r3 = r4.getBBox;
      r2 = {fill: null, stroke: null, markers: null, clipped: null};
      r2.fill = r9;
      r2.stroke = r8;
      r2.markers = r7;
      r2.clipped = r6;
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      return r2;
    }, env);
  }

  // F21069 · getCTM
  function make21069(env) {
    return H.capture(function getCTM() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env.p;
      r5 = r4[4];
      r6 = r5.findNodeHandle;
      r5 = env;
      r5 = r5[0];
      r5 = r5.root;
      r2 = void 0;
      r7 = Reflect.apply(r6, r2, [r5]);
      r3 = null;
      if (!(!(r7 == r3))) {
        r7 = null;
      }
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[6];
      r5 = Reflect.apply(r6, r2, [r5]);
      r6 = r5.default;
      r4 = r4[6];
      r5 = r6.getCTM;
      r5 = Reflect.apply(r5, r6, [r7]);
      r6 = void 0;
      if (!(typeof r4 === "function")) {
        r11 = "Trying to call a non-function";
        r6 = H.invalid(r11);
      }
      r4 = r4.prototype;
      r4 = H.objectOf(r4);
      if (!(r5)) {
        r0 = 1;
        r4.a = r0;
        r1 = 0;
        r4.b = r1;
        r4.c = r1;
        r4.d = r0;
        r4.e = r1;
        r4.f = r1;
      } else {
        r10 = r5.a;
        r9 = r5.b;
        r8 = r5.c;
        r7 = r5.d;
        r6 = r5.e;
        r5 = r5.f;
        r4.a = r10;
        r4.b = r9;
        r4.c = r8;
        r4.d = r7;
        r4.e = r6;
        r4.f = r5;
      }
      return r4;
    }, env);
  }

  // F21070 · getScreenCTM
  function make21070(env) {
    return H.capture(function getScreenCTM() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env.p;
      r5 = r4[4];
      r6 = r5.findNodeHandle;
      r5 = env;
      r5 = r5[0];
      r5 = r5.root;
      r2 = void 0;
      r7 = Reflect.apply(r6, r2, [r5]);
      r3 = null;
      if (!(!(r7 == r3))) {
        r7 = null;
      }
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[6];
      r5 = Reflect.apply(r6, r2, [r5]);
      r6 = r5.default;
      r4 = r4[6];
      r5 = r6.getScreenCTM;
      r5 = Reflect.apply(r5, r6, [r7]);
      r6 = void 0;
      if (!(typeof r4 === "function")) {
        r11 = "Trying to call a non-function";
        r6 = H.invalid(r11);
      }
      r4 = r4.prototype;
      r4 = H.objectOf(r4);
      if (!(r5)) {
        r0 = 1;
        r4.a = r0;
        r1 = 0;
        r4.b = r1;
        r4.c = r1;
        r4.d = r0;
        r4.e = r1;
        r4.f = r1;
      } else {
        r10 = r5.a;
        r9 = r5.b;
        r8 = r5.c;
        r7 = r5.d;
        r6 = r5.e;
        r5 = r5.f;
        r4.a = r10;
        r4.b = r9;
        r4.c = r8;
        r4.d = r7;
        r4.e = r6;
        r4.f = r5;
      }
      return r4;
    }, env);
  }

  // F21071 · isPointInFill
  function make21071(env) {
    return H.capture(function isPointInFill(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r3 = r2[4];
      r4 = r3.findNodeHandle;
      r3 = env;
      r3 = r3[0];
      r3 = r3.root;
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = null;
      }
      r4 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[6];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.default;
      r2 = r3.isPointInFill;
      r2 = Reflect.apply(r2, r3, [r5, r4]);
      return r2;
    }, env);
  }

  // F21072 · isPointInStroke
  function make21072(env) {
    return H.capture(function isPointInStroke(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r3 = r2[4];
      r4 = r3.findNodeHandle;
      r3 = env;
      r3 = r3[0];
      r3 = r3.root;
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = null;
      }
      r4 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[6];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.default;
      r2 = r3.isPointInStroke;
      r2 = Reflect.apply(r2, r3, [r5, r4]);
      return r2;
    }, env);
  }

  // F21073 · getTotalLength
  function make21073(env) {
    return H.capture(function getTotalLength() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r3 = r2[4];
      r4 = r3.findNodeHandle;
      r3 = env;
      r3 = r3[0];
      r3 = r3.root;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = null;
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[6];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.default;
      r2 = r3.getTotalLength;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r2;
    }, env);
  }

  // F21074 · getPointAtLength
  function make21074(env) {
    return H.capture(function getPointAtLength(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env.p;
      r4 = r3[4];
      r5 = r4.findNodeHandle;
      r4 = env;
      r4 = r4[0];
      r4 = r4.root;
      r1 = void 0;
      r7 = Reflect.apply(r5, r1, [r4]);
      r2 = null;
      if (!(!(r7 == r2))) {
        r7 = null;
      }
      r8 = arg1;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[6];
      r4 = Reflect.apply(r5, r1, [r4]);
      r6 = r4.default;
      r3 = r3[7];
      r5 = r6.getPointAtLength;
      r4 = {length: null};
      r4.length = r8;
      r4 = Reflect.apply(r5, r6, [r7, r4]);
      r5 = void 0;
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r5 = H.invalid(r10);
      }
      r3 = r3.prototype;
      r3 = H.objectOf(r3);
      if (!(r4)) {
        r0 = 0;
        r3.x = r0;
        r3.y = r0;
      } else {
        r5 = r4.x;
        r4 = r4.y;
        r3.x = r5;
        r3.y = r4;
      }
      return r3;
    }, env);
  }

  return make1003(void 0);
};
