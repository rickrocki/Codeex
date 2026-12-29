// Metro 1153 · SWUFpSqrtRatio
module.exports = function(H) {
  // F1154
  function make1154(env) {
    return H.capture(function module1153(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make8827(scope);
      const fn_expand_message_xmd = make8828(scope);
      scope[8] = fn_expand_message_xmd;
      const fn_expand_message_xof = make8829(scope);
      scope[9] = fn_expand_message_xof;
      const fn_hash_to_field = make8830(scope);
      scope[10] = fn_hash_to_field;
      const fn_SWUFpSqrtRatio = make8835(scope);
      scope[12] = fn_SWUFpSqrtRatio;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SWUFpSqrtRatio = fn_SWUFpSqrtRatio;
      exports._DST_scalar = void 0;
      exports._getAllowEmptyDST = make8833(scope);
      exports._getDST = make8832(scope);
      exports.createHasher = make8834(scope);
      exports.expand_message_xmd = fn_expand_message_xmd;
      exports.expand_message_xof = fn_expand_message_xof;
      exports.hash_to_field = fn_hash_to_field;
      exports.isogenyMap = make8831(scope);
      exports.mapToCurveSimpleSWU = make8836(scope);
      const global_BigInt = H.globalValue("BigInt");
      const value2 = global_BigInt(0);
      scope[2] = value2;
      const global_BigInt2 = H.globalValue("BigInt");
      const value3 = global_BigInt2(1);
      scope[3] = value3;
      const global_BigInt3 = H.globalValue("BigInt");
      const value4 = global_BigInt3(2);
      scope[4] = value4;
      const global_BigInt4 = H.globalValue("BigInt");
      const value5 = global_BigInt4(3);
      scope[5] = value5;
      const global_BigInt5 = H.globalValue("BigInt");
      const value6 = global_BigInt5(4);
      scope[6] = value6;
      exports._DST_scalar = "HashToScalar-";
      scope[11] = "HashToScalar-";
      return void 0;
    }, env);
  }

  // F8827 · i2osp
  function make8827(env) {
    return H.capture(function i2osp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r10 = arg1;
            r9 = arg2;
            r11 = r8[0];
            r8 = r8[1];
            r12 = r8[0];
            r7 = void 0;
            r12 = Reflect.apply(r11, r7, [r12]);
            r12 = r12.asafenumber;
            r12 = Reflect.apply(r12, r7, [r10]);
            r8 = r8[0];
            r8 = Reflect.apply(r11, r7, [r8]);
            r8 = r8.asafenumber;
            r8 = Reflect.apply(r8, r7, [r9]);
            r5 = 0;
            if (r9 < r5) { block = 243; continue; }
            r1 = 4;
            if (r9 > r1) { block = 243; continue; }
            if (r10 < r5) { block = 208; continue; }
            r3 = 8;
            r14 = r3 * r9;
            r15 = 2;
            r1 = r15 ** r14;
            r2 = 1;
            r1 = r1 - r2;
            if (r10 > r1) { block = 208; continue; }
            r8 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.from;
            r11 = {length: null};
            r11.length = r9;
            r12 = Reflect.apply(r12, r13, [r11]);
            r11 = r12.fill;
            r12 = Reflect.apply(r11, r12, [r5]);
            r0 = r9 - r2;
            r1 = 255;
            r11 = r10;
            if (!(r5 <= r0)) { block = 182; continue; }
          case 162:
            r4 = r11 & r1;
            r12[r0] = r4;
            r11 = r11 >>> r3;
            r0 = r0 - r2;
            if (r5 <= r0) { block = 162; continue; }
          case 182:
            r8 = H.globalValue("Uint8Array");
            r11 = void 0;
            r16 = r11;
            r15 = r12;
            r8 = Reflect.construct(r8, [r15]);
            r8 = H.isObject(r8) ? r8 : r11;
            return r8;
          case 208:
            r8 = globalThis;
            r11 = H.globalValue("Error");
            r8 = "invalid I2OSP input: ";
            r15 = r8 + r10;
            r10 = void 0;
            r16 = r10;
            r8 = Reflect.construct(r11, [r15]);
            r8 = H.isObject(r8) ? r8 : r10;
            throw r8;
          case 243:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r8 = "invalid I2OSP length: ";
            r15 = r8 + r9;
            r9 = void 0;
            r16 = r9;
            r8 = Reflect.construct(r10, [r15]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F8828 · expand_message_xmd
  function make8828(env) {
    return H.capture(function expand_message_xmd(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arguments[4];
            r6 = void 0;
            if (!(r8 === r6)) { block = 11; continue; }
            r8 = false;
          case 11:
            r17 = env;
            r22 = arg1;
            r11 = arg3;
            r16 = arg4;
            r10 = r17[0];
            r9 = r17[1];
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r12 = r12.abytes;
            r12 = Reflect.apply(r12, r6, [r22]);
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r13 = r12.anumber;
            r12 = "lenInBytes";
            r12 = Reflect.apply(r13, r6, [r11, r12]);
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r13 = r12.abool;
            r12 = "allowEmptyDST";
            r12 = Reflect.apply(r13, r6, [r8, r12]);
            if (!(typeof r16 === "function")) { block = 895; continue; }
            r14 = arg2;
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r15 = r12.asafenumber;
            r13 = r16.outputLen;
            r12 = "hash.outputLen";
            r12 = Reflect.apply(r15, r6, [r13, r12]);
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r15 = r12.asafenumber;
            r13 = r16.blockLen;
            r12 = "hash.blockLen";
            r12 = Reflect.apply(r15, r6, [r13, r12]);
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r12 = r12.isBytes;
            r12 = Reflect.apply(r12, r6, [r14]);
            if (r12) { block = 242; continue; }
            if (typeof r14 === "string") { block = 242; continue; }
            r12 = globalThis;
            r15 = H.globalValue("TypeError");
            r13 = void 0;
            r28 = "DST must be Uint8Array or ascii string";
            r29 = r13;
            r12 = Reflect.construct(r15, [r28]);
            r12 = H.isObject(r12) ? r12 : r13;
            throw r12;
          case 242:
            r13 = r14;
            if (!(typeof r13 === "string")) { block = 273; continue; }
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r12 = r12.asciiToBytes;
            r13 = Reflect.apply(r12, r6, [r14]);
          case 273:
            r12 = r13.length;
            r3 = 0;
            if (!(r12 === r3)) { block = 318; continue; }
            if (r8) { block = 318; continue; }
            r8 = globalThis;
            r14 = H.globalValue("Error");
            r12 = void 0;
            r28 = "DST must be non-empty";
            r29 = r12;
            r8 = Reflect.construct(r14, [r28]);
            r8 = H.isObject(r8) ? r8 : r12;
            throw r8;
          case 318:
            r8 = r13.length;
            r2 = 255;
            r19 = r13;
            if (!(r8 > r2)) { block = 385; continue; }
            r8 = r9[0];
            r8 = Reflect.apply(r10, r6, [r8]);
            r12 = r8.concatBytes;
            r8 = r9[0];
            r8 = Reflect.apply(r10, r6, [r8]);
            r14 = r8.asciiToBytes;
            r8 = "H2C-OVERSIZE-DST-";
            r8 = Reflect.apply(r14, r6, [r8]);
            r8 = Reflect.apply(r12, r6, [r8, r13]);
            r19 = Reflect.apply(r16, r6, [r8]);
          case 385:
            r12 = r16.outputLen;
            r13 = r16.blockLen;
            r8 = globalThis;
            r15 = H.globalValue("Math");
            r14 = r15.ceil;
            r12 = r11 / r12;
            r15 = Reflect.apply(r14, r15, [r12]);
            r1 = 65535;
            if (r11 > r1) { block = 866; continue; }
            if (r15 > r2) { block = 866; continue; }
            r12 = r9[0];
            r12 = Reflect.apply(r10, r6, [r12]);
            r14 = r12.concatBytes;
            r18 = r17[7];
            r12 = r19.length;
            r1 = 1;
            r12 = Reflect.apply(r18, r6, [r12, r1]);
            r14 = Reflect.apply(r14, r6, [r19, r12]);
            r12 = H.globalValue("Uint8Array");
            r23 = void 0;
            r29 = r23;
            r28 = r13;
            r13 = Reflect.construct(r12, [r28]);
            r2 = 2;
            r26 = Reflect.apply(r18, r6, [r11, r2]);
            r12 = H.globalValue("Array");
            r19 = void 0;
            r29 = r19;
            r28 = r15;
            r12 = Reflect.construct(r12, [r28]);
            r12 = H.isObject(r12) ? r12 : r19;
            r19 = r9[0];
            r19 = Reflect.apply(r10, r6, [r19]);
            r20 = r19.concatBytes;
            r25 = Reflect.apply(r18, r6, [r3, r1]);
            r28 = H.isObject(r13) ? r13 : r23;
            r29 = void 0;
            r27 = r22;
            r24 = r14;
            r13 = Reflect.apply(r20, r29, [r28, r27, r26, r25, r24]);
            r13 = Reflect.apply(r16, r6, [r13]);
            r19 = r9[0];
            r19 = Reflect.apply(r10, r6, [r19]);
            r19 = r19.concatBytes;
            r18 = Reflect.apply(r18, r6, [r1, r1]);
            r18 = Reflect.apply(r19, r6, [r13, r18, r14]);
            r18 = Reflect.apply(r16, r6, [r18]);
            r12[r3] = r18;
            r7 = r1 < r15;
            r2 = r1;
            if (!r7) { block = 810; continue; }
          case 624:
            r0 = r2 - r1;
            r20 = r12[r0];
            r21 = H.globalValue("Uint8Array");
            r28 = r13.length;
            r19 = void 0;
            r29 = r19;
            r18 = Reflect.construct(r21, [r28]);
            r18 = H.isObject(r18) ? r18 : r19;
            r19 = r13.length;
            r7 = r3 < r19;
            r4 = r2;
            r0 = 0;
            if (!r7) { block = 704; continue; }
          case 675:
            r21 = r13[r0];
            r19 = r20[r0];
            r19 = r21 ^ r19;
            r18[r0] = r19;
            r0 = r0 + r1;
            r19 = r13.length;
            if (r0 < r19) { block = 675; continue; }
          case 704:
            r22 = [];
            r22[0] = r18;
            r18 = r17[7];
            r0 = r4 + r1;
            r18 = Reflect.apply(r18, r6, [r0, r1]);
            r22[1] = r18;
            r22[2] = r14;
            r18 = r17[0];
            r19 = r17[1];
            r20 = r19[0];
            r20 = Reflect.apply(r18, r6, [r20]);
            r21 = r20.concatBytes;
            r20 = [];
            r28 = r20;
            r27 = r22;
            r26 = 0;
            r5 = H.append(r28, r27, r26);
            r28 = r21;
            r27 = r20;
            r26 = void 0;
            r20 = Reflect.apply(r28, r26, r27);
            r20 = Reflect.apply(r16, r6, [r20]);
            r12[r4] = r20;
            r9 = r19;
            r10 = r18;
            r2 = r0;
            if (r2 < r15) { block = 624; continue; }
          case 810:
            r9 = r9[0];
            r9 = Reflect.apply(r10, r6, [r9]);
            r10 = r9.concatBytes;
            r9 = [];
            r28 = r9;
            r27 = r12;
            r26 = 0;
            r2 = H.append(r28, r27, r26);
            r28 = r10;
            r27 = r9;
            r26 = void 0;
            r10 = Reflect.apply(r28, r26, r27);
            r9 = r10.slice;
            r9 = Reflect.apply(r9, r10, [r3, r11]);
            return r9;
          case 866:
            r10 = H.globalValue("RangeError");
            r9 = void 0;
            r28 = "expand_message_xmd: invalid lenInBytes";
            r29 = r9;
            r8 = Reflect.construct(r10, [r28]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 895:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r9 = void 0;
            r28 = "expand_message_xmd: expected hash function";
            r29 = r9;
            r8 = Reflect.construct(r10, [r28]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F8829 · expand_message_xof
  function make8829(env) {
    return H.capture(function expand_message_xof(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r5 = arguments[5];
      r3 = void 0;
      if (!(!(r5 === r3))) {
        r5 = false;
      }
      r8 = env;
      r10 = arg1;
      r6 = arg3;
      r15 = arg4;
      r11 = arg5;
      r14 = r8[0];
      r7 = r8[1];
      r9 = r7[0];
      r9 = Reflect.apply(r14, r3, [r9]);
      r9 = r9.abytes;
      r9 = Reflect.apply(r9, r3, [r10]);
      r9 = r7[0];
      r9 = Reflect.apply(r14, r3, [r9]);
      r12 = r9.anumber;
      r9 = "lenInBytes";
      r9 = Reflect.apply(r12, r3, [r6, r9]);
      r9 = r7[0];
      r9 = Reflect.apply(r14, r3, [r9]);
      r12 = r9.anumber;
      r9 = "k";
      r9 = Reflect.apply(r12, r3, [r15, r9]);
      r9 = r7[0];
      r9 = Reflect.apply(r14, r3, [r9]);
      r12 = r9.abool;
      r9 = "allowEmptyDST";
      r9 = Reflect.apply(r12, r3, [r5, r9]);
      if (!(!(typeof r11 === "function"))) {
        r9 = r11.create;
        if (!(!(typeof r9 === "function"))) {
          r13 = arg2;
          r9 = r7[0];
          r9 = Reflect.apply(r14, r3, [r9]);
          r9 = r9.isBytes;
          r9 = Reflect.apply(r9, r3, [r13]);
          if (!(r9)) {
            if (!(typeof r13 === "string")) {
              r9 = globalThis;
              r16 = H.globalValue("TypeError");
              r12 = void 0;
              r18 = "DST must be Uint8Array or ascii string";
              r19 = r12;
              r9 = Reflect.construct(r16, [r18]);
              r9 = H.isObject(r9) ? r9 : r12;
              throw r9;
            }
          }
          r12 = r13;
          if (!(!(typeof r12 === "string"))) {
            r9 = r7[0];
            r9 = Reflect.apply(r14, r3, [r9]);
            r9 = r9.asciiToBytes;
            r12 = Reflect.apply(r9, r3, [r13]);
          }
          r9 = r12.length;
          r0 = 0;
          if (!(!(r9 === r0))) {
            if (!(r5)) {
              r5 = globalThis;
              r13 = H.globalValue("Error");
              r9 = void 0;
              r18 = "DST must be non-empty";
              r19 = r9;
              r5 = Reflect.construct(r13, [r18]);
              r5 = H.isObject(r5) ? r5 : r9;
              throw r5;
            }
          }
          r0 = 65535;
          if (!(r6 > r0)) {
            r9 = r12.length;
            r0 = 255;
            r5 = r12;
            if (!(!(r9 > r0))) {
              r9 = globalThis;
              r13 = H.globalValue("Math");
              r9 = r13.ceil;
              r1 = 2;
              r2 = r1 * r15;
              r1 = 8;
              r1 = r2 / r1;
              r15 = Reflect.apply(r9, r13, [r1]);
              r13 = r11.create;
              r9 = {dkLen: null};
              r9.dkLen = r15;
              r13 = Reflect.apply(r13, r11, [r9]);
              r9 = r13.update;
              r7 = r7[0];
              r7 = Reflect.apply(r14, r3, [r7]);
              r14 = r7.asciiToBytes;
              r7 = "H2C-OVERSIZE-DST-";
              r7 = Reflect.apply(r14, r3, [r7]);
              r9 = Reflect.apply(r9, r13, [r7]);
              r7 = r9.update;
              r9 = Reflect.apply(r7, r9, [r12]);
              r7 = r9.digest;
              r5 = Reflect.apply(r7, r9, []);
            }
            r7 = r5.length;
            if (!(r7 > r0)) {
              r9 = r11.create;
              r7 = {dkLen: null};
              r7.dkLen = r6;
              r9 = Reflect.apply(r9, r11, [r7]);
              r7 = r9.update;
              r9 = Reflect.apply(r7, r9, [r10]);
              r7 = r9.update;
              r8 = r8[7];
              r0 = 2;
              r6 = Reflect.apply(r8, r3, [r6, r0]);
              r7 = Reflect.apply(r7, r9, [r6]);
              r6 = r7.update;
              r7 = Reflect.apply(r6, r7, [r5]);
              r6 = r7.update;
              r5 = r5.length;
              r0 = 1;
              r5 = Reflect.apply(r8, r3, [r5, r0]);
              r6 = Reflect.apply(r6, r7, [r5]);
              r5 = r6.digest;
              r5 = Reflect.apply(r5, r6, []);
              return r5;
            }
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r18 = "expand_message_xof: invalid DST";
            r19 = r6;
            r5 = Reflect.construct(r7, [r18]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          }
          r5 = globalThis;
          r7 = H.globalValue("RangeError");
          r6 = void 0;
          r18 = "expand_message_xof: invalid lenInBytes";
          r19 = r6;
          r5 = Reflect.construct(r7, [r18]);
          r5 = H.isObject(r5) ? r5 : r6;
          throw r5;
        }
        r5 = globalThis;
        r7 = H.globalValue("Error");
        r6 = void 0;
        r18 = "expand_message_xof: expected XOF create";
        r19 = r6;
        r5 = Reflect.construct(r7, [r18]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r5 = globalThis;
      r7 = H.globalValue("Error");
      r6 = void 0;
      r18 = "expand_message_xof: expected XOF function";
      r19 = r6;
      r5 = Reflect.construct(r7, [r18]);
      r5 = H.isObject(r5) ? r5 : r6;
      throw r5;
    }, env);
  }

  // F8830 · hash_to_field
  function make8830(env) {
    return H.capture(function hash_to_field(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r20 = arg1;
            r14 = arg2;
            r23 = arg3;
            r10 = r15[0];
            r8 = r15[1];
            r9 = r8[0];
            r6 = void 0;
            r9 = Reflect.apply(r10, r6, [r9]);
            r12 = r9.validateObject;
            r11 = {allowEmptyDST: "boolean"};
            r9 = {p: "bigint", m: "number", k: "number", hash: "function"};
            r9 = Reflect.apply(r12, r6, [r23, r9, r11]);
            r9 = r8[0];
            r9 = Reflect.apply(r10, r6, [r9]);
            r11 = r9._getOwnOption;
            r9 = "p";
            r13 = Reflect.apply(r11, r6, [r23, r9]);
            r9 = r8[0];
            r9 = Reflect.apply(r10, r6, [r9]);
            r11 = r9._getOwnOption;
            r9 = "k";
            r21 = Reflect.apply(r11, r6, [r23, r9]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r11 = r11._getOwnOption;
            r16 = "m";
            r12 = Reflect.apply(r11, r6, [r23, r16]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r17 = r11._getOwnOption;
            r11 = "hash";
            r19 = Reflect.apply(r17, r6, [r23, r11]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r17 = r11._getOwnOption;
            r11 = "expand";
            r22 = Reflect.apply(r17, r6, [r23, r11]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r17 = r11._getOwnOption;
            r11 = "DST";
            r18 = Reflect.apply(r17, r6, [r23, r11]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r17 = r11._getOwnOption;
            r11 = "allowEmptyDST";
            r17 = Reflect.apply(r17, r6, [r23, r11]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r24 = r11.asafenumber;
            r23 = r19.outputLen;
            r11 = "valid hash";
            r11 = Reflect.apply(r24, r6, [r23, r11]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r11 = r11.abytes;
            r11 = Reflect.apply(r11, r6, [r20]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r23 = r11.anumber;
            r11 = "count";
            r11 = Reflect.apply(r23, r6, [r14, r11]);
            r11 = r8[0];
            r11 = Reflect.apply(r10, r6, [r11]);
            r11 = r11.anumber;
            r11 = Reflect.apply(r11, r6, [r12, r16]);
            r8 = r8[0];
            r8 = Reflect.apply(r10, r6, [r8]);
            r8 = r8.anumber;
            r8 = Reflect.apply(r8, r6, [r21, r9]);
            r8 = globalThis;
            r9 = H.globalValue("BigInt");
            r3 = 1;
            r9 = Reflect.apply(r9, r6, [r3]);
            if (r13 <= r9) { block = 805; continue; }
            if (r14 < r3) { block = 776; continue; }
            if (r12 < r3) { block = 747; continue; }
            r9 = r13.toString;
            r4 = 2;
            r9 = Reflect.apply(r9, r13, [r4]);
            r11 = r9.length;
            r10 = H.globalValue("Math");
            r9 = r10.ceil;
            r11 = r11 + r21;
            r4 = 8;
            r4 = r11 / r4;
            r11 = Reflect.apply(r9, r10, [r4]);
            r9 = r14 * r12;
            r16 = r9 * r11;
            r9 = "xmd";
            if (r22 === r9) { block = 542; continue; }
            r9 = "xof";
            if (r22 === r9) { block = 512; continue; }
            r9 = "_internal_pass";
            r10 = r20;
            if (r22 === r9) { block = 567; continue; }
            r23 = H.globalValue("Error");
            r22 = void 0;
            r30 = "expand must be \"xmd\" or \"xof\"";
            r31 = r22;
            r9 = Reflect.construct(r23, [r30]);
            r9 = H.isObject(r9) ? r9 : r22;
            throw r9;
          case 512:
            r9 = r15[9];
            r31 = void 0;
            r30 = r20;
            r29 = r18;
            r28 = r16;
            r27 = r21;
            r26 = r19;
            r25 = r17;
            r10 = Reflect.apply(r9, r31, [r30, r29, r28, r27, r26, r25]);
            block = 567; continue;
          case 542:
            r9 = r15[8];
            r31 = void 0;
            r30 = r20;
            r29 = r18;
            r28 = r16;
            r27 = r19;
            r26 = r17;
            r10 = Reflect.apply(r9, r31, [r30, r29, r28, r27, r26]);
          case 567:
            r9 = H.globalValue("Array");
            r16 = void 0;
            r31 = r16;
            r30 = r14;
            r9 = Reflect.construct(r9, [r30]);
            r9 = H.isObject(r9) ? r9 : r16;
            r5 = 0;
            r7 = r5 < r14;
            r4 = 0;
            if (!r7) { block = 745; continue; }
          case 605:
            r16 = H.globalValue("Array");
            r17 = void 0;
            r31 = r17;
            r30 = r12;
            r16 = Reflect.construct(r16, [r30]);
            r16 = H.isObject(r16) ? r16 : r17;
            r7 = r5 < r12;
            r2 = r4;
            r1 = 0;
            if (!r7) { block = 730; continue; }
          case 641:
            r0 = r2 * r12;
            r0 = r1 + r0;
            r0 = r11 * r0;
            r18 = r10.subarray;
            r17 = r0 + r11;
            r20 = Reflect.apply(r18, r10, [r0, r17]);
            r19 = r15[0];
            r17 = r15[1];
            r18 = r17[1];
            r18 = Reflect.apply(r19, r6, [r18]);
            r18 = r18.mod;
            r17 = r17[2];
            r19 = Reflect.apply(r19, r6, [r17]);
            r17 = r19.bytesToNumberBE;
            r17 = Reflect.apply(r17, r19, [r20]);
            r17 = Reflect.apply(r18, r6, [r17, r13]);
            r16[r1] = r17;
            r1 = r1 + r3;
            if (r1 < r12) { block = 641; continue; }
          case 730:
            r9[r2] = r16;
            r4 = r2 + r3;
            if (r4 < r14) { block = 605; continue; }
          case 745:
            return r9;
          case 747:
            r11 = H.globalValue("RangeError");
            r10 = void 0;
            r30 = "hash_to_field: expected m >= 1";
            r31 = r10;
            r9 = Reflect.construct(r11, [r30]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 776:
            r11 = H.globalValue("RangeError");
            r10 = void 0;
            r30 = "hash_to_field: expected count >= 1";
            r31 = r10;
            r9 = Reflect.construct(r11, [r30]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 805:
            r10 = H.globalValue("Error");
            r9 = void 0;
            r30 = "hash_to_field: expected valid field characteristic";
            r31 = r9;
            r8 = Reflect.construct(r10, [r30]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F8831 · isogenyMap
  function make8831(env) {
    return H.capture(function isogenyMap(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_validateField = value4.validateField;
      get_validateField(arg1);
      const value5 = value2[0];
      const value6 = value(value5);
      const get_aarray = value6.aarray;
      get_aarray(arg2, "map");
      const get_map = arg2.map;
      const value7 = make21536(env);
      const value8 = Reflect.apply(get_map, arg2, [value7]);
      scope[1] = value8;
      return make21537(scope);
    }, env);
  }

  // F8832 · _getDST
  function make8832(env) {
    return H.capture(function _getDST(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r4 = arg2;
      r0 = void 0;
      if (!(r4 === r0)) {
        r2 = env;
        r3 = r2[0];
        r2 = r2[1];
        r5 = r2[0];
        r5 = Reflect.apply(r3, r0, [r5]);
        r6 = r5.aobject;
        r5 = "options";
        r5 = Reflect.apply(r6, r0, [r4, r5]);
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2._getOwnOption;
        r2 = "DST";
        r2 = Reflect.apply(r3, r0, [r4, r2]);
        if (!(!(r2 === r0))) {
          r2 = r1;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F8833 · _getAllowEmptyDST
  function make8833(env) {
    return H.capture(function _getAllowEmptyDST(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = void 0;
      r1 = void 0;
      if (!(r4 === r1)) {
        r2 = env;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2._getOwnOption;
        r2 = "allowEmptyDST";
        r1 = Reflect.apply(r3, r0, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F8834 · createHasher
  function make8834(env) {
    return H.capture(function createHasher(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r5 = arg1;
      r4[0] = r5;
      r1 = arg2;
      r4[1] = r1;
      r2 = make21538(r4);
      r4[6] = r2;
      r2 = make21539(r4);
      r4[7] = r2;
      if (!(!(typeof r1 === "function"))) {
        r1 = env;
        r3 = arg3;
        r6 = r1[0];
        r2 = r1[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r7 = r2.validateObject;
        r6 = {allowEmptyDST: "boolean"};
        r2 = {};
        r2 = Reflect.apply(r7, r0, [r3, r2, r6]);
        r2 = make21540(r1);
        r4[2] = r2;
        r2 = make21541(r4);
        r4[3] = r2;
        r2 = Reflect.apply(r2, r0, [r3]);
        r4[4] = r2;
        r1 = make21542(r1);
        r4[5] = r1;
        r1 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.freeze;
        r1 = {};
        r7 = "defaults";
        r6 = make21543(r4);
        H.accessors(r1, r7, r6, r0, true);
        H.own(r1, "Point", r5);
        r5 = make21544(r4);
        H.own(r1, "hashToCurve", r5);
        r5 = make21545(r4);
        H.own(r1, "encodeToCurve", r5);
        r5 = make21546(r4);
        H.own(r1, "mapToCurve", r5);
        r4 = make21547(r4);
        H.own(r1, "hashToScalar", r4);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r10 = "mapToCurve() must be defined";
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8835 · SWUFpSqrtRatio
  function make8835(env) {
    return H.capture(function SWUFpSqrtRatio(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r2 = H.scope(env);
            r3 = r7[0];
            r1 = r7[1];
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r3 = r1.validateField;
            r1 = arg1;
            r5 = Reflect.apply(r3, r0, [r1]);
            r2[0] = r5;
            r1 = r5.ORDER;
            r10 = r7[2];
            r8 = r7[3];
            r11 = r1 - r8;
            r4 = r7[4];
            r6 = r11 % r4;
            r3 = r10;
            if (!(r6 === r3)) { block = 116; continue; }
          case 76:
            r13 = r7[3];
            r10 = r10 + r13;
            r12 = r7[4];
            r15 = r11 / r12;
            r9 = r15 % r12;
            r6 = r7[2];
            r11 = r15;
            r3 = r10;
            r8 = r13;
            r4 = r12;
            if (r9 === r6) { block = 76; continue; }
          case 116:
            r6 = arg2;
            r2[1] = r3;
            r3 = r3 - r8;
            r3 = r3 - r8;
            r3 = r4 << r3;
            r9 = r3 * r4;
            r1 = r1 - r8;
            r1 = r1 / r9;
            r10 = r1 - r8;
            r10 = r10 / r4;
            r2[2] = r10;
            r9 = r9 - r8;
            r2[3] = r9;
            r2[4] = r3;
            r3 = r5.pow;
            r3 = Reflect.apply(r3, r5, [r6, r1]);
            r2[5] = r3;
            r3 = r5.pow;
            r1 = r1 + r8;
            r1 = r1 / r4;
            r1 = Reflect.apply(r3, r5, [r6, r1]);
            r2[6] = r1;
            r1 = make21548(r2);
            r3 = r5.ORDER;
            r4 = r7[6];
            r3 = r3 % r4;
            r7 = r7[5];
            if (!(r3 === r7)) { block = 287; continue; }
            r3 = r5.ORDER;
            r3 = r3 - r7;
            r3 = r3 / r4;
            r2[7] = r3;
            r4 = r5.sqrt;
            r3 = r5.neg;
            r3 = Reflect.apply(r3, r5, [r6]);
            r3 = Reflect.apply(r4, r5, [r3]);
            r2[8] = r3;
            r1 = make21549(r2);
          case 287:
            return r1;
        }
      }
    }, env);
  }

  // F8836 · mapToCurveSimpleSWU
  function make8836(env) {
    return H.capture(function mapToCurveSimpleSWU(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = H.scope(env);
            r8 = arg2;
            r7 = r3[0];
            r5 = r3[1];
            r2 = r5[1];
            r0 = void 0;
            r2 = Reflect.apply(r7, r0, [r2]);
            r4 = r2.validateField;
            r2 = arg1;
            r2 = Reflect.apply(r4, r0, [r2]);
            r1[0] = r2;
            r4 = r5[0];
            r4 = Reflect.apply(r7, r0, [r4]);
            r10 = r4.validateObject;
            r14 = "opts";
            r15 = {};
            r16 = {};
            r18 = void 0;
            r17 = r8;
            r4 = Reflect.apply(r10, r18, [r17, r16, r15, r14]);
            r4 = r5[0];
            r4 = Reflect.apply(r7, r0, [r4]);
            r6 = r4._getOwnOption;
            r4 = "A";
            r13 = Reflect.apply(r6, r0, [r8, r4]);
            r1[1] = r13;
            r4 = r5[0];
            r4 = Reflect.apply(r7, r0, [r4]);
            r6 = r4._getOwnOption;
            r4 = "B";
            r9 = Reflect.apply(r6, r0, [r8, r4]);
            r1[2] = r9;
            r4 = r5[0];
            r4 = Reflect.apply(r7, r0, [r4]);
            r6 = r4._getOwnOption;
            r4 = "Z";
            r4 = Reflect.apply(r6, r0, [r8, r4]);
            r1[3] = r4;
            r6 = r2.isValidNot0;
            r6 = Reflect.apply(r6, r2, [r13]);
            if (!r6) { block = 207; continue; }
            r6 = r2.isValidNot0;
            r6 = Reflect.apply(r6, r2, [r9]);
            if (!r6) { block = 207; continue; }
            r6 = r2.isValid;
            r6 = Reflect.apply(r6, r2, [r4]);
            if (r6) { block = 238; continue; }
          case 207:
            r6 = globalThis;
            r10 = H.globalValue("Error");
            r8 = void 0;
            r17 = "mapToCurveSimpleSWU: invalid opts";
            r18 = r8;
            r6 = Reflect.construct(r10, [r17]);
            r6 = H.isObject(r6) ? r6 : r8;
            throw r6;
          case 238:
            r8 = r2.eql;
            r10 = r2.neg;
            r6 = r2.ONE;
            r6 = Reflect.apply(r10, r2, [r6]);
            r6 = Reflect.apply(r8, r2, [r4, r6]);
            if (r6) { block = 559; continue; }
            r6 = r5[1];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.FpIsSquare;
            r6 = Reflect.apply(r6, r0, [r2, r4]);
            if (r6) { block = 559; continue; }
            r6 = r2._invCT;
            r1[4] = r6;
            if (r6 === r0) { block = 324; continue; }
            if (!(typeof r6 === "function")) { block = 528; continue; }
          case 324:
            r8 = r2.mul;
            r10 = r2.inv;
            r6 = r2.mul;
            r6 = Reflect.apply(r6, r2, [r4, r13]);
            r6 = Reflect.apply(r10, r2, [r6]);
            r12 = Reflect.apply(r8, r2, [r9, r6]);
            r8 = r2.add;
            r11 = r2.add;
            r10 = r2.mul;
            r6 = r2.sqr;
            r6 = Reflect.apply(r6, r2, [r12]);
            r10 = Reflect.apply(r10, r2, [r6, r12]);
            r6 = r2.mul;
            r6 = Reflect.apply(r6, r2, [r13, r12]);
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r6 = Reflect.apply(r8, r2, [r6, r9]);
            r5 = r5[1];
            r5 = Reflect.apply(r7, r0, [r5]);
            r5 = r5.FpIsSquare;
            r5 = Reflect.apply(r5, r0, [r2, r6]);
            if (r5) { block = 467; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r17 = "mapToCurveSimpleSWU: invalid opts";
            r18 = r6;
            r5 = Reflect.construct(r7, [r17]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 467:
            r3 = r3[12];
            r3 = Reflect.apply(r3, r0, [r2, r4]);
            r1[5] = r3;
            r2 = r2.isOdd;
            if (r2) { block = 521; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r17 = "Field does not have .isOdd()";
            r18 = r3;
            r2 = Reflect.construct(r4, [r17]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 521:
            r1 = make21550(r1);
            return r1;
          case 528:
            r1 = globalThis;
            r3 = H.globalValue("TypeError");
            r2 = void 0;
            r17 = "mapToCurveSimpleSWU: invalid field _invCT";
            r18 = r2;
            r1 = Reflect.construct(r3, [r17]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
          case 559:
            r1 = globalThis;
            r3 = H.globalValue("Error");
            r2 = void 0;
            r17 = "mapToCurveSimpleSWU: invalid opts";
            r18 = r2;
            r1 = Reflect.construct(r3, [r17]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F21536
  function make21536(env) {
    return H.capture(function fn21536(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.aarray;
      r5 = "map[";
      r2 = arg2;
      r5 = r5 + r2;
      r2 = "]";
      r2 = r5 + r2;
      r2 = Reflect.apply(r3, r1, [r4, r2]);
      r2 = r4.length;
      r0 = 1;
      if (!(r2 < r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.from;
        r3 = Reflect.apply(r2, r3, [r4]);
        r2 = r3.reverse;
        r2 = Reflect.apply(r2, r3, []);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r7 = "isogenyMap: expected non-empty coefficients";
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21537
  function make21537(env) {
    return H.capture(function fn21537(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r4 = env;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      r7 = r4[1];
      r6 = r7.map;
      r5 = make31192(r3);
      r7 = Reflect.apply(r6, r7, [r5]);
      r6 = r7;
      r5 = H.begin(r6);
      r7 = r6;
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r1 = void 0;
      r0 = r8 === r1;
      r11 = void 0;
      if (!(r0)) {
        r11 = r7;
      }
      r9 = void 0;
      if (!(r0)) {
        r7 = r6;
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r2 = r8 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r7;
          r0 = r2;
        }
      }
      r10 = void 0;
      if (!(r0)) {
        r7 = r6;
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r2 = r8 === r1;
        r10 = void 0;
        r0 = r2;
        if (!(r2)) {
          r10 = r7;
          r0 = r2;
        }
      }
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r7 = r5;
        r2 = r7 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r5, false);
      }
      r5 = r4[0];
      r4 = r5.is0;
      r7 = Reflect.apply(r4, r5, [r9]);
      if (!(r7)) {
        r4 = r5.is0;
        r7 = Reflect.apply(r4, r5, [r8]);
      }
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[1];
      r4 = Reflect.apply(r6, r1, [r4]);
      r6 = r4.FpInvertBatch;
      r4 = [];
      r4[0] = r9;
      r4[1] = r8;
      r0 = true;
      r6 = Reflect.apply(r6, r1, [r5, r4, r0]);
      r8 = r6;
      r4 = H.begin(r8);
      r6 = r8;
      step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
      r6 = r4;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r12 = r4;
        r2 = r12 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r8;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r8 = arg2;
      r4 = r5.mul;
      r6 = Reflect.apply(r4, r5, [r11, r6]);
      r3[0] = r6;
      r4 = r5.mul;
      r3 = r5.mul;
      r3 = Reflect.apply(r3, r5, [r10, r9]);
      r3 = Reflect.apply(r4, r5, [r8, r3]);
      r4 = {x: null, y: null};
      if (!(r7)) {
        r4.x = r6;
        r4.y = r3;
        r3 = r4;
      } else {
        r6 = r5.ZERO;
        r4.x = r6;
        r5 = r5.ZERO;
        r4.y = r5;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F21538 · map
  function make21538(env) {
    return H.capture(function map(arg1) {
      const value = env[0];
      const get_fromAffine = value.fromAffine;
      const value2 = env[1];
      const value3 = value2(arg1);
      return Reflect.apply(get_fromAffine, value, [value3]);
    }, env);
  }

  // F21539 · clear
  function make21539(env) {
    return H.capture(function clear(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = r1.clearCofactor;
      r1 = Reflect.apply(r0, r1, []);
      r3 = r1.equals;
      r0 = env;
      r0 = r0[0];
      r2 = r0.ZERO;
      r2 = Reflect.apply(r3, r1, [r2]);
      if (!(r2)) {
        r2 = r1.assertValidity;
        r2 = Reflect.apply(r2, r1, []);
        return r1;
      }
      r0 = r0.ZERO;
      return r0;
    }, env);
  }

  // F21540 · copyDST
  function make21540(env) {
    return H.capture(function copyDST(arg1) {
    }, env);
  }

  // F21541 · snapshot
  function make21541(env) {
    return H.capture(function snapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.freeze;
      r1 = {};
      r12 = r1;
      r11 = r9;
      r4 = H.spread(r12, r11);
      r4 = env;
      r5 = r4[2];
      r4 = env.p;
      r7 = r4[0];
      r4 = r4[1];
      r6 = r4[0];
      r0 = void 0;
      r6 = Reflect.apply(r7, r0, [r6]);
      r8 = r6._getOwnOption;
      r6 = "DST";
      r10 = Reflect.apply(r8, r0, [r9, r6]);
      if (!(typeof r5 === "function")) {
        r12 = "Trying to call a non-function";
        r6 = H.invalid(r12);
      }
      r6 = r4[0];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.isBytes;
      r8 = Reflect.apply(r6, r0, [r10]);
      r6 = r10;
      if (r8) {
        r8 = r4[0];
        r8 = Reflect.apply(r7, r0, [r8]);
        r8 = r8.copyBytes;
        r6 = Reflect.apply(r8, r0, [r10]);
      }
      H.own(r1, "DST", r6);
      r6 = r4[0];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6._getOwnOption;
      r8 = "encodeDST";
      r6 = Reflect.apply(r6, r0, [r9, r8]);
      if (!(r6 === r0)) {
        r6 = r4[0];
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6._getOwnOption;
        r6 = Reflect.apply(r6, r0, [r9, r8]);
        if (!(typeof r5 === "function")) {
          r12 = "Trying to call a non-function";
          r5 = H.invalid(r12);
        }
        r5 = r4[0];
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.isBytes;
        r8 = Reflect.apply(r5, r0, [r6]);
        r5 = r6;
        if (r8) {
          r4 = r4[0];
          r4 = Reflect.apply(r7, r0, [r4]);
          r4 = r4.copyBytes;
          r5 = Reflect.apply(r4, r0, [r6]);
        }
        r4 = {encodeDST: null};
        r4.encodeDST = r5;
      } else {
        r4 = {};
      }
      r12 = r1;
      r11 = r4;
      r4 = H.spread(r12, r11);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21542 · dstOverride
  function make21542(env) {
    return H.capture(function dstOverride(arg1, arg2) {
    }, env);
  }

  // F21543 · get defaults
  function make21543(env) {
    return H.capture(function fn21543() {
      const value = env[3];
      const value2 = env[4];
      return value(value2);
    }, env);
  }

  // F21544 · hashToCurve
  function make21544(env) {
    return H.capture(function hashToCurve(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = env;
      r5 = {};
      r4 = r7[4];
      r15 = r5;
      r14 = r4;
      r3 = H.spread(r15, r14);
      r3 = r7[5];
      r8 = r4.DST;
      if (!(typeof r3 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r10 = arg2;
      r3 = env.p;
      r1 = void 0;
      r2 = r10 === r1;
      r4 = r8;
      if (!(r2)) {
        r9 = r3[0];
        r6 = r3[1];
        r11 = r6[0];
        r11 = Reflect.apply(r9, r1, [r11]);
        r12 = r11.aobject;
        r11 = "options";
        r11 = Reflect.apply(r12, r1, [r10, r11]);
        r6 = r6[0];
        r6 = Reflect.apply(r9, r1, [r6]);
        r9 = r6._getOwnOption;
        r6 = "DST";
        r6 = Reflect.apply(r9, r1, [r10, r6]);
        if (!(!(r6 === r1))) {
          r6 = r8;
        }
        r4 = r6;
      }
      r9 = void 0;
      if (!(r2)) {
        r8 = r3[0];
        r6 = r3[1];
        r6 = r6[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r8 = r6._getOwnOption;
        r6 = "allowEmptyDST";
        r9 = Reflect.apply(r8, r1, [r10, r6]);
      }
      r6 = {DST: null};
      r6.DST = r4;
      r8 = r9 !== r1;
      if (r8) {
        r4 = {allowEmptyDST: null};
        r4.allowEmptyDST = r9;
        r8 = r4;
      }
      r4 = arg1;
      r15 = r6;
      r14 = r8;
      r8 = H.spread(r15, r14);
      r15 = r5;
      r14 = r6;
      r6 = H.spread(r15, r14);
      r3 = r3[10];
      r0 = 2;
      r3 = Reflect.apply(r3, r1, [r4, r0, r5]);
      r5 = r3[0];
      r4 = r7[0];
      r6 = r4.fromAffine;
      r7 = r7[1];
      r5 = Reflect.apply(r7, r1, [r5]);
      r6 = Reflect.apply(r6, r4, [r5]);
      r3 = r3[1];
      r5 = r4.fromAffine;
      r3 = Reflect.apply(r7, r1, [r3]);
      r5 = Reflect.apply(r5, r4, [r3]);
      r3 = r6.add;
      r5 = Reflect.apply(r3, r6, [r5]);
      r3 = r5.clearCofactor;
      r3 = Reflect.apply(r3, r5, []);
      r6 = r3.equals;
      r5 = r4.ZERO;
      r5 = Reflect.apply(r6, r3, [r5]);
      if (!(r5)) {
        r5 = r3.assertValidity;
        r5 = Reflect.apply(r5, r3, []);
      } else {
        r3 = r4.ZERO;
      }
      return r3;
    }, env);
  }

  // F21545 · encodeToCurve
  function make21545(env) {
    return H.capture(function encodeToCurve(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = env.p;
      r8 = r4[0];
      r7 = r4[1];
      r5 = r7[0];
      r1 = void 0;
      r5 = Reflect.apply(r8, r1, [r5]);
      r6 = r5._getOwnOption;
      r9 = r3[4];
      r5 = "encodeDST";
      r11 = Reflect.apply(r6, r1, [r9, r5]);
      r6 = {};
      r15 = r6;
      r14 = r9;
      r5 = H.spread(r15, r14);
      r5 = r3[5];
      if (!(!(r11 === r1))) {
        r11 = r9.DST;
      }
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r5 = H.invalid(r15);
      }
      r10 = arg2;
      r2 = r10 === r1;
      r5 = r11;
      if (!(r2)) {
        r9 = r7[0];
        r9 = Reflect.apply(r8, r1, [r9]);
        r12 = r9.aobject;
        r9 = "options";
        r9 = Reflect.apply(r12, r1, [r10, r9]);
        r9 = r7[0];
        r9 = Reflect.apply(r8, r1, [r9]);
        r12 = r9._getOwnOption;
        r9 = "DST";
        r9 = Reflect.apply(r12, r1, [r10, r9]);
        if (!(!(r9 === r1))) {
          r9 = r11;
        }
        r5 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        r7 = r7[0];
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = r7._getOwnOption;
        r7 = "allowEmptyDST";
        r9 = Reflect.apply(r8, r1, [r10, r7]);
      }
      r7 = {DST: null};
      r7.DST = r5;
      r8 = r9 !== r1;
      if (r8) {
        r5 = {allowEmptyDST: null};
        r5.allowEmptyDST = r9;
        r8 = r5;
      }
      r5 = arg1;
      r15 = r7;
      r14 = r8;
      r8 = H.spread(r15, r14);
      r15 = r6;
      r14 = r7;
      r7 = H.spread(r15, r14);
      r4 = r4[10];
      r0 = 1;
      r4 = Reflect.apply(r4, r1, [r5, r0, r6]);
      r6 = r4[0];
      r4 = r3[0];
      r5 = r4.fromAffine;
      r3 = r3[1];
      r3 = Reflect.apply(r3, r1, [r6]);
      r5 = Reflect.apply(r5, r4, [r3]);
      r3 = r5.clearCofactor;
      r3 = Reflect.apply(r3, r5, []);
      r6 = r3.equals;
      r5 = r4.ZERO;
      r5 = Reflect.apply(r6, r3, [r5]);
      if (!(r5)) {
        r5 = r3.assertValidity;
        r5 = Reflect.apply(r5, r3, []);
      } else {
        r3 = r4.ZERO;
      }
      return r3;
    }, env);
  }

  // F21546 · mapToCurve
  function make21546(env) {
    return H.capture(function mapToCurve(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r2 = r0[4];
              r6 = r2.m;
              r2 = 1;
              if (r6 === r2) { block = 225; continue; }
              r2 = globalThis;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r3 = Reflect.apply(r3, r4, [r1]);
              if (r3) { block = 76; continue; }
              r5 = H.globalValue("Error");
              r4 = void 0;
              r10 = "expected array of bigints";
              r11 = r4;
              r3 = Reflect.construct(r5, [r10]);
              r3 = H.isObject(r3) ? r3 : r4;
              throw r3;
            case 76:
              handler = -1;
              r3 = r1.length;
              if (!(r3 === r6)) { block = 173; continue; }
              r3 = r1;
              r4 = H.begin(r3);
              r5 = void 0;
            case 93:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
              r8 = r4;
              if (r8 === r5) { block = 153; continue; }
              handler = 146;
              if (!(typeof r7 === "bigint")) { block = 117; continue; }
              block = 93; continue;
            case 117:
              handler = 146;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r10 = "expected array of bigints";
              r11 = r7;
              r3 = Reflect.construct(r8, [r10]);
              r3 = H.isObject(r3) ? r3 : r7;
              throw r3;
            case 146:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 153:
              handler = -1;
              r4 = r0[7];
              r3 = r0[6];
              r3 = Reflect.apply(r3, r5, [r1]);
              r3 = Reflect.apply(r4, r5, [r3]);
              return r3;
            case 173:
              handler = -1;
              r4 = H.globalValue("Error");
              r2 = H.globalValue("HermesInternal");
              r5 = r2.concat;
              r3 = " bigints";
              r2 = "expected array of ";
              r10 = Reflect.apply(r5, r2, [r6, r3]);
              r3 = void 0;
              r11 = r3;
              r2 = Reflect.construct(r4, [r10]);
              r2 = H.isObject(r2) ? r2 : r3;
              throw r2;
            case 225:
              handler = -1;
              if (!(typeof r1 === "bigint")) { block = 263; continue; }
              r2 = r0[7];
              r3 = r0[6];
              r0 = [];
              r0[0] = r1;
              r1 = void 0;
              r0 = Reflect.apply(r3, r1, [r0]);
              r0 = Reflect.apply(r2, r1, [r0]);
              return r0;
            case 263:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r10 = "expected bigint (m=1)";
              r11 = r1;
              r0 = Reflect.construct(r2, [r10]);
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

  // F21547 · hashToScalar
  function make21547(env) {
    return H.capture(function hashToScalar(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = r3[0];
      r4 = r4.Fn;
      r6 = r4.ORDER;
      r5 = {};
      r14 = r3[4];
      r15 = r5;
      r4 = H.spread(r15, r14);
      r4 = r3[5];
      r3 = env.p;
      r8 = r3[11];
      if (!(typeof r4 === "function")) {
        r15 = "Trying to call a non-function";
        r4 = H.invalid(r15);
      }
      r10 = arg2;
      r1 = void 0;
      r2 = r10 === r1;
      r4 = r8;
      if (!(r2)) {
        r9 = r3[0];
        r7 = r3[1];
        r11 = r7[0];
        r11 = Reflect.apply(r9, r1, [r11]);
        r12 = r11.aobject;
        r11 = "options";
        r11 = Reflect.apply(r12, r1, [r10, r11]);
        r7 = r7[0];
        r7 = Reflect.apply(r9, r1, [r7]);
        r9 = r7._getOwnOption;
        r7 = "DST";
        r7 = Reflect.apply(r9, r1, [r10, r7]);
        if (!(!(r7 === r1))) {
          r7 = r8;
        }
        r4 = r7;
      }
      r9 = void 0;
      if (!(r2)) {
        r8 = r3[0];
        r7 = r3[1];
        r7 = r7[0];
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = r7._getOwnOption;
        r7 = "allowEmptyDST";
        r9 = Reflect.apply(r8, r1, [r10, r7]);
      }
      r7 = {DST: null};
      r7.DST = r4;
      r8 = r9 !== r1;
      if (r8) {
        r4 = {allowEmptyDST: null};
        r4.allowEmptyDST = r9;
        r8 = r4;
      }
      r4 = arg1;
      r15 = r7;
      r14 = r8;
      r8 = H.spread(r15, r14);
      r15 = r5;
      r14 = r7;
      r7 = H.spread(r15, r14);
      H.own(r5, "p", r6);
      r0 = 1;
      H.own(r5, "m", r0);
      r3 = r3[10];
      r3 = Reflect.apply(r3, r1, [r4, r0, r5]);
      r3 = r3[0];
      r3 = r3[0];
      return r3;
    }, env);
  }

  // F21548 · sqrtRatio
  function make21548(env) {
    return H.capture(function sqrtRatio(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r5 = arg1;
            r3 = arg2;
            r6 = r11[5];
            r4 = r11[0];
            r1 = r4.pow;
            r0 = r11[3];
            r2 = Reflect.apply(r1, r4, [r3, r0]);
            r0 = r4.sqr;
            r1 = Reflect.apply(r0, r4, [r2]);
            r0 = r4.mul;
            r1 = Reflect.apply(r0, r4, [r1, r3]);
            r0 = r4.mul;
            r7 = Reflect.apply(r0, r4, [r5, r1]);
            r1 = r4.pow;
            r0 = r11[2];
            r1 = Reflect.apply(r1, r4, [r7, r0]);
            r0 = r4.mul;
            r2 = Reflect.apply(r0, r4, [r1, r2]);
            r0 = r4.mul;
            r1 = Reflect.apply(r0, r4, [r2, r3]);
            r0 = r4.mul;
            r9 = Reflect.apply(r0, r4, [r2, r5]);
            r0 = r4.mul;
            r8 = Reflect.apply(r0, r4, [r9, r1]);
            r1 = r4.pow;
            r0 = r11[4];
            r2 = Reflect.apply(r1, r4, [r8, r0]);
            r1 = r4.eql;
            r0 = r4.ONE;
            r0 = Reflect.apply(r1, r4, [r2, r0]);
            r2 = r4.mul;
            r1 = r11[6];
            r2 = Reflect.apply(r2, r4, [r9, r1]);
            r1 = r4.mul;
            r7 = Reflect.apply(r1, r4, [r8, r6]);
            r1 = r4.cmov;
            r1 = Reflect.apply(r1, r4, [r2, r9, r0]);
            r2 = r4.cmov;
            r8 = Reflect.apply(r2, r4, [r7, r8, r0]);
            r10 = r11[1];
            r9 = env.p;
            r2 = r9[3];
            r7 = r1;
            r1 = r7;
            if (!(r10 > r2)) { block = 365; continue; }
          case 236:
            r13 = r9[4];
            r12 = r10 - r13;
            r2 = r9[3];
            r12 = r12 - r2;
            r14 = r13 << r12;
            r13 = r11[0];
            r12 = r13.pow;
            r15 = Reflect.apply(r12, r13, [r8, r14]);
            r14 = r13.eql;
            r12 = r13.ONE;
            r17 = Reflect.apply(r14, r13, [r15, r12]);
            r12 = r13.mul;
            r14 = Reflect.apply(r12, r13, [r7, r6]);
            r12 = r13.mul;
            r15 = Reflect.apply(r12, r13, [r6, r6]);
            r12 = r13.mul;
            r16 = Reflect.apply(r12, r13, [r8, r15]);
            r12 = r13.cmov;
            r7 = Reflect.apply(r12, r13, [r14, r7, r17]);
            r12 = r13.cmov;
            r8 = Reflect.apply(r12, r13, [r16, r8, r17]);
            r10 = H.dec(r10);
            r6 = r15;
            r1 = r7;
            r4 = r13;
            if (r10 > r2) { block = 236; continue; }
          case 365:
            r2 = r4.is0;
            r3 = Reflect.apply(r2, r4, [r3]);
            r2 = !r3;
            if (r3) { block = 399; continue; }
            if (r0) { block = 396; continue; }
            r3 = r4.is0;
            r0 = Reflect.apply(r3, r4, [r5]);
          case 396:
            r2 = r0;
          case 399:
            r0 = {isValid: null, value: null};
            r0.isValid = r2;
            r0.value = r1;
            return r0;
        }
      }
    }, env);
  }

  // F21549 · sqrtRatio
  function make21549(env) {
    return H.capture(function sqrtRatio(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r0 = env;
      r6 = arg1;
      r4 = arg2;
      r3 = r0[0];
      r1 = r3.sqr;
      r2 = Reflect.apply(r1, r3, [r4]);
      r1 = r3.mul;
      r5 = Reflect.apply(r1, r3, [r6, r4]);
      r1 = r3.mul;
      r7 = Reflect.apply(r1, r3, [r2, r5]);
      r2 = r3.pow;
      r1 = r0[7];
      r2 = Reflect.apply(r2, r3, [r7, r1]);
      r1 = r3.mul;
      r5 = Reflect.apply(r1, r3, [r2, r5]);
      r1 = r3.mul;
      r0 = r0[8];
      r2 = Reflect.apply(r1, r3, [r5, r0]);
      r1 = r3.mul;
      r0 = r3.sqr;
      r0 = Reflect.apply(r0, r3, [r5]);
      r1 = Reflect.apply(r1, r3, [r0, r4]);
      r0 = r3.eql;
      r0 = Reflect.apply(r0, r3, [r1, r6]);
      r1 = r3.cmov;
      r1 = Reflect.apply(r1, r3, [r2, r5, r0]);
      r2 = r3.is0;
      r3 = Reflect.apply(r2, r3, [r4]);
      r2 = !r3;
      if (!(r3)) {
        r2 = r0;
      }
      r0 = {isValid: null, value: null};
      r0.isValid = r2;
      r0.value = r1;
      return r0;
    }, env);
  }

  // F21550
  function make21550(env) {
    return H.capture(function fn21550(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r1 = env;
      r3 = arg1;
      r5 = r1[0];
      r2 = r5.sqr;
      r4 = Reflect.apply(r2, r5, [r3]);
      r2 = r5.mul;
      r8 = r1[3];
      r6 = Reflect.apply(r2, r5, [r4, r8]);
      r2 = r5.sqr;
      r4 = Reflect.apply(r2, r5, [r6]);
      r2 = r5.add;
      r12 = Reflect.apply(r2, r5, [r4, r6]);
      r4 = r5.add;
      r2 = r5.ONE;
      r7 = Reflect.apply(r4, r5, [r12, r2]);
      r2 = r5.mul;
      r4 = r1[2];
      r10 = Reflect.apply(r2, r5, [r7, r4]);
      r7 = r5.cmov;
      r2 = r5.neg;
      r2 = Reflect.apply(r2, r5, [r12]);
      r11 = r5.eql;
      r9 = r5.ZERO;
      r9 = Reflect.apply(r11, r5, [r12, r9]);
      r0 = !r9;
      r7 = Reflect.apply(r7, r5, [r8, r2, r0]);
      r2 = r5.mul;
      r8 = r1[1];
      r7 = Reflect.apply(r2, r5, [r7, r8]);
      r2 = r5.sqr;
      r11 = Reflect.apply(r2, r5, [r10]);
      r2 = r5.sqr;
      r9 = Reflect.apply(r2, r5, [r7]);
      r2 = r5.mul;
      r8 = Reflect.apply(r2, r5, [r9, r8]);
      r2 = r5.add;
      r8 = Reflect.apply(r2, r5, [r11, r8]);
      r2 = r5.mul;
      r8 = Reflect.apply(r2, r5, [r8, r10]);
      r2 = r5.mul;
      r9 = Reflect.apply(r2, r5, [r9, r7]);
      r2 = r5.mul;
      r4 = Reflect.apply(r2, r5, [r9, r4]);
      r2 = r5.add;
      r8 = Reflect.apply(r2, r5, [r8, r4]);
      r2 = r5.mul;
      r4 = Reflect.apply(r2, r5, [r6, r10]);
      r2 = r1[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r8, r9]);
      r9 = r2.isValid;
      r8 = r2.value;
      r2 = r5.mul;
      r6 = Reflect.apply(r2, r5, [r6, r3]);
      r2 = r5.mul;
      r6 = Reflect.apply(r2, r5, [r6, r8]);
      r2 = r5.cmov;
      r4 = Reflect.apply(r2, r5, [r4, r10, r9]);
      r2 = r5.cmov;
      r6 = Reflect.apply(r2, r5, [r6, r8, r9]);
      r2 = r5.isOdd;
      r9 = Reflect.apply(r2, r5, [r3]);
      r2 = r5.isOdd;
      r8 = Reflect.apply(r2, r5, [r6]);
      r3 = r5.cmov;
      r2 = r5.neg;
      r2 = Reflect.apply(r2, r5, [r6]);
      r0 = r9 === r8;
      r2 = Reflect.apply(r3, r5, [r2, r6, r0]);
      r6 = r1[4];
      if (!(r6)) {
        r3 = r5.pow;
        r8 = r5.ORDER;
        r1 = env.p;
        r1 = r1[4];
        r1 = r8 - r1;
        r3 = Reflect.apply(r3, r5, [r7, r1]);
      } else {
        r1 = r6.call;
        if (!(r1 === Function.prototype.call)) {
          r1 = Reflect.apply(r1, r6, [r5, r7]);
        } else {
          r1 = Reflect.apply(r6, r5, [r7]);
        }
        r3 = r1;
      }
      r1 = r5.mul;
      r3 = Reflect.apply(r1, r5, [r4, r3]);
      r1 = {x: null, y: null};
      r1.x = r3;
      r1.y = r2;
      return r1;
    }, env);
  }

  // F31192
  function make31192(env) {
    return H.capture(function fn31192(arg1) {
      const get_reduce = arg1.reduce;
      const value = make36262(env);
      return Reflect.apply(get_reduce, arg1, [value]);
    }, env);
  }

  // F36262
  function make36262(env) {
    return H.capture(function fn36262(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const get_add = value.add;
      const get_mul = value.mul;
      const value2 = env[0];
      const value3 = Reflect.apply(get_mul, value, [arg1, value2]);
      return Reflect.apply(get_add, value, [value3, arg2]);
    }, env);
  }

  return make1154(void 0);
};
