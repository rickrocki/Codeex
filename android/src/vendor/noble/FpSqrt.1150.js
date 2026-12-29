// Metro 1150 · FpSqrt
module.exports = function(H) {
  // F1151
  function make1151(env) {
    return H.capture(function module1150(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = H.scope(env);
      r2 = metroRequire;
      r3[0] = r2;
      r5 = exports;
      r2 = dependencies;
      r3[1] = r2;
      r7 = make8756(r3);
      r3[14] = r7;
      r9 = make8758(r3);
      r3[15] = r9;
      r2 = make8760(r3);
      r3[16] = r2;
      r2 = make8761(r3);
      r3[17] = r2;
      r6 = make8762(r3);
      r3[18] = r6;
      r10 = make8763(r3);
      r3[19] = r10;
      r4 = make8764(r3);
      r3[21] = r4;
      r8 = make8770(r3);
      r3[22] = r8;
      r2 = globalThis;
      r14 = H.globalValue("Object");
      r13 = r14.defineProperty;
      r12 = "__esModule";
      r11 = {value: true};
      r11 = Reflect.apply(r13, r14, [r5, r12, r11]);
      r11 = make8771(r3);
      r5.Field = r11;
      r11 = make8767(r3);
      r5.FpDiv = r11;
      r11 = make8766(r3);
      r5.FpInvertBatch = r11;
      r11 = make8769(r3);
      r5.FpIsSquare = r11;
      r11 = make8768(r3);
      r5.FpLegendre = r11;
      r11 = make8765(r3);
      r5.FpPow = r11;
      r5.FpSqrt = r10;
      r10 = make8773(r3);
      r5.FpSqrtEven = r10;
      r10 = make8772(r3);
      r5.FpSqrtOdd = r10;
      r10 = make8774(r3);
      r5.getFieldBytesLength = r10;
      r10 = make8775(r3);
      r5.getMinHashLength = r10;
      r5.invert = r9;
      r9 = make8759(r3);
      r5.invertCt = r9;
      r1 = void 0;
      r5.isNegativeLE = r1;
      r9 = make8776(r3);
      r5.mapHashToField = r9;
      r9 = make8755(r3);
      r5.mod = r9;
      r5.nLength = r8;
      r5.pow = r7;
      r7 = make8757(r3);
      r5.pow2 = r7;
      r5.tonelliShanks = r6;
      r5.validateField = r4;
      r4 = H.globalValue("BigInt");
      r0 = 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[2] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 1;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[3] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 2;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[4] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 3;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[5] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 4;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[6] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 5;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[7] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 7;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[8] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 8;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[9] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 9;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[10] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 15;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[11] = r4;
      r4 = H.globalValue("BigInt");
      r0 = 16;
      r4 = Reflect.apply(r4, r1, [r0]);
      r3[12] = r4;
      r6 = H.globalValue("BigInt");
      r4 = "0x10000000000000000";
      r4 = Reflect.apply(r6, r1, [r4]);
      r3[13] = r4;
      r4 = make8777(r3);
      r5.isNegativeLE = r4;
      r4 = ["create", "isValid", "is0", "neg", "inv", "sqrt", "sqr", "eql", "add", "sub", "mul", "pow", "div", "addN", "subN", "mulN", "sqrN"];
      r3[20] = r4;
      r2 = H.globalValue("WeakMap");
      r4 = void 0;
      r18 = r4;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r4;
      r3[23] = r2;
      r2 = make8778(r3); r4 = r2.prototype;
      r6 = r4;
      r5 = "create";
      r4 = make8779(r3);
      H.own(r6, r5, r4, false);
      r5 = "isValid";
      r4 = make8780(r3);
      H.own(r6, r5, r4, false);
      r5 = "is0";
      r4 = make8781(r3);
      H.own(r6, r5, r4, false);
      r5 = "isValidNot0";
      r4 = make8782(r1);
      H.own(r6, r5, r4, false);
      r5 = "isOdd";
      r4 = make8783(r3);
      H.own(r6, r5, r4, false);
      r5 = "neg";
      r4 = make8784(r3);
      H.own(r6, r5, r4, false);
      r5 = "eql";
      r4 = make8785(r1);
      H.own(r6, r5, r4, false);
      r5 = "sqr";
      r4 = make8786(r3);
      H.own(r6, r5, r4, false);
      r5 = "add";
      r4 = make8787(r3);
      H.own(r6, r5, r4, false);
      r5 = "sub";
      r4 = make8788(r3);
      H.own(r6, r5, r4, false);
      r5 = "mul";
      r4 = make8789(r3);
      H.own(r6, r5, r4, false);
      r5 = "pow";
      r4 = make8790(r3);
      H.own(r6, r5, r4, false);
      r5 = "div";
      r4 = make8791(r3);
      H.own(r6, r5, r4, false);
      r5 = "sqrN";
      r4 = make8792(r1);
      H.own(r6, r5, r4, false);
      r5 = "addN";
      r4 = make8793(r1);
      H.own(r6, r5, r4, false);
      r5 = "subN";
      r4 = make8794(r1);
      H.own(r6, r5, r4, false);
      r5 = "mulN";
      r4 = make8795(r1);
      H.own(r6, r5, r4, false);
      r5 = "inv";
      r4 = make8796(r3);
      H.own(r6, r5, r4, false);
      r5 = "sqrt";
      r4 = make8797(r3);
      H.own(r6, r5, r4, false);
      r5 = "toBytes";
      r4 = make8798(r3);
      H.own(r6, r5, r4, false);
      r5 = "fromBytes";
      r4 = make8799(r3);
      H.own(r6, r5, r4, false);
      r5 = "invertBatch";
      r4 = make8800(r3);
      H.own(r6, r5, r4, false);
      r5 = "cmov";
      r4 = make8801(r3);
      H.own(r6, r5, r4, false);
      r3[24] = r2;
      return r1;
    }, env);
  }

  // F8755 · mod
  function make8755(env) {
    return H.capture(function mod(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg2;
      r0 = env;
      r3 = r0[2];
      if (!(r1 <= r3)) {
        r0 = arg1;
        r2 = r0 % r1;
        r0 = r2;
        if (!(r0 >= r3)) {
          r0 = r1 + r2;
        }
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r0 = "mod: expected positive modulus, got ";
      r4 = r0 + r1;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8756 · pow
  function make8756(env) {
    return H.capture(function pow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r8 = arg3;
            r9 = r16[3];
            if (r8 <= r9) { block = 475; continue; }
            r7 = arg2;
            if (!(typeof r7 === "bigint")) { block = 437; continue; }
            r12 = r16[2];
            if (r7 < r12) { block = 406; continue; }
            if (r7 === r12) { block = 404; continue; }
            r10 = arg1;
            if (r7 === r9) { block = 402; continue; }
            r11 = r10 % r8;
            r15 = r11;
            if (!(r15 < r12)) { block = 71; continue; }
            r15 = r11 + r8;
          case 71:
            r11 = r16[13];
            if (r7 < r11) { block = 330; continue; }
            r17 = [];
            r11 = globalThis;
            r6 = void 0;
            r14 = r7;
            if (!(r7 > r12)) { block = 142; continue; }
          case 97:
            r18 = r17.push;
            r19 = H.globalValue("Number");
            r13 = r16[11];
            r13 = r14 & r13;
            r13 = Reflect.apply(r19, r6, [r13]);
            r13 = Reflect.apply(r18, r17, [r13]);
            r13 = r16[6];
            r14 = r14 >> r13;
            r13 = r16[2];
            if (r14 > r13) { block = 97; continue; }
          case 142:
            r11 = H.globalValue("Array");
            r13 = void 0;
            r4 = 16;
            r23 = r13;
            r22 = r4;
            r11 = Reflect.construct(r11, [r22]);
            r14 = H.isObject(r11) ? r11 : r13;
            r11 = r16[3];
            r5 = 0;
            r14[r5] = r11;
            r2 = 1;
            r14[r2] = r15;
            r1 = 2;
            r0 = r1;
          case 192:
            r3 = r0 - r2;
            r11 = r14[r3];
            r11 = r11 * r15;
            r11 = r11 % r8;
            r14[r0] = r11;
            r0 = r0 + r2;
            if (r0 < r4) { block = 192; continue; }
            r11 = r17.length;
            r0 = r11 - r2;
            r11 = r17[r0];
            r11 = r14[r11];
            r13 = r17.length;
            r1 = r13 - r1;
            r13 = r11;
            r11 = r13;
            if (!(r5 <= r1)) { block = 328; continue; }
          case 256:
            r18 = r13 * r13;
            r18 = r18 % r8;
            r18 = r18 * r18;
            r18 = r18 % r8;
            r18 = r18 * r18;
            r18 = r18 % r8;
            r18 = r18 * r18;
            r20 = r18 % r8;
            r19 = r17[r1];
            r0 = r1;
            r18 = r20;
            if (r19 === r5) { block = 314; continue; }
            r19 = r14[r19];
            r19 = r20 * r19;
            r18 = r19 % r8;
          case 314:
            r1 = r0 - r2;
            r13 = r18;
            r11 = r13;
            if (r5 <= r1) { block = 256; continue; }
          case 328:
            return r11;
          case 330:
            r14 = r9;
            r11 = r14;
            r13 = r7;
            if (!(r13 > r12)) { block = 400; continue; }
          case 343:
            r17 = r16[3];
            r21 = r13 & r17;
            r20 = r14;
            r19 = r15;
            r12 = r13;
            r18 = r20;
            if (!r21) { block = 374; continue; }
            r20 = r20 * r19;
            r18 = r20 % r8;
          case 374:
            r19 = r19 * r19;
            r15 = r19 % r8;
            r13 = r12 >> r17;
            r12 = r16[2];
            r14 = r18;
            r11 = r14;
            if (r13 > r12) { block = 343; continue; }
          case 400:
            return r11;
          case 402:
            return r10;
          case 404:
            return r9;
          case 406:
            r9 = globalThis;
            r11 = H.globalValue("Error");
            r10 = void 0;
            r22 = "invalid exponent, negatives unsupported";
            r23 = r10;
            r9 = Reflect.construct(r11, [r22]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 437:
            r9 = globalThis;
            r10 = H.globalValue("TypeError");
            r9 = void 0;
            r11 = "invalid exponent: expected bigint, got ";
            r7 = typeof r7;
            r22 = r11 + r7;
            r23 = r9;
            r7 = Reflect.construct(r10, [r22]);
            r7 = H.isObject(r7) ? r7 : r9;
            throw r7;
          case 475:
            r7 = globalThis;
            r9 = H.globalValue("Error");
            r7 = "pow: expected modulus > 1, got ";
            r22 = r7 + r8;
            r8 = void 0;
            r23 = r8;
            r7 = Reflect.construct(r9, [r22]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
        }
      }
    }, env);
  }

  // F8757 · pow2
  function make8757(env) {
    return H.capture(function pow2(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r1 = arg3;
            r0 = r7[3];
            if (r1 <= r0) { block = 103; continue; }
            r2 = arg2;
            r4 = r7[2];
            if (r2 < r4) { block = 68; continue; }
            r5 = arg1;
            r3 = H.numeric(r2);
            r6 = H.dec(r3);
            r0 = r5;
            if (!(r3 > r4)) { block = 66; continue; }
          case 41:
            r3 = r5 * r5;
            r5 = r3 % r1;
            r4 = H.numeric(r6);
            r6 = H.dec(r4);
            r3 = r7[2];
            r0 = r5;
            if (r4 > r3) { block = 41; continue; }
          case 66:
            return r0;
          case 68:
            r0 = globalThis;
            r3 = H.globalValue("Error");
            r0 = "pow2: expected non-negative exponent, got ";
            r10 = r0 + r2;
            r2 = void 0;
            r11 = r2;
            r0 = Reflect.construct(r3, [r10]);
            r0 = H.isObject(r0) ? r0 : r2;
            throw r0;
          case 103:
            r0 = globalThis;
            r2 = H.globalValue("Error");
            r0 = "pow2: expected modulus > 1, got ";
            r10 = r0 + r1;
            r1 = void 0;
            r11 = r1;
            r0 = Reflect.construct(r2, [r10]);
            r0 = H.isObject(r0) ? r0 : r1;
            throw r0;
        }
      }
    }, env);
  }

  // F8758 · invert
  function make8758(env) {
    return H.capture(function invert(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r0 = r2[2];
            if (r3 === r0) { block = 283; continue; }
            r1 = arg2;
            r8 = r2[3];
            if (r1 <= r8) { block = 248; continue; }
            if (r1 <= r0) { block = 213; continue; }
            r3 = r3 % r1;
            r7 = r3;
            if (r7 >= r0) { block = 53; continue; }
            r7 = r1 + r3;
          case 53:
            r6 = r0;
            r5 = r1;
            r3 = r6;
            r4 = r5;
            r0 = r3;
            if (r7 === r0) { block = 118; continue; }
          case 72:
            r9 = r5 / r7;
            r10 = r7 * r9;
            r10 = r5 - r10;
            r9 = r8 * r9;
            r13 = r6 - r9;
            r3 = r2[2];
            r6 = r8;
            r5 = r7;
            r8 = r13;
            r0 = r6;
            r4 = r5;
            r7 = r10;
            if (!(r7 === r3)) { block = 72; continue; }
          case 118:
            r2 = r2[3];
            if (!(r4 === r2)) { block = 182; continue; }
            if (r1 <= r3) { block = 147; continue; }
            r2 = r0 % r1;
            r0 = r2;
            if (r0 >= r3) { block = 145; continue; }
            r0 = r1 + r2;
          case 145:
            return r0;
          case 147:
            r0 = globalThis;
            r3 = H.globalValue("Error");
            r0 = "mod: expected positive modulus, got ";
            r14 = r0 + r1;
            r2 = void 0;
            r15 = r2;
            r0 = Reflect.construct(r3, [r14]);
            r0 = H.isObject(r0) ? r0 : r2;
            throw r0;
          case 182:
            r0 = globalThis;
            r3 = H.globalValue("Error");
            r2 = void 0;
            r14 = "invert: does not exist";
            r15 = r2;
            r0 = Reflect.construct(r3, [r14]);
            r0 = H.isObject(r0) ? r0 : r2;
            throw r0;
          case 213:
            r0 = globalThis;
            r3 = H.globalValue("Error");
            r0 = "mod: expected positive modulus, got ";
            r14 = r0 + r1;
            r2 = void 0;
            r15 = r2;
            r0 = Reflect.construct(r3, [r14]);
            r0 = H.isObject(r0) ? r0 : r2;
            throw r0;
          case 248:
            r0 = globalThis;
            r2 = H.globalValue("Error");
            r0 = "invert: expected modulus > 1, got ";
            r14 = r0 + r1;
            r1 = void 0;
            r15 = r1;
            r0 = Reflect.construct(r2, [r14]);
            r0 = H.isObject(r0) ? r0 : r1;
            throw r0;
          case 283:
            r0 = globalThis;
            r2 = H.globalValue("Error");
            r1 = void 0;
            r14 = "invert: expected non-zero number";
            r15 = r1;
            r0 = Reflect.construct(r2, [r14]);
            r0 = H.isObject(r0) ? r0 : r1;
            throw r0;
        }
      }
    }, env);
  }

  // F8759 · invertCt
  function make8759(env) {
    return H.capture(function invertCt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r2 = arg2;
      r4 = r1[3];
      if (!(r2 <= r4)) {
        r6 = r1[2];
        if (!(r2 <= r6)) {
          r3 = arg1;
          r5 = r3 % r2;
          r3 = r5;
          if (!(r3 >= r6)) {
            r3 = r2 + r5;
          }
          if (!(r3 === r6)) {
            r5 = r1[14];
            r1 = r1[4];
            r1 = r2 - r1;
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r3, r1, r2]);
            r3 = r3 * r1;
            if (!(r2 <= r6)) {
              r5 = r3 % r2;
              r3 = r5;
              if (!(r3 >= r6)) {
                r3 = r2 + r5;
              }
              if (!(!(r3 === r4))) {
                return r1;
              }
              r1 = globalThis;
              r4 = H.globalValue("Error");
              r3 = void 0;
              r9 = "invertCt: does not exist";
              r10 = r3;
              r1 = Reflect.construct(r4, [r9]);
              r1 = H.isObject(r1) ? r1 : r3;
              throw r1;
            }
            r1 = globalThis;
            r4 = H.globalValue("Error");
            r1 = "mod: expected positive modulus, got ";
            r9 = r1 + r2;
            r3 = void 0;
            r10 = r3;
            r1 = Reflect.construct(r4, [r9]);
            r1 = H.isObject(r1) ? r1 : r3;
            throw r1;
          }
          r1 = globalThis;
          r4 = H.globalValue("Error");
          r3 = void 0;
          r9 = "invertCt: expected non-zero number";
          r10 = r3;
          r1 = Reflect.construct(r4, [r9]);
          r1 = H.isObject(r1) ? r1 : r3;
          throw r1;
        }
        r1 = globalThis;
        r4 = H.globalValue("Error");
        r1 = "mod: expected positive modulus, got ";
        r9 = r1 + r2;
        r3 = void 0;
        r10 = r3;
        r1 = Reflect.construct(r4, [r9]);
        r1 = H.isObject(r1) ? r1 : r3;
        throw r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "invertCt: expected prime modulus > 1, got ";
      r9 = r1 + r2;
      r2 = void 0;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8760 · sqrt3mod4
  function make8760(env) {
    return H.capture(function sqrt3mod4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r4 = arg1;
      r3 = arg2;
      r2 = r4.ORDER;
      r1 = r0[3];
      r1 = r2 + r1;
      r0 = r0[6];
      r1 = r1 / r0;
      r0 = r4.pow;
      r0 = Reflect.apply(r0, r4, [r3, r1]);
      r2 = r4.eql;
      r1 = r4.sqr;
      r1 = Reflect.apply(r1, r4, [r0]);
      r1 = Reflect.apply(r2, r4, [r1, r3]);
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r6 = "Cannot find square root";
        r7 = r2;
        r1 = Reflect.construct(r3, [r6]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      return r0;
    }, env);
  }

  // F8761 · sqrt5mod8
  function make8761(env) {
    return H.capture(function sqrt5mod8(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      r3 = arg2;
      r2 = r4.ORDER;
      r0 = r1[7];
      r2 = r2 - r0;
      r0 = r1[9];
      r2 = r2 / r0;
      r0 = r4.mul;
      r6 = r1[4];
      r1 = Reflect.apply(r0, r4, [r3, r6]);
      r0 = r4.pow;
      r5 = Reflect.apply(r0, r4, [r1, r2]);
      r0 = r4.mul;
      r2 = Reflect.apply(r0, r4, [r3, r5]);
      r1 = r4.mul;
      r0 = r4.mul;
      r0 = Reflect.apply(r0, r4, [r2, r6]);
      r6 = Reflect.apply(r1, r4, [r0, r5]);
      r1 = r4.mul;
      r5 = r4.sub;
      r0 = r4.ONE;
      r0 = Reflect.apply(r5, r4, [r6, r0]);
      r0 = Reflect.apply(r1, r4, [r2, r0]);
      r2 = r4.eql;
      r1 = r4.sqr;
      r1 = Reflect.apply(r1, r4, [r0]);
      r1 = Reflect.apply(r2, r4, [r1, r3]);
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r8 = "Cannot find square root";
        r9 = r2;
        r1 = Reflect.construct(r3, [r8]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      return r0;
    }, env);
  }

  // F8762 · tonelliShanks
  function make8762(env) {
    return H.capture(function tonelliShanks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r9 = arg1;
            r8 = r11[5];
            if (r9 < r8) { block = 774; continue; }
            r8 = r11[3];
            r10 = r9 & r8;
            r18 = r11[2];
            if (r10 === r18) { block = 739; continue; }
            r13 = H.scope(env);
            r14 = r9 - r8;
            r13[0] = r14;
            r5 = 0;
            r13[1] = r5;
            r12 = r11[4];
            r8 = r14 % r12;
            r3 = 1;
            r0 = 0;
            r10 = r14;
            r15 = r12;
            r4 = 0;
            r16 = r10;
            r12 = r15;
            if (!(r8 === r18)) { block = 134; continue; }
          case 84:
            r17 = r11[4];
            r19 = r10 / r17;
            r13[0] = r19;
            r2 = r0 + r3;
            r13[1] = r2;
            r8 = r19 % r17;
            r18 = r11[2];
            r0 = r2;
            r10 = r19;
            r15 = r17;
            r4 = r0;
            r16 = r10;
            r12 = r15;
            if (r8 === r18) { block = 84; continue; }
          case 134:
            r8 = globalThis;
            r19 = H.globalValue("Object");
            r17 = r19.freeze;
            r14 = r11[24];
            r10 = r14.prototype;
            r10 = Reflect.apply(r17, r19, [r10]);
            r10 = void 0;
            r7 = void 0;
            r29 = {};
            r31 = void 0;
            r30 = r9;
            r19 = Reflect.construct(r14, [r30, r29]);
            r10 = r11[21];
            r10 = Reflect.apply(r10, r7, [r19]);
            r10 = r19.ORDER;
            r14 = r11[3];
            r17 = r10 & r14;
            if (r17 === r18) { block = 706; continue; }
            r17 = r19.ORDER;
            r17 = r17 - r14;
            r18 = r17 / r15;
            r17 = r19.pow;
            r22 = Reflect.apply(r17, r19, [r12, r18]);
            r18 = r19.eql;
            r17 = r19.ONE;
            r18 = Reflect.apply(r18, r19, [r22, r17]);
            r20 = r19.eql;
            r17 = r19.ZERO;
            r17 = Reflect.apply(r20, r19, [r22, r17]);
            r21 = r19.eql;
            r23 = r19.neg;
            r20 = r19.ONE;
            r20 = Reflect.apply(r23, r19, [r20]);
            r20 = Reflect.apply(r21, r19, [r22, r20]);
            if (r18) { block = 338; continue; }
            if (r17) { block = 338; continue; }
            if (r20) { block = 338; continue; }
            r22 = H.globalValue("Error");
            r21 = void 0;
            r30 = "invalid Legendre symbol result";
            r31 = r21;
            r20 = Reflect.construct(r22, [r30]);
            r20 = H.isObject(r20) ? r20 : r21;
            throw r20;
          case 338:
            r0 = r3;
            if (r18) { block = 358; continue; }
            r2 = -1;
            if (!r17) { block = 355; continue; }
            r2 = 0;
          case 355:
            r0 = r2;
          case 358:
            r6 = -1;
            r2 = 1000;
            r17 = r12;
            r18 = r17;
            if (!(r0 === r3)) { block = 599; continue; }
          case 383:
            r20 = H.numeric(r17);
            if (r20 > r2) { block = 677; continue; }
            r12 = r11[21];
            r12 = Reflect.apply(r12, r7, [r19]);
            r12 = r19.ORDER;
            r21 = r11[3];
            r23 = r12 & r21;
            r22 = r11[2];
            if (r23 === r22) { block = 644; continue; }
            r20 = H.inc(r20);
            r22 = r19.ORDER;
            r23 = r22 - r21;
            r22 = r11[4];
            r24 = r23 / r22;
            r23 = r19.pow;
            r27 = Reflect.apply(r23, r19, [r20, r24]);
            r24 = r19.eql;
            r23 = r19.ONE;
            r24 = Reflect.apply(r24, r19, [r27, r23]);
            r25 = r19.eql;
            r23 = r19.ZERO;
            r23 = Reflect.apply(r25, r19, [r27, r23]);
            r26 = r19.eql;
            r28 = r19.neg;
            r25 = r19.ONE;
            r25 = Reflect.apply(r28, r19, [r25]);
            r25 = Reflect.apply(r26, r19, [r27, r25]);
            if (r24) { block = 563; continue; }
            if (r23) { block = 563; continue; }
            if (r25) { block = 563; continue; }
            r27 = H.globalValue("Error");
            r26 = void 0;
            r30 = "invalid Legendre symbol result";
            r31 = r26;
            r25 = Reflect.construct(r27, [r30]);
            r25 = H.isObject(r25) ? r25 : r26;
            throw r25;
          case 563:
            r0 = r3;
            if (r24) { block = 580; continue; }
            r1 = r6;
            if (!r23) { block = 577; continue; }
            r1 = 0;
          case 577:
            r0 = r1;
          case 580:
            r17 = r20;
            r15 = r22;
            r14 = r21;
            r18 = r17;
            if (r0 === r3) { block = 383; continue; }
          case 599:
            if (r4 === r3) { block = 638; continue; }
            r17 = r19.pow;
            r17 = Reflect.apply(r17, r19, [r18, r16]);
            r13[2] = r17;
            r14 = r16 + r14;
            r14 = r14 / r15;
            r13[3] = r14;
            r13 = make21429(r13);
            return r13;
          case 638:
            r11 = r11[16];
            return r11;
          case 644:
            r13 = H.globalValue("Error");
            r11 = "FpLegendre: expected odd modulus, got ";
            r30 = r11 + r12;
            r12 = void 0;
            r31 = r12;
            r11 = Reflect.construct(r13, [r30]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 677:
            r13 = H.globalValue("Error");
            r12 = void 0;
            r30 = "Cannot find square root: probably non-prime P";
            r31 = r12;
            r11 = Reflect.construct(r13, [r30]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 706:
            r11 = H.globalValue("Error");
            r8 = "FpLegendre: expected odd modulus, got ";
            r30 = r8 + r10;
            r10 = void 0;
            r31 = r10;
            r8 = Reflect.construct(r11, [r30]);
            r8 = H.isObject(r8) ? r8 : r10;
            throw r8;
          case 739:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r8 = "tonelliShanks: expected odd modulus, got ";
            r30 = r8 + r9;
            r9 = void 0;
            r31 = r9;
            r8 = Reflect.construct(r10, [r30]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 774:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r9 = void 0;
            r30 = "sqrt is not defined for small field";
            r31 = r9;
            r8 = Reflect.construct(r10, [r30]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F8763 · FpSqrt
  function make8763(env) {
    return H.capture(function FpSqrt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = arg1;
      r3 = r1[3];
      r4 = r2 & r3;
      r3 = r1[2];
      if (!(r4 === r3)) {
        r3 = r1[6];
        r4 = r2 % r3;
        r3 = r1[5];
        if (!(r4 === r3)) {
          r3 = r1[9];
          r4 = r2 % r3;
          r3 = r1[7];
          if (!(r4 === r3)) {
            r5 = r1[12];
            r4 = r2 % r5;
            r3 = r1[10];
            if (!(r4 === r3)) {
              r3 = r1[18];
              r0 = void 0;
              r3 = Reflect.apply(r3, r0, [r2]);
              return r3;
            }
            r3 = H.scope(null);
            r4 = globalThis;
            r8 = H.globalValue("Object");
            r7 = r8.freeze;
            r6 = r1[24];
            r4 = r6.prototype;
            r4 = Reflect.apply(r7, r8, [r4]);
            r4 = void 0;
            r0 = void 0;
            r9 = {};
            r11 = void 0;
            r10 = r2;
            r7 = Reflect.construct(r6, [r10, r9]);
            r4 = r1[18];
            r6 = Reflect.apply(r4, r0, [r2]);
            r8 = r7.neg;
            r4 = r7.ONE;
            r4 = Reflect.apply(r8, r7, [r4]);
            r8 = Reflect.apply(r6, r0, [r7, r4]);
            r3[0] = r8;
            r4 = Reflect.apply(r6, r0, [r7, r8]);
            r3[1] = r4;
            r4 = r7.neg;
            r4 = Reflect.apply(r4, r7, [r8]);
            r4 = Reflect.apply(r6, r0, [r7, r4]);
            r3[2] = r4;
            r4 = r1[8];
            r4 = r2 + r4;
            r4 = r4 / r5;
            r3[3] = r4;
            r3 = make21428(r3);
            return r3;
          }
          r3 = r1[17];
          return r3;
        }
        r1 = r1[16];
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "Fp.sqrt: expected odd modulus, got ";
      r10 = r1 + r2;
      r2 = void 0;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8764 · validateField
  function make8764(env) {
    return H.capture(function validateField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r3 = r1[0];
              r7 = r3;
              r2 = r1[1];
              r6 = r2;
              r2 = r2[0];
              r5 = void 0;
              r2 = Reflect.apply(r3, r5, [r2]);
              r3 = r2.aobject;
              r2 = "field";
              r2 = Reflect.apply(r3, r5, [r0, r2]);
              r2 = r0.ORDER;
              if (!(typeof r2 === "bigint")) { block = 322; continue; }
              r3 = r7;
              r2 = r6;
              r4 = r2[0];
              r4 = Reflect.apply(r3, r5, [r4]);
              r9 = r4.asafenumber;
              r8 = r0.BYTES;
              r4 = "BYTES";
              r4 = Reflect.apply(r9, r5, [r8, r4]);
              r2 = r2[0];
              r2 = Reflect.apply(r3, r5, [r2]);
              r4 = r2.asafenumber;
              r3 = r0.BITS;
              r2 = "BITS";
              r2 = Reflect.apply(r4, r5, [r3, r2]);
              r2 = r1[20];
              r4 = r2;
              r3 = H.begin(r4);
              r2 = "field.";
            case 145:
              handler = -1;
              r8 = r4;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r5) { block = 211; continue; }
              handler = 204;
              r10 = r1[0];
              r7 = r10;
              r9 = r1[1];
              r6 = r9;
              r9 = r9[0];
              r9 = Reflect.apply(r10, r5, [r9]);
              r10 = r9.afunction;
              r9 = r0[r8];
              r8 = r2 + r8;
              r8 = Reflect.apply(r10, r5, [r9, r8]);
              block = 145; continue;
            case 204:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 211:
              handler = -1;
              r2 = r0.BYTES;
              r3 = 1;
              if (r2 < r3) { block = 291; continue; }
              r2 = r0.BITS;
              if (r2 < r3) { block = 291; continue; }
              r2 = r0.ORDER;
              r1 = r1[3];
              if (r2 <= r1) { block = 250; continue; }
              return r0;
            case 250:
              handler = -1;
              r1 = globalThis;
              r3 = H.globalValue("Error");
              r2 = r0.ORDER;
              r1 = "invalid field: expected ORDER > 1, got ";
              r12 = r1 + r2;
              r2 = void 0;
              r13 = r2;
              r1 = Reflect.construct(r3, [r12]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 291:
              handler = -1;
              r1 = globalThis;
              r3 = H.globalValue("Error");
              r2 = void 0;
              r12 = "invalid field: expected BYTES/BITS > 0";
              r13 = r2;
              r1 = Reflect.construct(r3, [r12]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 322:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("TypeError");
              r0 = r0.ORDER;
              r1 = void 0;
              r3 = "param \"ORDER\" is invalid: expected bigint, got ";
              r0 = typeof r0;
              r12 = r3 + r0;
              r13 = r1;
              r0 = Reflect.construct(r2, [r12]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F8765 · FpPow
  function make8765(env) {
    return H.capture(function FpPow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r8 = arg1;
            r7 = arg3;
            r9 = r15[21];
            r6 = void 0;
            r9 = Reflect.apply(r9, r6, [r8]);
            if (!(typeof r7 === "bigint")) { block = 462; continue; }
            r11 = r15[2];
            if (r7 < r11) { block = 431; continue; }
            if (r7 === r11) { block = 423; continue; }
            r9 = arg2;
            r10 = r15[3];
            if (r7 === r10) { block = 421; continue; }
            r10 = r15[13];
            if (r7 < r10) { block = 337; continue; }
            r14 = [];
            r10 = globalThis;
            r13 = r7;
            if (!(r7 > r11)) { block = 129; continue; }
          case 84:
            r16 = r14.push;
            r17 = H.globalValue("Number");
            r12 = r15[11];
            r12 = r13 & r12;
            r12 = Reflect.apply(r17, r6, [r12]);
            r12 = Reflect.apply(r16, r14, [r12]);
            r12 = r15[6];
            r13 = r13 >> r12;
            r12 = r15[2];
            if (r13 > r12) { block = 84; continue; }
          case 129:
            r10 = H.globalValue("Array");
            r12 = void 0;
            r4 = 16;
            r23 = r12;
            r22 = r4;
            r10 = Reflect.construct(r10, [r22]);
            r13 = H.isObject(r10) ? r10 : r12;
            r10 = r8.ONE;
            r5 = 0;
            r13[r5] = r10;
            r2 = 1;
            r13[r2] = r9;
            r1 = 2;
            r0 = r1;
          case 181:
            r12 = r8.mul;
            r3 = r0 - r2;
            r10 = r13[r3];
            r10 = Reflect.apply(r12, r8, [r10, r9]);
            r13[r0] = r10;
            r0 = r0 + r2;
            if (r0 < r4) { block = 181; continue; }
            r10 = r14.length;
            r0 = r10 - r2;
            r10 = r14[r0];
            r10 = r13[r10];
            r12 = r14.length;
            r1 = r12 - r1;
            r12 = r10;
            r10 = r12;
            if (!(r5 <= r1)) { block = 335; continue; }
          case 248:
            r17 = r8.sqr;
            r18 = r8.sqr;
            r19 = r8.sqr;
            r16 = r8.sqr;
            r16 = Reflect.apply(r16, r8, [r12]);
            r16 = Reflect.apply(r19, r8, [r16]);
            r16 = Reflect.apply(r18, r8, [r16]);
            r19 = Reflect.apply(r17, r8, [r16]);
            r17 = r14[r1];
            r0 = r1;
            r16 = r19;
            if (r17 === r5) { block = 321; continue; }
            r18 = r8.mul;
            r17 = r13[r17];
            r16 = Reflect.apply(r18, r8, [r19, r17]);
          case 321:
            r1 = r0 - r2;
            r12 = r16;
            r10 = r12;
            if (r5 <= r1) { block = 248; continue; }
          case 335:
            return r10;
          case 337:
            r13 = r8.ONE;
            r14 = r9;
            r10 = r13;
            r12 = r7;
            if (!(r12 > r11)) { block = 419; continue; }
          case 356:
            r16 = r15[3];
            r18 = r12 & r16;
            r19 = r14;
            r20 = r13;
            r11 = r12;
            r17 = r20;
            if (!r18) { block = 390; continue; }
            r18 = r8.mul;
            r17 = Reflect.apply(r18, r8, [r20, r19]);
          case 390:
            r18 = r8.sqr;
            r14 = Reflect.apply(r18, r8, [r19]);
            r12 = r11 >> r16;
            r11 = r15[2];
            r13 = r17;
            r10 = r13;
            if (r12 > r11) { block = 356; continue; }
          case 419:
            return r10;
          case 421:
            return r9;
          case 423:
            r8 = r8.ONE;
            return r8;
          case 431:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r9 = void 0;
            r22 = "invalid exponent, negatives unsupported";
            r23 = r9;
            r8 = Reflect.construct(r10, [r22]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 462:
            r8 = globalThis;
            r9 = H.globalValue("TypeError");
            r8 = void 0;
            r10 = "invalid exponent: expected bigint, got ";
            r7 = typeof r7;
            r22 = r10 + r7;
            r23 = r8;
            r7 = Reflect.construct(r9, [r22]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
        }
      }
    }, env);
  }

  // F8766 · FpInvertBatch
  function make8766(env) {
    return H.capture(function FpInvertBatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arguments[2];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = false;
      }
      r4 = env;
      r3 = H.scope(null);
      r7 = arg1;
      r6 = arg2;
      r3[0] = r0;
      r3[1] = r0;
      r5 = r4[21];
      r5 = Reflect.apply(r5, r0, [r7]);
      r5 = r4[0];
      r4 = r4[1];
      r8 = r4[0];
      r8 = Reflect.apply(r5, r0, [r8]);
      r9 = r8.aarray;
      r8 = "nums";
      r8 = Reflect.apply(r9, r0, [r6, r8]);
      r4 = r4[0];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.abool;
      r4 = "passZero";
      r4 = Reflect.apply(r5, r0, [r2, r4]);
      r3[0] = r7;
      r4 = globalThis;
      r8 = H.globalValue("Array");
      r11 = r6.length;
      r5 = void 0;
      r12 = r5;
      r4 = Reflect.construct(r8, [r11]);
      r5 = H.isObject(r4) ? r4 : r5;
      r4 = r5.fill;
      r8 = r2;
      r2 = void 0;
      if (r8) {
        r2 = r7.ZERO;
      }
      r2 = Reflect.apply(r4, r5, [r2]);
      r3[1] = r2;
      r8 = r6.reduce;
      r5 = r7.ONE;
      r4 = make21430(r3);
      r5 = Reflect.apply(r8, r6, [r4, r5]);
      r4 = r7.inv;
      r5 = Reflect.apply(r4, r7, [r5]);
      r4 = r6.reduceRight;
      r3 = make21431(r3);
      r3 = Reflect.apply(r4, r6, [r3, r5]);
      return r2;
    }, env);
  }

  // F8767 · FpDiv
  function make8767(env) {
    return H.capture(function FpDiv(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      r6 = arg3;
      r2 = r1[21];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r4]);
      r3 = r4.mul;
      if (!(typeof r6 === "bigint")) {
        r2 = r4.inv;
        r2 = Reflect.apply(r2, r4, [r6]);
      } else {
        r5 = r1[15];
        r1 = r4.ORDER;
        r2 = Reflect.apply(r5, r0, [r6, r1]);
      }
      r1 = arg2;
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F8768 · FpLegendre
  function make8768(env) {
    return H.capture(function FpLegendre(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r10 = arg1;
      r5 = r4[21];
      r3 = void 0;
      r5 = Reflect.apply(r5, r3, [r10]);
      r5 = r10.ORDER;
      r8 = r4[3];
      r7 = r5 & r8;
      r6 = r4[2];
      if (!(r7 === r6)) {
        r7 = arg2;
        r6 = r10.ORDER;
        r6 = r6 - r8;
        r4 = r4[4];
        r6 = r6 / r4;
        r4 = r10.pow;
        r9 = Reflect.apply(r4, r10, [r7, r6]);
        r6 = r10.eql;
        r4 = r10.ONE;
        r6 = Reflect.apply(r6, r10, [r9, r4]);
        r7 = r10.eql;
        r4 = r10.ZERO;
        r4 = Reflect.apply(r7, r10, [r9, r4]);
        r8 = r10.eql;
        r11 = r10.neg;
        r7 = r10.ONE;
        r7 = Reflect.apply(r11, r10, [r7]);
        r7 = Reflect.apply(r8, r10, [r9, r7]);
        if (!(r6)) {
          if (!(r4)) {
            if (!(r7)) {
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r13 = "invalid Legendre symbol result";
              r14 = r8;
              r7 = Reflect.construct(r9, [r13]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            }
          }
        }
        r0 = 1;
        if (!(r6)) {
          r1 = -1;
          if (r4) {
            r1 = 0;
          }
          r0 = r1;
        }
        return r0;
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r4 = "FpLegendre: expected odd modulus, got ";
      r13 = r4 + r5;
      r5 = void 0;
      r14 = r5;
      r4 = Reflect.construct(r6, [r13]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F8769 · FpIsSquare
  function make8769(env) {
    return H.capture(function FpIsSquare(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r10 = arg1;
      r5 = r4[21];
      r3 = void 0;
      r5 = Reflect.apply(r5, r3, [r10]);
      r5 = r10.ORDER;
      r8 = r4[3];
      r7 = r5 & r8;
      r6 = r4[2];
      if (!(r7 === r6)) {
        r7 = arg2;
        r6 = r10.ORDER;
        r6 = r6 - r8;
        r4 = r4[4];
        r6 = r6 / r4;
        r4 = r10.pow;
        r9 = Reflect.apply(r4, r10, [r7, r6]);
        r6 = r10.eql;
        r4 = r10.ONE;
        r6 = Reflect.apply(r6, r10, [r9, r4]);
        r7 = r10.eql;
        r4 = r10.ZERO;
        r4 = Reflect.apply(r7, r10, [r9, r4]);
        r8 = r10.eql;
        r11 = r10.neg;
        r7 = r10.ONE;
        r7 = Reflect.apply(r11, r10, [r7]);
        r7 = Reflect.apply(r8, r10, [r9, r7]);
        if (!(r6)) {
          if (!(r4)) {
            if (!(r7)) {
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r13 = "invalid Legendre symbol result";
              r14 = r8;
              r7 = Reflect.construct(r9, [r13]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            }
          }
        }
        r1 = 1;
        if (!(r6)) {
          r0 = -1;
          if (r4) {
            r0 = 0;
          }
          r1 = r0;
        }
        r0 = -1;
        r3 = r1 !== r0;
        return r3;
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r4 = "FpLegendre: expected odd modulus, got ";
      r13 = r4 + r5;
      r5 = void 0;
      r14 = r5;
      r4 = Reflect.construct(r6, [r13]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F8770 · nLength
  function make8770(env) {
    return H.capture(function nLength(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg2;
            r1 = void 0;
            r2 = r5 !== r1;
            if (!r2) { block = 43; continue; }
            r6 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.anumber;
            r4 = Reflect.apply(r4, r1, [r5]);
          case 43:
            r4 = arg1;
            r6 = r3[2];
            if (r4 <= r6) { block = 255; continue; }
            if (!r2) { block = 70; continue; }
            r0 = 1;
            if (r5 < r0) { block = 220; continue; }
          case 70:
            r6 = r3[0];
            r3 = r3[1];
            r3 = r3[0];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.bitLen;
            r10 = Reflect.apply(r3, r1, [r4]);
            if (!r2) { block = 105; continue; }
            if (r5 < r10) { block = 156; continue; }
          case 105:
            r7 = r10;
            if (!r2) { block = 114; continue; }
            r7 = r5;
          case 114:
            r3 = globalThis;
            r6 = H.globalValue("Math");
            r3 = r6.ceil;
            r0 = 8;
            r0 = r7 / r0;
            r6 = Reflect.apply(r3, r6, [r0]);
            r3 = {nBitLength: null, nByteLength: null};
            r3.nBitLength = r7;
            r3.nByteLength = r6;
            return r3;
          case 156:
            r3 = globalThis;
            r7 = H.globalValue("Error");
            r3 = H.globalValue("HermesInternal");
            r9 = r3.concat;
            r11 = ")";
            r13 = ") >= bitLen(n) (";
            r15 = "invalid n length: expected nBitLength (";
            r14 = r5;
            r12 = r10;
            r14 = Reflect.apply(r9, r15, [r14, r13, r12, r11]);
            r6 = void 0;
            r15 = r6;
            r3 = Reflect.construct(r7, [r14]);
            r3 = H.isObject(r3) ? r3 : r6;
            throw r3;
          case 220:
            r3 = globalThis;
            r6 = H.globalValue("Error");
            r3 = "invalid n length: expected positive bit length, got ";
            r14 = r3 + r5;
            r5 = void 0;
            r15 = r5;
            r3 = Reflect.construct(r6, [r14]);
            r3 = H.isObject(r3) ? r3 : r5;
            throw r3;
          case 255:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r3 = "invalid n length: expected positive n, got ";
            r14 = r3 + r4;
            r4 = void 0;
            r15 = r4;
            r3 = Reflect.construct(r5, [r14]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F8771 · Field
  function make8771(env) {
    return H.capture(function Field(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = {};
      }
      r1 = env;
      r2 = arg1;
      r4 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.freeze;
      r1 = r1[24];
      r4 = r1.prototype;
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = void 0;
      r9 = void 0;
      r8 = r2;
      r7 = r3;
      r1 = Reflect.construct(r1, [r8, r7]);
      return r1;
    }, env);
  }

  // F8772 · FpSqrtOdd
  function make8772(env) {
    return H.capture(function FpSqrtOdd(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r1 = r1[21];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.isOdd;
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r5 = "Field doesn't have isOdd";
        r6 = r2;
        r1 = Reflect.construct(r3, [r5]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r2 = arg2;
      r1 = r4.sqrt;
      r3 = Reflect.apply(r1, r4, [r2]);
      r1 = r4.isOdd;
      r2 = Reflect.apply(r1, r4, [r3]);
      r1 = r3;
      if (!(r2)) {
        r2 = r4.neg;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      return r1;
    }, env);
  }

  // F8773 · FpSqrtEven
  function make8773(env) {
    return H.capture(function FpSqrtEven(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r1 = r1[21];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.isOdd;
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r5 = "Field doesn't have isOdd";
        r6 = r2;
        r1 = Reflect.construct(r3, [r5]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r2 = arg2;
      r1 = r4.sqrt;
      r3 = Reflect.apply(r1, r4, [r2]);
      r1 = r4.isOdd;
      r2 = Reflect.apply(r1, r4, [r3]);
      r1 = r3;
      if (r2) {
        r2 = r4.neg;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      return r1;
    }, env);
  }

  // F8774 · getFieldBytesLength
  function make8774(env) {
    return H.capture(function getFieldBytesLength(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (!(!(typeof r4 === "bigint"))) {
        r3 = env;
        r2 = r3[3];
        if (!(r4 <= r2)) {
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[0];
          r1 = void 0;
          r3 = Reflect.apply(r5, r1, [r3]);
          r3 = r3.bitLen;
          r2 = r4 - r2;
          r4 = Reflect.apply(r3, r1, [r2]);
          r2 = globalThis;
          r3 = H.globalValue("Math");
          r2 = r3.ceil;
          r0 = 8;
          r0 = r4 / r0;
          r2 = Reflect.apply(r2, r3, [r0]);
          return r2;
        }
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r6 = "field order must be greater than 1";
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "field order must be bigint";
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8775 · getMinHashLength
  function make8775(env) {
    return H.capture(function getMinHashLength(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (!(!(typeof r4 === "bigint"))) {
        r3 = env;
        r2 = r3[3];
        if (!(r4 <= r2)) {
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[0];
          r1 = void 0;
          r3 = Reflect.apply(r5, r1, [r3]);
          r3 = r3.bitLen;
          r2 = r4 - r2;
          r5 = Reflect.apply(r3, r1, [r2]);
          r2 = globalThis;
          r4 = H.globalValue("Math");
          r3 = r4.ceil;
          r0 = 8;
          r0 = r5 / r0;
          r3 = Reflect.apply(r3, r4, [r0]);
          r4 = H.globalValue("Math");
          r2 = r4.ceil;
          r0 = 2;
          r0 = r3 / r0;
          r2 = Reflect.apply(r2, r4, [r0]);
          r2 = r3 + r2;
          return r2;
        }
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r6 = "field order must be greater than 1";
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "field order must be bigint";
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8776 · mapHashToField
  function make8776(env) {
    return H.capture(function mapHashToField(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r4 = arguments[2];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r4 = false;
      }
      r14 = env;
      r16 = arg1;
      r10 = arg2;
      r12 = r14[0];
      r7 = r14[1];
      r5 = r7[0];
      r5 = Reflect.apply(r12, r2, [r5]);
      r5 = r5.abytes;
      r5 = Reflect.apply(r5, r2, [r16]);
      r5 = r7[0];
      r5 = Reflect.apply(r12, r2, [r5]);
      r6 = r5.abool;
      r5 = "isLE";
      r5 = Reflect.apply(r6, r2, [r4, r5]);
      r6 = r16.length;
      r5 = r4;
      if (!(!(typeof r10 === "bigint"))) {
        r13 = r14[3];
        if (!(r10 <= r13)) {
          r4 = r7[0];
          r4 = Reflect.apply(r12, r2, [r4]);
          r8 = r4.bitLen;
          r4 = r10 - r13;
          r11 = Reflect.apply(r8, r2, [r4]);
          r4 = globalThis;
          r9 = H.globalValue("Math");
          r8 = r9.ceil;
          r0 = 8;
          r1 = r11 / r0;
          r11 = Reflect.apply(r8, r9, [r1]);
          r15 = H.globalValue("Math");
          r9 = r15.max;
          if (!(!(typeof r10 === "bigint"))) {
            if (!(r10 <= r13)) {
              r8 = r7[0];
              r8 = Reflect.apply(r12, r2, [r8]);
              r17 = r8.bitLen;
              r8 = r10 - r13;
              r18 = Reflect.apply(r17, r2, [r8]);
              r17 = H.globalValue("Math");
              r8 = r17.ceil;
              r0 = r18 / r0;
              r17 = Reflect.apply(r8, r17, [r0]);
              r18 = H.globalValue("Math");
              r8 = r18.ceil;
              r0 = 2;
              r0 = r17 / r0;
              r8 = Reflect.apply(r8, r18, [r0]);
              r8 = r17 + r8;
              r0 = 16;
              r8 = Reflect.apply(r9, r15, [r8, r0]);
              if (!(r6 < r8)) {
                r0 = 1024;
                if (!(r6 > r0)) {
                  r9 = r7[0];
                  r15 = Reflect.apply(r12, r2, [r9]);
                  if (!(r5)) {
                    r9 = r15.bytesToNumberBE;
                    r9 = Reflect.apply(r9, r2, [r16]);
                  } else {
                    r15 = r15.bytesToNumberLE;
                    r9 = Reflect.apply(r15, r2, [r16]);
                  }
                  r10 = r10 - r13;
                  r15 = r14[2];
                  if (!(r10 <= r15)) {
                    r14 = r9 % r10;
                    r9 = r14;
                    if (!(r9 >= r15)) {
                      r9 = r10 + r14;
                    }
                    r9 = r9 + r13;
                    r7 = r7[0];
                    r7 = Reflect.apply(r12, r2, [r7]);
                    if (!(r5)) {
                      r5 = r7.numberToBytesBE;
                      r5 = Reflect.apply(r5, r2, [r9, r11]);
                    } else {
                      r7 = r7.numberToBytesLE;
                      r5 = Reflect.apply(r7, r2, [r9, r11]);
                    }
                    return r5;
                  }
                  r9 = H.globalValue("Error");
                  r7 = void 0;
                  r5 = "mod: expected positive modulus, got ";
                  r20 = r5 + r10;
                  r21 = r7;
                  r5 = Reflect.construct(r9, [r20]);
                  r5 = H.isObject(r5) ? r5 : r7;
                  throw r5;
                }
              }
              r7 = H.globalValue("Error");
              r5 = "expected ";
              r8 = r5 + r8;
              r5 = "-1024 bytes of input, got ";
              r5 = r8 + r5;
              r20 = r5 + r6;
              r6 = void 0;
              r21 = r6;
              r5 = Reflect.construct(r7, [r20]);
              r5 = H.isObject(r5) ? r5 : r6;
              throw r5;
            }
            r7 = H.globalValue("Error");
            r6 = void 0;
            r20 = "field order must be greater than 1";
            r21 = r6;
            r5 = Reflect.construct(r7, [r20]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          }
          r6 = H.globalValue("Error");
          r5 = void 0;
          r20 = "field order must be bigint";
          r21 = r5;
          r4 = Reflect.construct(r6, [r20]);
          r4 = H.isObject(r4) ? r4 : r5;
          throw r4;
        }
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r20 = "field order must be greater than 1";
        r21 = r5;
        r4 = Reflect.construct(r6, [r20]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r5 = void 0;
      r20 = "field order must be bigint";
      r21 = r5;
      r4 = Reflect.construct(r6, [r20]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F8777 · isNegativeLE
  function make8777(env) {
    return H.capture(function isNegativeLE(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg2;
      r5 = r3[2];
      if (!(r2 <= r5)) {
        r1 = arg1;
        r4 = r1 % r2;
        r1 = r4;
        if (!(r1 >= r5)) {
          r1 = r2 + r4;
        }
        r3 = r3[3];
        r1 = r1 & r3;
        r0 = r1 === r3;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "mod: expected positive modulus, got ";
      r6 = r1 + r2;
      r2 = void 0;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8778 · _Field
  function make8778(env) {
    return H.capture(function _Field(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = env;
      r3 = new.target;
      r3 = r3.prototype;
      r3 = Object.setPrototypeOf({ZERO: null, ONE: null}, r3);
      r4 = r5[2];
      r3.ZERO = r4;
      r6 = r5[3];
      r3.ONE = r6;
      r10 = arguments[1];
      r1 = void 0;
      if (!(!(r10 === r1))) {
        r10 = {};
      }
      r4 = arg1;
      if (!(r4 <= r6)) {
        r2 = false;
        r3.isLE = r2;
        r7 = r5[0];
        r6 = r5[1];
        r8 = r6[0];
        r8 = Reflect.apply(r7, r1, [r8]);
        r11 = r8.validateObject;
        r9 = {BITS: "number", sqrt: "function", isLE: "boolean", allowedLengths: "object", modFromBytes: "boolean"};
        r8 = {};
        r8 = Reflect.apply(r11, r1, [r10, r8, r9]);
        r8 = r6[0];
        r8 = Reflect.apply(r7, r1, [r8]);
        r9 = r8._getOwnOption;
        r8 = "BITS";
        r9 = Reflect.apply(r9, r1, [r10, r8]);
        r8 = r6[0];
        r8 = Reflect.apply(r7, r1, [r8]);
        r8 = r8._getOwnOption;
        r13 = "sqrt";
        r14 = Reflect.apply(r8, r1, [r10, r13]);
        r8 = r6[0];
        r8 = Reflect.apply(r7, r1, [r8]);
        r11 = r8._getOwnOption;
        r8 = "isLE";
        r8 = Reflect.apply(r11, r1, [r10, r8]);
        r11 = r6[0];
        r11 = Reflect.apply(r7, r1, [r11]);
        r12 = r11._getOwnOption;
        r11 = "allowedLengths";
        r11 = Reflect.apply(r12, r1, [r10, r11]);
        r6 = r6[0];
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = r6._getOwnOption;
        r6 = "modFromBytes";
        r7 = Reflect.apply(r7, r1, [r10, r6]);
        r6 = void 0;
        if (!(!(typeof r9 === "number"))) {
          r6 = r9;
        }
        if (!(!(typeof r14 === "function"))) {
          r9 = globalThis;
          r12 = H.globalValue("Object");
          r10 = r12.defineProperty;
          r9 = {value: null, enumerable: true};
          r9.value = r14;
          r9 = Reflect.apply(r10, r12, [r3, r13, r9]);
        }
        if (!(!(typeof r8 === "boolean"))) {
          r3.isLE = r8;
        }
        if (r11) {
          r8 = globalThis;
          r10 = H.globalValue("Object");
          r9 = r10.freeze;
          r8 = r11.slice;
          r8 = Reflect.apply(r8, r11, []);
          r8 = Reflect.apply(r9, r10, [r8]);
          r3._lengths = r8;
        }
        if (!(!(typeof r7 === "boolean"))) {
          r3._mod = r7;
        }
        r5 = r5[22];
        r5 = Reflect.apply(r5, r1, [r4, r6]);
        r6 = r5.nBitLength;
        r5 = r5.nByteLength;
        r0 = 2048;
        if (!(r5 > r0)) {
          r3.ORDER = r4;
          r3.BITS = r6;
          r3.BYTES = r5;
          r5 = globalThis;
          r6 = H.globalValue("Object");
          r5 = r6.freeze;
          r5 = Reflect.apply(r5, r6, [r3]);
          return r3;
        }
        r3 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r17 = "invalid field: expected ORDER of <= 2048 bytes";
        r18 = r5;
        r3 = Reflect.construct(r6, [r17]);
        r3 = H.isObject(r3) ? r3 : r5;
        throw r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r3 = "invalid field: expected ORDER > 1, got ";
      r17 = r3 + r4;
      r4 = void 0;
      r18 = r4;
      r3 = Reflect.construct(r5, [r17]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8779 · create
  function make8779(env) {
    return H.capture(function create(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = this;
      r1 = r0.ORDER;
      r0 = env;
      r3 = r0[2];
      if (!(r1 <= r3)) {
        r0 = arg1;
        r2 = r0 % r1;
        r0 = r2;
        if (!(r0 >= r3)) {
          r0 = r1 + r2;
        }
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r0 = "mod: expected positive modulus, got ";
      r4 = r0 + r1;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8780 · isValid
  function make8780(env) {
    return H.capture(function isValid(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (!(!(typeof r2 === "bigint"))) {
        r3 = env;
        r3 = r3[2];
        r0 = r3 <= r2;
        if (r0) {
          r3 = this;
          r3 = r3.ORDER;
          r0 = r2 < r3;
        }
        return r0;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r5 = "invalid field element: expected bigint, got ";
      r2 = typeof r2;
      r6 = r5 + r2;
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8781 · is0
  function make8781(env) {
    return H.capture(function is0(arg1) {
      "use strict";
      const value = env[2];
      return arg1 === value;
    }, env);
  }

  // F8782 · isValidNot0
  function make8782(env) {
    return H.capture(function isValidNot0(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = arg1;
      r0 = r3.is0;
      r1 = Reflect.apply(r0, r3, [r2]);
      r0 = !r1;
      if (!(r1)) {
        r1 = r3.isValid;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F8783 · isOdd
  function make8783(env) {
    return H.capture(function isOdd(arg1) {
      "use strict";
      const value = env[3];
      const value2 = arg1 & value;
      return value2 === value;
    }, env);
  }

  // F8784 · neg
  function make8784(env) {
    return H.capture(function neg(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r0 = -r0;
      r1 = this;
      r1 = r1.ORDER;
      r2 = env;
      r3 = r2[2];
      if (!(r1 <= r3)) {
        r2 = r0 % r1;
        r0 = r2;
        if (!(r0 >= r3)) {
          r0 = r1 + r2;
        }
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r0 = "mod: expected positive modulus, got ";
      r4 = r0 + r1;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8785 · eql
  function make8785(env) {
    return H.capture(function eql(arg1, arg2) {
      "use strict";
      return arg1 === arg2;
    }, env);
  }

  // F8786 · sqr
  function make8786(env) {
    return H.capture(function sqr(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r0 = r0 * r0;
      r1 = this;
      r1 = r1.ORDER;
      r2 = env;
      r3 = r2[2];
      if (!(r1 <= r3)) {
        r2 = r0 % r1;
        r0 = r2;
        if (!(r0 >= r3)) {
          r0 = r1 + r2;
        }
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r0 = "mod: expected positive modulus, got ";
      r4 = r0 + r1;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8787 · add
  function make8787(env) {
    return H.capture(function add(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg2;
      r0 = arg1;
      r0 = r0 + r1;
      r1 = this;
      r1 = r1.ORDER;
      r2 = env;
      r3 = r2[2];
      if (!(r1 <= r3)) {
        r2 = r0 % r1;
        r0 = r2;
        if (!(r0 >= r3)) {
          r0 = r1 + r2;
        }
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r0 = "mod: expected positive modulus, got ";
      r4 = r0 + r1;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8788 · sub
  function make8788(env) {
    return H.capture(function sub(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg2;
      r0 = arg1;
      r0 = r0 - r1;
      r1 = this;
      r1 = r1.ORDER;
      r2 = env;
      r3 = r2[2];
      if (!(r1 <= r3)) {
        r2 = r0 % r1;
        r0 = r2;
        if (!(r0 >= r3)) {
          r0 = r1 + r2;
        }
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r0 = "mod: expected positive modulus, got ";
      r4 = r0 + r1;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8789 · mul
  function make8789(env) {
    return H.capture(function mul(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg2;
      r0 = arg1;
      r0 = r0 * r1;
      r1 = this;
      r1 = r1.ORDER;
      r2 = env;
      r3 = r2[2];
      if (!(r1 <= r3)) {
        r2 = r0 % r1;
        r0 = r2;
        if (!(r0 >= r3)) {
          r0 = r1 + r2;
        }
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r0 = "mod: expected positive modulus, got ";
      r4 = r0 + r1;
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8790 · pow
  function make8790(env) {
    return H.capture(function pow(arg1, arg2) {
      "use strict";
      const value = env[14];
      const get_ORDER = this.ORDER;
      return value(arg1, arg2, get_ORDER);
    }, env);
  }

  // F8791 · div
  function make8791(env) {
    return H.capture(function div(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r3 = env;
      r5 = r3[15];
      r4 = r2.ORDER;
      r0 = void 0;
      r1 = arg2;
      r4 = Reflect.apply(r5, r0, [r1, r4]);
      r1 = arg1;
      r1 = r1 * r4;
      r2 = r2.ORDER;
      r4 = r3[2];
      if (!(r2 <= r4)) {
        r3 = r1 % r2;
        r1 = r3;
        if (!(r1 >= r4)) {
          r1 = r2 + r3;
        }
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "mod: expected positive modulus, got ";
      r7 = r1 + r2;
      r2 = void 0;
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8792 · sqrN
  function make8792(env) {
    return H.capture(function sqrN(arg1) {
      "use strict";
      return arg1 * arg1;
    }, env);
  }

  // F8793 · addN
  function make8793(env) {
    return H.capture(function addN(arg1, arg2) {
      "use strict";
      return arg1 + arg2;
    }, env);
  }

  // F8794 · subN
  function make8794(env) {
    return H.capture(function subN(arg1, arg2) {
      "use strict";
      return arg1 - arg2;
    }, env);
  }

  // F8795 · mulN
  function make8795(env) {
    return H.capture(function mulN(arg1, arg2) {
      "use strict";
      return arg1 * arg2;
    }, env);
  }

  // F8796 · inv
  function make8796(env) {
    return H.capture(function inv(arg1) {
      "use strict";
      const value = env[15];
      const get_ORDER = this.ORDER;
      return value(arg1, get_ORDER);
    }, env);
  }

  // F8797 · sqrt
  function make8797(env) {
    return H.capture(function sqrt(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = this;
      r1 = env;
      r5 = r1[23];
      r2 = r5.get;
      r2 = Reflect.apply(r2, r5, [r3]);
      if (!(r2)) {
        r4 = r5.set;
        r6 = r1[19];
        r1 = r3.ORDER;
        r0 = void 0;
        r1 = Reflect.apply(r6, r0, [r1]);
        r4 = Reflect.apply(r4, r5, [r3, r1]);
        r2 = r1;
      }
      r1 = arg1;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F8798 · toBytes
  function make8798(env) {
    return H.capture(function toBytes(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r3 = env;
      r4 = arg1;
      r1 = r2.isLE;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      if (!(r1)) {
        r5 = r3.numberToBytesBE;
        r1 = r2.BYTES;
        r1 = Reflect.apply(r5, r0, [r4, r1]);
      } else {
        r3 = r3.numberToBytesLE;
        r2 = r2.BYTES;
        r1 = Reflect.apply(r3, r0, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F8799 · fromBytes
  function make8799(env) {
    return H.capture(function fromBytes(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arguments[1];
            r1 = void 0;
            if (!(r4 === r1)) { block = 11; continue; }
            r4 = false;
          case 11:
            r10 = this;
            r12 = env;
            r3 = arg1;
            r14 = r12[0];
            r5 = r12[1];
            r6 = r5[0];
            r6 = Reflect.apply(r14, r1, [r6]);
            r6 = r6.abytes;
            r6 = Reflect.apply(r6, r1, [r3]);
            r6 = r5[0];
            r6 = Reflect.apply(r14, r1, [r6]);
            r7 = r6.abool;
            r6 = "skipValidation";
            r6 = Reflect.apply(r7, r1, [r4, r6]);
            r6 = r10._lengths;
            r8 = r10.BYTES;
            r11 = r10.isLE;
            r7 = r10.ORDER;
            r13 = r10._mod;
            r9 = r4;
            r4 = r3;
            if (!r6) { block = 221; continue; }
            r15 = r3.length;
            r0 = 1;
            if (r15 < r0) { block = 440; continue; }
            r16 = r6.includes;
            r15 = r3.length;
            r15 = Reflect.apply(r16, r6, [r15]);
            if (!r15) { block = 440; continue; }
            r15 = r3.length;
            if (r15 > r8) { block = 440; continue; }
            r15 = globalThis;
            r15 = H.globalValue("Uint8Array");
            r16 = void 0;
            r22 = r16;
            r21 = r8;
            r15 = Reflect.construct(r15, [r21]);
            r15 = H.isObject(r15) ? r15 : r16;
            r17 = r15.set;
            r16 = 0;
            if (r11) { block = 212; continue; }
            r19 = r15.length;
            r18 = r3.length;
            r16 = r19 - r18;
          case 212:
            r16 = Reflect.apply(r17, r15, [r3, r16]);
            r4 = r15;
          case 221:
            r15 = r4.length;
            if (!(r15 === r8)) { block = 386; continue; }
            r5 = r5[0];
            r5 = Reflect.apply(r14, r1, [r5]);
            if (r11) { block = 258; continue; }
            r11 = r5.bytesToNumberBE;
            r11 = Reflect.apply(r11, r1, [r4]);
            block = 269; continue;
          case 258:
            r5 = r5.bytesToNumberLE;
            r11 = Reflect.apply(r5, r1, [r4]);
          case 269:
            r5 = r11;
            if (!r13) { block = 301; continue; }
            r13 = r12[2];
            if (r7 <= r13) { block = 351; continue; }
            r12 = r11 % r7;
            r11 = r12;
            if (r11 >= r13) { block = 298; continue; }
            r11 = r7 + r12;
          case 298:
            r5 = r11;
          case 301:
            if (r9) { block = 349; continue; }
            r9 = r10.isValid;
            r9 = Reflect.apply(r9, r10, [r5]);
            if (r9) { block = 349; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Error");
            r10 = void 0;
            r21 = "invalid field element: outside of range 0..ORDER";
            r22 = r10;
            r9 = Reflect.construct(r11, [r21]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 349:
            return r5;
          case 351:
            r5 = globalThis;
            r9 = H.globalValue("Error");
            r5 = "mod: expected positive modulus, got ";
            r21 = r5 + r7;
            r7 = void 0;
            r22 = r7;
            r5 = Reflect.construct(r9, [r21]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          case 386:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r5 = "Field.fromBytes: expected ";
            r8 = r5 + r8;
            r5 = r4.length;
            r4 = " bytes, got ";
            r4 = r8 + r4;
            r21 = r4 + r5;
            r5 = void 0;
            r22 = r5;
            r4 = Reflect.construct(r7, [r21]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 440:
            r4 = globalThis;
            r5 = H.globalValue("Error");
            r4 = "Field.fromBytes: expected ";
            r6 = r4 + r6;
            r4 = r3.length;
            r3 = " bytes, got ";
            r3 = r6 + r3;
            r21 = r3 + r4;
            r4 = void 0;
            r22 = r4;
            r3 = Reflect.construct(r5, [r21]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F8800 · invertBatch
  function make8800(env) {
    return H.capture(function invertBatch(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[21];
      value(this);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_aarray = value5.aarray;
      get_aarray(arg1, "nums");
      const value6 = value3[0];
      const value7 = value2(value6);
      const get_abool = value7.abool;
      get_abool(true, "passZero");
      scope[0] = this;
      const global_Array = H.globalValue("Array");
      const get_length = arg1.length;
      const value8 = Reflect.construct(global_Array, [get_length]);
      const value9 = H.isObject(value8) ? value8 : void 0;
      const get_fill = value9.fill;
      const get_ZERO = this.ZERO;
      const value10 = Reflect.apply(get_fill, value9, [get_ZERO]);
      scope[1] = value10;
      const get_reduce = arg1.reduce;
      const get_ONE = this.ONE;
      const value11 = make21430(scope);
      const value12 = Reflect.apply(get_reduce, arg1, [value11, get_ONE]);
      const get_inv = this.inv;
      const value13 = Reflect.apply(get_inv, this, [value12]);
      const get_reduceRight = arg1.reduceRight;
      const value14 = make21431(scope);
      Reflect.apply(get_reduceRight, arg1, [value14, value13]);
      return value10;
    }, env);
  }

  // F8801 · cmov
  function make8801(env) {
    return H.capture(function cmov(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = arg1;
      r2 = arg3;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.abool;
      r3 = "condition";
      r3 = Reflect.apply(r4, r0, [r2, r3]);
      if (r2) {
        r1 = arg2;
      }
      return r1;
    }, env);
  }

  // F21428
  function make21428(env) {
    return H.capture(function fn21428(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r0 = env;
      r4 = arg1;
      r3 = arg2;
      r2 = r4.pow;
      r1 = r0[3];
      r8 = Reflect.apply(r2, r4, [r3, r1]);
      r2 = r4.mul;
      r1 = r0[0];
      r7 = Reflect.apply(r2, r4, [r8, r1]);
      r2 = r4.mul;
      r1 = r0[1];
      r6 = Reflect.apply(r2, r4, [r8, r1]);
      r1 = r4.mul;
      r0 = r0[2];
      r2 = Reflect.apply(r1, r4, [r8, r0]);
      r1 = r4.eql;
      r0 = r4.sqr;
      r0 = Reflect.apply(r0, r4, [r7]);
      r5 = Reflect.apply(r1, r4, [r0, r3]);
      r1 = r4.eql;
      r0 = r4.sqr;
      r0 = Reflect.apply(r0, r4, [r6]);
      r1 = Reflect.apply(r1, r4, [r0, r3]);
      r0 = r4.cmov;
      r5 = Reflect.apply(r0, r4, [r8, r7, r5]);
      r0 = r4.cmov;
      r2 = Reflect.apply(r0, r4, [r2, r6, r1]);
      r1 = r4.eql;
      r0 = r4.sqr;
      r0 = Reflect.apply(r0, r4, [r2]);
      r1 = Reflect.apply(r1, r4, [r0, r3]);
      r0 = r4.cmov;
      r0 = Reflect.apply(r0, r4, [r5, r2, r1]);
      r2 = r4.eql;
      r1 = r4.sqr;
      r1 = Reflect.apply(r1, r4, [r0]);
      r1 = Reflect.apply(r2, r4, [r1, r3]);
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r11 = "Cannot find square root";
        r12 = r2;
        r1 = Reflect.construct(r3, [r11]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      return r0;
    }, env);
  }

  // F21429 · tonelliSlow
  function make21429(env) {
    return H.capture(function tonelliSlow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg1;
            r7 = arg2;
            r8 = r16.is0;
            r8 = Reflect.apply(r8, r16, [r7]);
            if (r8) { block = 670; continue; }
            r15 = env.p;
            r8 = r15[21];
            r6 = void 0;
            r8 = Reflect.apply(r8, r6, [r16]);
            r9 = r16.ORDER;
            r10 = r15[3];
            r11 = r9 & r10;
            r8 = r15[2];
            if (r11 === r8) { block = 635; continue; }
            r8 = r16.ORDER;
            r10 = r8 - r10;
            r8 = r15[4];
            r10 = r10 / r8;
            r8 = r16.pow;
            r13 = Reflect.apply(r8, r16, [r7, r10]);
            r10 = r16.eql;
            r8 = r16.ONE;
            r10 = Reflect.apply(r10, r16, [r13, r8]);
            r11 = r16.eql;
            r8 = r16.ZERO;
            r8 = Reflect.apply(r11, r16, [r13, r8]);
            r12 = r16.eql;
            r14 = r16.neg;
            r11 = r16.ONE;
            r11 = Reflect.apply(r14, r16, [r11]);
            r11 = Reflect.apply(r12, r16, [r13, r11]);
            if (r10) { block = 197; continue; }
            if (r8) { block = 197; continue; }
            if (r11) { block = 197; continue; }
            r11 = globalThis;
            r13 = H.globalValue("Error");
            r12 = void 0;
            r24 = "invalid Legendre symbol result";
            r25 = r12;
            r11 = Reflect.construct(r13, [r24]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 197:
            r3 = 1;
            r2 = r3;
            if (r10) { block = 220; continue; }
            r0 = -1;
            if (!r8) { block = 217; continue; }
            r0 = 0;
          case 217:
            r2 = r0;
          case 220:
            if (!(r2 === r3)) { block = 604; continue; }
            r8 = env;
            r4 = r8[1];
            r12 = r16.mul;
            r11 = r16.ONE;
            r10 = r8[2];
            r12 = Reflect.apply(r12, r16, [r11, r10]);
            r11 = r16.pow;
            r10 = r8[0];
            r13 = Reflect.apply(r11, r16, [r7, r10]);
            r10 = r16.pow;
            r8 = r8[3];
            r14 = Reflect.apply(r10, r16, [r7, r8]);
            r11 = r16.eql;
            r10 = r16.ONE;
            r11 = Reflect.apply(r11, r16, [r13, r10]);
            r10 = globalThis;
            r8 = r14;
            if (r11) { block = 602; continue; }
          case 316:
            r11 = r16.is0;
            r11 = Reflect.apply(r11, r16, [r13]);
            r20 = r14;
            r19 = r13;
            r18 = r12;
            r5 = r4;
            if (r11) { block = 573; continue; }
            r11 = r16.sqr;
            r17 = Reflect.apply(r11, r16, [r19]);
            r21 = r16.eql;
            r11 = r16.ONE;
            r11 = Reflect.apply(r21, r16, [r17, r11]);
            r0 = r3;
            r2 = r0;
            if (r11) { block = 463; continue; }
          case 383:
            r1 = r0 + r3;
            r11 = r16.sqr;
            r21 = Reflect.apply(r11, r16, [r17]);
            if (r1 === r5) { block = 434; continue; }
            r22 = r16.eql;
            r11 = r16.ONE;
            r11 = Reflect.apply(r22, r16, [r21, r11]);
            r17 = r21;
            r0 = r1;
            r2 = r0;
            if (r11) { block = 463; continue; }
            block = 383; continue;
          case 434:
            r21 = H.globalValue("Error");
            r17 = void 0;
            r24 = "Cannot find square root";
            r25 = r17;
            r11 = Reflect.construct(r21, [r24]);
            r11 = H.isObject(r11) ? r11 : r17;
            throw r11;
          case 463:
            r17 = r15[3];
            r11 = H.globalValue("BigInt");
            r0 = r5 - r2;
            r0 = r0 - r3;
            r11 = Reflect.apply(r11, r6, [r0]);
            r17 = r17 << r11;
            r11 = r16.pow;
            r17 = Reflect.apply(r11, r16, [r18, r17]);
            r11 = r16.sqr;
            r18 = Reflect.apply(r11, r16, [r17]);
            r11 = r16.mul;
            r19 = Reflect.apply(r11, r16, [r19, r18]);
            r11 = r16.mul;
            r14 = Reflect.apply(r11, r16, [r20, r17]);
            r20 = r16.eql;
            r11 = r16.ONE;
            r11 = Reflect.apply(r20, r16, [r19, r11]);
            r4 = r2;
            r13 = r19;
            r12 = r18;
            r8 = r14;
            if (r11) { block = 602; continue; }
            block = 316; continue;
          case 573:
            r12 = H.globalValue("Error");
            r11 = void 0;
            r24 = "Cannot find square root: probably non-prime P";
            r25 = r11;
            r10 = Reflect.construct(r12, [r24]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 602:
            return r8;
          case 604:
            r8 = globalThis;
            r11 = H.globalValue("Error");
            r10 = void 0;
            r24 = "Cannot find square root";
            r25 = r10;
            r8 = Reflect.construct(r11, [r24]);
            r8 = H.isObject(r8) ? r8 : r10;
            throw r8;
          case 635:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r8 = "FpLegendre: expected odd modulus, got ";
            r24 = r8 + r9;
            r9 = void 0;
            r25 = r9;
            r8 = Reflect.construct(r10, [r24]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 670:
            return r7;
        }
      }
    }, env);
  }

  // F21430
  function make21430(env) {
    return H.capture(function fn21430(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = arg1;
      r3 = arg2;
      r2 = r1[0];
      r4 = r2.is0;
      r4 = Reflect.apply(r4, r2, [r3]);
      if (!(r4)) {
        r4 = arg3;
        r1 = r1[1];
        r1[r4] = r0;
        r1 = r2.mul;
        r1 = Reflect.apply(r1, r2, [r0, r3]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F21431
  function make21431(env) {
    return H.capture(function fn21431(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = arg1;
      r3 = arg2;
      r2 = r1[0];
      r4 = r2.is0;
      r4 = Reflect.apply(r4, r2, [r3]);
      if (!(r4)) {
        r5 = arg3;
        r4 = r1[1];
        r6 = r2.mul;
        r1 = r4[r5];
        r1 = Reflect.apply(r6, r2, [r0, r1]);
        r4[r5] = r1;
        r1 = r2.mul;
        r1 = Reflect.apply(r1, r2, [r0, r3]);
        return r1;
      }
      return r0;
    }, env);
  }

  return make1151(void 0);
};
