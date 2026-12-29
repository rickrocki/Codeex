// Metro 905 · withReanimatedTimer
module.exports = function(H) {
  // F906
  function make906(env) {
    return H.capture(function module905(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = H.scope(env);
      r3 = global;
      r2[0] = r3;
      r4 = metroRequire;
      r2[1] = r4;
      r3 = exports;
      r5 = dependencies;
      r2[2] = r5;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r9, r10, [r3, r8, r7]);
      r1 = void 0;
      r3.advanceAnimationByFrame = r1;
      r3.advanceAnimationByTime = r1;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = {enumerable: true, get: null};
      r7 = make7393(r2);
      r8.get = r7;
      r7 = "cloneWorklet";
      r7 = Reflect.apply(r9, r10, [r3, r7, r8]);
      r3.getAnimatedStyle = r1;
      r3.setUpTests = r1;
      r3.withReanimatedTimer = r1;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = {enumerable: true, get: null};
      r7 = make7394(r2);
      r8.get = r7;
      r7 = "worklet";
      r7 = Reflect.apply(r9, r10, [r3, r7, r8]);
      r8 = {fps: 60};
      r2[3] = r8;
      r7 = make7395(r1);
      r2[4] = r7;
      r7 = make7396(r1);
      r2[5] = r7;
      r7 = make7397(r1);
      r2[6] = r7;
      r7 = make7398(r2);
      r2[7] = r7;
      r7 = make7399(r2);
      r2[8] = r7;
      r7 = make7400(r2);
      r2[9] = r7;
      r7 = make7401(r2);
      r2[10] = r7;
      r7 = make7402(r2);
      r2[11] = r7;
      r7 = make7403(r2);
      r2[12] = r7;
      r7 = H.globalValue("Math");
      r6 = r7.round;
      r8 = r8.fps;
      r0 = 1000;
      r0 = r0 / r8;
      r6 = Reflect.apply(r6, r7, [r0]);
      r2[13] = r6;
      r6 = make7404(r1);
      r2[14] = r6;
      r6 = make7405(r1);
      r2[15] = r6;
      r6 = make7406(r2);
      r3.withReanimatedTimer = r6;
      r6 = make7407(r2);
      r3.advanceAnimationByTime = r6;
      r6 = make7408(r2);
      r3.advanceAnimationByFrame = r6;
      r5 = r5[1];
      r5 = Reflect.apply(r4, r1, [r5]);
      r5 = r5.IS_JEST;
      if (!(r5)) {
        r4 = make7409(r1);
      }
      r2[16] = r4;
      r4 = make7410(r2);
      r3.setUpTests = r4;
      r2 = make7411(r2);
      r3.getAnimatedStyle = r2;
      return r1;
    }, env);
  }

  // F7393 · get
  function make7393(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.cloneWorklet;
    }, env);
  }

  // F7394 · get
  function make7394(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.worklet;
    }, env);
  }

  // F7395 · isEmpty
  function make7395(env) {
    return H.capture(function isEmpty(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r1 = !r5;
      if (r5) {
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.keys;
        r3 = Reflect.apply(r3, r4, [r5]);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 === r0;
      }
      return r1;
    }, env);
  }

  // F7396 · getStylesFromObject
  function make7396(env) {
    return H.capture(function getStylesFromObject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r0 = void 0;
      if (!(r5 === r0)) {
        r1 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.fromEntries;
        r4 = H.globalValue("Object");
        r1 = r4.entries;
        r5 = Reflect.apply(r1, r4, [r5]);
        r4 = r5.map;
        r1 = make20991(r0);
        r1 = Reflect.apply(r4, r5, [r1]);
        r1 = Reflect.apply(r2, r3, [r1]);
      } else {
        r1 = {};
      }
      return r1;
    }, env);
  }

  // F7397 · getCurrentProps
  function make7397(env) {
    return H.capture(function getCurrentProps(arg1) {
      "use strict";
    }, env);
  }

  // F7398 · getCurrentStyle
  function make7398(env) {
    return H.capture(function getCurrentStyle(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(null);
              r2 = arg1;
              r7 = void 0;
              r8 = void 0;
              r0 = r2.props;
              r5 = r0.style;
              r0 = {};
              r1[0] = r0;
              r3 = globalThis;
              r4 = H.globalValue("Array");
              r0 = r4.isArray;
              r0 = Reflect.apply(r0, r4, [r5]);
              if (!r0) { block = 65; continue; }
              r4 = r5.forEach;
              r0 = make20992(r1);
              r0 = Reflect.apply(r4, r5, [r0]);
            case 65:
              handler = -1;
              r0 = r2.props;
              r0 = r0.jestInlineStyle;
              r2 = r2.props;
              r4 = r2.jestAnimatedStyle;
              r2 = null;
              r5 = r4 == r2;
              r2 = void 0;
              if (r5) { block = 103; continue; }
              r2 = r4.value;
            case 103:
              handler = -1;
              r6 = env;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r3 = Reflect.apply(r3, r4, [r0]);
              if (r3) { block = 184; continue; }
              r3 = r6[5];
              r4 = 0;
              r5 = Reflect.apply(r3, r4, [r0]);
              r3 = r6[4];
              r3 = Reflect.apply(r3, r4, [r2]);
              r4 = {};
              if (r3) { block = 165; continue; }
              r13 = r4;
              r12 = r2;
              r3 = H.spread(r13, r12);
              r3 = r4;
              block = 178; continue;
            case 165:
              handler = -1;
              r13 = r4;
              r12 = r5;
              r5 = H.spread(r13, r12);
              r3 = r4;
            case 178:
              handler = -1;
              r1[0] = r3;
              return r3;
            case 184:
              handler = -1;
              r5 = r0;
              r3 = H.begin(r5);
              r4 = 0;
              r0 = "jestAnimatedValues";
            case 196:
              handler = -1;
              r9 = r5;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r7) { block = 276; continue; }
              handler = 269;
              r8 = r9;
              if (!r9) { block = 267; continue; }
              r9 = r8;
              r9 = r0 in r9;
              if (r9) { block = 267; continue; }
              r10 = r6[5];
              r9 = r8;
              r10 = Reflect.apply(r10, r4, [r9]);
              r9 = {};
              r12 = r1[0];
              r13 = r9;
              r11 = H.spread(r13, r12);
              r13 = r9;
              r12 = r10;
              r10 = H.spread(r13, r12);
              r1[0] = r9;
              block = 196; continue;
            case 267:
              handler = 269;
              block = 196; continue;
            case 269:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 276:
              handler = -1;
              r0 = {};
              r12 = r1[0];
              r13 = r0;
              r3 = H.spread(r13, r12);
              r13 = r0;
              r12 = r2;
              r2 = H.spread(r13, r12);
              r1[0] = r0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F7399 · checkEqual
  function make7399(env) {
    return H.capture(function checkEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r6 = arg2;
            r5 = globalThis;
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r9 = Reflect.apply(r9, r10, [r6]);
            if (r9) { block = 118; continue; }
            if (!(typeof r7 === "object")) { block = 41; continue; }
            if (r7) { block = 47; continue; }
          case 41:
            r4 = r7 === r6;
            return r4;
          case 47:
            if (!(typeof r6 === "object")) { block = 114; continue; }
            if (!r6) { block = 114; continue; }
            r10 = r6;
            r0 = 0;
            r11 = H.keys(r10); r2 = 0; r3 = r11 && r11.length;
            if (r11 === void 0) { block = 211; continue; }
          case 74:
            r9 = r11[r2++];
            if (r9 === void 0) { block = 211; continue; }
            r12 = r9;
            r14 = r8[8];
            r13 = r7[r12];
            r12 = r6[r12];
            r4 = Reflect.apply(r14, r0, [r13, r12]);
            if (r4) { block = 74; continue; }
            r4 = false;
            return r4;
          case 114:
            r4 = false;
            return r4;
          case 118:
            r9 = H.globalValue("Array");
            r5 = r9.isArray;
            r5 = Reflect.apply(r5, r9, [r7]);
            if (!r5) { block = 215; continue; }
            r9 = r6.length;
            r5 = r7.length;
            if (!(r9 === r5)) { block = 215; continue; }
            r5 = r7.length;
            r2 = 0;
            r4 = r2 < r5;
            r3 = 1;
            r0 = 0;
            if (!r4) { block = 211; continue; }
          case 170:
            r10 = r8[8];
            r9 = r7[r0];
            r5 = r6[r0];
            r4 = Reflect.apply(r10, r2, [r9, r5]);
            r1 = r0;
            if (r4) { block = 198; continue; }
            r4 = false;
            return r4;
          case 198:
            r0 = r1 + r3;
            r5 = r7.length;
            if (r0 < r5) { block = 170; continue; }
          case 211:
            r4 = true;
            return r4;
          case 215:
            r4 = false;
            return r4;
        }
      }
    }, env);
  }

  // F7400 · findStyleDiff
  function make7400(env) {
    return H.capture(function findStyleDiff(arg1, arg2, arg3) {
      "use strict";
    }, env);
  }

  // F7401 · compareAndFormatDifferences
  function make7401(env) {
    return H.capture(function compareAndFormatDifferences(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arguments[2];
            r16 = void 0;
            if (!(r19 === r16)) { block = 11; continue; }
            r19 = false;
          case 11:
            r26 = env;
            r18 = H.scope(null);
            r18[0] = r16;
            r18[1] = r16;
            r18[2] = r16;
            r17 = r26[9];
            if (typeof r17 === "function") { block = 54; continue; }
            r42 = "Trying to call a non-function";
            r17 = H.invalid(r42);
          case 54:
            r23 = arg1;
            r21 = arg2;
            r20 = [];
            r24 = r21;
            r2 = 0;
            r3 = 1;
            r17 = globalThis;
            r13 = true;
            r15 = true;
            r25 = H.keys(r24); r6 = 0; r7 = r25 && r25.length;
            if (r25 === void 0) { block = 886; continue; }
          case 89:
            r14 = r13;
            r15 = r14;
            r22 = r25[r6++];
            if (r22 === void 0) { block = 886; continue; }
            r29 = r22;
            r30 = r26[8];
            r28 = r23[r29];
            r27 = r21[r29];
            if (typeof r30 === "function") { block = 140; continue; }
            r42 = "Trying to call a non-function";
            r30 = H.invalid(r42);
          case 140:
            r31 = H.globalValue("Array");
            r30 = r31.isArray;
            r30 = Reflect.apply(r30, r31, [r27]);
            if (r30) { block = 491; continue; }
            if (!(typeof r28 === "object")) { block = 173; continue; }
            if (r28) { block = 182; continue; }
          case 173:
            r12 = r28 === r27;
            block = 830; continue;
          case 182:
            r12 = false;
            if (!(typeof r27 === "object")) { block = 830; continue; }
            r12 = false;
            if (!r27) { block = 830; continue; }
            r31 = r27;
            r12 = true;
            r32 = H.keys(r31); r5 = 0; r4 = r32 && r32.length;
            if (r32 === void 0) { block = 830; continue; }
          case 216:
            r12 = true;
            r30 = r32[r5++];
            if (r30 === void 0) { block = 830; continue; }
            r33 = r30;
            r35 = r26[8];
            r34 = r28[r33];
            r33 = r27[r33];
            if (typeof r35 === "function") { block = 263; continue; }
            r42 = "Trying to call a non-function";
            r35 = H.invalid(r42);
          case 263:
            r36 = H.globalValue("Array");
            r35 = r36.isArray;
            r35 = Reflect.apply(r35, r36, [r33]);
            if (r35) { block = 378; continue; }
            if (!(typeof r34 === "object")) { block = 293; continue; }
            if (r34) { block = 302; continue; }
          case 293:
            r8 = r34 === r33;
            block = 478; continue;
          case 302:
            r8 = false;
            if (!(typeof r33 === "object")) { block = 478; continue; }
            r8 = false;
            if (!r33) { block = 478; continue; }
            r36 = r33;
            r8 = true;
            r37 = H.keys(r36); r1 = 0; r0 = r37 && r37.length;
            if (r37 === void 0) { block = 478; continue; }
          case 336:
            r8 = true;
            r35 = r37[r1++];
            if (r35 === void 0) { block = 478; continue; }
            r38 = r35;
            r40 = r26[8];
            r39 = r34[r38];
            r38 = r33[r38];
            r9 = Reflect.apply(r40, r2, [r39, r38]);
            r8 = false;
            if (r9) { block = 336; continue; }
            block = 478; continue;
          case 378:
            r36 = H.globalValue("Array");
            r35 = r36.isArray;
            r35 = Reflect.apply(r35, r36, [r34]);
            r8 = false;
            if (!r35) { block = 478; continue; }
            r36 = r33.length;
            r35 = r34.length;
            r8 = false;
            if (!(r36 === r35)) { block = 478; continue; }
            r35 = r34.length;
            r9 = r2 < r35;
            r0 = 0;
            r8 = true;
            if (!r9) { block = 478; continue; }
          case 431:
            r37 = r26[8];
            r36 = r34[r0];
            r35 = r33[r0];
            r9 = Reflect.apply(r37, r2, [r36, r35]);
            r1 = r0;
            r8 = false;
            if (!r9) { block = 478; continue; }
            r1 = r1 + r3;
            r35 = r34.length;
            r9 = r1 < r35;
            r0 = r1;
            r8 = true;
            if (r9) { block = 431; continue; }
          case 478:
            r12 = false;
            if (r8) { block = 216; continue; }
            block = 830; continue;
          case 491:
            r31 = H.globalValue("Array");
            r30 = r31.isArray;
            r30 = Reflect.apply(r30, r31, [r28]);
            r12 = false;
            if (!r30) { block = 830; continue; }
            r31 = r27.length;
            r30 = r28.length;
            r12 = false;
            if (!(r31 === r30)) { block = 830; continue; }
            r30 = r28.length;
            r8 = r2 < r30;
            r4 = 0;
            r12 = true;
            if (!r8) { block = 830; continue; }
          case 553:
            r32 = r26[8];
            r31 = r28[r4];
            r30 = r27[r4];
            r5 = r4;
            if (typeof r32 === "function") { block = 586; continue; }
            r42 = "Trying to call a non-function";
            r32 = H.invalid(r42);
          case 586:
            r33 = H.globalValue("Array");
            r32 = r33.isArray;
            r32 = Reflect.apply(r32, r33, [r30]);
            if (r32) { block = 701; continue; }
            if (!(typeof r31 === "object")) { block = 616; continue; }
            if (r31) { block = 625; continue; }
          case 616:
            r8 = r31 === r30;
            block = 801; continue;
          case 625:
            r8 = false;
            if (!(typeof r30 === "object")) { block = 801; continue; }
            r8 = false;
            if (!r30) { block = 801; continue; }
            r33 = r30;
            r8 = true;
            r34 = H.keys(r33); r1 = 0; r0 = r34 && r34.length;
            if (r34 === void 0) { block = 801; continue; }
          case 659:
            r8 = true;
            r32 = r34[r1++];
            if (r32 === void 0) { block = 801; continue; }
            r35 = r32;
            r37 = r26[8];
            r36 = r31[r35];
            r35 = r30[r35];
            r9 = Reflect.apply(r37, r2, [r36, r35]);
            r8 = false;
            if (r9) { block = 659; continue; }
            block = 801; continue;
          case 701:
            r33 = H.globalValue("Array");
            r32 = r33.isArray;
            r32 = Reflect.apply(r32, r33, [r31]);
            r8 = false;
            if (!r32) { block = 801; continue; }
            r33 = r30.length;
            r32 = r31.length;
            r8 = false;
            if (!(r33 === r32)) { block = 801; continue; }
            r32 = r31.length;
            r9 = r2 < r32;
            r0 = 0;
            r8 = true;
            if (!r9) { block = 801; continue; }
          case 754:
            r34 = r26[8];
            r33 = r31[r0];
            r32 = r30[r0];
            r9 = Reflect.apply(r34, r2, [r33, r32]);
            r1 = r0;
            r8 = false;
            if (!r9) { block = 801; continue; }
            r1 = r1 + r3;
            r32 = r31.length;
            r9 = r1 < r32;
            r0 = r1;
            r8 = true;
            if (r9) { block = 754; continue; }
          case 801:
            r12 = false;
            if (!r8) { block = 830; continue; }
            r5 = r5 + r3;
            r30 = r28.length;
            r8 = r5 < r30;
            r4 = r5;
            r12 = true;
            if (r8) { block = 553; continue; }
          case 830:
            r13 = r14;
            if (r12) { block = 89; continue; }
            r28 = r20.push;
            r27 = {property: null, current: null, expect: null};
            r27.property = r29;
            r30 = r23[r29];
            r27.current = r30;
            r29 = r21[r29];
            r27.expect = r29;
            r27 = Reflect.apply(r28, r20, [r27]);
            r13 = false;
            block = 89; continue;
          case 886:
            r13 = r15;
            if (!r19) { block = 1021; continue; }
            r22 = H.globalValue("Object");
            r19 = r22.keys;
            r19 = Reflect.apply(r19, r22, [r23]);
            r22 = r19.length;
            r24 = H.globalValue("Object");
            r19 = r24.keys;
            r19 = Reflect.apply(r19, r24, [r21]);
            r19 = r19.length;
            r13 = r15;
            if (r22 === r19) { block = 1021; continue; }
            r22 = r23;
            r13 = false;
            r24 = H.keys(r22); r2 = 0; r3 = r24 && r24.length;
            if (r24 === void 0) { block = 1021; continue; }
          case 957:
            r13 = false;
            r19 = r24[r2++];
            if (r19 === void 0) { block = 1021; continue; }
            r27 = r19;
            r25 = r21[r27];
            if (!(r25 === r16)) { block = 957; continue; }
            r26 = r20.push;
            r25 = {property: null, current: null, expect: null};
            r25.property = r27;
            r28 = r23[r27];
            r25.current = r28;
            r27 = r21[r27];
            r25.expect = r27;
            r25 = Reflect.apply(r26, r20, [r25]);
            block = 957; continue;
          case 1021:
            if (r13) { block = 1118; continue; }
            r22 = H.globalValue("JSON");
            r19 = r22.stringify;
            r19 = Reflect.apply(r19, r22, [r23]);
            r18[0] = r19;
            r19 = H.globalValue("JSON");
            r17 = r19.stringify;
            r17 = Reflect.apply(r17, r19, [r21]);
            r18[1] = r17;
            r19 = r20.map;
            r17 = make20994(r16);
            r20 = Reflect.apply(r19, r20, [r17]);
            r19 = r20.join;
            r17 = "\n";
            r17 = Reflect.apply(r19, r20, [r17]);
            r18[2] = r17;
            r17 = {message: null, pass: false};
            r18 = make20995(r18);
            r17.message = r18;
            return r17;
          case 1118:
            r17 = {message: null, pass: true};
            r18 = make20993(r16);
            r17.message = r18;
            return r17;
        }
      }
    }, env);
  }

  // F7402 · compareProps
  function make7402(env) {
    return H.capture(function compareProps(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F7403 · compareStyle
  function make7403(env) {
    return H.capture(function compareStyle(arg1, arg2, arg3) {
      "use strict";
    }, env);
  }

  // F7404 · beforeTest
  function make7404(env) {
    return H.capture(function beforeTest() {
      "use strict";
    }, env);
  }

  // F7405 · afterTest
  function make7405(env) {
    return H.capture(function afterTest() {
      "use strict";
    }, env);
  }

  // F7406 · withReanimatedTimer
  function make7406(env) {
    return H.capture(function withReanimatedTimer(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[1];
      r1 = r2[2];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r4 = r1.logger;
      r3 = r4.warn;
      r1 = "This method is deprecated, you should define your own before and after test hooks to enable jest.useFakeTimers(). Check out the documentation for details on testing";
      r1 = Reflect.apply(r3, r4, [r1]);
      r1 = r2[14];
      if (!(typeof r1 === "function")) {
        r6 = "Trying to call a non-function";
        r1 = H.invalid(r6);
      }
      r3 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("jest");
      r4 = r5.useFakeTimers;
      r4 = Reflect.apply(r4, r5, []);
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[15];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r3 = H.globalValue("jest");
      r2 = r3.runOnlyPendingTimers;
      r2 = Reflect.apply(r2, r3, []);
      r2 = H.globalValue("jest");
      r1 = r2.useRealTimers;
      r1 = Reflect.apply(r1, r2, []);
      return r0;
    }, env);
  }

  // F7407 · advanceAnimationByTime
  function make7407(env) {
    return H.capture(function advanceAnimationByTime() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r1[13];
      }
      r2 = r1[1];
      r1 = r1[2];
      r1 = r1[1];
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.logger;
      r2 = r3.warn;
      r1 = "This method is deprecated, use jest.advanceTimersByTime directly";
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = globalThis;
      r3 = H.globalValue("jest");
      r2 = r3.advanceTimersByTime;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = H.globalValue("jest");
      r1 = r2.runOnlyPendingTimers;
      r1 = Reflect.apply(r1, r2, []);
      return r0;
    }, env);
  }

  // F7408 · advanceAnimationByFrame
  function make7408(env) {
    return H.capture(function advanceAnimationByFrame(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["This method is deprecated, use jest.advanceTimersByTime directly"]);
      const global_jest = H.globalValue("jest");
      const get_advanceTimersByTime = global_jest.advanceTimersByTime;
      const value5 = env[13];
      const value6 = arg1 * value5;
      Reflect.apply(get_advanceTimersByTime, global_jest, [value6]);
      const global_jest2 = H.globalValue("jest");
      const get_runOnlyPendingTimers = global_jest2.runOnlyPendingTimers;
      Reflect.apply(get_runOnlyPendingTimers, global_jest2, []);
      return void 0;
    }, env);
  }

  // F7409
  function make7409(env) {
    return H.capture(function fn7409() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `setUpTests` is available only in Jest environment."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F7410 · setUpTests
  function make7410(env) {
    return H.capture(function setUpTests() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arguments[0];
            r1 = void 0;
            if (!(r2 === r1)) { block = 11; continue; }
            r2 = {};
          case 11:
            r5 = env;
            r3 = r5[0];
            r4 = r3.expect;
            if (!(r4 === r1)) { block = 91; continue; }
            r8 = r5[16];
            r3 = "expect";
            r3 = Reflect.apply(r8, r1, [r3]);
            r7 = r3;
            if (!(typeof r7 === "object")) { block = 69; continue; }
            r6 = "@jest/globals";
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.expect;
          case 69:
            if (r7 === r1) { block = 86; continue; }
            r6 = r7.extend;
            r4 = r7;
            if (!(r6 === r1)) { block = 91; continue; }
          case 86:
            r4 = r3.default;
          case 91:
            r6 = {};
            r9 = r5[3];
            r10 = r6;
            r3 = H.spread(r10, r9);
            r10 = r6;
            r9 = r2;
            r2 = H.spread(r10, r9);
            r2 = globalThis;
            r3 = H.globalValue("Math");
            r2 = r3.round;
            r6 = r6.fps;
            r0 = 1000;
            r0 = r0 / r6;
            r2 = Reflect.apply(r2, r3, [r0]);
            r5[13] = r2;
            r3 = r4.extend;
            r2 = {toHaveAnimatedProps: null};
            r6 = make20998(r5);
            r2.toHaveAnimatedProps = r6;
            r2 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.extend;
            r2 = {toHaveAnimatedStyle: null};
            r5 = make20999(r5);
            r2.toHaveAnimatedStyle = r5;
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F7411 · getAnimatedStyle
  function make7411(env) {
    return H.capture(function getAnimatedStyle(arg1) {
      "use strict";
      const value = env[7];
      return Reflect.apply(value, 0, [arg1]);
    }, env);
  }

  // F20991
  function make20991(env) {
    return H.capture(function fn20991(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r4 = r3;
      r1 = void 0;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = [];
      r3[0] = r4;
      r6 = r5._isReanimatedSharedValue;
      r4 = r5;
      if (r6) {
        r4 = r5.value;
      }
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F20992
  function make20992(env) {
    return H.capture(function fn20992(arg1) {
      "use strict";
      const value = {};
      const value2 = env[0];
      H.spread(value, value2);
      H.spread(value, arg1);
      env[0] = value;
      return void 0;
    }, env);
  }

  // F20993 · message
  function make20993(env) {
    return H.capture(function message() {
      "use strict";
      return "ok";
    }, env);
  }

  // F20994
  function make20994(env) {
    return H.capture(function fn20994(arg1) {
      "use strict";
      const get_property = arg1.property;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const get_expect = arg1.expect;
      const value = Reflect.apply(get_stringify, global_JSON, [get_expect]);
      const global_JSON2 = H.globalValue("JSON");
      const get_stringify2 = global_JSON2.stringify;
      const get_current = arg1.current;
      const value2 = Reflect.apply(get_stringify2, global_JSON2, [get_current]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "- '", [get_property, "' should be ", value, ", but is ", value2]);
    }, env);
  }

  // F20995 · message
  function make20995(env) {
    return H.capture(function message() {
      "use strict";
      const value = env[1];
      const value2 = env[0];
      const value3 = env[2];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Expected: ", [value, "\nReceived: ", value2, "\n\nDifferences:\n", value3]);
    }, env);
  }

  // F20996 · message
  function make20996(env) {
    return H.capture(function message() {
      "use strict";
      return "Component doesn't have props.";
    }, env);
  }

  // F20997 · message
  function make20997(env) {
    return H.capture(function message() {
      "use strict";
      return "Component doesn't have a style.";
    }, env);
  }

  // F20998 · toHaveAnimatedProps
  function make20998(env) {
    return H.capture(function toHaveAnimatedProps(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[11];
            if (typeof r3 === "function") { block = 25; continue; }
            r8 = "Trying to call a non-function";
            r3 = H.invalid(r8);
          case 25:
            r3 = arg1;
            r4 = r3.props;
            r4 = r4.jestAnimatedProps;
            if (!r4) { block = 87; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Object");
            r5 = r6.keys;
            r4 = r3.props;
            r4 = r4.jestAnimatedProps;
            r4 = r4.value;
            r4 = Reflect.apply(r5, r6, [r4]);
            r4 = r4.length;
            r0 = 0;
            if (r4 === r0) { block = 176; continue; }
          case 87:
            r4 = r2[6];
            if (typeof r4 === "function") { block = 109; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 109:
            r3 = r3.props;
            r3 = r3.jestAnimatedProps;
            r1 = null;
            r1 = r3 == r1;
            r5 = void 0;
            if (r1) { block = 136; continue; }
            r5 = r3.value;
          case 136:
            r3 = {};
            if (r5) { block = 146; continue; }
            r4 = r3;
            block = 159; continue;
          case 146:
            r8 = r3;
            r7 = r5;
            r5 = H.spread(r8, r7);
            r4 = r3;
          case 159:
            r3 = arg2;
            r2 = r2[10];
            r0 = 0;
            r2 = Reflect.apply(r2, r0, [r4, r3]);
            block = 200; continue;
          case 176:
            r3 = {message: null, pass: false};
            r1 = void 0;
            r4 = make20996(r1);
            r3.message = r4;
            r2 = r3;
          case 200:
            return r2;
        }
      }
    }, env);
  }

  // F20999 · toHaveAnimatedStyle
  function make20999(env) {
    return H.capture(function toHaveAnimatedStyle(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arguments[2];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = {};
      }
      r3 = env;
      r2 = r3[12];
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r7 = arg1;
      r2 = r7.props;
      r2 = r2.style;
      if (!(r2)) {
        r2 = {message: null, pass: false};
        r5 = make20997(r1);
        r2.message = r5;
      } else {
        r6 = arg2;
        r5 = r4.shouldMatchAllProps;
        r4 = r3[7];
        r0 = 0;
        r4 = Reflect.apply(r4, r0, [r7]);
        r3 = r3[10];
        r2 = Reflect.apply(r3, r0, [r4, r6, r5]);
      }
      return r2;
    }, env);
  }

  return make906(void 0);
};
