// Metro 1154 · FFTCore
module.exports = function(H) {
  // F1155
  function make1155(env) {
    return H.capture(function module1154(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_nextPowerOfTwo = make8838(void 0);
      scope[2] = fn_nextPowerOfTwo;
      const fn_reverseBits = make8839(void 0);
      scope[3] = fn_reverseBits;
      const fn_bitReversalInplace = make8841(scope);
      scope[4] = fn_bitReversalInplace;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FFT = make8844(scope);
      exports.FFTCore = void 0;
      exports.bitReversalInplace = fn_bitReversalInplace;
      exports.bitReversalPermutation = make8842(scope);
      exports.isPowerOfTwo = make8837(void 0);
      exports.log2 = make8840(void 0);
      exports.nextPowerOfTwo = fn_nextPowerOfTwo;
      exports.poly = make8845(scope);
      exports.reverseBits = fn_reverseBits;
      exports.rootsOfUnity = make8843(scope);
      const global_BigInt = H.globalValue("BigInt");
      const value2 = global_BigInt(1);
      scope[5] = value2;
      const fn_FFTCore = make8846(scope);
      scope[6] = fn_FFTCore;
      exports.FFTCore = fn_FFTCore;
      return void 0;
    }, env);
  }

  // F8837 · isPowerOfTwo
  function make8837(env) {
    return H.capture(function isPowerOfTwo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isSafeInteger;
        r6 = Reflect.apply(r6, r7, [r4]);
        if (r6) {
          r1 = 0;
          if (!(r4 < r1)) {
            r0 = 4294967295.0;
            if (!(r4 > r0)) {
              r0 = 1;
              r0 = r4 - r0;
              r0 = r4 & r0;
              r2 = r0 === r1;
              if (!(!(r0 === r1))) {
                r2 = r4 !== r1;
              }
              return r2;
            }
          }
        }
        r7 = H.globalValue("RangeError");
        r5 = H.globalValue("HermesInternal");
        r9 = r5.concat;
        r8 = "\": expected 0..4294967295, got ";
        r6 = "x";
        r5 = "wrong u32 integer \"";
        r12 = Reflect.apply(r9, r5, [r6, r8, r4]);
        r6 = void 0;
        r13 = r6;
        r5 = Reflect.construct(r7, [r12]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r5 = globalThis;
      r6 = H.globalValue("TypeError");
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r8 = "\": expected number, got type=";
      r7 = "x";
      r5 = "wrong u32 integer \"";
      r4 = typeof r4;
      r12 = Reflect.apply(r9, r5, [r7, r8, r4]);
      r5 = void 0;
      r13 = r5;
      r4 = Reflect.construct(r6, [r12]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F8838 · nextPowerOfTwo
  function make8838(env) {
    return H.capture(function nextPowerOfTwo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isSafeInteger;
        r6 = Reflect.apply(r6, r7, [r4]);
        if (r6) {
          r3 = 0;
          if (!(r4 < r3)) {
            r0 = 4294967295.0;
            if (!(r4 > r0)) {
              r2 = 1;
              if (!(r4 <= r2)) {
                r1 = 2147483648.0;
                if (!(r4 > r1)) {
                  r1 = r4 - r2;
                  if (!(!(typeof r1 === "number"))) {
                    r7 = H.globalValue("Number");
                    r6 = r7.isSafeInteger;
                    r6 = Reflect.apply(r6, r7, [r1]);
                    if (r6) {
                      if (!(r1 < r3)) {
                        if (!(r0 < r1)) {
                          r7 = H.globalValue("Math");
                          r6 = r7.clz32;
                          r6 = Reflect.apply(r6, r7, [r1]);
                          r0 = 31;
                          r0 = r0 - r6;
                          r0 = r0 + r2;
                          r0 = r2 << r0;
                          r0 = r0 >>> 0;
                          return r0;
                        }
                      }
                    }
                    r8 = H.globalValue("RangeError");
                    r6 = H.globalValue("HermesInternal");
                    r10 = r6.concat;
                    r9 = "\": expected 0..4294967295, got ";
                    r7 = "n";
                    r6 = "wrong u32 integer \"";
                    r14 = Reflect.apply(r10, r6, [r7, r9, r1]);
                    r7 = void 0;
                    r15 = r7;
                    r6 = Reflect.construct(r8, [r14]);
                    r6 = H.isObject(r6) ? r6 : r7;
                    throw r6;
                  }
                  r8 = H.globalValue("TypeError");
                  r6 = H.globalValue("HermesInternal");
                  r11 = r6.concat;
                  r10 = "number";
                  r9 = "\": expected number, got type=";
                  r7 = "n";
                  r6 = "wrong u32 integer \"";
                  r14 = Reflect.apply(r11, r6, [r7, r9, r10]);
                  r7 = void 0;
                  r15 = r7;
                  r6 = Reflect.construct(r8, [r14]);
                  r6 = H.isObject(r6) ? r6 : r7;
                  throw r6;
                }
                r8 = H.globalValue("RangeError");
                r7 = void 0;
                r14 = "nextPowerOfTwo overflow: result does not fit u32";
                r15 = r7;
                r6 = Reflect.construct(r8, [r14]);
                r6 = H.isObject(r6) ? r6 : r7;
                throw r6;
              }
              return r2;
            }
          }
        }
        r7 = H.globalValue("RangeError");
        r5 = H.globalValue("HermesInternal");
        r9 = r5.concat;
        r8 = "\": expected 0..4294967295, got ";
        r6 = "n";
        r5 = "wrong u32 integer \"";
        r14 = Reflect.apply(r9, r5, [r6, r8, r4]);
        r6 = void 0;
        r15 = r6;
        r5 = Reflect.construct(r7, [r14]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r5 = globalThis;
      r6 = H.globalValue("TypeError");
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r8 = "\": expected number, got type=";
      r7 = "n";
      r5 = "wrong u32 integer \"";
      r4 = typeof r4;
      r14 = Reflect.apply(r9, r5, [r7, r8, r4]);
      r5 = void 0;
      r15 = r5;
      r4 = Reflect.construct(r6, [r14]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F8839 · reverseBits
  function make8839(env) {
    return H.capture(function reverseBits(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            if (!(typeof r8 === "number")) { block = 293; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isSafeInteger;
            r10 = Reflect.apply(r10, r11, [r8]);
            if (!r10) { block = 236; continue; }
            r5 = 0;
            if (r8 < r5) { block = 236; continue; }
            r0 = 4294967295.0;
            if (r8 > r0) { block = 236; continue; }
            r10 = arg2;
            if (!(typeof r10 === "number")) { block = 200; continue; }
            r12 = H.globalValue("Number");
            r11 = r12.isSafeInteger;
            r11 = Reflect.apply(r11, r12, [r10]);
            if (!r11) { block = 155; continue; }
            if (r10 < r5) { block = 155; continue; }
            r0 = 32;
            if (r10 > r0) { block = 155; continue; }
            r7 = r5 < r10;
            r2 = 1;
            r1 = 0;
            r0 = 0;
            r11 = r8;
            r5 = 0;
            if (!r7) { block = 150; continue; }
          case 123:
            r3 = r11 & r2;
            r4 = r0 << r2;
            r0 = r4 | r3;
            r1 = r1 + r2;
            r11 = r11 >>> r2;
            r5 = r0;
            if (r1 < r10) { block = 123; continue; }
          case 150:
            r5 = r5 >>> 0;
            return r5;
          case 155:
            r13 = H.globalValue("RangeError");
            r11 = H.globalValue("HermesInternal");
            r12 = r11.concat;
            r11 = "expected integer 0 <= bits <= 32, got ";
            r16 = Reflect.apply(r12, r11, [r10]);
            r12 = void 0;
            r17 = r12;
            r11 = Reflect.construct(r13, [r16]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 200:
            r12 = H.globalValue("TypeError");
            r11 = void 0;
            r13 = "\"bits\" expected number, got type=";
            r10 = typeof r10;
            r16 = r13 + r10;
            r17 = r11;
            r10 = Reflect.construct(r12, [r16]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 236:
            r11 = H.globalValue("RangeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected 0..4294967295, got ";
            r10 = "n";
            r9 = "wrong u32 integer \"";
            r16 = Reflect.apply(r13, r9, [r10, r12, r8]);
            r10 = void 0;
            r17 = r10;
            r9 = Reflect.construct(r11, [r16]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 293:
            r9 = globalThis;
            r10 = H.globalValue("TypeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected number, got type=";
            r11 = "n";
            r9 = "wrong u32 integer \"";
            r8 = typeof r8;
            r16 = Reflect.apply(r13, r9, [r11, r12, r8]);
            r9 = void 0;
            r17 = r9;
            r8 = Reflect.construct(r10, [r16]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F8840 · log2
  function make8840(env) {
    return H.capture(function log2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      if (!(!(typeof r1 === "number"))) {
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isSafeInteger;
        r3 = Reflect.apply(r3, r4, [r1]);
        if (r3) {
          r0 = 0;
          if (!(r1 < r0)) {
            r0 = 4294967295.0;
            if (!(r1 > r0)) {
              r4 = H.globalValue("Math");
              r3 = r4.clz32;
              r3 = Reflect.apply(r3, r4, [r1]);
              r0 = 31;
              r0 = r0 - r3;
              return r0;
            }
          }
        }
        r4 = H.globalValue("RangeError");
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\": expected 0..4294967295, got ";
        r3 = "n";
        r2 = "wrong u32 integer \"";
        r9 = Reflect.apply(r6, r2, [r3, r5, r1]);
        r3 = void 0;
        r10 = r3;
        r2 = Reflect.construct(r4, [r9]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r5 = "\": expected number, got type=";
      r4 = "n";
      r2 = "wrong u32 integer \"";
      r1 = typeof r1;
      r9 = Reflect.apply(r6, r2, [r4, r5, r1]);
      r2 = void 0;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8841 · bitReversalInplace
  function make8841(env) {
    return H.capture(function bitReversalInplace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r7 = arg1;
            if (!r7) { block = 506; continue; }
            if (!(typeof r7 === "object")) { block = 506; continue; }
            r8 = r7.length;
            if (!(typeof r8 === "number")) { block = 506; continue; }
            r8 = r7.length;
            if (!(typeof r8 === "number")) { block = 444; continue; }
            r9 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isSafeInteger;
            r11 = Reflect.apply(r11, r12, [r8]);
            if (!r11) { block = 387; continue; }
            r0 = 0;
            if (r8 < r0) { block = 387; continue; }
            r3 = 4294967295.0;
            if (r8 > r3) { block = 387; continue; }
            r4 = 1;
            r1 = r8 - r4;
            r1 = r8 & r1;
            r5 = r1 === r0;
            if (!(r1 === r0)) { block = 120; continue; }
            r5 = r8 !== r0;
          case 120:
            if (r5) { block = 156; continue; }
            r13 = H.globalValue("Error");
            r11 = "expected positive power-of-two length, got ";
            r18 = r11 + r8;
            r12 = void 0;
            r19 = r12;
            r11 = Reflect.construct(r13, [r18]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 156:
            if (!(typeof r8 === "number")) { block = 327; continue; }
            r12 = H.globalValue("Number");
            r11 = r12.isSafeInteger;
            r11 = Reflect.apply(r11, r12, [r8]);
            if (!r11) { block = 270; continue; }
            if (r8 < r0) { block = 270; continue; }
            if (r8 > r3) { block = 270; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.clz32;
            r11 = Reflect.apply(r11, r12, [r8]);
            r3 = 31;
            r3 = r3 - r11;
            r6 = r0 < r8;
            r5 = void 0;
            r0 = 0;
            if (!r6) { block = 268; continue; }
          case 227:
            r11 = r10[3];
            r2 = Reflect.apply(r11, r5, [r0, r3]);
            r1 = r0;
            if (!(r1 < r2)) { block = 260; continue; }
            r11 = r7[r1];
            r12 = r7[r2];
            r7[r1] = r12;
            r7[r2] = r11;
          case 260:
            r0 = r1 + r4;
            if (r0 < r8) { block = 227; continue; }
          case 268:
            return r7;
          case 270:
            r12 = H.globalValue("RangeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected 0..4294967295, got ";
            r11 = "n";
            r10 = "wrong u32 integer \"";
            r18 = Reflect.apply(r14, r10, [r11, r13, r8]);
            r11 = void 0;
            r19 = r11;
            r10 = Reflect.construct(r12, [r18]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 327:
            r12 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r14 = "\": expected number, got type=";
            r13 = "n";
            r11 = "wrong u32 integer \"";
            r10 = typeof r8;
            r18 = Reflect.apply(r15, r11, [r13, r14, r10]);
            r11 = void 0;
            r19 = r11;
            r10 = Reflect.construct(r12, [r18]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 387:
            r11 = H.globalValue("RangeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected 0..4294967295, got ";
            r10 = "x";
            r9 = "wrong u32 integer \"";
            r18 = Reflect.apply(r13, r9, [r10, r12, r8]);
            r10 = void 0;
            r19 = r10;
            r9 = Reflect.construct(r11, [r18]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 444:
            r9 = globalThis;
            r10 = H.globalValue("TypeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected number, got type=";
            r11 = "x";
            r9 = "wrong u32 integer \"";
            r8 = typeof r8;
            r18 = Reflect.apply(r13, r9, [r11, r12, r8]);
            r9 = void 0;
            r19 = r9;
            r8 = Reflect.construct(r10, [r18]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 506:
            r8 = globalThis;
            r9 = H.globalValue("TypeError");
            r8 = void 0;
            r10 = "\"values\" expected array-like, got type=";
            r7 = typeof r7;
            r18 = r10 + r7;
            r19 = r8;
            r7 = Reflect.construct(r9, [r18]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
        }
      }
    }, env);
  }

  // F8842 · bitReversalPermutation
  function make8842(env) {
    return H.capture(function bitReversalPermutation(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_aarray = value4.aarray;
      get_aarray(arg1, "values");
      const value5 = env[4];
      const get_slice = arg1.slice;
      const value6 = Reflect.apply(get_slice, arg1, []);
      value5(value6);
      return value6;
    }, env);
  }

  // F8843 · rootsOfUnity
  function make8843(env) {
    return H.capture(function rootsOfUnity(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r9 = H.scope(env);
            r13 = arg1;
            r9[0] = r13;
            r7 = arg2;
            r10 = r16[0];
            r8 = r16[1];
            r8 = r8[1];
            r5 = void 0;
            r8 = Reflect.apply(r10, r5, [r8]);
            r8 = r8.validateField;
            r8 = Reflect.apply(r8, r5, [r13]);
            r6 = r7 !== r5;
            if (!r6) { block = 61; continue; }
            if (!(typeof r7 === "bigint")) { block = 513; continue; }
          case 61:
            r8 = r13.ORDER;
            r18 = r16[5];
            r11 = r8 - r18;
            r4 = 0;
            r9[1] = r4;
            r8 = r11 & r18;
            r2 = 1;
            r0 = 0;
            r10 = r11;
            r3 = 0;
            r11 = r10;
            if (r8 === r18) { block = 141; continue; }
          case 102:
            r1 = r0 + r2;
            r9[1] = r1;
            r12 = r16[5];
            r14 = r10 >> r12;
            r8 = r14 & r12;
            r0 = r1;
            r10 = r14;
            r3 = r0;
            r11 = r10;
            r18 = r12;
            if (!(r8 === r18)) { block = 102; continue; }
          case 141:
            r8 = globalThis;
            r10 = H.globalValue("BigInt");
            if (r6) { block = 267; continue; }
            r0 = 2;
            r12 = Reflect.apply(r10, r5, [r0]);
            r17 = r13.eql;
            r15 = r13.pow;
            r14 = r13.ORDER;
            r14 = r14 >> r18;
            r15 = Reflect.apply(r15, r13, [r12, r14]);
            r14 = r13.ONE;
            r14 = Reflect.apply(r17, r13, [r15, r14]);
            r15 = r12;
            r12 = r15;
            if (!r14) { block = 265; continue; }
          case 209:
            r17 = H.inc(r15);
            r19 = r13.eql;
            r18 = r13.pow;
            r20 = r13.ORDER;
            r14 = r16[5];
            r14 = r20 >> r14;
            r18 = Reflect.apply(r18, r13, [r17, r14]);
            r14 = r13.ONE;
            r14 = Reflect.apply(r19, r13, [r18, r14]);
            r15 = r17;
            r12 = r15;
            if (r14) { block = 209; continue; }
          case 265:
            block = 272; continue;
          case 267:
            r12 = Reflect.apply(r10, r5, [r7]);
          case 272:
            r10 = H.globalValue("Array");
            r14 = void 0;
            r22 = r3 + r2;
            r23 = r14;
            r10 = Reflect.construct(r10, [r22]);
            r10 = H.isObject(r10) ? r10 : r14;
            r9[2] = r10;
            r14 = r13.pow;
            r14 = Reflect.apply(r14, r13, [r12, r11]);
            r10[r3] = r14;
            r0 = r3;
            if (!(r4 < r0)) { block = 354; continue; }
          case 324:
            r1 = r0 - r2;
            r15 = r13.sqr;
            r14 = r10[r0];
            r14 = Reflect.apply(r15, r13, [r14]);
            r10[r1] = r14;
            r0 = r1;
            if (r4 < r0) { block = 324; continue; }
          case 354:
            r10 = [];
            r9[3] = r10;
            r10 = make21551(r9);
            r9[4] = r10;
            r10 = make21552(r9);
            r9[5] = r10;
            r10 = H.globalValue("Map");
            r13 = void 0;
            r23 = r13;
            r10 = Reflect.construct(r10, []);
            r10 = H.isObject(r10) ? r10 : r13;
            r9[6] = r10;
            r8 = H.globalValue("Map");
            r10 = void 0;
            r23 = r10;
            r8 = Reflect.construct(r8, []);
            r8 = H.isObject(r8) ? r8 : r10;
            r9[7] = r8;
            r8 = {info: null, roots: null, brp: null, inverse: null, omega: null, clear: null};
            r10 = {G: null, powerOfTwo: null, oddFactor: null};
            r10.G = r12;
            r10.powerOfTwo = r3;
            r10.oddFactor = r11;
            r8.info = r10;
            r10 = make21553(r9);
            r8.roots = r10;
            r10 = make21554(r9);
            r8.brp = r10;
            r10 = make21555(r9);
            r8.inverse = r10;
            r10 = make21556(r9);
            r8.omega = r10;
            r9 = make21557(r9);
            r8.clear = r9;
            return r8;
          case 513:
            r8 = globalThis;
            r9 = H.globalValue("TypeError");
            r8 = void 0;
            r10 = "\"generator\" expected bigint, got type=";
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

  // F8844 · FFT
  function make8844(env) {
    return H.capture(function FFT(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_validateObject = value4.validateObject;
      const value5 = {};
      const value6 = {add: "function", sub: "function", mul: "function", inv: "function"};
      get_validateObject(arg2, value6, value5, "opts");
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[2] = value8;
      scope[3] = make21558(scope);
      scope[4] = make21559(void 0);
      const value9 = {direct: null, inverse: null};
      value9.direct = make21560(scope);
      value9.inverse = make21561(scope);
      return value9;
    }, env);
  }

  // F8845 · poly
  function make8845(env) {
    return H.capture(function poly(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r2 = H.scope(env);
      r1 = arg1;
      r5 = arg2;
      r2[0] = r5;
      r4 = arg3;
      r3 = arg4;
      r2[1] = r3;
      r3 = arg5;
      r2[2] = r3;
      r7 = make21562(r2);
      r2[8] = r7;
      r7 = r6[0];
      r6 = r6[1];
      r6 = r6[1];
      r0 = void 0;
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.validateField;
      r6 = Reflect.apply(r6, r0, [r1]);
      r2[3] = r1;
      if (!(r4)) {
        r4 = make21563(r2);
      }
      r2[4] = r4;
      r1 = make21564(r0);
      r2[5] = r1;
      r1 = make21565(r2);
      r2[6] = r1;
      r1 = make21566(r2);
      r2[7] = r1;
      r1 = {roots: null, create: null, length: null, extend: null, degree: null, add: null, sub: null, dot: null, mul: null, convolve: null, shift: null, clone: null, eval: null, monomial: null, lagrange: null, vanishing: null};
      r1.roots = r5;
      r1.create = r4;
      r1.length = r3;
      r3 = make21567(r2);
      r1.extend = r3;
      r3 = make21568(r2);
      r1.degree = r3;
      r3 = make21569(r2);
      r1.add = r3;
      r3 = make21570(r2);
      r1.sub = r3;
      r3 = make21571(r2);
      r1.dot = r3;
      r3 = make21572(r2);
      r1.mul = r3;
      r3 = make21573(r2);
      r1.convolve = r3;
      r3 = make21574(r2);
      r1.shift = r3;
      r3 = make21575(r2);
      r1.clone = r3;
      r3 = make21576(r2);
      r1.eval = r3;
      r3 = {basis: null, eval: null};
      r4 = make21577(r2);
      r3.basis = r4;
      r4 = make21578(r2);
      r3.eval = r4;
      r1.monomial = r3;
      r3 = {basis: null, eval: null};
      r4 = make21579(r2);
      r3.basis = r4;
      r4 = make21580(r2);
      r3.eval = r4;
      r1.lagrange = r3;
      r2 = make21581(r2);
      r1.vanishing = r2;
      return r1;
    }, env);
  }

  // F8846 · FFTCore
  function make8846(env) {
    return H.capture(function FFTCore(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r12 = H.scope(env);
            r9 = arg1;
            r12[0] = r9;
            r16 = arg2;
            r15 = r8[0];
            r9 = r8[1];
            r8 = r9[0];
            r6 = void 0;
            r8 = Reflect.apply(r15, r6, [r8]);
            r13 = r8.validateObject;
            r18 = "coreOpts";
            r19 = {invertButterflies: "boolean", skipStages: "number", brp: "boolean"};
            r20 = {N: "number", roots: "object", dit: "boolean"};
            r22 = void 0;
            r21 = r16;
            r8 = Reflect.apply(r13, r22, [r21, r20, r19, r18]);
            r8 = r16.N;
            r12[1] = r8;
            r11 = r16.roots;
            r12[2] = r11;
            r14 = r16.dit;
            r12[3] = r14;
            r10 = r9[0];
            r10 = Reflect.apply(r15, r6, [r10]);
            r13 = r10._getOwnOption;
            r10 = "invertButterflies";
            r13 = Reflect.apply(r13, r6, [r16, r10]);
            r5 = null;
            if (!(r13 == r5)) { block = 141; continue; }
            r13 = false;
          case 141:
            r12[4] = r13;
            r10 = r9[0];
            r10 = Reflect.apply(r15, r6, [r10]);
            r17 = r10._getOwnOption;
            r10 = "skipStages";
            r10 = Reflect.apply(r17, r6, [r16, r10]);
            if (!(r10 == r5)) { block = 178; continue; }
            r10 = 0;
          case 178:
            r12[5] = r10;
            r9 = r9[0];
            r9 = Reflect.apply(r15, r6, [r9]);
            r15 = r9._getOwnOption;
            r9 = "brp";
            r9 = Reflect.apply(r15, r6, [r16, r9]);
            if (!(r9 == r5)) { block = 213; continue; }
            r9 = true;
          case 213:
            r12[6] = r9;
            if (!(typeof r8 === "number")) { block = 1049; continue; }
            r9 = globalThis;
            r16 = H.globalValue("Number");
            r15 = r16.isSafeInteger;
            r15 = Reflect.apply(r15, r16, [r8]);
            if (!r15) { block = 990; continue; }
            r0 = 0;
            if (r8 < r0) { block = 990; continue; }
            r4 = 4294967295.0;
            if (r8 > r4) { block = 990; continue; }
            if (!(typeof r8 === "number")) { block = 930; continue; }
            r16 = H.globalValue("Number");
            r15 = r16.isSafeInteger;
            r15 = Reflect.apply(r15, r16, [r8]);
            if (!r15) { block = 873; continue; }
            if (r8 < r0) { block = 873; continue; }
            if (r8 > r4) { block = 873; continue; }
            r16 = H.globalValue("Math");
            r15 = r16.clz32;
            r15 = Reflect.apply(r15, r16, [r8]);
            r1 = 31;
            r3 = r1 - r15;
            r12[7] = r3;
            if (!(typeof r8 === "number")) { block = 813; continue; }
            r16 = H.globalValue("Number");
            r15 = r16.isSafeInteger;
            r15 = Reflect.apply(r15, r16, [r8]);
            if (!r15) { block = 756; continue; }
            if (r8 < r0) { block = 756; continue; }
            if (r8 > r4) { block = 756; continue; }
            r1 = 1;
            r2 = r8 - r1;
            r2 = r8 & r2;
            r5 = r2 === r0;
            if (!(r2 === r0)) { block = 417; continue; }
            r5 = r8 !== r0;
          case 417:
            if (r5) { block = 449; continue; }
            r17 = H.globalValue("Error");
            r16 = void 0;
            r21 = "FFT: Polynomial size should be power of two";
            r22 = r16;
            r15 = Reflect.construct(r17, [r21]);
            r15 = H.isObject(r15) ? r15 : r16;
            throw r15;
          case 449:
            if (!(typeof r10 === "number")) { block = 694; continue; }
            r16 = H.globalValue("Number");
            r15 = r16.isSafeInteger;
            r15 = Reflect.apply(r15, r16, [r10]);
            if (!r15) { block = 635; continue; }
            if (r10 < r0) { block = 635; continue; }
            if (r10 > r4) { block = 635; continue; }
            r0 = 0;
            if (r3 === r0) { block = 504; continue; }
            r0 = r3 - r1;
          case 504:
            if (r10 > r0) { block = 590; continue; }
            r15 = r11.length;
            if (!(r15 === r8)) { block = 532; continue; }
            r5 = r14 !== r13;
            r12[8] = r5;
            r12 = make21582(r12);
            return r12;
          case 532:
            r13 = H.globalValue("Error");
            r15 = r11.length;
            r11 = H.globalValue("HermesInternal");
            r14 = r11.concat;
            r12 = ", got ";
            r11 = "FFT: wrong roots length: expected ";
            r21 = Reflect.apply(r14, r11, [r8, r12, r15]);
            r12 = void 0;
            r22 = r12;
            r11 = Reflect.construct(r13, [r21]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 590:
            r13 = H.globalValue("Error");
            r11 = H.globalValue("HermesInternal");
            r12 = r11.concat;
            r11 = "FFT: wrong skipStages: expected 0 <= skipStages <= ";
            r21 = Reflect.apply(r12, r11, [r0]);
            r12 = void 0;
            r22 = r12;
            r11 = Reflect.construct(r13, [r21]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 635:
            r13 = H.globalValue("RangeError");
            r11 = H.globalValue("HermesInternal");
            r15 = r11.concat;
            r14 = "\": expected 0..4294967295, got ";
            r12 = "coreOpts.skipStages";
            r11 = "wrong u32 integer \"";
            r21 = Reflect.apply(r15, r11, [r12, r14, r10]);
            r12 = void 0;
            r22 = r12;
            r11 = Reflect.construct(r13, [r21]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 694:
            r12 = H.globalValue("TypeError");
            r11 = H.globalValue("HermesInternal");
            r15 = r11.concat;
            r14 = "\": expected number, got type=";
            r13 = "coreOpts.skipStages";
            r11 = "wrong u32 integer \"";
            r10 = typeof r10;
            r21 = Reflect.apply(r15, r11, [r13, r14, r10]);
            r11 = void 0;
            r22 = r11;
            r10 = Reflect.construct(r12, [r21]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 756:
            r12 = H.globalValue("RangeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected 0..4294967295, got ";
            r11 = "x";
            r10 = "wrong u32 integer \"";
            r21 = Reflect.apply(r14, r10, [r11, r13, r8]);
            r11 = void 0;
            r22 = r11;
            r10 = Reflect.construct(r12, [r21]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 813:
            r12 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r14 = "\": expected number, got type=";
            r13 = "x";
            r11 = "wrong u32 integer \"";
            r10 = typeof r8;
            r21 = Reflect.apply(r15, r11, [r13, r14, r10]);
            r11 = void 0;
            r22 = r11;
            r10 = Reflect.construct(r12, [r21]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 873:
            r12 = H.globalValue("RangeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected 0..4294967295, got ";
            r11 = "n";
            r10 = "wrong u32 integer \"";
            r21 = Reflect.apply(r14, r10, [r11, r13, r8]);
            r11 = void 0;
            r22 = r11;
            r10 = Reflect.construct(r12, [r21]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 930:
            r12 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r14 = "\": expected number, got type=";
            r13 = "n";
            r11 = "wrong u32 integer \"";
            r10 = typeof r8;
            r21 = Reflect.apply(r15, r11, [r13, r14, r10]);
            r11 = void 0;
            r22 = r11;
            r10 = Reflect.construct(r12, [r21]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 990:
            r11 = H.globalValue("RangeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected 0..4294967295, got ";
            r10 = "coreOpts.N";
            r9 = "wrong u32 integer \"";
            r21 = Reflect.apply(r13, r9, [r10, r12, r8]);
            r10 = void 0;
            r22 = r10;
            r9 = Reflect.construct(r11, [r21]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 1049:
            r9 = globalThis;
            r10 = H.globalValue("TypeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected number, got type=";
            r11 = "coreOpts.N";
            r9 = "wrong u32 integer \"";
            r8 = typeof r8;
            r21 = Reflect.apply(r13, r9, [r11, r12, r8]);
            r9 = void 0;
            r22 = r9;
            r8 = Reflect.construct(r10, [r21]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F21551 · checkBits
  function make21551(env) {
    return H.capture(function checkBits(arg1) {
    }, env);
  }

  // F21552 · precomputeRoots
  function make21552(env) {
    return H.capture(function precomputeRoots(arg1) {
    }, env);
  }

  // F21553 · roots
  function make21553(env) {
    return H.capture(function roots(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r10 = r9[4];
            if (typeof r10 === "function") { block = 25; continue; }
            r20 = "Trying to call a non-function";
            r7 = H.invalid(r20);
          case 25:
            r7 = arg1;
            if (!(typeof r7 === "number")) { block = 686; continue; }
            r8 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isSafeInteger;
            r11 = Reflect.apply(r11, r12, [r7]);
            if (!r11) { block = 629; continue; }
            r4 = 0;
            if (r7 < r4) { block = 629; continue; }
            r2 = 4294967295.0;
            if (r7 > r2) { block = 629; continue; }
            r3 = 31;
            if (r7 > r3) { block = 578; continue; }
            r6 = r9[1];
            if (r7 > r6) { block = 578; continue; }
            r11 = r9[5];
            if (typeof r11 === "function") { block = 130; continue; }
            r20 = "Trying to call a non-function";
            r11 = H.invalid(r20);
          case 130:
            if (typeof r10 === "function") { block = 148; continue; }
            r20 = "Trying to call a non-function";
            r10 = H.invalid(r20);
          case 148:
            if (!(typeof r7 === "number")) { block = 518; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isSafeInteger;
            r10 = Reflect.apply(r10, r11, [r7]);
            if (!r10) { block = 461; continue; }
            if (r7 < r4) { block = 461; continue; }
            if (r7 > r2) { block = 461; continue; }
            if (r7 > r3) { block = 414; continue; }
            if (r7 > r6) { block = 414; continue; }
            r2 = 2;
            r3 = 1;
            r10 = r7;
            if (!(r10 >= r4)) { block = 404; continue; }
          case 223:
            r13 = r9[3];
            r12 = r13[r10];
            r11 = r10;
            if (r12) { block = 394; continue; }
            r12 = r11 + r3;
            r12 = r13[r12];
            r13 = [];
            if (r12) { block = 334; continue; }
            r14 = r9[0];
            r14 = r14.ONE;
            r20 = r2;
            r19 = r11;
            r1 = r20 ** r19;
            r0 = 0;
            if (!(r4 < r1)) { block = 386; continue; }
          case 281:
            r15 = r13.push;
            r15 = Reflect.apply(r15, r13, [r14]);
            r0 = r0 + r3;
            r17 = r9[0];
            r16 = r17.mul;
            r15 = r9[2];
            r15 = r15[r11];
            r14 = Reflect.apply(r16, r17, [r14, r15]);
            r20 = r2;
            r19 = r11;
            r1 = r20 ** r19;
            if (r0 < r1) { block = 281; continue; }
            block = 386; continue;
          case 334:
            r20 = r2;
            r19 = r11;
            r1 = r20 ** r19;
            r0 = 0;
            if (!(r0 < r1)) { block = 386; continue; }
          case 350:
            r15 = r13.push;
            r1 = r2 * r0;
            r14 = r12[r1];
            r14 = Reflect.apply(r15, r13, [r14]);
            r0 = r0 + r3;
            r20 = r2;
            r19 = r11;
            r1 = r20 ** r19;
            if (r0 < r1) { block = 350; continue; }
          case 386:
            r12 = r9[3];
            r12[r11] = r13;
          case 394:
            r10 = H.dec(r11);
            if (r10 >= r4) { block = 223; continue; }
          case 404:
            r10 = r9[3];
            r10 = r10[r7];
            return r10;
          case 414:
            r12 = H.globalValue("Error");
            r10 = "rootsOfUnity: wrong bits ";
            r13 = r10 + r7;
            r11 = void 0;
            r10 = " powerOfTwo=";
            r10 = r13 + r10;
            r20 = r10 + r6;
            r21 = r11;
            r10 = Reflect.construct(r12, [r20]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 461:
            r12 = H.globalValue("RangeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected 0..4294967295, got ";
            r11 = "bits";
            r10 = "wrong u32 integer \"";
            r20 = Reflect.apply(r14, r10, [r11, r13, r7]);
            r11 = void 0;
            r21 = r11;
            r10 = Reflect.construct(r12, [r20]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 518:
            r12 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r14 = "\": expected number, got type=";
            r13 = "bits";
            r11 = "wrong u32 integer \"";
            r10 = typeof r7;
            r20 = Reflect.apply(r15, r11, [r13, r14, r10]);
            r11 = void 0;
            r21 = r11;
            r10 = Reflect.construct(r12, [r20]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 578:
            r11 = H.globalValue("Error");
            r10 = "rootsOfUnity: wrong bits ";
            r12 = r10 + r7;
            r6 = r9[1];
            r10 = void 0;
            r9 = " powerOfTwo=";
            r9 = r12 + r9;
            r20 = r9 + r6;
            r21 = r10;
            r9 = Reflect.construct(r11, [r20]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 629:
            r10 = H.globalValue("RangeError");
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r11 = "\": expected 0..4294967295, got ";
            r9 = "bits";
            r8 = "wrong u32 integer \"";
            r20 = Reflect.apply(r12, r8, [r9, r11, r7]);
            r9 = void 0;
            r21 = r9;
            r8 = Reflect.construct(r10, [r20]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 686:
            r8 = globalThis;
            r9 = H.globalValue("TypeError");
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r11 = "\": expected number, got type=";
            r10 = "bits";
            r8 = "wrong u32 integer \"";
            r7 = typeof r7;
            r20 = Reflect.apply(r12, r8, [r10, r11, r7]);
            r8 = void 0;
            r21 = r8;
            r7 = Reflect.construct(r9, [r20]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
        }
      }
    }, env);
  }

  // F21554 · brp
  function make21554(env) {
    return H.capture(function brp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r2 = r4[4];
      if (!(typeof r2 === "function")) {
        r12 = "Trying to call a non-function";
        r2 = H.invalid(r12);
      }
      r2 = arg1;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r2]);
        if (r5) {
          r0 = 0;
          if (!(r2 < r0)) {
            r0 = 4294967295.0;
            if (!(r2 > r0)) {
              r0 = 31;
              if (!(r2 > r0)) {
                r1 = r4[1];
                if (!(r2 > r1)) {
                  r6 = r4[6];
                  r5 = r6.has;
                  r5 = Reflect.apply(r5, r6, [r2]);
                  if (!(r5)) {
                    r8 = H.thisArg(this);
                    r5 = env.p;
                    r7 = r8.roots;
                    r8 = Reflect.apply(r7, r8, [r2]);
                    r9 = r5[0];
                    r7 = r5[1];
                    r7 = r7[0];
                    r1 = void 0;
                    r7 = Reflect.apply(r9, r1, [r7]);
                    r9 = r7.aarray;
                    r7 = "values";
                    r7 = Reflect.apply(r9, r1, [r8, r7]);
                    r7 = r5[4];
                    r5 = r8.slice;
                    r5 = Reflect.apply(r5, r8, []);
                    r7 = Reflect.apply(r7, r1, [r5]);
                    r7 = r6.set;
                    r7 = Reflect.apply(r7, r6, [r2, r5]);
                    return r5;
                  }
                  r5 = r6.get;
                  r5 = Reflect.apply(r5, r6, [r2]);
                  return r5;
                }
              }
              r6 = H.globalValue("Error");
              r5 = "rootsOfUnity: wrong bits ";
              r7 = r5 + r2;
              r1 = r4[1];
              r5 = void 0;
              r4 = " powerOfTwo=";
              r4 = r7 + r4;
              r12 = r4 + r1;
              r13 = r5;
              r4 = Reflect.construct(r6, [r12]);
              r4 = H.isObject(r4) ? r4 : r5;
              throw r4;
            }
          }
        }
        r5 = H.globalValue("RangeError");
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r6 = "\": expected 0..4294967295, got ";
        r4 = "bits";
        r3 = "wrong u32 integer \"";
        r12 = Reflect.apply(r7, r3, [r4, r6, r2]);
        r4 = void 0;
        r13 = r4;
        r3 = Reflect.construct(r5, [r12]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r6 = "\": expected number, got type=";
      r5 = "bits";
      r3 = "wrong u32 integer \"";
      r2 = typeof r2;
      r12 = Reflect.apply(r7, r3, [r5, r6, r2]);
      r3 = void 0;
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21555 · inverse
  function make21555(env) {
    return H.capture(function inverse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r2 = r4[4];
      if (!(typeof r2 === "function")) {
        r12 = "Trying to call a non-function";
        r2 = H.invalid(r12);
      }
      r2 = arg1;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r2]);
        if (r5) {
          r0 = 0;
          if (!(r2 < r0)) {
            r0 = 4294967295.0;
            if (!(r2 > r0)) {
              r0 = 31;
              if (!(r2 > r0)) {
                r1 = r4[1];
                if (!(r2 > r1)) {
                  r6 = r4[7];
                  r5 = r6.has;
                  r5 = Reflect.apply(r5, r6, [r2]);
                  if (!(r5)) {
                    r7 = H.thisArg(this);
                    r5 = r7.roots;
                    r9 = Reflect.apply(r5, r7, [r2]);
                    r5 = r9[0];
                    r8 = [];
                    r8[0] = r5;
                    r7 = r8.concat;
                    r5 = r9.slice;
                    r0 = 1;
                    r9 = Reflect.apply(r5, r9, [r0]);
                    r5 = r9.reverse;
                    r5 = Reflect.apply(r5, r9, []);
                    r5 = Reflect.apply(r7, r8, [r5]);
                    r7 = r6.set;
                    r7 = Reflect.apply(r7, r6, [r2, r5]);
                    return r5;
                  }
                  r5 = r6.get;
                  r5 = Reflect.apply(r5, r6, [r2]);
                  return r5;
                }
              }
              r6 = H.globalValue("Error");
              r5 = "rootsOfUnity: wrong bits ";
              r7 = r5 + r2;
              r1 = r4[1];
              r5 = void 0;
              r4 = " powerOfTwo=";
              r4 = r7 + r4;
              r12 = r4 + r1;
              r13 = r5;
              r4 = Reflect.construct(r6, [r12]);
              r4 = H.isObject(r4) ? r4 : r5;
              throw r4;
            }
          }
        }
        r5 = H.globalValue("RangeError");
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r6 = "\": expected 0..4294967295, got ";
        r4 = "bits";
        r3 = "wrong u32 integer \"";
        r12 = Reflect.apply(r7, r3, [r4, r6, r2]);
        r4 = void 0;
        r13 = r4;
        r3 = Reflect.construct(r5, [r12]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r6 = "\": expected number, got type=";
      r5 = "bits";
      r3 = "wrong u32 integer \"";
      r2 = typeof r2;
      r12 = Reflect.apply(r7, r3, [r5, r6, r2]);
      r3 = void 0;
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21556 · omega
  function make21556(env) {
    return H.capture(function omega(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = r4[2];
      r2 = r4[4];
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r2 = arg1;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isSafeInteger;
        r6 = Reflect.apply(r6, r7, [r2]);
        if (r6) {
          r0 = 0;
          if (!(r2 < r0)) {
            r0 = 4294967295.0;
            if (!(r2 > r0)) {
              r0 = 31;
              if (!(r2 > r0)) {
                r1 = r4[1];
                if (!(r2 > r1)) {
                  r5 = r5[r2];
                  return r5;
                }
              }
              r6 = H.globalValue("Error");
              r5 = "rootsOfUnity: wrong bits ";
              r7 = r5 + r2;
              r1 = r4[1];
              r5 = void 0;
              r4 = " powerOfTwo=";
              r4 = r7 + r4;
              r10 = r4 + r1;
              r11 = r5;
              r4 = Reflect.construct(r6, [r10]);
              r4 = H.isObject(r4) ? r4 : r5;
              throw r4;
            }
          }
        }
        r5 = H.globalValue("RangeError");
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r6 = "\": expected 0..4294967295, got ";
        r4 = "bits";
        r3 = "wrong u32 integer \"";
        r10 = Reflect.apply(r7, r3, [r4, r6, r2]);
        r4 = void 0;
        r11 = r4;
        r3 = Reflect.construct(r5, [r10]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r6 = "\": expected number, got type=";
      r5 = "bits";
      r3 = "wrong u32 integer \"";
      r2 = typeof r2;
      r10 = Reflect.apply(r7, r3, [r5, r6, r2]);
      r3 = void 0;
      r11 = r3;
      r2 = Reflect.construct(r4, [r10]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21557 · clear
  function make21557(env) {
    return H.capture(function clear() {
      const value = env[3];
      const get_splice = value.splice;
      const get_length = value.length;
      Reflect.apply(get_splice, value, [0, get_length]);
      const value2 = env[6];
      const get_clear = value2.clear;
      Reflect.apply(get_clear, value2, []);
      const value3 = env[7];
      const get_clear2 = value3.clear;
      Reflect.apply(get_clear2, value3, []);
      return void 0;
    }, env);
  }

  // F21558 · getLoop
  function make21558(env) {
    return H.capture(function getLoop(arg1, arg2, arg3) {
    }, env);
  }

  // F21559 · loopKey
  function make21559(env) {
    return H.capture(function loopKey(arg1, arg2, arg3, arg4) {
    }, env);
  }

  // F21560 · direct
  function make21560(env) {
    return H.capture(function direct(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[1];
            r7 = void 0;
            if (!(r12 === r7)) { block = 11; continue; }
            r12 = false;
          case 11:
            r10 = arguments[2];
            if (!(r10 === r7)) { block = 20; continue; }
            r10 = false;
          case 20:
            r13 = arg1;
            r17 = env.p;
            r11 = r17[0];
            r9 = r17[1];
            r14 = r9[0];
            r14 = Reflect.apply(r11, r7, [r14]);
            r15 = r14.abool;
            r14 = "brpInput";
            r14 = Reflect.apply(r15, r7, [r12, r14]);
            r9 = r9[0];
            r9 = Reflect.apply(r11, r7, [r9]);
            r11 = r9.abool;
            r9 = "brpOutput";
            r9 = Reflect.apply(r11, r7, [r10, r9]);
            r9 = r13.length;
            r11 = r10;
            if (!(typeof r9 === "number")) { block = 764; continue; }
            r10 = globalThis;
            r15 = H.globalValue("Number");
            r14 = r15.isSafeInteger;
            r14 = Reflect.apply(r14, r15, [r9]);
            if (!r14) { block = 707; continue; }
            r1 = 0;
            if (r9 < r1) { block = 707; continue; }
            r0 = 4294967295.0;
            if (r9 > r0) { block = 707; continue; }
            r3 = 1;
            r2 = r9 - r3;
            r2 = r9 & r2;
            r6 = r2 === r1;
            if (!(r2 === r1)) { block = 178; continue; }
            r6 = r9 !== r1;
          case 178:
            if (r6) { block = 210; continue; }
            r16 = H.globalValue("Error");
            r15 = void 0;
            r23 = "FFT: Polynomial size should be power of two";
            r24 = r15;
            r14 = Reflect.construct(r16, [r23]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
          case 210:
            if (!(typeof r9 === "number")) { block = 647; continue; }
            r15 = H.globalValue("Number");
            r14 = r15.isSafeInteger;
            r14 = Reflect.apply(r14, r15, [r9]);
            if (!r14) { block = 590; continue; }
            if (r9 < r1) { block = 590; continue; }
            if (r9 > r0) { block = 590; continue; }
            r16 = env;
            r15 = H.globalValue("Math");
            r14 = r15.clz32;
            r14 = Reflect.apply(r14, r15, [r9]);
            r0 = 31;
            r4 = r0 - r14;
            r14 = r16[4];
            if (typeof r14 === "function") { block = 304; continue; }
            r23 = "Trying to call a non-function";
            r14 = H.invalid(r23);
          case 304:
            r0 = 3;
            r0 = r4 << r0;
            r2 = r0 | 0;
            r0 = 0;
            if (!r12) { block = 322; continue; }
            r0 = 2;
          case 322:
            r1 = 0;
            if (!r11) { block = 330; continue; }
            r1 = r3;
          case 330:
            r11 = r16[3];
            r14 = r16[0];
            r12 = r14.roots;
            r19 = Reflect.apply(r12, r14, [r4]);
            if (typeof r11 === "function") { block = 367; continue; }
            r23 = "Trying to call a non-function";
            r11 = H.invalid(r23);
          case 367:
            r0 = r2 | r0;
            r0 = r0 | r1;
            r15 = r16[2];
            r11 = r15.get;
            r12 = Reflect.apply(r11, r15, [r0]);
            if (r12) { block = 574; continue; }
            r1 = 2;
            r1 = r0 & r1;
            r6 = !r1;
            r8 = !r6;
            r3 = r0 & r3;
            r6 = !r3;
            r6 = !r6;
            if (!r8) { block = 424; continue; }
            if (r6) { block = 512; continue; }
          case 424:
            r20 = r17[6];
            r18 = r16[1];
            if (r8) { block = 486; continue; }
            if (r6) { block = 460; continue; }
            r11 = {N: null, roots: null, dit: true, brp: true};
            r11.N = r9;
            r11.roots = r19;
            r11 = Reflect.apply(r20, r7, [r18, r11]);
            block = 560; continue;
          case 460:
            r14 = {N: null, roots: null, dit: false, brp: false};
            r14.N = r9;
            r14.roots = r19;
            r11 = Reflect.apply(r20, r7, [r18, r14]);
            block = 560; continue;
          case 486:
            r14 = {N: null, roots: null, dit: true, brp: false};
            r14.N = r9;
            r14.roots = r19;
            r11 = Reflect.apply(r20, r7, [r18, r14]);
            block = 560; continue;
          case 512:
            r14 = H.scope(r17);
            r18 = r17[6];
            r17 = r16[1];
            r16 = {N: null, roots: null, dit: false, brp: false};
            r16.N = r9;
            r16.roots = r19;
            r16 = Reflect.apply(r18, r7, [r17, r16]);
            r14[0] = r16;
            r11 = make31193(r14);
          case 560:
            r14 = r15.set;
            r14 = Reflect.apply(r14, r15, [r0, r11]);
            r12 = r11;
          case 574:
            r11 = r13.slice;
            r11 = Reflect.apply(r11, r13, []);
            r11 = Reflect.apply(r12, r7, [r11]);
            return r11;
          case 590:
            r13 = H.globalValue("RangeError");
            r11 = H.globalValue("HermesInternal");
            r15 = r11.concat;
            r14 = "\": expected 0..4294967295, got ";
            r12 = "n";
            r11 = "wrong u32 integer \"";
            r23 = Reflect.apply(r15, r11, [r12, r14, r9]);
            r12 = void 0;
            r24 = r12;
            r11 = Reflect.construct(r13, [r23]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 647:
            r13 = H.globalValue("TypeError");
            r11 = H.globalValue("HermesInternal");
            r16 = r11.concat;
            r15 = "\": expected number, got type=";
            r14 = "n";
            r12 = "wrong u32 integer \"";
            r11 = typeof r9;
            r23 = Reflect.apply(r16, r12, [r14, r15, r11]);
            r12 = void 0;
            r24 = r12;
            r11 = Reflect.construct(r13, [r23]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 707:
            r12 = H.globalValue("RangeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected 0..4294967295, got ";
            r11 = "x";
            r10 = "wrong u32 integer \"";
            r23 = Reflect.apply(r14, r10, [r11, r13, r9]);
            r11 = void 0;
            r24 = r11;
            r10 = Reflect.construct(r12, [r23]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 764:
            r10 = globalThis;
            r11 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected number, got type=";
            r12 = "x";
            r10 = "wrong u32 integer \"";
            r9 = typeof r9;
            r23 = Reflect.apply(r14, r10, [r12, r13, r9]);
            r10 = void 0;
            r24 = r10;
            r9 = Reflect.construct(r11, [r23]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
        }
      }
    }, env);
  }

  // F21561 · inverse
  function make21561(env) {
    return H.capture(function inverse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arguments[1];
            r7 = void 0;
            if (!(r13 === r7)) { block = 11; continue; }
            r13 = false;
          case 11:
            r10 = arguments[2];
            if (!(r10 === r7)) { block = 20; continue; }
            r10 = false;
          case 20:
            r12 = arg1;
            r17 = env.p;
            r11 = r17[0];
            r9 = r17[1];
            r14 = r9[0];
            r14 = Reflect.apply(r11, r7, [r14]);
            r15 = r14.abool;
            r14 = "brpInput";
            r14 = Reflect.apply(r15, r7, [r13, r14]);
            r9 = r9[0];
            r9 = Reflect.apply(r11, r7, [r9]);
            r11 = r9.abool;
            r9 = "brpOutput";
            r9 = Reflect.apply(r11, r7, [r10, r9]);
            r9 = r12.length;
            r11 = r10;
            if (!(typeof r9 === "number")) { block = 849; continue; }
            r10 = globalThis;
            r15 = H.globalValue("Number");
            r14 = r15.isSafeInteger;
            r14 = Reflect.apply(r14, r15, [r9]);
            if (!r14) { block = 792; continue; }
            r0 = 0;
            if (r9 < r0) { block = 792; continue; }
            r2 = 4294967295.0;
            if (r9 > r2) { block = 792; continue; }
            r3 = 1;
            r1 = r9 - r3;
            r1 = r9 & r1;
            r6 = r1 === r0;
            if (!(r1 === r0)) { block = 178; continue; }
            r6 = r9 !== r0;
          case 178:
            if (r6) { block = 210; continue; }
            r16 = H.globalValue("Error");
            r15 = void 0;
            r23 = "FFT: Polynomial size should be power of two";
            r24 = r15;
            r14 = Reflect.construct(r16, [r23]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
          case 210:
            if (!(typeof r9 === "number")) { block = 732; continue; }
            r15 = H.globalValue("Number");
            r14 = r15.isSafeInteger;
            r14 = Reflect.apply(r14, r15, [r9]);
            if (!r14) { block = 675; continue; }
            if (r9 < r0) { block = 675; continue; }
            if (r9 > r2) { block = 675; continue; }
            r14 = env;
            r16 = H.globalValue("Math");
            r15 = r16.clz32;
            r15 = Reflect.apply(r15, r16, [r9]);
            r2 = 31;
            r5 = r2 - r15;
            r15 = r14[4];
            if (typeof r15 === "function") { block = 304; continue; }
            r23 = "Trying to call a non-function";
            r15 = H.invalid(r23);
          case 304:
            r4 = 0;
            if (!r13) { block = 312; continue; }
            r4 = 2;
          case 312:
            r1 = 0;
            if (!r11) { block = 320; continue; }
            r1 = r3;
          case 320:
            r11 = r14[3];
            r15 = r14[0];
            r13 = r15.inverse;
            r20 = Reflect.apply(r13, r15, [r5]);
            if (typeof r11 === "function") { block = 357; continue; }
            r23 = "Trying to call a non-function";
            r11 = H.invalid(r23);
          case 357:
            r2 = 3;
            r5 = r5 << r2;
            r2 = 4;
            r2 = r5 | r2;
            r2 = r2 | r4;
            r2 = r2 | r1;
            r16 = r14[2];
            r11 = r16.get;
            r13 = Reflect.apply(r11, r16, [r2]);
            if (r13) { block = 578; continue; }
            r1 = 2;
            r1 = r2 & r1;
            r6 = !r1;
            r8 = !r6;
            r1 = r2 & r3;
            r6 = !r1;
            r6 = !r6;
            if (!r8) { block = 428; continue; }
            if (r6) { block = 516; continue; }
          case 428:
            r19 = r17[6];
            r18 = r14[1];
            if (r8) { block = 490; continue; }
            if (r6) { block = 464; continue; }
            r11 = {N: null, roots: null, dit: true, brp: true};
            r11.N = r9;
            r11.roots = r20;
            r11 = Reflect.apply(r19, r7, [r18, r11]);
            block = 564; continue;
          case 464:
            r15 = {N: null, roots: null, dit: false, brp: false};
            r15.N = r9;
            r15.roots = r20;
            r11 = Reflect.apply(r19, r7, [r18, r15]);
            block = 564; continue;
          case 490:
            r15 = {N: null, roots: null, dit: true, brp: false};
            r15.N = r9;
            r15.roots = r20;
            r11 = Reflect.apply(r19, r7, [r18, r15]);
            block = 564; continue;
          case 516:
            r15 = H.scope(r17);
            r19 = r17[6];
            r18 = r14[1];
            r17 = {N: null, roots: null, dit: false, brp: false};
            r17.N = r9;
            r17.roots = r20;
            r17 = Reflect.apply(r19, r7, [r18, r17]);
            r15[0] = r17;
            r11 = make31193(r15);
          case 564:
            r15 = r16.set;
            r15 = Reflect.apply(r15, r16, [r2, r11]);
            r13 = r11;
          case 578:
            r11 = r12.slice;
            r11 = Reflect.apply(r11, r12, []);
            r11 = Reflect.apply(r13, r7, [r11]);
            r15 = r14[1];
            r13 = r15.inv;
            r16 = H.globalValue("BigInt");
            r12 = r12.length;
            r12 = Reflect.apply(r16, r7, [r12]);
            r13 = Reflect.apply(r13, r15, [r12]);
            r12 = r11.length;
            r7 = r0 < r12;
            r0 = 0;
            if (!r7) { block = 673; continue; }
          case 637:
            r16 = r14[1];
            r15 = r16.mul;
            r12 = r11[r0];
            r12 = Reflect.apply(r15, r16, [r12, r13]);
            r11[r0] = r12;
            r0 = r0 + r3;
            r12 = r11.length;
            if (r0 < r12) { block = 637; continue; }
          case 673:
            return r11;
          case 675:
            r13 = H.globalValue("RangeError");
            r11 = H.globalValue("HermesInternal");
            r15 = r11.concat;
            r14 = "\": expected 0..4294967295, got ";
            r12 = "n";
            r11 = "wrong u32 integer \"";
            r23 = Reflect.apply(r15, r11, [r12, r14, r9]);
            r12 = void 0;
            r24 = r12;
            r11 = Reflect.construct(r13, [r23]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 732:
            r13 = H.globalValue("TypeError");
            r11 = H.globalValue("HermesInternal");
            r16 = r11.concat;
            r15 = "\": expected number, got type=";
            r14 = "n";
            r12 = "wrong u32 integer \"";
            r11 = typeof r9;
            r23 = Reflect.apply(r16, r12, [r14, r15, r11]);
            r12 = void 0;
            r24 = r12;
            r11 = Reflect.construct(r13, [r23]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 792:
            r12 = H.globalValue("RangeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected 0..4294967295, got ";
            r11 = "x";
            r10 = "wrong u32 integer \"";
            r23 = Reflect.apply(r14, r10, [r11, r13, r9]);
            r11 = void 0;
            r24 = r11;
            r10 = Reflect.construct(r12, [r23]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 849:
            r10 = globalThis;
            r11 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected number, got type=";
            r12 = "x";
            r10 = "wrong u32 integer \"";
            r9 = typeof r9;
            r23 = Reflect.apply(r14, r10, [r12, r13, r9]);
            r10 = void 0;
            r24 = r10;
            r9 = Reflect.construct(r11, [r23]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
        }
      }
    }, env);
  }

  // F21562 · findOmegaIndex
  function make21562(env) {
    return H.capture(function findOmegaIndex(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r7 = arguments[2];
            r4 = void 0;
            if (!(r7 === r4)) { block = 14; continue; }
            r7 = false;
          case 14:
            r6 = arg2;
            r8 = env.p;
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[0];
            r8 = Reflect.apply(r9, r4, [r8]);
            r9 = r8.abool;
            r8 = "brp";
            r8 = Reflect.apply(r9, r4, [r7, r8]);
            r11 = r7;
            if (!(typeof r6 === "number")) { block = 692; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isSafeInteger;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (!r8) { block = 635; continue; }
            r0 = 0;
            if (r6 < r0) { block = 635; continue; }
            r1 = 4294967295.0;
            if (r6 > r1) { block = 635; continue; }
            r2 = 1;
            r3 = r6 - r2;
            r3 = r6 & r3;
            r4 = r3 === r0;
            if (!(r3 === r0)) { block = 138; continue; }
            r4 = r6 !== r0;
          case 138:
            if (r4) { block = 174; continue; }
            r12 = H.globalValue("Error");
            r8 = "poly.lagrange: expected power of two length, got ";
            r21 = r8 + r6;
            r9 = void 0;
            r22 = r9;
            r8 = Reflect.construct(r12, [r21]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 174:
            r9 = env;
            r8 = arguments[3];
            if (r8) { block = 582; continue; }
            r13 = r9[0];
            if (r11) { block = 389; continue; }
            r11 = r13.roots;
            if (!(typeof r6 === "number")) { block = 329; continue; }
            r14 = H.globalValue("Number");
            r12 = r14.isSafeInteger;
            r12 = Reflect.apply(r12, r14, [r6]);
            if (!r12) { block = 272; continue; }
            if (r6 < r0) { block = 272; continue; }
            if (r6 > r1) { block = 272; continue; }
            r14 = H.globalValue("Math");
            r12 = r14.clz32;
            r12 = Reflect.apply(r12, r14, [r6]);
            r3 = 31;
            r3 = r3 - r12;
            r11 = Reflect.apply(r11, r13, [r3]);
            block = 460; continue;
          case 272:
            r15 = H.globalValue("RangeError");
            r12 = H.globalValue("HermesInternal");
            r17 = r12.concat;
            r16 = "\": expected 0..4294967295, got ";
            r14 = "n";
            r12 = "wrong u32 integer \"";
            r21 = Reflect.apply(r17, r12, [r14, r16, r6]);
            r14 = void 0;
            r22 = r14;
            r12 = Reflect.construct(r15, [r21]);
            r12 = H.isObject(r12) ? r12 : r14;
            throw r12;
          case 329:
            r15 = H.globalValue("TypeError");
            r12 = H.globalValue("HermesInternal");
            r18 = r12.concat;
            r17 = "\": expected number, got type=";
            r16 = "n";
            r14 = "wrong u32 integer \"";
            r12 = typeof r6;
            r21 = Reflect.apply(r18, r14, [r16, r17, r12]);
            r14 = void 0;
            r22 = r14;
            r12 = Reflect.construct(r15, [r21]);
            r12 = H.isObject(r12) ? r12 : r14;
            throw r12;
          case 389:
            r12 = r13.brp;
            if (!(typeof r6 === "number")) { block = 522; continue; }
            r15 = H.globalValue("Number");
            r14 = r15.isSafeInteger;
            r14 = Reflect.apply(r14, r15, [r6]);
            if (!r14) { block = 465; continue; }
            if (r6 < r0) { block = 465; continue; }
            if (r6 > r1) { block = 465; continue; }
            r15 = H.globalValue("Math");
            r14 = r15.clz32;
            r14 = Reflect.apply(r14, r15, [r6]);
            r1 = 31;
            r1 = r1 - r14;
            r11 = Reflect.apply(r12, r13, [r1]);
          case 460:
            r8 = r11;
            block = 582; continue;
          case 465:
            r13 = H.globalValue("RangeError");
            r11 = H.globalValue("HermesInternal");
            r15 = r11.concat;
            r14 = "\": expected 0..4294967295, got ";
            r12 = "n";
            r11 = "wrong u32 integer \"";
            r21 = Reflect.apply(r15, r11, [r12, r14, r6]);
            r12 = void 0;
            r22 = r12;
            r11 = Reflect.construct(r13, [r21]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 522:
            r13 = H.globalValue("TypeError");
            r11 = H.globalValue("HermesInternal");
            r16 = r11.concat;
            r15 = "\": expected number, got type=";
            r14 = "n";
            r12 = "wrong u32 integer \"";
            r11 = typeof r6;
            r21 = Reflect.apply(r16, r12, [r14, r15, r11]);
            r12 = void 0;
            r22 = r12;
            r11 = Reflect.construct(r13, [r21]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 582:
            r4 = r0 < r6;
            r0 = 0;
            if (!r4) { block = 625; continue; }
          case 591:
            r13 = r9[3];
            r12 = r13.eql;
            r11 = r8[r0];
            r11 = Reflect.apply(r12, r13, [r10, r11]);
            r1 = r0;
            if (r11) { block = 633; continue; }
            r0 = r1 + r2;
            if (r0 < r6) { block = 591; continue; }
          case 625:
            r2 = -1;
            return r2;
          case 633:
            return r1;
          case 635:
            r9 = H.globalValue("RangeError");
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r10 = "\": expected 0..4294967295, got ";
            r8 = "x";
            r7 = "wrong u32 integer \"";
            r21 = Reflect.apply(r11, r7, [r8, r10, r6]);
            r8 = void 0;
            r22 = r8;
            r7 = Reflect.construct(r9, [r21]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 692:
            r7 = globalThis;
            r8 = H.globalValue("TypeError");
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r10 = "\": expected number, got type=";
            r9 = "x";
            r7 = "wrong u32 integer \"";
            r6 = typeof r6;
            r21 = Reflect.apply(r11, r7, [r9, r10, r6]);
            r7 = void 0;
            r22 = r7;
            r6 = Reflect.construct(r8, [r21]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
        }
      }
    }, env);
  }

  // F21563
  function make21563(env) {
    return H.capture(function fn21563(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg2;
      r1 = globalThis;
      r4 = H.globalValue("Array");
      r2 = void 0;
      r5 = arg1;
      r6 = r2;
      r1 = Reflect.construct(r4, [r5]);
      r2 = H.isObject(r1) ? r1 : r2;
      r1 = r2.fill;
      r0 = null;
      if (!(!(r3 == r0))) {
        r4 = env;
        r4 = r4[3];
        r3 = r4.ZERO;
      }
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F21564 · isPoly
  function make21564(env) {
    return H.capture(function isPoly(arg1) {
    }, env);
  }

  // F21565 · checkPoly
  function make21565(env) {
    return H.capture(function checkPoly(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r3 = r3[5];
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r3 = arg2;
      r4 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r5 = Reflect.apply(r5, r6, [r3]);
      r1 = true;
      if (!(r5)) {
        r6 = H.globalValue("ArrayBuffer");
        r5 = r6.isView;
        r5 = Reflect.apply(r5, r6, [r3]);
        r1 = false;
        if (r5) {
          r5 = r3.length;
          r0 = typeof r5 === "number";
          if (!(!(typeof r5 === "number"))) {
            r5 = r3.slice;
            r0 = typeof r5 === "function";
          }
          if (r0) {
            r5 = H.globalValue("Symbol");
            r5 = r5.iterator;
            r5 = r3[r5];
            r0 = typeof r5 === "function";
          }
          r1 = r0;
        }
      }
      if (!(r1)) {
        r8 = arg1;
        r5 = H.globalValue("TypeError");
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r6 = "\" expected polynomial, got type=";
        r4 = "\"";
        r3 = typeof r3;
        r11 = Reflect.apply(r7, r4, [r8, r6, r3]);
        r4 = void 0;
        r12 = r4;
        r3 = Reflect.construct(r5, [r11]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21566 · checkLength
  function make21566(env) {
    return H.capture(function checkLength(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = r6[6];
            if (typeof r8 === "function") { block = 25; continue; }
            r17 = "Trying to call a non-function";
            r4 = H.invalid(r17);
          case 25:
            r7 = r6[5];
            if (typeof r7 === "function") { block = 47; continue; }
            r17 = "Trying to call a non-function";
            r4 = H.invalid(r17);
          case 47:
            r9 = arg1;
            r4 = globalThis;
            r10 = H.globalValue("Array");
            r5 = r10.isArray;
            r5 = Reflect.apply(r5, r10, [r9]);
            r2 = true;
            if (r5) { block = 150; continue; }
            r10 = H.globalValue("ArrayBuffer");
            r5 = r10.isView;
            r5 = Reflect.apply(r5, r10, [r9]);
            r2 = false;
            if (!r5) { block = 150; continue; }
            r5 = r9.length;
            r0 = typeof r5 === "number";
            if (!(typeof r5 === "number")) { block = 123; continue; }
            r5 = r9.slice;
            r0 = typeof r5 === "function";
          case 123:
            if (!r0) { block = 147; continue; }
            r5 = H.globalValue("Symbol");
            r5 = r5.iterator;
            r5 = r9[r5];
            r0 = typeof r5 === "function";
          case 147:
            r2 = r0;
          case 150:
            if (r2) { block = 213; continue; }
            r11 = H.globalValue("TypeError");
            r5 = H.globalValue("HermesInternal");
            r14 = r5.concat;
            r13 = "\" expected polynomial, got type=";
            r12 = "a";
            r10 = "\"";
            r5 = typeof r9;
            r17 = Reflect.apply(r14, r10, [r12, r13, r5]);
            r10 = void 0;
            r18 = r10;
            r5 = Reflect.construct(r11, [r17]);
            r5 = H.isObject(r5) ? r5 : r10;
            throw r5;
          case 213:
            r5 = arg2;
            r9 = r9.length;
            r2 = void 0;
            if (r5 === r2) { block = 436; continue; }
            if (typeof r8 === "function") { block = 248; continue; }
            r17 = "Trying to call a non-function";
            r8 = H.invalid(r17);
          case 248:
            if (typeof r7 === "function") { block = 266; continue; }
            r17 = "Trying to call a non-function";
            r7 = H.invalid(r17);
          case 266:
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r7 = Reflect.apply(r7, r8, [r5]);
            r1 = true;
            if (r7) { block = 364; continue; }
            r8 = H.globalValue("ArrayBuffer");
            r7 = r8.isView;
            r7 = Reflect.apply(r7, r8, [r5]);
            r1 = false;
            if (!r7) { block = 364; continue; }
            r7 = r5.length;
            r0 = typeof r7 === "number";
            if (!(typeof r7 === "number")) { block = 337; continue; }
            r7 = r5.slice;
            r0 = typeof r7 === "function";
          case 337:
            if (!r0) { block = 361; continue; }
            r7 = H.globalValue("Symbol");
            r7 = r7.iterator;
            r7 = r5[r7];
            r0 = typeof r7 === "function";
          case 361:
            r1 = r0;
          case 364:
            if (r1) { block = 427; continue; }
            r10 = H.globalValue("TypeError");
            r7 = H.globalValue("HermesInternal");
            r13 = r7.concat;
            r12 = "\" expected polynomial, got type=";
            r11 = "b";
            r8 = "\"";
            r7 = typeof r5;
            r17 = Reflect.apply(r13, r8, [r11, r12, r7]);
            r8 = void 0;
            r18 = r8;
            r7 = Reflect.construct(r10, [r17]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 427:
            r7 = r5.length;
            if (!(r7 === r9)) { block = 503; continue; }
          case 436:
            r11 = r6[2];
            if (r11 === r2) { block = 448; continue; }
            if (!(r9 === r11)) { block = 450; continue; }
          case 448:
            return r9;
          case 450:
            r8 = H.globalValue("Error");
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r7 = ", got ";
            r6 = "poly: expected fixed length ";
            r17 = Reflect.apply(r10, r6, [r11, r7, r9]);
            r7 = void 0;
            r18 = r7;
            r6 = Reflect.construct(r8, [r17]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 503:
            r6 = H.globalValue("Error");
            r8 = r5.length;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = " vs ";
            r4 = "poly: mismatched lengths ";
            r17 = Reflect.apply(r7, r4, [r9, r5, r8]);
            r5 = void 0;
            r18 = r5;
            r4 = Reflect.construct(r6, [r17]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F21567 · extend
  function make21567(env) {
    return H.capture(function extend(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arg1;
            r7 = arg2;
            r5 = r4[7];
            r3 = void 0;
            r5 = Reflect.apply(r5, r3, [r8]);
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[0];
            r5 = Reflect.apply(r6, r3, [r5]);
            r6 = r5.anumber;
            r5 = "len";
            r5 = Reflect.apply(r6, r3, [r7, r5]);
            r5 = r4[4];
            r4 = r4[3];
            r4 = r4.ZERO;
            r4 = Reflect.apply(r5, r3, [r7, r4]);
            r6 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r5 = r8.length;
            r5 = Reflect.apply(r9, r10, [r5, r7]);
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 150; continue; }
          case 112:
            r5 = r8[r0];
            r4[r0] = r5;
            r0 = r0 + r1;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r5 = r8.length;
            r5 = Reflect.apply(r9, r10, [r5, r7]);
            if (r0 < r5) { block = 112; continue; }
          case 150:
            return r4;
        }
      }
    }, env);
  }

  // F21568 · degree
  function make21568(env) {
    return H.capture(function degree(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r7 = r6[7];
            r4 = void 0;
            r7 = Reflect.apply(r7, r4, [r5]);
            r7 = r5.length;
            r2 = 1;
            r0 = r7 - r2;
            r3 = 0;
            if (!(r3 <= r0)) { block = 70; continue; }
          case 35:
            r9 = r6[3];
            r8 = r9.is0;
            r7 = r5[r0];
            r7 = Reflect.apply(r8, r9, [r7]);
            r1 = r0;
            if (r7) { block = 62; continue; }
            return r1;
          case 62:
            r0 = r1 - r2;
            if (r3 <= r0) { block = 35; continue; }
          case 70:
            r3 = -1;
            return r3;
        }
      }
    }, env);
  }

  // F21569 · add
  function make21569(env) {
    return H.capture(function add(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r6 = arg2;
            r4 = r8[7];
            r3 = void 0;
            r5 = Reflect.apply(r4, r3, [r7, r6]);
            r4 = r8[4];
            r4 = Reflect.apply(r4, r3, [r5]);
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 77; continue; }
          case 42:
            r12 = r8[3];
            r11 = r12.add;
            r10 = r7[r0];
            r9 = r6[r0];
            r9 = Reflect.apply(r11, r12, [r10, r9]);
            r4[r0] = r9;
            r0 = r0 + r1;
            if (r0 < r5) { block = 42; continue; }
          case 77:
            return r4;
        }
      }
    }, env);
  }

  // F21570 · sub
  function make21570(env) {
    return H.capture(function sub(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r6 = arg2;
            r4 = r8[7];
            r3 = void 0;
            r5 = Reflect.apply(r4, r3, [r7, r6]);
            r4 = r8[4];
            r4 = Reflect.apply(r4, r3, [r5]);
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 78; continue; }
          case 42:
            r12 = r8[3];
            r11 = r12.sub;
            r10 = r7[r0];
            r9 = r6[r0];
            r9 = Reflect.apply(r11, r12, [r10, r9]);
            r4[r0] = r9;
            r0 = r0 + r1;
            if (r0 < r5) { block = 42; continue; }
          case 78:
            return r4;
        }
      }
    }, env);
  }

  // F21571 · dot
  function make21571(env) {
    return H.capture(function dot(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r6 = arg2;
            r4 = r8[7];
            r3 = void 0;
            r5 = Reflect.apply(r4, r3, [r7, r6]);
            r4 = r8[4];
            r4 = Reflect.apply(r4, r3, [r5]);
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 77; continue; }
          case 42:
            r12 = r8[3];
            r11 = r12.mul;
            r10 = r7[r0];
            r9 = r6[r0];
            r9 = Reflect.apply(r11, r12, [r10, r9]);
            r4[r0] = r9;
            r0 = r0 + r1;
            if (r0 < r5) { block = 42; continue; }
          case 77:
            return r4;
        }
      }
    }, env);
  }

  // F21572 · mul
  function make21572(env) {
    return H.capture(function mul(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r11 = r10[5];
            if (typeof r11 === "function") { block = 25; continue; }
            r24 = "Trying to call a non-function";
            r11 = H.invalid(r24);
          case 25:
            r14 = arg2;
            r11 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r14]);
            r8 = true;
            r6 = true;
            if (r12) { block = 130; continue; }
            r13 = H.globalValue("ArrayBuffer");
            r12 = r13.isView;
            r12 = Reflect.apply(r12, r13, [r14]);
            r6 = false;
            if (!r12) { block = 130; continue; }
            r12 = r14.length;
            r7 = typeof r12 === "number";
            if (!(typeof r12 === "number")) { block = 103; continue; }
            r12 = r14.slice;
            r7 = typeof r12 === "function";
          case 103:
            if (!r7) { block = 127; continue; }
            r11 = H.globalValue("Symbol");
            r11 = r11.iterator;
            r11 = r14[r11];
            r7 = typeof r11 === "function";
          case 127:
            r6 = r7;
          case 130:
            r12 = arg1;
            if (r6) { block = 211; continue; }
            r13 = r10[4];
            r11 = r10[7];
            r6 = void 0;
            r11 = Reflect.apply(r11, r6, [r12]);
            r11 = Reflect.apply(r13, r6, [r11]);
            r13 = r11.length;
            r2 = 0;
            r6 = r2 < r13;
            r4 = 1;
            if (!r6) { block = 209; continue; }
          case 173:
            r16 = r10[3];
            r15 = r16.mul;
            r13 = r12[r2];
            r13 = Reflect.apply(r15, r16, [r13, r14]);
            r11[r2] = r13;
            r2 = r2 + r4;
            r13 = r11.length;
            if (r2 < r13) { block = 173; continue; }
          case 209:
            return r11;
          case 211:
            r11 = r10[7];
            r6 = void 0;
            r15 = Reflect.apply(r11, r6, [r12, r14]);
            r13 = r10[1];
            if (r13) { block = 333; continue; }
            r11 = r10[4];
            r11 = Reflect.apply(r11, r6, [r15]);
            r5 = 0;
            r6 = r5 < r15;
            r2 = 1;
            r4 = 0;
            if (!r6) { block = 331; continue; }
          case 253:
            r6 = r5 < r15;
            r3 = r4;
            r0 = 0;
            if (!r6) { block = 323; continue; }
          case 265:
            r1 = r3 + r0;
            r1 = r1 % r15;
            r19 = r10[3];
            r18 = r19.add;
            r17 = r11[r1];
            r21 = r19.mul;
            r20 = r12[r3];
            r16 = r14[r0];
            r16 = Reflect.apply(r21, r19, [r20, r16]);
            r16 = Reflect.apply(r18, r19, [r17, r16]);
            r11[r1] = r16;
            r0 = r0 + r2;
            if (r0 < r15) { block = 265; continue; }
          case 323:
            r4 = r3 + r2;
            if (r4 < r15) { block = 253; continue; }
          case 331:
            return r11;
          case 333:
            r11 = r13.direct;
            r6 = false;
            r12 = Reflect.apply(r11, r13, [r12, r6, r8]);
            r11 = r13.direct;
            r13 = Reflect.apply(r11, r13, [r14, r6, r8]);
            r11 = r12.length;
            r2 = 0;
            r7 = r2 < r11;
            r4 = 1;
            if (!r7) { block = 418; continue; }
          case 378:
            r16 = r10[3];
            r15 = r16.mul;
            r14 = r12[r2];
            r11 = r13[r2];
            r11 = Reflect.apply(r15, r16, [r14, r11]);
            r12[r2] = r11;
            r2 = r2 + r4;
            r11 = r12.length;
            if (r2 < r11) { block = 378; continue; }
          case 418:
            r11 = r10[1];
            r10 = r11.inverse;
            r10 = Reflect.apply(r10, r11, [r12, r8, r6]);
            return r10;
        }
      }
    }, env);
  }

  // F21573 · convolve
  function make21573(env) {
    return H.capture(function convolve(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = env;
      r8 = r5[6];
      if (!(typeof r8 === "function")) {
        r17 = "Trying to call a non-function";
        r6 = H.invalid(r17);
      }
      r7 = r5[5];
      if (!(typeof r7 === "function")) {
        r17 = "Trying to call a non-function";
        r5 = H.invalid(r17);
      }
      r6 = arg1;
      r5 = globalThis;
      r10 = H.globalValue("Array");
      r9 = r10.isArray;
      r9 = Reflect.apply(r9, r10, [r6]);
      r1 = true;
      if (!(r9)) {
        r10 = H.globalValue("ArrayBuffer");
        r9 = r10.isView;
        r9 = Reflect.apply(r9, r10, [r6]);
        r1 = false;
        if (r9) {
          r9 = r6.length;
          r2 = typeof r9 === "number";
          if (!(!(typeof r9 === "number"))) {
            r9 = r6.slice;
            r2 = typeof r9 === "function";
          }
          if (r2) {
            r9 = H.globalValue("Symbol");
            r9 = r9.iterator;
            r9 = r6[r9];
            r2 = typeof r9 === "function";
          }
          r1 = r2;
        }
      }
      if (!(r1)) {
        r11 = H.globalValue("TypeError");
        r9 = H.globalValue("HermesInternal");
        r14 = r9.concat;
        r13 = "\" expected polynomial, got type=";
        r12 = "a";
        r10 = "\"";
        r9 = typeof r6;
        r17 = Reflect.apply(r14, r10, [r12, r13, r9]);
        r10 = void 0;
        r18 = r10;
        r9 = Reflect.construct(r11, [r17]);
        r9 = H.isObject(r9) ? r9 : r10;
        throw r9;
      }
      if (!(typeof r8 === "function")) {
        r17 = "Trying to call a non-function";
        r8 = H.invalid(r17);
      }
      if (!(typeof r7 === "function")) {
        r17 = "Trying to call a non-function";
        r7 = H.invalid(r17);
      }
      r9 = arg2;
      r8 = H.globalValue("Array");
      r7 = r8.isArray;
      r7 = Reflect.apply(r7, r8, [r9]);
      r3 = true;
      if (!(r7)) {
        r8 = H.globalValue("ArrayBuffer");
        r7 = r8.isView;
        r7 = Reflect.apply(r7, r8, [r9]);
        r3 = false;
        if (r7) {
          r7 = r9.length;
          r1 = typeof r7 === "number";
          if (!(!(typeof r7 === "number"))) {
            r7 = r9.slice;
            r1 = typeof r7 === "function";
          }
          if (r1) {
            r7 = H.globalValue("Symbol");
            r7 = r7.iterator;
            r7 = r9[r7];
            r1 = typeof r7 === "function";
          }
          r3 = r1;
        }
      }
      if (!(r3)) {
        r8 = H.globalValue("TypeError");
        r5 = H.globalValue("HermesInternal");
        r12 = r5.concat;
        r11 = "\" expected polynomial, got type=";
        r10 = "b";
        r7 = "\"";
        r5 = typeof r9;
        r17 = Reflect.apply(r12, r7, [r10, r11, r5]);
        r7 = void 0;
        r18 = r7;
        r5 = Reflect.construct(r8, [r17]);
        r5 = H.isObject(r5) ? r5 : r7;
        throw r5;
      }
      r8 = H.thisArg(this);
      r5 = env.p;
      r5 = r5[2];
      r10 = r6.length;
      r7 = r9.length;
      r7 = r10 + r7;
      r0 = 1;
      r0 = r7 - r0;
      r3 = void 0;
      r0 = Reflect.apply(r5, r3, [r0]);
      r7 = r8.mul;
      r5 = r8.extend;
      r6 = Reflect.apply(r5, r8, [r6, r0]);
      r5 = r8.extend;
      r5 = Reflect.apply(r5, r8, [r9, r0]);
      r5 = Reflect.apply(r7, r8, [r6, r5]);
      return r5;
    }, env);
  }

  // F21574 · shift
  function make21574(env) {
    return H.capture(function shift(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r12 = arg2;
            r6 = r13[6];
            if (typeof r6 === "function") { block = 28; continue; }
            r19 = "Trying to call a non-function";
            r6 = H.invalid(r19);
          case 28:
            r6 = r13[5];
            if (typeof r6 === "function") { block = 50; continue; }
            r19 = "Trying to call a non-function";
            r6 = H.invalid(r19);
          case 50:
            r7 = arg1;
            r6 = globalThis;
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r7]);
            r4 = true;
            if (r8) { block = 153; continue; }
            r9 = H.globalValue("ArrayBuffer");
            r8 = r9.isView;
            r8 = Reflect.apply(r8, r9, [r7]);
            r4 = false;
            if (!r8) { block = 153; continue; }
            r8 = r7.length;
            r3 = typeof r8 === "number";
            if (!(typeof r8 === "number")) { block = 126; continue; }
            r8 = r7.slice;
            r3 = typeof r8 === "function";
          case 126:
            if (!r3) { block = 150; continue; }
            r8 = H.globalValue("Symbol");
            r8 = r8.iterator;
            r8 = r7[r8];
            r3 = typeof r8 === "function";
          case 150:
            r4 = r3;
          case 153:
            if (r4) { block = 216; continue; }
            r10 = H.globalValue("TypeError");
            r8 = H.globalValue("HermesInternal");
            r15 = r8.concat;
            r14 = "\" expected polynomial, got type=";
            r11 = "p";
            r9 = "\"";
            r8 = typeof r7;
            r19 = Reflect.apply(r15, r9, [r11, r14, r8]);
            r9 = void 0;
            r20 = r9;
            r8 = Reflect.construct(r10, [r19]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 216:
            r9 = r13[4];
            r8 = r7.length;
            r4 = void 0;
            r8 = Reflect.apply(r9, r4, [r8]);
            r11 = r13[2];
            if (r11 === r4) { block = 249; continue; }
            r9 = r7.length;
            if (!(r9 === r11)) { block = 349; continue; }
          case 249:
            r9 = r7.length;
            if (r9) { block = 259; continue; }
            return r8;
          case 259:
            r9 = r7[0];
            r0 = 0;
            r8[r0] = r9;
            r9 = r13[3];
            r10 = r9.ONE;
            r9 = r7.length;
            r1 = 1;
            r4 = r1 < r9;
            r0 = r1;
            if (!r4) { block = 347; continue; }
          case 297:
            r16 = r13[3];
            r9 = r16.mul;
            r14 = Reflect.apply(r9, r16, [r10, r12]);
            r15 = r16.mul;
            r9 = r7[r0];
            r9 = Reflect.apply(r15, r16, [r9, r14]);
            r8[r0] = r9;
            r0 = r0 + r1;
            r9 = r7.length;
            r10 = r14;
            if (r0 < r9) { block = 297; continue; }
          case 347:
            return r8;
          case 349:
            r8 = H.globalValue("Error");
            r10 = r7.length;
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r7 = ", got ";
            r6 = "poly: expected fixed length ";
            r19 = Reflect.apply(r9, r6, [r11, r7, r10]);
            r7 = void 0;
            r20 = r7;
            r6 = Reflect.construct(r8, [r19]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
        }
      }
    }, env);
  }

  // F21575 · clone
  function make21575(env) {
    return H.capture(function clone(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r5 = r4[7];
            r3 = void 0;
            r5 = Reflect.apply(r5, r3, [r6]);
            r5 = r4[4];
            r4 = r6.length;
            r4 = Reflect.apply(r5, r3, [r4]);
            r5 = r6.length;
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 69; continue; }
          case 48:
            r5 = r6[r0];
            r4[r0] = r5;
            r0 = r0 + r1;
            r5 = r6.length;
            if (r0 < r5) { block = 48; continue; }
          case 69:
            return r4;
        }
      }
    }, env);
  }

  // F21576 · eval
  function make21576(env) {
    return H.capture(function fn21576(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r7 = arg2;
            r4 = r9[7];
            r3 = void 0;
            r4 = Reflect.apply(r4, r3, [r8, r7]);
            r4 = r9[3];
            r6 = r4.ZERO;
            r5 = r8.length;
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            r4 = r6;
            if (!r3) { block = 101; continue; }
          case 51:
            r11 = r9[3];
            r10 = r11.add;
            r13 = r11.mul;
            r12 = r8[r0];
            r5 = r7[r0];
            r5 = Reflect.apply(r13, r11, [r12, r5]);
            r6 = Reflect.apply(r10, r11, [r6, r5]);
            r0 = r0 + r1;
            r5 = r8.length;
            r4 = r6;
            if (r0 < r5) { block = 51; continue; }
          case 101:
            return r4;
        }
      }
    }, env);
  }

  // F21577 · basis
  function make21577(env) {
    return H.capture(function basis(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r6 = arg2;
            r4 = env.p;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[0];
            r3 = void 0;
            r4 = Reflect.apply(r5, r3, [r4]);
            r5 = r4.anumber;
            r4 = "n";
            r4 = Reflect.apply(r5, r3, [r6, r4]);
            r4 = r8[4];
            r4 = Reflect.apply(r4, r3, [r6]);
            r5 = r8[3];
            r5 = r5.ONE;
            r0 = 0;
            r3 = r0 < r6;
            r1 = 1;
            if (!r3) { block = 105; continue; }
          case 78:
            r4[r0] = r5;
            r10 = r8[3];
            r9 = r10.mul;
            r5 = Reflect.apply(r9, r10, [r5, r7]);
            r0 = r0 + r1;
            if (r0 < r6) { block = 78; continue; }
          case 105:
            return r4;
        }
      }
    }, env);
  }

  // F21578 · eval
  function make21578(env) {
    return H.capture(function fn21578(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r7 = arg2;
            r5 = r9[7];
            r4 = void 0;
            r5 = Reflect.apply(r5, r4, [r8]);
            r5 = r9[3];
            r5 = r5.ZERO;
            r6 = r8.length;
            r1 = 1;
            r0 = r6 - r1;
            r2 = 0;
            r6 = r5;
            r5 = r6;
            if (!(r2 <= r0)) { block = 95; continue; }
          case 54:
            r13 = r9[3];
            r12 = r13.add;
            r10 = r13.mul;
            r11 = Reflect.apply(r10, r13, [r6, r7]);
            r10 = r8[r0];
            r6 = Reflect.apply(r12, r13, [r11, r10]);
            r0 = r0 - r1;
            r5 = r6;
            if (r2 <= r0) { block = 54; continue; }
          case 95:
            return r5;
        }
      }
    }, env);
  }

  // F21579 · basis
  function make21579(env) {
    return H.capture(function basis(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[2];
            r5 = void 0;
            if (!(r9 === r5)) { block = 11; continue; }
            r9 = false;
          case 11:
            r8 = arg2;
            r10 = env.p;
            r11 = r10[0];
            r10 = r10[1];
            r10 = r10[0];
            r10 = Reflect.apply(r11, r5, [r10]);
            r11 = r10.abool;
            r10 = "brp";
            r10 = Reflect.apply(r11, r5, [r9, r10]);
            r17 = r9;
            if (!(typeof r8 === "number")) { block = 718; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isSafeInteger;
            r10 = Reflect.apply(r10, r11, [r8]);
            if (!r10) { block = 661; continue; }
            r0 = 0;
            if (r8 < r0) { block = 661; continue; }
            r3 = 4294967295.0;
            if (r8 > r3) { block = 661; continue; }
            r2 = 1;
            r1 = r8 - r2;
            r1 = r8 & r1;
            r6 = r1 === r0;
            if (!(r1 === r0)) { block = 135; continue; }
            r6 = r8 !== r0;
          case 135:
            if (r6) { block = 171; continue; }
            r12 = H.globalValue("Error");
            r10 = "poly.lagrange: expected power of two length, got ";
            r23 = r10 + r8;
            r11 = void 0;
            r24 = r11;
            r10 = Reflect.construct(r12, [r23]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 171:
            if (!(typeof r8 === "number")) { block = 601; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isSafeInteger;
            r10 = Reflect.apply(r10, r11, [r8]);
            if (!r10) { block = 544; continue; }
            if (r8 < r0) { block = 544; continue; }
            if (r8 > r3) { block = 544; continue; }
            r11 = env;
            r15 = arguments[3];
            r12 = H.globalValue("Math");
            r10 = r12.clz32;
            r10 = Reflect.apply(r10, r12, [r8]);
            r3 = 31;
            r3 = r3 - r10;
            r14 = r15;
            if (r14) { block = 286; continue; }
            r13 = r11[0];
            if (r17) { block = 272; continue; }
            r10 = r13.roots;
            r10 = Reflect.apply(r10, r13, [r3]);
            block = 283; continue;
          case 272:
            r12 = r13.brp;
            r10 = Reflect.apply(r12, r13, [r3]);
          case 283:
            r14 = r10;
          case 286:
            r12 = arg1;
            r16 = r11[4];
            r10 = Reflect.apply(r16, r5, [r8]);
            r13 = r11[8];
            r24 = void 0;
            r23 = r12;
            r22 = r8;
            r21 = r17;
            r20 = r15;
            r3 = Reflect.apply(r13, r24, [r23, r22, r21, r20]);
            r1 = -1;
            if (!(r3 === r1)) { block = 528; continue; }
            r15 = r11[3];
            r17 = r15.pow;
            r13 = H.globalValue("BigInt");
            r13 = Reflect.apply(r13, r5, [r8]);
            r19 = Reflect.apply(r17, r15, [r12, r13]);
            r18 = r15.mul;
            r17 = r15.sub;
            r13 = r15.ONE;
            r17 = Reflect.apply(r17, r15, [r19, r13]);
            r19 = r15.inv;
            r13 = H.globalValue("BigInt");
            r13 = Reflect.apply(r13, r5, [r8]);
            r13 = Reflect.apply(r19, r15, [r13]);
            r13 = Reflect.apply(r18, r15, [r17, r13]);
            r16 = Reflect.apply(r16, r5, [r8]);
            r5 = r0 < r8;
            r1 = 0;
            if (!r5) { block = 460; continue; }
          case 425:
            r17 = r11[3];
            r19 = r17.sub;
            r18 = r14[r1];
            r18 = Reflect.apply(r19, r17, [r12, r18]);
            r16[r1] = r18;
            r1 = r1 + r2;
            r15 = r17;
            if (r1 < r8) { block = 425; continue; }
          case 460:
            r12 = r15.invertBatch;
            r12 = Reflect.apply(r12, r15, [r16]);
            r5 = r0 < r8;
            r0 = 0;
            if (!r5) { block = 526; continue; }
          case 480:
            r17 = r11[3];
            r16 = r17.mul;
            r19 = r17.mul;
            r18 = r14[r0];
            r15 = r12[r0];
            r15 = Reflect.apply(r19, r17, [r18, r15]);
            r15 = Reflect.apply(r16, r17, [r13, r15]);
            r10[r0] = r15;
            r0 = r0 + r2;
            if (r0 < r8) { block = 480; continue; }
          case 526:
            return r10;
          case 528:
            r11 = r11[3];
            r11 = r11.ONE;
            r10[r3] = r11;
            return r10;
          case 544:
            r12 = H.globalValue("RangeError");
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "\": expected 0..4294967295, got ";
            r11 = "n";
            r10 = "wrong u32 integer \"";
            r23 = Reflect.apply(r14, r10, [r11, r13, r8]);
            r11 = void 0;
            r24 = r11;
            r10 = Reflect.construct(r12, [r23]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 601:
            r12 = H.globalValue("TypeError");
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r14 = "\": expected number, got type=";
            r13 = "n";
            r11 = "wrong u32 integer \"";
            r10 = typeof r8;
            r23 = Reflect.apply(r15, r11, [r13, r14, r10]);
            r11 = void 0;
            r24 = r11;
            r10 = Reflect.construct(r12, [r23]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 661:
            r11 = H.globalValue("RangeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected 0..4294967295, got ";
            r10 = "x";
            r9 = "wrong u32 integer \"";
            r23 = Reflect.apply(r13, r9, [r10, r12, r8]);
            r10 = void 0;
            r24 = r10;
            r9 = Reflect.construct(r11, [r23]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 718:
            r9 = globalThis;
            r10 = H.globalValue("TypeError");
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = "\": expected number, got type=";
            r11 = "x";
            r9 = "wrong u32 integer \"";
            r8 = typeof r8;
            r23 = Reflect.apply(r13, r9, [r11, r12, r8]);
            r9 = void 0;
            r24 = r9;
            r8 = Reflect.construct(r10, [r23]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F21580 · eval
  function make21580(env) {
    return H.capture(function fn21580(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[2];
            r4 = void 0;
            if (!(r7 === r4)) { block = 11; continue; }
            r7 = false;
          case 11:
            r11 = env;
            r6 = arg1;
            r12 = arg2;
            r8 = r11[7];
            r8 = Reflect.apply(r8, r4, [r6]);
            r9 = r11[8];
            r8 = r6.length;
            r3 = Reflect.apply(r9, r4, [r12, r8, r7]);
            r2 = -1;
            r10 = r7;
            if (!(r3 === r2)) { block = 193; continue; }
            r9 = H.thisArg(this);
            r8 = r9.basis;
            r7 = r6.length;
            r10 = Reflect.apply(r8, r9, [r12, r7, r10]);
            r7 = r11[3];
            r9 = r7.ZERO;
            r8 = r6.length;
            r0 = 0;
            r4 = r0 < r8;
            r2 = 1;
            r7 = r9;
            if (!r4) { block = 191; continue; }
          case 111:
            r15 = r11[3];
            r12 = r15.is0;
            r8 = r6[r0];
            r8 = Reflect.apply(r12, r15, [r8]);
            r1 = r0;
            r14 = r9;
            r12 = r14;
            if (r8) { block = 172; continue; }
            r13 = r15.add;
            r17 = r15.mul;
            r16 = r6[r1];
            r8 = r10[r1];
            r8 = Reflect.apply(r17, r15, [r16, r8]);
            r12 = Reflect.apply(r13, r15, [r14, r8]);
          case 172:
            r0 = r1 + r2;
            r8 = r6.length;
            r9 = r12;
            r7 = r9;
            if (r0 < r8) { block = 111; continue; }
          case 191:
            return r7;
          case 193:
            r6 = r6[r3];
            return r6;
        }
      }
    }, env);
  }

  // F21581 · vanishing
  function make21581(env) {
    return H.capture(function vanishing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r1 = arg1;
              r8 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = r11[6];
              r0 = "roots";
              r0 = Reflect.apply(r2, r8, [r0, r1]);
              r5 = r11[2];
              if (r5 === r8) { block = 46; continue; }
              r0 = r1.length;
              if (!(r0 === r5)) { block = 250; continue; }
            case 46:
              handler = -1;
              r4 = r11[4];
              r0 = r1.length;
              r6 = 1;
              r3 = r0 + r6;
              r2 = r11[3];
              r7 = r2;
              r0 = r2.ZERO;
              r0 = Reflect.apply(r4, r8, [r3, r0]);
              r2 = r2.ONE;
              r4 = 0;
              r0[r4] = r2;
              r2 = r1;
              r3 = H.begin(r2);
            case 99:
              handler = -1;
              r12 = r2;
              step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
              r12 = r3;
              if (r12 === r8) { block = 248; continue; }
              handler = 241;
              r13 = r11[3];
              r7 = r13;
              r12 = r13.neg;
              r10 = Reflect.apply(r12, r13, [r14]);
              r12 = r0.length;
              r12 = r12 - r6;
              r9 = r12;
              if (!(r4 < r12)) { block = 211; continue; }
            case 150:
              handler = 241;
              r12 = r9;
              r16 = r11[3];
              r7 = r16;
              r15 = r16.add;
              r17 = r16.mul;
              r14 = r0[r12];
              r13 = r10;
              r14 = Reflect.apply(r17, r16, [r14, r13]);
              r13 = r12 - r6;
              r13 = r0[r13];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r0[r12] = r13;
              r12 = H.dec(r12);
              r9 = r12;
              if (r4 < r12) { block = 150; continue; }
            case 211:
              handler = 241;
              r15 = r7;
              r14 = r15.mul;
              r13 = r0[0];
              r12 = r10;
              r12 = Reflect.apply(r14, r15, [r13, r12]);
              r0[r4] = r12;
              block = 99; continue;
            case 241:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 248:
              handler = -1;
              return r0;
            case 250:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r4 = r1.length;
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r1 = ", got ";
              r0 = "poly: expected fixed length ";
              r20 = Reflect.apply(r3, r0, [r5, r1, r4]);
              r1 = void 0;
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

  // F21582
  function make21582(env) {
    return H.capture(function fn21582(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = env;
            r19 = arg1;
            r22 = r19.length;
            r21 = r20[1];
            if (!(r22 === r21)) { block = 452; continue; }
            r21 = r20[3];
            if (!r21) { block = 50; continue; }
            r21 = r20[6];
            if (!r21) { block = 50; continue; }
            r21 = env.p;
            r21 = r21[4];
            r18 = void 0;
            r21 = Reflect.apply(r21, r18, [r19]);
          case 50:
            r18 = r20[7];
            r21 = r20[5];
            r17 = r18 - r21;
            r13 = 0;
            r7 = 1;
            r15 = r7;
            r16 = 0;
            if (!(r13 < r17)) { block = 422; continue; }
          case 79:
            r21 = r20[3];
            r12 = r15;
            r17 = r16;
            if (r21) { block = 102; continue; }
            r18 = r20[7];
            r22 = r18 - r17;
            block = 114; continue;
          case 102:
            r21 = r20[5];
            r10 = r17 + r7;
            r22 = r10 + r21;
          case 114:
            r14 = r7 << r22;
            r8 = r14 >> r7;
            r21 = r20[1];
            r9 = r21 >> r22;
            r18 = r13 < r21;
            r11 = 0;
            r10 = r12;
            r12 = r10;
            if (!r18) { block = 396; continue; }
          case 148:
            r6 = r11;
            r5 = r10;
            r2 = 0;
            if (!(r2 < r8)) { block = 374; continue; }
          case 163:
            r26 = r20[4];
            r3 = r2;
            if (r26) { block = 179; continue; }
            r0 = r3 * r9;
            block = 200; continue;
          case 179:
            r21 = r20[3];
            r1 = r5;
            if (!r21) { block = 197; continue; }
            r21 = r20[1];
            r1 = r21 - r5;
          case 197:
            r0 = r1;
          case 200:
            r4 = r6 + r3;
            r1 = r4 + r8;
            r21 = r20[2];
            r25 = r21[r0];
            r22 = r19[r1];
            r24 = r19[r4];
            r18 = r20[8];
            r23 = r20[0];
            if (r18) { block = 321; continue; }
            r21 = r23.add;
            if (r26) { block = 282; continue; }
            r26 = Reflect.apply(r21, r23, [r24, r22]);
            r19[r4] = r26;
            r27 = r23.mul;
            r26 = r23.sub;
            r26 = Reflect.apply(r26, r23, [r24, r22]);
            r26 = Reflect.apply(r27, r23, [r26, r25]);
            r19[r1] = r26;
            block = 363; continue;
          case 282:
            r21 = Reflect.apply(r21, r23, [r22, r24]);
            r19[r4] = r21;
            r26 = r23.mul;
            r21 = r23.sub;
            r21 = Reflect.apply(r21, r23, [r22, r24]);
            r21 = Reflect.apply(r26, r23, [r21, r25]);
            r19[r1] = r21;
            block = 363; continue;
          case 321:
            r21 = r23.mul;
            r22 = Reflect.apply(r21, r23, [r22, r25]);
            r21 = r23.add;
            r21 = Reflect.apply(r21, r23, [r24, r22]);
            r19[r4] = r21;
            r21 = r23.sub;
            r21 = Reflect.apply(r21, r23, [r24, r22]);
            r19[r1] = r21;
          case 363:
            r2 = r3 + r7;
            if (r2 < r8) { block = 163; continue; }
          case 374:
            r10 = r5 + r7;
            r11 = r6 + r14;
            r21 = r20[1];
            r12 = r10;
            if (r11 < r21) { block = 148; continue; }
          case 396:
            r16 = r17 + r7;
            r18 = r20[7];
            r21 = r20[5];
            r17 = r18 - r21;
            r15 = r12;
            if (r16 < r17) { block = 79; continue; }
          case 422:
            r21 = r20[3];
            if (r21) { block = 450; continue; }
            r20 = r20[6];
            if (!r20) { block = 450; continue; }
            r20 = env.p;
            r20 = r20[4];
            r18 = void 0;
            r20 = Reflect.apply(r20, r18, [r19]);
          case 450:
            return r19;
          case 452:
            r19 = globalThis;
            r21 = H.globalValue("Error");
            r20 = void 0;
            r29 = "FFT: wrong Polynomial length";
            r30 = r20;
            r19 = Reflect.construct(r21, [r29]);
            r19 = H.isObject(r19) ? r19 : r20;
            throw r19;
        }
      }
    }, env);
  }

  // F31193 · loop
  function make31193(env) {
    return H.capture(function loop(arg1) {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[4];
      value2(arg1);
      return value(arg1);
    }, env);
  }

  return make1155(void 0);
};
