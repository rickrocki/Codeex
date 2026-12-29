// Metro 1827 · rippleDelayMs
module.exports = function(H) {
  // F1828
  function make1828(env) {
    return H.capture(function module1827(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RIPPLE_AMPLITUDE = void 0;
      exports.RIPPLE_DECAY = void 0;
      exports.RIPPLE_STAGGER_MS = void 0;
      exports.rippleDelayMs = make12693(scope);
      exports.rippleDistance = make12691(void 0);
      exports.rippleTargets = make12692(scope);
      exports.sectionBound = make12696(void 0);
      exports.shiftTargets = make12695(void 0);
      exports.stepShift = make12694(scope);
      scope[0] = 48;
      scope[1] = 4;
      const get_35 = 0.35;
      scope[2] = get_35;
      scope[3] = 6;
      exports.RIPPLE_AMPLITUDE = 8;
      scope[4] = 8;
      const get_7 = 0.7;
      exports.RIPPLE_DECAY = get_7;
      scope[5] = get_7;
      exports.RIPPLE_STAGGER_MS = 24;
      scope[6] = 24;
      return void 0;
    }, env);
  }

  // F12691 · rippleDistance
  function make12691(env) {
    return H.capture(function rippleDistance(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = arg3;
            r4 = globalThis;
            r4 = H.globalValue("Array");
            r5 = void 0;
            r13 = r5;
            r12 = r7;
            r4 = Reflect.construct(r4, [r12]);
            r5 = H.isObject(r4) ? r4 : r5;
            r4 = r5.fill;
            r0 = -1;
            r4 = Reflect.apply(r4, r5, [r0]);
            r1 = 0;
            if (r8 < r1) { block = 168; continue; }
            if (r8 >= r7) { block = 168; continue; }
            r5 = arg2;
            if (r5 < r1) { block = 168; continue; }
            if (r5 >= r7) { block = 168; continue; }
            if (r5 === r8) { block = 168; continue; }
            r3 = r5 > r8;
            r9 = r5;
            if (r3) { block = 90; continue; }
            r0 = 1;
            r9 = r5 - r0;
          case 90:
            r6 = r5;
            if (!r3) { block = 103; continue; }
            r0 = 1;
            r6 = r5 + r0;
          case 103:
            r0 = 1;
            r5 = r9;
            if (!(r5 >= r1)) { block = 136; continue; }
          case 113:
            r10 = r5;
            if (r10 === r8) { block = 128; continue; }
            r11 = r9 - r10;
            r4[r10] = r11;
          case 128:
            r5 = r10 - r0;
            if (r1 <= r5) { block = 113; continue; }
          case 136:
            r5 = r6;
            if (!(r5 < r7)) { block = 166; continue; }
          case 143:
            r9 = r5;
            if (r9 === r8) { block = 158; continue; }
            r10 = r9 - r6;
            r4[r9] = r10;
          case 158:
            r5 = r9 + r0;
            if (r5 < r7) { block = 143; continue; }
          case 166:
            return r4;
          case 168:
            return r4;
        }
      }
    }, env);
  }

  // F12692 · rippleTargets
  function make12692(env) {
    return H.capture(function rippleTargets(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r12 = arguments[3];
            r6 = void 0;
            if (!(r12 === r6)) { block = 16; continue; }
            r12 = r13[4];
          case 16:
            r15 = arg1;
            r11 = arg3;
            r10 = globalThis;
            r7 = H.globalValue("Array");
            r8 = void 0;
            r22 = r8;
            r21 = r11;
            r7 = Reflect.construct(r7, [r21]);
            r8 = H.isObject(r7) ? r7 : r8;
            r7 = r8.fill;
            r5 = 0;
            r7 = Reflect.apply(r7, r8, [r5]);
            if (r15 < r5) { block = 351; continue; }
            if (r15 >= r11) { block = 351; continue; }
            r14 = arg2;
            if (r14 < r5) { block = 351; continue; }
            if (r14 >= r11) { block = 351; continue; }
            r6 = r14 === r15;
            if (r6) { block = 351; continue; }
            r8 = H.globalValue("Array");
            r9 = void 0;
            r22 = r9;
            r21 = r11;
            r8 = Reflect.construct(r8, [r21]);
            r9 = H.isObject(r8) ? r8 : r9;
            r8 = r9.fill;
            r4 = -1;
            r9 = Reflect.apply(r8, r9, [r4]);
            if (r15 < r5) { block = 253; continue; }
            if (r15 >= r11) { block = 253; continue; }
            if (r14 < r5) { block = 253; continue; }
            if (r14 >= r11) { block = 253; continue; }
            if (r6) { block = 253; continue; }
            r6 = r14 > r15;
            r17 = r14;
            if (r6) { block = 177; continue; }
            r1 = 1;
            r17 = r14 - r1;
          case 177:
            r16 = r14;
            if (!r6) { block = 190; continue; }
            r1 = 1;
            r16 = r14 + r1;
          case 190:
            r1 = 1;
            r8 = r17;
            if (!(r8 >= r5)) { block = 223; continue; }
          case 200:
            r18 = r8;
            if (r18 === r15) { block = 215; continue; }
            r19 = r17 - r18;
            r9[r18] = r19;
          case 215:
            r8 = r18 - r1;
            if (r5 <= r8) { block = 200; continue; }
          case 223:
            r8 = r16;
            if (!(r8 < r11)) { block = 253; continue; }
          case 230:
            r17 = r8;
            if (r17 === r15) { block = 245; continue; }
            r18 = r17 - r16;
            r9[r17] = r18;
          case 245:
            r8 = r17 + r1;
            if (r8 < r11) { block = 230; continue; }
          case 253:
            r8 = r14;
            if (r8 > r15) { block = 267; continue; }
            r1 = 1;
            r8 = r14 - r1;
          case 267:
            r6 = r5 < r11;
            r3 = 1;
            r1 = 0;
            if (!r6) { block = 349; continue; }
          case 279:
            r14 = r9[r1];
            r2 = r1;
            if (r14 < r5) { block = 341; continue; }
            r6 = r2 <= r8;
            r0 = r3;
            if (!r6) { block = 303; continue; }
            r0 = r4;
          case 303:
            r0 = r0 * r12;
            r16 = H.globalValue("Math");
            r15 = r16.pow;
            r6 = r13[5];
            r14 = r9[r2];
            r14 = Reflect.apply(r15, r16, [r6, r14]);
            r0 = r0 * r14;
            r7[r2] = r0;
          case 341:
            r1 = r2 + r3;
            if (r1 < r11) { block = 279; continue; }
          case 349:
            return r7;
          case 351:
            return r7;
        }
      }
    }, env);
  }

  // F12693 · rippleDelayMs
  function make12693(env) {
    return H.capture(function rippleDelayMs(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = Reflect.apply(get_max, global_Math, [0, arg1]);
      const value2 = env[6];
      return value * value2;
    }, env);
  }

  // F12694 · stepShift
  function make12694(env) {
    return H.capture(function stepShift(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = arguments[4];
            r9 = void 0;
            if (!(r22 === r9)) { block = 11; continue; }
            r22 = false;
          case 11:
            r13 = arg2;
            r11 = globalThis;
            r14 = H.globalValue("Number");
            r12 = r14.isFinite;
            r12 = Reflect.apply(r12, r14, [r13]);
            if (r12) { block = 47; continue; }
            r12 = {x: 0, v: 0, settled: true};
            return r12;
          case 47:
            r15 = env;
            r19 = arg3;
            r14 = H.globalValue("Number");
            r12 = r14.isFinite;
            r12 = Reflect.apply(r12, r14, [r19]);
            r5 = 0;
            r16 = 0;
            if (!r12) { block = 114; continue; }
            r17 = H.globalValue("Math");
            r14 = r17.max;
            r18 = H.globalValue("Math");
            r12 = r18.min;
            r9 = r15[0];
            r12 = Reflect.apply(r12, r18, [r9, r19]);
            r16 = Reflect.apply(r14, r17, [r5, r12]);
          case 114:
            r17 = arg1;
            r18 = H.globalValue("Number");
            r14 = r18.isFinite;
            r12 = r17.x;
            r12 = Reflect.apply(r14, r18, [r12]);
            r14 = r13;
            if (!r12) { block = 149; continue; }
            r14 = r17.x;
          case 149:
            r19 = H.globalValue("Number");
            r18 = r19.isFinite;
            r12 = r17.v;
            r18 = Reflect.apply(r18, r19, [r12]);
            r12 = 0;
            if (!r18) { block = 182; continue; }
            r12 = r17.v;
          case 182:
            r17 = arg4;
            r21 = r17.stiffness;
            r20 = r17.damping;
            r19 = r17.mass;
            r23 = H.globalValue("Math");
            r18 = r23.max;
            r24 = H.globalValue("Math");
            r17 = r24.ceil;
            r9 = r15[1];
            r2 = r16 / r9;
            r17 = Reflect.apply(r17, r24, [r2]);
            r6 = 1;
            r18 = Reflect.apply(r18, r23, [r6, r17]);
            r16 = r16 / r18;
            r2 = 1000;
            r4 = r16 / r2;
            r9 = r5 < r18;
            r7 = -0.2;
            r8 = 0.15;
            r17 = r12;
            r2 = 0;
            r16 = r14;
            r12 = r17;
            r14 = r16;
            if (!r9) { block = 504; continue; }
          case 306:
            r23 = r16 - r13;
            r25 = -r21;
            r24 = r16 - r13;
            r25 = r25 * r24;
            r24 = r20 * r17;
            r24 = r25 - r24;
            r24 = r24 / r19;
            r1 = r24 * r4;
            r26 = r17 + r1;
            r1 = r26 * r4;
            r28 = r16 + r1;
            r1 = r2;
            if (r22) { block = 379; continue; }
            if (r23 === r5) { block = 379; continue; }
            r0 = r28 - r13;
            r0 = r0 * r23;
            r14 = r13;
            r12 = 0;
            if (r0 < r12) { block = 504; continue; }
          case 379:
            r24 = r26;
            r23 = r28;
            if (!r22) { block = 481; continue; }
            r27 = H.globalValue("Math");
            r25 = r27.abs;
            r25 = Reflect.apply(r25, r27, [r13]);
            r0 = r25 * r8;
            r24 = r26;
            r23 = r28;
            if (!(r5 < r0)) { block = 481; continue; }
            r27 = H.globalValue("Math");
            r25 = r27.abs;
            r3 = r28 - r13;
            r25 = Reflect.apply(r25, r27, [r3]);
            r24 = r26;
            r23 = r28;
            if (!(r25 > r0)) { block = 481; continue; }
            r27 = H.globalValue("Math");
            r25 = r27.sign;
            r3 = r28 - r13;
            r25 = Reflect.apply(r25, r27, [r3]);
            r0 = r25 * r0;
            r23 = r13 + r0;
            r24 = r26 * r7;
          case 481:
            r2 = r1 + r6;
            r17 = r24;
            r16 = r23;
            r12 = r17;
            r14 = r16;
            if (r2 < r18) { block = 306; continue; }
          case 504:
            r18 = H.globalValue("Math");
            r17 = r18.abs;
            r16 = r14 - r13;
            r16 = Reflect.apply(r17, r18, [r16]);
            r9 = r15[2];
            r9 = r16 <= r9;
            if (!r9) { block = 559; continue; }
            r16 = H.globalValue("Math");
            r11 = r16.abs;
            r11 = Reflect.apply(r11, r16, [r12]);
            r10 = r15[3];
            r9 = r11 <= r10;
          case 559:
            if (r9) { block = 582; continue; }
            r11 = {x: null, v: null, settled: false};
            r11.x = r14;
            r11.v = r12;
            block = 599; continue;
          case 582:
            r12 = {x: null, v: 0, settled: true};
            r12.x = r13;
            r11 = r12;
          case 599:
            return r11;
        }
      }
    }, env);
  }

  // F12695 · shiftTargets
  function make12695(env) {
    return H.capture(function shiftTargets(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r10 = arg2;
            r9 = arg3;
            r8 = arg4;
            r7 = globalThis;
            r6 = H.globalValue("Array");
            r12 = void 0;
            r16 = r12;
            r15 = r8;
            r6 = Reflect.construct(r6, [r15]);
            r12 = H.isObject(r6) ? r6 : r12;
            r6 = r12.fill;
            r1 = 0;
            r6 = Reflect.apply(r6, r12, [r1]);
            if (r11 < r1) { block = 260; continue; }
            if (r11 >= r8) { block = 260; continue; }
            r5 = r1 < r8;
            r2 = 1;
            r1 = 0;
            if (!r5) { block = 258; continue; }
          case 79:
            r0 = r1;
            if (r0 === r11) { block = 247; continue; }
            if (!(r10 > r11)) { block = 151; continue; }
            if (!(r0 > r11)) { block = 151; continue; }
            if (!(r0 <= r10)) { block = 151; continue; }
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r4 = r0 - r2;
            r12 = r9[r4];
            r12 = Reflect.apply(r13, r14, [r12]);
            if (!r12) { block = 151; continue; }
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r12 = r9[r0];
            r12 = Reflect.apply(r13, r14, [r12]);
            if (r12) { block = 231; continue; }
          case 151:
            if (!(r10 < r11)) { block = 247; continue; }
            if (!(r0 >= r10)) { block = 247; continue; }
            if (!(r0 < r11)) { block = 247; continue; }
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r3 = r0 + r2;
            r12 = r9[r3];
            r12 = Reflect.apply(r13, r14, [r12]);
            if (!r12) { block = 247; continue; }
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r12 = r9[r0];
            r12 = Reflect.apply(r13, r14, [r12]);
            if (!r12) { block = 247; continue; }
            r13 = r9[r3];
            r12 = r9[r0];
            r12 = r13 - r12;
            r6[r0] = r12;
            block = 247; continue;
          case 231:
            r13 = r9[r4];
            r12 = r9[r0];
            r12 = r13 - r12;
            r6[r0] = r12;
          case 247:
            r1 = r0 + r2;
            if (r1 < r8) { block = 79; continue; }
          case 258:
            return r6;
          case 260:
            return r6;
        }
      }
    }, env);
  }

  // F12696 · sectionBound
  function make12696(env) {
    return H.capture(function sectionBound(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r6 = arg2;
            r3 = 0;
            if (r8 < r3) { block = 219; continue; }
            r7 = arg3;
            r9 = r7.length;
            if (r8 >= r9) { block = 219; continue; }
            r9 = r7[r8];
            r5 = true;
            if (r9 === r5) { block = 137; continue; }
            r9 = r7.length;
            r4 = r3 < r9;
            r0 = 1;
            r1 = 0;
            r13 = r8;
            if (!r4) { block = 90; continue; }
          case 60:
            r9 = r7[r1];
            r2 = r1;
            r13 = r2;
            if (!(r9 === r5)) { block = 90; continue; }
            r1 = r2 + r0;
            r9 = r7.length;
            r13 = r8;
            if (r1 < r9) { block = 60; continue; }
          case 90:
            r9 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r12 = r7.length;
            r0 = r12 - r0;
            r12 = H.globalValue("Math");
            r9 = r12.max;
            r9 = Reflect.apply(r9, r12, [r6, r13]);
            r9 = Reflect.apply(r10, r11, [r0, r9]);
            return r9;
          case 137:
            r9 = r7.length;
            r1 = 1;
            r0 = r9 - r1;
            r11 = r8;
            if (!(r3 <= r0)) { block = 181; continue; }
          case 156:
            r9 = r7[r0];
            r2 = r0;
            r11 = r2;
            if (r9 === r5) { block = 181; continue; }
            r0 = r2 - r1;
            r11 = r8;
            if (r3 <= r0) { block = 156; continue; }
          case 181:
            r7 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r10 = H.globalValue("Math");
            r7 = r10.min;
            r7 = Reflect.apply(r7, r10, [r6, r11]);
            r7 = Reflect.apply(r8, r9, [r3, r7]);
            return r7;
          case 219:
            return r6;
        }
      }
    }, env);
  }

  return make1828(void 0);
};
