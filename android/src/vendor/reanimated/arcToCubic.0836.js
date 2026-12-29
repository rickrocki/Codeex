// Metro 836 · arcToCubic
module.exports = function(H) {
  // F837
  function make837(env) {
    return H.capture(function module836(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NUMBER_PATTERN = void 0;
      exports.PATH_COMMAND_LENGTHS = void 0;
      exports.SEGMENT_PATTERN = void 0;
      exports.arcToCubic = make7194(void 0);
      exports.lineToCubic = make7192(void 0);
      exports.quadraticToCubic = make7193(void 0);
      exports.reflectControlPoint = make7191(void 0);
      const value2 = {a: 7, c: 6, h: 1, l: 2, m: 2, q: 4, s: 4, t: 2, v: 1, z: 0};
      exports.PATH_COMMAND_LENGTHS = value2;
      const value3 = new RegExp("([achlmqstvz])([^achlmqstvz]*)", "gi");
      exports.SEGMENT_PATTERN = value3;
      const value4 = new RegExp("-?[0-9]*\\.?[0-9]+(?:e[-+]?\\d+)?", "gi");
      exports.NUMBER_PATTERN = value4;
      return void 0;
    }, env);
  }

  // F7191 · reflectControlPoint
  function make7191(env) {
    return H.capture(function reflectControlPoint(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = 2 * arg1;
      const value2 = value - arg3;
      const value3 = [];
      value3[0] = value2;
      const value4 = 2 * arg2;
      const value5 = value4 - arg4;
      value3[1] = value5;
      return value3;
    }, env);
  }

  // F7192 · lineToCubic
  function make7192(env) {
    return H.capture(function lineToCubic(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = arg3 - arg1;
      const value2 = value / 3;
      const value3 = arg1 + value2;
      const value4 = [];
      value4[0] = value3;
      const value5 = arg4 - arg2;
      const value6 = value5 / 3;
      const value7 = arg2 + value6;
      value4[1] = value7;
      const value8 = arg3 - arg1;
      const value9 = 2 * value8;
      const value10 = value9 / 3;
      const value11 = arg1 + value10;
      value4[2] = value11;
      const value12 = arg4 - arg2;
      const value13 = 2 * value12;
      const value14 = value13 / 3;
      const value15 = arg2 + value14;
      value4[3] = value15;
      value4[4] = arg3;
      value4[5] = arg4;
      return value4;
    }, env);
  }

  // F7193 · quadraticToCubic
  function make7193(env) {
    return H.capture(function quadraticToCubic(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      const value = arg3 - arg1;
      const get_6666666666666666 = 0.6666666666666666;
      const value2 = get_6666666666666666 * value;
      const value3 = arg1 + value2;
      const value4 = arg4 - arg2;
      const value5 = get_6666666666666666 * value4;
      const value6 = arg2 + value5;
      const value7 = arg3 - arg5;
      const value8 = get_6666666666666666 * value7;
      const value9 = arg5 + value8;
      const value10 = arg4 - arg6;
      const value11 = get_6666666666666666 * value10;
      const value12 = arg6 + value11;
      const value13 = [];
      value13[0] = value3;
      value13[1] = value6;
      value13[2] = value9;
      value13[3] = value12;
      value13[4] = arg5;
      value13[5] = arg6;
      return value13;
    }, env);
  }

  // F7194 · arcToCubic
  function make7194(env) {
    return H.capture(function arcToCubic(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = arg1;
            r20 = arg2;
            r19 = arg8;
            r17 = arg9;
            if (!(r21 === r19)) { block = 23; continue; }
            if (r20 === r17) { block = 1627; continue; }
          case 23:
            r23 = arg3;
            r24 = arg4;
            r27 = globalThis;
            r22 = H.globalValue("Math");
            r18 = r22.abs;
            r18 = Reflect.apply(r18, r22, [r23]);
            r23 = H.globalValue("Math");
            r22 = r23.abs;
            r28 = Reflect.apply(r22, r23, [r24]);
            r4 = 0;
            if (r18 === r4) { block = 1527; continue; }
            if (r28 === r4) { block = 1527; continue; }
            r22 = arg6;
            r1 = 0;
            if (r22 === r4) { block = 91; continue; }
            r1 = 1;
          case 91:
            r22 = arg7;
            r6 = 0;
            if (r22 === r4) { block = 103; continue; }
            r6 = 1;
          case 103:
            r22 = arg5;
            r3 = 360;
            r3 = r22 % r3;
            r22 = H.globalValue("Math");
            r22 = r22.PI;
            r9 = r3 * r22;
            r3 = 180;
            r3 = r9 / r3;
            r23 = H.globalValue("Math");
            r22 = r23.sin;
            r26 = Reflect.apply(r22, r23, [r3]);
            r23 = H.globalValue("Math");
            r22 = r23.cos;
            r25 = Reflect.apply(r22, r23, [r3]);
            r22 = r21 - r19;
            r22 = r25 * r22;
            r9 = 2;
            r5 = r22 / r9;
            r22 = r20 - r17;
            r22 = r26 * r22;
            r3 = r22 / r9;
            r0 = r5 + r3;
            r23 = -r26;
            r22 = r21 - r19;
            r22 = r23 * r22;
            r5 = r22 / r9;
            r22 = r20 - r17;
            r22 = r25 * r22;
            r3 = r22 / r9;
            r3 = r5 + r3;
            r7 = r0 * r0;
            r10 = r3 * r3;
            r22 = r18 * r18;
            r11 = r7 / r22;
            r22 = r28 * r28;
            r5 = r10 / r22;
            r5 = r11 + r5;
            r11 = 1;
            r24 = r28;
            r23 = r18;
            if (!(r11 < r5)) { block = 301; continue; }
            r29 = H.globalValue("Math");
            r22 = r29.sqrt;
            r22 = Reflect.apply(r22, r29, [r5]);
            r23 = r18 * r22;
            r24 = r28 * r22;
          case 301:
            r22 = r23 * r23;
            r18 = r24 * r24;
            r5 = r11;
            if (!(r1 === r6)) { block = 322; continue; }
            r5 = -1;
          case 322:
            r29 = H.globalValue("Math");
            r28 = r29.max;
            r30 = r22 * r18;
            r1 = r22 * r10;
            r2 = r30 - r1;
            r1 = r18 * r7;
            r1 = r2 - r1;
            r28 = Reflect.apply(r28, r29, [r4, r1]);
            r10 = r22 * r10;
            r7 = r18 * r7;
            r22 = H.globalValue("Math");
            r18 = r22.sqrt;
            r7 = r10 + r7;
            r7 = r28 / r7;
            r18 = Reflect.apply(r18, r22, [r7]);
            r7 = r5 * r18;
            r5 = r23 * r3;
            r5 = r5 / r24;
            r1 = r7 * r5;
            r5 = r24 * r0;
            r5 = -r5;
            r5 = r5 / r23;
            r5 = r7 * r5;
            r2 = r25 * r1;
            r7 = r26 * r5;
            r18 = r21 + r19;
            r10 = r18 / r9;
            r7 = r2 - r7;
            r10 = r7 + r10;
            r8 = r26 * r1;
            r7 = r25 * r5;
            r18 = r20 + r17;
            r2 = r18 / r9;
            r7 = r8 + r7;
            r7 = r7 + r2;
            r2 = r0 - r1;
            r13 = r2 / r23;
            r2 = r3 - r5;
            r8 = r2 / r24;
            r0 = -r0;
            r0 = r0 - r1;
            r2 = r0 / r23;
            r3 = -r3;
            r3 = r3 - r5;
            r1 = r3 / r24;
            r22 = H.globalValue("Math");
            r18 = r22.sqrt;
            r22 = Reflect.apply(r18, r22, [r11]);
            r28 = H.globalValue("Math");
            r18 = r28.sqrt;
            r5 = r8 * r8;
            r3 = r13 * r13;
            r3 = r3 + r5;
            r18 = Reflect.apply(r18, r28, [r3]);
            r32 = r22 * r18;
            r0 = r4 * r13;
            r5 = r11 * r8;
            r0 = r5 - r0;
            r5 = r11;
            if (!(r0 < r4)) { block = 584; continue; }
            r5 = -1;
          case 584:
            r12 = r11 * r13;
            r0 = r4 * r8;
            r0 = r12 + r0;
            r28 = H.globalValue("Math");
            r22 = r28.acos;
            r30 = H.globalValue("Math");
            r29 = r30.max;
            r31 = H.globalValue("Math");
            r18 = r31.min;
            r0 = r0 / r32;
            r18 = Reflect.apply(r18, r31, [r11, r0]);
            r0 = -1;
            r18 = Reflect.apply(r29, r30, [r0, r18]);
            r18 = Reflect.apply(r22, r28, [r18]);
            r5 = r5 * r18;
            r22 = H.globalValue("Math");
            r18 = r22.sqrt;
            r22 = Reflect.apply(r18, r22, [r3]);
            r28 = H.globalValue("Math");
            r18 = r28.sqrt;
            r12 = r1 * r1;
            r3 = r2 * r2;
            r3 = r3 + r12;
            r18 = Reflect.apply(r18, r28, [r3]);
            r32 = r22 * r18;
            r12 = r8 * r2;
            r3 = r13 * r1;
            r12 = r3 - r12;
            r3 = r11;
            if (!(r12 < r4)) { block = 733; continue; }
            r3 = r0;
          case 733:
            r2 = r13 * r2;
            r1 = r8 * r1;
            r1 = r2 + r1;
            r28 = H.globalValue("Math");
            r22 = r28.acos;
            r30 = H.globalValue("Math");
            r29 = r30.max;
            r31 = H.globalValue("Math");
            r18 = r31.min;
            r1 = r1 / r32;
            r18 = Reflect.apply(r18, r31, [r11, r1]);
            r18 = Reflect.apply(r29, r30, [r0, r18]);
            r18 = Reflect.apply(r22, r28, [r18]);
            r1 = r3 * r18;
            r0 = r1;
            if (!(r6 === r4)) { block = 838; continue; }
            r0 = r1;
            if (!(r4 < r0)) { block = 838; continue; }
            r18 = H.globalValue("Math");
            r18 = r18.PI;
            r3 = r9 * r18;
            r0 = r1 - r3;
          case 838:
            r3 = r0;
            if (!(r6 === r11)) { block = 872; continue; }
            r3 = r0;
            if (!(r3 < r4)) { block = 872; continue; }
            r18 = H.globalValue("Math");
            r18 = r18.PI;
            r6 = r9 * r18;
            r3 = r0 + r6;
          case 872:
            r22 = H.globalValue("Math");
            r18 = r22.ceil;
            r29 = H.globalValue("Math");
            r28 = r29.abs;
            r28 = Reflect.apply(r28, r29, [r3]);
            r29 = H.globalValue("Math");
            r29 = r29.PI;
            r9 = r29 / r9;
            r9 = r28 / r9;
            r22 = Reflect.apply(r18, r22, [r9]);
            r9 = r3 / r22;
            r28 = H.globalValue("Math");
            r18 = r28.tan;
            r3 = 4;
            r3 = r9 / r3;
            r18 = Reflect.apply(r18, r28, [r3]);
            r3 = 1.3333333333333333;
            r3 = r3 * r18;
            r18 = [];
            r14 = r4 < r22;
            r15 = void 0;
            r4 = 0;
            if (!r14) { block = 1525; continue; }
          case 985:
            r6 = r4 * r9;
            r1 = r5 + r6;
            r6 = r4 + r11;
            r0 = r6 * r9;
            r0 = r5 + r0;
            r29 = H.globalValue("Math");
            r28 = r29.cos;
            r31 = Reflect.apply(r28, r29, [r1]);
            r29 = H.globalValue("Math");
            r28 = r29.sin;
            r30 = Reflect.apply(r28, r29, [r1]);
            r29 = H.globalValue("Math");
            r28 = r29.cos;
            r29 = Reflect.apply(r28, r29, [r0]);
            r32 = H.globalValue("Math");
            r28 = r32.sin;
            r28 = Reflect.apply(r28, r32, [r0]);
            r0 = r3 * r30;
            r0 = r31 - r0;
            r1 = r3 * r31;
            r31 = r30 + r1;
            r1 = r3 * r28;
            r30 = r29 + r1;
            r1 = r3 * r29;
            r1 = r28 - r1;
            r2 = r25 * r0;
            r2 = r2 * r23;
            r8 = r26 * r31;
            r8 = r8 * r24;
            r33 = [];
            r2 = r10 + r2;
            r2 = r2 - r8;
            r33[0] = r2;
            r0 = r26 * r0;
            r0 = r0 * r23;
            r2 = r25 * r31;
            r2 = r2 * r24;
            r0 = r7 + r0;
            r0 = r0 + r2;
            r33[1] = r0;
            r32 = r33;
            r31 = H.begin(r32);
            r33 = r32;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r34 = r31;
            r14 = r34 === r15;
            r35 = void 0;
            if (r14) { block = 1193; continue; }
            r35 = r33;
          case 1193:
            r34 = void 0;
            if (r14) { block = 1223; continue; }
            step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
            r33 = r31;
            r16 = r33 === r15;
            r34 = void 0;
            r14 = r16;
            if (r16) { block = 1223; continue; }
            r34 = r32;
            r14 = r16;
          case 1223:
            if (r14) { block = 1229; continue; }
            H.close(r31, false);
          case 1229:
            r0 = r25 * r30;
            r0 = r0 * r23;
            r2 = r26 * r1;
            r2 = r2 * r24;
            r32 = [];
            r0 = r10 + r0;
            r0 = r0 - r2;
            r32[0] = r0;
            r0 = r26 * r30;
            r0 = r0 * r23;
            r1 = r25 * r1;
            r1 = r1 * r24;
            r0 = r7 + r0;
            r0 = r0 + r1;
            r32[1] = r0;
            r31 = r32;
            r30 = H.begin(r31);
            r32 = r31;
            step = H.next(r30); if (step) { r32 = step.value; } else { r30 = r32 = void 0; };
            r33 = r30;
            r14 = r33 === r15;
            r33 = void 0;
            if (r14) { block = 1317; continue; }
            r33 = r32;
          case 1317:
            r32 = void 0;
            if (r14) { block = 1347; continue; }
            step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
            r36 = r30;
            r16 = r36 === r15;
            r32 = void 0;
            r14 = r16;
            if (r16) { block = 1347; continue; }
            r32 = r31;
            r14 = r16;
          case 1347:
            if (r14) { block = 1353; continue; }
            H.close(r30, false);
          case 1353:
            r30 = r25 * r29;
            r30 = r30 * r23;
            r0 = r10 + r30;
            r30 = r26 * r28;
            r30 = r30 * r24;
            r0 = r0 - r30;
            r30 = [];
            r30[0] = r0;
            r29 = r26 * r29;
            r29 = r29 * r23;
            r0 = r7 + r29;
            r28 = r25 * r28;
            r28 = r28 * r24;
            r0 = r0 + r28;
            r30[1] = r0;
            r29 = r30;
            r28 = H.begin(r29);
            r30 = r29;
            step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
            r31 = r28;
            r14 = r31 === r15;
            r31 = void 0;
            if (r14) { block = 1441; continue; }
            r31 = r30;
          case 1441:
            r30 = void 0;
            if (r14) { block = 1471; continue; }
            step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
            r36 = r28;
            r16 = r36 === r15;
            r30 = void 0;
            r14 = r16;
            if (r16) { block = 1471; continue; }
            r30 = r29;
            r14 = r16;
          case 1471:
            if (r14) { block = 1477; continue; }
            H.close(r28, false);
          case 1477:
            r29 = r18.push;
            r28 = [];
            r28[0] = r35;
            r28[1] = r34;
            r28[2] = r33;
            r28[3] = r32;
            r28[4] = r31;
            r28[5] = r30;
            r28 = Reflect.apply(r29, r18, [r28]);
            r4 = r6;
            if (r4 < r22) { block = 985; continue; }
          case 1525:
            return r18;
          case 1527:
            r18 = r19 - r21;
            r3 = 3;
            r4 = r18 / r3;
            r22 = r21 + r4;
            r18 = [];
            r18[0] = r22;
            r22 = r17 - r20;
            r4 = r22 / r3;
            r22 = r20 + r4;
            r18[1] = r22;
            r22 = r19 - r21;
            r4 = 2;
            r9 = r4 * r22;
            r9 = r9 / r3;
            r21 = r21 + r9;
            r18[2] = r21;
            r21 = r17 - r20;
            r4 = r4 * r21;
            r4 = r4 / r3;
            r20 = r20 + r4;
            r18[3] = r20;
            r18[4] = r19;
            r18[5] = r17;
            r17 = [];
            r17[0] = r18;
            return r17;
          case 1627:
            r17 = [];
            return r17;
        }
      }
    }, env);
  }

  return make837(void 0);
};
