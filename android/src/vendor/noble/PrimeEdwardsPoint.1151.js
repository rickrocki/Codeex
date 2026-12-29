// Metro 1151 · PrimeEdwardsPoint
module.exports = function(H) {
  // F1152
  function make1152(env) {
    return H.capture(function module1151(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r2 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r3, r6, r5]);
      r1 = void 0;
      r3.PrimeEdwardsPoint = r1;
      r5 = make8803(r4);
      r3.eddsa = r5;
      r5 = make8802(r4);
      r3.edwards = r5;
      r5 = H.globalValue("BigInt");
      r0 = 0;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[2] = r5;
      r5 = H.globalValue("BigInt");
      r0 = 1;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[3] = r5;
      r5 = H.globalValue("BigInt");
      r0 = 2;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[4] = r5;
      r5 = H.globalValue("BigInt");
      r0 = 4;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[5] = r5;
      r2 = H.globalValue("BigInt");
      r0 = 8;
      r2 = Reflect.apply(r2, r1, [r0]);
      r4[6] = r2;
      r2 = make8804(r1); r5 = r2.prototype;
      r6 = r5;
      r7 = "fromBytes";
      r5 = make8805(r4);
      H.own(r2, r7, r5, false);
      r7 = "fromHex";
      r5 = make8806(r4);
      H.own(r2, r7, r5, false);
      r7 = "x";
      r5 = make8807(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "y";
      r5 = make8808(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "clearCofactor";
      r5 = make8809(r1);
      H.own(r6, r7, r5, false);
      r7 = "assertValidity";
      r5 = make8810(r1);
      H.own(r6, r7, r5, false);
      r7 = "toAffine";
      r5 = make8811(r1);
      H.own(r6, r7, r5, false);
      r5 = "toHex";
      r4 = make8812(r4);
      H.own(r6, r5, r4, false);
      r5 = "toString";
      r4 = make8813(r1);
      H.own(r6, r5, r4, false);
      r5 = "isTorsionFree";
      r4 = make8814(r1);
      H.own(r6, r5, r4, false);
      r5 = "isSmallOrder";
      r4 = make8815(r1);
      H.own(r6, r5, r4, false);
      r5 = "add";
      r4 = make8816(r1);
      H.own(r6, r5, r4, false);
      r5 = "subtract";
      r4 = make8817(r1);
      H.own(r6, r5, r4, false);
      r5 = "multiply";
      r4 = make8818(r1);
      H.own(r6, r5, r4, false);
      r5 = "multiplyUnsafe";
      r4 = make8819(r1);
      H.own(r6, r5, r4, false);
      r5 = "double";
      r4 = make8820(r1);
      H.own(r6, r5, r4, false);
      r5 = "negate";
      r4 = make8821(r1);
      H.own(r6, r5, r4, false);
      r5 = "precompute";
      r4 = make8822(r1);
      H.own(r6, r5, r4, false);
      r3.PrimeEdwardsPoint = r2;
      return r1;
    }, env);
  }

  // F8802 · edwards
  function make8802(env) {
    return H.capture(function edwards(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = {};
      }
      r12 = env;
      r6 = H.scope(env);
      r10 = arg1;
      r6[0] = r1;
      r6[1] = r1;
      r6[2] = r1;
      r6[3] = r1;
      r6[4] = r1;
      r6[5] = r1;
      r6[6] = r1;
      r6[7] = r1;
      r6[8] = r1;
      r6[9] = r1;
      r7 = r12[0];
      r5 = r12[1];
      r3 = r5[0];
      r3 = Reflect.apply(r7, r1, [r3]);
      r11 = r3.validateObject;
      r20 = "extraOpts";
      r21 = {FpFnLE: "boolean"};
      r22 = {};
      r24 = void 0;
      r23 = r4;
      r3 = Reflect.apply(r11, r24, [r23, r22, r21, r20]);
      r3 = r5[1];
      r3 = Reflect.apply(r7, r1, [r3]);
      r9 = r3.createCurveFields;
      r3 = r5[0];
      r3 = Reflect.apply(r7, r1, [r3]);
      r8 = r3._getOwnOption;
      r3 = "FpFnLE";
      r20 = Reflect.apply(r8, r1, [r4, r3]);
      r23 = "edwards";
      r24 = void 0;
      r22 = r10;
      r21 = r4;
      r3 = Reflect.apply(r9, r24, [r23, r22, r21, r20]);
      r10 = r3.Fp;
      r6[0] = r10;
      r9 = r3.Fn;
      r6[1] = r9;
      r11 = r3.CURVE;
      r6[2] = r11;
      r3 = r11.h;
      r6[3] = r3;
      r3 = r5[2];
      r3 = Reflect.apply(r7, r1, [r3]);
      r8 = r3.FpLegendre;
      r3 = r11.a;
      r3 = Reflect.apply(r8, r1, [r10, r3]);
      r0 = 1;
      r13 = r4;
      if (!(!(r3 === r0))) {
        r3 = r5[2];
        r3 = Reflect.apply(r7, r1, [r3]);
        r4 = r3.FpLegendre;
        r3 = r11.d;
        r3 = Reflect.apply(r4, r1, [r10, r3]);
        r0 = -1;
        if (!(!(r3 === r0))) {
          r3 = r5[0];
          r3 = Reflect.apply(r7, r1, [r3]);
          r8 = r3.validateObject;
          r4 = {uvRatio: "function", randomBytes: "function"};
          r3 = {};
          r3 = Reflect.apply(r8, r1, [r13, r3, r4]);
          r3 = r5[0];
          r3 = Reflect.apply(r7, r1, [r3]);
          r4 = r3._getOwnOption;
          r3 = "randomBytes";
          r8 = Reflect.apply(r4, r1, [r13, r3]);
          r2 = null;
          if (!(!(r8 == r2))) {
            r3 = r5[0];
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.randomBytes;
          }
          r3 = r5[0];
          r3 = Reflect.apply(r7, r1, [r3]);
          r4 = r3._getOwnOption;
          r3 = "uvRatio";
          r4 = Reflect.apply(r4, r1, [r13, r3]);
          r14 = r12[4];
          r3 = globalThis;
          r13 = H.globalValue("BigInt");
          r15 = r10.BYTES;
          r0 = 8;
          r0 = r15 * r0;
          r13 = Reflect.apply(r13, r1, [r0]);
          r15 = r12[3];
          r13 = r13 - r15;
          r13 = r14 << r13;
          r6[4] = r13;
          r14 = r10.isLE;
          if (!(r14)) {
            r17 = H.globalValue("RangeError");
            r16 = void 0;
            r23 = "edwards: Fp must be little-endian";
            r24 = r16;
            r14 = Reflect.construct(r17, [r23]);
            r14 = H.isObject(r14) ? r14 : r16;
            throw r14;
          }
          r14 = r10.ORDER;
          r13 = r13 >> r15;
          if (!(r14 >= r13)) {
            if (!(!(r4 === r1))) {
              r4 = make21432(r6);
            }
            r6[5] = r4;
            r14 = r11.Gx;
            r13 = r11.Gy;
            r4 = r10.sqr;
            r19 = Reflect.apply(r4, r10, [r14]);
            r4 = r10.sqr;
            r18 = Reflect.apply(r4, r10, [r13]);
            r13 = r10.add;
            r14 = r10.mul;
            r4 = r11.a;
            r4 = Reflect.apply(r14, r10, [r4, r19]);
            r14 = Reflect.apply(r13, r10, [r4, r18]);
            r15 = r10.add;
            r13 = r10.ONE;
            r17 = r10.mul;
            r16 = r11.d;
            r4 = r10.mul;
            r4 = Reflect.apply(r4, r10, [r19, r18]);
            r4 = Reflect.apply(r17, r10, [r16, r4]);
            r13 = Reflect.apply(r15, r10, [r13, r4]);
            r4 = r10.eql;
            r4 = Reflect.apply(r4, r10, [r14, r13]);
            if (!(r4)) {
              r14 = H.globalValue("Error");
              r13 = void 0;
              r23 = "bad curve params: generator point";
              r24 = r13;
              r4 = Reflect.construct(r14, [r23]);
              r4 = H.isObject(r4) ? r4 : r13;
              throw r4;
            }
            r14 = r10.eql;
            r13 = r11.a;
            r15 = r10.neg;
            r4 = r10.ONE;
            r4 = Reflect.apply(r15, r10, [r4]);
            r4 = Reflect.apply(r14, r10, [r13, r4]);
            if (!(r4)) {
              r14 = r10.eql;
              r13 = r11.a;
              r4 = r10.ONE;
              r4 = Reflect.apply(r14, r10, [r13, r4]);
              if (!(r4)) {
                r4 = make21435(r6);
              } else {
                r4 = make21434(r1);
              }
            } else {
              r4 = make21433(r6);
            }
            r6[6] = r4;
            r6[10] = r1;
            r4 = make21436(r6); r13 = r4.prototype;
            r14 = r13;
            r15 = "CURVE";
            r13 = make21437(r6);
            H.own(r4, r15, r13, false);
            r15 = "fromAffine";
            r13 = make21438(r6);
            H.own(r4, r15, r13, false);
            r15 = "fromBytes";
            r13 = make21439(r6);
            H.own(r4, r15, r13, false);
            r15 = "fromHex";
            r13 = make21440(r6);
            H.own(r4, r15, r13, false);
            r15 = "x";
            r13 = make21441(r1);
            H.accessors(r14, r15, r13, r1, false);
            r15 = "y";
            r13 = make21442(r1);
            H.accessors(r14, r15, r13, r1, false);
            r15 = "precompute";
            r13 = make21443(r6);
            H.own(r14, r15, r13, false);
            r15 = "assertValidity";
            r13 = make21444(r6);
            H.own(r14, r15, r13, false);
            r15 = "equals";
            r13 = make21445(r6);
            H.own(r14, r15, r13, false);
            r15 = "is0";
            r13 = make21446(r6);
            H.own(r14, r15, r13, false);
            r15 = "negate";
            r13 = make21447(r6);
            H.own(r14, r15, r13, false);
            r15 = "double";
            r13 = make21448(r6);
            H.own(r14, r15, r13, false);
            r15 = "add";
            r13 = make21449(r6);
            H.own(r14, r15, r13, false);
            r15 = "subtract";
            r13 = make21450(r6);
            H.own(r14, r15, r13, false);
            r15 = "multiply";
            r13 = make21451(r6);
            H.own(r14, r15, r13, false);
            r15 = "multiplyUnsafe";
            r13 = make21452(r6);
            H.own(r14, r15, r13, false);
            r15 = "isSmallOrder";
            r13 = make21453(r1);
            H.own(r14, r15, r13, false);
            r15 = "isTorsionFree";
            r13 = make21454(r6);
            H.own(r14, r15, r13, false);
            r15 = "toAffine";
            r13 = make21455(r6);
            H.own(r14, r15, r13, false);
            r15 = "clearCofactor";
            r13 = make21456(r6);
            H.own(r14, r15, r13, false);
            r15 = "toBytes";
            r13 = make21457(r6);
            H.own(r14, r15, r13, false);
            r13 = "toHex";
            r12 = make21458(r12);
            H.own(r14, r13, r12, false);
            r13 = "toString";
            r12 = make21459(r1);
            H.own(r14, r13, r12, false);
            r6[10] = r4;
            r14 = r11.Gx;
            r13 = r11.Gy;
            r21 = r10.ONE;
            r16 = r10.mul;
            r15 = r11.Gx;
            r11 = r11.Gy;
            r20 = Reflect.apply(r16, r10, [r15, r11]);
            r24 = void 0;
            r23 = r14;
            r22 = r13;
            r11 = Reflect.construct(r4, [r23, r22, r21, r20]);
            H.own(r4, "BASE", r11);
            r23 = r10.ZERO;
            r22 = r10.ONE;
            r21 = r10.ONE;
            r20 = r10.ZERO;
            r11 = Reflect.construct(r4, [r23, r22, r21, r20]);
            H.own(r4, "ZERO", r11);
            H.own(r4, "Fp", r10);
            H.own(r4, "Fn", r9);
            r6[7] = r4;
            r9 = make21460(r6);
            r6[8] = r9;
            r5 = r5[1];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.ScalarMultiplier;
            r7 = void 0;
            r24 = r7;
            r23 = r4;
            r22 = r8;
            r5 = Reflect.construct(r5, [r23, r22]);
            r5 = H.isObject(r5) ? r5 : r7;
            r6[9] = r5;
            r5 = r5.bits;
            r0 = 6;
            if (!(!(r5 >= r0))) {
              r6 = r4.BASE;
              r5 = r6.precompute;
              r5 = Reflect.apply(r5, r6, [r0]);
            }
            r7 = H.globalValue("Object");
            r6 = r7.freeze;
            r5 = r4.prototype;
            r5 = Reflect.apply(r6, r7, [r5]);
            r6 = H.globalValue("Object");
            r5 = r6.freeze;
            r5 = Reflect.apply(r5, r6, [r4]);
            return r4;
          }
          r5 = H.globalValue("RangeError");
          r4 = void 0;
          r23 = "edwards: Fp needs a spare top bit for the sign of x, use wider Fp";
          r24 = r4;
          r3 = Reflect.construct(r5, [r23]);
          r3 = H.isObject(r3) ? r3 : r4;
          throw r3;
        }
        r3 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r23 = "edwards: CURVE.d must be a non-square in Fp for complete addition formulas";
        r24 = r4;
        r3 = Reflect.construct(r5, [r23]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r23 = "edwards: CURVE.a must be a square in Fp for complete addition formulas";
      r24 = r4;
      r3 = Reflect.construct(r5, [r23]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8803 · eddsa
  function make8803(env) {
    return H.capture(function eddsa(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r9 = arg1;
            r4[0] = r9;
            r20 = arguments[2];
            r2 = void 0;
            if (!(r20 === r2)) { block = 21; continue; }
            r20 = {};
          case 21:
            r5 = env;
            r6 = arg2;
            r4[1] = r2;
            r4[2] = r2;
            r4[3] = r2;
            r4[4] = r2;
            r4[5] = r2;
            r4[6] = r2;
            r4[7] = r2;
            r4[8] = r2;
            r4[9] = r2;
            r4[12] = r2;
            r4[13] = r2;
            r17 = make21461(r4);
            r4[10] = r17;
            r7 = make21463(r4);
            r4[11] = r7;
            r16 = r5[0];
            r14 = r5[1];
            r7 = r14[1];
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.validatePointCons;
            r7 = Reflect.apply(r7, r2, [r9]);
            if (!(typeof r6 === "function")) { block = 821; continue; }
            r4[1] = r6;
            r7 = r14[0];
            r7 = Reflect.apply(r16, r2, [r7]);
            r10 = r7.validateObject;
            r8 = {adjustScalarBytes: "function", randomBytes: "function", domain: "function", prehash: "function", zip215: "boolean", mapToCurve: "function", toMontgomery: "function", toMontgomerySecret: "function"};
            r7 = {};
            r7 = Reflect.apply(r10, r2, [r20, r7, r8]);
            r7 = r14[0];
            r7 = Reflect.apply(r16, r2, [r7]);
            r8 = r7._getOwnOption;
            r7 = "prehash";
            r7 = Reflect.apply(r8, r2, [r20, r7]);
            r4[2] = r7;
            r7 = r9.BASE;
            r4[3] = r7;
            r7 = r9.Fp;
            r8 = r9.Fn;
            r4[4] = r8;
            r8 = r8.isLE;
            if (r8) { block = 258; continue; }
            r8 = globalThis;
            r11 = H.globalValue("RangeError");
            r10 = void 0;
            r23 = "eddsa: Fn must be little-endian";
            r24 = r10;
            r8 = Reflect.construct(r11, [r23]);
            r8 = H.isObject(r8) ? r8 : r10;
            throw r8;
          case 258:
            r8 = r6.outputLen;
            r6 = r7.BYTES;
            r0 = 2;
            r1 = r0 * r6;
            if (r8 === r2) { block = 315; continue; }
            r6 = r14[0];
            r6 = Reflect.apply(r16, r2, [r6]);
            r10 = r6.asafenumber;
            r6 = "hash.outputLen";
            r6 = Reflect.apply(r10, r2, [r8, r6]);
            if (!(r8 === r1)) { block = 766; continue; }
          case 315:
            r6 = r14[0];
            r6 = Reflect.apply(r16, r2, [r6]);
            r10 = r6._getOwnOption;
            r6 = "randomBytes";
            r6 = Reflect.apply(r10, r2, [r20, r6]);
            r3 = null;
            if (!(r6 == r3)) { block = 361; continue; }
            r10 = r14[0];
            r10 = Reflect.apply(r16, r2, [r10]);
            r6 = r10.randomBytes;
          case 361:
            r4[5] = r6;
            r6 = r14[0];
            r6 = Reflect.apply(r16, r2, [r6]);
            r10 = r6._getOwnOption;
            r6 = "toMontgomery";
            r6 = Reflect.apply(r10, r2, [r20, r6]);
            r4[6] = r6;
            r6 = r14[0];
            r6 = Reflect.apply(r16, r2, [r6]);
            r10 = r6._getOwnOption;
            r6 = "toMontgomerySecret";
            r6 = Reflect.apply(r10, r2, [r20, r6]);
            r4[7] = r6;
            r6 = r14[0];
            r6 = Reflect.apply(r16, r2, [r6]);
            r10 = r6._getOwnOption;
            r6 = "adjustScalarBytes";
            r6 = Reflect.apply(r10, r2, [r20, r6]);
            if (!(r6 === r2)) { block = 457; continue; }
            r6 = make21469(r2);
          case 457:
            r4[8] = r6;
            r6 = r14[0];
            r6 = Reflect.apply(r16, r2, [r6]);
            r10 = r6._getOwnOption;
            r6 = "domain";
            r10 = Reflect.apply(r10, r2, [r20, r6]);
            if (!(r10 === r2)) { block = 495; continue; }
            r10 = make21470(r5);
          case 495:
            r13 = make21462(r4);
            r12 = make21464(r4);
            r11 = make21465(r4);
            r15 = make21466(r4);
            r6 = make21467(r4);
            r5 = make21468(r4);
            r4[9] = r10;
            r10 = {zip215: null};
            r18 = r14[0];
            r18 = Reflect.apply(r16, r2, [r18]);
            r19 = r18._getOwnOption;
            r18 = "zip215";
            r18 = Reflect.apply(r19, r2, [r20, r18]);
            r10.zip215 = r18;
            r4[12] = r10;
            r10 = r7.BYTES;
            r7 = {secretKey: null, publicKey: null, signature: null, seed: null};
            r7.secretKey = r10;
            r7.publicKey = r10;
            r0 = r0 * r10;
            r7.signature = r0;
            r7.seed = r10;
            r4[13] = r7;
            r10 = {getExtendedPublicKey: null, randomSecretKey: null, isValidSecretKey: null, isValidPublicKey: null, toMontgomery: null, toMontgomerySecret: null};
            r10.getExtendedPublicKey = r17;
            r10.randomSecretKey = r15;
            r10.isValidSecretKey = r6;
            r10.isValidPublicKey = r5;
            r5 = make21471(r4);
            r10.toMontgomery = r5;
            r4 = make21472(r4);
            r10.toMontgomerySecret = r4;
            r4 = globalThis;
            r6 = H.globalValue("Object");
            r5 = r6.freeze;
            r5 = Reflect.apply(r5, r6, [r7]);
            r6 = H.globalValue("Object");
            r5 = r6.freeze;
            r5 = Reflect.apply(r5, r6, [r10]);
            r6 = H.globalValue("Object");
            r5 = r6.freeze;
            r4 = {keygen: null, getPublicKey: null, sign: null, verify: null, utils: null, Point: null, lengths: null};
            r14 = r14[1];
            r14 = Reflect.apply(r16, r2, [r14]);
            r14 = r14.createKeygen;
            r14 = Reflect.apply(r14, r2, [r15, r13]);
            r4.keygen = r14;
            r4.getPublicKey = r13;
            r4.sign = r12;
            r4.verify = r11;
            r4.utils = r10;
            r4.Point = r9;
            r4.lengths = r7;
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
          case 766:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = ", got ";
            r4 = "hash.outputLen must be ";
            r23 = Reflect.apply(r7, r4, [r1, r5, r8]);
            r5 = void 0;
            r24 = r5;
            r4 = Reflect.construct(r6, [r23]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 821:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r23 = "\"hash\" function param is required";
            r24 = r5;
            r4 = Reflect.construct(r6, [r23]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F8804 · PrimeEdwardsPoint
  function make8804(env) {
    return H.capture(function PrimeEdwardsPoint(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value.ep = arg1;
      return value;
    }, env);
  }

  // F8805 · fromBytes
  function make8805(env) {
    return H.capture(function fromBytes(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_notImplemented = value4.notImplemented;
      get_notImplemented();
      return void 0;
    }, env);
  }

  // F8806 · fromHex
  function make8806(env) {
    return H.capture(function fromHex(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_notImplemented = value4.notImplemented;
      get_notImplemented();
      return void 0;
    }, env);
  }

  // F8807 · get x
  function make8807(env) {
    return H.capture(function fn8807() {
      "use strict";
      const get_toAffine = this.toAffine;
      const value = Reflect.apply(get_toAffine, this, []);
      return value.x;
    }, env);
  }

  // F8808 · get y
  function make8808(env) {
    return H.capture(function fn8808() {
      "use strict";
      const get_toAffine = this.toAffine;
      const value = Reflect.apply(get_toAffine, this, []);
      return value.y;
    }, env);
  }

  // F8809 · clearCofactor
  function make8809(env) {
    return H.capture(function clearCofactor() {
      "use strict";
      return this;
    }, env);
  }

  // F8810 · assertValidity
  function make8810(env) {
    return H.capture(function assertValidity() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r0 = void 0;
              r1 = void 0;
              r4 = r3.ep;
              r2 = r4.assertValidity;
              r2 = Reflect.apply(r2, r4, []);
              r2 = r3.is0;
              r2 = Reflect.apply(r2, r3, []);
              if (r2) { block = 143; continue; }
              r5 = r3.constructor;
              handler = 110;
              r4 = r5.fromBytes;
              r2 = r3.toBytes;
              r2 = Reflect.apply(r2, r3, []);
              r1 = Reflect.apply(r4, r5, [r2]);
              handler = -1;
              r2 = r3.equals;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 108; continue; }
              r1 = globalThis;
              r3 = H.globalValue("RangeError");
              r2 = void 0;
              r6 = "bad point: not in 2E subgroup";
              r7 = r2;
              r1 = Reflect.construct(r3, [r6]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 108:
              handler = -1;
              return r0;
            case 110:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("RangeError");
              r1 = void 0;
              r6 = "bad point: not in 2E subgroup";
              r7 = r1;
              r0 = Reflect.construct(r2, [r6]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 143:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("RangeError");
              r1 = void 0;
              r6 = "bad point: ZERO";
              r7 = r1;
              r0 = Reflect.construct(r2, [r6]);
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

  // F8811 · toAffine
  function make8811(env) {
    return H.capture(function toAffine(arg1) {
      "use strict";
      const get_ep = this.ep;
      const get_toAffine = get_ep.toAffine;
      return Reflect.apply(get_toAffine, get_ep, [arg1]);
    }, env);
  }

  // F8812 · toHex
  function make8812(env) {
    return H.capture(function toHex() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_bytesToHex = value4.bytesToHex;
      const get_toBytes = this.toBytes;
      const value5 = Reflect.apply(get_toBytes, this, []);
      return get_bytesToHex(value5);
    }, env);
  }

  // F8813 · toString
  function make8813(env) {
    return H.capture(function toString() {
      "use strict";
      const get_toHex = this.toHex;
      return Reflect.apply(get_toHex, this, []);
    }, env);
  }

  // F8814 · isTorsionFree
  function make8814(env) {
    return H.capture(function isTorsionFree() {
      "use strict";
      return true;
    }, env);
  }

  // F8815 · isSmallOrder
  function make8815(env) {
    return H.capture(function isSmallOrder() {
      "use strict";
      const get_is0 = this.is0;
      return Reflect.apply(get_is0, this, []);
    }, env);
  }

  // F8816 · add
  function make8816(env) {
    return H.capture(function add(arg1) {
      "use strict";
      const get_assertSame = this.assertSame;
      Reflect.apply(get_assertSame, this, [arg1]);
      const get_init = this.init;
      const get_ep = this.ep;
      const get_add = get_ep.add;
      const get_ep2 = arg1.ep;
      const value = Reflect.apply(get_add, get_ep, [get_ep2]);
      return Reflect.apply(get_init, this, [value]);
    }, env);
  }

  // F8817 · subtract
  function make8817(env) {
    return H.capture(function subtract(arg1) {
      "use strict";
      const get_assertSame = this.assertSame;
      Reflect.apply(get_assertSame, this, [arg1]);
      const get_init = this.init;
      const get_ep = this.ep;
      const get_subtract = get_ep.subtract;
      const get_ep2 = arg1.ep;
      const value = Reflect.apply(get_subtract, get_ep, [get_ep2]);
      return Reflect.apply(get_init, this, [value]);
    }, env);
  }

  // F8818 · multiply
  function make8818(env) {
    return H.capture(function multiply(arg1) {
      "use strict";
      const get_init = this.init;
      const get_ep = this.ep;
      const get_multiply = get_ep.multiply;
      const value = Reflect.apply(get_multiply, get_ep, [arg1]);
      return Reflect.apply(get_init, this, [value]);
    }, env);
  }

  // F8819 · multiplyUnsafe
  function make8819(env) {
    return H.capture(function multiplyUnsafe(arg1) {
      "use strict";
      const get_init = this.init;
      const get_ep = this.ep;
      const get_multiplyUnsafe = get_ep.multiplyUnsafe;
      const value = Reflect.apply(get_multiplyUnsafe, get_ep, [arg1]);
      return Reflect.apply(get_init, this, [value]);
    }, env);
  }

  // F8820 · double
  function make8820(env) {
    return H.capture(function double() {
      "use strict";
      const get_init = this.init;
      const get_ep = this.ep;
      const get_double = get_ep.double;
      const value = Reflect.apply(get_double, get_ep, []);
      return Reflect.apply(get_init, this, [value]);
    }, env);
  }

  // F8821 · negate
  function make8821(env) {
    return H.capture(function negate() {
      "use strict";
      const get_init = this.init;
      const get_ep = this.ep;
      const get_negate = get_ep.negate;
      const value = Reflect.apply(get_negate, get_ep, []);
      return Reflect.apply(get_init, this, [value]);
    }, env);
  }

  // F8822 · precompute
  function make8822(env) {
    return H.capture(function precompute(arg1, arg2) {
      "use strict";
      const get_ep = this.ep;
      const get_precompute = get_ep.precompute;
      Reflect.apply(get_precompute, get_ep, [arg1, arg2]);
      return this;
    }, env);
  }

  // F21432
  function make21432(env) {
    return H.capture(function fn21432(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 48;
              r1 = env;
              r5 = arg1;
              r4 = arg2;
              r0 = {isValid: true, value: null};
              r3 = r1[0];
              r2 = r3.sqrt;
              r1 = r3.div;
              r1 = Reflect.apply(r1, r3, [r5, r4]);
              r1 = Reflect.apply(r2, r3, [r1]);
              r0.value = r1;
              handler = -1;
              return r0;
            case 48:
              handler = -1;
              r0 = caught;
              r0 = {isValid: false, value: null};
              r1 = env.p;
              r1 = r1[2];
              r0.value = r1;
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

  // F21433
  function make21433(env) {
    return H.capture(function fn21433(arg1) {
      const value = env[0];
      const get_neg = value.neg;
      return Reflect.apply(get_neg, value, [arg1]);
    }, env);
  }

  // F21434
  function make21434(env) {
    return H.capture(function fn21434(arg1) {
      return arg1;
    }, env);
  }

  // F21435
  function make21435(env) {
    return H.capture(function fn21435(arg1) {
      const value = env[0];
      const get_mul = value.mul;
      const value2 = env[2];
      const get_a = value2.a;
      return Reflect.apply(get_mul, value, [get_a, arg1]);
    }, env);
  }

  // F21436 · Point
  function make21436(env) {
    return H.capture(function Point(arg1, arg2, arg3, arg4) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const get_p = env.p;
      const value = get_p[2];
      const value2 = H.objectOf(get_prototype);
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_aInRange = value6.aInRange;
      const value7 = env[0];
      const get_ORDER = value7.ORDER;
      get_aInRange("coordinate x", arg1, value, get_ORDER);
      value2.X = arg1;
      const value8 = get_p[2];
      const value9 = value4[0];
      const value10 = value3(value9);
      const get_aInRange2 = value10.aInRange;
      const get_ORDER2 = value7.ORDER;
      get_aInRange2("coordinate y", arg2, value8, get_ORDER2);
      value2.Y = arg2;
      const value11 = get_p[3];
      const value12 = value4[0];
      const value13 = value3(value12);
      const get_aInRange3 = value13.aInRange;
      const get_ORDER3 = value7.ORDER;
      get_aInRange3("coordinate z", arg3, value11, get_ORDER3);
      value2.Z = arg3;
      const value14 = get_p[2];
      const value15 = value4[0];
      const value16 = value3(value15);
      const get_aInRange4 = value16.aInRange;
      const get_ORDER4 = value7.ORDER;
      get_aInRange4("coordinate t", arg4, value14, get_ORDER4);
      value2.T = arg4;
      const global_Object = H.globalValue("Object");
      const get_freeze = global_Object.freeze;
      Reflect.apply(get_freeze, global_Object, [value2]);
      return value2;
    }, env);
  }

  // F21437 · CURVE
  function make21437(env) {
    return H.capture(function CURVE() {
      "use strict";
      return env[2];
    }, env);
  }

  // F21438 · fromAffine
  function make21438(env) {
    return H.capture(function fromAffine(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r1 = arg1;
      r5 = r6[10];
      r0 = r1 instanceof r5;
      if (!(r0)) {
        if (!(r1)) {
          r1 = {};
        }
        r4 = r1.x;
        r3 = r1.y;
        r7 = env.p;
        r11 = r7[2];
        r2 = r7[0];
        r1 = r7[1];
        r8 = r1[0];
        r0 = void 0;
        r8 = Reflect.apply(r2, r0, [r8]);
        r10 = r8.aInRange;
        r6 = r6[0];
        r12 = r6.ORDER;
        r15 = "coordinate x";
        r16 = void 0;
        r14 = r4;
        r13 = r11;
        r8 = Reflect.apply(r10, r16, [r15, r14, r13, r12]);
        r8 = r7[2];
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        r7 = r1.aInRange;
        r12 = r6.ORDER;
        r15 = "coordinate y";
        r16 = void 0;
        r14 = r3;
        r13 = r8;
        r1 = Reflect.apply(r7, r16, [r15, r14, r13, r12]);
        r13 = r6.ONE;
        r1 = r6.mul;
        r12 = Reflect.apply(r1, r6, [r4, r3]);
        r6 = void 0;
        r16 = void 0;
        r15 = r4;
        r14 = r3;
        r1 = Reflect.construct(r5, [r15, r14, r13, r12]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r15 = "extended point not allowed";
      r16 = r2;
      r1 = Reflect.construct(r3, [r15]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21439 · fromBytes
  function make21439(env) {
    return H.capture(function fromBytes(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r8 = arguments[1];
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r8 = false;
      }
      r4 = env;
      r16 = arg1;
      r10 = r4[0];
      r9 = r10.BYTES;
      r5 = r4[2];
      r12 = r5.a;
      r14 = r5.d;
      r5 = env.p;
      r11 = r5[0];
      r6 = r5[1];
      r7 = r6[0];
      r7 = Reflect.apply(r11, r2, [r7]);
      r13 = r7.copyBytes;
      r7 = r6[0];
      r7 = Reflect.apply(r11, r2, [r7]);
      r15 = r7.abytes;
      r7 = "point";
      r7 = Reflect.apply(r15, r2, [r16, r9, r7]);
      r7 = Reflect.apply(r13, r2, [r7]);
      r13 = r6[0];
      r13 = Reflect.apply(r11, r2, [r13]);
      r15 = r13.abool;
      r13 = "zip215";
      r13 = Reflect.apply(r15, r2, [r8, r13]);
      r13 = r6[0];
      r13 = Reflect.apply(r11, r2, [r13]);
      r13 = r13.copyBytes;
      r13 = Reflect.apply(r13, r2, [r7]);
      r0 = 1;
      r1 = r9 - r0;
      r7 = r7[r1];
      r1 = r9 - r0;
      r0 = -129;
      r0 = r7 & r0;
      r13[r1] = r0;
      r9 = r6[0];
      r9 = Reflect.apply(r11, r2, [r9]);
      r9 = r9.bytesToNumberLE;
      r9 = Reflect.apply(r9, r2, [r13]);
      if (!(r8)) {
        r13 = r10.ORDER;
      } else {
        r13 = r4[4];
      }
      r6 = r6[0];
      r6 = Reflect.apply(r11, r2, [r6]);
      r11 = r6.aInRange;
      r18 = r5[2];
      r20 = "point.y";
      r21 = void 0;
      r19 = r9;
      r17 = r13;
      r5 = Reflect.apply(r11, r21, [r20, r19, r18, r17]);
      r5 = r10.sqr;
      r13 = Reflect.apply(r5, r10, [r9]);
      r6 = r10.sub;
      r5 = r10.ONE;
      r11 = Reflect.apply(r6, r10, [r13, r5]);
      r6 = r10.sub;
      r5 = r10.mulN;
      r5 = Reflect.apply(r5, r10, [r14, r13]);
      r6 = Reflect.apply(r6, r10, [r5, r12]);
      r5 = r4[5];
      r6 = Reflect.apply(r5, r2, [r11, r6]);
      r5 = r6.isValid;
      r6 = r6.value;
      if (!(r5)) {
        r5 = globalThis;
        r12 = H.globalValue("RangeError");
        r11 = void 0;
        r20 = "bad point: invalid y coordinate";
        r21 = r11;
        r5 = Reflect.construct(r12, [r20]);
        r5 = H.isObject(r5) ? r5 : r11;
        throw r5;
      }
      r5 = r10.isOdd;
      if (!(r5)) {
        r5 = globalThis;
        r12 = H.globalValue("Error");
        r11 = void 0;
        r20 = "Field does not have .isOdd()";
        r21 = r11;
        r5 = Reflect.construct(r12, [r20]);
        r5 = H.isObject(r5) ? r5 : r11;
        throw r5;
      }
      r5 = r10.isOdd;
      r5 = Reflect.apply(r5, r10, [r6]);
      r0 = 128;
      r1 = r7 & r0;
      r0 = 0;
      if (!(r8)) {
        r7 = r10.is0;
        r7 = Reflect.apply(r7, r10, [r6]);
        if (r7) {
          if (!(r1 === r0)) {
            r7 = globalThis;
            r12 = H.globalValue("RangeError");
            r11 = void 0;
            r20 = "bad point: x=0 and x_0=1";
            r21 = r11;
            r7 = Reflect.construct(r12, [r20]);
            r7 = H.isObject(r7) ? r7 : r11;
            throw r7;
          }
        }
      }
      r2 = r1 !== r0;
      r7 = r6;
      if (!(r2 === r5)) {
        r5 = r10.neg;
        r7 = Reflect.apply(r5, r10, [r6]);
      }
      r6 = r4[10];
      r5 = r6.fromAffine;
      r4 = {x: null, y: null};
      r4.x = r7;
      r7 = r9;
      if (r8) {
        r8 = r10.create;
        r7 = Reflect.apply(r8, r10, [r9]);
      }
      r4.y = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F21440 · fromHex
  function make21440(env) {
    return H.capture(function fromHex(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r2 = env;
      r6 = arg1;
      r4 = r2[10];
      r3 = r4.fromBytes;
      r2 = env.p;
      r7 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = r2.hexToBytes;
      r2 = Reflect.apply(r2, r0, [r6]);
      r2 = Reflect.apply(r3, r4, [r2, r5]);
      return r2;
    }, env);
  }

  // F21441 · get x
  function make21441(env) {
    return H.capture(function fn21441() {
      "use strict";
      const get_toAffine = this.toAffine;
      const value = Reflect.apply(get_toAffine, this, []);
      return value.x;
    }, env);
  }

  // F21442 · get y
  function make21442(env) {
    return H.capture(function fn21442() {
      "use strict";
      const get_toAffine = this.toAffine;
      const value = Reflect.apply(get_toAffine, this, []);
      return value.y;
    }, env);
  }

  // F21443 · precompute
  function make21443(env) {
    return H.capture(function precompute() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arguments[0];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = 6;
      }
      r5 = arguments[1];
      if (!(!(r5 === r1))) {
        r5 = true;
      }
      r3 = this;
      r6 = env;
      r4 = env.p;
      r9 = r4[0];
      r7 = r4[1];
      r7 = r7[0];
      r7 = Reflect.apply(r9, r1, [r7]);
      r9 = r7.abool;
      r7 = "isLazy";
      r7 = Reflect.apply(r9, r1, [r5, r7]);
      r7 = r6[9];
      r6 = r7.setWindowSize;
      r6 = Reflect.apply(r6, r7, [r3, r8]);
      if (!(r5)) {
        r5 = r3.multiply;
        r4 = r4[4];
        r4 = Reflect.apply(r5, r3, [r4]);
      }
      return r3;
    }, env);
  }

  // F21444 · assertValidity
  function make21444(env) {
    return H.capture(function assertValidity() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = this;
      r1 = env;
      r3 = r1[2];
      r7 = r3.a;
      r11 = r3.d;
      r3 = r2.is0;
      r3 = Reflect.apply(r3, r2, []);
      if (!(r3)) {
        r6 = r2.X;
        r3 = r2.Y;
        r5 = r2.Z;
        r2 = r2.T;
        r4 = r1[0];
        r1 = r4.sqr;
        r13 = Reflect.apply(r1, r4, [r6]);
        r1 = r4.sqr;
        r12 = Reflect.apply(r1, r4, [r3]);
        r1 = r4.sqr;
        r8 = Reflect.apply(r1, r4, [r5]);
        r1 = r4.sqr;
        r9 = Reflect.apply(r1, r4, [r8]);
        r1 = r4.mul;
        r10 = Reflect.apply(r1, r4, [r13, r7]);
        r7 = r4.mul;
        r1 = r4.add;
        r1 = Reflect.apply(r1, r4, [r10, r12]);
        r8 = Reflect.apply(r7, r4, [r1, r8]);
        r7 = r4.add;
        r10 = r4.mul;
        r1 = r4.mul;
        r1 = Reflect.apply(r1, r4, [r13, r12]);
        r1 = Reflect.apply(r10, r4, [r11, r1]);
        r7 = Reflect.apply(r7, r4, [r9, r1]);
        r1 = r4.eql;
        r1 = Reflect.apply(r1, r4, [r8, r7]);
        if (!(r1)) {
          r1 = globalThis;
          r8 = H.globalValue("RangeError");
          r7 = void 0;
          r15 = "bad point: equation left != right (1)";
          r16 = r7;
          r1 = Reflect.construct(r8, [r15]);
          r1 = H.isObject(r1) ? r1 : r7;
          throw r1;
        }
        r1 = r4.mul;
        r3 = Reflect.apply(r1, r4, [r6, r3]);
        r1 = r4.mul;
        r2 = Reflect.apply(r1, r4, [r5, r2]);
        r1 = r4.eql;
        r1 = Reflect.apply(r1, r4, [r3, r2]);
        if (!(r1)) {
          r1 = globalThis;
          r3 = H.globalValue("RangeError");
          r2 = void 0;
          r15 = "bad point: equation left != right (2)";
          r16 = r2;
          r1 = Reflect.construct(r3, [r15]);
          r1 = H.isObject(r1) ? r1 : r2;
          throw r1;
        }
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("RangeError");
      r2 = void 0;
      r15 = "bad point: ZERO";
      r16 = r2;
      r1 = Reflect.construct(r3, [r15]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21445 · equals
  function make21445(env) {
    return H.capture(function equals(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r4 = arg1;
      r2 = r1[7];
      r0 = r4 instanceof r2;
      if (!(r0)) {
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r3 = void 0;
        r10 = "EdwardsPoint expected";
        r11 = r3;
        r2 = Reflect.construct(r5, [r10]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = this;
      r6 = r2.X;
      r8 = r2.Y;
      r7 = r2.Z;
      r2 = r4.X;
      r3 = r4.Y;
      r4 = r4.Z;
      r5 = r1[0];
      r1 = r5.mul;
      r6 = Reflect.apply(r1, r5, [r6, r4]);
      r1 = r5.mul;
      r2 = Reflect.apply(r1, r5, [r2, r7]);
      r1 = r5.mul;
      r4 = Reflect.apply(r1, r5, [r8, r4]);
      r1 = r5.mul;
      r3 = Reflect.apply(r1, r5, [r3, r7]);
      r1 = r5.eql;
      r1 = Reflect.apply(r1, r5, [r6, r2]);
      if (r1) {
        r2 = r5.eql;
        r1 = Reflect.apply(r2, r5, [r4, r3]);
      }
      return r1;
    }, env);
  }

  // F21446 · is0
  function make21446(env) {
    return H.capture(function is0() {
      "use strict";
      const get_equals = this.equals;
      const value = env[10];
      const get_ZERO = value.ZERO;
      return Reflect.apply(get_equals, this, [get_ZERO]);
    }, env);
  }

  // F21447 · negate
  function make21447(env) {
    return H.capture(function negate() {
      "use strict";
      const value = env[10];
      const value2 = env[0];
      const get_neg = value2.neg;
      const get_X = this.X;
      const value3 = Reflect.apply(get_neg, value2, [get_X]);
      const get_Y = this.Y;
      const get_Z = this.Z;
      const get_neg2 = value2.neg;
      const get_T = this.T;
      const value4 = Reflect.apply(get_neg2, value2, [get_T]);
      return Reflect.construct(value, [value3, get_Y, get_Z, value4]);
    }, env);
  }

  // F21448 · double
  function make21448(env) {
    return H.capture(function double() {
      "use strict";
      const get_X = this.X;
      const get_Y = this.Y;
      const get_Z = this.Z;
      const value = env[0];
      const get_sqr = value.sqr;
      const value2 = Reflect.apply(get_sqr, value, [get_X]);
      const get_sqr2 = value.sqr;
      const value3 = Reflect.apply(get_sqr2, value, [get_Y]);
      const get_mul = value.mul;
      const get_sqr3 = value.sqr;
      const value4 = Reflect.apply(get_sqr3, value, [get_Z]);
      const get_p = env.p;
      const value5 = get_p[4];
      const value6 = Reflect.apply(get_mul, value, [value4, value5]);
      const value7 = env[6];
      const value8 = value7(value2);
      const get_addN = value.addN;
      const value9 = Reflect.apply(get_addN, value, [get_X, get_Y]);
      const get_sub = value.sub;
      const get_subN = value.subN;
      const get_sqr4 = value.sqr;
      const value10 = Reflect.apply(get_sqr4, value, [value9]);
      const value11 = Reflect.apply(get_subN, value, [value10, value2]);
      const value12 = Reflect.apply(get_sub, value, [value11, value3]);
      const get_addN2 = value.addN;
      const value13 = Reflect.apply(get_addN2, value, [value8, value3]);
      const get_subN2 = value.subN;
      const value14 = Reflect.apply(get_subN2, value, [value13, value6]);
      const get_subN3 = value.subN;
      const value15 = Reflect.apply(get_subN3, value, [value8, value3]);
      const get_mul2 = value.mul;
      const value16 = Reflect.apply(get_mul2, value, [value12, value14]);
      const get_mul3 = value.mul;
      const value17 = Reflect.apply(get_mul3, value, [value13, value15]);
      const get_mul4 = value.mul;
      const value18 = Reflect.apply(get_mul4, value, [value12, value15]);
      const get_mul5 = value.mul;
      const value19 = Reflect.apply(get_mul5, value, [value14, value13]);
      const value20 = env[10];
      return Reflect.construct(value20, [value16, value17, value19, value18]);
    }, env);
  }

  // F21449 · add
  function make21449(env) {
    return H.capture(function add(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r1 = env;
      r2 = arg1;
      r3 = r1[7];
      r0 = r2 instanceof r3;
      if (!(r0)) {
        r3 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r19 = "EdwardsPoint expected";
        r20 = r4;
        r3 = Reflect.construct(r5, [r19]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = this;
      r4 = r1[2];
      r15 = r4.d;
      r14 = r3.X;
      r10 = r3.Y;
      r7 = r3.Z;
      r11 = r3.T;
      r13 = r2.X;
      r12 = r2.Y;
      r3 = r2.Z;
      r9 = r2.T;
      r8 = r1[0];
      r2 = r8.mul;
      r5 = Reflect.apply(r2, r8, [r14, r13]);
      r2 = r8.mul;
      r4 = Reflect.apply(r2, r8, [r10, r12]);
      r6 = r8.mul;
      r2 = r8.mulN;
      r2 = Reflect.apply(r2, r8, [r11, r15]);
      r6 = Reflect.apply(r6, r8, [r2, r9]);
      r2 = r8.mul;
      r3 = Reflect.apply(r2, r8, [r7, r3]);
      r7 = r8.sub;
      r9 = r8.subN;
      r11 = r8.mulN;
      r2 = r8.addN;
      r10 = Reflect.apply(r2, r8, [r14, r10]);
      r2 = r8.addN;
      r2 = Reflect.apply(r2, r8, [r13, r12]);
      r2 = Reflect.apply(r11, r8, [r10, r2]);
      r2 = Reflect.apply(r9, r8, [r2, r5]);
      r9 = Reflect.apply(r7, r8, [r2, r4]);
      r2 = r8.subN;
      r7 = Reflect.apply(r2, r8, [r3, r6]);
      r2 = r8.addN;
      r6 = Reflect.apply(r2, r8, [r3, r6]);
      r3 = r8.sub;
      r2 = r1[6];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r5]);
      r3 = Reflect.apply(r3, r8, [r4, r2]);
      r2 = r8.mul;
      r5 = Reflect.apply(r2, r8, [r9, r7]);
      r2 = r8.mul;
      r4 = Reflect.apply(r2, r8, [r6, r3]);
      r2 = r8.mul;
      r16 = Reflect.apply(r2, r8, [r9, r3]);
      r2 = r8.mul;
      r17 = Reflect.apply(r2, r8, [r7, r6]);
      r1 = r1[10];
      r6 = void 0;
      r20 = void 0;
      r19 = r5;
      r18 = r4;
      r1 = Reflect.construct(r1, [r19, r18, r17, r16]);
      return r1;
    }, env);
  }

  // F21450 · subtract
  function make21450(env) {
    return H.capture(function subtract(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r1 = r1[7];
      r0 = r4 instanceof r1;
      if (!(r0)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r5 = "EdwardsPoint expected";
        r6 = r2;
        r1 = Reflect.construct(r3, [r5]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r3 = this;
      r2 = r3.add;
      r1 = r4.negate;
      r1 = Reflect.apply(r1, r4, []);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21451 · multiply
  function make21451(env) {
    return H.capture(function multiply(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r7 = arg1;
      r3 = r1[1];
      r2 = r3.isValidNot0;
      r2 = Reflect.apply(r2, r3, [r7]);
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("RangeError");
        r3 = void 0;
        r11 = "invalid scalar: expected 1 <= sc < curve.n";
        r12 = r3;
        r2 = Reflect.construct(r4, [r11]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r11 = this;
      r5 = r1[9];
      r4 = r5.mulSecret;
      r9 = r1[3];
      r2 = r1[8];
      r12 = r5;
      r10 = r7;
      r8 = r2;
      r3 = Reflect.apply(r4, r12, [r11, r10, r9, r8]);
      r5 = r3.p;
      r4 = r3.f;
      r3 = [];
      r3[0] = r5;
      r3[1] = r4;
      if (!(typeof r2 === "function")) {
        r11 = "Trying to call a non-function";
        r2 = H.invalid(r11);
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.normalizeZ;
      r1 = r1[7];
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      r1 = r1[0];
      return r1;
    }, env);
  }

  // F21452 · multiplyUnsafe
  function make21452(env) {
    return H.capture(function multiplyUnsafe(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = env;
      r5 = arg1;
      r2 = r0[1];
      r1 = r2.isValid;
      r1 = Reflect.apply(r1, r2, [r5]);
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("RangeError");
        r2 = void 0;
        r8 = "invalid scalar: expected 0 <= sc < curve.n";
        r9 = r2;
        r1 = Reflect.construct(r3, [r8]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r2 = env.p;
      r1 = r2[2];
      if (!(r5 === r1)) {
        r1 = this;
        r3 = r1.is0;
        r3 = Reflect.apply(r3, r1, []);
        if (!(r3)) {
          r2 = r2[3];
          if (!(r5 === r2)) {
            r4 = r0[9];
            r3 = r4.mulUnsafe;
            r2 = r0[8];
            r2 = Reflect.apply(r3, r4, [r1, r5, r2]);
            return r2;
          }
        }
        return r1;
      }
      r0 = r0[10];
      r0 = r0.ZERO;
      return r0;
    }, env);
  }

  // F21453 · isSmallOrder
  function make21453(env) {
    return H.capture(function isSmallOrder() {
      "use strict";
      const get_clearCofactor = this.clearCofactor;
      const value = Reflect.apply(get_clearCofactor, this, []);
      const get_is0 = value.is0;
      return Reflect.apply(get_is0, value, []);
    }, env);
  }

  // F21454 · isTorsionFree
  function make21454(env) {
    return H.capture(function isTorsionFree() {
      "use strict";
      const value = env[9];
      const get_mulUnsafe = value.mulUnsafe;
      const value2 = env[2];
      const get_n = value2.n;
      const value3 = Reflect.apply(get_mulUnsafe, value, [this, get_n]);
      const get_is0 = value3.is0;
      return Reflect.apply(get_is0, value3, []);
    }, env);
  }

  // F21455 · toAffine
  function make21455(env) {
    return H.capture(function toAffine(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = null;
            if (r1 == r0) { block = 17; continue; }
            if (!(typeof r1 === "bigint")) { block = 234; continue; }
          case 17:
            r4 = this;
            r3 = env;
            r5 = r4.X;
            r6 = r4.Y;
            r8 = r4.Z;
            r2 = r4.is0;
            r2 = Reflect.apply(r2, r4, []);
            r7 = r1;
            if (!(r7 == r0)) { block = 98; continue; }
            r11 = r3[0];
            if (r2) { block = 78; continue; }
            r4 = r11.inv;
            r4 = Reflect.apply(r4, r11, [r8]);
            block = 95; continue;
          case 78:
            r10 = r11.create;
            r9 = env.p;
            r9 = r9[6];
            r4 = Reflect.apply(r10, r11, [r9]);
          case 95:
            r7 = r4;
          case 98:
            r3 = r3[0];
            r4 = r3.mul;
            r5 = Reflect.apply(r4, r3, [r5, r7]);
            r4 = r3.mul;
            r4 = Reflect.apply(r4, r3, [r6, r7]);
            r6 = r3.mul;
            r7 = Reflect.apply(r6, r3, [r8, r7]);
            if (r2) { block = 206; continue; }
            r6 = r3.eql;
            r2 = r3.ONE;
            r2 = Reflect.apply(r6, r3, [r7, r2]);
            if (r2) { block = 190; continue; }
            r2 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r13 = "invZ was invalid";
            r14 = r6;
            r2 = Reflect.construct(r7, [r13]);
            r2 = H.isObject(r2) ? r2 : r6;
            throw r2;
          case 190:
            r2 = {x: null, y: null};
            r2.x = r5;
            r2.y = r4;
            return r2;
          case 206:
            r2 = {x: null, y: null};
            r4 = r3.ZERO;
            r2.x = r4;
            r3 = r3.ONE;
            r2.y = r3;
            return r2;
          case 234:
            r2 = globalThis;
            r3 = H.globalValue("TypeError");
            r2 = void 0;
            r4 = "\"invertedZ\" expected bigint, got type=";
            r1 = typeof r1;
            r13 = r4 + r1;
            r14 = r2;
            r1 = Reflect.construct(r3, [r13]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F21456 · clearCofactor
  function make21456(env) {
    return H.capture(function clearCofactor() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = this;
      r1 = env;
      r2 = r1[3];
      r1 = env.p;
      r3 = r1[3];
      if (!(r2 === r3)) {
        r3 = r1[4];
        if (!(r2 === r3)) {
          r3 = r1[5];
          if (!(r2 === r3)) {
            r1 = r1[6];
            if (!(r2 === r1)) {
              r1 = r0.multiplyUnsafe;
              r1 = Reflect.apply(r1, r0, [r2]);
              return r1;
            }
            r1 = r0.double;
            r2 = Reflect.apply(r1, r0, []);
            r1 = r2.double;
            r2 = Reflect.apply(r1, r2, []);
            r1 = r2.double;
            r1 = Reflect.apply(r1, r2, []);
            return r1;
          }
          r1 = r0.double;
          r2 = Reflect.apply(r1, r0, []);
          r1 = r2.double;
          r1 = Reflect.apply(r1, r2, []);
          return r1;
        }
        r1 = r0.double;
        r1 = Reflect.apply(r1, r0, []);
        return r1;
      }
      return r0;
    }, env);
  }

  // F21457 · toBytes
  function make21457(env) {
    return H.capture(function toBytes() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = this;
      r3 = r4.toAffine;
      r3 = Reflect.apply(r3, r4, []);
      r7 = r3.x;
      r4 = r3.y;
      r3 = env;
      r6 = r3[0];
      r3 = r6.toBytes;
      r3 = Reflect.apply(r3, r6, [r4]);
      r4 = r3.length;
      r0 = 1;
      r1 = r4 - r0;
      r4 = r3[r1];
      r5 = r6.isOdd;
      if (!(r5)) {
        r5 = globalThis;
        r9 = H.globalValue("Error");
        r8 = void 0;
        r10 = "Field does not have .isOdd()";
        r11 = r8;
        r5 = Reflect.construct(r9, [r10]);
        r5 = H.isObject(r5) ? r5 : r8;
        throw r5;
      }
      r5 = r6.isOdd;
      r5 = Reflect.apply(r5, r6, [r7]);
      r0 = 0;
      if (r5) {
        r0 = 128;
      }
      r0 = r4 | r0;
      r3[r1] = r0;
      return r3;
    }, env);
  }

  // F21458 · toHex
  function make21458(env) {
    return H.capture(function toHex() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_bytesToHex = value4.bytesToHex;
      const get_toBytes = this.toBytes;
      const value5 = Reflect.apply(get_toBytes, this, []);
      return get_bytesToHex(value5);
    }, env);
  }

  // F21459 · toString
  function make21459(env) {
    return H.capture(function toString() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r0 = r1.is0;
      r0 = Reflect.apply(r0, r1, []);
      r3 = "ZERO";
      if (!(r0)) {
        r0 = r1.toHex;
        r3 = Reflect.apply(r0, r1, []);
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ">";
      r0 = "<Point ";
      r0 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F21460 · normalize
  function make21460(env) {
    return H.capture(function normalize(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_normalizeZ = value4.normalizeZ;
      const value5 = env[7];
      return get_normalizeZ(value5, arg1);
    }, env);
  }

  // F21461 · getExtendedPublicKey
  function make21461(env) {
    return H.capture(function getExtendedPublicKey(arg1) {
      const value = env[13];
      const get_secretKey = value.secretKey;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_abytes = value5.abytes;
      const get_secretKey2 = value.secretKey;
      get_abytes(arg1, get_secretKey2, "secretKey");
      const value6 = value3[0];
      const value7 = value2(value6);
      const get_abytes2 = value7.abytes;
      const value8 = env[1];
      const value9 = value8(arg1);
      const value10 = 2 * get_secretKey;
      const value11 = get_abytes2(value9, value10, "hashedSecretKey");
      const value12 = env[8];
      const get_slice = value11.slice;
      const value13 = Reflect.apply(get_slice, value11, [0, get_secretKey]);
      const value14 = value12(value13);
      const get_slice2 = value11.slice;
      const value15 = 2 * get_secretKey;
      const value16 = Reflect.apply(get_slice2, value11, [get_secretKey, value15]);
      const value17 = env[4];
      const get_create = value17.create;
      const value18 = value3[0];
      const value19 = value2(value18);
      const get_bytesToNumberLE = value19.bytesToNumberLE;
      const value20 = get_bytesToNumberLE(value14);
      const value21 = Reflect.apply(get_create, value17, [value20]);
      const value22 = env[3];
      const get_multiply = value22.multiply;
      const value23 = Reflect.apply(get_multiply, value22, [value21]);
      const get_toBytes = value23.toBytes;
      const value24 = Reflect.apply(get_toBytes, value23, []);
      const value25 = {head: null, prefix: null, scalar: null, point: null, pointBytes: null};
      value25.head = value14;
      value25.prefix = value16;
      value25.scalar = value21;
      value25.point = value23;
      value25.pointBytes = value24;
      return value25;
    }, env);
  }

  // F21462 · getPublicKey
  function make21462(env) {
    return H.capture(function getPublicKey(arg1) {
      const value = env[10];
      const value2 = value(arg1);
      return value2.pointBytes;
    }, env);
  }

  // F21463 · hashDomainToScalar
  function make21463(env) {
    return H.capture(function hashDomainToScalar() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r11 = arguments[0];
      r1 = void 0;
      if (!(!(r11 === r1))) {
        r3 = globalThis;
        r4 = H.globalValue("Uint8Array");
        r3 = r4.of;
        r11 = Reflect.apply(r3, r4, []);
      }
      r4 = env;
      r14 = 1;
      r13 = H.rest(arguments, r14);
      r3 = env.p;
      r7 = r3[0];
      r3 = r3[1];
      r5 = r3[0];
      r5 = Reflect.apply(r7, r1, [r5]);
      r6 = r5.concatBytes;
      r5 = [];
      r12 = 0;
      r14 = r5;
      r0 = H.append(r14, r13, r12);
      r14 = r6;
      r13 = r5;
      r12 = void 0;
      r9 = Reflect.apply(r14, r12, r13);
      r6 = r4[1];
      r8 = r4[9];
      r5 = r3[0];
      r5 = Reflect.apply(r7, r1, [r5]);
      r10 = r5.abytes;
      r5 = "context";
      r5 = Reflect.apply(r10, r1, [r11, r1, r5]);
      r10 = r4[2];
      r2 = !r10;
      r2 = !r2;
      r5 = Reflect.apply(r8, r1, [r9, r5, r2]);
      r6 = Reflect.apply(r6, r1, [r5]);
      r5 = r4[4];
      r4 = r5.create;
      r3 = r3[0];
      r3 = Reflect.apply(r7, r1, [r3]);
      r3 = r3.bytesToNumberLE;
      r3 = Reflect.apply(r3, r1, [r6]);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F21464 · sign
  function make21464(env) {
    return H.capture(function sign(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = {};
      }
      r7 = arg1;
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[0];
      r1 = Reflect.apply(r3, r0, [r1]);
      r8 = r1.validateObject;
      r12 = "options";
      r13 = {};
      r14 = {};
      r16 = void 0;
      r15 = r4;
      r1 = Reflect.apply(r8, r16, [r15, r14, r13, r12]);
      r1 = r2[0];
      r1 = Reflect.apply(r3, r0, [r1]);
      r5 = r1.copyBytes;
      r1 = r2[0];
      r1 = Reflect.apply(r3, r0, [r1]);
      r6 = r1.abytes;
      r1 = "message";
      r1 = Reflect.apply(r6, r0, [r7, r0, r1]);
      r5 = Reflect.apply(r5, r0, [r1]);
      r1 = r2[0];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1._getOwnOption;
      r7 = "context";
      r6 = Reflect.apply(r1, r0, [r4, r7]);
      r10 = r6;
      if (!(r10 === r0)) {
        r1 = r2[0];
        r1 = Reflect.apply(r3, r0, [r1]);
        r4 = r1.copyBytes;
        r1 = r2[0];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.abytes;
        r1 = Reflect.apply(r1, r0, [r6, r0, r7]);
        r10 = Reflect.apply(r4, r0, [r1]);
      }
      r1 = env;
      r4 = r1[2];
      r8 = r5;
      if (r4) {
        r8 = Reflect.apply(r4, r0, [r5]);
      }
      r5 = arg2;
      r4 = r1[10];
      r4 = Reflect.apply(r4, r0, [r5]);
      r6 = r4.prefix;
      r9 = r4.scalar;
      r5 = r4.pointBytes;
      r4 = r1[11];
      r7 = Reflect.apply(r4, r0, [r10, r6, r8]);
      r11 = r1[3];
      r6 = r11.multiply;
      r11 = Reflect.apply(r6, r11, [r7]);
      r6 = r11.toBytes;
      r6 = Reflect.apply(r6, r11, []);
      r16 = void 0;
      r15 = r10;
      r14 = r6;
      r13 = r5;
      r12 = r8;
      r4 = Reflect.apply(r4, r16, [r15, r14, r13, r12]);
      r8 = r1[4];
      r5 = r8.create;
      r4 = r4 * r9;
      r4 = r7 + r4;
      r7 = Reflect.apply(r5, r8, [r4]);
      r4 = r8.isValid;
      r4 = Reflect.apply(r4, r8, [r7]);
      if (!(r4)) {
        r4 = globalThis;
        r9 = H.globalValue("Error");
        r5 = void 0;
        r15 = "sign failed: invalid s";
        r16 = r5;
        r4 = Reflect.construct(r9, [r15]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r4 = r2[0];
      r4 = Reflect.apply(r3, r0, [r4]);
      r5 = r4.concatBytes;
      r4 = r8.toBytes;
      r4 = Reflect.apply(r4, r8, [r7]);
      r4 = Reflect.apply(r5, r0, [r6, r4]);
      r2 = r2[0];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.abytes;
      r1 = r1[13];
      r2 = r1.signature;
      r1 = "result";
      r1 = Reflect.apply(r3, r0, [r4, r2, r1]);
      return r1;
    }, env);
  }

  // F21465 · verify
  function make21465(env) {
    return H.capture(function verify(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r6 = arguments[3];
              r8 = void 0;
              if (!(r6 === r8)) { block = 16; continue; }
              r6 = r3[12];
            case 16:
              handler = -1;
              r1 = void 0;
              r2 = void 0;
              r0 = void 0;
              r4 = env.p;
              r11 = r4[0];
              r10 = r4[1];
              r4 = r10[0];
              r4 = Reflect.apply(r11, r8, [r4]);
              r4 = r4.validateObject;
              r4 = Reflect.apply(r4, r8, [r6]);
              r4 = r10[0];
              r4 = Reflect.apply(r11, r8, [r4]);
              r4 = r4._getOwnOption;
              r15 = "context";
              r7 = Reflect.apply(r4, r8, [r6, r15]);
              r4 = r10[0];
              r4 = Reflect.apply(r11, r8, [r4]);
              r4 = r4._getOwnOption;
              r5 = "zip215";
              r9 = Reflect.apply(r4, r8, [r6, r5]);
              if (!(r9 === r8)) { block = 123; continue; }
              r4 = r3[12];
              r4 = r4.zip215;
              r4 = !r4;
              r9 = !r4;
            case 123:
              handler = -1;
              r17 = arg1;
              r16 = arg2;
              r18 = arg3;
              r4 = r3[13];
              r14 = r4.signature;
              r6 = r10[0];
              r6 = Reflect.apply(r11, r8, [r6]);
              r12 = r6.copyBytes;
              r6 = r10[0];
              r6 = Reflect.apply(r11, r8, [r6]);
              r13 = r6.abytes;
              r6 = "signature";
              r6 = Reflect.apply(r13, r8, [r17, r14, r6]);
              r13 = Reflect.apply(r12, r8, [r6]);
              r6 = r10[0];
              r6 = Reflect.apply(r11, r8, [r6]);
              r12 = r6.abytes;
              r6 = "message";
              r12 = Reflect.apply(r12, r8, [r16, r8, r6]);
              r6 = r10[0];
              r6 = Reflect.apply(r11, r8, [r6]);
              r6 = r6.copyBytes;
              r16 = r10[0];
              r16 = Reflect.apply(r11, r8, [r16]);
              r17 = r16.abytes;
              r16 = r4.publicKey;
              r4 = "publicKey";
              r4 = Reflect.apply(r17, r8, [r18, r16, r4]);
              r6 = Reflect.apply(r6, r8, [r4]);
              if (r9 === r8) { block = 291; continue; }
              r4 = r10[0];
              r4 = Reflect.apply(r11, r8, [r4]);
              r4 = r4.abool;
              r4 = Reflect.apply(r4, r8, [r9, r5]);
            case 291:
              handler = -1;
              r17 = r3[9];
              r4 = globalThis;
              r16 = H.globalValue("Uint8Array");
              r5 = r16.of;
              r16 = Reflect.apply(r5, r16, []);
              if (r7 === r8) { block = 341; continue; }
              r5 = r10[0];
              r5 = Reflect.apply(r11, r8, [r5]);
              r5 = r5.abytes;
              r15 = Reflect.apply(r5, r8, [r7, r8, r15]);
              block = 357; continue;
            case 341:
              handler = -1;
              r5 = H.globalValue("Uint8Array");
              r4 = r5.of;
              r15 = Reflect.apply(r4, r5, []);
            case 357:
              handler = -1;
              r4 = r3[2];
              r5 = !r4;
              r5 = !r5;
              r5 = Reflect.apply(r17, r8, [r16, r15, r5]);
              r5 = r12;
              if (!r4) { block = 385; continue; }
              r5 = Reflect.apply(r4, r8, [r12]);
            case 385:
              handler = -1;
              r4 = 2;
              r12 = r14 / r4;
              r15 = r13.subarray;
              r4 = 0;
              r4 = Reflect.apply(r15, r13, [r4, r12]);
              r10 = r10[0];
              r10 = Reflect.apply(r11, r8, [r10]);
              r11 = r10.bytesToNumberLE;
              r10 = r13.subarray;
              r10 = Reflect.apply(r10, r13, [r12, r14]);
              r12 = Reflect.apply(r11, r8, [r10]);
              handler = 586;
              r11 = r3[0];
              r10 = r11.fromBytes;
              r1 = Reflect.apply(r10, r11, [r6, r9]);
              r10 = r11.fromBytes;
              r2 = Reflect.apply(r10, r11, [r4, r9]);
              r11 = r3[3];
              r10 = r11.multiplyUnsafe;
              r0 = Reflect.apply(r10, r11, [r12]);
              handler = -1;
              if (r9) { block = 504; continue; }
              r10 = r1;
              r9 = r10.isSmallOrder;
              r9 = Reflect.apply(r9, r10, []);
              if (!r9) { block = 504; continue; }
              r9 = false;
              return r9;
            case 504:
              handler = -1;
              r3 = r3[11];
              r23 = void 0;
              r22 = r7;
              r21 = r4;
              r20 = r6;
              r19 = r5;
              r5 = Reflect.apply(r3, r23, [r22, r21, r20, r19]);
              r3 = r2;
              r2 = r3.add;
              r4 = r1;
              r1 = r4.multiplyUnsafe;
              r1 = Reflect.apply(r1, r4, [r5]);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.subtract;
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = r1.clearCofactor;
              r1 = Reflect.apply(r0, r1, []);
              r0 = r1.is0;
              r0 = Reflect.apply(r0, r1, []);
              return r0;
            case 586:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F21466 · randomSecretKey
  function make21466(env) {
    return H.capture(function randomSecretKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r3 = r1[5];
        r2 = r1[13];
        r2 = r2.seed;
        r4 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.abytes;
      r1 = r1[13];
      r2 = r1.seed;
      r1 = "seed";
      r1 = Reflect.apply(r3, r0, [r4, r2, r1]);
      return r1;
    }, env);
  }

  // F21467 · isValidSecretKey
  function make21467(env) {
    return H.capture(function isValidSecretKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.isBytes;
      r1 = Reflect.apply(r1, r0, [r3]);
      if (r1) {
        r2 = env;
        r3 = r3.length;
        r2 = r2[13];
        r2 = r2.secretKey;
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F21468 · isValidPublicKey
  function make21468(env) {
    return H.capture(function isValidPublicKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg2;
              r4 = void 0;
              if (r1 === r4) { block = 45; continue; }
              r0 = env.p;
              r2 = r0[0];
              r0 = r0[1];
              r0 = r0[0];
              r0 = Reflect.apply(r2, r4, [r0]);
              r2 = r0.abool;
              r0 = "zip215";
              r0 = Reflect.apply(r2, r4, [r1, r0]);
            case 45:
              handler = 89;
              r0 = env;
              r3 = r0[0];
              r2 = r3.fromBytes;
              if (!(r1 === r4)) { block = 72; continue; }
              r0 = r0[12];
              r1 = r0.zip215;
            case 72:
              handler = 89;
              r0 = arg1;
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              r0 = !r0;
              handler = -1;
              r0 = !r0;
              return r0;
            case 89:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F21469
  function make21469(env) {
    return H.capture(function fn21469(arg1) {
      return arg1;
    }, env);
  }

  // F21470
  function make21470(env) {
    return H.capture(function fn21470(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg3;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.abool;
      r2 = "phflag";
      r2 = Reflect.apply(r3, r0, [r1, r2]);
      r2 = arg2;
      r2 = r2.length;
      if (!(r2)) {
        if (!(r1)) {
          r1 = arg1;
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r5 = "Contexts/pre-hash are not supported";
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21471 · toMontgomery
  function make21471(env) {
    return H.capture(function toMontgomery(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[6];
      r0 = void 0;
      if (!(r2 === r0)) {
        r4 = arg1;
        r3 = r1[0];
        r1 = r3.fromBytes;
        r1 = Reflect.apply(r1, r3, [r4]);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r5 = "Montgomery conversion is not supported for this curve";
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21472 · toMontgomerySecret
  function make21472(env) {
    return H.capture(function toMontgomerySecret(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[7];
      r0 = void 0;
      if (!(r2 === r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "Montgomery conversion is not supported for this curve";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  return make1152(void 0);
};
