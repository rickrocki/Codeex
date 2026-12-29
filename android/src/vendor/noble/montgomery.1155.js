// Metro 1155 · montgomery
module.exports = function(H) {
  // F1156
  function make1156(env) {
    return H.capture(function module1155(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__TEST = void 0;
      exports.montgomery = make8849(scope);
      const global_BigInt = H.globalValue("BigInt");
      const value2 = global_BigInt(0);
      scope[2] = value2;
      const global_BigInt2 = H.globalValue("BigInt");
      const value3 = global_BigInt2(1);
      scope[3] = value3;
      const global_BigInt3 = H.globalValue("BigInt");
      const value4 = global_BigInt3(2);
      scope[4] = value4;
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value5 = {cmask: null, cswap: null};
      value5.cmask = make8847(scope);
      value5.cswap = make8848(void 0);
      const value6 = Reflect.apply(get_freeze, global_Object2, [value5]);
      exports.__TEST = value6;
      return void 0;
    }, env);
  }

  // F8847 · cmask
  function make8847(env) {
    return H.capture(function cmask(arg1, arg2) {
      const value = arg1 + arg2;
      const value2 = env[3];
      const value3 = arg2 >> value2;
      const value4 = value3 << value2;
      return value - value4;
    }, env);
  }

  // F8848 · cswap
  function make8848(env) {
    return H.capture(function cswap(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_BigInt = H.globalValue("BigInt");
      const value = global_BigInt(6);
      const value2 = value * arg1;
      scope[1] = value2;
      return make21583(scope);
    }, env);
  }

  // F8849 · montgomery
  function make8849(env) {
    return H.capture(function montgomery(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r6 = env;
      r5 = H.scope(env);
      r15 = arg1;
      r11 = make21584(r5);
      r5[15] = r11;
      r14 = r6[0];
      r12 = r6[1];
      r4 = r12[0];
      r2 = void 0;
      r4 = Reflect.apply(r14, r2, [r4]);
      r8 = r4.validateObject;
      r7 = {randomBytes: "function", scalarMultBase: "function"};
      r4 = {P: "bigint", type: "string", adjustScalarBytes: "function", powPminus2: "function"};
      r4 = Reflect.apply(r8, r2, [r15, r4, r7]);
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.freeze;
      r7 = {};
      r20 = r7;
      r19 = r15;
      r10 = H.spread(r20, r19);
      r10 = r15.P;
      H.own(r7, "P", r10);
      r10 = r15.type;
      H.own(r7, "type", r10);
      r10 = r15.adjustScalarBytes;
      H.own(r7, "adjustScalarBytes", r10);
      r10 = r15.powPminus2;
      H.own(r7, "powPminus2", r10);
      r10 = r12[0];
      r10 = Reflect.apply(r14, r2, [r10]);
      r13 = r10._getOwnOption;
      r10 = "randomBytes";
      r10 = Reflect.apply(r13, r2, [r15, r10]);
      H.own(r7, "randomBytes", r10);
      r10 = r12[0];
      r10 = Reflect.apply(r14, r2, [r10]);
      r13 = r10._getOwnOption;
      r10 = "scalarMultBase";
      r10 = Reflect.apply(r13, r2, [r15, r10]);
      H.own(r7, "scalarMultBase", r10);
      r8 = Reflect.apply(r8, r9, [r7]);
      r13 = r8.P;
      r5[0] = r13;
      r9 = r8.type;
      r7 = r8.adjustScalarBytes;
      r5[1] = r7;
      r7 = r8.powPminus2;
      r5[2] = r7;
      r7 = r8.randomBytes;
      r8 = r8.scalarMultBase;
      r5[3] = r8;
      r8 = "x25519";
      r3 = r9 === r8;
      r5[4] = r3;
      if (!(r3)) {
        r8 = "x448";
        if (!(r9 === r8)) {
          r10 = H.globalValue("Error");
          r9 = void 0;
          r20 = "invalid type";
          r21 = r9;
          r8 = Reflect.construct(r10, [r20]);
          r8 = H.isObject(r8) ? r8 : r9;
          throw r8;
        }
      }
      if (!(!(r7 === r2))) {
        r8 = r12[0];
        r8 = Reflect.apply(r14, r2, [r8]);
        r7 = r8.randomBytes;
      }
      r5[5] = r7;
      r1 = 448;
      if (r3) {
        r1 = 255;
      }
      r5[6] = r1;
      r7 = H.scope(null);
      r7[0] = r13;
      r7[1] = r2;
      r8 = H.globalValue("BigInt");
      r1 = 6;
      r8 = Reflect.apply(r8, r2, [r1]);
      r8 = r8 * r13;
      r7[1] = r8;
      r7 = make21583(r7);
      r5[7] = r7;
      r1 = 56;
      if (r3) {
        r1 = 32;
      }
      r5[8] = r1;
      r7 = H.globalValue("BigInt");
      if (!(r3)) {
        r0 = 5;
        r9 = Reflect.apply(r7, r2, [r0]);
      } else {
        r0 = 9;
        r9 = Reflect.apply(r7, r2, [r0]);
      }
      r8 = H.globalValue("BigInt");
      if (!(r3)) {
        r0 = 39081;
        r7 = Reflect.apply(r8, r2, [r0]);
      } else {
        r0 = 121665;
        r7 = Reflect.apply(r8, r2, [r0]);
      }
      r5[9] = r7;
      r10 = r6[4];
      r7 = H.globalValue("BigInt");
      if (!(r3)) {
        r0 = 447;
        r19 = Reflect.apply(r7, r2, [r0]);
        r20 = r10;
        r8 = r20 ** r19;
        r16 = r10;
      } else {
        r0 = 254;
        r19 = Reflect.apply(r7, r2, [r0]);
        r20 = r10;
        r8 = r20 ** r19;
        r16 = r10;
      }
      r5[10] = r8;
      r15 = H.globalValue("BigInt");
      if (!(r3)) {
        r0 = 4;
        r17 = Reflect.apply(r15, r2, [r0]);
        r7 = H.globalValue("BigInt");
        r0 = 445;
        r19 = Reflect.apply(r7, r2, [r0]);
        r20 = r16;
        r7 = r20 ** r19;
        r10 = r6[3];
        r7 = r7 - r10;
        r7 = r17 * r7;
      } else {
        r0 = 8;
        r17 = Reflect.apply(r15, r2, [r0]);
        r15 = H.globalValue("BigInt");
        r0 = 251;
        r19 = Reflect.apply(r15, r2, [r0]);
        r20 = r16;
        r15 = r20 ** r19;
        r16 = r6[3];
        r15 = r15 - r16;
        r7 = r17 * r15;
        r10 = r16;
      }
      r7 = r8 + r7;
      r7 = r7 + r10;
      r5[11] = r7;
      r7 = make21586(r5);
      r5[12] = r7;
      r7 = r12[0];
      r7 = Reflect.apply(r14, r2, [r7]);
      r8 = r7.numberToBytesLE;
      r7 = r12[1];
      r7 = Reflect.apply(r14, r2, [r7]);
      r7 = r7.mod;
      r7 = Reflect.apply(r7, r2, [r9, r13]);
      r9 = Reflect.apply(r8, r2, [r7, r1]);
      r5[13] = r9;
      r8 = H.globalValue("Set");
      r15 = r6[2];
      if (!(r3)) {
        r6 = [];
        r6[0] = r15;
        r6[1] = r10;
        r7 = r13 - r10;
        r6[2] = r7;
      } else {
        r7 = [];
        r7[0] = r15;
        r7[1] = r10;
        r10 = r13 - r10;
        r7[2] = r10;
        r13 = H.globalValue("BigInt");
        r10 = "325606250916557431795983626356110631294008115727848805560023387167927233504";
        r10 = Reflect.apply(r13, r2, [r10]);
        r7[3] = r10;
        r13 = H.globalValue("BigInt");
        r10 = "39382357235489614581723060781553021112529911719440698176882885853963445705823";
        r10 = Reflect.apply(r13, r2, [r10]);
        r7[4] = r10;
        r6 = r7;
      }
      r10 = make21585(r5);
      r7 = void 0;
      r21 = r7;
      r20 = r6;
      r6 = Reflect.construct(r8, [r20]);
      r6 = H.isObject(r6) ? r6 : r7;
      r5[14] = r6;
      r7 = {secretKey: null, publicKey: null, seed: null};
      r7.secretKey = r1;
      r7.publicKey = r1;
      r7.seed = r1;
      r5[16] = r7;
      r13 = make21587(r5);
      r8 = {randomSecretKey: null};
      r8.randomSecretKey = r13;
      r6 = H.globalValue("Object");
      r5 = r6.freeze;
      r5 = Reflect.apply(r5, r6, [r7]);
      r6 = H.globalValue("Object");
      r5 = r6.freeze;
      r5 = Reflect.apply(r5, r6, [r8]);
      r6 = H.globalValue("Object");
      r5 = r6.freeze;
      r4 = {keygen: null, getSharedSecret: null, getPublicKey: null, scalarMult: null, scalarMultBase: null, utils: null, GuBytes: null, lengths: null};
      r12 = r12[2];
      r12 = Reflect.apply(r14, r2, [r12]);
      r12 = r12.createKeygen;
      r12 = Reflect.apply(r12, r2, [r13, r10]);
      r4.keygen = r12;
      r4.getSharedSecret = r11;
      r4.getPublicKey = r10;
      r4.scalarMult = r11;
      r4.scalarMultBase = r10;
      r4.utils = r8;
      r8 = r9.slice;
      r8 = Reflect.apply(r8, r9, []);
      r4.GuBytes = r8;
      r4.lengths = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F21583
  function make21583(env) {
    return H.capture(function fn21583(arg1, arg2, arg3) {
      const value = arg2 + arg3;
      const value2 = env[1];
      const value3 = value2 + arg3;
      const value4 = value3 - arg2;
      const value5 = value4 * arg1;
      const value6 = value5 + arg2;
      const value7 = env[0];
      const value8 = value6 % value7;
      const value9 = {x_2: null, x_3: null};
      value9.x_2 = value8;
      const value10 = value - value8;
      value9.x_3 = value10;
      return value9;
    }, env);
  }

  // F21584 · scalarMult
  function make21584(env) {
    return H.capture(function scalarMult(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r26 = env.p;
            r10 = r26[0];
            r6 = r26[1];
            r5 = r6[0];
            r2 = void 0;
            r5 = Reflect.apply(r10, r2, [r5]);
            r7 = r5.copyBytes;
            r5 = r6[0];
            r5 = Reflect.apply(r10, r2, [r5]);
            r11 = r5.abytes;
            r3 = r8[8];
            r9 = "uCoordinate";
            r5 = arg2;
            r5 = Reflect.apply(r11, r2, [r5, r3, r9]);
            r7 = Reflect.apply(r7, r2, [r5]);
            r4 = r8[4];
            if (!r4) { block = 96; continue; }
            r5 = r7[31];
            r0 = 127;
            r1 = r5 & r0;
            r0 = 31;
            r7[r0] = r1;
          case 96:
            r12 = r8[12];
            r5 = r6[0];
            r5 = Reflect.apply(r10, r2, [r5]);
            r5 = r5.bytesToNumberLE;
            r7 = Reflect.apply(r5, r2, [r7]);
            if (typeof r12 === "function") { block = 138; continue; }
            r44 = "Trying to call a non-function";
            r5 = H.invalid(r44);
          case 138:
            r5 = r6[1];
            r5 = Reflect.apply(r10, r2, [r5]);
            r5 = r5.mod;
            r13 = r8[0];
            r20 = Reflect.apply(r5, r2, [r7, r13]);
            r7 = r8[14];
            r5 = r7.has;
            r5 = Reflect.apply(r5, r7, [r20]);
            if (r5) { block = 1391; continue; }
            r15 = arg1;
            r5 = r6[0];
            r5 = Reflect.apply(r10, r2, [r5]);
            r7 = r5.bytesToNumberLE;
            r9 = r8[1];
            r5 = r6[0];
            r5 = Reflect.apply(r10, r2, [r5]);
            r11 = r5.copyBytes;
            r5 = r6[0];
            r5 = Reflect.apply(r10, r2, [r5]);
            r5 = r5.abytes;
            r14 = "scalar";
            r5 = Reflect.apply(r5, r2, [r15, r3, r14]);
            r5 = Reflect.apply(r11, r2, [r5]);
            r5 = Reflect.apply(r9, r2, [r5]);
            r9 = Reflect.apply(r7, r2, [r5]);
            r5 = r6[0];
            r5 = Reflect.apply(r10, r2, [r5]);
            r7 = r5.aInRange;
            r16 = r26[2];
            r44 = "u";
            r45 = void 0;
            r43 = r20;
            r42 = r16;
            r41 = r13;
            r5 = Reflect.apply(r7, r45, [r44, r43, r42, r41]);
            r5 = r6[0];
            r5 = Reflect.apply(r10, r2, [r5]);
            r11 = r5.aInRange;
            r42 = r8[10];
            r41 = r8[11];
            r45 = void 0;
            r44 = r14;
            r43 = r9;
            r5 = Reflect.apply(r11, r45, [r44, r43, r42, r41]);
            r25 = r13 + r20;
            r19 = r26[3];
            r5 = r9 >> r19;
            r24 = r9 ^ r5;
            r5 = globalThis;
            r7 = H.globalValue("BigInt");
            r3 = r8[6];
            r0 = 1;
            r0 = r3 - r0;
            r15 = Reflect.apply(r7, r2, [r0]);
            r23 = r19;
            r22 = r20;
            r21 = r16;
            r17 = r23;
            r14 = r17;
            r7 = r21;
            r11 = r10;
            r10 = r13;
            r18 = r14;
            r20 = r22;
            r19 = r18;
            r13 = r10;
            r16 = r7;
            if (!(r15 >= r16)) { block = 1109; continue; }
          case 420:
            r29 = r8[0];
            r27 = r24 >> r15;
            r28 = r29 + r27;
            r37 = r26[3];
            r27 = r27 >> r37;
            r27 = r27 << r37;
            r34 = r28 - r27;
            r31 = r8[7];
            r27 = r15;
            r35 = r23;
            r38 = r22;
            r33 = r21;
            r36 = r17;
            if (typeof r31 === "function") { block = 485; continue; }
            r44 = "Trying to call a non-function";
            r28 = H.invalid(r44);
          case 485:
            r28 = H.enclosing(r31);
            r32 = r36 + r38;
            r30 = r28[1];
            r30 = r30 + r38;
            r30 = r30 - r36;
            r30 = r30 * r34;
            r36 = r30 + r36;
            r30 = r28[0];
            r30 = r36 % r30;
            r40 = r32 - r30;
            if (typeof r31 === "function") { block = 542; continue; }
            r44 = "Trying to call a non-function";
            r31 = H.invalid(r44);
          case 542:
            r31 = r33 + r35;
            r32 = r28[1];
            r32 = r32 + r35;
            r32 = r32 - r33;
            r32 = r32 * r34;
            r32 = r32 + r33;
            r28 = r28[0];
            r28 = r32 % r28;
            r33 = r31 - r28;
            r39 = r30 + r28;
            r34 = r8[12];
            r32 = r39 * r39;
            if (typeof r34 === "function") { block = 608; continue; }
            r44 = "Trying to call a non-function";
            r31 = H.invalid(r44);
          case 608:
            r35 = r26[0];
            r36 = r26[1];
            r31 = r36[1];
            r31 = Reflect.apply(r35, r2, [r31]);
            r31 = r31.mod;
            r38 = Reflect.apply(r31, r2, [r32, r29]);
            r32 = r30 - r28;
            r30 = r32 * r32;
            if (typeof r34 === "function") { block = 663; continue; }
            r44 = "Trying to call a non-function";
            r28 = H.invalid(r44);
          case 663:
            r28 = r36[1];
            r28 = Reflect.apply(r35, r2, [r28]);
            r28 = r28.mod;
            r28 = Reflect.apply(r28, r2, [r30, r29]);
            r31 = r38 - r28;
            r30 = r40 + r33;
            r33 = r40 - r33;
            r39 = r33 * r39;
            if (typeof r34 === "function") { block = 718; continue; }
            r44 = "Trying to call a non-function";
            r33 = H.invalid(r44);
          case 718:
            r33 = r36[1];
            r33 = Reflect.apply(r35, r2, [r33]);
            r33 = r33.mod;
            r33 = Reflect.apply(r33, r2, [r39, r29]);
            r32 = r30 * r32;
            if (typeof r34 === "function") { block = 761; continue; }
            r44 = "Trying to call a non-function";
            r30 = H.invalid(r44);
          case 761:
            r30 = r36[1];
            r30 = Reflect.apply(r35, r2, [r30]);
            r30 = r30.mod;
            r30 = Reflect.apply(r30, r2, [r32, r29]);
            r32 = r33 + r30;
            r30 = r33 - r30;
            r33 = r32 * r32;
            if (typeof r34 === "function") { block = 812; continue; }
            r44 = "Trying to call a non-function";
            r32 = H.invalid(r44);
          case 812:
            r32 = r36[1];
            r32 = Reflect.apply(r35, r2, [r32]);
            r32 = r32.mod;
            r32 = Reflect.apply(r32, r2, [r33, r29]);
            r33 = r30 * r30;
            if (typeof r34 === "function") { block = 855; continue; }
            r44 = "Trying to call a non-function";
            r30 = H.invalid(r44);
          case 855:
            r30 = r36[1];
            r30 = Reflect.apply(r35, r2, [r30]);
            r30 = r30.mod;
            r30 = Reflect.apply(r30, r2, [r33, r29]);
            r33 = r25 * r30;
            if (typeof r34 === "function") { block = 898; continue; }
            r44 = "Trying to call a non-function";
            r30 = H.invalid(r44);
          case 898:
            r30 = r36[1];
            r30 = Reflect.apply(r35, r2, [r30]);
            r30 = r30.mod;
            r33 = Reflect.apply(r30, r2, [r33, r29]);
            r30 = r38 * r28;
            if (typeof r34 === "function") { block = 941; continue; }
            r44 = "Trying to call a non-function";
            r28 = H.invalid(r44);
          case 941:
            r28 = r36[1];
            r28 = Reflect.apply(r35, r2, [r28]);
            r28 = r28.mod;
            r30 = Reflect.apply(r28, r2, [r30, r29]);
            r28 = r8[9];
            r39 = r28 * r31;
            if (typeof r34 === "function") { block = 988; continue; }
            r44 = "Trying to call a non-function";
            r28 = H.invalid(r44);
          case 988:
            r28 = r36[1];
            r28 = Reflect.apply(r35, r2, [r28]);
            r28 = r28.mod;
            r28 = Reflect.apply(r28, r2, [r39, r29]);
            r28 = r38 + r28;
            r31 = r31 * r28;
            if (typeof r34 === "function") { block = 1035; continue; }
            r44 = "Trying to call a non-function";
            r28 = H.invalid(r44);
          case 1035:
            r28 = r36[1];
            r28 = Reflect.apply(r35, r2, [r28]);
            r28 = r28.mod;
            r21 = Reflect.apply(r28, r2, [r31, r29]);
            r15 = H.dec(r27);
            r7 = r26[2];
            r23 = r33;
            r22 = r32;
            r17 = r30;
            r14 = r37;
            r6 = r36;
            r11 = r35;
            r12 = r34;
            r10 = r29;
            r18 = r23;
            r20 = r22;
            r16 = r21;
            r19 = r17;
            r13 = r10;
            if (r15 >= r7) { block = 420; continue; }
          case 1109:
            r13 = r13 + r9;
            r9 = r9 >> r14;
            r9 = r9 << r14;
            r17 = r13 - r9;
            r9 = r8[7];
            if (typeof r9 === "function") { block = 1147; continue; }
            r44 = "Trying to call a non-function";
            r13 = H.invalid(r44);
          case 1147:
            r14 = H.enclosing(r9);
            r15 = r19 + r20;
            r13 = r14[1];
            r13 = r13 + r20;
            r13 = r13 - r19;
            r13 = r13 * r17;
            r19 = r13 + r19;
            r13 = r14[0];
            r13 = r19 % r13;
            r15 = r15 - r13;
            if (typeof r9 === "function") { block = 1204; continue; }
            r44 = "Trying to call a non-function";
            r9 = H.invalid(r44);
          case 1204:
            r9 = r16 + r18;
            r15 = r14[1];
            r15 = r15 + r18;
            r15 = r15 - r16;
            r15 = r15 * r17;
            r15 = r15 + r16;
            r14 = r14[0];
            r14 = r15 % r14;
            r9 = r9 - r14;
            r9 = r8[2];
            r9 = Reflect.apply(r9, r2, [r14]);
            r13 = r13 * r9;
            if (typeof r12 === "function") { block = 1271; continue; }
            r44 = "Trying to call a non-function";
            r9 = H.invalid(r44);
          case 1271:
            r9 = r6[1];
            r9 = Reflect.apply(r11, r2, [r9]);
            r9 = r9.mod;
            r9 = Reflect.apply(r9, r2, [r13, r10]);
            if (r9 === r7) { block = 1362; continue; }
            r7 = r6[0];
            r7 = Reflect.apply(r11, r2, [r7]);
            r7 = r7.numberToBytesLE;
            if (typeof r12 === "function") { block = 1329; continue; }
            r44 = "Trying to call a non-function";
            r12 = H.invalid(r44);
          case 1329:
            r6 = r6[1];
            r6 = Reflect.apply(r11, r2, [r6]);
            r6 = r6.mod;
            r6 = Reflect.apply(r6, r2, [r9, r10]);
            r3 = r8[8];
            r6 = Reflect.apply(r7, r2, [r6, r3]);
            return r6;
          case 1362:
            r7 = H.globalValue("Error");
            r6 = void 0;
            r44 = "invalid private or public key received";
            r45 = r6;
            r5 = Reflect.construct(r7, [r44]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 1391:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r44 = "invalid private or public key received";
            r45 = r6;
            r5 = Reflect.construct(r7, [r44]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F21585 · scalarMultBase
  function make21585(env) {
    return H.capture(function scalarMultBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = env;
      r4 = arg1;
      r7 = r2[3];
      r0 = void 0;
      if (!(r7 === r0)) {
        r5 = env.p;
        r8 = r5[0];
        r3 = r5[1];
        r6 = r3[0];
        r6 = Reflect.apply(r8, r0, [r6]);
        r9 = r6.bytesToNumberLE;
        r10 = r2[1];
        r6 = r3[0];
        r6 = Reflect.apply(r8, r0, [r6]);
        r11 = r6.copyBytes;
        r6 = r3[0];
        r6 = Reflect.apply(r8, r0, [r6]);
        r6 = r6.abytes;
        r1 = r2[8];
        r12 = "scalar";
        r6 = Reflect.apply(r6, r0, [r4, r1, r12]);
        r6 = Reflect.apply(r11, r0, [r6]);
        r6 = Reflect.apply(r10, r0, [r6]);
        r6 = Reflect.apply(r9, r0, [r6]);
        r9 = r3[0];
        r9 = Reflect.apply(r8, r0, [r9]);
        r11 = r9.aInRange;
        r14 = r2[10];
        r13 = r2[11];
        r17 = void 0;
        r16 = r12;
        r15 = r6;
        r9 = Reflect.apply(r11, r17, [r16, r15, r14, r13]);
        r9 = r2[12];
        r10 = Reflect.apply(r7, r0, [r6]);
        if (!(typeof r9 === "function")) {
          r16 = "Trying to call a non-function";
          r6 = H.invalid(r16);
        }
        r6 = r3[1];
        r6 = Reflect.apply(r8, r0, [r6]);
        r6 = r6.mod;
        r7 = r2[0];
        r6 = Reflect.apply(r6, r0, [r10, r7]);
        r5 = r5[2];
        if (!(r6 === r5)) {
          r5 = r3[0];
          r5 = Reflect.apply(r8, r0, [r5]);
          r5 = r5.numberToBytesLE;
          if (!(typeof r9 === "function")) {
            r16 = "Trying to call a non-function";
            r9 = H.invalid(r16);
          }
          r3 = r3[1];
          r3 = Reflect.apply(r8, r0, [r3]);
          r3 = r3.mod;
          r3 = Reflect.apply(r3, r0, [r6, r7]);
          r3 = Reflect.apply(r5, r0, [r3, r1]);
          return r3;
        }
        r3 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r16 = "invalid private or public key received";
        r17 = r5;
        r3 = Reflect.construct(r6, [r16]);
        r3 = H.isObject(r3) ? r3 : r5;
        throw r3;
      }
      r3 = r2[15];
      r2 = r2[13];
      r2 = Reflect.apply(r3, r0, [r4, r2]);
      return r2;
    }, env);
  }

  // F21586 · modP
  function make21586(env) {
    return H.capture(function modP(arg1) {
    }, env);
  }

  // F21587 · randomSecretKey
  function make21587(env) {
    return H.capture(function randomSecretKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = arg1;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r4 = r3[5];
        r1 = r3[8];
        r2 = Reflect.apply(r4, r0, [r1]);
      }
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.abytes;
      r3 = r3[16];
      r4 = r3.seed;
      r3 = "seed";
      r3 = Reflect.apply(r5, r0, [r2, r4, r3]);
      return r2;
    }, env);
  }

  return make1156(void 0);
};
