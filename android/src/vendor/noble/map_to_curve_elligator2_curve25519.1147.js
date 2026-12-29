// Metro 1147 · map_to_curve_elligator2_curve25519
module.exports = function(H) {
  // F1148
  function make1148(env) {
    return H.capture(function module1147(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r4 = H.scope(env);
      r7 = metroRequire;
      r4[0] = r7;
      r3 = exports;
      r6 = dependencies;
      r4[1] = r6;
      r2 = make8674(r4);
      r4[9] = r2;
      r1 = void 0;
      r18 = make8675(r1);
      r16 = make8676(r4);
      r4[11] = r16;
      r23 = make8677(r4);
      r22 = make8678(r4);
      r15 = make8679(r4);
      r5 = make8680(r4);
      r4[18] = r5;
      r2 = make8681(r4);
      r4[28] = r2;
      r2 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r3, r9, r8]);
      r3.ED25519_TORSION_SUBGROUP = r1;
      r3._map_to_curve_elligator2_curve25519 = r5;
      r3.ed25519 = r1;
      r3.ed25519_FROST = r1;
      r3.ed25519_hasher = r1;
      r3.ed25519ctx = r1;
      r3.ed25519ph = r1;
      r3.ristretto255 = r1;
      r3.ristretto255_FROST = r1;
      r3.ristretto255_hasher = r1;
      r3.ristretto255_oprf = r1;
      r3.x25519 = r1;
      r5 = r6[0];
      r5 = Reflect.apply(r7, r1, [r5]);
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
      r14 = Reflect.apply(r5, r1, [r0]);
      r4[4] = r14;
      r5 = H.globalValue("BigInt");
      r0 = 3;
      r12 = Reflect.apply(r5, r1, [r0]);
      r4[5] = r12;
      r5 = H.globalValue("BigInt");
      r0 = 5;
      r5 = Reflect.apply(r5, r1, [r0]);
      r4[6] = r5;
      r5 = H.globalValue("BigInt");
      r0 = 8;
      r13 = Reflect.apply(r5, r1, [r0]);
      r8 = H.globalValue("BigInt");
      r5 = "0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed";
      r11 = Reflect.apply(r8, r1, [r5]);
      r4[7] = r11;
      r10 = {p: null, n: null, h: null, a: null, d: null, Gx: null, Gy: null};
      r10.p = r11;
      r8 = H.globalValue("BigInt");
      r5 = "0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed";
      r5 = Reflect.apply(r8, r1, [r5]);
      r10.n = r5;
      r10.h = r13;
      r8 = H.globalValue("BigInt");
      r5 = "0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec";
      r5 = Reflect.apply(r8, r1, [r5]);
      r10.a = r5;
      r8 = H.globalValue("BigInt");
      r5 = "0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3";
      r5 = Reflect.apply(r8, r1, [r5]);
      r10.d = r5;
      r8 = H.globalValue("BigInt");
      r5 = "0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a";
      r5 = Reflect.apply(r8, r1, [r5]);
      r10.Gx = r5;
      r8 = H.globalValue("BigInt");
      r5 = "0x6666666666666666666666666666666666666666666666666666666666666658";
      r5 = Reflect.apply(r8, r1, [r5]);
      r10.Gy = r5;
      r4[8] = r10;
      r8 = H.globalValue("BigInt");
      r5 = "19681161376707505956807079304988542015446066515923890162744021073123829784752";
      r8 = Reflect.apply(r8, r1, [r5]);
      r4[10] = r8;
      r5 = r6[2];
      r5 = Reflect.apply(r7, r1, [r5]);
      r9 = r5.edwards;
      r5 = {uvRatio: null};
      r5.uvRatio = r16;
      r10 = Reflect.apply(r9, r1, [r10, r5]);
      r4[12] = r10;
      r9 = r10.Fp;
      r4[13] = r9;
      r5 = r10.Fn;
      r4[14] = r5;
      r16 = r6[2];
      r16 = Reflect.apply(r7, r1, [r16]);
      r19 = r16.eddsa;
      r16 = r6[4];
      r16 = Reflect.apply(r7, r1, [r16]);
      r17 = r16.sha512;
      r24 = H.globalValue("Object");
      r21 = r24.assign;
      r20 = {adjustScalarBytes: null, toMontgomery: null, toMontgomerySecret: null, zip215: true};
      r20.adjustScalarBytes = r18;
      r20.toMontgomery = r23;
      r20.toMontgomerySecret = r22;
      r16 = {};
      r16 = Reflect.apply(r21, r24, [r20, r16]);
      r16 = Reflect.apply(r19, r1, [r10, r17, r16]);
      r3.ed25519 = r16;
      r24 = {domain: null};
      r24.domain = r15;
      r16 = r6[2];
      r16 = Reflect.apply(r7, r1, [r16]);
      r19 = r16.eddsa;
      r16 = r6[4];
      r16 = Reflect.apply(r7, r1, [r16]);
      r17 = r16.sha512;
      r21 = H.globalValue("Object");
      r20 = r21.assign;
      r16 = {adjustScalarBytes: null, toMontgomery: null, toMontgomerySecret: null, zip215: true};
      r16.adjustScalarBytes = r18;
      r16.toMontgomery = r23;
      r16.toMontgomerySecret = r22;
      r16 = Reflect.apply(r20, r21, [r16, r24]);
      r16 = Reflect.apply(r19, r1, [r10, r17, r16]);
      r3.ed25519ctx = r16;
      r21 = {domain: null, prehash: null};
      r21.domain = r15;
      r15 = r6[4];
      r15 = Reflect.apply(r7, r1, [r15]);
      r15 = r15.sha512;
      r21.prehash = r15;
      r15 = r6[2];
      r15 = Reflect.apply(r7, r1, [r15]);
      r17 = r15.eddsa;
      r15 = r6[4];
      r15 = Reflect.apply(r7, r1, [r15]);
      r16 = r15.sha512;
      r20 = H.globalValue("Object");
      r19 = r20.assign;
      r15 = {adjustScalarBytes: null, toMontgomery: null, toMontgomerySecret: null, zip215: true};
      r15.adjustScalarBytes = r18;
      r15.toMontgomery = r23;
      r15.toMontgomerySecret = r22;
      r15 = Reflect.apply(r19, r20, [r15, r21]);
      r15 = Reflect.apply(r17, r1, [r10, r16, r15]);
      r3.ed25519ph = r15;
      r15 = r6[6];
      r15 = Reflect.apply(r7, r1, [r15]);
      r16 = r15.createFROST;
      r15 = {name: "FROST-ED25519-SHA512-v1", Point: null, validatePoint: null, hash: null, H2: ""};
      r15.Point = r10;
      r17 = make21406(r1);
      r15.validatePoint = r17;
      r17 = r6[4];
      r17 = Reflect.apply(r7, r1, [r17]);
      r17 = r17.sha512;
      r15.hash = r17;
      r15 = Reflect.apply(r16, r1, [r15]);
      r3.ed25519_FROST = r15;
      r17 = H.scope(r4);
      r17[0] = r11;
      r15 = r6[7];
      r15 = Reflect.apply(r7, r1, [r15]);
      r16 = r15.montgomery;
      r15 = {P: null, type: "x25519", powPminus2: null, adjustScalarBytes: null, scalarMultBase: null};
      r15.P = r11;
      r19 = make21407(r17);
      r15.powPminus2 = r19;
      r15.adjustScalarBytes = r18;
      r17 = make21408(r17);
      r15.scalarMultBase = r17;
      r15 = Reflect.apply(r16, r1, [r15]);
      r3.x25519 = r15;
      r12 = r11 + r12;
      r13 = r12 / r13;
      r12 = r9.pow;
      r12 = Reflect.apply(r12, r9, [r14, r13]);
      r4[15] = r12;
      r13 = r9.sqrt;
      r14 = r9.neg;
      r12 = r9.ONE;
      r12 = Reflect.apply(r14, r9, [r12]);
      r12 = Reflect.apply(r13, r9, [r12]);
      r4[16] = r12;
      r12 = H.globalValue("BigInt");
      r0 = 486662;
      r12 = Reflect.apply(r12, r1, [r0]);
      r4[17] = r12;
      r12 = r6[1];
      r12 = Reflect.apply(r7, r1, [r12]);
      r13 = r12.FpSqrtEven;
      r14 = r9.neg;
      r12 = H.globalValue("BigInt");
      r0 = 486664;
      r12 = Reflect.apply(r12, r1, [r0]);
      r12 = Reflect.apply(r14, r9, [r12]);
      r12 = Reflect.apply(r13, r1, [r9, r12]);
      r4[19] = r12;
      r12 = r6[8];
      r12 = Reflect.apply(r7, r1, [r12]);
      r13 = r12.createHasher;
      r12 = {DST: "edwards25519_XMD:SHA-512_ELL2_RO_", encodeDST: "edwards25519_XMD:SHA-512_ELL2_NU_", p: null, m: 1, k: 128, expand: "xmd", hash: null};
      r12.p = r11;
      r11 = r6[4];
      r11 = Reflect.apply(r7, r1, [r11]);
      r11 = r11.sha512;
      r12.hash = r11;
      r11 = make21409(r4);
      r11 = Reflect.apply(r13, r1, [r10, r11, r12]);
      r3.ed25519_hasher = r11;
      r4[20] = r8;
      r11 = H.globalValue("BigInt");
      r8 = "25063068953384623474111414158702152701244531502492656460079210482610430750235";
      r8 = Reflect.apply(r11, r1, [r8]);
      r4[21] = r8;
      r11 = H.globalValue("BigInt");
      r8 = "54469307008909316920995813868745141605393597292927456921205312896311721017578";
      r8 = Reflect.apply(r11, r1, [r8]);
      r4[22] = r8;
      r11 = H.globalValue("BigInt");
      r8 = "1159843021668779879193775521855586647937357759715417654439879720876111806838";
      r8 = Reflect.apply(r11, r1, [r8]);
      r4[23] = r8;
      r11 = H.globalValue("BigInt");
      r8 = "40440834346308536858101042469323190826248399146238708352240133220865137265952";
      r8 = Reflect.apply(r11, r1, [r8]);
      r4[24] = r8;
      r8 = make8682(r4);
      r4[25] = r8;
      r11 = H.globalValue("BigInt");
      r8 = "0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff";
      r8 = Reflect.apply(r11, r1, [r8]);
      r4[26] = r8;
      r8 = make8683(r4);
      r4[27] = r8;
      r4[31] = r1;
      r8 = r6[2];
      r8 = Reflect.apply(r7, r1, [r8]);
      r8 = r8.PrimeEdwardsPoint;
      r8 = H.derived(make8684(r4), r8); r11 = r8.prototype;
      r13 = r11;
      r12 = "fromAffine";
      r11 = make8685(r4);
      H.own(r8, r12, r11, false);
      r12 = "assertSame";
      r11 = make8686(r4);
      H.own(r13, r12, r11, false);
      r12 = "init";
      r11 = make8687(r4);
      H.own(r13, r12, r11, false);
      r12 = "fromBytes";
      r11 = make8688(r4);
      H.own(r8, r12, r11, false);
      r12 = "fromHex";
      r11 = make8689(r4);
      H.own(r8, r12, r11, false);
      r12 = "toBytes";
      r11 = make8690(r4);
      H.own(r13, r12, r11, false);
      r12 = "equals";
      r11 = make8691(r4);
      H.own(r13, r12, r11, false);
      r12 = "is0";
      r11 = make8692(r4);
      H.own(r13, r12, r11, false);
      r4[31] = r8;
      r4[32] = r8;
      r27 = r10.BASE;
      r11 = H.proto(r8);
      r13 = void 0;
      r28 = r13;
      r11 = Reflect.construct(r11, [r27], r8);
      r12 = H.EMPTY;
      if (r12 !== H.EMPTY) H.invalid('Repeated super call');
      r11 = H.isObject(r11) ? r11 : r13;
      H.own(r8, "BASE", r11);
      r27 = r10.ZERO;
      r10 = H.proto(r8);
      r11 = void 0;
      r28 = r11;
      r10 = Reflect.construct(r10, [r27], r8);
      if (r12 !== H.EMPTY) H.invalid('Repeated super call');
      r10 = H.isObject(r10) ? r10 : r11;
      H.own(r8, "ZERO", r10);
      H.own(r8, "Fp", r9);
      H.own(r8, "Fn", r5);
      r4[29] = r8;
      r10 = H.globalValue("Object");
      r9 = r10.freeze;
      r5 = r8.BASE;
      r5 = Reflect.apply(r9, r10, [r5]);
      r10 = H.globalValue("Object");
      r9 = r10.freeze;
      r5 = r8.ZERO;
      r5 = Reflect.apply(r9, r10, [r5]);
      r10 = H.globalValue("Object");
      r9 = r10.freeze;
      r5 = r8.prototype;
      r5 = Reflect.apply(r9, r10, [r5]);
      r9 = H.globalValue("Object");
      r5 = r9.freeze;
      r5 = Reflect.apply(r5, r9, [r8]);
      r10 = H.globalValue("Object");
      r9 = r10.freeze;
      r5 = {Point: null};
      r5.Point = r8;
      r5 = Reflect.apply(r9, r10, [r5]);
      r3.ristretto255 = r5;
      r10 = H.globalValue("Object");
      r9 = r10.freeze;
      r5 = {Point: null, hashToCurve: null, hashToScalar: null, deriveToCurve: null};
      r5.Point = r8;
      r11 = make8693(r4);
      r5.hashToCurve = r11;
      r11 = make8694(r4);
      r5.hashToScalar = r11;
      r11 = make8695(r4);
      r5.deriveToCurve = r11;
      r9 = Reflect.apply(r9, r10, [r5]);
      r3.ristretto255_hasher = r9;
      r4[30] = r9;
      r4 = r6[9];
      r4 = Reflect.apply(r7, r1, [r4]);
      r5 = r4.createOPRF;
      r4 = {name: "ristretto255-SHA512", Point: null, hash: null, hashToGroup: null, hashToScalar: null};
      r4.Point = r8;
      r10 = r6[4];
      r10 = Reflect.apply(r7, r1, [r10]);
      r10 = r10.sha512;
      r4.hash = r10;
      r10 = r9.hashToCurve;
      r4.hashToGroup = r10;
      r9 = r9.hashToScalar;
      r4.hashToScalar = r9;
      r4 = Reflect.apply(r5, r1, [r4]);
      r3.ristretto255_oprf = r4;
      r4 = r6[6];
      r4 = Reflect.apply(r7, r1, [r4]);
      r5 = r4.createFROST;
      r4 = {name: "FROST-RISTRETTO255-SHA512-v1", Point: null, hash: null};
      r4.Point = r8;
      r6 = r6[4];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r6.sha512;
      r4.hash = r6;
      r4 = Reflect.apply(r5, r1, [r4]);
      r3.ristretto255_FROST = r4;
      r5 = H.globalValue("Object");
      r4 = r5.freeze;
      r2 = ["0100000000000000000000000000000000000000000000000000000000000000", "c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac037a", "0000000000000000000000000000000000000000000000000000000000000080", "26e8958fc2b227b045c3f489f2ef98f0d5dfac05d3c63339b13802886d53fc05", "ecffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f", "26e8958fc2b227b045c3f489f2ef98f0d5dfac05d3c63339b13802886d53fc85", "0000000000000000000000000000000000000000000000000000000000000000", "c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac03fa"];
      r2 = Reflect.apply(r4, r5, [r2]);
      r3.ED25519_TORSION_SUBGROUP = r2;
      return r1;
    }, env);
  }

  // F8674 · ed25519_pow_2_252_3
  function make8674(env) {
    return H.capture(function ed25519_pow_2_252_3(arg1) {
      const global_BigInt = H.globalValue("BigInt");
      const value = global_BigInt(10);
      const global_BigInt2 = H.globalValue("BigInt");
      const value2 = global_BigInt2(20);
      const global_BigInt3 = H.globalValue("BigInt");
      const value3 = global_BigInt3(40);
      const global_BigInt4 = H.globalValue("BigInt");
      const value4 = global_BigInt4(80);
      const value5 = env[7];
      const value6 = arg1 * arg1;
      const value7 = value6 % value5;
      const value8 = value7 * arg1;
      const value9 = value8 % value5;
      const value10 = env[0];
      const value11 = env[1];
      const value12 = value11[1];
      const value13 = value10(value12);
      const get_pow2 = value13.pow2;
      const value14 = env[4];
      const value15 = get_pow2(value9, value14, value5);
      const value16 = value15 * value9;
      const value17 = value16 % value5;
      const value18 = value11[1];
      const value19 = value10(value18);
      const get_pow22 = value19.pow2;
      const value20 = env[3];
      const value21 = get_pow22(value17, value20, value5);
      const value22 = value21 * arg1;
      const value23 = value22 % value5;
      const value24 = value11[1];
      const value25 = value10(value24);
      const get_pow23 = value25.pow2;
      const value26 = env[6];
      const value27 = get_pow23(value23, value26, value5);
      const value28 = value27 * value23;
      const value29 = value28 % value5;
      const value30 = value11[1];
      const value31 = value10(value30);
      const get_pow24 = value31.pow2;
      const value32 = get_pow24(value29, value, value5);
      const value33 = value32 * value29;
      const value34 = value33 % value5;
      const value35 = value11[1];
      const value36 = value10(value35);
      const get_pow25 = value36.pow2;
      const value37 = get_pow25(value34, value2, value5);
      const value38 = value37 * value34;
      const value39 = value38 % value5;
      const value40 = value11[1];
      const value41 = value10(value40);
      const get_pow26 = value41.pow2;
      const value42 = get_pow26(value39, value3, value5);
      const value43 = value42 * value39;
      const value44 = value43 % value5;
      const value45 = value11[1];
      const value46 = value10(value45);
      const get_pow27 = value46.pow2;
      const value47 = get_pow27(value44, value4, value5);
      const value48 = value47 * value44;
      const value49 = value48 % value5;
      const value50 = value11[1];
      const value51 = value10(value50);
      const get_pow28 = value51.pow2;
      const value52 = get_pow28(value49, value4, value5);
      const value53 = value52 * value44;
      const value54 = value53 % value5;
      const value55 = value11[1];
      const value56 = value10(value55);
      const get_pow29 = value56.pow2;
      const value57 = get_pow29(value54, value, value5);
      const value58 = value57 * value29;
      const value59 = value58 % value5;
      const value60 = value11[1];
      const value61 = value10(value60);
      const get_pow210 = value61.pow2;
      const value62 = get_pow210(value59, value14, value5);
      const value63 = value62 * arg1;
      const value64 = value63 % value5;
      const value65 = {pow_p_5_8: null, b2: null};
      value65.pow_p_5_8 = value64;
      value65.b2 = value9;
      return value65;
    }, env);
  }

  // F8675 · adjustScalarBytes
  function make8675(env) {
    return H.capture(function adjustScalarBytes(arg1) {
      const value = arg1[0];
      const value2 = value & 248;
      arg1[0] = value2;
      const value3 = arg1[31];
      const value4 = value3 & 127;
      arg1[31] = value4;
      const value5 = arg1[31];
      const value6 = value5 | 64;
      arg1[31] = value6;
      return arg1;
    }, env);
  }

  // F8676 · uvRatio
  function make8676(env) {
    return H.capture(function uvRatio(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r2 = arg2;
            r7 = r5[7];
            r8 = r5[0];
            r6 = r5[1];
            r3 = r6[1];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r9 = r3.mod;
            r3 = r2 * r2;
            r3 = r3 * r2;
            r3 = Reflect.apply(r9, r0, [r3, r7]);
            r9 = r6[1];
            r9 = Reflect.apply(r8, r0, [r9]);
            r10 = r9.mod;
            r9 = r3 * r3;
            r9 = r9 * r2;
            r9 = Reflect.apply(r10, r0, [r9, r7]);
            r10 = r5[9];
            r9 = r4 * r9;
            r9 = Reflect.apply(r10, r0, [r9]);
            r10 = r9.pow_p_5_8;
            r9 = r6[1];
            r9 = Reflect.apply(r8, r0, [r9]);
            r9 = r9.mod;
            r3 = r4 * r3;
            r3 = r3 * r10;
            r3 = Reflect.apply(r9, r0, [r3, r7]);
            r9 = r6[1];
            r9 = Reflect.apply(r8, r0, [r9]);
            r9 = r9.mod;
            r2 = r2 * r3;
            r2 = r2 * r3;
            r2 = Reflect.apply(r9, r0, [r2, r7]);
            r9 = r6[1];
            r9 = Reflect.apply(r8, r0, [r9]);
            r9 = r9.mod;
            r11 = r5[10];
            r5 = r3 * r11;
            r5 = Reflect.apply(r9, r0, [r5, r7]);
            r9 = r6[1];
            r9 = Reflect.apply(r8, r0, [r9]);
            r10 = r9.mod;
            r9 = -r4;
            r9 = Reflect.apply(r10, r0, [r9, r7]);
            r1 = r2 === r9;
            r9 = r6[1];
            r9 = Reflect.apply(r8, r0, [r9]);
            r10 = r9.mod;
            r9 = -r4;
            r9 = r9 * r11;
            r9 = Reflect.apply(r10, r0, [r9, r7]);
            if (r1) { block = 250; continue; }
            if (!(r2 === r9)) { block = 253; continue; }
          case 250:
            r3 = r5;
          case 253:
            r5 = r6[1];
            r5 = Reflect.apply(r8, r0, [r5]);
            r5 = r5.isNegativeLE;
            r9 = Reflect.apply(r5, r0, [r3, r7]);
            r5 = r3;
            r3 = r5;
            if (!r9) { block = 307; continue; }
            r6 = r6[1];
            r6 = Reflect.apply(r8, r0, [r6]);
            r6 = r6.mod;
            r5 = -r5;
            r3 = Reflect.apply(r6, r0, [r5, r7]);
          case 307:
            r0 = r2 === r4;
            if (r0) { block = 317; continue; }
            r0 = r1;
          case 317:
            r2 = {isValid: null, value: null};
            r2.isValid = r0;
            r2.value = r3;
            return r2;
        }
      }
    }, env);
  }

  // F8677 · toMontgomery
  function make8677(env) {
    return H.capture(function toMontgomery(arg1) {
      const get_y = arg1.y;
      const value = env[13];
      const get_toBytes = value.toBytes;
      const get_div = value.div;
      const value2 = env[3];
      const value3 = value2 + get_y;
      const value4 = value2 - get_y;
      const value5 = Reflect.apply(get_div, value, [value3, value4]);
      return Reflect.apply(get_toBytes, value, [value5]);
    }, env);
  }

  // F8678 · toMontgomerySecret
  function make8678(env) {
    return H.capture(function toMontgomerySecret(arg1) {
      const value = env[12];
      const get_Fp = value.Fp;
      const get_BYTES = get_Fp.BYTES;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_abytes = value5.abytes;
      get_abytes(arg1, get_BYTES);
      const value6 = value3[4];
      const value7 = value2(value6);
      const get_sha512 = value7.sha512;
      const get_subarray = arg1.subarray;
      const value8 = Reflect.apply(get_subarray, arg1, [0, get_BYTES]);
      const value9 = get_sha512(value8);
      const value10 = value9[0];
      const value11 = value10 & 248;
      value9[0] = value11;
      const value12 = value9[31];
      const value13 = value12 & 127;
      value9[31] = value13;
      const value14 = value9[31];
      const value15 = value14 | 64;
      value9[31] = value15;
      const get_slice = value9.slice;
      return Reflect.apply(get_slice, value9, [0, get_BYTES]);
    }, env);
  }

  // F8679 · ed25519_domain
  function make8679(env) {
    return H.capture(function ed25519_domain(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arg2;
      r3 = r7.length;
      r0 = 255;
      if (!(r3 > r0)) {
        r3 = arg3;
        if (!(r3)) {
          r4 = r7.length;
          r0 = 0;
          if (!(!(r4 === r0))) {
            r4 = globalThis;
            r6 = H.globalValue("RangeError");
            r5 = void 0;
            r13 = "Ed25519ctx context must not be empty";
            r14 = r5;
            r4 = Reflect.construct(r6, [r13]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          }
        }
        r4 = env;
        r5 = r4[0];
        r4 = r4[1];
        r6 = r4[3];
        r2 = void 0;
        r6 = Reflect.apply(r5, r2, [r6]);
        r6 = r6.concatBytes;
        r4 = r4[5];
        r4 = Reflect.apply(r5, r2, [r4]);
        r5 = r4.asciiToBytes;
        r4 = "SigEd25519 no Ed25519 collisions";
        r5 = Reflect.apply(r5, r2, [r4]);
        r4 = globalThis;
        r9 = H.globalValue("Uint8Array");
        r0 = 0;
        if (r3) {
          r0 = 1;
        }
        r10 = arg1;
        r3 = [];
        r3[0] = r0;
        r8 = r7.length;
        r3[1] = r8;
        r8 = void 0;
        r14 = r8;
        r13 = r3;
        r3 = Reflect.construct(r9, [r13]);
        r12 = H.isObject(r3) ? r3 : r8;
        r14 = void 0;
        r13 = r5;
        r11 = r7;
        r3 = Reflect.apply(r6, r14, [r13, r12, r11, r10]);
        return r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("RangeError");
      r4 = void 0;
      r13 = "Context is too big";
      r14 = r4;
      r3 = Reflect.construct(r5, [r13]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8680 · _map_to_curve_elligator2_curve25519
  function make8680(env) {
    return H.capture(function _map_to_curve_elligator2_curve25519(arg1) {
      const value = env[13];
      const get_sqr = value.sqr;
      const value2 = Reflect.apply(get_sqr, value, [arg1]);
      const get_mul = value.mul;
      const value3 = env[4];
      const value4 = Reflect.apply(get_mul, value, [value2, value3]);
      const get_add = value.add;
      const get_ONE = value.ONE;
      const value5 = Reflect.apply(get_add, value, [value4, get_ONE]);
      const get_neg = value.neg;
      const value6 = env[17];
      const value7 = Reflect.apply(get_neg, value, [value6]);
      const get_sqr2 = value.sqr;
      const value8 = Reflect.apply(get_sqr2, value, [value5]);
      const get_mul2 = value.mul;
      const value9 = Reflect.apply(get_mul2, value, [value8, value5]);
      const get_mul3 = value.mul;
      const value10 = Reflect.apply(get_mul3, value, [value4, value6]);
      const get_mul4 = value.mul;
      const value11 = Reflect.apply(get_mul4, value, [value10, value7]);
      const get_add2 = value.add;
      const value12 = Reflect.apply(get_add2, value, [value11, value8]);
      const get_mul5 = value.mul;
      const value13 = Reflect.apply(get_mul5, value, [value12, value7]);
      const get_sqr3 = value.sqr;
      const value14 = Reflect.apply(get_sqr3, value, [value9]);
      const get_sqr4 = value.sqr;
      const value15 = Reflect.apply(get_sqr4, value, [value14]);
      const get_mul6 = value.mul;
      const value16 = Reflect.apply(get_mul6, value, [value14, value9]);
      const get_mul7 = value.mul;
      const value17 = Reflect.apply(get_mul7, value, [value16, value13]);
      const get_mul8 = value.mul;
      const value18 = Reflect.apply(get_mul8, value, [value15, value17]);
      const value19 = env[9];
      const value20 = value19(value18);
      const get_pow_p_5_8 = value20.pow_p_5_8;
      const get_mul9 = value.mul;
      const value21 = Reflect.apply(get_mul9, value, [get_pow_p_5_8, value17]);
      const get_mul10 = value.mul;
      const value22 = env[16];
      const value23 = Reflect.apply(get_mul10, value, [value21, value22]);
      const get_sqr5 = value.sqr;
      const value24 = Reflect.apply(get_sqr5, value, [value21]);
      const get_mul11 = value.mul;
      const value25 = Reflect.apply(get_mul11, value, [value24, value9]);
      const get_eql = value.eql;
      const value26 = Reflect.apply(get_eql, value, [value25, value13]);
      const get_cmov = value.cmov;
      const value27 = Reflect.apply(get_cmov, value, [value23, value21, value26]);
      const get_mul12 = value.mul;
      const value28 = Reflect.apply(get_mul12, value, [value7, value4]);
      const get_mul13 = value.mul;
      const value29 = Reflect.apply(get_mul13, value, [value21, arg1]);
      const get_mul14 = value.mul;
      const value30 = env[15];
      const value31 = Reflect.apply(get_mul14, value, [value29, value30]);
      const get_mul15 = value.mul;
      const value32 = Reflect.apply(get_mul15, value, [value31, value22]);
      const get_mul16 = value.mul;
      const value33 = Reflect.apply(get_mul16, value, [value13, value4]);
      const get_sqr6 = value.sqr;
      const value34 = Reflect.apply(get_sqr6, value, [value31]);
      const get_mul17 = value.mul;
      const value35 = Reflect.apply(get_mul17, value, [value34, value9]);
      const get_eql2 = value.eql;
      const value36 = Reflect.apply(get_eql2, value, [value35, value33]);
      const get_cmov2 = value.cmov;
      const value37 = Reflect.apply(get_cmov2, value, [value32, value31, value36]);
      const get_sqr7 = value.sqr;
      const value38 = Reflect.apply(get_sqr7, value, [value27]);
      const get_mul18 = value.mul;
      const value39 = Reflect.apply(get_mul18, value, [value38, value9]);
      const get_eql3 = value.eql;
      const value40 = Reflect.apply(get_eql3, value, [value39, value13]);
      const get_cmov3 = value.cmov;
      const value41 = Reflect.apply(get_cmov3, value, [value28, value7, value40]);
      const get_cmov4 = value.cmov;
      const value42 = Reflect.apply(get_cmov4, value, [value37, value27, value40]);
      const get_isOdd = value.isOdd;
      const value43 = Reflect.apply(get_isOdd, value, [value42]);
      const get_cmov5 = value.cmov;
      const get_neg2 = value.neg;
      const value44 = Reflect.apply(get_neg2, value, [value42]);
      const value45 = value40 !== value43;
      const value46 = Reflect.apply(get_cmov5, value, [value42, value44, value45]);
      const value47 = {xMn: null, xMd: null, yMn: null, yMd: null};
      value47.xMn = value41;
      value47.xMd = value5;
      value47.yMn = value46;
      const value48 = env[3];
      value47.yMd = value48;
      return value47;
    }, env);
  }

  // F8681 · calcElligatorRistrettoMap
  function make8681(env) {
    return H.capture(function calcElligatorRistrettoMap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = env;
      r10 = arg1;
      r3 = r2[8];
      r11 = r3.d;
      r9 = r2[13];
      r4 = r9.mul;
      r5 = r9.mulN;
      r3 = r2[20];
      r3 = Reflect.apply(r5, r9, [r3, r10]);
      r12 = Reflect.apply(r4, r9, [r3, r10]);
      r5 = r9.mul;
      r3 = r9.addN;
      r6 = r2[3];
      r4 = Reflect.apply(r3, r9, [r12, r6]);
      r3 = r2[23];
      r5 = Reflect.apply(r5, r9, [r4, r3]);
      r3 = globalThis;
      r3 = H.globalValue("BigInt");
      r0 = -1;
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, [r0]);
      r8 = r9.mul;
      r7 = r9.subN;
      r3 = r9.mulN;
      r3 = Reflect.apply(r3, r9, [r11, r12]);
      r7 = Reflect.apply(r7, r9, [r4, r3]);
      r3 = r9.add;
      r3 = Reflect.apply(r3, r9, [r12, r11]);
      r8 = Reflect.apply(r8, r9, [r7, r3]);
      r3 = r2[11];
      r5 = Reflect.apply(r3, r1, [r5, r8]);
      r3 = r5.isValid;
      r7 = r5.value;
      r5 = r9.mul;
      r11 = Reflect.apply(r5, r9, [r7, r10]);
      r5 = r9.isOdd;
      r10 = Reflect.apply(r5, r9, [r11]);
      r5 = r11;
      if (!(r10)) {
        r10 = r9.neg;
        r5 = Reflect.apply(r10, r9, [r11]);
      }
      r10 = r7;
      if (!(r3)) {
        r10 = r5;
      }
      r11 = r4;
      if (!(r3)) {
        r11 = r12;
      }
      r4 = r9.sub;
      r7 = r9.mulN;
      r5 = r9.mulN;
      r3 = r9.subN;
      r3 = Reflect.apply(r3, r9, [r12, r6]);
      r5 = Reflect.apply(r5, r9, [r11, r3]);
      r3 = r2[24];
      r3 = Reflect.apply(r7, r9, [r5, r3]);
      r7 = Reflect.apply(r4, r9, [r3, r8]);
      r3 = r9.sqrN;
      r5 = Reflect.apply(r3, r9, [r10]);
      r4 = r9.mul;
      r3 = r9.addN;
      r3 = Reflect.apply(r3, r9, [r10, r10]);
      r8 = Reflect.apply(r4, r9, [r3, r8]);
      r4 = r9.mul;
      r3 = r2[21];
      r10 = Reflect.apply(r4, r9, [r7, r3]);
      r3 = r9.sub;
      r3 = Reflect.apply(r3, r9, [r6, r5]);
      r4 = r9.add;
      r4 = Reflect.apply(r4, r9, [r6, r5]);
      r7 = r2[12];
      r2 = r9.mul;
      r6 = Reflect.apply(r2, r9, [r8, r4]);
      r2 = r9.mul;
      r5 = Reflect.apply(r2, r9, [r3, r10]);
      r2 = r9.mul;
      r14 = Reflect.apply(r2, r9, [r10, r4]);
      r2 = r9.mul;
      r13 = Reflect.apply(r2, r9, [r8, r3]);
      r3 = void 0;
      r17 = r3;
      r16 = r6;
      r15 = r5;
      r2 = Reflect.construct(r7, [r16, r15, r14, r13]);
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F8682 · invertSqrt
  function make8682(env) {
    return H.capture(function invertSqrt(arg1) {
    }, env);
  }

  // F8683 · bytes255ToNumberLE
  function make8683(env) {
    return H.capture(function bytes255ToNumberLE(arg1) {
    }, env);
  }

  // F8684 · _RistrettoPoint
  function make8684(env) {
    return H.capture(function _RistrettoPoint(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[32];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F8685 · fromAffine
  function make8685(env) {
    return H.capture(function fromAffine(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = env;
      r3 = r0[31];
      r4 = r0[12];
      r2 = r4.fromAffine;
      r1 = arg1;
      r2 = Reflect.apply(r2, r4, [r1]);
      r1 = void 0;
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r1 = H.invalid(r5);
      }
      r0 = r0[32];
      r0 = H.proto(r0);
      r1 = void 0;
      r6 = r1;
      r5 = r2;
      r0 = Reflect.construct(r0, [r5], r3);
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F8686 · assertSame
  function make8686(env) {
    return H.capture(function assertSame(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[31];
      r1 = arg1;
      r0 = r1 instanceof r2;
      if (!(r0)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r4 = "RistrettoPoint expected";
        r5 = r2;
        r1 = Reflect.construct(r3, [r4]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F8687 · init
  function make8687(env) {
    return H.capture(function init(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[31];
      r1 = void 0;
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r1 = H.invalid(r4);
      }
      r4 = arg1;
      r0 = r0[32];
      r0 = H.proto(r0);
      r1 = void 0;
      r5 = r1;
      r0 = Reflect.construct(r0, [r4], r3);
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F8688 · fromBytes
  function make8688(env) {
    return H.capture(function fromBytes(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r2 = env;
      r6 = arg1;
      r5 = r2[0];
      r4 = r2[1];
      r3 = r4[3];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.abytes;
      r0 = 32;
      r3 = Reflect.apply(r3, r1, [r6, r0]);
      r3 = r2[8];
      r14 = r3.a;
      r13 = r3.d;
      r3 = r2[27];
      if (!(typeof r3 === "function")) {
        r18 = "Trying to call a non-function";
        r3 = H.invalid(r18);
      }
      r3 = r2[13];
      r8 = r3.create;
      r7 = r4[5];
      r7 = Reflect.apply(r5, r1, [r7]);
      r7 = r7.bytesToNumberLE;
      r9 = Reflect.apply(r7, r1, [r6]);
      r7 = r2[26];
      r7 = r9 & r7;
      r10 = Reflect.apply(r8, r3, [r7]);
      r4 = r4[5];
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.equalBytes;
      r4 = r3.toBytes;
      r4 = Reflect.apply(r4, r3, [r10]);
      r4 = Reflect.apply(r5, r1, [r4, r6]);
      if (r4) {
        r4 = r3.isOdd;
        r4 = Reflect.apply(r4, r3, [r10]);
        if (!(r4)) {
          r4 = r3.sqr;
          r6 = Reflect.apply(r4, r3, [r10]);
          r5 = r3.add;
          r9 = r2[3];
          r4 = r3.mulN;
          r4 = Reflect.apply(r4, r3, [r14, r6]);
          r8 = Reflect.apply(r5, r3, [r9, r4]);
          r5 = r3.sub;
          r4 = r3.mulN;
          r4 = Reflect.apply(r4, r3, [r14, r6]);
          r6 = Reflect.apply(r5, r3, [r9, r4]);
          r4 = r3.sqr;
          r12 = Reflect.apply(r4, r3, [r8]);
          r4 = r3.sqr;
          r11 = Reflect.apply(r4, r3, [r6]);
          r5 = r3.sub;
          r7 = r3.mulN;
          r4 = r3.mulN;
          r4 = Reflect.apply(r4, r3, [r14, r13]);
          r4 = Reflect.apply(r7, r3, [r4, r12]);
          r7 = Reflect.apply(r5, r3, [r4, r11]);
          r4 = r2[25];
          r5 = r3.mul;
          r5 = Reflect.apply(r5, r3, [r7, r11]);
          if (!(typeof r4 === "function")) {
            r18 = "Trying to call a non-function";
            r4 = H.invalid(r18);
          }
          r4 = r2[11];
          r5 = Reflect.apply(r4, r1, [r9, r5]);
          r4 = r5.isValid;
          r11 = r5.value;
          r5 = r3.mul;
          r9 = Reflect.apply(r5, r3, [r11, r6]);
          r6 = r3.mul;
          r5 = r3.mulN;
          r5 = Reflect.apply(r5, r3, [r11, r9]);
          r7 = Reflect.apply(r6, r3, [r5, r7]);
          r6 = r3.mul;
          r5 = r3.addN;
          r5 = Reflect.apply(r5, r3, [r10, r10]);
          r9 = Reflect.apply(r6, r3, [r5, r9]);
          r5 = r3.isOdd;
          r6 = Reflect.apply(r5, r3, [r9]);
          r5 = r9;
          if (r6) {
            r6 = r3.neg;
            r5 = Reflect.apply(r6, r3, [r9]);
          }
          r6 = r3.mul;
          r9 = Reflect.apply(r6, r3, [r8, r7]);
          r6 = r3.mul;
          r8 = Reflect.apply(r6, r3, [r5, r9]);
          r7 = r5;
          if (r4) {
            r4 = r3.isOdd;
            r4 = Reflect.apply(r4, r3, [r8]);
            if (!(r4)) {
              r4 = r3.is0;
              r4 = Reflect.apply(r4, r3, [r9]);
              if (!(r4)) {
                r5 = r2[31];
                r6 = r2[12];
                r16 = r3.ONE;
                r4 = void 0;
                r19 = r4;
                r18 = r7;
                r17 = r9;
                r15 = r8;
                r3 = Reflect.construct(r6, [r18, r17, r16, r15]);
                r6 = void 0;
                if (!(typeof r5 === "function")) {
                  r18 = "Trying to call a non-function";
                  r6 = H.invalid(r18);
                }
                r18 = H.isObject(r3) ? r3 : r4;
                r2 = r2[32];
                r2 = H.proto(r2);
                r3 = void 0;
                r19 = r3;
                r2 = Reflect.construct(r2, [r18], r5);
                r4 = H.EMPTY;
                if (r4 !== H.EMPTY) H.invalid('Repeated super call');
                r2 = H.isObject(r2) ? r2 : r3;
                return r2;
              }
            }
          }
          r2 = globalThis;
          r4 = H.globalValue("Error");
          r3 = void 0;
          r18 = "invalid ristretto255 encoding 2";
          r19 = r3;
          r2 = Reflect.construct(r4, [r18]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r18 = "invalid ristretto255 encoding 1";
      r19 = r3;
      r2 = Reflect.construct(r4, [r18]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8689 · fromHex
  function make8689(env) {
    return H.capture(function fromHex(arg1) {
      "use strict";
      const value = env[31];
      const get_fromBytes = value.fromBytes;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_hexToBytes = value5.hexToBytes;
      const value6 = get_hexToBytes(arg1);
      return Reflect.apply(get_fromBytes, value, [value6]);
    }, env);
  }

  // F8690 · toBytes
  function make8690(env) {
    return H.capture(function toBytes() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = env;
      r1 = this;
      r1 = r1.ep;
      r12 = r1.X;
      r5 = r1.Y;
      r6 = r1.Z;
      r7 = r1.T;
      r3 = r9[13];
      r4 = r3.mul;
      r1 = r3.add;
      r2 = Reflect.apply(r1, r3, [r6, r5]);
      r1 = r3.sub;
      r1 = Reflect.apply(r1, r3, [r6, r5]);
      r8 = Reflect.apply(r4, r3, [r2, r1]);
      r1 = r3.mul;
      r4 = Reflect.apply(r1, r3, [r12, r5]);
      r1 = r3.sqr;
      r10 = Reflect.apply(r1, r3, [r4]);
      r1 = r9[25];
      r2 = r3.mul;
      r10 = Reflect.apply(r2, r3, [r8, r10]);
      if (!(typeof r1 === "function")) {
        r14 = "Trying to call a non-function";
        r1 = H.invalid(r14);
      }
      r2 = r9[11];
      r1 = r9[3];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1, r10]);
      r2 = r1.value;
      r1 = r3.mul;
      r11 = Reflect.apply(r1, r3, [r2, r8]);
      r1 = r3.mul;
      r2 = Reflect.apply(r1, r3, [r2, r4]);
      r4 = r3.mul;
      r1 = r3.mulN;
      r1 = Reflect.apply(r1, r3, [r11, r2]);
      r8 = Reflect.apply(r4, r3, [r1, r7]);
      r4 = r3.isOdd;
      r1 = r3.mul;
      r1 = Reflect.apply(r1, r3, [r7, r8]);
      r1 = Reflect.apply(r4, r3, [r1]);
      r4 = r2;
      r2 = r5;
      r7 = r12;
      if (r1) {
        r1 = r3.mul;
        r10 = r9[20];
        r7 = Reflect.apply(r1, r3, [r5, r10]);
        r5 = r3.mul;
        r2 = Reflect.apply(r5, r3, [r12, r10]);
        r10 = r3.mul;
        r9 = r9[22];
        r4 = Reflect.apply(r10, r3, [r11, r9]);
      }
      r5 = r3.isOdd;
      r1 = r3.mul;
      r1 = Reflect.apply(r1, r3, [r7, r8]);
      r1 = Reflect.apply(r5, r3, [r1]);
      r5 = r2;
      if (r1) {
        r1 = r3.neg;
        r5 = Reflect.apply(r1, r3, [r2]);
      }
      r2 = r3.mul;
      r1 = r3.subN;
      r1 = Reflect.apply(r1, r3, [r6, r5]);
      r4 = Reflect.apply(r2, r3, [r1, r4]);
      r1 = r3.isOdd;
      r1 = Reflect.apply(r1, r3, [r4]);
      r2 = r4;
      if (r1) {
        r1 = r3.neg;
        r2 = Reflect.apply(r1, r3, [r4]);
      }
      r1 = r3.toBytes;
      r1 = Reflect.apply(r1, r3, [r2]);
      return r1;
    }, env);
  }

  // F8691 · equals
  function make8691(env) {
    return H.capture(function equals(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = this;
      r0 = arg1;
      r2 = r1.assertSame;
      r2 = Reflect.apply(r2, r1, [r0]);
      r1 = r1.ep;
      r6 = r1.X;
      r7 = r1.Y;
      r0 = r0.ep;
      r5 = r0.X;
      r2 = r0.Y;
      r0 = env;
      r4 = r0[13];
      r3 = r4.eql;
      r0 = r4.mul;
      r1 = Reflect.apply(r0, r4, [r6, r2]);
      r0 = r4.mul;
      r0 = Reflect.apply(r0, r4, [r7, r5]);
      r0 = Reflect.apply(r3, r4, [r1, r0]);
      r3 = r4.eql;
      r1 = r4.mul;
      r2 = Reflect.apply(r1, r4, [r7, r2]);
      r1 = r4.mul;
      r1 = Reflect.apply(r1, r4, [r6, r5]);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      if (!(r0)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F8692 · is0
  function make8692(env) {
    return H.capture(function is0() {
      "use strict";
      const get_equals = this.equals;
      const value = env[31];
      const get_ZERO = value.ZERO;
      return Reflect.apply(get_equals, this, [get_ZERO]);
    }, env);
  }

  // F8693 · hashToCurve
  function make8693(env) {
    return H.capture(function hashToCurve(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get__getDST = value4._getDST;
      const value5 = get__getDST("ristretto255_XMD:SHA-512_R255MAP_RO_", arg2);
      const value6 = value2[8];
      const value7 = value(value6);
      const get_expand_message_xmd = value7.expand_message_xmd;
      const value8 = value2[4];
      const value9 = value(value8);
      const get_sha512 = value9.sha512;
      const value10 = value2[8];
      const value11 = value(value10);
      const get__getAllowEmptyDST = value11._getAllowEmptyDST;
      const value12 = get__getAllowEmptyDST(arg2);
      const value13 = get_expand_message_xmd(arg1, value5, 64, get_sha512, value12);
      const value14 = env[30];
      const get_deriveToCurve = value14.deriveToCurve;
      return Reflect.apply(get_deriveToCurve, value14, [value13]);
    }, env);
  }

  // F8694 · hashToScalar
  function make8694(env) {
    return H.capture(function hashToScalar(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get__getDST = value4._getDST;
      const value5 = value2[8];
      const value6 = value(value5);
      const get__DST_scalar = value6._DST_scalar;
      const value7 = get__getDST(get__DST_scalar, arg2);
      const value8 = value2[8];
      const value9 = value(value8);
      const get_expand_message_xmd = value9.expand_message_xmd;
      const value10 = value2[4];
      const value11 = value(value10);
      const get_sha512 = value11.sha512;
      const value12 = value2[8];
      const value13 = value(value12);
      const get__getAllowEmptyDST = value13._getAllowEmptyDST;
      const value14 = get__getAllowEmptyDST(arg2);
      const value15 = get_expand_message_xmd(arg1, value7, 64, get_sha512, value14);
      const value16 = env[14];
      const get_create = value16.create;
      const value17 = value2[5];
      const value18 = value(value17);
      const get_bytesToNumberLE = value18.bytesToNumberLE;
      const value19 = get_bytesToNumberLE(value15);
      return Reflect.apply(get_create, value16, [value19]);
    }, env);
  }

  // F8695 · deriveToCurve
  function make8695(env) {
    return H.capture(function deriveToCurve(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r13 = arg1;
      r12 = r4[0];
      r5 = r4[1];
      r6 = r5[3];
      r3 = void 0;
      r6 = Reflect.apply(r12, r3, [r6]);
      r6 = r6.abytes;
      r0 = 64;
      r6 = Reflect.apply(r6, r3, [r13, r0]);
      r7 = r4[27];
      r6 = r13.subarray;
      r1 = 32;
      r2 = 0;
      r10 = Reflect.apply(r6, r13, [r2, r1]);
      if (!(typeof r7 === "function")) {
        r15 = "Trying to call a non-function";
        r6 = H.invalid(r15);
      }
      r9 = r4[13];
      r8 = r9.create;
      r6 = r5[5];
      r6 = Reflect.apply(r12, r3, [r6]);
      r6 = r6.bytesToNumberLE;
      r6 = Reflect.apply(r6, r3, [r10]);
      r10 = r4[26];
      r6 = r6 & r10;
      r8 = Reflect.apply(r8, r9, [r6]);
      r6 = r4[28];
      r8 = Reflect.apply(r6, r3, [r8]);
      r11 = r13.subarray;
      r11 = Reflect.apply(r11, r13, [r1, r0]);
      if (!(typeof r7 === "function")) {
        r15 = "Trying to call a non-function";
        r7 = H.invalid(r15);
      }
      r7 = r9.create;
      r5 = r5[5];
      r5 = Reflect.apply(r12, r3, [r5]);
      r5 = r5.bytesToNumberLE;
      r5 = Reflect.apply(r5, r3, [r11]);
      r5 = r5 & r10;
      r5 = Reflect.apply(r7, r9, [r5]);
      r6 = Reflect.apply(r6, r3, [r5]);
      r7 = r4[29];
      r5 = r8.add;
      r6 = Reflect.apply(r5, r8, [r6]);
      r5 = void 0;
      if (!(typeof r7 === "function")) {
        r15 = "Trying to call a non-function";
        r5 = H.invalid(r15);
      }
      r4 = r4[32];
      r4 = H.proto(r4);
      r5 = void 0;
      r16 = r5;
      r15 = r6;
      r4 = Reflect.construct(r4, [r15], r7);
      r6 = H.EMPTY;
      if (r6 !== H.EMPTY) H.invalid('Repeated super call');
      r4 = H.isObject(r4) ? r4 : r5;
      return r4;
    }, env);
  }

  // F21406 · validatePoint
  function make21406(env) {
    return H.capture(function validatePoint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = r2.assertValidity;
      r1 = Reflect.apply(r1, r2, []);
      r1 = r2.isTorsionFree;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("RangeError");
        r2 = void 0;
        r4 = "bad point: not torsion-free";
        r5 = r2;
        r1 = Reflect.construct(r3, [r4]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21407 · powPminus2
  function make21407(env) {
    return H.capture(function powPminus2(arg1) {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = value(arg1);
      const get_pow_p_5_8 = value2.pow_p_5_8;
      const get_b2 = value2.b2;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[1];
      const value6 = value3(value5);
      const get_mod = value6.mod;
      const value7 = value4[1];
      const value8 = value3(value7);
      const get_pow2 = value8.pow2;
      const value9 = get_p[5];
      const value10 = env[0];
      const value11 = get_pow2(get_pow_p_5_8, value9, value10);
      const value12 = value11 * get_b2;
      return get_mod(value12, value10);
    }, env);
  }

  // F21408 · scalarMultBase
  function make21408(env) {
    return H.capture(function scalarMultBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env.p;
      r10 = r2[0];
      r8 = r2[1];
      r1 = r8[1];
      r0 = void 0;
      r1 = Reflect.apply(r10, r0, [r1]);
      r5 = r1.mod;
      r4 = r2[12];
      r1 = r4.Fn;
      r3 = r1.ORDER;
      r1 = arg1;
      r6 = Reflect.apply(r5, r0, [r1, r3]);
      r1 = r2[2];
      if (!(r6 === r1)) {
        r3 = env;
        r5 = r4.BASE;
        r4 = r5.multiply;
        r6 = Reflect.apply(r4, r5, [r6]);
        r4 = r8[1];
        r4 = Reflect.apply(r10, r0, [r4]);
        r4 = r4.mod;
        r7 = r6.Z;
        r5 = r6.Y;
        r5 = r7 + r5;
        r7 = r8[1];
        r7 = Reflect.apply(r10, r0, [r7]);
        r7 = r7.mod;
        r9 = r6.Z;
        r6 = r6.Y;
        r6 = r9 - r6;
        r3 = r3[0];
        r7 = Reflect.apply(r7, r0, [r6, r3]);
        r6 = r2[9];
        r6 = Reflect.apply(r6, r0, [r7]);
        r9 = r6.pow_p_5_8;
        r7 = r6.b2;
        r6 = r8[1];
        r6 = Reflect.apply(r10, r0, [r6]);
        r6 = r6.mod;
        r8 = r8[1];
        r8 = Reflect.apply(r10, r0, [r8]);
        r8 = r8.pow2;
        r2 = r2[5];
        r2 = Reflect.apply(r8, r0, [r9, r2, r3]);
        r2 = r2 * r7;
        r2 = Reflect.apply(r6, r0, [r2, r3]);
        r2 = r5 * r2;
        r2 = Reflect.apply(r4, r0, [r2, r3]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F21409
  function make21409(env) {
    return H.capture(function fn21409(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r3 = env;
      r4 = arg1;
      r5 = r4[0];
      r4 = r3[18];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r5]);
      r10 = r4.xMn;
      r5 = r4.xMd;
      r6 = r4.yMn;
      r8 = r4.yMd;
      r7 = r3[13];
      r4 = r7.mul;
      r9 = Reflect.apply(r4, r7, [r10, r8]);
      r8 = r7.mul;
      r4 = r3[19];
      r9 = Reflect.apply(r8, r7, [r9, r4]);
      r4 = r7.mul;
      r8 = Reflect.apply(r4, r7, [r5, r6]);
      r4 = r7.sub;
      r6 = Reflect.apply(r4, r7, [r10, r5]);
      r4 = r7.add;
      r11 = Reflect.apply(r4, r7, [r10, r5]);
      r4 = r7.mul;
      r10 = Reflect.apply(r4, r7, [r8, r11]);
      r5 = r7.eql;
      r4 = r7.ZERO;
      r10 = Reflect.apply(r5, r7, [r10, r4]);
      r5 = r7.cmov;
      r4 = r7.ZERO;
      r9 = Reflect.apply(r5, r7, [r9, r4, r10]);
      r5 = r7.cmov;
      r4 = r7.ONE;
      r8 = Reflect.apply(r5, r7, [r8, r4, r10]);
      r5 = r7.cmov;
      r4 = r7.ONE;
      r6 = Reflect.apply(r5, r7, [r6, r4, r10]);
      r5 = r7.cmov;
      r4 = r7.ONE;
      r5 = Reflect.apply(r5, r7, [r11, r4, r10]);
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[1];
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.FpInvertBatch;
      r3 = [];
      r3[0] = r8;
      r3[1] = r5;
      r0 = true;
      r5 = Reflect.apply(r4, r1, [r7, r3, r0]);
      r4 = r5;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r8 = r3;
      r0 = r8 === r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r10 = r3;
        r2 = r10 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {x: null, y: null};
      r4 = r7.mul;
      r4 = Reflect.apply(r4, r7, [r9, r8]);
      r3.x = r4;
      r4 = r7.mul;
      r4 = Reflect.apply(r4, r7, [r6, r5]);
      r3.y = r4;
      return r3;
    }, env);
  }

  return make1148(void 0);
};
