// Metro 305 · AnimatedInterpolation
module.exports = function(H) {
  // F306
  function make306(env) {
    return H.capture(function module305(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r7 = metroRequire;
      r2 = exports;
      r3 = dependencies;
      r1 = make4930(r4);
      r4[6] = r1;
      r1 = make4931(r4);
      r4[7] = r1;
      r1 = make4932(r4);
      r4[8] = r1;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r6 = r8.defineProperty;
      r5 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r8, [r2, r5, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r3[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[1];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r4[0] = r1;
      r1 = r3[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[2];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r4[1] = r1;
      r1 = r3[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[3];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r4[2] = r1;
      r1 = r3[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[4];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r4[3] = r1;
      r1 = r3[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[5];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r5 = r3[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r3 = r3[6];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r3]);
      r4[4] = r3;
      r3 = new RegExp("[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?", "g");
      r4[5] = r3;
      r4[9] = r0;
      r1 = r1.default;
      r1 = H.derived(make4933(r4), r1); r3 = r1.prototype;
      r6 = "_getInterpolation";
      r5 = make4934(r4);
      H.own(r3, r6, r5, false);
      r6 = "__makeNative";
      r5 = make4935(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make4936(r4);
      H.own(r3, r6, r5, false);
      r6 = "interpolate";
      r5 = make4937(r4);
      H.own(r3, r6, r5, false);
      r6 = "__attach";
      r5 = make4938(r4);
      H.own(r3, r6, r5, false);
      r6 = "__detach";
      r5 = make4939(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make4940(r4);
      H.own(r3, r6, r5, false);
      r4[9] = r1;
      r4[11] = r1;
      r4[10] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4930 · mapStringToNumericComponents
  function make4930(env) {
    return H.capture(function mapStringToNumericComponents(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r16 = arg1;
            r10 = r11[1];
            r10 = r10.default;
            r6 = void 0;
            r10 = Reflect.apply(r10, r6, [r16]);
            r12 = r11[4];
            r13 = r12.default;
            r8 = null;
            r7 = r10 == r8;
            if (r7) { block = 45; continue; }
            r7 = !(typeof r10 === "object");
          case 45:
            r12 = "PlatformColors are not supported";
            r12 = Reflect.apply(r13, r6, [r7, r12]);
            if (typeof r10 === "number") { block = 289; continue; }
            r12 = [];
            r14 = r11[5];
            r13 = r14.exec;
            r13 = Reflect.apply(r13, r14, [r16]);
            r7 = r13 != r8;
            r0 = 0;
            r17 = globalThis;
            r14 = r13;
            r13 = 0;
            r15 = 0;
            if (!r7) { block = 207; continue; }
          case 101:
            r19 = r14.index;
            r18 = r14;
            r22 = r13;
            if (!(r19 > r22)) { block = 143; continue; }
            r20 = r12.push;
            r21 = r16.substring;
            r19 = r18.index;
            r19 = Reflect.apply(r21, r16, [r22, r19]);
            r19 = Reflect.apply(r20, r12, [r19]);
          case 143:
            r20 = r12.push;
            r21 = H.globalValue("parseFloat");
            r19 = r18[0];
            r19 = Reflect.apply(r21, r6, [r19]);
            r19 = Reflect.apply(r20, r12, [r19]);
            r19 = r18.index;
            r18 = r18[0];
            r18 = r18.length;
            r13 = r19 + r18;
            r20 = r11[5];
            r18 = r20.exec;
            r14 = Reflect.apply(r18, r20, [r16]);
            r15 = r13;
            if (!(r14 == r8)) { block = 101; continue; }
          case 207:
            r11 = r11[4];
            r13 = r11.default;
            r11 = r12.length;
            r8 = r11 > r0;
            r11 = "outputRange must contain color or value with numeric component";
            r11 = Reflect.apply(r13, r6, [r8, r11]);
            r11 = r16.length;
            if (!(r15 < r11)) { block = 273; continue; }
            r13 = r12.push;
            r14 = r16.substring;
            r11 = r16.length;
            r11 = Reflect.apply(r14, r16, [r15, r11]);
            r11 = Reflect.apply(r13, r12, [r11]);
          case 273:
            r11 = {isColor: false, components: null};
            r11.components = r12;
            return r11;
          case 289:
            if (r10) { block = 294; continue; }
            r10 = 0;
          case 294:
            r0 = 4278190080.0;
            r3 = r10 & r0;
            r0 = 16711680;
            r4 = r10 & r0;
            r0 = 65280;
            r5 = r10 & r0;
            r2 = 255;
            r0 = r10 & r2;
            r10 = {isColor: true, components: null};
            r11 = [];
            r1 = 24;
            r1 = r3 >>> r1;
            r11[0] = r1;
            r1 = 16;
            r1 = r4 >>> r1;
            r11[1] = r1;
            r1 = 8;
            r1 = r5 >>> r1;
            r11[2] = r1;
            r0 = r0 / r2;
            r11[3] = r0;
            r10.components = r11;
            return r10;
        }
      }
    }, env);
  }

  // F4931 · simplifyByVerticalDistance
  function make4931(env) {
    return H.capture(function simplifyByVerticalDistance(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r13 = r12.length;
            r6 = 3;
            if (r13 < r6) { block = 482; continue; }
            r15 = r12[0];
            r14 = r15;
            r13 = H.begin(r14);
            r15 = r14;
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r16 = r13;
            r10 = void 0;
            r9 = r16 === r10;
            r19 = void 0;
            if (r9) { block = 52; continue; }
            r19 = r15;
          case 52:
            r18 = void 0;
            if (r9) { block = 82; continue; }
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r15 = r13;
            r11 = r15 === r10;
            r18 = void 0;
            r9 = r11;
            if (r11) { block = 82; continue; }
            r18 = r14;
            r9 = r11;
          case 82:
            if (r9) { block = 88; continue; }
            H.close(r13, false);
          case 88:
            r13 = r12.length;
            r4 = 1;
            r6 = r13 - r4;
            r13 = r12[r6];
            r15 = r13;
            r14 = H.begin(r15);
            r13 = r15;
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r13 = r14;
            r9 = r13 === r10;
            r13 = void 0;
            if (r9) { block = 132; continue; }
            r13 = r16;
          case 132:
            r17 = void 0;
            if (r9) { block = 162; continue; }
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r11 = r16 === r10;
            r17 = void 0;
            r9 = r11;
            if (r11) { block = 162; continue; }
            r17 = r15;
            r9 = r11;
          case 162:
            if (r9) { block = 168; continue; }
            H.close(r14, false);
          case 168:
            r16 = r13 - r19;
            r13 = r12.length;
            r3 = r13 - r4;
            r7 = -1;
            r6 = 0;
            r15 = globalThis;
            r1 = r7;
            r14 = 0;
            r5 = r1;
            r13 = 0;
            r2 = r4;
            if (!(r2 < r3)) { block = 377; continue; }
          case 211:
            r20 = r12[r2];
            r23 = r20;
            r21 = H.begin(r23);
            r20 = r23;
            step = H.next(r21); if (step) { r24 = step.value; } else { r21 = r24 = void 0; };
            r20 = r21;
            r9 = r20 === r10;
            r3 = r2;
            r0 = r1;
            r20 = r14;
            r22 = void 0;
            if (r9) { block = 252; continue; }
            r22 = r24;
          case 252:
            r24 = void 0;
            if (r9) { block = 282; continue; }
            step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
            r25 = r21;
            r11 = r25 === r10;
            r24 = void 0;
            r9 = r11;
            if (r11) { block = 282; continue; }
            r24 = r23;
            r9 = r11;
          case 282:
            if (r9) { block = 288; continue; }
            H.close(r21, false);
          case 288:
            r21 = r18;
            if (r16 === r6) { block = 315; continue; }
            r23 = r17 - r18;
            r22 = r22 - r19;
            r22 = r23 * r22;
            r22 = r22 / r16;
            r21 = r18 + r22;
          case 315:
            r23 = H.globalValue("Math");
            r22 = r23.abs;
            r21 = r24 - r21;
            r21 = Reflect.apply(r22, r23, [r21]);
            if (!(r21 > r20)) { block = 345; continue; }
            r0 = r3;
            r20 = r21;
          case 345:
            r2 = r3 + r4;
            r21 = r12.length;
            r3 = r21 - r4;
            r1 = r0;
            r14 = r20;
            r5 = r1;
            r13 = r14;
            if (r2 < r3) { block = 211; continue; }
          case 377:
            r16 = arg2;
            if (r13 > r16) { block = 415; continue; }
            r14 = r12[0];
            r13 = [];
            r13[0] = r14;
            r14 = r12.length;
            r3 = r14 - r4;
            r14 = r12[r3];
            r13[1] = r14;
            return r13;
          case 415:
            r13 = env;
            r15 = r13[7];
            r13 = r12.slice;
            r4 = r5 + r4;
            r13 = Reflect.apply(r13, r12, [r6, r4]);
            r14 = Reflect.apply(r15, r6, [r13, r16]);
            r13 = r12.slice;
            r13 = Reflect.apply(r13, r12, [r5]);
            r15 = Reflect.apply(r15, r6, [r13, r16]);
            r13 = r14.slice;
            r14 = Reflect.apply(r13, r14, [r6, r7]);
            r13 = r14.concat;
            r13 = Reflect.apply(r13, r14, [r15]);
            return r13;
          case 482:
            return r12;
        }
      }
    }, env);
  }

  // F4932 · sampleEasingStops
  function make4932(env) {
    return H.capture(function sampleEasingStops(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg1;
              r6 = void 0;
              r0 = void 0;
              r1 = void 0;
              r7 = void 0;
              r3 = [];
              r2 = 0;
              r8 = 256;
              r5 = 1;
              r4 = 0;
            case 28:
              handler = -1;
              r12 = r4 / r8;
              r11 = r3.push;
              r10 = [];
              r10[0] = r12;
              r12 = Reflect.apply(r9, r6, [r12]);
              r10[1] = r12;
              r10 = Reflect.apply(r11, r3, [r10]);
              r4 = r4 + r5;
              if (r4 <= r8) { block = 28; continue; }
              r9 = arg2;
              r4 = r9[0];
              r8 = 0.000980392156862745;
              if (!(typeof r4 === "number")) { block = 198; continue; }
              r0 = r9[0];
              r1 = r9[0];
              r4 = r9;
              r5 = H.begin(r4);
            case 106:
              handler = -1;
              r9 = r4;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r6) { block = 166; continue; }
              handler = 159;
              r7 = r9;
              if (!(typeof r9 === "number")) { block = 157; continue; }
              r10 = r7;
              r9 = r0;
              if (!(r10 < r9)) { block = 144; continue; }
              r0 = r7;
            case 144:
              handler = 159;
              r10 = r7;
              r9 = r1;
              if (!(r10 > r9)) { block = 157; continue; }
              r1 = r7;
            case 157:
              handler = 159;
              block = 106; continue;
            case 159:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 166:
              handler = -1;
              r1 = r1 - r0;
              r8 = 0.01;
              if (!(r1 > r2)) { block = 198; continue; }
              r0 = 0.25;
              r8 = r0 / r1;
            case 198:
              handler = -1;
              r0 = env;
              r1 = globalThis;
              r6 = H.globalValue("Math");
              r5 = r6.min;
              r7 = H.globalValue("Math");
              r4 = r7.max;
              r1 = 0.0001;
              r4 = Reflect.apply(r4, r7, [r1, r8]);
              r1 = 0.01;
              r1 = Reflect.apply(r5, r6, [r1, r4]);
              r0 = r0[7];
              r0 = Reflect.apply(r0, r2, [r3, r1]);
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

  // F4933 · AnimatedInterpolation
  function make4933(env) {
    return H.capture(function AnimatedInterpolation(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[11];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg2], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      H.own(value4, "__isNativeValueNode", true);
      value4._parent = arg1;
      value4._config = arg2;
      return value4;
    }, env);
  }

  // F4934 · _getInterpolation
  function make4934(env) {
    return H.capture(function _getInterpolation() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r4 = r3._interpolation;
            if (r4) { block = 676; continue; }
            r4 = env;
            r6 = r3._config;
            r5 = r6.outputRange;
            if (!r5) { block = 51; continue; }
            r5 = r6.outputRange;
            r5 = r5[0];
            if (typeof r5 === "string") { block = 517; continue; }
          case 51:
            r5 = r6.outputRange;
            r5 = r5[0];
            if (typeof r5 === "object") { block = 234; continue; }
            r5 = H.scope(env);
            r7 = r6.outputRange;
            r5[0] = r7;
            r7 = r6.inputRange;
            r5[1] = r7;
            r7 = r6.easing;
            if (r7) { block = 116; continue; }
            r8 = r4[3];
            r8 = r8.default;
            r7 = r8.linear;
          case 116:
            r5[2] = r7;
            r7 = "extend";
            r5[3] = r7;
            r8 = r6.extrapolateLeft;
            r1 = void 0;
            if (!(r8 === r1)) { block = 162; continue; }
            r8 = r6.extrapolate;
            if (r8 === r1) { block = 172; continue; }
            r8 = r6.extrapolate;
            r5[3] = r8;
            block = 172; continue;
          case 162:
            r8 = r6.extrapolateLeft;
            r5[3] = r8;
          case 172:
            r5[4] = r7;
            r7 = r6.extrapolateRight;
            if (!(r7 === r1)) { block = 208; continue; }
            r7 = r6.extrapolate;
            if (r7 === r1) { block = 218; continue; }
            r7 = r6.extrapolate;
            r5[4] = r7;
            block = 218; continue;
          case 208:
            r7 = r6.extrapolateRight;
            r5[4] = r7;
          case 218:
            r5 = make19653(r5);
            r3._interpolation = r5;
            block = 676; continue;
          case 234:
            r5 = H.scope(null);
            r7 = r6.outputRange;
            r5[0] = r7;
            r10 = globalThis;
            r9 = H.globalValue("Array");
            r8 = r9.from;
            r10 = H.globalValue("Array");
            r7 = r7.length;
            r1 = void 0;
            r10 = Reflect.apply(r10, r1, [r7]);
            r7 = r10.keys;
            r7 = Reflect.apply(r7, r10, []);
            r7 = Reflect.apply(r8, r9, [r7]);
            r8 = {};
            r12 = r8;
            r11 = r6;
            r9 = H.spread(r12, r11);
            r9 = r6.inputRange;
            H.own(r8, "inputRange", r9);
            H.own(r8, "outputRange", r7);
            r7 = H.scope(env);
            r7[0] = r1;
            r7[1] = r1;
            r7[2] = r1;
            r7[3] = r1;
            r7[4] = r1;
            r9 = r8.outputRange;
            r7[0] = r9;
            r9 = r8.inputRange;
            r7[1] = r9;
            r9 = r8.easing;
            if (r9) { block = 392; continue; }
            r10 = r4[3];
            r10 = r10.default;
            r9 = r10.linear;
          case 392:
            r7[2] = r9;
            r9 = "extend";
            r7[3] = r9;
            r10 = r8.extrapolateLeft;
            if (!(r10 === r1)) { block = 436; continue; }
            r10 = r8.extrapolate;
            if (r10 === r1) { block = 446; continue; }
            r10 = r8.extrapolate;
            r7[3] = r10;
            block = 446; continue;
          case 436:
            r10 = r8.extrapolateLeft;
            r7[3] = r10;
          case 446:
            r7[4] = r9;
            r9 = r8.extrapolateRight;
            if (!(r9 === r1)) { block = 482; continue; }
            r9 = r8.extrapolate;
            if (r9 === r1) { block = 492; continue; }
            r9 = r8.extrapolate;
            r7[4] = r9;
            block = 492; continue;
          case 482:
            r8 = r8.extrapolateRight;
            r7[4] = r8;
          case 492:
            r7 = make19653(r7);
            r5[1] = r7;
            r5 = make19654(r5);
            r3._interpolation = r5;
            block = 676; continue;
          case 517:
            r5 = H.scope(env);
            r5[0] = r6;
            r7 = r4[4];
            r8 = r7.default;
            r7 = r6.outputRange;
            r7 = r7.length;
            r0 = 2;
            r2 = r7 >= r0;
            r7 = "Bad output range";
            r1 = void 0;
            r7 = Reflect.apply(r8, r1, [r2, r7]);
            r7 = r6.outputRange;
            r6 = r7.map;
            r4 = r4[6];
            r4 = Reflect.apply(r6, r7, [r4]);
            r6 = r4[0];
            r6 = r6.isColor;
            r5[1] = r6;
            r8 = r4.map;
            r7 = make19655(r5);
            r7 = Reflect.apply(r8, r4, [r7]);
            r5[2] = r7;
            r9 = r7[0];
            r8 = r9.map;
            r7 = make19656(r5);
            r7 = Reflect.apply(r8, r9, [r7]);
            r5[3] = r7;
            if (r6) { block = 665; continue; }
            r4 = r4[0];
            r4 = r4.components;
            r5[4] = r4;
            r4 = make19657(r5);
            block = 670; continue;
          case 665:
            r4 = make19658(r5);
          case 670:
            r3._interpolation = r4;
          case 676:
            r3 = r3._interpolation;
            return r3;
        }
      }
    }, env);
  }

  // F4935 · __makeNative
  function make4935(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      const get__parent = this._parent;
      const get___makeNative = get__parent.__makeNative;
      Reflect.apply(get___makeNative, get__parent, [arg1]);
      const value = env[10];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__makeNative", this);
      Reflect.apply(value3, this, [arg1]);
      return void 0;
    }, env);
  }

  // F4936 · __getValue
  function make4936(env) {
    return H.capture(function __getValue() {
      "use strict";
      const get__parent = this._parent;
      const get___getValue = get__parent.__getValue;
      const value = Reflect.apply(get___getValue, get__parent, []);
      const value2 = env[4];
      const get_default = value2.default;
      const value3 = typeof value === "number";
      get_default(value3, "Cannot interpolate an input which is not a number.");
      const get__getInterpolation = this._getInterpolation;
      const value4 = Reflect.apply(get__getInterpolation, this, []);
      return value4(value);
    }, env);
  }

  // F4937 · interpolate
  function make4937(env) {
    return H.capture(function interpolate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r5 = r1[9];
      r2 = void 0;
      if (!(typeof r5 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r3 = this;
      r2 = arg1;
      r1 = r1[11];
      r1 = H.proto(r1);
      r4 = void 0;
      r7 = r4;
      r6 = r2;
      r1 = Reflect.construct(r1, [r6], r5);
      r1 = H.isObject(r1) ? r1 : r4;
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = true;
      H.own(r1, "__isNativeValueNode", r0);
      r1._parent = r3;
      r1._config = r2;
      return r1;
    }, env);
  }

  // F4938 · __attach
  function make4938(env) {
    return H.capture(function __attach() {
      "use strict";
      const get__parent = this._parent;
      const get___addChild = get__parent.__addChild;
      Reflect.apply(get___addChild, get__parent, [this]);
      const value = env[10];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__attach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F4939 · __detach
  function make4939(env) {
    return H.capture(function __detach() {
      "use strict";
      const get__parent = this._parent;
      const get___removeChild = get__parent.__removeChild;
      Reflect.apply(get___removeChild, get__parent, [this]);
      const value = env[10];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__detach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F4940 · __getNativeConfig
  function make4940(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = H.scope(env);
            r3 = r5._config;
            r8 = r3.outputRange;
            r1 = null;
            r6[0] = r1;
            r3 = r8[0];
            if (typeof r3 === "string") { block = 66; continue; }
            r3 = r8[0];
            r7 = r8;
            if (!(typeof r3 === "object")) { block = 81; continue; }
            r3 = "platform_color";
            r6[0] = r3;
            r7 = r8;
            block = 81; continue;
          case 66:
            r4 = r8.map;
            r3 = make19659(r6);
            r7 = Reflect.apply(r4, r8, [r3]);
          case 81:
            r3 = r5._config;
            r9 = r3.easing;
            r2 = r9 != r1;
            r4 = void 0;
            if (!r2) { block = 150; continue; }
            r3 = env;
            r8 = r3[3];
            r8 = r8.default;
            r8 = r8.linear;
            r4 = void 0;
            if (r9 === r8) { block = 150; continue; }
            r8 = r3[8];
            r3 = r5._config;
            r3 = r3.outputRange;
            r0 = 0;
            r4 = Reflect.apply(r8, r0, [r9, r3]);
          case 150:
            r3 = {inputRange: null, outputRange: null, outputType: null, extrapolateLeft: null, extrapolateRight: null, type: "interpolation", easingStops: null, debugID: null};
            r8 = r5._config;
            r8 = r8.inputRange;
            r3.inputRange = r8;
            r3.outputRange = r7;
            r6 = r6[0];
            r3.outputType = r6;
            r6 = r5._config;
            r6 = r6.extrapolateLeft;
            if (r6) { block = 215; continue; }
            r7 = r5._config;
            r6 = r7.extrapolate;
          case 215:
            if (r6) { block = 222; continue; }
            r6 = "extend";
          case 222:
            r3.extrapolateLeft = r6;
            r6 = r5._config;
            r6 = r6.extrapolateRight;
            if (r6) { block = 253; continue; }
            r7 = r5._config;
            r6 = r7.extrapolate;
          case 253:
            if (r6) { block = 260; continue; }
            r6 = "extend";
          case 260:
            r3.extrapolateRight = r6;
            r3.easingStops = r4;
            r4 = r5.__getDebugID;
            r4 = Reflect.apply(r4, r5, []);
            r3.debugID = r4;
            return r3;
        }
      }
    }, env);
  }

  // F19653
  function make19653(env) {
    return H.capture(function fn19653(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r10 = arg1;
            r8 = env.p;
            r8 = r8[4];
            r9 = r8.default;
            r8 = "Cannot interpolate an input which is not a number";
            r5 = void 0;
            r6 = typeof r10 === "number";
            r8 = Reflect.apply(r9, r5, [r6, r8]);
            r8 = r7[1];
            r9 = r8.length;
            r3 = 1;
            r1 = r9 - r3;
            r0 = r3;
            r2 = r0;
            if (!(r2 < r1)) { block = 97; continue; }
          case 63:
            r9 = r8[r0];
            r1 = r0;
            r2 = r1;
            if (r9 >= r10) { block = 97; continue; }
            r0 = r1 + r3;
            r9 = r8.length;
            r1 = r9 - r3;
            r2 = r0;
            if (r2 < r1) { block = 63; continue; }
          case 97:
            r2 = r2 - r3;
            r9 = r8[r2];
            r3 = r2 + r3;
            r12 = r8[r3];
            r11 = r7[0];
            r8 = r11[r2];
            r11 = r11[r3];
            r13 = r7[2];
            r15 = r7[3];
            r16 = r7[4];
            r17 = r10;
            if (!(r10 < r9)) { block = 172; continue; }
            r14 = "identity";
            r7 = r10;
            if (r15 === r14) { block = 330; continue; }
            r14 = "clamp";
            r17 = r10;
            if (!(r15 === r14)) { block = 172; continue; }
            r17 = r9;
          case 172:
            r14 = r17;
            if (!(r17 > r12)) { block = 207; continue; }
            r15 = "identity";
            r7 = r17;
            if (r16 === r15) { block = 330; continue; }
            r15 = "clamp";
            r14 = r17;
            if (!(r16 === r15)) { block = 207; continue; }
            r14 = r12;
          case 207:
            r7 = r8;
            if (r7 === r11) { block = 330; continue; }
            if (r9 === r12) { block = 320; continue; }
            r3 = -Infinity;
            if (r9 === r3) { block = 266; continue; }
            r2 = Infinity;
            if (r12 === r2) { block = 260; continue; }
            r15 = r14 - r9;
            r12 = r12 - r9;
            r12 = r15 / r12;
            block = 269; continue;
          case 260:
            r12 = r14 - r9;
            block = 269; continue;
          case 266:
            r12 = -r14;
          case 269:
            r13 = Reflect.apply(r13, r5, [r12]);
            if (r8 === r3) { block = 312; continue; }
            r3 = Infinity;
            if (r11 === r3) { block = 306; continue; }
            r12 = r11 - r8;
            r12 = r13 * r12;
            r12 = r12 + r8;
            block = 315; continue;
          case 306:
            r12 = r13 + r8;
            block = 315; continue;
          case 312:
            r12 = -r13;
          case 315:
            r7 = r12;
            block = 330; continue;
          case 320:
            r7 = r11;
            if (!(r10 <= r9)) { block = 330; continue; }
            r7 = r8;
          case 330:
            return r7;
        }
      }
    }, env);
  }

  // F19654
  function make19654(env) {
    return H.capture(function fn19654(arg1) {
      "use strict";
      const value = env[1];
      const value2 = value(arg1);
      const global_Number = H.globalValue("Number");
      const get_isInteger = global_Number.isInteger;
      Reflect.apply(get_isInteger, global_Number, [value2]);
      const value3 = env[0];
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const value4 = Reflect.apply(get_floor, global_Math, [value2]);
      return value3[value4];
    }, env);
  }

  // F19655
  function make19655(env) {
    return H.capture(function fn19655(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[1];
      r2 = arg1;
      r2 = r2.components;
      if (!(r1)) {
        r3 = r2.filter;
        r0 = void 0;
        r1 = make30513(r0);
        r1 = Reflect.apply(r3, r2, [r1]);
      } else {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F19656
  function make19656(env) {
    return H.capture(function fn19656(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = H.scope(null);
            r2 = arg2;
            r1[0] = r2;
            r4 = env.p;
            r2 = {};
            r6 = r3[0];
            r7 = r2;
            r5 = H.spread(r7, r6);
            r5 = r3[2];
            r3 = r5.map;
            r1 = make30514(r1);
            r1 = Reflect.apply(r3, r5, [r1]);
            H.own(r2, "outputRange", r1);
            r1 = H.scope(r4);
            r0 = void 0;
            r1[0] = r0;
            r1[1] = r0;
            r1[2] = r0;
            r1[3] = r0;
            r1[4] = r0;
            r3 = r2.outputRange;
            r1[0] = r3;
            r3 = r2.inputRange;
            r1[1] = r3;
            r3 = r2.easing;
            if (r3) { block = 130; continue; }
            r4 = r4[3];
            r4 = r4.default;
            r3 = r4.linear;
          case 130:
            r1[2] = r3;
            r3 = "extend";
            r1[3] = r3;
            r4 = r2.extrapolateLeft;
            if (!(r4 === r0)) { block = 174; continue; }
            r4 = r2.extrapolate;
            if (r4 === r0) { block = 184; continue; }
            r4 = r2.extrapolate;
            r1[3] = r4;
            block = 184; continue;
          case 174:
            r4 = r2.extrapolateLeft;
            r1[3] = r4;
          case 184:
            r1[4] = r3;
            r3 = r2.extrapolateRight;
            if (!(r3 === r0)) { block = 220; continue; }
            r3 = r2.extrapolate;
            if (r3 === r0) { block = 230; continue; }
            r3 = r2.extrapolate;
            r1[4] = r3;
            block = 230; continue;
          case 220:
            r2 = r2.extrapolateRight;
            r1[4] = r2;
          case 230:
            r1 = make19653(r1);
            return r1;
        }
      }
    }, env);
  }

  // F19657
  function make19657(env) {
    return H.capture(function fn19657(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r11 = arg1;
            r8 = r12[4];
            r8 = r8.length;
            r2 = 0;
            r7 = r2 < r8;
            r10 = "";
            r4 = 1;
            r0 = 0;
            r8 = r10;
            if (!r7) { block = 104; continue; }
          case 36:
            r9 = r12[4];
            r14 = r9[r0];
            r5 = r0;
            r3 = r2;
            r13 = r10;
            r1 = r3;
            if (!(typeof r14 === "number")) { block = 81; continue; }
            r16 = r12[3];
            r1 = r3 + r4;
            r15 = r16[r3];
            r14 = Reflect.apply(r15, r16, [r11]);
          case 81:
            r10 = r13 + r14;
            r0 = r5 + r4;
            r9 = r9.length;
            r2 = r1;
            r8 = r10;
            if (r0 < r9) { block = 36; continue; }
          case 104:
            return r8;
        }
      }
    }, env);
  }

  // F19658
  function make19658(env) {
    return H.capture(function fn19658(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = env[3];
      const value2 = value[0];
      const value3 = Reflect.apply(value2, value, [arg1]);
      const value4 = Reflect.apply(get_round, global_Math, [value3]);
      const global_Math2 = H.globalValue("Math");
      const get_round2 = global_Math2.round;
      const value5 = value[1];
      const value6 = Reflect.apply(value5, value, [arg1]);
      const value7 = Reflect.apply(get_round2, global_Math2, [value6]);
      const global_Math3 = H.globalValue("Math");
      const get_round3 = global_Math3.round;
      const value8 = value[2];
      const value9 = Reflect.apply(value8, value, [arg1]);
      const value10 = Reflect.apply(get_round3, global_Math3, [value9]);
      const global_Math4 = H.globalValue("Math");
      const get_round4 = global_Math4.round;
      const value11 = value[3];
      const value12 = Reflect.apply(value11, value, [arg1]);
      const value13 = value12 * 1000;
      const value14 = Reflect.apply(get_round4, global_Math4, [value13]);
      const value15 = value14 / 1000;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "rgba(", [value4, ", ", value7, ", ", value10, ", ", value15, ")"]);
    }, env);
  }

  // F19659
  function make19659(env) {
    return H.capture(function fn19659(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = env.p;
      r1 = r2[2];
      r1 = r1.default;
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r4]);
      if (!(typeof r1 === "number")) {
        r2 = r2[0];
        r3 = r2.default;
        r2 = r3.transformDataType;
        r2 = Reflect.apply(r2, r3, [r4]);
        return r2;
      }
      r3 = env;
      r2 = "color";
      r3[0] = r2;
      return r1;
    }, env);
  }

  // F30513
  function make30513(env) {
    return H.capture(function fn30513(arg1) {
      "use strict";
      return typeof arg1 === "number";
    }, env);
  }

  // F30514
  function make30514(env) {
    return H.capture(function fn30514(arg1) {
      "use strict";
      const value = env[0];
      return arg1[value];
    }, env);
  }

  return make306(void 0);
};
