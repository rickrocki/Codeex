// Metro 1148 · ScalarMultiplier
module.exports = function(H) {
  // F1149
  function make1149(env) {
    return H.capture(function module1148(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r5 = make8698(r4);
      r4[9] = r5;
      r1 = void 0;
      r2 = make8699(r1);
      r4[11] = r2;
      r6 = make8700(r4);
      r4[12] = r6;
      r2 = make8703(r4);
      r4[13] = r2;
      r2 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r9, r10, [r3, r8, r7]);
      r3.ScalarMultiplier = r1;
      r7 = make8704(r4);
      r3.createCurveFields = r7;
      r7 = make8705(r1);
      r3.createKeygen = r7;
      r7 = make8702(r4);
      r3.interleavedMSMUnsafe = r7;
      r3.mulAddUnsafe = r6;
      r6 = make8697(r4);
      r3.normalizeZ = r6;
      r6 = make8701(r4);
      r3.pippenger = r6;
      r3.probeRandomBytes = r5;
      r5 = make8696(r4);
      r3.validatePointCons = r5;
      r5 = H.globalValue("BigInt");
      r0 = 0;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[2] = r5;
      r5 = H.globalValue("BigInt");
      r0 = 1;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[3] = r5;
      r5 = H.globalValue("BigInt");
      r0 = 4;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[4] = r5;
      r0 = 16;
      r4[5] = r0;
      r0 = 128;
      r4[6] = r0;
      r0 = 5;
      r4[7] = r0;
      r0 = 2147483648.0;
      r4[8] = r0;
      r2 = H.globalValue("WeakMap");
      r5 = void 0;
      r14 = r5;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r5;
      r4[10] = r2;
      r2 = make8706(r4); r5 = r2.prototype;
      r6 = r5;
      r7 = "buildWnafTable";
      r5 = make8707(r1);
      H.own(r6, r7, r5, false);
      r7 = "wnafCachedCT";
      r5 = make8708(r4);
      H.own(r6, r7, r5, false);
      r7 = "getWnafPrecomputes";
      r5 = make8709(r1);
      H.own(r6, r7, r5, false);
      r7 = "assertPoint";
      r5 = make8710(r1);
      H.own(r6, r7, r5, false);
      r7 = "validateMulInput";
      r5 = make8711(r4);
      H.own(r6, r7, r5, false);
      r7 = "runCT";
      r5 = make8712(r4);
      H.own(r6, r7, r5, false);
      r7 = "mulCT";
      r5 = make8713(r1);
      H.own(r6, r7, r5, false);
      r7 = "mulCTBlinded";
      r5 = make8714(r4);
      H.own(r6, r7, r5, false);
      r7 = "fixedWindowCT";
      r5 = make8715(r4);
      H.own(r6, r7, r5, false);
      r7 = "shouldBlind";
      r5 = make8716(r4);
      H.own(r6, r7, r5, false);
      r7 = "mulSecret";
      r5 = make8717(r1);
      H.own(r6, r7, r5, false);
      r7 = "mulUnsafe";
      r5 = make8718(r4);
      H.own(r6, r7, r5, false);
      r7 = "setWindowSize";
      r5 = make8719(r4);
      H.own(r6, r7, r5, false);
      r5 = "hasWindowSize";
      r4 = make8720(r4);
      H.own(r6, r5, r4, false);
      r3.ScalarMultiplier = r2;
      return r1;
    }, env);
  }

  // F8696 · validatePointCons
  function make8696(env) {
    return H.capture(function validatePointCons(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      if (!(!(typeof r1 === "function"))) {
        r2 = env;
        r3 = r2[0];
        r2 = r2[1];
        r4 = r2[0];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.afunction;
        r5 = r1.fromAffine;
        r4 = "Point.fromAffine";
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.afunction;
        r5 = r1.fromBytes;
        r4 = "Point.fromBytes";
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.afunction;
        r5 = r1.fromHex;
        r4 = "Point.fromHex";
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.aobject;
        r5 = r1.BASE;
        r4 = "Point.BASE";
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.aobject;
        r5 = r1.ZERO;
        r4 = "Point.ZERO";
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r5 = r4.validateField;
        r4 = r1.Fp;
        r4 = Reflect.apply(r5, r0, [r4]);
        r2 = r2[1];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.validateField;
        r2 = r1.Fn;
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "\"Point\" expected constructor, got type=";
      r1 = typeof r1;
      r8 = r4 + r1;
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8697 · normalizeZ
  function make8697(env) {
    return H.capture(function normalizeZ(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(null);
      r1 = arg1;
      r2[0] = r1;
      if (!(!(typeof r1 === "function"))) {
        r3 = env;
        r4 = arg2;
        r5 = r3[0];
        r3 = r3[1];
        r6 = r3[0];
        r0 = void 0;
        r6 = Reflect.apply(r5, r0, [r6]);
        r8 = r6.afunction;
        r7 = r1.fromAffine;
        r6 = "Point.fromAffine";
        r6 = Reflect.apply(r8, r0, [r7, r6]);
        r6 = r3[0];
        r6 = Reflect.apply(r5, r0, [r6]);
        r8 = r6.afunction;
        r7 = r1.fromBytes;
        r6 = "Point.fromBytes";
        r6 = Reflect.apply(r8, r0, [r7, r6]);
        r6 = r3[0];
        r6 = Reflect.apply(r5, r0, [r6]);
        r8 = r6.afunction;
        r7 = r1.fromHex;
        r6 = "Point.fromHex";
        r6 = Reflect.apply(r8, r0, [r7, r6]);
        r6 = r3[0];
        r6 = Reflect.apply(r5, r0, [r6]);
        r8 = r6.aobject;
        r7 = r1.BASE;
        r6 = "Point.BASE";
        r6 = Reflect.apply(r8, r0, [r7, r6]);
        r6 = r3[0];
        r6 = Reflect.apply(r5, r0, [r6]);
        r8 = r6.aobject;
        r7 = r1.ZERO;
        r6 = "Point.ZERO";
        r6 = Reflect.apply(r8, r0, [r7, r6]);
        r6 = r3[1];
        r6 = Reflect.apply(r5, r0, [r6]);
        r7 = r6.validateField;
        r6 = r1.Fp;
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r3[1];
        r6 = Reflect.apply(r5, r0, [r6]);
        r7 = r6.validateField;
        r6 = r1.Fn;
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = H.scope(null);
        r6[0] = r1;
        r7 = r3[0];
        r7 = Reflect.apply(r5, r0, [r7]);
        r8 = r7.aarray;
        r7 = "points";
        r7 = Reflect.apply(r8, r0, [r4, r7]);
        r7 = r4.forEach;
        r6 = make21412(r6);
        r6 = Reflect.apply(r7, r4, [r6]);
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        r6 = r3.FpInvertBatch;
        r5 = r1.Fp;
        r7 = r4.map;
        r3 = make21410(r0);
        r3 = Reflect.apply(r7, r4, [r3]);
        r3 = Reflect.apply(r6, r0, [r5, r3]);
        r2[1] = r3;
        r3 = r4.map;
        r2 = make21411(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "\"Point\" expected constructor, got type=";
      r1 = typeof r1;
      r10 = r4 + r1;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8698 · probeRandomBytes
  function make8698(env) {
    return H.capture(function probeRandomBytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = void 0;
              r2 = void 0;
              if (r1 === r0) { block = 98; continue; }
              r3 = env;
              r6 = r3[0];
              r4 = r3[1];
              r3 = r4[0];
              r3 = Reflect.apply(r6, r0, [r3]);
              r5 = r3.afunction;
              r3 = "randomBytes";
              r3 = Reflect.apply(r5, r0, [r1, r3]);
              handler = 94;
              r3 = arg2;
              r5 = Reflect.apply(r1, r0, [r3]);
              r2 = r5;
              r4 = r4[0];
              r4 = Reflect.apply(r6, r0, [r4]);
              r4 = r4.isBytes;
              r4 = Reflect.apply(r4, r0, [r5]);
              if (!r4) { block = 92; continue; }
              r2 = r2.length;
              if (!(r2 === r3)) { block = 92; continue; }
              handler = -1;
              return r1;
            case 92:
              handler = -1;
              return r0;
            case 94:
              handler = -1;
              r1 = caught;
              return r0;
            case 98:
              handler = -1;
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

  // F8699 · wnafWalk
  function make8699(env) {
    return H.capture(function wnafWalk(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg2;
              r6 = arg3;
              r5 = 0;
              r8 = 0;
              r2 = r6;
              r1 = H.begin(r2);
              r4 = globalThis;
              r0 = void 0;
            case 20:
              handler = -1;
              r3 = r2;
              step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
              r9 = r1;
              if (r9 === r0) { block = 68; continue; }
              handler = 61;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r9 = r8;
              r3 = r3.length;
              r8 = Reflect.apply(r10, r11, [r9, r3]);
              block = 20; continue;
            case 61:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 68:
              handler = -1;
              r0 = arg1;
              r1 = r8;
              r3 = 1;
              r2 = r1 - r3;
              r1 = r0;
              r0 = r1;
              if (!(r5 <= r2)) { block = 259; continue; }
            case 94:
              handler = -1;
              r9 = r8;
              r11 = r9 - r3;
              r9 = r2;
              r12 = r1;
              r10 = r12;
              if (r9 === r11) { block = 124; continue; }
              r11 = r12.double;
              r10 = Reflect.apply(r11, r12, []);
            case 124:
              handler = -1;
              r11 = r6.length;
              r11 = r5 < r11;
              r12 = r10;
              r13 = 0;
              r10 = r12;
              if (!r11) { block = 242; continue; }
            case 144:
              handler = -1;
              r11 = r6[r13];
              r18 = r11[r9];
              r11 = r13;
              r17 = r12;
              r15 = r17;
              if (!r18) { block = 223; continue; }
              r16 = r7[r11];
              r19 = H.globalValue("Math");
              r14 = r19.abs;
              r14 = Reflect.apply(r14, r19, [r18]);
              r14 = r14 - r3;
              r14 = r14 >> r3;
              r19 = r16[r14];
              r16 = r17.add;
              r14 = r19;
              if (!(r18 < r5)) { block = 218; continue; }
              r18 = r19.negate;
              r14 = Reflect.apply(r18, r19, []);
            case 218:
              handler = -1;
              r15 = Reflect.apply(r16, r17, [r14]);
            case 223:
              handler = -1;
              r13 = r11 + r3;
              r11 = r6.length;
              r12 = r15;
              r10 = r12;
              if (r13 < r11) { block = 144; continue; }
            case 242:
              handler = -1;
              r2 = r9 - r3;
              r1 = r10;
              r0 = r1;
              if (r5 <= r2) { block = 94; continue; }
            case 259:
              handler = -1;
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

  // F8700 · mulAddUnsafe
  function make8700(env) {
    return H.capture(function mulAddUnsafe(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arguments[3];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r2 = arg1;
      if (!(!(typeof r2 === "function"))) {
        r4 = env;
        r7 = arg2;
        r6 = r4[0];
        r3 = r4[1];
        r8 = r3[0];
        r8 = Reflect.apply(r6, r0, [r8]);
        r10 = r8.afunction;
        r9 = r2.fromAffine;
        r8 = "Point.fromAffine";
        r8 = Reflect.apply(r10, r0, [r9, r8]);
        r8 = r3[0];
        r8 = Reflect.apply(r6, r0, [r8]);
        r10 = r8.afunction;
        r9 = r2.fromBytes;
        r8 = "Point.fromBytes";
        r8 = Reflect.apply(r10, r0, [r9, r8]);
        r8 = r3[0];
        r8 = Reflect.apply(r6, r0, [r8]);
        r10 = r8.afunction;
        r9 = r2.fromHex;
        r8 = "Point.fromHex";
        r8 = Reflect.apply(r10, r0, [r9, r8]);
        r8 = r3[0];
        r8 = Reflect.apply(r6, r0, [r8]);
        r10 = r8.aobject;
        r9 = r2.BASE;
        r8 = "Point.BASE";
        r8 = Reflect.apply(r10, r0, [r9, r8]);
        r8 = r3[0];
        r8 = Reflect.apply(r6, r0, [r8]);
        r10 = r8.aobject;
        r9 = r2.ZERO;
        r8 = "Point.ZERO";
        r8 = Reflect.apply(r10, r0, [r9, r8]);
        r8 = r3[1];
        r8 = Reflect.apply(r6, r0, [r8]);
        r9 = r8.validateField;
        r8 = r2.Fp;
        r8 = Reflect.apply(r9, r0, [r8]);
        r8 = r3[1];
        r8 = Reflect.apply(r6, r0, [r8]);
        r9 = r8.validateField;
        r8 = r2.Fn;
        r8 = Reflect.apply(r9, r0, [r8]);
        r8 = H.scope(null);
        r8[0] = r2;
        r9 = r3[0];
        r9 = Reflect.apply(r6, r0, [r9]);
        r10 = r9.aarray;
        r9 = "points";
        r9 = Reflect.apply(r10, r0, [r7, r9]);
        r9 = r7.forEach;
        r8 = make21412(r8);
        r8 = Reflect.apply(r9, r7, [r8]);
        r3 = r3[0];
        r3 = Reflect.apply(r6, r0, [r3]);
        r6 = r3.abool;
        r3 = "allowOversized";
        r3 = Reflect.apply(r6, r0, [r5, r3]);
        r6 = r2.Fn;
        r3 = void 0;
        if (r5) {
          r5 = r2.Fn;
          r13 = r5.ORDER;
          r12 = r4[4];
          r3 = r13 ** r12;
        }
        r8 = arg3;
        r5 = H.scope(env);
        r5[0] = r6;
        r5[1] = r3;
        r3 = globalThis;
        r9 = H.globalValue("Array");
        r6 = r9.isArray;
        r6 = Reflect.apply(r6, r9, [r8]);
        if (!(r6)) {
          r10 = H.globalValue("Error");
          r9 = void 0;
          r13 = "array of scalars expected";
          r14 = r9;
          r6 = Reflect.construct(r10, [r13]);
          r6 = H.isObject(r6) ? r6 : r9;
          throw r6;
        }
        r6 = r8.forEach;
        r5 = make21413(r5);
        r5 = Reflect.apply(r6, r8, [r5]);
        r6 = r7.length;
        r5 = r8.length;
        if (!(!(r6 === r5))) {
          r6 = r7.map;
          r5 = make21414(r0);
          r7 = Reflect.apply(r6, r7, [r5]);
          r6 = r8.map;
          r5 = make21415(r4);
          r6 = Reflect.apply(r6, r8, [r5]);
          r5 = r4[11];
          r4 = r2.ZERO;
          r4 = Reflect.apply(r5, r0, [r4, r7, r6]);
          return r4;
        }
        r5 = H.globalValue("Error");
        r4 = void 0;
        r13 = "arrays of points and scalars must have equal length";
        r14 = r4;
        r3 = Reflect.construct(r5, [r13]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r5 = "\"Point\" expected constructor, got type=";
      r2 = typeof r2;
      r13 = r5 + r2;
      r14 = r3;
      r2 = Reflect.construct(r4, [r13]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8701 · pippenger
  function make8701(env) {
    return H.capture(function pippenger(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            if (!(typeof r9 === "function")) { block = 852; continue; }
            r10 = env;
            r18 = arg2;
            r17 = arg3;
            r13 = r10[0];
            r12 = r10[1];
            r10 = r12[0];
            r7 = void 0;
            r10 = Reflect.apply(r13, r7, [r10]);
            r14 = r10.afunction;
            r11 = r9.fromAffine;
            r10 = "Point.fromAffine";
            r10 = Reflect.apply(r14, r7, [r11, r10]);
            r10 = r12[0];
            r10 = Reflect.apply(r13, r7, [r10]);
            r14 = r10.afunction;
            r11 = r9.fromBytes;
            r10 = "Point.fromBytes";
            r10 = Reflect.apply(r14, r7, [r11, r10]);
            r10 = r12[0];
            r10 = Reflect.apply(r13, r7, [r10]);
            r14 = r10.afunction;
            r11 = r9.fromHex;
            r10 = "Point.fromHex";
            r10 = Reflect.apply(r14, r7, [r11, r10]);
            r10 = r12[0];
            r10 = Reflect.apply(r13, r7, [r10]);
            r14 = r10.aobject;
            r11 = r9.BASE;
            r10 = "Point.BASE";
            r10 = Reflect.apply(r14, r7, [r11, r10]);
            r10 = r12[0];
            r10 = Reflect.apply(r13, r7, [r10]);
            r14 = r10.aobject;
            r11 = r9.ZERO;
            r10 = "Point.ZERO";
            r10 = Reflect.apply(r14, r7, [r11, r10]);
            r10 = r12[1];
            r10 = Reflect.apply(r13, r7, [r10]);
            r11 = r10.validateField;
            r10 = r9.Fp;
            r10 = Reflect.apply(r11, r7, [r10]);
            r10 = r12[1];
            r10 = Reflect.apply(r13, r7, [r10]);
            r11 = r10.validateField;
            r10 = r9.Fn;
            r10 = Reflect.apply(r11, r7, [r10]);
            r19 = r9.Fn;
            r10 = H.scope(null);
            r10[0] = r9;
            r11 = r12[0];
            r11 = Reflect.apply(r13, r7, [r11]);
            r14 = r11.aarray;
            r11 = "points";
            r11 = Reflect.apply(r14, r7, [r18, r11]);
            r11 = r18.forEach;
            r10 = make21412(r10);
            r10 = Reflect.apply(r11, r18, [r10]);
            r11 = H.scope(env);
            r11[0] = r19;
            r11[1] = r7;
            r10 = globalThis;
            r15 = H.globalValue("Array");
            r14 = r15.isArray;
            r14 = Reflect.apply(r14, r15, [r17]);
            if (r14) { block = 364; continue; }
            r16 = H.globalValue("Error");
            r15 = void 0;
            r26 = "array of scalars expected";
            r27 = r15;
            r14 = Reflect.construct(r16, [r26]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
          case 364:
            r14 = r17.forEach;
            r11 = make21413(r11);
            r11 = Reflect.apply(r14, r17, [r11]);
            r20 = r18.length;
            r16 = r17.length;
            if (!(r20 === r16)) { block = 823; continue; }
            r11 = r9.ZERO;
            r4 = 0;
            if (r20 === r4) { block = 821; continue; }
            r14 = r12[0];
            r14 = Reflect.apply(r13, r7, [r14]);
            r15 = r14.bitLen;
            r14 = H.globalValue("BigInt");
            r14 = Reflect.apply(r14, r7, [r20]);
            r14 = Reflect.apply(r15, r7, [r14]);
            r5 = 12;
            if (r14 > r5) { block = 480; continue; }
            r5 = 4;
            if (r14 > r5) { block = 471; continue; }
            r8 = r14 > r4;
            r5 = 1;
            if (!r8) { block = 487; continue; }
            r5 = 2;
            block = 487; continue;
          case 471:
            r3 = 2;
            r5 = r14 - r3;
            block = 487; continue;
          case 480:
            r3 = 3;
            r5 = r14 - r3;
          case 487:
            r12 = r12[0];
            r12 = Reflect.apply(r13, r7, [r12]);
            r12 = r12.bitMask;
            r15 = Reflect.apply(r12, r7, [r5]);
            r14 = H.globalValue("Array");
            r12 = H.globalValue("Number");
            r12 = Reflect.apply(r12, r7, [r15]);
            r1 = 1;
            r26 = r12 + r1;
            r13 = void 0;
            r27 = r13;
            r12 = Reflect.construct(r14, [r26]);
            r13 = H.isObject(r12) ? r12 : r13;
            r12 = r13.fill;
            r14 = Reflect.apply(r12, r13, [r11]);
            r13 = H.globalValue("Math");
            r12 = r13.floor;
            r19 = r19.BITS;
            r3 = r19 - r1;
            r3 = r3 / r5;
            r12 = Reflect.apply(r12, r13, [r3]);
            r3 = r12 * r5;
            r13 = r11;
            r12 = r13;
            if (!(r4 <= r3)) { block = 819; continue; }
          case 603:
            r19 = r14.fill;
            r19 = Reflect.apply(r19, r14, [r11]);
            r8 = r4 < r16;
            r2 = r3;
            r21 = r13;
            r0 = 0;
            if (!r8) { block = 692; continue; }
          case 628:
            r22 = r17[r0];
            r20 = H.globalValue("Number");
            r19 = H.globalValue("BigInt");
            r19 = Reflect.apply(r19, r7, [r2]);
            r19 = r22 >> r19;
            r19 = r19 & r15;
            r20 = Reflect.apply(r20, r7, [r19]);
            r23 = r14[r20];
            r22 = r23.add;
            r19 = r18[r0];
            r19 = Reflect.apply(r22, r23, [r19]);
            r14[r20] = r19;
            r0 = r0 + r1;
            if (r0 < r16) { block = 628; continue; }
          case 692:
            r19 = r14.length;
            r0 = r19 - r1;
            r22 = r11;
            r19 = r22;
            r20 = r19;
            if (!(r4 < r0)) { block = 752; continue; }
          case 714:
            r24 = r22.add;
            r23 = r14[r0];
            r24 = Reflect.apply(r24, r22, [r23]);
            r23 = r19.add;
            r19 = Reflect.apply(r23, r19, [r24]);
            r0 = r0 - r1;
            r22 = r24;
            r20 = r19;
            if (r4 < r0) { block = 714; continue; }
          case 752:
            r19 = r21.add;
            r21 = Reflect.apply(r19, r21, [r20]);
            r19 = r21;
            if (r2 === r4) { block = 802; continue; }
            r20 = r21;
            r19 = r20;
            r0 = 0;
            if (!(r0 < r5)) { block = 802; continue; }
          case 781:
            r21 = r20.double;
            r20 = Reflect.apply(r21, r20, []);
            r0 = r0 + r1;
            r19 = r20;
            if (r0 < r5) { block = 781; continue; }
          case 802:
            r3 = r2 - r5;
            r13 = r19;
            r12 = r13;
            if (r4 <= r3) { block = 603; continue; }
          case 819:
            return r12;
          case 821:
            return r11;
          case 823:
            r12 = H.globalValue("Error");
            r11 = void 0;
            r26 = "arrays of points and scalars must have equal length";
            r27 = r11;
            r10 = Reflect.construct(r12, [r26]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 852:
            r10 = globalThis;
            r11 = H.globalValue("TypeError");
            r10 = void 0;
            r12 = "\"Point\" expected constructor, got type=";
            r9 = typeof r9;
            r26 = r12 + r9;
            r27 = r10;
            r9 = Reflect.construct(r11, [r26]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
        }
      }
    }, env);
  }

  // F8702 · interleavedMSMUnsafe
  function make8702(env) {
    return H.capture(function interleavedMSMUnsafe(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = H.scope(env);
      r5 = arg1;
      r6[0] = r5;
      r7 = arg3;
      r6[1] = r7;
      if (!(!(typeof r5 === "function"))) {
        r8 = env;
        r13 = r8[0];
        r12 = r8[1];
        r9 = r12[0];
        r4 = void 0;
        r9 = Reflect.apply(r13, r4, [r9]);
        r11 = r9.afunction;
        r10 = r5.fromAffine;
        r9 = "Point.fromAffine";
        r9 = Reflect.apply(r11, r4, [r10, r9]);
        r9 = r12[0];
        r9 = Reflect.apply(r13, r4, [r9]);
        r11 = r9.afunction;
        r10 = r5.fromBytes;
        r9 = "Point.fromBytes";
        r9 = Reflect.apply(r11, r4, [r10, r9]);
        r9 = r12[0];
        r9 = Reflect.apply(r13, r4, [r9]);
        r11 = r9.afunction;
        r10 = r5.fromHex;
        r9 = "Point.fromHex";
        r9 = Reflect.apply(r11, r4, [r10, r9]);
        r9 = r12[0];
        r9 = Reflect.apply(r13, r4, [r9]);
        r11 = r9.aobject;
        r10 = r5.BASE;
        r9 = "Point.BASE";
        r9 = Reflect.apply(r11, r4, [r10, r9]);
        r9 = r12[0];
        r9 = Reflect.apply(r13, r4, [r9]);
        r11 = r9.aobject;
        r10 = r5.ZERO;
        r9 = "Point.ZERO";
        r9 = Reflect.apply(r11, r4, [r10, r9]);
        r9 = r12[1];
        r9 = Reflect.apply(r13, r4, [r9]);
        r10 = r9.validateField;
        r9 = r5.Fp;
        r9 = Reflect.apply(r10, r4, [r9]);
        r9 = r12[1];
        r9 = Reflect.apply(r13, r4, [r9]);
        r10 = r9.validateField;
        r9 = r5.Fn;
        r9 = Reflect.apply(r10, r4, [r9]);
        r9 = r5.Fn;
        r6[2] = r9;
        r9 = r9.BITS;
        r10 = r12[0];
        r10 = Reflect.apply(r13, r4, [r10]);
        r11 = r10.anumber;
        r10 = "windowSize";
        r10 = Reflect.apply(r11, r4, [r7, r10]);
        r2 = 2;
        if (!(r7 < r2)) {
          if (!(r7 > r9)) {
            r11 = arg2;
            r10 = H.scope(null);
            r10[0] = r5;
            r12 = r12[0];
            r12 = Reflect.apply(r13, r4, [r12]);
            r13 = r12.aarray;
            r12 = "points";
            r12 = Reflect.apply(r13, r4, [r11, r12]);
            r12 = r11.forEach;
            r10 = make21412(r10);
            r10 = Reflect.apply(r12, r11, [r10]);
            r10 = r11.length;
            r14 = r7 - r2;
            r15 = r2;
            r0 = r15 ** r14;
            r1 = r10 * r0;
            r10 = r5.Fp;
            r10 = r10.BYTES;
            r0 = 4;
            r3 = r0 * r10;
            r0 = 128;
            r0 = r3 + r0;
            r1 = r1 * r0;
            r4 = r8[8];
            if (!(r1 > r4)) {
              r10 = r11.map;
              r8 = make21416(r6);
              r8 = Reflect.apply(r10, r11, [r8]);
              r6[3] = r8;
              r6 = make21417(r6);
              return r6;
            }
            r6 = globalThis;
            r10 = H.globalValue("RangeError");
            r8 = H.globalValue("Math");
            r6 = r8.ceil;
            r0 = 1048576;
            r1 = r1 / r0;
            r8 = Reflect.apply(r6, r8, [r1]);
            r6 = "invalid window size: table would need ~";
            r12 = r6 + r8;
            r8 = void 0;
            r11 = " MiB";
            r0 = r4 / r0;
            r6 = " MiB, max ";
            r6 = r12 + r6;
            r6 = r6 + r0;
            r15 = r6 + r11;
            r16 = r8;
            r6 = Reflect.construct(r10, [r15]);
            r6 = H.isObject(r6) ? r6 : r8;
            throw r6;
          }
        }
        r6 = globalThis;
        r8 = H.globalValue("RangeError");
        r10 = "..";
        r6 = "invalid window size, expected [";
        r6 = r6 + r2;
        r6 = r6 + r10;
        r9 = r6 + r9;
        r6 = "], got W=";
        r6 = r9 + r6;
        r15 = r6 + r7;
        r7 = void 0;
        r16 = r7;
        r6 = Reflect.construct(r8, [r15]);
        r6 = H.isObject(r6) ? r6 : r7;
        throw r6;
      }
      r6 = globalThis;
      r7 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "\"Point\" expected constructor, got type=";
      r5 = typeof r5;
      r15 = r8 + r5;
      r16 = r6;
      r5 = Reflect.construct(r7, [r15]);
      r5 = H.isObject(r5) ? r5 : r6;
      throw r5;
    }, env);
  }

  // F8703 · createField
  function make8703(env) {
    return H.capture(function createField(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r1 = arg2;
      if (!(r1)) {
        r6 = arg3;
        r5 = r2[0];
        r3 = r2[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.Field;
        r3 = {isLE: null};
        r3.isLE = r6;
        r3 = Reflect.apply(r5, r0, [r4, r3]);
        return r3;
      }
      r3 = r1.ORDER;
      if (!(!(r3 === r4))) {
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.validateField;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r8 = "Field.ORDER must match order: Fp == p, Fn == n";
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8704 · createCurveFields
  function make8704(env) {
    return H.capture(function createCurveFields(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = arguments[2];
              r8 = void 0;
              if (!(r12 === r8)) { block = 11; continue; }
              r12 = {};
            case 11:
              handler = -1;
              r4 = arg1;
              r14 = void 0;
              r13 = void 0;
              r11 = void 0;
              r9 = void 0;
              r5 = void 0;
              r2 = "weierstrass";
              if (r4 === r2) { block = 45; continue; }
              r0 = "edwards";
              if (!(r4 === r0)) { block = 687; continue; }
            case 45:
              handler = -1;
              r10 = arguments[3];
              if (!(r10 === r8)) { block = 60; continue; }
              r0 = "edwards";
              r10 = r4 === r0;
            case 60:
              handler = -1;
              r7 = arg2;
              if (!r7) { block = 633; continue; }
              if (!(typeof r7 === "object")) { block = 633; continue; }
              r1 = env;
              r3 = r1[0];
              r0 = r1[1];
              r0 = r0[0];
              r0 = Reflect.apply(r3, r8, [r0]);
              r0 = r0.validateObject;
              r0 = Reflect.apply(r0, r8, [r12]);
              r0 = "d";
              if (!(r4 === r2)) { block = 120; continue; }
              r0 = "b";
            case 120:
              handler = -1;
              r6 = {};
              r15 = ["p", "n", "h", "Gx", "Gy", "a"];
              r15[6] = r0;
              r2 = r15;
              r3 = H.begin(r2);
            case 142:
              handler = -1;
              r15 = r2;
              step = H.next(r3); if (step) { r16 = step.value; } else { r3 = r16 = void 0; };
              r15 = r3;
              if (r15 === r8) { block = 214; continue; }
              handler = 207;
              r14 = r16;
              r17 = r1[0];
              r15 = r1[1];
              r15 = r15[0];
              r15 = Reflect.apply(r17, r8, [r15]);
              r15 = r15._getOwnOption;
              r15 = Reflect.apply(r15, r8, [r7, r16]);
              r13 = r15;
              if (r15 === r8) { block = 205; continue; }
              r16 = r14;
              r15 = r13;
              r6[r16] = r15;
            case 205:
              handler = 207;
              block = 142; continue;
            case 207:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 214:
              handler = -1;
              r2 = ["p", "n", "h"];
              r3 = H.begin(r2);
            case 227:
              handler = -1;
              r13 = r2;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r14 = r3;
              if (r14 === r8) { block = 359; continue; }
              handler = 352;
              r11 = r13;
              r14 = r6[r13];
              r9 = r14;
              r15 = r1[0];
              r13 = r1[1];
              r13 = r13[0];
              r13 = Reflect.apply(r15, r8, [r13]);
              r13 = r13.isPosBig;
              r13 = Reflect.apply(r13, r8, [r14]);
              if (!r13) { block = 293; continue; }
              r14 = r9;
              r13 = r1[2];
              if (!(r14 === r13)) { block = 350; continue; }
            case 293:
              handler = 352;
              r13 = globalThis;
              r15 = H.globalValue("Error");
              r17 = r11;
              r13 = H.globalValue("HermesInternal");
              r16 = r13.concat;
              r14 = " must be positive bigint";
              r13 = "CURVE.";
              r20 = Reflect.apply(r16, r13, [r17, r14]);
              r14 = void 0;
              r21 = r14;
              r13 = Reflect.construct(r15, [r20]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 350:
              handler = 352;
              block = 227; continue;
            case 352:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 359:
              handler = -1;
              r9 = r1[13];
              r3 = r6.p;
              r11 = r1[0];
              r1 = r1[1];
              r2 = r1[0];
              r2 = Reflect.apply(r11, r8, [r2]);
              r13 = r2._getOwnOption;
              r2 = "Fp";
              r2 = Reflect.apply(r13, r8, [r12, r2]);
              r2 = Reflect.apply(r9, r8, [r3, r2, r10]);
              r3 = r6.n;
              r1 = r1[0];
              r1 = Reflect.apply(r11, r8, [r1]);
              r11 = r1._getOwnOption;
              r1 = "Fn";
              r1 = Reflect.apply(r11, r8, [r12, r1]);
              r1 = Reflect.apply(r9, r8, [r3, r1, r10]);
              r9 = ["Gx", "Gy", "a"];
              r9[3] = r0;
              r0 = r9;
              r3 = H.begin(r0);
            case 467:
              handler = -1;
              r9 = r0;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r8) { block = 568; continue; }
              handler = 561;
              r5 = r9;
              r10 = r2.isValid;
              r9 = r6[r9];
              r9 = Reflect.apply(r10, r2, [r9]);
              if (r9) { block = 559; continue; }
              r9 = globalThis;
              r11 = H.globalValue("Error");
              r13 = r5;
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r10 = " must be valid field element of CURVE.Fp";
              r9 = "CURVE.";
              r20 = Reflect.apply(r12, r9, [r13, r10]);
              r10 = void 0;
              r21 = r10;
              r9 = Reflect.construct(r11, [r20]);
              r9 = H.isObject(r9) ? r9 : r10;
              throw r9;
            case 559:
              handler = 561;
              block = 467; continue;
            case 561:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 568:
              handler = -1;
              r0 = globalThis;
              r5 = H.globalValue("Object");
              r3 = r5.freeze;
              r0 = {};
              r20 = r0;
              r19 = r7;
              r7 = H.spread(r20, r19);
              r20 = r0;
              r19 = r6;
              r6 = H.spread(r20, r19);
              r3 = Reflect.apply(r3, r5, [r0]);
              r0 = {CURVE: null, Fp: null, Fn: null};
              r0.CURVE = r3;
              r0.Fp = r2;
              r0.Fn = r1;
              return r0;
            case 633:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r1 = " CURVE object";
              r0 = "expected valid ";
              r20 = Reflect.apply(r3, r0, [r4, r1]);
              r1 = void 0;
              r21 = r1;
              r0 = Reflect.construct(r2, [r20]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 687:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r20 = "expected curve type \"weierstrass\" or \"edwards\"";
              r21 = r1;
              r0 = Reflect.construct(r2, [r20]);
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

  // F8705 · createKeygen
  function make8705(env) {
    return H.capture(function createKeygen(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      return make21418(scope);
    }, env);
  }

  // F8706 · ScalarMultiplier
  function make8706(env) {
    return H.capture(function ScalarMultiplier(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = new.target;
      r2 = r2.prototype;
      r4 = Object.setPrototypeOf({wnafPrecomputes: null}, r2);
      r3 = globalThis;
      r2 = H.globalValue("WeakMap");
      r5 = void 0;
      r14 = r5;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r5;
      r4.wnafPrecomputes = r2;
      r2 = arg1;
      if (!(!(typeof r2 === "function"))) {
        r7 = env;
        r6 = arg2;
        r8 = r7[0];
        r5 = r7[1];
        r9 = r5[0];
        r0 = void 0;
        r9 = Reflect.apply(r8, r0, [r9]);
        r11 = r9.afunction;
        r10 = r2.fromAffine;
        r9 = "Point.fromAffine";
        r9 = Reflect.apply(r11, r0, [r10, r9]);
        r9 = r5[0];
        r9 = Reflect.apply(r8, r0, [r9]);
        r11 = r9.afunction;
        r10 = r2.fromBytes;
        r9 = "Point.fromBytes";
        r9 = Reflect.apply(r11, r0, [r10, r9]);
        r9 = r5[0];
        r9 = Reflect.apply(r8, r0, [r9]);
        r11 = r9.afunction;
        r10 = r2.fromHex;
        r9 = "Point.fromHex";
        r9 = Reflect.apply(r11, r0, [r10, r9]);
        r9 = r5[0];
        r9 = Reflect.apply(r8, r0, [r9]);
        r11 = r9.aobject;
        r10 = r2.BASE;
        r9 = "Point.BASE";
        r9 = Reflect.apply(r11, r0, [r10, r9]);
        r9 = r5[0];
        r9 = Reflect.apply(r8, r0, [r9]);
        r11 = r9.aobject;
        r10 = r2.ZERO;
        r9 = "Point.ZERO";
        r9 = Reflect.apply(r11, r0, [r10, r9]);
        r9 = r5[1];
        r9 = Reflect.apply(r8, r0, [r9]);
        r10 = r9.validateField;
        r9 = r2.Fp;
        r9 = Reflect.apply(r10, r0, [r9]);
        r5 = r5[1];
        r5 = Reflect.apply(r8, r0, [r5]);
        r8 = r5.validateField;
        r5 = r2.Fn;
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r7[9];
        r1 = r7[5];
        r5 = Reflect.apply(r5, r0, [r6, r1]);
        r4.randomBytes = r5;
        r4.Point = r2;
        r5 = r2.BASE;
        r4.BASE = r5;
        r5 = r2.ZERO;
        r4.ZERO = r5;
        r5 = r2.Fn;
        r5 = r5.BITS;
        r4.bits = r5;
        return r4;
      }
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r5 = "\"Point\" expected constructor, got type=";
      r2 = typeof r2;
      r13 = r5 + r2;
      r14 = r3;
      r2 = Reflect.construct(r4, [r13]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8707 · buildWnafTable
  function make8707(env) {
    return H.capture(function buildWnafTable(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r11 = arg2;
            r10 = arg3;
            r8 = globalThis;
            r12 = H.globalValue("Math");
            r9 = r12.ceil;
            r8 = r10 / r11;
            r8 = Reflect.apply(r9, r12, [r8]);
            r1 = 1;
            r9 = r8 + r1;
            r15 = r11 - r1;
            r16 = 2;
            r5 = r16 ** r15;
            r8 = [];
            r4 = 0;
            r2 = 0;
            if (!(r4 < r9)) { block = 136; continue; }
          case 62:
            r3 = r2;
            r13 = r7;
            r12 = r13;
            r0 = 0;
            if (!(r0 < r5)) { block = 105; continue; }
          case 77:
            r14 = r8.push;
            r14 = Reflect.apply(r14, r8, [r12]);
            r14 = r12.add;
            r12 = Reflect.apply(r14, r12, [r13]);
            r0 = r0 + r1;
            if (r0 < r5) { block = 77; continue; }
          case 105:
            r12 = r8.length;
            r0 = r12 - r1;
            r13 = r8[r0];
            r12 = r13.double;
            r7 = Reflect.apply(r12, r13, []);
            r2 = r3 + r1;
            if (r2 < r9) { block = 62; continue; }
          case 136:
            r7 = {W: null, bits: null, windows: null, comp: null};
            r7.W = r11;
            r7.bits = r10;
            r7.windows = r9;
            r7.comp = r8;
            return r7;
        }
      }
    }, env);
  }

  // F8708 · wnafCachedCT
  function make8708(env) {
    return H.capture(function wnafCachedCT(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r12 = arg1;
            r14 = arg2;
            r16 = r12.W;
            r19 = r12.windows;
            r18 = r12.comp;
            r4 = 1;
            r27 = r16 - r4;
            r5 = 2;
            r28 = r5;
            r7 = r28 ** r27;
            r27 = r16;
            r3 = r28 ** r27;
            r6 = r3 / r5;
            r12 = globalThis;
            r15 = H.globalValue("BigInt");
            r10 = void 0;
            r5 = r3 - r4;
            r20 = Reflect.apply(r15, r10, [r5]);
            r15 = H.globalValue("BigInt");
            r16 = Reflect.apply(r15, r10, [r16]);
            r17 = [];
            r9 = 0;
            r11 = r9 < r19;
            r5 = 0;
            r15 = r14;
            r14 = r15;
            if (!r11) { block = 174; continue; }
          case 106:
            r22 = H.globalValue("Number");
            r21 = r15 & r20;
            r22 = Reflect.apply(r22, r10, [r21]);
            r24 = r15 >> r16;
            r0 = r5;
            r21 = r24;
            r23 = r22;
            if (!(r23 > r6)) { block = 150; continue; }
            r23 = r22 - r3;
            r22 = r13[3];
            r21 = r24 + r22;
          case 150:
            r22 = r17.push;
            r22 = Reflect.apply(r22, r17, [r23]);
            r5 = r0 + r4;
            r15 = r21;
            r14 = r15;
            if (r5 < r19) { block = 106; continue; }
          case 174:
            r13 = r13[2];
            if (!(r14 === r13)) { block = 399; continue; }
            r13 = this;
            r15 = r13.ZERO;
            r16 = r13.BASE;
            r10 = r9 < r19;
            r5 = 0;
            r13 = r15;
            r14 = r16;
            r15 = r13;
            if (!r10) { block = 383; continue; }
          case 221:
            r24 = r17[r5];
            r3 = r5 * r7;
            r21 = H.globalValue("Math");
            r20 = r21.abs;
            r20 = Reflect.apply(r20, r21, [r24]);
            r8 = r20 - r4;
            r21 = r18[r3];
            r6 = r5;
            r25 = r16;
            r22 = r13;
            r20 = r21;
            r0 = r4;
            if (!(r0 < r7)) { block = 304; continue; }
          case 272:
            r1 = r0;
            r23 = r21;
            if (!(r1 === r8)) { block = 290; continue; }
            r2 = r3 + r1;
            r23 = r18[r2];
          case 290:
            r0 = r1 + r4;
            r21 = r23;
            r20 = r21;
            if (r0 < r7) { block = 272; continue; }
          case 304:
            r21 = r20.negate;
            r23 = Reflect.apply(r21, r20, []);
            r21 = r20;
            if (r24 === r9) { block = 343; continue; }
            r20 = r22.add;
            if (!(r24 < r9)) { block = 333; continue; }
            r21 = r23;
          case 333:
            r20 = Reflect.apply(r20, r22, [r21]);
            r21 = r25;
            block = 360; continue;
          case 343:
            r24 = r25.add;
            r23 = r18[r3];
            r21 = Reflect.apply(r24, r25, [r23]);
            r20 = r22;
          case 360:
            r5 = r6 + r4;
            r16 = r21;
            r13 = r20;
            r14 = r16;
            r15 = r13;
            if (r5 < r19) { block = 221; continue; }
          case 383:
            r13 = {p: null, f: null};
            r13.p = r15;
            r13.f = r14;
            return r13;
          case 399:
            r14 = H.globalValue("Error");
            r13 = void 0;
            r28 = "invalid wnaf";
            r29 = r13;
            r12 = Reflect.construct(r14, [r28]);
            r12 = H.isObject(r12) ? r12 : r13;
            throw r12;
        }
      }
    }, env);
  }

  // F8709 · getWnafPrecomputes
  function make8709(env) {
    return H.capture(function getWnafPrecomputes(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = this;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r8 = arg2;
      r5 = arg3;
      r3[1] = r5;
      r4 = r6.wnafPrecomputes;
      r2 = r4.get;
      r4 = Reflect.apply(r2, r4, [r8]);
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r9 = r4.find;
        r3 = make21419(r3);
        r2 = Reflect.apply(r9, r4, [r3]);
      }
      if (!(r2)) {
        r9 = arg4;
        r3 = r6.buildWnafTable;
        r7 = Reflect.apply(r3, r6, [r8, r7, r5]);
        r3 = r7;
        if (!(!(typeof r9 === "function"))) {
          r5 = {};
          r13 = r5;
          r12 = r7;
          r10 = H.spread(r13, r12);
          r7 = r7.comp;
          r7 = Reflect.apply(r9, r0, [r7]);
          H.own(r5, "comp", r7);
          r3 = r5;
        }
        r5 = r4;
        if (!(r5)) {
          r4 = [];
          r7 = r6.wnafPrecomputes;
          r6 = r7.set;
          r6 = Reflect.apply(r6, r7, [r8, r4]);
          r5 = r4;
        }
        r4 = r5.push;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F8710 · assertPoint
  function make8710(env) {
    return H.capture(function assertPoint(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = this;
      r2 = r2.Point;
      r0 = r1 instanceof r2;
      if (!(r0)) {
        r2 = globalThis;
        r3 = H.globalValue("TypeError");
        r2 = void 0;
        r4 = "\"point\" expected Point instance, got type=";
        r1 = typeof r1;
        r5 = r4 + r1;
        r6 = r2;
        r1 = Reflect.construct(r3, [r5]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F8711 · validateMulInput
  function make8711(env) {
    return H.capture(function validateMulInput(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = this;
      r2 = env;
      r4 = r1.assertPoint;
      r3 = arg1;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.inRange;
      r3 = r2[3];
      r1 = r1.Point;
      r1 = r1.Fn;
      r2 = r1.ORDER;
      r1 = arg2;
      r1 = Reflect.apply(r4, r0, [r1, r3, r2]);
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r7 = "invalid scalar";
        r8 = r2;
        r1 = Reflect.construct(r3, [r7]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      return r0;
    }, env);
  }

  // F8712 · runCT
  function make8712(env) {
    return H.capture(function runCT(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      r1 = env;
      r2 = r1[10];
      r1 = r2.get;
      r8 = Reflect.apply(r1, r2, [r5]);
      if (!(r8)) {
        r8 = 1;
      }
      r4 = this;
      r3 = arg2;
      r2 = arg3;
      r0 = 1;
      if (!(r8 === r0)) {
        r9 = arg4;
        r6 = r4.wnafCachedCT;
        r1 = r4.getWnafPrecomputes;
        r13 = r4;
        r12 = r8;
        r11 = r5;
        r10 = r2;
        r1 = Reflect.apply(r1, r13, [r12, r11, r10, r9]);
        r1 = Reflect.apply(r6, r4, [r1, r3]);
        return r1;
      }
      r1 = r4.fixedWindowCT;
      r1 = Reflect.apply(r1, r4, [r5, r3, r2]);
      return r1;
    }, env);
  }

  // F8713 · mulCT
  function make8713(env) {
    return H.capture(function mulCT(arg1, arg2, arg3) {
      "use strict";
      const get_validateMulInput = this.validateMulInput;
      Reflect.apply(get_validateMulInput, this, [arg1, arg2]);
      const get_runCT = this.runCT;
      const get_bits = this.bits;
      return Reflect.apply(get_runCT, this, [arg1, arg2, get_bits, arg3]);
    }, env);
  }

  // F8714 · mulCTBlinded
  function make8714(env) {
    return H.capture(function mulCTBlinded(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = this;
      r9 = arg1;
      r6 = arg2;
      r5 = r10.validateMulInput;
      r5 = Reflect.apply(r5, r10, [r9, r6]);
      r5 = r10.randomBytes;
      r3 = void 0;
      if (!(r5 === r3)) {
        r5 = env;
        r7 = r10.Point;
        r7 = r7.Fn;
        r7 = r7.BITS;
        r4 = r5[6];
        r8 = r7 + r4;
        r7 = r10.randomBytes;
        r4 = r5[5];
        r11 = Reflect.apply(r7, r10, [r4]);
        r12 = r5[0];
        r5 = r5[1];
        r7 = r5[0];
        r7 = Reflect.apply(r12, r3, [r7]);
        r7 = r7.isBytes;
        r7 = Reflect.apply(r7, r3, [r11]);
        if (r7) {
          r7 = r11.length;
          if (!(!(r7 === r4))) {
            r14 = arg3;
            r13 = r11[0];
            r0 = 63;
            r1 = r13 & r0;
            r2 = 0;
            r0 = 128;
            r0 = r1 | r0;
            r11[r2] = r0;
            r5 = r5[0];
            r5 = Reflect.apply(r12, r3, [r5]);
            r5 = r5.bytesToNumberBE;
            r11 = Reflect.apply(r5, r3, [r11]);
            r5 = r10.Point;
            r5 = r5.Fn;
            r5 = r5.ORDER;
            r5 = r11 * r5;
            r16 = r6 + r5;
            r5 = r10.runCT;
            r18 = r10;
            r17 = r9;
            r15 = r8;
            r5 = Reflect.apply(r5, r18, [r17, r16, r15, r14]);
            return r5;
          }
        }
        r5 = globalThis;
        r7 = H.globalValue("Error");
        r6 = void 0;
        r17 = "randomBytes returned invalid byte array";
        r18 = r6;
        r5 = Reflect.construct(r7, [r17]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r5 = globalThis;
      r7 = H.globalValue("Error");
      r6 = void 0;
      r17 = "randomBytes is required for scalar blinding";
      r18 = r6;
      r5 = Reflect.construct(r7, [r17]);
      r5 = H.isObject(r5) ? r5 : r6;
      throw r5;
    }, env);
  }

  // F8715 · fixedWindowCT
  function make8715(env) {
    return H.capture(function fixedWindowCT(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = this;
            r11 = env;
            r10 = arg1;
            r15 = arg2;
            r8 = r11[7];
            r12 = r11[0];
            r11 = r11[1];
            r11 = r11[0];
            r7 = void 0;
            r11 = Reflect.apply(r12, r7, [r11]);
            r11 = r11.bitMask;
            r14 = Reflect.apply(r11, r7, [r8]);
            r13 = globalThis;
            r11 = H.globalValue("Array");
            r12 = void 0;
            r6 = 32;
            r22 = r12;
            r21 = r6;
            r11 = Reflect.construct(r11, [r21]);
            r12 = H.isObject(r11) ? r11 : r12;
            r11 = r9.ZERO;
            r5 = 0;
            r12[r5] = r11;
            r2 = 1;
            r3 = r2;
          case 93:
            r4 = r3 - r2;
            r16 = r12[r4];
            r11 = r16.add;
            r11 = Reflect.apply(r11, r16, [r10]);
            r12[r3] = r11;
            r3 = r3 + r2;
            if (r3 < r6) { block = 93; continue; }
            r16 = arg3;
            r11 = H.globalValue("Math");
            r10 = r11.ceil;
            r3 = r16 / r8;
            r11 = Reflect.apply(r10, r11, [r3]);
            r9 = r9.ZERO;
            r3 = r11 - r2;
            r10 = r9;
            if (!(r5 <= r3)) { block = 307; continue; }
          case 167:
            r0 = r11 - r2;
            r4 = r3;
            r17 = r9;
            r18 = r17;
            if (r4 === r0) { block = 217; continue; }
            r16 = r17;
            r18 = r16;
            r0 = 0;
            if (!(r0 < r8)) { block = 217; continue; }
          case 196:
            r17 = r16.double;
            r16 = Reflect.apply(r17, r16, []);
            r0 = r0 + r2;
            r18 = r16;
            if (r0 < r8) { block = 196; continue; }
          case 217:
            r17 = H.globalValue("Number");
            r16 = H.globalValue("BigInt");
            r0 = r4 * r8;
            r16 = Reflect.apply(r16, r7, [r0]);
            r16 = r15 >> r16;
            r16 = r16 & r14;
            r19 = Reflect.apply(r17, r7, [r16]);
            r16 = r12[0];
            r0 = r2;
          case 258:
            r1 = r0;
            r17 = r16;
            if (!(r1 === r19)) { block = 272; continue; }
            r17 = r12[r1];
          case 272:
            r0 = r1 + r2;
            r16 = r17;
            if (r0 < r6) { block = 258; continue; }
            r16 = r18.add;
            r9 = Reflect.apply(r16, r18, [r17]);
            r3 = r4 - r2;
            r10 = r9;
            if (r5 <= r3) { block = 167; continue; }
          case 307:
            r9 = {p: null, f: null};
            r9.p = r10;
            r9.f = r10;
            return r9;
        }
      }
    }, env);
  }

  // F8716 · shouldBlind
  function make8716(env) {
    return H.capture(function shouldBlind(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r2 = r1.randomBytes;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = env;
        r3 = arg2;
        r2 = r2[3];
        if (!(r3 === r2)) {
          r3 = arg1;
          r2 = r1.BASE;
          if (!(!(r3 === r2))) {
            r2 = r1.baseCanBeBlinded;
            if (!(!(r2 === r0))) {
              r4 = r1.mulUnsafe;
              r3 = r1.BASE;
              r2 = r1.Point;
              r2 = r2.Fn;
              r2 = r2.ORDER;
              r3 = Reflect.apply(r4, r1, [r3, r2]);
              r2 = r3.is0;
              r2 = Reflect.apply(r2, r3, []);
              r1.baseCanBeBlinded = r2;
            }
            r1 = r1.baseCanBeBlinded;
            return r1;
          }
          r0 = false;
          return r0;
        }
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F8717 · mulSecret
  function make8717(env) {
    return H.capture(function mulSecret(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = this;
      r4 = arg1;
      r3 = arg2;
      r2 = arg4;
      r1 = r5.shouldBlind;
      r0 = arg3;
      r0 = Reflect.apply(r1, r5, [r4, r0]);
      if (!(r0)) {
        r0 = r5.mulCT;
        r0 = Reflect.apply(r0, r5, [r4, r3, r2]);
      } else {
        r1 = r5.mulCTBlinded;
        r0 = Reflect.apply(r1, r5, [r4, r3, r2]);
      }
      return r0;
    }, env);
  }

  // F8718 · mulUnsafe
  function make8718(env) {
    return H.capture(function mulUnsafe(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = this;
      r5 = env;
      r3 = arg1;
      r7 = arg2;
      r6 = r4.assertPoint;
      r6 = Reflect.apply(r6, r4, [r3]);
      r8 = r5[0];
      r6 = r5[1];
      r6 = r6[0];
      r1 = void 0;
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = r6.isPosBig;
      r6 = Reflect.apply(r6, r1, [r7]);
      if (!(r6)) {
        r6 = globalThis;
        r9 = H.globalValue("Error");
        r8 = void 0;
        r14 = "invalid scalar";
        r15 = r8;
        r6 = Reflect.construct(r9, [r14]);
        r6 = H.isObject(r6) ? r6 : r8;
        throw r6;
      }
      r8 = r5[10];
      r6 = r8.get;
      r10 = Reflect.apply(r6, r8, [r3]);
      if (!(r10)) {
        r10 = 1;
      }
      r0 = 1;
      if (!(r10 === r0)) {
        r6 = r4.Point;
        r6 = r6.Fn;
        r6 = r6.ORDER;
        if (!(r7 >= r6)) {
          r11 = arg3;
          r8 = r4.getWnafPrecomputes;
          r12 = r4.bits;
          r15 = r4;
          r14 = r10;
          r13 = r3;
          r8 = Reflect.apply(r8, r15, [r14, r13, r12, r11]);
          r6 = r4.wnafCachedCT;
          r6 = Reflect.apply(r6, r4, [r8, r7]);
          r6 = r6.p;
          return r6;
        }
      }
      r6 = r5[12];
      r14 = r4.Point;
      r4 = [];
      r4[0] = r3;
      r3 = [];
      r3[0] = r7;
      r11 = true;
      r15 = void 0;
      r13 = r4;
      r12 = r3;
      r3 = Reflect.apply(r6, r15, [r14, r13, r12, r11]);
      return r3;
    }, env);
  }

  // F8719 · setWindowSize
  function make8719(env) {
    return H.capture(function setWindowSize(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = this;
      r10 = env;
      r11 = arg1;
      r7 = arg2;
      r6 = r8.assertPoint;
      r6 = Reflect.apply(r6, r8, [r11]);
      r9 = r8.bits;
      r12 = r10[0];
      r6 = r10[1];
      r6 = r6[0];
      r5 = void 0;
      r6 = Reflect.apply(r12, r5, [r6]);
      r12 = r6.anumber;
      r6 = "windowSize";
      r6 = Reflect.apply(r12, r5, [r7, r6]);
      r2 = 1;
      if (!(r7 < r2)) {
        if (!(r7 > r9)) {
          r6 = globalThis;
          r13 = H.globalValue("Math");
          r12 = r13.ceil;
          r14 = r8.bits;
          r4 = r10[6];
          r14 = r14 + r4;
          r0 = r14 / r7;
          r12 = Reflect.apply(r12, r13, [r0]);
          r12 = r12 + r2;
          r15 = r7 - r2;
          r16 = 2;
          r0 = r16 ** r15;
          r13 = r8.Point;
          r13 = r13.Fp;
          r13 = r13.BYTES;
          r1 = 4;
          r3 = r1 * r13;
          r1 = 128;
          r1 = r3 + r1;
          r0 = r12 * r0;
          r1 = r0 * r1;
          r4 = r10[8];
          if (!(r1 > r4)) {
            r12 = r10[10];
            r10 = r12.set;
            r10 = Reflect.apply(r10, r12, [r11, r7]);
            r10 = r8.wnafPrecomputes;
            r8 = r10.delete;
            r8 = Reflect.apply(r8, r10, [r11]);
            return r5;
          }
          r10 = H.globalValue("RangeError");
          r8 = H.globalValue("Math");
          r6 = r8.ceil;
          r0 = 1048576;
          r1 = r1 / r0;
          r8 = Reflect.apply(r6, r8, [r1]);
          r6 = "invalid window size: table would need ~";
          r12 = r6 + r8;
          r8 = void 0;
          r11 = " MiB";
          r0 = r4 / r0;
          r6 = " MiB, max ";
          r6 = r12 + r6;
          r6 = r6 + r0;
          r16 = r6 + r11;
          r17 = r8;
          r6 = Reflect.construct(r10, [r16]);
          r6 = H.isObject(r6) ? r6 : r8;
          throw r6;
        }
      }
      r6 = globalThis;
      r8 = H.globalValue("RangeError");
      r10 = "..";
      r6 = "invalid window size, expected [";
      r6 = r6 + r2;
      r6 = r6 + r10;
      r9 = r6 + r9;
      r6 = "], got W=";
      r6 = r9 + r6;
      r16 = r6 + r7;
      r7 = void 0;
      r17 = r7;
      r6 = Reflect.construct(r8, [r16]);
      r6 = H.isObject(r6) ? r6 : r7;
      throw r6;
    }, env);
  }

  // F8720 · hasWindowSize
  function make8720(env) {
    return H.capture(function hasWindowSize(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[10];
      r3 = r4.get;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r2 = 1;
      }
      r0 = 1;
      r1 = r2 !== r0;
      return r1;
    }, env);
  }

  // F21410
  function make21410(env) {
    return H.capture(function fn21410(arg1) {
      return arg1.Z;
    }, env);
  }

  // F21411
  function make21411(env) {
    return H.capture(function fn21411(arg1, arg2) {
      const value = env[0];
      const get_fromAffine = value.fromAffine;
      const get_toAffine = arg1.toAffine;
      const value2 = env[1];
      const value3 = value2[arg2];
      const value4 = Reflect.apply(get_toAffine, arg1, [value3]);
      return Reflect.apply(get_fromAffine, value, [value4]);
    }, env);
  }

  // F21412
  function make21412(env) {
    return H.capture(function fn21412(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r1 = arg1;
      r0 = r1 instanceof r2;
      if (!(r0)) {
        r2 = arg2;
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r1 = "invalid point at index ";
        r4 = r1 + r2;
        r2 = void 0;
        r5 = r2;
        r1 = Reflect.construct(r3, [r4]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21413
  function make21413(env) {
    return H.capture(function fn21413(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arg1;
      r4 = r3[1];
      r0 = void 0;
      if (!(r4 === r0)) {
        r2 = env.p;
        r6 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.isPosBig;
        r2 = Reflect.apply(r2, r0, [r5]);
        if (r2) {
          r2 = r5 < r4;
        }
      } else {
        r4 = r3[0];
        r3 = r4.isValid;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      if (!(r2)) {
        r3 = arg2;
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r2 = "invalid scalar at index ";
        r7 = r2 + r3;
        r3 = void 0;
        r8 = r3;
        r2 = Reflect.construct(r4, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r0;
    }, env);
  }

  // F21414
  function make21414(env) {
    return H.capture(function fn21414(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r4 = r6.double;
            r5 = Reflect.apply(r4, r6, []);
            r4 = [];
            r4[0] = r6;
            r1 = 1;
            r3 = 4;
            r0 = r1;
          case 30:
            r7 = r4.push;
            r2 = r0 - r1;
            r8 = r4[r2];
            r6 = r8.add;
            r6 = Reflect.apply(r6, r8, [r5]);
            r6 = Reflect.apply(r7, r4, [r6]);
            r0 = r0 + r1;
            if (r0 < r3) { block = 30; continue; }
            return r4;
        }
      }
    }, env);
  }

  // F21415
  function make21415(env) {
    return H.capture(function fn21415(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arg1;
            r8 = globalThis;
            r5 = H.globalValue("BigInt");
            r0 = 15;
            r4 = void 0;
            r7 = Reflect.apply(r5, r4, [r0]);
            r5 = [];
            r6 = r10[2];
            r1 = 16;
            r2 = 8;
            if (!(r9 > r6)) { block = 127; continue; }
          case 42:
            r11 = r10[3];
            r12 = r9 & r11;
            r15 = r9;
            r13 = 0;
            r6 = r15;
            if (!r12) { block = 105; continue; }
            r14 = H.globalValue("Number");
            r12 = r15 & r7;
            r12 = Reflect.apply(r14, r4, [r12]);
            r14 = r12;
            if (!(r14 >= r2)) { block = 87; continue; }
            r14 = r12 - r1;
          case 87:
            r12 = H.globalValue("BigInt");
            r12 = Reflect.apply(r12, r4, [r14]);
            r6 = r15 - r12;
            r13 = r14;
          case 105:
            r12 = r5.push;
            r12 = Reflect.apply(r12, r5, [r13]);
            r9 = r6 >> r11;
            r6 = r10[2];
            if (r9 > r6) { block = 42; continue; }
          case 127:
            return r5;
        }
      }
    }, env);
  }

  // F21416
  function make21416(env) {
    return H.capture(function fn21416(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r4 = env;
            r4 = r4[1];
            r1 = 2;
            r9 = r4 - r1;
            r10 = r1;
            r3 = r10 ** r9;
            r4 = r6.double;
            r5 = Reflect.apply(r4, r6, []);
            r4 = [];
            r4[0] = r6;
            r1 = 1;
            r0 = r1;
            if (!(r0 < r3)) { block = 88; continue; }
          case 52:
            r7 = r4.push;
            r2 = r0 - r1;
            r8 = r4[r2];
            r6 = r8.add;
            r6 = Reflect.apply(r6, r8, [r5]);
            r6 = Reflect.apply(r7, r4, [r6]);
            r0 = r0 + r1;
            if (r0 < r3) { block = 52; continue; }
          case 88:
            return r4;
        }
      }
    }, env);
  }

  // F21417
  function make21417(env) {
    return H.capture(function fn21417(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r7 = arg1;
      r3 = env.p;
      r1 = r2[2];
      r4 = H.scope(r3);
      r4[0] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r5 = Reflect.apply(r5, r6, [r7]);
      if (!(r5)) {
        r8 = H.globalValue("Error");
        r6 = void 0;
        r11 = "array of scalars expected";
        r12 = r6;
        r5 = Reflect.construct(r8, [r11]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r5 = r7.forEach;
      r4 = make21413(r4);
      r4 = Reflect.apply(r5, r7, [r4]);
      r6 = r7.length;
      r5 = r2[3];
      r4 = r5.length;
      if (!(r6 > r4)) {
        r4 = r3[11];
        r3 = r2[0];
        r3 = r3.ZERO;
        r6 = r7.map;
        r2 = make31174(r2);
        r2 = Reflect.apply(r6, r7, [r2]);
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r3, r5, r2]);
        return r2;
      }
      r3 = H.globalValue("Error");
      r2 = void 0;
      r11 = "array of scalars must not be larger than array of points";
      r12 = r2;
      r1 = Reflect.construct(r3, [r11]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21418 · keygen
  function make21418(env) {
    return H.capture(function keygen(arg1) {
      const value = env[0];
      const value2 = value(arg1);
      const value3 = {secretKey: null, publicKey: null};
      value3.secretKey = value2;
      const value4 = env[1];
      const value5 = value4(value2);
      value3.publicKey = value5;
      return value3;
    }, env);
  }

  // F21419
  function make21419(env) {
    return H.capture(function fn21419(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.W;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.bits;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F31174
  function make31174(env) {
    return H.capture(function fn31174(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r9 = env.p;
            r5 = env;
            r16 = r5[1];
            r0 = 2;
            r17 = r0;
            r1 = r17 ** r16;
            r2 = r1 / r0;
            r8 = globalThis;
            r5 = H.globalValue("BigInt");
            r4 = void 0;
            r0 = 1;
            r0 = r1 - r0;
            r7 = Reflect.apply(r5, r4, [r0]);
            r5 = [];
            r6 = r9[2];
            if (!(r10 > r6)) { block = 146; continue; }
          case 61:
            r11 = r9[3];
            r12 = r10 & r11;
            r15 = r10;
            r13 = 0;
            r6 = r15;
            if (!r12) { block = 124; continue; }
            r14 = H.globalValue("Number");
            r12 = r15 & r7;
            r12 = Reflect.apply(r14, r4, [r12]);
            r14 = r12;
            if (!(r14 >= r2)) { block = 106; continue; }
            r14 = r12 - r1;
          case 106:
            r12 = H.globalValue("BigInt");
            r12 = Reflect.apply(r12, r4, [r14]);
            r6 = r15 - r12;
            r13 = r14;
          case 124:
            r12 = r5.push;
            r12 = Reflect.apply(r12, r5, [r13]);
            r10 = r6 >> r11;
            r6 = r9[2];
            if (r10 > r6) { block = 61; continue; }
          case 146:
            return r5;
        }
      }
    }, env);
  }

  return make1149(void 0);
};
