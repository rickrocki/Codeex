// Metro 1140 · SHA256
module.exports = function(H) {
  // F1141
  function make1141(env) {
    return H.capture(function module1140(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = H.scope(env);
            r21 = metroRequire;
            r17[0] = r21;
            r18 = exports;
            r19 = dependencies;
            r17[1] = r19;
            r20 = make8485(r17);
            r17[6] = r20;
            r20 = make8486(r17);
            r17[7] = r20;
            r20 = make8487(r17);
            r17[8] = r20;
            r20 = make8488(r17);
            r17[16] = r20;
            r20 = make8489(r17);
            r17[17] = r20;
            r20 = make8490(r17);
            r17[18] = r20;
            r20 = globalThis;
            r25 = H.globalValue("Object");
            r24 = r25.defineProperty;
            r23 = "__esModule";
            r22 = {value: true};
            r22 = Reflect.apply(r24, r25, [r18, r23, r22]);
            r15 = void 0;
            r18._SHA224 = r15;
            r18._SHA256 = r15;
            r18._SHA384 = r15;
            r18._SHA512 = r15;
            r18._SHA512_224 = r15;
            r18._SHA512_256 = r15;
            r18.sha224 = r15;
            r18.sha256 = r15;
            r18.sha384 = r15;
            r18.sha512 = r15;
            r18.sha512_224 = r15;
            r18.sha512_256 = r15;
            r22 = r19[0];
            r22 = Reflect.apply(r21, r15, [r22]);
            r24 = r22._primeRoots;
            r22 = H.globalValue("Int32Array");
            r25 = void 0;
            r10 = 64;
            r40 = r25;
            r39 = r10;
            r22 = Reflect.construct(r22, [r39]);
            r23 = H.globalValue("Math");
            r23 = r23.cbrt;
            r9 = -366505483;
            r22 = H.isObject(r22) ? r22 : r25;
            r22 = Reflect.apply(r24, r15, [r22, r23, r9]);
            r17[2] = r22;
            r24 = H.globalValue("Int32Array");
            r22 = H.globalValue("ArrayBuffer");
            r25 = void 0;
            r40 = r25;
            r39 = r10;
            r22 = Reflect.construct(r22, [r39]);
            r23 = void 0;
            r39 = H.isObject(r22) ? r22 : r25;
            r40 = r23;
            r22 = Reflect.construct(r24, [r39]);
            r22 = H.isObject(r22) ? r22 : r23;
            r17[3] = r22;
            r16 = false;
            r17[4] = r16;
            r22 = H.globalValue("Int32Array");
            r23 = void 0;
            r39 = 8;
            r40 = r23;
            r22 = Reflect.construct(r22, [r39]);
            r22 = H.isObject(r22) ? r22 : r23;
            r17[5] = r22;
            r22 = r19[0];
            r22 = Reflect.apply(r21, r15, [r22]);
            r23 = r22.HashMD;
            r23 = H.derived(make8491(r17), r23); r22 = r23.prototype;
            r24 = r22;
            r29 = "get";
            r22 = make8492(r15);
            H.own(r24, r29, r22, false);
            r28 = "_cloneInto";
            r22 = make8493(r15);
            H.own(r24, r28, r22, false);
            r27 = "process";
            r22 = make8494(r17);
            H.own(r24, r27, r22, false);
            r26 = "roundClean";
            r22 = make8495(r17);
            H.own(r24, r26, r22, false);
            r25 = "destroy";
            r22 = make8496(r15);
            H.own(r24, r25, r22, false);
            r17[25] = r23;
            r22 = H.derived(make8497(r17), r23);
            r17[26] = r22;
            r17[9] = r22;
            r18._SHA256 = r22;
            r22 = H.derived(make8498(r17), r23);
            r17[27] = r22;
            r17[10] = r22;
            r18._SHA224 = r22;
            r22 = H.globalValue("Uint32Array");
            r23 = void 0;
            r14 = 160;
            r40 = r23;
            r39 = r14;
            r22 = Reflect.construct(r22, [r39]);
            r22 = H.isObject(r22) ? r22 : r23;
            r31 = H.globalValue("BigInt");
            r9 = 2;
            r30 = Reflect.apply(r31, r15, [r9]);
            r10 = 3;
            r24 = Reflect.apply(r31, r15, [r10]);
            r5 = 4294967296.0;
            r23 = Reflect.apply(r31, r15, [r5]);
            r5 = 1;
            r11 = 192;
            r12 = 1099511627776.0;
            r13 = 24;
            r7 = 0;
            r6 = r9;
          case 565:
            r3 = r6 % r9;
            r8 = r7;
            r4 = r6;
            r0 = r9;
            r2 = r0;
            if (!r3) { block = 601; continue; }
          case 584:
            r1 = r0 + r5;
            r3 = r4 % r1;
            r0 = r1;
            r2 = r0;
            if (r3) { block = 584; continue; }
          case 601:
            r3 = r8;
            if (r2 < r4) { block = 753; continue; }
            r33 = Reflect.apply(r31, r15, [r4]);
            r32 = Reflect.apply(r31, r15, [r11]);
            r34 = r33 << r32;
            r33 = H.globalValue("Math");
            r32 = r33.ceil;
            r36 = H.globalValue("Math");
            r35 = r36.cbrt;
            r35 = Reflect.apply(r35, r36, [r4]);
            r2 = r35 * r12;
            r32 = Reflect.apply(r32, r33, [r2]);
            r33 = Reflect.apply(r31, r15, [r32]);
            r32 = Reflect.apply(r31, r15, [r13]);
            r33 = r33 << r32;
          case 677:
            r35 = r30 * r33;
            r32 = r33 * r33;
            r32 = r34 / r32;
            r32 = r35 + r32;
            r35 = r32 / r24;
            r32 = r33;
            r33 = r35;
            if (r33 < r32) { block = 677; continue; }
            r2 = r8 + r5;
            r34 = H.globalValue("Number");
            r33 = r32 / r23;
            r33 = Reflect.apply(r34, r15, [r33]);
            r22[r8] = r33;
            r3 = r2 + r5;
            r33 = H.globalValue("Number");
            r32 = r32 % r23;
            r32 = Reflect.apply(r33, r15, [r32]);
            r22[r2] = r32;
          case 753:
            r6 = r4 + r5;
            r7 = r3;
            if (r7 < r14) { block = 565; continue; }
            r17[11] = r22;
            r22 = H.globalValue("Uint32Array");
            r23 = void 0;
            r6 = 16;
            r40 = r23;
            r39 = r6;
            r22 = Reflect.construct(r22, [r39]);
            r22 = H.isObject(r22) ? r22 : r23;
            r17[12] = r22;
            r22 = H.globalValue("Uint32Array");
            r23 = void 0;
            r40 = r23;
            r22 = Reflect.construct(r22, [r39]);
            r22 = H.isObject(r22) ? r22 : r23;
            r17[13] = r22;
            r22 = H.globalValue("Int32Array");
            r23 = void 0;
            r40 = r23;
            r22 = Reflect.construct(r22, [r39]);
            r22 = H.isObject(r22) ? r22 : r23;
            r17[14] = r22;
            r17[15] = r16;
            r22 = r19[0];
            r22 = Reflect.apply(r21, r15, [r22]);
            r23 = r22.HashMD;
            r24 = H.derived(make8499(r17), r23); r22 = r24.prototype;
            r23 = r22;
            r22 = make8500(r15);
            H.own(r23, r29, r22, false);
            r22 = make8501(r15);
            H.own(r23, r28, r22, false);
            r22 = make8502(r17);
            H.own(r23, r27, r22, false);
            r22 = make8503(r17);
            H.own(r23, r26, r22, false);
            r22 = make8504(r17);
            H.own(r23, r25, r22, false);
            r17[28] = r24;
            r22 = H.derived(make8505(r17), r24);
            r17[29] = r22;
            r17[19] = r22;
            r18._SHA512 = r22;
            r22 = H.derived(make8506(r17), r24);
            r17[30] = r22;
            r17[20] = r22;
            r18._SHA384 = r22;
            r25 = H.globalValue("Uint32Array");
            r23 = r25.from;
            r22 = [2352822216.0, 424955298, 1944164710, 2312950998.0, 502970286, 855612546, 1738396948, 1479516111, 258812777, 2077511080, 2011393907, 79989058, 1067287976, 1780299464, 286451373, 2446758561.0];
            r22 = Reflect.apply(r23, r25, [r22]);
            r17[21] = r22;
            r25 = H.globalValue("Uint32Array");
            r23 = r25.from;
            r20 = [573645204, 4230739756.0, 2673172387.0, 3360449730.0, 596883563, 1867755857, 2520282905.0, 1497426621, 2519219938.0, 2827943907.0, 3193839141.0, 1401305490, 721525244, 746961066, 246885852, 2177182882.0];
            r23 = Reflect.apply(r23, r25, [r20]);
            r17[22] = r23;
            r20 = H.derived(make8507(r17), r24);
            r17[31] = r20;
            r17[23] = r20;
            r18._SHA512_224 = r20;
            r20 = H.derived(make8508(r17), r24);
            r17[32] = r20;
            r17[24] = r20;
            r18._SHA512_256 = r20;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r25 = r20._createHasher;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r20 = r20.oidNist;
            r24 = Reflect.apply(r20, r15, [r5]);
            r20 = make8509(r17);
            r25 = Reflect.apply(r25, r15, [r20, r24]);
            r20 = r19[0];
            r20 = Reflect.apply(r21, r15, [r20]);
            r24 = r20.SHA256_IV;
            r20 = H.scope(r17);
            r20[0] = r24;
            r20[1] = r15;
            r24 = r25.outputLen;
            r20[1] = r24;
            r24 = r19[1];
            r24 = Reflect.apply(r21, r15, [r24]);
            r24 = r24._wrapShortHash;
            r5 = 119;
            r20 = make21371(r20);
            r20 = Reflect.apply(r24, r15, [r25, r5, r20]);
            r18.sha256 = r20;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r25 = r20._createHasher;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r20 = r20.oidNist;
            r6 = 4;
            r24 = Reflect.apply(r20, r15, [r6]);
            r20 = make8510(r17);
            r25 = Reflect.apply(r25, r15, [r20, r24]);
            r20 = r19[0];
            r20 = Reflect.apply(r21, r15, [r20]);
            r24 = r20.SHA224_IV;
            r20 = H.scope(r17);
            r20[0] = r24;
            r20[1] = r15;
            r24 = r25.outputLen;
            r20[1] = r24;
            r24 = r19[1];
            r24 = Reflect.apply(r21, r15, [r24]);
            r24 = r24._wrapShortHash;
            r20 = make21371(r20);
            r20 = Reflect.apply(r24, r15, [r25, r5, r20]);
            r18.sha224 = r20;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r25 = r20._createHasher;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r20 = r20.oidNist;
            r24 = Reflect.apply(r20, r15, [r10]);
            r20 = make8511(r17);
            r25 = Reflect.apply(r25, r15, [r20, r24]);
            r20 = r19[0];
            r20 = Reflect.apply(r21, r15, [r20]);
            r24 = r20.SHA512_IV;
            r20 = H.scope(r17);
            r20[0] = r24;
            r20[1] = r15;
            r24 = r25.outputLen;
            r20[1] = r24;
            r24 = r19[1];
            r24 = Reflect.apply(r21, r15, [r24]);
            r24 = r24._wrapShortHash;
            r10 = 239;
            r20 = make21372(r20);
            r20 = Reflect.apply(r24, r15, [r25, r10, r20]);
            r18.sha512 = r20;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r25 = r20._createHasher;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r20 = r20.oidNist;
            r24 = Reflect.apply(r20, r15, [r9]);
            r20 = make8512(r17);
            r25 = Reflect.apply(r25, r15, [r20, r24]);
            r20 = r19[0];
            r20 = Reflect.apply(r21, r15, [r20]);
            r24 = r20.SHA384_IV;
            r20 = H.scope(r17);
            r20[0] = r24;
            r20[1] = r15;
            r24 = r25.outputLen;
            r20[1] = r24;
            r24 = r19[1];
            r24 = Reflect.apply(r21, r15, [r24]);
            r24 = r24._wrapShortHash;
            r20 = make21372(r20);
            r20 = Reflect.apply(r24, r15, [r25, r10, r20]);
            r18.sha384 = r20;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r25 = r20._createHasher;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r20 = r20.oidNist;
            r9 = 6;
            r24 = Reflect.apply(r20, r15, [r9]);
            r20 = make8513(r17);
            r24 = Reflect.apply(r25, r15, [r20, r24]);
            r20 = H.scope(r17);
            r20[0] = r23;
            r20[1] = r15;
            r23 = r24.outputLen;
            r20[1] = r23;
            r23 = r19[1];
            r23 = Reflect.apply(r21, r15, [r23]);
            r23 = r23._wrapShortHash;
            r20 = make21372(r20);
            r20 = Reflect.apply(r23, r15, [r24, r10, r20]);
            r18.sha512_256 = r20;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r24 = r20._createHasher;
            r20 = r19[1];
            r20 = Reflect.apply(r21, r15, [r20]);
            r20 = r20.oidNist;
            r9 = 5;
            r23 = Reflect.apply(r20, r15, [r9]);
            r20 = make8514(r17);
            r20 = Reflect.apply(r24, r15, [r20, r23]);
            r17 = H.scope(r17);
            r17[0] = r22;
            r17[1] = r15;
            r22 = r20.outputLen;
            r17[1] = r22;
            r19 = r19[1];
            r19 = Reflect.apply(r21, r15, [r19]);
            r19 = r19._wrapShortHash;
            r17 = make21372(r17);
            r17 = Reflect.apply(r19, r15, [r20, r10, r17]);
            r18.sha512_224 = r17;
            return r15;
        }
      }
    }, env);
  }

  // F8485 · sha256Compress
  function make8485(env) {
    return H.capture(function sha256Compress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r49 = env;
            r35 = arg1;
            r48 = arg2;
            r47 = r35[0];
            r46 = r35[1];
            r45 = r35[2];
            r44 = r35[3];
            r43 = r35[4];
            r42 = r35[5];
            r41 = r35[6];
            r36 = r35[7];
            r31 = 0;
            r15 = 7;
            r10 = 25;
            r20 = 21;
            r21 = 11;
            r22 = 26;
            r29 = 6;
            r11 = 10;
            r23 = 22;
            r12 = 19;
            r13 = 13;
            r24 = 30;
            r19 = 2;
            r32 = 64;
            r7 = 15;
            r18 = 1;
            r14 = 14;
            r25 = 18;
            r28 = 3;
            r26 = 9;
            r27 = 17;
            r33 = 16;
            r9 = 0;
          case 108:
            r2 = r9 & r7;
            r52 = r48[r2];
            r17 = r9;
            r56 = r36;
            r53 = r41;
            r37 = r42;
            r38 = r43;
            r51 = r44;
            r50 = r45;
            r39 = r46;
            r40 = r47;
            r54 = r52;
            if (!(r33 <= r17)) { block = 289; continue; }
            r0 = r2 + r18;
            r0 = r0 & r7;
            r57 = r48[r0];
            r0 = r2 + r14;
            r0 = r0 & r7;
            r55 = r48[r0];
            r3 = r57 >>> r15;
            r0 = r57 << r10;
            r5 = r57 >>> r25;
            r1 = r57 << r14;
            r4 = r57 >>> r28;
            r1 = r5 | r1;
            r0 = r3 | r0;
            r0 = r0 ^ r1;
            r0 = r0 ^ r4;
            r52 = r52 + r0;
            r4 = r52 | 0;
            r0 = r2 + r26;
            r0 = r0 & r7;
            r52 = r48[r0];
            r5 = r55 >>> r27;
            r0 = r55 << r7;
            r6 = r55 >>> r12;
            r3 = r55 << r13;
            r1 = r55 >>> r11;
            r3 = r6 | r3;
            r0 = r5 | r0;
            r0 = r0 ^ r3;
            r0 = r0 ^ r1;
            r52 = r52 + r0;
            r0 = r52 | 0;
            r0 = r4 + r0;
            r0 = r0 | 0;
            r48[r2] = r0;
            r54 = r0;
          case 289:
            r52 = r49[2];
            r55 = r52[r17];
            r55 = r56 + r55;
            r0 = r55 | 0;
            r54 = r0 + r54;
            r0 = r54 | 0;
            r54 = r37 ^ r53;
            r54 = r38 & r54;
            r54 = r53 ^ r54;
            r0 = r0 + r54;
            r2 = r0 | 0;
            r3 = r38 >>> r29;
            r0 = r38 << r22;
            r5 = r38 >>> r21;
            r1 = r38 << r20;
            r6 = r38 >>> r10;
            r4 = r38 << r15;
            r4 = r6 | r4;
            r1 = r5 | r1;
            r0 = r3 | r0;
            r0 = r0 ^ r1;
            r0 = r0 ^ r4;
            r0 = r2 + r0;
            r4 = r0 | 0;
            r3 = r40 >>> r19;
            r0 = r40 << r24;
            r5 = r40 >>> r13;
            r1 = r40 << r12;
            r6 = r40 >>> r23;
            r2 = r40 << r11;
            r55 = r40 & r39;
            r54 = r40 ^ r39;
            r54 = r50 & r54;
            r54 = r55 ^ r54;
            r2 = r6 | r2;
            r1 = r5 | r1;
            r0 = r3 | r0;
            r0 = r0 ^ r1;
            r0 = r0 ^ r2;
            r0 = r0 + r54;
            r2 = r0 | 0;
            r51 = r51 + r4;
            r0 = r51 | 0;
            r2 = r4 + r2;
            r4 = r2 | 0;
            r2 = r17 + r18;
            r3 = r2 & r7;
            r54 = r48[r3];
            r51 = r54;
            if (!(r33 <= r17)) { block = 620; continue; }
            r1 = r3 + r18;
            r1 = r1 & r7;
            r56 = r48[r1];
            r1 = r3 + r14;
            r1 = r1 & r7;
            r55 = r48[r1];
            r8 = r56 >>> r15;
            r1 = r56 << r10;
            r16 = r56 >>> r25;
            r6 = r56 << r14;
            r5 = r56 >>> r28;
            r6 = r16 | r6;
            r1 = r8 | r1;
            r1 = r1 ^ r6;
            r1 = r1 ^ r5;
            r54 = r54 + r1;
            r5 = r54 | 0;
            r1 = r3 + r26;
            r1 = r1 & r7;
            r54 = r48[r1];
            r16 = r55 >>> r27;
            r1 = r55 << r7;
            r30 = r55 >>> r12;
            r8 = r55 << r13;
            r6 = r55 >>> r11;
            r8 = r30 | r8;
            r1 = r16 | r1;
            r1 = r1 ^ r8;
            r1 = r1 ^ r6;
            r54 = r54 + r1;
            r1 = r54 | 0;
            r1 = r5 + r1;
            r1 = r1 | 0;
            r48[r3] = r1;
            r51 = r1;
          case 620:
            r52 = r52[r2];
            r52 = r53 + r52;
            r2 = r52 | 0;
            r51 = r2 + r51;
            r1 = r51 | 0;
            r51 = r38 ^ r37;
            r2 = r0 & r51;
            r2 = r37 ^ r2;
            r2 = r1 + r2;
            r1 = r2 | 0;
            r3 = r0 << r15;
            r2 = r0 >>> r10;
            r3 = r2 | r3;
            r5 = r0 << r20;
            r2 = r0 >>> r21;
            r5 = r2 | r5;
            r6 = r0 << r22;
            r2 = r0 >>> r29;
            r2 = r2 | r6;
            r2 = r2 ^ r5;
            r2 = r2 ^ r3;
            r2 = r1 + r2;
            r3 = r2 | 0;
            r1 = r4 & r40;
            r2 = r4 ^ r40;
            r2 = r39 & r2;
            r1 = r1 ^ r2;
            r5 = r4 << r11;
            r2 = r4 >>> r23;
            r5 = r2 | r5;
            r6 = r4 << r12;
            r2 = r4 >>> r13;
            r6 = r2 | r6;
            r8 = r4 << r24;
            r2 = r4 >>> r19;
            r2 = r2 | r8;
            r2 = r2 ^ r6;
            r2 = r2 ^ r5;
            r2 = r2 + r1;
            r1 = r2 | 0;
            r50 = r50 + r3;
            r2 = r50 | 0;
            r1 = r3 + r1;
            r1 = r1 | 0;
            r9 = r17 + r19;
            r36 = r37;
            r41 = r38;
            r42 = r0;
            r43 = r2;
            r44 = r39;
            r45 = r40;
            r46 = r4;
            r47 = r1;
            if (r9 < r32) { block = 108; continue; }
            r36 = r35[0];
            r36 = r1 + r36;
            r1 = r36 | 0;
            r35[r31] = r1;
            r36 = r35[1];
            r36 = r4 + r36;
            r4 = r36 | 0;
            r35[r18] = r4;
            r36 = r35[2];
            r36 = r40 + r36;
            r4 = r36 | 0;
            r35[r19] = r4;
            r36 = r35[3];
            r36 = r39 + r36;
            r4 = r36 | 0;
            r35[r28] = r4;
            r36 = r35[4];
            r36 = r2 + r36;
            r4 = r36 | 0;
            r2 = 4;
            r35[r2] = r4;
            r36 = r35[5];
            r36 = r0 + r36;
            r2 = r36 | 0;
            r0 = 5;
            r35[r0] = r2;
            r36 = r35[6];
            r36 = r38 + r36;
            r0 = r36 | 0;
            r35[r29] = r0;
            r36 = r35[7];
            r36 = r37 + r36;
            r0 = r36 | 0;
            r35[r15] = r0;
            r34 = void 0;
            return r34;
        }
      }
    }, env);
  }

  // F8486 · sha256OneShotCore
  function make8486(env) {
    return H.capture(function sha256OneShotCore(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r30 = env;
            r29 = arg1;
            r28 = arg2;
            r26 = arg5;
            r27 = arg6;
            r31 = r27.set;
            r25 = arg3;
            r25 = Reflect.apply(r31, r27, [r25]);
            r12 = 0;
            r18 = 64;
            r24 = void 0;
            r10 = 8;
            r19 = 15;
            r20 = 56;
            r17 = 128;
            r9 = 2;
            r14 = 24;
            r7 = 1;
            r15 = 16;
            r25 = globalThis;
            r11 = 4;
            r16 = 3;
            r13 = 0;
          case 69:
            r33 = H.globalValue("Math");
            r32 = r33.min;
            r34 = H.globalValue("Math");
            r31 = r34.max;
            r8 = r28 - r13;
            r31 = Reflect.apply(r31, r34, [r12, r8]);
            r31 = Reflect.apply(r32, r33, [r18, r31]);
            r23 = r11 <= r31;
            r8 = r13;
            r3 = 0;
            r6 = 0;
            if (!r23) { block = 203; continue; }
          case 121:
            r2 = r8 + r3;
            r32 = r29[r2];
            r4 = r32 << r14;
            r0 = r2 + r7;
            r32 = r29[r0];
            r0 = r32 << r15;
            r1 = r2 + r9;
            r32 = r29[r1];
            r1 = r32 << r10;
            r2 = r2 + r16;
            r32 = r29[r2];
            r0 = r4 | r0;
            r0 = r0 | r1;
            r1 = r0 | r32;
            r0 = r3 >>> r9;
            r26[r0] = r1;
            r1 = r3 + r11;
            r0 = r1 + r11;
            r3 = r1;
            r6 = r3;
            if (r0 <= r31) { block = 121; continue; }
          case 203:
            r0 = r6 >>> r9;
            if (!(r0 < r15)) { block = 223; continue; }
          case 211:
            r26[r0] = r12;
            r0 = r0 + r7;
            if (r0 < r15) { block = 211; continue; }
          case 223:
            r23 = r6 < r31;
            r2 = r14;
            r4 = 0;
            r1 = r6;
            r0 = r2;
            r3 = 0;
            r6 = r1;
            if (!r23) { block = 283; continue; }
          case 246:
            r5 = r8 + r1;
            r32 = r29[r5];
            r5 = r32 << r2;
            r4 = r4 | r5;
            r1 = r1 + r7;
            r2 = r2 - r10;
            r0 = r2;
            r3 = r4;
            r6 = r1;
            if (r6 < r31) { block = 246; continue; }
          case 283:
            if (!(r28 >= r8)) { block = 307; continue; }
            if (!(r31 < r18)) { block = 307; continue; }
            r0 = r17 << r0;
            r0 = r3 | r0;
            r6 = r6 >>> r9;
            r26[r6] = r0;
          case 307:
            r6 = r28 - r8;
            if (!(r6 < r20)) { block = 323; continue; }
            r0 = r28 * r10;
            r26[r19] = r0;
          case 323:
            r31 = r30[6];
            r23 = Reflect.apply(r31, r24, [r27, r26]);
            if (r6 < r20) { block = 346; continue; }
            r13 = r8 + r18;
            block = 69; continue;
          case 346:
            r26 = arg4;
            r25 = H.globalValue("Uint8Array");
            r28 = void 0;
            r37 = r28;
            r36 = r26;
            r25 = Reflect.construct(r25, [r36]);
            r25 = H.isObject(r25) ? r25 : r28;
            r24 = r12 < r26;
            r12 = 0;
            if (!r24) { block = 438; continue; }
          case 382:
            r13 = r12 >>> r9;
            r28 = r27[r13];
            r13 = r28 >>> r14;
            r25[r12] = r13;
            r17 = r28 >>> r15;
            r13 = r12 + r7;
            r25[r13] = r17;
            r17 = r28 >>> r10;
            r13 = r12 + r9;
            r25[r13] = r17;
            r13 = r12 + r16;
            r25[r13] = r28;
            r12 = r12 + r11;
            if (r12 < r26) { block = 382; continue; }
          case 438:
            return r25;
        }
      }
    }, env);
  }

  // F8487 · sha256HashOneShot
  function make8487(env) {
    return H.capture(function sha256HashOneShot(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[4];
              r1 = !r0;
              if (r1) { block = 41; continue; }
              r0 = globalThis;
              r4 = H.globalValue("Int32Array");
              r3 = void 0;
              r17 = 16;
              r18 = r3;
              r0 = Reflect.construct(r4, [r17]);
              r10 = H.isObject(r0) ? r0 : r3;
              block = 45; continue;
            case 41:
              handler = -1;
              r10 = r2[3];
            case 45:
              handler = -1;
              if (r1) { block = 76; continue; }
              r0 = globalThis;
              r4 = H.globalValue("Int32Array");
              r3 = void 0;
              r17 = 8;
              r18 = r3;
              r0 = Reflect.construct(r4, [r17]);
              r7 = H.isObject(r0) ? r0 : r3;
              block = 80; continue;
            case 76:
              handler = -1;
              r7 = r2[5];
            case 80:
              handler = -1;
              if (!r1) { block = 89; continue; }
              r0 = true;
              r2[4] = r0;
            case 89:
              handler = 167;
              r17 = arg1;
              r16 = arg2;
              r15 = arg3;
              r14 = arg4;
              r3 = r2[7];
              r18 = void 0;
              r13 = r10;
              r12 = r7;
              r0 = Reflect.apply(r3, r18, [r17, r16, r15, r14, r13, r12]);
              handler = -1;
              r6 = 0;
              r5 = 1;
              r9 = 16;
              r4 = 8;
              r8 = 0;
            case 130:
              handler = -1;
              r10[r8] = r6;
              r8 = r8 + r5;
              r3 = 0;
              if (r8 < r9) { block = 130; continue; }
            case 144:
              handler = -1;
              r7[r3] = r6;
              r3 = r3 + r5;
              if (r3 < r4) { block = 144; continue; }
              if (!r1) { block = 165; continue; }
              r3 = false;
              r2[4] = r3;
            case 165:
              handler = -1;
              return r0;
            case 167:
              handler = -1;
              r0 = caught;
              r6 = 0;
              r5 = 1;
              r9 = 16;
              r4 = 8;
              r8 = 0;
            case 182:
              handler = -1;
              r10[r8] = r6;
              r8 = r8 + r5;
              r3 = 0;
              if (r8 < r9) { block = 182; continue; }
            case 196:
              handler = -1;
              r7[r3] = r6;
              r3 = r3 + r5;
              if (r3 < r4) { block = 196; continue; }
              if (!r1) { block = 217; continue; }
              r1 = false;
              r2[4] = r1;
            case 217:
              handler = -1;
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

  // F8488 · sha512Compress
  function make8488(env) {
    return H.capture(function sha512Compress(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r87 = env;
            r84 = arg1;
            r86 = arg2;
            r85 = arg3;
            r88 = r84[0];
            r15 = r88 | 0;
            r88 = r84[1];
            r16 = r88 | 0;
            r88 = r84[2];
            r17 = r88 | 0;
            r88 = r84[3];
            r18 = r88 | 0;
            r88 = r84[4];
            r19 = r88 | 0;
            r88 = r84[5];
            r20 = r88 | 0;
            r88 = r84[6];
            r21 = r88 | 0;
            r88 = r84[7];
            r22 = r88 | 0;
            r88 = r84[8];
            r23 = r88 | 0;
            r88 = r84[9];
            r24 = r88 | 0;
            r88 = r84[10];
            r25 = r88 | 0;
            r88 = r84[11];
            r26 = r88 | 0;
            r88 = r84[12];
            r27 = r88 | 0;
            r88 = r84[13];
            r28 = r88 | 0;
            r88 = r84[14];
            r29 = r88 | 0;
            r88 = r84[15];
            r30 = r88 | 0;
            r80 = 0;
            r49 = 2;
            r31 = 1;
            r55 = 23;
            r51 = 9;
            r38 = 18;
            r32 = 14;
            r35 = 4294967296.0;
            r48 = 25;
            r40 = 7;
            r56 = 30;
            r57 = 28;
            r54 = 4;
            r81 = 80;
            r43 = 15;
            r58 = 31;
            r64 = 8;
            r59 = 24;
            r60 = 19;
            r65 = 13;
            r62 = 3;
            r61 = 29;
            r63 = 6;
            r79 = 26;
            r82 = 16;
            r13 = 0;
          case 207:
            r0 = r13 & r43;
            r53 = r13;
            r4 = r30;
            r2 = r29;
            r36 = r28;
            r42 = r27;
            r47 = r26;
            r52 = r25;
            r8 = r24;
            r12 = r23;
            r9 = r22;
            r41 = r21;
            r37 = r20;
            r50 = r19;
            r34 = r18;
            r39 = r17;
            r7 = r16;
            r10 = r15;
            if (!(r82 <= r53)) { block = 534; continue; }
            r1 = r0 + r31;
            r1 = r1 & r43;
            r91 = r86[r1];
            r90 = r85[r1];
            r1 = r0 + r32;
            r1 = r1 & r43;
            r89 = r86[r1];
            r88 = r85[r1];
            r76 = r91 >>> r31;
            r1 = r90 << r58;
            r77 = r91 >>> r64;
            r78 = r90 << r59;
            r44 = r91 >>> r40;
            r66 = r91 << r58;
            r5 = r90 >>> r31;
            r67 = r91 << r59;
            r68 = r90 >>> r64;
            r69 = r91 << r48;
            r70 = r90 >>> r40;
            r45 = r89 >>> r60;
            r3 = r88 << r65;
            r46 = r89 << r62;
            r14 = r88 >>> r61;
            r11 = r89 >>> r63;
            r71 = r89 << r65;
            r6 = r88 >>> r60;
            r72 = r89 >>> r61;
            r73 = r88 << r62;
            r74 = r89 << r79;
            r75 = r88 >>> r63;
            r33 = r0 + r51;
            r33 = r33 & r43;
            r89 = r85[r33];
            r88 = r85[r0];
            r88 = r89 + r88;
            r5 = r66 ^ r5;
            r5 = r5 ^ r67;
            r5 = r5 ^ r68;
            r5 = r5 ^ r69;
            r5 = r5 ^ r70;
            r5 = r5 >>> 0;
            r88 = r88 + r5;
            r6 = r71 ^ r6;
            r6 = r6 ^ r72;
            r6 = r6 ^ r73;
            r6 = r6 ^ r74;
            r6 = r6 ^ r75;
            r6 = r6 >>> 0;
            r88 = r88 + r6;
            r90 = r86[r33];
            r89 = r86[r0];
            r89 = r90 + r89;
            r1 = r76 ^ r1;
            r1 = r1 ^ r77;
            r1 = r1 ^ r78;
            r1 = r1 ^ r44;
            r89 = r89 + r1;
            r1 = r88 / r35;
            r1 = r1 | 0;
            r3 = r45 ^ r3;
            r3 = r3 ^ r46;
            r3 = r3 ^ r14;
            r3 = r3 ^ r11;
            r89 = r89 + r3;
            r89 = r89 + r1;
            r86[r0] = r89;
            r85[r0] = r88;
          case 534:
            r1 = r4 >>> 0;
            r89 = r87[11];
            r4 = r49 * r53;
            r3 = r4 + r31;
            r88 = r89[r3];
            r90 = r1 + r88;
            r88 = r85[r0];
            r88 = r90 + r88;
            r1 = r47 ^ r36;
            r1 = r8 & r1;
            r1 = r36 ^ r1;
            r3 = r1 >>> 0;
            r11 = r8 << r55;
            r14 = r12 >>> r51;
            r46 = r8 >>> r38;
            r45 = r12 << r32;
            r44 = r8 >>> r32;
            r1 = r12 << r38;
            r1 = r1 ^ r44;
            r1 = r1 ^ r45;
            r1 = r1 ^ r46;
            r1 = r1 ^ r14;
            r1 = r1 ^ r11;
            r1 = r1 >>> 0;
            r88 = r88 + r3;
            r88 = r88 + r1;
            r89 = r89[r4];
            r90 = r2 + r89;
            r89 = r86[r0];
            r89 = r90 + r89;
            r0 = r52 ^ r42;
            r0 = r12 & r0;
            r0 = r42 ^ r0;
            r89 = r89 + r0;
            r2 = r8 >>> r51;
            r4 = r12 << r55;
            r1 = r8 << r32;
            r3 = r12 >>> r38;
            r11 = r8 << r38;
            r0 = r12 >>> r32;
            r0 = r0 ^ r11;
            r0 = r0 ^ r3;
            r0 = r0 ^ r1;
            r0 = r0 ^ r4;
            r0 = r0 ^ r2;
            r89 = r89 + r0;
            r9 = r9 >>> 0;
            r90 = r9 + r88;
            r9 = r90 / r35;
            r9 = r9 | 0;
            r91 = r41 + r89;
            r91 = r91 + r9;
            r41 = r91 | 0;
            r9 = r90 | 0;
            r2 = r7 << r48;
            r4 = r10 >>> r40;
            r1 = r7 << r56;
            r3 = r10 >>> r49;
            r11 = r7 >>> r57;
            r0 = r10 << r54;
            r0 = r0 ^ r11;
            r0 = r0 ^ r3;
            r0 = r0 ^ r1;
            r0 = r0 ^ r4;
            r0 = r0 ^ r2;
            r2 = r0 >>> 0;
            r0 = r7 ^ r34;
            r4 = r37 & r0;
            r0 = r7 & r34;
            r0 = r0 ^ r4;
            r0 = r0 >>> 0;
            r88 = r88 + r2;
            r88 = r88 + r0;
            r0 = r88 / r35;
            r0 = r0 | 0;
            r4 = r7 >>> r40;
            r1 = r10 << r48;
            r3 = r7 >>> r49;
            r11 = r10 << r56;
            r14 = r7 << r54;
            r2 = r10 >>> r57;
            r2 = r2 ^ r14;
            r2 = r2 ^ r11;
            r2 = r2 ^ r3;
            r2 = r2 ^ r1;
            r2 = r2 ^ r4;
            r89 = r89 + r2;
            r2 = r10 ^ r39;
            r4 = r50 & r2;
            r2 = r10 & r39;
            r2 = r2 ^ r4;
            r89 = r89 + r2;
            r89 = r89 + r0;
            r2 = r89 | 0;
            r0 = r88 | 0;
            r13 = r53 + r31;
            r30 = r36;
            r29 = r42;
            r28 = r47;
            r27 = r52;
            r26 = r8;
            r25 = r12;
            r24 = r9;
            r23 = r41;
            r22 = r37;
            r21 = r50;
            r20 = r34;
            r19 = r39;
            r18 = r7;
            r17 = r10;
            r16 = r0;
            r15 = r2;
            if (r13 < r81) { block = 207; continue; }
            r85 = r84[1];
            r13 = r85 >>> 0;
            r0 = r0 >>> 0;
            r0 = r13 + r0;
            r85 = r84[0];
            r13 = r0 / r35;
            r13 = r13 | 0;
            r13 = r2 + r13;
            r85 = r85 + r13;
            r84[r80] = r85;
            r84[r31] = r0;
            r85 = r84[3];
            r0 = r85 >>> 0;
            r7 = r7 >>> 0;
            r7 = r0 + r7;
            r85 = r84[2];
            r0 = r7 / r35;
            r0 = r0 | 0;
            r0 = r10 + r0;
            r85 = r85 + r0;
            r84[r49] = r85;
            r84[r62] = r7;
            r85 = r84[5];
            r7 = r85 >>> 0;
            r34 = r34 >>> 0;
            r34 = r7 + r34;
            r85 = r84[4];
            r7 = r34 / r35;
            r7 = r7 | 0;
            r7 = r39 + r7;
            r85 = r85 + r7;
            r84[r54] = r85;
            r54 = 5;
            r84[r54] = r34;
            r85 = r84[7];
            r54 = r85 >>> 0;
            r37 = r37 >>> 0;
            r37 = r54 + r37;
            r85 = r84[6];
            r54 = r37 / r35;
            r54 = r54 | 0;
            r54 = r50 + r54;
            r85 = r85 + r54;
            r84[r63] = r85;
            r84[r40] = r37;
            r85 = r84[9];
            r37 = r85 >>> 0;
            r9 = r9 >>> 0;
            r9 = r37 + r9;
            r85 = r84[8];
            r37 = r9 / r35;
            r37 = r37 | 0;
            r37 = r41 + r37;
            r85 = r85 + r37;
            r84[r64] = r85;
            r84[r51] = r9;
            r85 = r84[11];
            r9 = r85 >>> 0;
            r8 = r8 >>> 0;
            r9 = r9 + r8;
            r85 = r84[10];
            r8 = r9 / r35;
            r8 = r8 | 0;
            r8 = r12 + r8;
            r85 = r85 + r8;
            r8 = 10;
            r84[r8] = r85;
            r8 = 11;
            r84[r8] = r9;
            r85 = r84[13];
            r8 = r85 >>> 0;
            r47 = r47 >>> 0;
            r47 = r8 + r47;
            r85 = r84[12];
            r8 = r47 / r35;
            r8 = r8 | 0;
            r8 = r52 + r8;
            r85 = r85 + r8;
            r8 = 12;
            r84[r8] = r85;
            r84[r65] = r47;
            r85 = r84[15];
            r47 = r85 >>> 0;
            r36 = r36 >>> 0;
            r36 = r47 + r36;
            r85 = r84[14];
            r35 = r36 / r35;
            r35 = r35 | 0;
            r35 = r42 + r35;
            r85 = r85 + r35;
            r84[r32] = r85;
            r84[r43] = r36;
            r83 = void 0;
            return r83;
        }
      }
    }, env);
  }

  // F8489 · sha512OneShotCore
  function make8489(env) {
    return H.capture(function sha512OneShotCore(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r30 = env;
            r29 = arg1;
            r28 = arg2;
            r27 = arg5;
            r26 = arg6;
            r25 = arg7;
            r32 = r27.set;
            r31 = arg3;
            r31 = Reflect.apply(r32, r27, [r31]);
            r16 = 112;
            r24 = r28 < r16;
            r21 = 256;
            if (!r24) { block = 50; continue; }
            r21 = 128;
          case 50:
            r13 = 0;
            r24 = void 0;
            r8 = 8;
            r22 = 15;
            r11 = 128;
            r9 = 1;
            r17 = 16;
            r10 = 24;
            r15 = 2;
            r18 = 3;
            r16 = 4;
            r20 = 0;
            if (!(r13 < r21)) { block = 456; continue; }
          case 90:
            r19 = r20;
            r12 = 0;
          case 95:
            r14 = r12 * r8;
            r1 = r19 + r14;
            r7 = r1 + r16;
            r14 = r12;
            if (r7 <= r28) { block = 201; continue; }
            r5 = r1 + r13;
            r23 = r5 <= r28;
            r3 = 0;
            r2 = 0;
            r5 = 0;
            if (!r23) { block = 199; continue; }
          case 131:
            r0 = r1 + r3;
            r23 = r0 < r28;
            r4 = r3;
            r6 = r2;
            r31 = r11;
            if (!r23) { block = 155; continue; }
            r31 = r29[r0];
          case 155:
            r0 = r8 * r4;
            r0 = r10 - r0;
            r0 = r31 << r0;
            r0 = r6 | r0;
            r6 = r4 + r9;
            r5 = r0;
            if (!(r6 < r16)) { block = 199; continue; }
            r4 = r1 + r6;
            r3 = r6;
            r2 = r0;
            r5 = r2;
            if (r4 <= r28) { block = 131; continue; }
          case 199:
            block = 253; continue;
          case 201:
            r31 = r29[r1];
            r3 = r31 << r10;
            r4 = r1 + r9;
            r31 = r29[r4];
            r4 = r31 << r17;
            r2 = r1 + r15;
            r31 = r29[r2];
            r2 = r31 << r8;
            r1 = r1 + r18;
            r31 = r29[r1];
            r4 = r3 | r4;
            r4 = r4 | r2;
            r5 = r4 | r31;
          case 253:
            r26[r14] = r5;
            r5 = r7 + r16;
            if (r5 <= r28) { block = 352; continue; }
            r5 = r7 + r13;
            r23 = r5 <= r28;
            r3 = 0;
            r2 = 0;
            r5 = 0;
            if (!r23) { block = 350; continue; }
          case 282:
            r1 = r7 + r3;
            r23 = r1 < r28;
            r4 = r3;
            r0 = r2;
            r31 = r11;
            if (!r23) { block = 306; continue; }
            r31 = r29[r1];
          case 306:
            r1 = r8 * r4;
            r1 = r10 - r1;
            r1 = r31 << r1;
            r1 = r0 | r1;
            r0 = r4 + r9;
            r5 = r1;
            if (!(r0 < r16)) { block = 350; continue; }
            r4 = r7 + r0;
            r3 = r0;
            r2 = r1;
            r5 = r2;
            if (r4 <= r28) { block = 282; continue; }
          case 350:
            block = 404; continue;
          case 352:
            r31 = r29[r7];
            r3 = r31 << r10;
            r4 = r7 + r9;
            r31 = r29[r4];
            r4 = r31 << r17;
            r2 = r7 + r15;
            r31 = r29[r2];
            r2 = r31 << r8;
            r7 = r7 + r18;
            r31 = r29[r7];
            r4 = r3 | r4;
            r4 = r4 | r2;
            r5 = r4 | r31;
          case 404:
            r25[r14] = r5;
            r12 = r14 + r9;
            if (r12 < r17) { block = 95; continue; }
            r19 = r19 + r11;
            if (!(r19 === r21)) { block = 435; continue; }
            r12 = r28 * r8;
            r25[r22] = r12;
          case 435:
            r31 = r30[16];
            r23 = Reflect.apply(r31, r24, [r27, r26, r25]);
            r20 = r19;
            if (r20 < r21) { block = 90; continue; }
          case 456:
            r26 = arg4;
            r25 = globalThis;
            r25 = H.globalValue("Uint8Array");
            r28 = void 0;
            r36 = r28;
            r35 = r26;
            r25 = Reflect.construct(r25, [r35]);
            r25 = H.isObject(r25) ? r25 : r28;
            r24 = r13 < r26;
            r13 = 0;
            if (!r24) { block = 550; continue; }
          case 494:
            r20 = r13 >>> r15;
            r28 = r27[r20];
            r20 = r28 >>> r10;
            r25[r13] = r20;
            r11 = r28 >>> r17;
            r20 = r13 + r9;
            r25[r20] = r11;
            r11 = r28 >>> r8;
            r20 = r13 + r15;
            r25[r20] = r11;
            r20 = r13 + r18;
            r25[r20] = r28;
            r13 = r13 + r16;
            if (r13 < r26) { block = 494; continue; }
          case 550:
            return r25;
        }
      }
    }, env);
  }

  // F8490 · sha512HashOneShot
  function make8490(env) {
    return H.capture(function sha512HashOneShot(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[15];
              r1 = !r0;
              if (r1) { block = 41; continue; }
              r0 = globalThis;
              r4 = H.globalValue("Int32Array");
              r3 = void 0;
              r17 = 16;
              r18 = r3;
              r0 = Reflect.construct(r4, [r17]);
              r7 = H.isObject(r0) ? r0 : r3;
              block = 45; continue;
            case 41:
              handler = -1;
              r7 = r2[14];
            case 45:
              handler = -1;
              if (r1) { block = 76; continue; }
              r0 = globalThis;
              r4 = H.globalValue("Uint32Array");
              r3 = void 0;
              r17 = 16;
              r18 = r3;
              r0 = Reflect.construct(r4, [r17]);
              r6 = H.isObject(r0) ? r0 : r3;
              block = 80; continue;
            case 76:
              handler = -1;
              r6 = r2[12];
            case 80:
              handler = -1;
              if (r1) { block = 111; continue; }
              r0 = globalThis;
              r4 = H.globalValue("Uint32Array");
              r3 = void 0;
              r17 = 16;
              r18 = r3;
              r0 = Reflect.construct(r4, [r17]);
              r5 = H.isObject(r0) ? r0 : r3;
              block = 115; continue;
            case 111:
              handler = -1;
              r5 = r2[13];
            case 115:
              handler = -1;
              if (!r1) { block = 124; continue; }
              r0 = true;
              r2[15] = r0;
            case 124:
              handler = 198;
              r17 = arg1;
              r16 = arg2;
              r15 = arg3;
              r14 = arg4;
              r0 = r2[17];
              r4 = void 0;
              r18 = void 0;
              r13 = r7;
              r12 = r6;
              r11 = r5;
              r0 = Reflect.apply(r0, r18, [r17, r16, r15, r14, r13, r12, r11]);
              handler = -1;
              r8 = r2[0];
              r3 = r2[1];
              r3 = r3[1];
              r3 = Reflect.apply(r8, r4, [r3]);
              r3 = r3.clean;
              r3 = Reflect.apply(r3, r4, [r7, r6, r5]);
              if (!r1) { block = 196; continue; }
              r3 = false;
              r2[15] = r3;
            case 196:
              handler = -1;
              return r0;
            case 198:
              handler = -1;
              r0 = caught;
              r8 = r2[0];
              r3 = r2[1];
              r3 = r3[1];
              r4 = void 0;
              r3 = Reflect.apply(r8, r4, [r3]);
              r3 = r3.clean;
              r3 = Reflect.apply(r3, r4, [r7, r6, r5]);
              if (!r1) { block = 241; continue; }
              r1 = false;
              r2[15] = r1;
            case 241:
              handler = -1;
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

  // F8491 · SHA2_32B
  function make8491(env) {
    return H.capture(function SHA2_32B(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[25];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [64, arg1, 8, false], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const global_Int32Array = H.globalValue("Int32Array");
      const value5 = Reflect.construct(global_Int32Array, [8]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      const get_set = value6.set;
      Reflect.apply(get_set, value6, [arg2]);
      value4.S = value6;
      return value4;
    }, env);
  }

  // F8492 · get
  function make8492(env) {
    return H.capture(function get() {
      "use strict";
      return this.S;
    }, env);
  }

  // F8493 · _cloneInto
  function make8493(env) {
    return H.capture(function _cloneInto(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r1 = arg1;
      r0 = r1;
      if (!(r0)) {
        r3 = r2.constructor;
        r4 = void 0;
        r6 = r4;
        r3 = Reflect.construct(r3, []);
        r1 = H.isObject(r3) ? r3 : r4;
        r0 = r1;
      }
      r4 = r0.S;
      r3 = r4.set;
      r0 = r2.S;
      r0 = Reflect.apply(r3, r4, [r0]);
      r0 = r2._cloneIntoMeta;
      r0 = Reflect.apply(r0, r2, [r1]);
      return r0;
    }, env);
  }

  // F8494 · process
  function make8494(env) {
    return H.capture(function process(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r10 = arg1;
            r7 = arg2;
            r5 = false;
            r1 = 1;
            r2 = 4;
            r3 = 16;
            r0 = 0;
          case 22:
            r9 = r8[3];
            r11 = r10.getInt32;
            r11 = Reflect.apply(r11, r10, [r7, r5]);
            r9[r0] = r11;
            r0 = r0 + r1;
            r7 = r7 + r2;
            if (r0 < r3) { block = 22; continue; }
            r7 = this;
            r8 = r8[6];
            r7 = r7.S;
            r5 = void 0;
            r6 = Reflect.apply(r8, r5, [r7, r9]);
            return r5;
        }
      }
    }, env);
  }

  // F8495 · roundClean
  function make8495(env) {
    return H.capture(function roundClean() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r2 = 0;
            r1 = 1;
            r3 = 16;
            r0 = 0;
          case 13:
            r7 = r6[3];
            r7[r0] = r2;
            r0 = r0 + r1;
            if (r0 < r3) { block = 13; continue; }
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  // F8496 · destroy
  function make8496(env) {
    return H.capture(function destroy() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r5 = true;
            r6.destroyed = r5;
            r8 = r6.buffer;
            r7 = r8.fill;
            r2 = 0;
            r7 = Reflect.apply(r7, r8, [r2]);
            r1 = 1;
            r3 = 8;
            r0 = 0;
          case 37:
            r7 = r6.S;
            r7[r0] = r2;
            r0 = r0 + r1;
            if (r0 < r3) { block = 37; continue; }
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  // F8497 · _SHA256
  function make8497(env) {
    return H.capture(function _SHA256() {
      "use strict";
      const get_target = new.target;
      const value = env[26];
      const value2 = H.proto(value);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_SHA256_IV = value6.SHA256_IV;
      const value7 = Reflect.construct(value2, [32, get_SHA256_IV], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value7) ? value7 : void 0;
    }, env);
  }

  // F8498 · _SHA224
  function make8498(env) {
    return H.capture(function _SHA224() {
      "use strict";
      const get_target = new.target;
      const value = env[27];
      const value2 = H.proto(value);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_SHA224_IV = value6.SHA224_IV;
      const value7 = Reflect.construct(value2, [28, get_SHA224_IV], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value7) ? value7 : void 0;
    }, env);
  }

  // F8499 · SHA2_64B
  function make8499(env) {
    return H.capture(function SHA2_64B(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[28];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [128, arg1, 16, false], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const global_Int32Array = H.globalValue("Int32Array");
      const value5 = Reflect.construct(global_Int32Array, [arg2]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      value4.S = value6;
      return value4;
    }, env);
  }

  // F8500 · get
  function make8500(env) {
    return H.capture(function get() {
      "use strict";
      return this.S;
    }, env);
  }

  // F8501 · _cloneInto
  function make8501(env) {
    return H.capture(function _cloneInto(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r1 = arg1;
      r0 = r1;
      if (!(r0)) {
        r3 = r2.constructor;
        r4 = void 0;
        r6 = r4;
        r3 = Reflect.construct(r3, []);
        r1 = H.isObject(r3) ? r3 : r4;
        r0 = r1;
      }
      r4 = r0.S;
      r3 = r4.set;
      r0 = r2.S;
      r0 = Reflect.apply(r3, r4, [r0]);
      r0 = r2._cloneIntoMeta;
      r0 = Reflect.apply(r0, r2, [r1]);
      return r0;
    }, env);
  }

  // F8502 · process
  function make8502(env) {
    return H.capture(function process(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r12 = arg1;
            r8 = arg2;
            r1 = 4;
            r2 = 1;
            r3 = 8;
            r4 = 16;
            r0 = 0;
          case 23:
            r11 = r9[12];
            r10 = r12.getUint32;
            r10 = Reflect.apply(r10, r12, [r8]);
            r11[r0] = r10;
            r10 = r9[13];
            r14 = r12.getUint32;
            r13 = r8 + r1;
            r13 = Reflect.apply(r14, r12, [r13]);
            r10[r0] = r13;
            r0 = r0 + r2;
            r8 = r8 + r3;
            if (r0 < r4) { block = 23; continue; }
            r8 = this;
            r9 = r9[16];
            r8 = r8.S;
            r6 = void 0;
            r7 = Reflect.apply(r9, r6, [r8, r11, r10]);
            return r6;
        }
      }
    }, env);
  }

  // F8503 · roundClean
  function make8503(env) {
    return H.capture(function roundClean() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_clean = value4.clean;
      const value5 = env[12];
      const value6 = env[13];
      get_clean(value5, value6);
      return void 0;
    }, env);
  }

  // F8504 · destroy
  function make8504(env) {
    return H.capture(function destroy() {
      "use strict";
      this.destroyed = true;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_clean = value4.clean;
      const get_buffer = this.buffer;
      const get_S = this.S;
      get_clean(get_buffer, get_S);
      return void 0;
    }, env);
  }

  // F8505 · _SHA512
  function make8505(env) {
    return H.capture(function _SHA512() {
      "use strict";
      const get_target = new.target;
      const value = env[29];
      const value2 = H.proto(value);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_SHA512_IV = value6.SHA512_IV;
      const value7 = Reflect.construct(value2, [64, get_SHA512_IV], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value7) ? value7 : void 0;
    }, env);
  }

  // F8506 · _SHA384
  function make8506(env) {
    return H.capture(function _SHA384() {
      "use strict";
      const get_target = new.target;
      const value = env[30];
      const value2 = H.proto(value);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_SHA384_IV = value6.SHA384_IV;
      const value7 = Reflect.construct(value2, [48, get_SHA384_IV], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value7) ? value7 : void 0;
    }, env);
  }

  // F8507 · _SHA512_224
  function make8507(env) {
    return H.capture(function _SHA512_224() {
      "use strict";
      const get_target = new.target;
      const value = env[31];
      const value2 = H.proto(value);
      const value3 = env[21];
      const value4 = Reflect.construct(value2, [28, value3], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F8508 · _SHA512_256
  function make8508(env) {
    return H.capture(function _SHA512_256() {
      "use strict";
      const get_target = new.target;
      const value = env[32];
      const value2 = H.proto(value);
      const value3 = env[22];
      const value4 = Reflect.construct(value2, [32, value3], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F8509
  function make8509(env) {
    return H.capture(function fn8509() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[9];
      r3 = void 0;
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r3 = r2[26];
      r4 = H.proto(r3);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r6 = r2.SHA256_IV;
      r3 = void 0;
      r7 = 32;
      r8 = r3;
      r2 = Reflect.construct(r4, [r7, r6], r5);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F8510
  function make8510(env) {
    return H.capture(function fn8510() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[10];
      r3 = void 0;
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r3 = r2[27];
      r4 = H.proto(r3);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r6 = r2.SHA224_IV;
      r3 = void 0;
      r7 = 28;
      r8 = r3;
      r2 = Reflect.construct(r4, [r7, r6], r5);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F8511
  function make8511(env) {
    return H.capture(function fn8511() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[19];
      r3 = void 0;
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r3 = r2[29];
      r4 = H.proto(r3);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r6 = r2.SHA512_IV;
      r3 = void 0;
      r7 = 64;
      r8 = r3;
      r2 = Reflect.construct(r4, [r7, r6], r5);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F8512
  function make8512(env) {
    return H.capture(function fn8512() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[20];
      r3 = void 0;
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r3 = r2[30];
      r4 = H.proto(r3);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r6 = r2.SHA384_IV;
      r3 = void 0;
      r7 = 48;
      r8 = r3;
      r2 = Reflect.construct(r4, [r7, r6], r5);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F8513
  function make8513(env) {
    return H.capture(function fn8513() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[24];
      r2 = void 0;
      if (!(typeof r4 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = r1[32];
      r3 = H.proto(r2);
      r5 = r1[22];
      r2 = void 0;
      r6 = 32;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6, r5], r4);
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F8514
  function make8514(env) {
    return H.capture(function fn8514() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[23];
      r2 = void 0;
      if (!(typeof r4 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = r1[31];
      r3 = H.proto(r2);
      r5 = r1[21];
      r2 = void 0;
      r6 = 28;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6, r5], r4);
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F21371
  function make21371(env) {
    return H.capture(function fn21371(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      const value3 = env[1];
      return value(arg1, arg2, value2, value3);
    }, env);
  }

  // F21372
  function make21372(env) {
    return H.capture(function fn21372(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[18];
      const value2 = env[0];
      const value3 = env[1];
      return value(arg1, arg2, value2, value3);
    }, env);
  }

  return make1141(void 0);
};
