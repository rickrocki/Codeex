// Metro 1143 · aessiv
module.exports = function(H) {
  // F1144
  function make1144(env) {
    return H.capture(function module1143(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = H.scope(env);
            r24 = metroRequire;
            r21[0] = r24;
            r20 = exports;
            r22 = dependencies;
            r21[1] = r22;
            r19 = make8545(r21);
            r21[29] = r19;
            r19 = make8546(r21);
            r21[30] = r19;
            r36 = make8547(r21);
            r19 = make8549(r21);
            r21[31] = r19;
            r34 = make8550(r21);
            r21[32] = r34;
            r33 = make8551(r21);
            r21[33] = r33;
            r19 = make8552(r21);
            r21[34] = r19;
            r19 = make8553(r21);
            r21[36] = r19;
            r19 = make8554(r21);
            r21[37] = r19;
            r19 = make8557(r21);
            r21[38] = r19;
            r19 = make8558(r21);
            r21[39] = r19;
            r19 = make8559(r21);
            r21[40] = r19;
            r19 = make8560(r21);
            r21[41] = r19;
            r19 = make8561(r21);
            r21[42] = r19;
            r19 = make8562(r21);
            r21[43] = r19;
            r19 = make8563(r21);
            r21[44] = r19;
            r32 = make8564(r21);
            r21[46] = r32;
            r31 = make8565(r21);
            r21[47] = r31;
            r18 = void 0;
            r27 = make8567(r18);
            r21[52] = r27;
            r19 = make8569(r21);
            r21[54] = r19;
            r25 = make8570(r21);
            r21[55] = r25;
            r19 = globalThis;
            r29 = H.globalValue("Object");
            r28 = r29.defineProperty;
            r26 = "__esModule";
            r23 = {value: true};
            r23 = Reflect.apply(r28, r29, [r20, r26, r23]);
            r20.__TESTS = r18;
            r20._encryptBlock = r32;
            r20._expandKeyLE = r36;
            r20.aeskw = r18;
            r20.aeskwp = r18;
            r20.aessiv = r18;
            r20.cbc = r18;
            r20.cfb = r18;
            r20.cmac = r18;
            r20.ctr = r18;
            r20.ecb = r18;
            r20.gcm = r18;
            r20.gcmsiv = r18;
            r20.rngAesCtrDrbg128 = r18;
            r20.rngAesCtrDrbg256 = r18;
            r20.siv = r18;
            r20.unsafe = r18;
            r16 = 16;
            r21[2] = r16;
            r13 = 4;
            r21[3] = r13;
            r23 = H.globalValue("Uint8Array");
            r26 = void 0;
            r45 = r26;
            r44 = r16;
            r23 = Reflect.construct(r23, [r44]);
            r23 = H.isObject(r23) ? r23 : r26;
            r21[4] = r23;
            r28 = H.globalValue("Uint8Array");
            r26 = r28.from;
            r23 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1];
            r23 = Reflect.apply(r26, r28, [r23]);
            r21[5] = r23;
            r9 = 283;
            r21[6] = r9;
            r23 = make8571(r21);
            r21[7] = r23;
            r26 = H.globalValue("Uint8Array");
            r28 = void 0;
            r17 = 256;
            r45 = r28;
            r44 = r17;
            r26 = Reflect.construct(r26, [r44]);
            r29 = H.isObject(r26) ? r26 : r28;
            r4 = 1;
            r7 = 0;
            r8 = 7;
            r0 = r4;
            r3 = 0;
          case 481:
            r29[r3] = r0;
            r3 = r3 + r4;
            r2 = r0 >> r8;
            r2 = -r2;
            r5 = r9 & r2;
            r2 = r0 << r4;
            r2 = r2 ^ r5;
            r0 = r0 ^ r2;
            if (r3 < r17) { block = 481; continue; }
            r26 = H.globalValue("Uint8Array");
            r28 = void 0;
            r45 = r28;
            r44 = r17;
            r26 = Reflect.construct(r26, [r44]);
            r28 = H.isObject(r26) ? r26 : r28;
            r15 = 99;
            r28[r7] = r15;
            r5 = 255;
            r3 = 8;
            r2 = 6;
            r14 = 5;
            r0 = 0;
          case 561:
            r1 = r5 - r0;
            r26 = r29[r1];
            r1 = r26 << r3;
            r6 = r26 | r1;
            r26 = r29[r0];
            r12 = r6 >> r8;
            r11 = r6 >> r2;
            r10 = r6 >> r14;
            r1 = r6 >> r13;
            r1 = r6 ^ r1;
            r1 = r1 ^ r10;
            r1 = r1 ^ r11;
            r1 = r1 ^ r12;
            r1 = r1 ^ r15;
            r1 = r1 & r5;
            r28[r26] = r1;
            r0 = r0 + r4;
            if (r0 < r5) { block = 561; continue; }
            r26 = r22[0];
            r26 = Reflect.apply(r24, r18, [r26]);
            r26 = r26.clean;
            r26 = Reflect.apply(r26, r18, [r29]);
            r21[8] = r28;
            r26 = H.globalValue("Uint8Array");
            r29 = void 0;
            r45 = r29;
            r44 = r17;
            r26 = Reflect.construct(r26, [r44]);
            r26 = H.isObject(r26) ? r26 : r29;
            r0 = 0;
          case 683:
            r29 = r28[r0];
            r26[r29] = r0;
            r0 = r0 + r4;
            if (r0 < r17) { block = 683; continue; }
            r21[9] = r26;
            r26 = make8572(r18);
            r21[10] = r26;
            r26 = make8573(r18);
            r21[11] = r26;
            r26 = make8574(r21);
            r28 = Reflect.apply(r26, r18, [r7]);
            r21[12] = r28;
            r28 = Reflect.apply(r26, r18, [r4]);
            r21[13] = r28;
            r14 = 2;
            r28 = Reflect.apply(r26, r18, [r14]);
            r21[14] = r28;
            r0 = 3;
            r26 = Reflect.apply(r26, r18, [r0]);
            r21[15] = r26;
            r26 = make8575(r21);
            r28 = Reflect.apply(r26, r18, [r7]);
            r21[16] = r28;
            r28 = Reflect.apply(r26, r18, [r4]);
            r21[17] = r28;
            r28 = Reflect.apply(r26, r18, [r14]);
            r21[18] = r28;
            r26 = Reflect.apply(r26, r18, [r0]);
            r21[19] = r26;
            r26 = H.globalValue("Uint8Array");
            r28 = void 0;
            r45 = r28;
            r44 = r16;
            r26 = Reflect.construct(r26, [r44]);
            r37 = H.isObject(r26) ? r26 : r28;
            r0 = r4;
            r7 = 0;
          case 838:
            r37[r7] = r0;
            r7 = r7 + r4;
            r2 = r0 >> r8;
            r2 = -r2;
            r5 = r9 & r2;
            r2 = r0 << r4;
            r0 = r2 ^ r5;
            if (r7 < r16) { block = 838; continue; }
            r35 = make8548(r21);
            r30 = make8555(r21);
            r29 = make8556(r21);
            r28 = make8566(r18);
            r26 = make8568(r18);
            r21[20] = r37;
            r37 = H.globalValue("Int32Array");
            r38 = void 0;
            r44 = 60;
            r45 = r38;
            r37 = Reflect.construct(r37, [r44]);
            r37 = H.isObject(r37) ? r37 : r38;
            r21[21] = r37;
            r37 = H.globalValue("Int32Array");
            r38 = void 0;
            r45 = r38;
            r44 = r13;
            r37 = Reflect.construct(r37, [r44]);
            r37 = H.isObject(r37) ? r37 : r38;
            r21[22] = r37;
            r37 = H.globalValue("Int32Array");
            r38 = void 0;
            r44 = 1024;
            r45 = r38;
            r37 = Reflect.construct(r37, [r44]);
            r37 = H.isObject(r37) ? r37 : r38;
            r21[23] = r37;
            r37 = H.globalValue("Uint8Array");
            r38 = void 0;
            r45 = r38;
            r44 = r16;
            r37 = Reflect.construct(r37, [r44]);
            r37 = H.isObject(r37) ? r37 : r38;
            r21[24] = r37;
            r37 = H.globalValue("Uint8Array");
            r38 = void 0;
            r45 = r38;
            r37 = Reflect.construct(r37, [r44]);
            r37 = H.isObject(r37) ? r37 : r38;
            r21[25] = r37;
            r37 = make8576(r18);
            r21[26] = r37;
            r37 = make8577(r18);
            r21[27] = r37;
            r37 = make8578(r21);
            r21[28] = r37;
            r13 = 1073741824;
            r21[35] = r13;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8579(r21);
            r37 = {blockSize: 16, nonceLength: 16};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.ctr = r37;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8580(r21);
            r37 = {blockSize: 16};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.ecb = r37;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8581(r21);
            r37 = {blockSize: 16, nonceLength: 16};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.cbc = r37;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8582(r21);
            r37 = {blockSize: 16, nonceLength: 16};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.cfb = r37;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8583(r21);
            r37 = {blockSize: 16, nonceLength: 12, tagLength: 16, withAAD: true, varSizeNonce: true};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.gcm = r37;
            r37 = make8584(r18);
            r21[45] = r37;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8585(r21);
            r37 = {blockSize: 16, nonceLength: 12, tagLength: 16, withAAD: true, varSizeNonce: true};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.gcmsiv = r37;
            r37 = {encrypt: null, decrypt: null};
            r38 = make8586(r21);
            r37.encrypt = r38;
            r38 = make8587(r21);
            r37.decrypt = r38;
            r21[48] = r37;
            r37 = H.globalValue("Uint8Array");
            r38 = void 0;
            r45 = r38;
            r44 = r3;
            r37 = Reflect.construct(r37, [r44]);
            r38 = H.isObject(r37) ? r37 : r38;
            r37 = r38.fill;
            r3 = 166;
            r37 = Reflect.apply(r37, r38, [r3]);
            r21[49] = r37;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8588(r21);
            r37 = {blockSize: 8};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.aeskw = r37;
            r3 = 2790873510.0;
            r21[50] = r3;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r39 = r37.wrapCipher;
            r38 = make8589(r21);
            r37 = {blockSize: 8};
            r37 = Reflect.apply(r39, r18, [r37, r38]);
            r20.aeskwp = r37;
            r37 = make8590(r21); r38 = r37.prototype;
            r41 = r38;
            r39 = "update";
            r38 = make8591(r21);
            H.own(r41, r39, r38, false);
            r40 = "addEntropy";
            r38 = make8592(r21);
            H.own(r41, r40, r38, false);
            r40 = "randomBytes";
            r38 = make8593(r21);
            H.own(r41, r40, r38, false);
            r40 = "clean";
            r38 = make8594(r18);
            H.own(r41, r40, r38, false);
            r21[51] = r37;
            r37 = H.scope(r21);
            r3 = 128;
            r37[0] = r3;
            r37 = make21394(r37);
            r20.rngAesCtrDrbg128 = r37;
            r37 = H.scope(r21);
            r37[0] = r17;
            r37 = make21394(r37);
            r20.rngAesCtrDrbg256 = r37;
            r37 = make8595(r21); r38 = r37.prototype;
            r40 = r38;
            r41 = "process";
            r38 = make8596(r21);
            H.own(r40, r41, r38, false);
            r38 = make8597(r21);
            H.own(r40, r39, r38, false);
            r39 = "digestInto";
            r38 = make8598(r21);
            H.own(r40, r39, r38, false);
            r39 = "digest";
            r38 = make8599(r18);
            H.own(r40, r39, r38, false);
            r39 = "destroy";
            r38 = make8600(r21);
            H.own(r40, r39, r38, false);
            r21[53] = r37;
            r37 = r22[0];
            r37 = Reflect.apply(r24, r18, [r37]);
            r38 = r37.wrapMacConstructor;
            r37 = make8601(r21);
            r37 = Reflect.apply(r38, r18, [r16, r37]);
            r20.cmac = r37;
            r37 = make8602(r18);
            r20.siv = r37;
            r22 = r22[0];
            r22 = Reflect.apply(r24, r18, [r22]);
            r24 = r22.wrapCipher;
            r22 = make8603(r21);
            r21 = {blockSize: 16, tagLength: 16, withAAD: true};
            r21 = Reflect.apply(r24, r18, [r21, r22]);
            r20.aessiv = r21;
            r24 = H.globalValue("Object");
            r22 = r24.freeze;
            r21 = {expandKeyLE: null, expandKeyDecLE: null, encrypt: null, decrypt: null, encryptBlock: null, decryptBlock: null, ctrCounter: null, ctr32: null, dbl: null, xorBlock: null, xorend: null, s2v: null};
            r21.expandKeyLE = r36;
            r21.expandKeyDecLE = r35;
            r21.encrypt = r34;
            r21.decrypt = r33;
            r21.encryptBlock = r32;
            r21.decryptBlock = r31;
            r21.ctrCounter = r30;
            r21.ctr32 = r29;
            r21.dbl = r28;
            r21.xorBlock = r27;
            r21.xorend = r26;
            r21.s2v = r25;
            r21 = Reflect.apply(r22, r24, [r21]);
            r20.unsafe = r21;
            r22 = H.globalValue("Object");
            r21 = r22.freeze;
            r19 = {incBytes: null};
            r19.incBytes = r23;
            r19 = Reflect.apply(r21, r22, [r19]);
            r20.__TESTS = r19;
            return r18;
        }
      }
    }, env);
  }

  // F8545 · expandKeyInto
  function make8545(env) {
    return H.capture(function expandKeyInto(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r20 = arg1;
            r18 = r19[0];
            r17 = r19[1];
            r17 = r17[0];
            r16 = void 0;
            r17 = Reflect.apply(r18, r16, [r17]);
            r18 = r17.abytes;
            r17 = "aes key";
            r17 = Reflect.apply(r18, r16, [r20, r16, r17]);
            r21 = [16, 24, 32];
            r18 = r21.includes;
            r17 = r20.length;
            r17 = Reflect.apply(r18, r21, [r17]);
            if (r17) { block = 112; continue; }
            r17 = globalThis;
            r21 = H.globalValue("Error");
            r18 = r20.length;
            r17 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r27 = r17 + r18;
            r18 = void 0;
            r28 = r18;
            r17 = Reflect.construct(r21, [r27]);
            r17 = H.isObject(r17) ? r17 : r18;
            throw r17;
          case 112:
            r18 = arg2;
            r17 = r20.length;
            r5 = 2;
            r12 = r17 >>> r5;
            r2 = 28;
            r17 = r17 + r2;
            r15 = 0;
            r10 = 1;
            r6 = 8;
            r11 = 16;
            r13 = 3;
            r7 = 24;
            r14 = 4;
            r9 = 0;
            r2 = 0;
            if (!(r2 < r12)) { block = 258; continue; }
          case 162:
            r21 = r19[26];
            r0 = r9;
            r3 = r2;
            if (typeof r21 === "function") { block = 190; continue; }
            r27 = "Trying to call a non-function";
            r21 = H.invalid(r27);
          case 190:
            r21 = r20[r0];
            r1 = r0 + r10;
            r22 = r20[r1];
            r1 = r22 << r6;
            r8 = r21 | r1;
            r1 = r0 + r5;
            r21 = r20[r1];
            r1 = r21 << r11;
            r4 = r0 + r13;
            r21 = r20[r4];
            r4 = r21 << r7;
            r1 = r8 | r1;
            r1 = r1 | r4;
            r18[r3] = r1;
            r2 = r3 + r10;
            r9 = r0 + r14;
            if (r2 < r12) { block = 162; continue; }
          case 258:
            r5 = 255;
            r13 = 7;
            r9 = 6;
            r2 = r12;
            if (!(r2 < r17)) { block = 586; continue; }
          case 277:
            r3 = r2 - r10;
            r22 = r18[r3];
            r0 = r2 % r12;
            r3 = r2;
            if (r0 === r15) { block = 415; continue; }
            r21 = r22;
            if (!(r9 < r12)) { block = 559; continue; }
            r0 = r3 & r13;
            r21 = r22;
            if (!(r0 === r14)) { block = 559; continue; }
            r20 = r19[28];
            if (typeof r20 === "function") { block = 342; continue; }
            r27 = "Trying to call a non-function";
            r20 = H.invalid(r27);
          case 342:
            r20 = r19[8];
            r0 = r22 & r5;
            r23 = r20[r0];
            r0 = r22 >>> r6;
            r0 = r0 & r5;
            r24 = r20[r0];
            r0 = r24 << r6;
            r4 = r23 | r0;
            r0 = r22 >>> r11;
            r0 = r0 & r5;
            r23 = r20[r0];
            r0 = r23 << r11;
            r1 = r22 >>> r7;
            r20 = r20[r1];
            r1 = r20 << r7;
            r0 = r4 | r0;
            r21 = r0 | r1;
            block = 559; continue;
          case 415:
            r20 = r19[28];
            r23 = r19[10];
            if (typeof r23 === "function") { block = 441; continue; }
            r27 = "Trying to call a non-function";
            r23 = H.invalid(r27);
          case 441:
            r1 = r22 << r7;
            r0 = r22 >>> r6;
            if (typeof r20 === "function") { block = 467; continue; }
            r27 = "Trying to call a non-function";
            r20 = H.invalid(r27);
          case 467:
            r1 = r1 | r0;
            r20 = r19[8];
            r0 = r1 & r5;
            r22 = r20[r0];
            r0 = r1 >>> r6;
            r0 = r0 & r5;
            r23 = r20[r0];
            r0 = r23 << r6;
            r4 = r22 | r0;
            r0 = r1 >>> r11;
            r0 = r0 & r5;
            r22 = r20[r0];
            r0 = r22 << r11;
            r1 = r1 >>> r7;
            r20 = r20[r1];
            r1 = r20 << r7;
            r20 = r19[20];
            r8 = r3 / r12;
            r8 = r8 - r10;
            r20 = r20[r8];
            r0 = r4 | r0;
            r0 = r0 | r1;
            r21 = r0 ^ r20;
          case 559:
            r0 = r3 - r12;
            r20 = r18[r0];
            r20 = r20 ^ r21;
            r18[r3] = r20;
            r2 = r3 + r10;
            if (r2 < r17) { block = 277; continue; }
          case 586:
            return r17;
        }
      }
    }, env);
  }

  // F8546 · expandKeyDecInto
  function make8546(env) {
    return H.capture(function expandKeyDecInto(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r13 = arg2;
            r15 = r14[29];
            r11 = void 0;
            r12 = arg1;
            r12 = Reflect.apply(r15, r11, [r12, r13]);
            r4 = 1;
            r9 = r12 >>> r4;
            r8 = 0;
            r6 = 4;
            r10 = r12 - r6;
            r7 = 0;
            if (!(r8 < r9)) { block = 92; continue; }
          case 43:
            r5 = r10 - r7;
            r3 = r7;
            r0 = 0;
          case 52:
            r1 = r3 + r0;
            r15 = r13[r1];
            r2 = r5 + r0;
            r16 = r13[r2];
            r13[r1] = r16;
            r13[r2] = r15;
            r0 = r0 + r4;
            if (r0 < r6) { block = 52; continue; }
            r7 = r3 + r6;
            if (r7 < r9) { block = 43; continue; }
          case 92:
            r3 = 255;
            r9 = 8;
            r8 = 16;
            r7 = 24;
            if (!(r6 < r10)) { block = 212; continue; }
          case 108:
            r18 = r13[r6];
            r17 = r14[16];
            r15 = r14[8];
            r0 = r18 & r3;
            r16 = r15[r0];
            r17 = r17[r16];
            r19 = r14[17];
            r0 = r18 >>> r9;
            r0 = r0 & r3;
            r16 = r15[r0];
            r16 = r19[r16];
            r17 = r17 ^ r16;
            r19 = r14[18];
            r0 = r18 >>> r8;
            r0 = r0 & r3;
            r16 = r15[r0];
            r16 = r19[r16];
            r16 = r17 ^ r16;
            r17 = r14[19];
            r0 = r18 >>> r7;
            r15 = r15[r0];
            r15 = r17[r15];
            r15 = r16 ^ r15;
            r13[r6] = r15;
            r6 = r6 + r4;
            if (r6 < r10) { block = 108; continue; }
          case 212:
            return r12;
        }
      }
    }, env);
  }

  // F8547 · expandKeyLE
  function make8547(env) {
    return H.capture(function expandKeyLE(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = arg1;
      r5 = r3[0];
      r2 = r3[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r2]);
      r5 = r2.abytes;
      r2 = "aes key";
      r2 = Reflect.apply(r5, r1, [r4, r1, r2]);
      r6 = [16, 24, 32];
      r5 = r6.includes;
      r2 = r4.length;
      r5 = Reflect.apply(r5, r6, [r2]);
      r2 = globalThis;
      if (!(r5)) {
        r7 = H.globalValue("Error");
        r6 = r4.length;
        r5 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
        r10 = r5 + r6;
        r6 = void 0;
        r11 = r6;
        r5 = Reflect.construct(r7, [r10]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r6 = H.globalValue("Uint32Array");
      r2 = r4.length;
      r0 = 28;
      r10 = r2 + r0;
      r5 = void 0;
      r11 = r5;
      r2 = Reflect.construct(r6, [r10]);
      r2 = H.isObject(r2) ? r2 : r5;
      r3 = r3[29];
      r3 = Reflect.apply(r3, r1, [r4, r2]);
      return r2;
    }, env);
  }

  // F8548 · expandKeyDecLE
  function make8548(env) {
    return H.capture(function expandKeyDecLE(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = arg1;
      r5 = r3[0];
      r2 = r3[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r2]);
      r5 = r2.abytes;
      r2 = "aes key";
      r2 = Reflect.apply(r5, r1, [r4, r1, r2]);
      r6 = [16, 24, 32];
      r5 = r6.includes;
      r2 = r4.length;
      r5 = Reflect.apply(r5, r6, [r2]);
      r2 = globalThis;
      if (!(r5)) {
        r7 = H.globalValue("Error");
        r6 = r4.length;
        r5 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
        r10 = r5 + r6;
        r6 = void 0;
        r11 = r6;
        r5 = Reflect.construct(r7, [r10]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r6 = H.globalValue("Uint32Array");
      r2 = r4.length;
      r0 = 28;
      r10 = r2 + r0;
      r5 = void 0;
      r11 = r5;
      r2 = Reflect.construct(r6, [r10]);
      r2 = H.isObject(r2) ? r2 : r5;
      r3 = r3[30];
      r3 = Reflect.apply(r3, r1, [r4, r2]);
      return r2;
    }, env);
  }

  // F8549 · aesEncBlockXK
  function make8549(env) {
    return H.capture(function aesEncBlockXK(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = env;
            r9 = 4;
            r16 = arg5;
            r14 = r16 - r9;
            r17 = r18[21];
            r19 = r17[0];
            r16 = arg1;
            r22 = r16 ^ r19;
            r19 = r17[1];
            r16 = arg2;
            r24 = r16 ^ r19;
            r19 = r17[2];
            r16 = arg3;
            r20 = r16 ^ r19;
            r19 = r17[3];
            r16 = arg4;
            r21 = r16 ^ r19;
            r3 = r14 - r9;
            r1 = 255;
            r4 = 8;
            r5 = 16;
            r6 = 24;
            r8 = 1;
            r11 = 2;
            r12 = 3;
            r13 = 5;
            r10 = 6;
            r7 = 7;
            r19 = r24;
            r16 = r22;
            r28 = r21;
            r23 = r20;
            r25 = r19;
            r27 = r16;
            r2 = r9;
            if (!(r2 < r3)) { block = 677; continue; }
          case 123:
            r35 = r18[12];
            r0 = r16 & r1;
            r24 = r35[r0];
            r33 = r18[13];
            r0 = r19 >>> r4;
            r0 = r0 & r1;
            r22 = r33[r0];
            r24 = r24 ^ r22;
            r31 = r18[14];
            r0 = r20 >>> r5;
            r0 = r0 & r1;
            r22 = r31[r0];
            r24 = r24 ^ r22;
            r30 = r18[15];
            r0 = r21 >>> r6;
            r22 = r30[r0];
            r26 = r24 ^ r22;
            r22 = r18[21];
            r24 = r22[r2];
            r36 = r26 ^ r24;
            r0 = r19 & r1;
            r26 = r35[r0];
            r0 = r20 >>> r4;
            r0 = r0 & r1;
            r24 = r33[r0];
            r26 = r26 ^ r24;
            r0 = r21 >>> r5;
            r0 = r0 & r1;
            r24 = r31[r0];
            r26 = r26 ^ r24;
            r0 = r16 >>> r6;
            r24 = r30[r0];
            r26 = r26 ^ r24;
            r0 = r2 + r8;
            r24 = r22[r0];
            r34 = r26 ^ r24;
            r0 = r20 & r1;
            r26 = r35[r0];
            r0 = r21 >>> r4;
            r0 = r0 & r1;
            r24 = r33[r0];
            r26 = r26 ^ r24;
            r0 = r16 >>> r5;
            r0 = r0 & r1;
            r24 = r31[r0];
            r26 = r26 ^ r24;
            r0 = r19 >>> r6;
            r24 = r30[r0];
            r26 = r26 ^ r24;
            r0 = r2 + r11;
            r24 = r22[r0];
            r32 = r26 ^ r24;
            r0 = r21 & r1;
            r26 = r35[r0];
            r0 = r16 >>> r4;
            r0 = r0 & r1;
            r24 = r33[r0];
            r26 = r26 ^ r24;
            r0 = r19 >>> r5;
            r0 = r0 & r1;
            r24 = r31[r0];
            r26 = r26 ^ r24;
            r0 = r20 >>> r6;
            r24 = r30[r0];
            r26 = r26 ^ r24;
            r0 = r2 + r12;
            r24 = r22[r0];
            r37 = r26 ^ r24;
            r0 = r36 & r1;
            r26 = r35[r0];
            r0 = r34 >>> r4;
            r0 = r0 & r1;
            r24 = r33[r0];
            r26 = r26 ^ r24;
            r0 = r32 >>> r5;
            r0 = r0 & r1;
            r24 = r31[r0];
            r26 = r26 ^ r24;
            r0 = r37 >>> r6;
            r24 = r30[r0];
            r26 = r26 ^ r24;
            r0 = r2 + r9;
            r24 = r22[r0];
            r16 = r26 ^ r24;
            r0 = r34 & r1;
            r29 = r35[r0];
            r0 = r32 >>> r4;
            r0 = r0 & r1;
            r26 = r33[r0];
            r29 = r29 ^ r26;
            r0 = r37 >>> r5;
            r0 = r0 & r1;
            r26 = r31[r0];
            r29 = r29 ^ r26;
            r0 = r36 >>> r6;
            r26 = r30[r0];
            r29 = r29 ^ r26;
            r0 = r2 + r13;
            r26 = r22[r0];
            r19 = r29 ^ r26;
            r0 = r32 & r1;
            r38 = r35[r0];
            r0 = r37 >>> r4;
            r0 = r0 & r1;
            r29 = r33[r0];
            r38 = r38 ^ r29;
            r0 = r36 >>> r5;
            r0 = r0 & r1;
            r29 = r31[r0];
            r38 = r38 ^ r29;
            r0 = r34 >>> r6;
            r29 = r30[r0];
            r38 = r38 ^ r29;
            r0 = r2 + r10;
            r29 = r22[r0];
            r20 = r38 ^ r29;
            r0 = r37 & r1;
            r35 = r35[r0];
            r0 = r36 >>> r4;
            r0 = r0 & r1;
            r33 = r33[r0];
            r33 = r35 ^ r33;
            r0 = r34 >>> r5;
            r0 = r0 & r1;
            r31 = r31[r0];
            r31 = r33 ^ r31;
            r0 = r32 >>> r6;
            r30 = r30[r0];
            r31 = r31 ^ r30;
            r0 = r2 + r7;
            r30 = r22[r0];
            r21 = r31 ^ r30;
            r2 = r2 + r4;
            r28 = r21;
            r23 = r20;
            r25 = r19;
            r27 = r16;
            r17 = r22;
            if (r2 < r3) { block = 123; continue; }
          case 677:
            r26 = r18[12];
            r2 = r27 & r1;
            r19 = r26[r2];
            r24 = r18[13];
            r2 = r25 >>> r4;
            r2 = r2 & r1;
            r16 = r24[r2];
            r19 = r19 ^ r16;
            r21 = r18[14];
            r2 = r23 >>> r5;
            r2 = r2 & r1;
            r16 = r21[r2];
            r20 = r19 ^ r16;
            r16 = r18[15];
            r2 = r28 >>> r6;
            r19 = r16[r2];
            r20 = r20 ^ r19;
            r19 = r17[r3];
            r22 = r20 ^ r19;
            r3 = r25 & r1;
            r20 = r26[r3];
            r3 = r23 >>> r4;
            r3 = r3 & r1;
            r19 = r24[r3];
            r20 = r20 ^ r19;
            r3 = r28 >>> r5;
            r3 = r3 & r1;
            r19 = r21[r3];
            r20 = r20 ^ r19;
            r3 = r27 >>> r6;
            r19 = r16[r3];
            r20 = r20 ^ r19;
            r3 = r14 - r12;
            r19 = r17[r3];
            r20 = r20 ^ r19;
            r3 = r23 & r1;
            r29 = r26[r3];
            r3 = r28 >>> r4;
            r3 = r3 & r1;
            r19 = r24[r3];
            r29 = r29 ^ r19;
            r3 = r27 >>> r5;
            r3 = r3 & r1;
            r19 = r21[r3];
            r29 = r29 ^ r19;
            r3 = r25 >>> r6;
            r19 = r16[r3];
            r29 = r29 ^ r19;
            r3 = r14 - r11;
            r19 = r17[r3];
            r19 = r29 ^ r19;
            r3 = r28 & r1;
            r26 = r26[r3];
            r3 = r27 >>> r4;
            r3 = r3 & r1;
            r24 = r24[r3];
            r24 = r26 ^ r24;
            r3 = r25 >>> r5;
            r3 = r3 & r1;
            r21 = r21[r3];
            r21 = r24 ^ r21;
            r3 = r23 >>> r6;
            r16 = r16[r3];
            r21 = r21 ^ r16;
            r3 = r14 - r8;
            r16 = r17[r3];
            r21 = r21 ^ r16;
            r16 = r18[22];
            r18 = r18[8];
            r3 = r22 & r1;
            r23 = r18[r3];
            r3 = r20 >>> r4;
            r3 = r3 & r1;
            r24 = r18[r3];
            r3 = r24 << r4;
            r7 = r23 | r3;
            r3 = r19 >>> r5;
            r3 = r3 & r1;
            r23 = r18[r3];
            r3 = r23 << r5;
            r2 = r21 >>> r6;
            r23 = r18[r2];
            r2 = r23 << r6;
            r23 = r17[r14];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r2 = r3 ^ r23;
            r3 = 0;
            r16[r3] = r2;
            r3 = r20 & r1;
            r23 = r18[r3];
            r3 = r19 >>> r4;
            r3 = r3 & r1;
            r24 = r18[r3];
            r3 = r24 << r4;
            r7 = r23 | r3;
            r3 = r21 >>> r5;
            r3 = r3 & r1;
            r23 = r18[r3];
            r3 = r23 << r5;
            r2 = r22 >>> r6;
            r23 = r18[r2];
            r2 = r23 << r6;
            r10 = r14 + r8;
            r23 = r17[r10];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r3 = r3 ^ r23;
            r16[r8] = r3;
            r3 = r19 & r1;
            r23 = r18[r3];
            r3 = r21 >>> r4;
            r3 = r3 & r1;
            r24 = r18[r3];
            r3 = r24 << r4;
            r2 = r23 | r3;
            r3 = r22 >>> r5;
            r3 = r3 & r1;
            r23 = r18[r3];
            r3 = r23 << r5;
            r8 = r20 >>> r6;
            r23 = r18[r8];
            r8 = r23 << r6;
            r7 = r14 + r11;
            r23 = r17[r7];
            r3 = r2 | r3;
            r3 = r3 | r8;
            r3 = r3 ^ r23;
            r16[r11] = r3;
            r3 = r21 & r1;
            r21 = r18[r3];
            r3 = r22 >>> r4;
            r3 = r3 & r1;
            r22 = r18[r3];
            r4 = r22 << r4;
            r4 = r21 | r4;
            r3 = r20 >>> r5;
            r3 = r3 & r1;
            r20 = r18[r3];
            r5 = r20 << r5;
            r3 = r19 >>> r6;
            r18 = r18[r3];
            r6 = r18 << r6;
            r14 = r14 + r12;
            r17 = r17[r14];
            r5 = r4 | r5;
            r5 = r5 | r6;
            r5 = r5 ^ r17;
            r16[r12] = r5;
            r15 = void 0;
            return r15;
        }
      }
    }, env);
  }

  // F8550 · encrypt
  function make8550(env) {
    return H.capture(function encrypt(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r16 = arg1;
            r15 = r16.length;
            r11 = 4;
            r14 = r15 - r11;
            r18 = r16[0];
            r15 = arg2;
            r21 = r15 ^ r18;
            r18 = r16[1];
            r15 = arg3;
            r23 = r15 ^ r18;
            r18 = r16[2];
            r15 = arg4;
            r19 = r15 ^ r18;
            r18 = r16[3];
            r15 = arg5;
            r20 = r15 ^ r18;
            r3 = r14 - r11;
            r1 = 255;
            r4 = 8;
            r5 = 16;
            r6 = 24;
            r8 = 1;
            r9 = 2;
            r10 = 3;
            r12 = 5;
            r13 = 6;
            r7 = 7;
            r18 = r23;
            r15 = r21;
            r27 = r20;
            r22 = r19;
            r24 = r18;
            r26 = r15;
            r2 = r11;
            if (!(r2 < r3)) { block = 671; continue; }
          case 124:
            r33 = r17[12];
            r0 = r15 & r1;
            r23 = r33[r0];
            r31 = r17[13];
            r0 = r18 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r29 = r17[14];
            r0 = r19 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r28 = r17[15];
            r0 = r20 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r21 = r16[r2];
            r34 = r23 ^ r21;
            r0 = r18 & r1;
            r23 = r33[r0];
            r0 = r19 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r20 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r15 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r8;
            r21 = r16[r0];
            r32 = r23 ^ r21;
            r0 = r19 & r1;
            r23 = r33[r0];
            r0 = r20 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r15 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r18 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r9;
            r21 = r16[r0];
            r30 = r23 ^ r21;
            r0 = r20 & r1;
            r23 = r33[r0];
            r0 = r15 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r18 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r19 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r10;
            r21 = r16[r0];
            r35 = r23 ^ r21;
            r0 = r34 & r1;
            r23 = r33[r0];
            r0 = r32 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r30 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r35 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r11;
            r21 = r16[r0];
            r15 = r23 ^ r21;
            r0 = r32 & r1;
            r25 = r33[r0];
            r0 = r30 >>> r4;
            r0 = r0 & r1;
            r23 = r31[r0];
            r25 = r25 ^ r23;
            r0 = r35 >>> r5;
            r0 = r0 & r1;
            r23 = r29[r0];
            r25 = r25 ^ r23;
            r0 = r34 >>> r6;
            r23 = r28[r0];
            r25 = r25 ^ r23;
            r0 = r2 + r12;
            r23 = r16[r0];
            r18 = r25 ^ r23;
            r0 = r30 & r1;
            r36 = r33[r0];
            r0 = r35 >>> r4;
            r0 = r0 & r1;
            r25 = r31[r0];
            r36 = r36 ^ r25;
            r0 = r34 >>> r5;
            r0 = r0 & r1;
            r25 = r29[r0];
            r36 = r36 ^ r25;
            r0 = r32 >>> r6;
            r25 = r28[r0];
            r36 = r36 ^ r25;
            r0 = r2 + r13;
            r25 = r16[r0];
            r19 = r36 ^ r25;
            r0 = r35 & r1;
            r33 = r33[r0];
            r0 = r34 >>> r4;
            r0 = r0 & r1;
            r31 = r31[r0];
            r31 = r33 ^ r31;
            r0 = r32 >>> r5;
            r0 = r0 & r1;
            r29 = r29[r0];
            r29 = r31 ^ r29;
            r0 = r30 >>> r6;
            r28 = r28[r0];
            r29 = r29 ^ r28;
            r0 = r2 + r7;
            r28 = r16[r0];
            r20 = r29 ^ r28;
            r2 = r2 + r4;
            r27 = r20;
            r22 = r19;
            r24 = r18;
            r26 = r15;
            if (r2 < r3) { block = 124; continue; }
          case 671:
            r25 = r17[12];
            r2 = r26 & r1;
            r18 = r25[r2];
            r23 = r17[13];
            r2 = r24 >>> r4;
            r2 = r2 & r1;
            r15 = r23[r2];
            r18 = r18 ^ r15;
            r20 = r17[14];
            r2 = r22 >>> r5;
            r2 = r2 & r1;
            r15 = r20[r2];
            r19 = r18 ^ r15;
            r15 = r17[15];
            r2 = r27 >>> r6;
            r18 = r15[r2];
            r19 = r19 ^ r18;
            r18 = r16[r3];
            r21 = r19 ^ r18;
            r3 = r24 & r1;
            r19 = r25[r3];
            r3 = r22 >>> r4;
            r3 = r3 & r1;
            r18 = r23[r3];
            r19 = r19 ^ r18;
            r3 = r27 >>> r5;
            r3 = r3 & r1;
            r18 = r20[r3];
            r19 = r19 ^ r18;
            r3 = r26 >>> r6;
            r18 = r15[r3];
            r19 = r19 ^ r18;
            r3 = r14 - r10;
            r18 = r16[r3];
            r19 = r19 ^ r18;
            r3 = r22 & r1;
            r28 = r25[r3];
            r3 = r27 >>> r4;
            r3 = r3 & r1;
            r18 = r23[r3];
            r28 = r28 ^ r18;
            r3 = r26 >>> r5;
            r3 = r3 & r1;
            r18 = r20[r3];
            r28 = r28 ^ r18;
            r3 = r24 >>> r6;
            r18 = r15[r3];
            r28 = r28 ^ r18;
            r3 = r14 - r9;
            r18 = r16[r3];
            r18 = r28 ^ r18;
            r3 = r27 & r1;
            r25 = r25[r3];
            r3 = r26 >>> r4;
            r3 = r3 & r1;
            r23 = r23[r3];
            r23 = r25 ^ r23;
            r3 = r24 >>> r5;
            r3 = r3 & r1;
            r20 = r20[r3];
            r20 = r23 ^ r20;
            r3 = r22 >>> r6;
            r15 = r15[r3];
            r20 = r20 ^ r15;
            r3 = r14 - r8;
            r15 = r16[r3];
            r20 = r20 ^ r15;
            r15 = {s0: null, s1: null, s2: null, s3: null};
            r17 = r17[8];
            r3 = r21 & r1;
            r22 = r17[r3];
            r3 = r19 >>> r4;
            r3 = r3 & r1;
            r23 = r17[r3];
            r3 = r23 << r4;
            r7 = r22 | r3;
            r3 = r18 >>> r5;
            r3 = r3 & r1;
            r22 = r17[r3];
            r3 = r22 << r5;
            r2 = r20 >>> r6;
            r22 = r17[r2];
            r2 = r22 << r6;
            r22 = r16[r14];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r3 = r3 ^ r22;
            r15.s0 = r3;
            r3 = r19 & r1;
            r22 = r17[r3];
            r3 = r18 >>> r4;
            r3 = r3 & r1;
            r23 = r17[r3];
            r3 = r23 << r4;
            r7 = r22 | r3;
            r3 = r20 >>> r5;
            r3 = r3 & r1;
            r22 = r17[r3];
            r3 = r22 << r5;
            r2 = r21 >>> r6;
            r22 = r17[r2];
            r2 = r22 << r6;
            r8 = r14 + r8;
            r22 = r16[r8];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r3 = r3 ^ r22;
            r15.s1 = r3;
            r3 = r18 & r1;
            r22 = r17[r3];
            r3 = r20 >>> r4;
            r3 = r3 & r1;
            r23 = r17[r3];
            r3 = r23 << r4;
            r7 = r22 | r3;
            r3 = r21 >>> r5;
            r3 = r3 & r1;
            r22 = r17[r3];
            r3 = r22 << r5;
            r2 = r19 >>> r6;
            r22 = r17[r2];
            r2 = r22 << r6;
            r9 = r14 + r9;
            r22 = r16[r9];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r3 = r3 ^ r22;
            r15.s2 = r3;
            r3 = r20 & r1;
            r20 = r17[r3];
            r3 = r21 >>> r4;
            r3 = r3 & r1;
            r21 = r17[r3];
            r4 = r21 << r4;
            r4 = r20 | r4;
            r3 = r19 >>> r5;
            r3 = r3 & r1;
            r19 = r17[r3];
            r5 = r19 << r5;
            r3 = r18 >>> r6;
            r17 = r17[r3];
            r6 = r17 << r6;
            r10 = r14 + r10;
            r16 = r16[r10];
            r5 = r4 | r5;
            r5 = r5 | r6;
            r5 = r5 ^ r16;
            r15.s3 = r5;
            return r15;
        }
      }
    }, env);
  }

  // F8551 · decrypt
  function make8551(env) {
    return H.capture(function decrypt(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r16 = arg1;
            r15 = r16.length;
            r11 = 4;
            r14 = r15 - r11;
            r18 = r16[0];
            r15 = arg2;
            r21 = r15 ^ r18;
            r18 = r16[1];
            r15 = arg3;
            r22 = r15 ^ r18;
            r18 = r16[2];
            r15 = arg4;
            r19 = r15 ^ r18;
            r18 = r16[3];
            r15 = arg5;
            r20 = r15 ^ r18;
            r3 = r14 - r11;
            r1 = 255;
            r4 = 8;
            r5 = 16;
            r6 = 24;
            r8 = 1;
            r9 = 2;
            r10 = 3;
            r12 = 5;
            r13 = 6;
            r7 = 7;
            r18 = r22;
            r15 = r21;
            r27 = r20;
            r26 = r19;
            r24 = r18;
            r22 = r15;
            r2 = r11;
            if (!(r2 < r3)) { block = 671; continue; }
          case 124:
            r33 = r17[16];
            r0 = r15 & r1;
            r23 = r33[r0];
            r31 = r17[17];
            r0 = r20 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r29 = r17[18];
            r0 = r19 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r28 = r17[19];
            r0 = r18 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r21 = r16[r2];
            r30 = r23 ^ r21;
            r0 = r18 & r1;
            r23 = r33[r0];
            r0 = r15 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r20 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r19 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r8;
            r21 = r16[r0];
            r32 = r23 ^ r21;
            r0 = r19 & r1;
            r23 = r33[r0];
            r0 = r18 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r15 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r20 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r9;
            r21 = r16[r0];
            r34 = r23 ^ r21;
            r0 = r20 & r1;
            r23 = r33[r0];
            r0 = r19 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r18 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r15 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r10;
            r21 = r16[r0];
            r35 = r23 ^ r21;
            r0 = r30 & r1;
            r23 = r33[r0];
            r0 = r35 >>> r4;
            r0 = r0 & r1;
            r21 = r31[r0];
            r23 = r23 ^ r21;
            r0 = r34 >>> r5;
            r0 = r0 & r1;
            r21 = r29[r0];
            r23 = r23 ^ r21;
            r0 = r32 >>> r6;
            r21 = r28[r0];
            r23 = r23 ^ r21;
            r0 = r2 + r11;
            r21 = r16[r0];
            r15 = r23 ^ r21;
            r0 = r32 & r1;
            r25 = r33[r0];
            r0 = r30 >>> r4;
            r0 = r0 & r1;
            r23 = r31[r0];
            r25 = r25 ^ r23;
            r0 = r35 >>> r5;
            r0 = r0 & r1;
            r23 = r29[r0];
            r25 = r25 ^ r23;
            r0 = r34 >>> r6;
            r23 = r28[r0];
            r25 = r25 ^ r23;
            r0 = r2 + r12;
            r23 = r16[r0];
            r18 = r25 ^ r23;
            r0 = r34 & r1;
            r36 = r33[r0];
            r0 = r32 >>> r4;
            r0 = r0 & r1;
            r25 = r31[r0];
            r36 = r36 ^ r25;
            r0 = r30 >>> r5;
            r0 = r0 & r1;
            r25 = r29[r0];
            r36 = r36 ^ r25;
            r0 = r35 >>> r6;
            r25 = r28[r0];
            r36 = r36 ^ r25;
            r0 = r2 + r13;
            r25 = r16[r0];
            r19 = r36 ^ r25;
            r0 = r35 & r1;
            r33 = r33[r0];
            r0 = r34 >>> r4;
            r0 = r0 & r1;
            r31 = r31[r0];
            r31 = r33 ^ r31;
            r0 = r32 >>> r5;
            r0 = r0 & r1;
            r29 = r29[r0];
            r29 = r31 ^ r29;
            r0 = r30 >>> r6;
            r28 = r28[r0];
            r29 = r29 ^ r28;
            r0 = r2 + r7;
            r28 = r16[r0];
            r20 = r29 ^ r28;
            r2 = r2 + r4;
            r27 = r20;
            r26 = r19;
            r24 = r18;
            r22 = r15;
            if (r2 < r3) { block = 124; continue; }
          case 671:
            r25 = r17[16];
            r2 = r22 & r1;
            r18 = r25[r2];
            r23 = r17[17];
            r2 = r27 >>> r4;
            r2 = r2 & r1;
            r15 = r23[r2];
            r18 = r18 ^ r15;
            r20 = r17[18];
            r2 = r26 >>> r5;
            r2 = r2 & r1;
            r15 = r20[r2];
            r19 = r18 ^ r15;
            r15 = r17[19];
            r2 = r24 >>> r6;
            r18 = r15[r2];
            r19 = r19 ^ r18;
            r18 = r16[r3];
            r18 = r19 ^ r18;
            r3 = r24 & r1;
            r21 = r25[r3];
            r3 = r22 >>> r4;
            r3 = r3 & r1;
            r19 = r23[r3];
            r21 = r21 ^ r19;
            r3 = r27 >>> r5;
            r3 = r3 & r1;
            r19 = r20[r3];
            r21 = r21 ^ r19;
            r3 = r26 >>> r6;
            r19 = r15[r3];
            r21 = r21 ^ r19;
            r3 = r14 - r10;
            r19 = r16[r3];
            r19 = r21 ^ r19;
            r3 = r26 & r1;
            r28 = r25[r3];
            r3 = r24 >>> r4;
            r3 = r3 & r1;
            r21 = r23[r3];
            r28 = r28 ^ r21;
            r3 = r22 >>> r5;
            r3 = r3 & r1;
            r21 = r20[r3];
            r28 = r28 ^ r21;
            r3 = r27 >>> r6;
            r21 = r15[r3];
            r28 = r28 ^ r21;
            r3 = r14 - r9;
            r21 = r16[r3];
            r21 = r28 ^ r21;
            r3 = r27 & r1;
            r25 = r25[r3];
            r3 = r26 >>> r4;
            r3 = r3 & r1;
            r23 = r23[r3];
            r23 = r25 ^ r23;
            r3 = r24 >>> r5;
            r3 = r3 & r1;
            r20 = r20[r3];
            r20 = r23 ^ r20;
            r3 = r22 >>> r6;
            r15 = r15[r3];
            r20 = r20 ^ r15;
            r3 = r14 - r8;
            r15 = r16[r3];
            r20 = r20 ^ r15;
            r15 = {s0: null, s1: null, s2: null, s3: null};
            r17 = r17[9];
            r3 = r18 & r1;
            r22 = r17[r3];
            r3 = r20 >>> r4;
            r3 = r3 & r1;
            r23 = r17[r3];
            r3 = r23 << r4;
            r7 = r22 | r3;
            r3 = r21 >>> r5;
            r3 = r3 & r1;
            r22 = r17[r3];
            r3 = r22 << r5;
            r2 = r19 >>> r6;
            r22 = r17[r2];
            r2 = r22 << r6;
            r22 = r16[r14];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r3 = r3 ^ r22;
            r15.s0 = r3;
            r3 = r19 & r1;
            r22 = r17[r3];
            r3 = r18 >>> r4;
            r3 = r3 & r1;
            r23 = r17[r3];
            r3 = r23 << r4;
            r7 = r22 | r3;
            r3 = r20 >>> r5;
            r3 = r3 & r1;
            r22 = r17[r3];
            r3 = r22 << r5;
            r2 = r21 >>> r6;
            r22 = r17[r2];
            r2 = r22 << r6;
            r8 = r14 + r8;
            r22 = r16[r8];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r3 = r3 ^ r22;
            r15.s1 = r3;
            r3 = r21 & r1;
            r22 = r17[r3];
            r3 = r19 >>> r4;
            r3 = r3 & r1;
            r23 = r17[r3];
            r3 = r23 << r4;
            r7 = r22 | r3;
            r3 = r18 >>> r5;
            r3 = r3 & r1;
            r22 = r17[r3];
            r3 = r22 << r5;
            r2 = r20 >>> r6;
            r22 = r17[r2];
            r2 = r22 << r6;
            r9 = r14 + r9;
            r22 = r16[r9];
            r3 = r7 | r3;
            r3 = r3 | r2;
            r3 = r3 ^ r22;
            r15.s2 = r3;
            r3 = r20 & r1;
            r20 = r17[r3];
            r3 = r21 >>> r4;
            r3 = r3 & r1;
            r21 = r17[r3];
            r4 = r21 << r4;
            r4 = r20 | r4;
            r3 = r19 >>> r5;
            r3 = r3 & r1;
            r19 = r17[r3];
            r5 = r19 << r5;
            r3 = r18 >>> r6;
            r17 = r17[r3];
            r6 = r17 << r6;
            r10 = r14 + r10;
            r16 = r16[r10];
            r5 = r4 | r5;
            r5 = r5 | r6;
            r5 = r5 ^ r16;
            r15.s3 = r5;
            return r15;
        }
      }
    }, env);
  }

  // F8552 · ctrWordsXK
  function make8552(env) {
    return H.capture(function ctrWordsXK(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108, r109, r110, r111;
      var r112, r113, r114, r115, r116, r117, r118, r119, r120, r121, r122, r123, r124, r125;
      var r126, r127, r128, r129, r130, r131, r132, r133, r134, r135, r136, r137, r138, r139;
      var r140, r141, r142, r143, r144, r145, r146, r147, r148, r149, r150, r151, r152, r153;
      var r154, r155, r156, r157, r158, r159, r160, r161, r162, r163, r164, r165, r166, r167;
      var r168, r169, r170, r171, r172, r173, r174, r175, r176, r177, r178, r179, r180, r181;
      var r182, r183, r184, r185;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r56 = env;
            r62 = arg2;
            r61 = arg4;
            r57 = arg7;
            r60 = r61;
            if (r62) { block = 48; continue; }
            r59 = r56[0];
            r58 = r56[1];
            r58 = r58[0];
            r54 = void 0;
            r58 = Reflect.apply(r59, r54, [r58]);
            r58 = r58.byteSwap;
            r60 = Reflect.apply(r58, r54, [r57]);
          case 48:
            r70 = arg1;
            r69 = arg3;
            r59 = arg5;
            r58 = arg6;
            r68 = arg8;
            r67 = arg9;
            r66 = arg10;
            r23 = r60 >>> 0;
            r2 = 8;
            if (r66 <= r2) { block = 4981; continue; }
            r60 = r56[21];
            r89 = r60[0];
            r88 = r60[1];
            r87 = r60[2];
            r86 = r60[3];
            r85 = r60[4];
            r84 = r60[5];
            r83 = r60[6];
            r82 = r60[7];
            r81 = r60[8];
            r80 = r60[9];
            r79 = r60[10];
            r78 = r60[11];
            r11 = 32;
            r20 = r70 - r11;
            if (r62) { block = 153; continue; }
            r11 = 24;
            r13 = r86 >>> r11;
            block = 160; continue;
          case 153:
            r11 = 255;
            r13 = r89 & r11;
          case 160:
            if (r62) { block = 376; continue; }
            r72 = r61 ^ r89;
            r71 = r59 ^ r88;
            r64 = r58 ^ r87;
            r73 = r56[12];
            r10 = 255;
            r11 = r72 & r10;
            r63 = r73[r11];
            r65 = r56[13];
            r11 = r71 >>> r2;
            r11 = r11 & r10;
            r60 = r65[r11];
            r74 = r63 ^ r60;
            r63 = r56[14];
            r12 = 16;
            r11 = r64 >>> r12;
            r11 = r11 & r10;
            r60 = r63[r11];
            r60 = r74 ^ r60;
            r77 = r60 ^ r85;
            r11 = r71 & r10;
            r74 = r73[r11];
            r11 = r64 >>> r2;
            r11 = r11 & r10;
            r60 = r65[r11];
            r75 = r74 ^ r60;
            r60 = r56[15];
            r11 = 24;
            r21 = r72 >>> r11;
            r74 = r60[r21];
            r74 = r75 ^ r74;
            r76 = r74 ^ r84;
            r21 = r64 & r10;
            r74 = r73[r21];
            r21 = r72 >>> r12;
            r21 = r21 & r10;
            r73 = r63[r21];
            r74 = r74 ^ r73;
            r21 = r71 >>> r11;
            r73 = r60[r21];
            r73 = r74 ^ r73;
            r75 = r73 ^ r83;
            r21 = r72 >>> r2;
            r21 = r21 & r10;
            r65 = r65[r21];
            r12 = r71 >>> r12;
            r12 = r12 & r10;
            r63 = r63[r12];
            r63 = r65 ^ r63;
            r11 = r64 >>> r11;
            r60 = r60[r11];
            r60 = r63 ^ r60;
            r74 = r60 ^ r82;
            block = 581; continue;
          case 376:
            r90 = r59 ^ r88;
            r72 = r58 ^ r87;
            r91 = r57 ^ r86;
            r64 = r56[13];
            r11 = r90 >>> r2;
            r10 = 255;
            r11 = r11 & r10;
            r63 = r64[r11];
            r71 = r56[14];
            r12 = 16;
            r11 = r72 >>> r12;
            r11 = r11 & r10;
            r60 = r71[r11];
            r63 = r63 ^ r60;
            r65 = r56[15];
            r11 = 24;
            r21 = r91 >>> r11;
            r60 = r65[r21];
            r60 = r63 ^ r60;
            r77 = r60 ^ r85;
            r73 = r56[12];
            r21 = r90 & r10;
            r92 = r73[r21];
            r21 = r72 >>> r2;
            r21 = r21 & r10;
            r63 = r64[r21];
            r92 = r92 ^ r63;
            r21 = r91 >>> r12;
            r21 = r21 & r10;
            r63 = r71[r21];
            r63 = r92 ^ r63;
            r76 = r63 ^ r84;
            r21 = r72 & r10;
            r92 = r73[r21];
            r21 = r91 >>> r2;
            r21 = r21 & r10;
            r64 = r64[r21];
            r92 = r92 ^ r64;
            r21 = r90 >>> r11;
            r64 = r65[r21];
            r64 = r92 ^ r64;
            r75 = r64 ^ r83;
            r21 = r91 & r10;
            r73 = r73[r21];
            r12 = r90 >>> r12;
            r12 = r12 & r10;
            r71 = r71[r12];
            r71 = r73 ^ r71;
            r11 = r72 >>> r11;
            r65 = r65[r11];
            r65 = r71 ^ r65;
            r74 = r65 ^ r82;
          case 581:
            r21 = 0;
            r55 = r21 < r66;
            r1 = 255;
            r3 = 16;
            r4 = 24;
            r54 = void 0;
            r10 = 1;
            r12 = 2;
            r24 = r20 + r10;
            r25 = r20 + r12;
            r11 = 3;
            r26 = r20 + r11;
            r17 = 4;
            r27 = r20 + r17;
            r15 = 5;
            r28 = r20 + r15;
            r15 = 6;
            r29 = r20 + r15;
            r15 = 7;
            r30 = r20 + r15;
            r31 = r20 + r2;
            r15 = 9;
            r32 = r20 + r15;
            r15 = 10;
            r33 = r20 + r15;
            r15 = 11;
            r34 = r20 + r15;
            r52 = 12;
            r35 = r20 + r52;
            r15 = 13;
            r36 = r20 + r15;
            r15 = 14;
            r37 = r20 + r15;
            r15 = 15;
            r38 = r20 + r15;
            r39 = r20 + r3;
            r15 = 17;
            r40 = r20 + r15;
            r15 = 18;
            r41 = r20 + r15;
            r15 = 19;
            r42 = r20 + r15;
            r53 = 20;
            r43 = r20 + r53;
            r15 = 21;
            r44 = r20 + r15;
            r15 = 22;
            r45 = r20 + r15;
            r15 = 23;
            r46 = r20 + r15;
            r47 = r20 + r4;
            r15 = 25;
            r48 = r20 + r15;
            r15 = 26;
            r49 = r20 + r15;
            r15 = 27;
            r50 = r20 + r15;
            r15 = 28;
            r51 = r20 + r15;
            r15 = 29;
            r14 = r20 + r15;
            r15 = 30;
            r18 = r20 + r15;
            r15 = 31;
            r19 = r20 + r15;
            r22 = 256;
            r73 = 0;
            r16 = r23;
            r72 = r58;
            r71 = r59;
            r63 = r61;
            r15 = r16;
            r64 = r72;
            r65 = r71;
            r60 = r63;
            if (!r55) { block = 4919; continue; }
          case 844:
            r8 = r16 & r1;
            r9 = r22 - r8;
            r6 = r9 << r12;
            r92 = r73 + r6;
            r91 = r73;
            r106 = r74;
            r101 = r75;
            r100 = r76;
            r98 = r77;
            r9 = r16;
            r99 = r72;
            r102 = r71;
            r108 = r63;
            r90 = r66;
            if (!(r92 < r90)) { block = 898; continue; }
            r90 = r91 + r6;
          case 898:
            if (r62) { block = 991; continue; }
            r93 = r56[0];
            r92 = r56[1];
            r92 = r92[0];
            r92 = Reflect.apply(r93, r54, [r92]);
            r92 = r92.byteSwap;
            r92 = Reflect.apply(r92, r54, [r9]);
            r95 = r92 ^ r86;
            r105 = r56[14];
            r6 = r95 >>> r3;
            r6 = r6 & r1;
            r92 = r105[r6];
            r93 = r100 ^ r92;
            r107 = r56[13];
            r6 = r95 >>> r2;
            r6 = r6 & r1;
            r92 = r107[r6];
            r92 = r101 ^ r92;
            r94 = r56[12];
            r6 = r95 & r1;
            r94 = r94[r6];
            r94 = r106 ^ r94;
            block = 1057; continue;
          case 991:
            r6 = r9 ^ r89;
            r95 = r56[15];
            r0 = r6 >>> r4;
            r95 = r95[r0];
            r93 = r100 ^ r95;
            r96 = r56[14];
            r0 = r6 >>> r3;
            r0 = r0 & r1;
            r95 = r96[r0];
            r92 = r101 ^ r95;
            r95 = r56[13];
            r6 = r6 >>> r2;
            r6 = r6 & r1;
            r104 = r95[r6];
            r94 = r106 ^ r104;
            r105 = r96;
            r107 = r95;
          case 1057:
            r6 = r93 >>> r2;
            r6 = r6 & r1;
            r96 = r107[r6];
            r6 = r92 >>> r3;
            r6 = r6 & r1;
            r95 = r105[r6];
            r96 = r96 ^ r95;
            r104 = r56[15];
            r6 = r94 >>> r4;
            r95 = r104[r6];
            r95 = r96 ^ r95;
            r155 = r95 ^ r81;
            r103 = r56[12];
            r6 = r93 & r1;
            r96 = r103[r6];
            r6 = r92 >>> r2;
            r6 = r6 & r1;
            r95 = r107[r6];
            r96 = r96 ^ r95;
            r6 = r94 >>> r3;
            r6 = r6 & r1;
            r95 = r105[r6];
            r95 = r96 ^ r95;
            r154 = r95 ^ r80;
            r6 = r92 & r1;
            r96 = r103[r6];
            r6 = r94 >>> r2;
            r6 = r6 & r1;
            r95 = r107[r6];
            r96 = r96 ^ r95;
            r6 = r93 >>> r4;
            r95 = r104[r6];
            r95 = r96 ^ r95;
            r153 = r95 ^ r79;
            r6 = r94 & r1;
            r94 = r103[r6];
            r6 = r93 >>> r3;
            r6 = r6 & r1;
            r93 = r105[r6];
            r93 = r94 ^ r93;
            r6 = r92 >>> r4;
            r92 = r104[r6];
            r92 = r93 ^ r92;
            r152 = r92 ^ r78;
            r92 = r56[21];
            r151 = r92[r20];
            r150 = r92[r24];
            r149 = r92[r25];
            r148 = r92[r26];
            r147 = r92[r27];
            r146 = r92[r28];
            r145 = r92[r29];
            r144 = r92[r30];
            r143 = r92[r31];
            r142 = r92[r32];
            r141 = r92[r33];
            r140 = r92[r34];
            r139 = r92[r35];
            r138 = r92[r36];
            r137 = r92[r37];
            r136 = r92[r38];
            r135 = r92[r39];
            r134 = r92[r40];
            r133 = r92[r41];
            r132 = r92[r42];
            r131 = r92[r43];
            r130 = r92[r44];
            r129 = r92[r45];
            r128 = r92[r46];
            r127 = r92[r47];
            r126 = r92[r48];
            r125 = r92[r49];
            r124 = r92[r50];
            r123 = r92[r51];
            r122 = r92[r14];
            r121 = r92[r18];
            r120 = r92[r19];
            r119 = r92[12];
            r118 = r92[13];
            r117 = r92[14];
            r116 = r92[15];
            r115 = r92[16];
            r114 = r92[17];
            r113 = r92[18];
            r112 = r92[19];
            r111 = r92[20];
            r110 = r92[21];
            r109 = r92[22];
            r97 = r92[23];
            r96 = r92[24];
            r95 = r92[25];
            r94 = r92[26];
            r93 = r92[27];
            r92 = r91;
            if (!(r92 < r90)) { block = 4415; continue; }
          case 1439:
            r156 = r92;
            r6 = r8;
            if (r62) { block = 1462; continue; }
            r157 = r56[15];
            r0 = r6 ^ r13;
            r157 = r157[r0];
            block = 1474; continue;
          case 1462:
            r158 = r56[12];
            r0 = r6 ^ r13;
            r157 = r158[r0];
          case 1474:
            r159 = r98 ^ r157;
            r165 = r56[12];
            r0 = r159 & r1;
            r157 = r165[r0];
            r163 = r155 ^ r157;
            r157 = r56[15];
            r0 = r159 >>> r4;
            r158 = r157[r0];
            r161 = r154 ^ r158;
            r158 = r56[14];
            r0 = r159 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r160 = r153 ^ r160;
            r162 = r56[13];
            r0 = r159 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r171 = r152 ^ r159;
            r167 = r171;
            r159 = r160;
            r164 = r161;
            r166 = r163;
            if (!(r52 < r20)) { block = 2484; continue; }
            r0 = r163 & r1;
            r169 = r165[r0];
            r0 = r161 >>> r2;
            r0 = r0 & r1;
            r168 = r162[r0];
            r169 = r169 ^ r168;
            r0 = r160 >>> r3;
            r0 = r0 & r1;
            r168 = r158[r0];
            r169 = r169 ^ r168;
            r0 = r171 >>> r4;
            r168 = r157[r0];
            r168 = r169 ^ r168;
            r170 = r168 ^ r119;
            r0 = r161 & r1;
            r169 = r165[r0];
            r0 = r160 >>> r2;
            r0 = r0 & r1;
            r168 = r162[r0];
            r169 = r169 ^ r168;
            r0 = r171 >>> r3;
            r0 = r0 & r1;
            r168 = r158[r0];
            r169 = r169 ^ r168;
            r0 = r163 >>> r4;
            r168 = r157[r0];
            r168 = r169 ^ r168;
            r169 = r168 ^ r118;
            r0 = r160 & r1;
            r172 = r165[r0];
            r0 = r171 >>> r2;
            r0 = r0 & r1;
            r168 = r162[r0];
            r172 = r172 ^ r168;
            r0 = r163 >>> r3;
            r0 = r0 & r1;
            r168 = r158[r0];
            r172 = r172 ^ r168;
            r0 = r161 >>> r4;
            r168 = r157[r0];
            r168 = r172 ^ r168;
            r168 = r168 ^ r117;
            r0 = r171 & r1;
            r171 = r165[r0];
            r0 = r163 >>> r2;
            r0 = r0 & r1;
            r163 = r162[r0];
            r163 = r171 ^ r163;
            r0 = r161 >>> r3;
            r0 = r0 & r1;
            r161 = r158[r0];
            r161 = r163 ^ r161;
            r0 = r160 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r171 = r160 ^ r116;
            r0 = r170 & r1;
            r161 = r165[r0];
            r0 = r169 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r168 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r171 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r163 = r160 ^ r115;
            r0 = r169 & r1;
            r161 = r165[r0];
            r0 = r168 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r171 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r170 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r161 = r160 ^ r114;
            r0 = r168 & r1;
            r172 = r165[r0];
            r0 = r171 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r172 = r172 ^ r160;
            r0 = r170 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r172 = r172 ^ r160;
            r0 = r169 >>> r4;
            r160 = r157[r0];
            r160 = r172 ^ r160;
            r160 = r160 ^ r113;
            r0 = r171 & r1;
            r171 = r165[r0];
            r0 = r170 >>> r2;
            r0 = r0 & r1;
            r170 = r162[r0];
            r170 = r171 ^ r170;
            r0 = r169 >>> r3;
            r0 = r0 & r1;
            r169 = r158[r0];
            r169 = r170 ^ r169;
            r0 = r168 >>> r4;
            r168 = r157[r0];
            r168 = r169 ^ r168;
            r171 = r168 ^ r112;
            r167 = r171;
            r159 = r160;
            r164 = r161;
            r166 = r163;
            if (!(r53 < r20)) { block = 2484; continue; }
            r0 = r163 & r1;
            r169 = r165[r0];
            r0 = r161 >>> r2;
            r0 = r0 & r1;
            r168 = r162[r0];
            r169 = r169 ^ r168;
            r0 = r160 >>> r3;
            r0 = r0 & r1;
            r168 = r158[r0];
            r169 = r169 ^ r168;
            r0 = r171 >>> r4;
            r168 = r157[r0];
            r168 = r169 ^ r168;
            r170 = r168 ^ r111;
            r0 = r161 & r1;
            r169 = r165[r0];
            r0 = r160 >>> r2;
            r0 = r0 & r1;
            r168 = r162[r0];
            r169 = r169 ^ r168;
            r0 = r171 >>> r3;
            r0 = r0 & r1;
            r168 = r158[r0];
            r169 = r169 ^ r168;
            r0 = r163 >>> r4;
            r168 = r157[r0];
            r168 = r169 ^ r168;
            r169 = r168 ^ r110;
            r0 = r160 & r1;
            r172 = r165[r0];
            r0 = r171 >>> r2;
            r0 = r0 & r1;
            r168 = r162[r0];
            r172 = r172 ^ r168;
            r0 = r163 >>> r3;
            r0 = r0 & r1;
            r168 = r158[r0];
            r172 = r172 ^ r168;
            r0 = r161 >>> r4;
            r168 = r157[r0];
            r168 = r172 ^ r168;
            r168 = r168 ^ r109;
            r0 = r171 & r1;
            r171 = r165[r0];
            r0 = r163 >>> r2;
            r0 = r0 & r1;
            r163 = r162[r0];
            r163 = r171 ^ r163;
            r0 = r161 >>> r3;
            r0 = r0 & r1;
            r161 = r158[r0];
            r161 = r163 ^ r161;
            r0 = r160 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r171 = r160 ^ r97;
            r0 = r170 & r1;
            r161 = r165[r0];
            r0 = r169 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r168 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r171 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r166 = r160 ^ r96;
            r0 = r169 & r1;
            r163 = r165[r0];
            r0 = r168 >>> r2;
            r0 = r0 & r1;
            r161 = r162[r0];
            r163 = r163 ^ r161;
            r0 = r171 >>> r3;
            r0 = r0 & r1;
            r161 = r158[r0];
            r163 = r163 ^ r161;
            r0 = r170 >>> r4;
            r161 = r157[r0];
            r161 = r163 ^ r161;
            r164 = r161 ^ r95;
            r0 = r168 & r1;
            r172 = r165[r0];
            r0 = r171 >>> r2;
            r0 = r0 & r1;
            r163 = r162[r0];
            r172 = r172 ^ r163;
            r0 = r170 >>> r3;
            r0 = r0 & r1;
            r163 = r158[r0];
            r172 = r172 ^ r163;
            r0 = r169 >>> r4;
            r163 = r157[r0];
            r163 = r172 ^ r163;
            r159 = r163 ^ r94;
            r0 = r171 & r1;
            r171 = r165[r0];
            r0 = r170 >>> r2;
            r0 = r0 & r1;
            r170 = r162[r0];
            r170 = r171 ^ r170;
            r0 = r169 >>> r3;
            r0 = r0 & r1;
            r169 = r158[r0];
            r169 = r170 ^ r169;
            r0 = r168 >>> r4;
            r168 = r157[r0];
            r168 = r169 ^ r168;
            r167 = r168 ^ r93;
          case 2484:
            r0 = r166 & r1;
            r161 = r165[r0];
            r0 = r164 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r159 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r163 = r160 ^ r151;
            r0 = r164 & r1;
            r161 = r165[r0];
            r0 = r159 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r166 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r161 = r160 ^ r150;
            r0 = r159 & r1;
            r168 = r165[r0];
            r0 = r167 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r168 = r168 ^ r160;
            r0 = r166 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r168 = r168 ^ r160;
            r0 = r164 >>> r4;
            r160 = r157[r0];
            r160 = r168 ^ r160;
            r160 = r160 ^ r149;
            r0 = r167 & r1;
            r167 = r165[r0];
            r0 = r166 >>> r2;
            r0 = r0 & r1;
            r166 = r162[r0];
            r166 = r167 ^ r166;
            r0 = r164 >>> r3;
            r0 = r0 & r1;
            r164 = r158[r0];
            r164 = r166 ^ r164;
            r0 = r159 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r167 = r159 ^ r148;
            r0 = r163 & r1;
            r164 = r165[r0];
            r0 = r161 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r164 = r164 ^ r159;
            r0 = r160 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r164 = r164 ^ r159;
            r0 = r167 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r166 = r159 ^ r147;
            r0 = r161 & r1;
            r164 = r165[r0];
            r0 = r160 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r164 = r164 ^ r159;
            r0 = r167 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r164 = r164 ^ r159;
            r0 = r163 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r164 = r159 ^ r146;
            r0 = r160 & r1;
            r168 = r165[r0];
            r0 = r167 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r168 = r168 ^ r159;
            r0 = r163 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r168 = r168 ^ r159;
            r0 = r161 >>> r4;
            r159 = r157[r0];
            r159 = r168 ^ r159;
            r159 = r159 ^ r145;
            r0 = r167 & r1;
            r167 = r165[r0];
            r0 = r163 >>> r2;
            r0 = r0 & r1;
            r163 = r162[r0];
            r163 = r167 ^ r163;
            r0 = r161 >>> r3;
            r0 = r0 & r1;
            r161 = r158[r0];
            r161 = r163 ^ r161;
            r0 = r160 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r167 = r160 ^ r144;
            r0 = r166 & r1;
            r161 = r165[r0];
            r0 = r164 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r159 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r163 = r160 ^ r143;
            r0 = r164 & r1;
            r161 = r165[r0];
            r0 = r159 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r166 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r161 = r160 ^ r142;
            r0 = r159 & r1;
            r168 = r165[r0];
            r0 = r167 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r168 = r168 ^ r160;
            r0 = r166 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r168 = r168 ^ r160;
            r0 = r164 >>> r4;
            r160 = r157[r0];
            r160 = r168 ^ r160;
            r160 = r160 ^ r141;
            r0 = r167 & r1;
            r167 = r165[r0];
            r0 = r166 >>> r2;
            r0 = r0 & r1;
            r166 = r162[r0];
            r166 = r167 ^ r166;
            r0 = r164 >>> r3;
            r0 = r0 & r1;
            r164 = r158[r0];
            r164 = r166 ^ r164;
            r0 = r159 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r167 = r159 ^ r140;
            r0 = r163 & r1;
            r164 = r165[r0];
            r0 = r161 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r164 = r164 ^ r159;
            r0 = r160 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r164 = r164 ^ r159;
            r0 = r167 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r166 = r159 ^ r139;
            r0 = r161 & r1;
            r164 = r165[r0];
            r0 = r160 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r164 = r164 ^ r159;
            r0 = r167 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r164 = r164 ^ r159;
            r0 = r163 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r164 = r159 ^ r138;
            r0 = r160 & r1;
            r168 = r165[r0];
            r0 = r167 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r168 = r168 ^ r159;
            r0 = r163 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r168 = r168 ^ r159;
            r0 = r161 >>> r4;
            r159 = r157[r0];
            r159 = r168 ^ r159;
            r159 = r159 ^ r137;
            r0 = r167 & r1;
            r167 = r165[r0];
            r0 = r163 >>> r2;
            r0 = r0 & r1;
            r163 = r162[r0];
            r163 = r167 ^ r163;
            r0 = r161 >>> r3;
            r0 = r0 & r1;
            r161 = r158[r0];
            r161 = r163 ^ r161;
            r0 = r160 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r167 = r160 ^ r136;
            r0 = r166 & r1;
            r161 = r165[r0];
            r0 = r164 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r159 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r163 = r160 ^ r135;
            r0 = r164 & r1;
            r161 = r165[r0];
            r0 = r159 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r166 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r161 = r160 ^ r134;
            r0 = r159 & r1;
            r168 = r165[r0];
            r0 = r167 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r168 = r168 ^ r160;
            r0 = r166 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r168 = r168 ^ r160;
            r0 = r164 >>> r4;
            r160 = r157[r0];
            r160 = r168 ^ r160;
            r160 = r160 ^ r133;
            r0 = r167 & r1;
            r167 = r165[r0];
            r0 = r166 >>> r2;
            r0 = r0 & r1;
            r166 = r162[r0];
            r166 = r167 ^ r166;
            r0 = r164 >>> r3;
            r0 = r0 & r1;
            r164 = r158[r0];
            r164 = r166 ^ r164;
            r0 = r159 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r167 = r159 ^ r132;
            r0 = r163 & r1;
            r164 = r165[r0];
            r0 = r161 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r164 = r164 ^ r159;
            r0 = r160 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r164 = r164 ^ r159;
            r0 = r167 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r166 = r159 ^ r131;
            r0 = r161 & r1;
            r164 = r165[r0];
            r0 = r160 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r164 = r164 ^ r159;
            r0 = r167 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r164 = r164 ^ r159;
            r0 = r163 >>> r4;
            r159 = r157[r0];
            r159 = r164 ^ r159;
            r164 = r159 ^ r130;
            r0 = r160 & r1;
            r168 = r165[r0];
            r0 = r167 >>> r2;
            r0 = r0 & r1;
            r159 = r162[r0];
            r168 = r168 ^ r159;
            r0 = r163 >>> r3;
            r0 = r0 & r1;
            r159 = r158[r0];
            r168 = r168 ^ r159;
            r0 = r161 >>> r4;
            r159 = r157[r0];
            r159 = r168 ^ r159;
            r159 = r159 ^ r129;
            r0 = r167 & r1;
            r167 = r165[r0];
            r0 = r163 >>> r2;
            r0 = r0 & r1;
            r163 = r162[r0];
            r163 = r167 ^ r163;
            r0 = r161 >>> r3;
            r0 = r0 & r1;
            r161 = r158[r0];
            r161 = r163 ^ r161;
            r0 = r160 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r167 = r160 ^ r128;
            r0 = r166 & r1;
            r161 = r165[r0];
            r0 = r164 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r159 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r163 = r160 ^ r127;
            r0 = r164 & r1;
            r161 = r165[r0];
            r0 = r159 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r161 = r161 ^ r160;
            r0 = r167 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r161 = r161 ^ r160;
            r0 = r166 >>> r4;
            r160 = r157[r0];
            r160 = r161 ^ r160;
            r161 = r160 ^ r126;
            r0 = r159 & r1;
            r168 = r165[r0];
            r0 = r167 >>> r2;
            r0 = r0 & r1;
            r160 = r162[r0];
            r168 = r168 ^ r160;
            r0 = r166 >>> r3;
            r0 = r0 & r1;
            r160 = r158[r0];
            r168 = r168 ^ r160;
            r0 = r164 >>> r4;
            r160 = r157[r0];
            r160 = r168 ^ r160;
            r160 = r160 ^ r125;
            r0 = r167 & r1;
            r165 = r165[r0];
            r0 = r166 >>> r2;
            r0 = r0 & r1;
            r162 = r162[r0];
            r162 = r165 ^ r162;
            r0 = r164 >>> r3;
            r0 = r0 & r1;
            r158 = r158[r0];
            r158 = r162 ^ r158;
            r0 = r159 >>> r4;
            r157 = r157[r0];
            r157 = r158 ^ r157;
            r162 = r157 ^ r124;
            r157 = r68[r156];
            r159 = r56[8];
            r0 = r163 & r1;
            r158 = r159[r0];
            r0 = r161 >>> r2;
            r0 = r0 & r1;
            r164 = r159[r0];
            r0 = r164 << r2;
            r7 = r158 | r0;
            r0 = r160 >>> r3;
            r0 = r0 & r1;
            r158 = r159[r0];
            r0 = r158 << r3;
            r5 = r162 >>> r4;
            r158 = r159[r5];
            r5 = r158 << r4;
            r0 = r7 | r0;
            r0 = r0 | r5;
            r0 = r157 ^ r0;
            r0 = r0 ^ r123;
            r67[r156] = r0;
            r157 = r156 + r10;
            r158 = r156 + r10;
            r158 = r68[r158];
            r0 = r161 & r1;
            r164 = r159[r0];
            r0 = r160 >>> r2;
            r0 = r0 & r1;
            r165 = r159[r0];
            r0 = r165 << r2;
            r7 = r164 | r0;
            r0 = r162 >>> r3;
            r0 = r0 & r1;
            r164 = r159[r0];
            r0 = r164 << r3;
            r5 = r163 >>> r4;
            r164 = r159[r5];
            r5 = r164 << r4;
            r0 = r7 | r0;
            r0 = r0 | r5;
            r0 = r158 ^ r0;
            r0 = r0 ^ r122;
            r67[r157] = r0;
            r157 = r156 + r12;
            r158 = r156 + r12;
            r158 = r68[r158];
            r0 = r160 & r1;
            r164 = r159[r0];
            r0 = r162 >>> r2;
            r0 = r0 & r1;
            r165 = r159[r0];
            r0 = r165 << r2;
            r7 = r164 | r0;
            r0 = r163 >>> r3;
            r0 = r0 & r1;
            r164 = r159[r0];
            r0 = r164 << r3;
            r5 = r161 >>> r4;
            r164 = r159[r5];
            r5 = r164 << r4;
            r0 = r7 | r0;
            r0 = r0 | r5;
            r0 = r158 ^ r0;
            r0 = r0 ^ r121;
            r67[r157] = r0;
            r157 = r156 + r11;
            r158 = r156 + r11;
            r158 = r68[r158];
            r0 = r162 & r1;
            r162 = r159[r0];
            r0 = r163 >>> r2;
            r0 = r0 & r1;
            r163 = r159[r0];
            r0 = r163 << r2;
            r7 = r162 | r0;
            r0 = r161 >>> r3;
            r0 = r0 & r1;
            r161 = r159[r0];
            r0 = r161 << r3;
            r5 = r160 >>> r4;
            r159 = r159[r5];
            r5 = r159 << r4;
            r0 = r7 | r0;
            r0 = r0 | r5;
            r0 = r158 ^ r0;
            r0 = r0 ^ r120;
            r67[r157] = r0;
            r92 = r156 + r17;
            r8 = r6 + r10;
            if (r92 < r90) { block = 1439; continue; }
          case 4415:
            r91 = r90 - r91;
            r8 = r91 >>> r12;
            r8 = r9 + r8;
            r8 = r8 >>> 0;
            r97 = r106;
            r96 = r101;
            r95 = r100;
            r94 = r98;
            r93 = r99;
            r92 = r102;
            r91 = r108;
            if (r69) { block = 4873; continue; }
            r97 = r106;
            r96 = r101;
            r95 = r100;
            r94 = r98;
            r93 = r99;
            r92 = r102;
            r91 = r108;
            if (r62) { block = 4873; continue; }
            r97 = r106;
            r96 = r101;
            r95 = r100;
            r94 = r98;
            r93 = r99;
            r92 = r102;
            r91 = r108;
            if (!(r8 < r9)) { block = 4873; continue; }
            r109 = r56[0];
            r106 = r56[1];
            r98 = r106[0];
            r98 = Reflect.apply(r109, r54, [r98]);
            r98 = r98.byteSwap;
            r98 = Reflect.apply(r98, r54, [r99]);
            r98 = r98 + r10;
            r9 = r98 >>> 0;
            r98 = r106[0];
            r98 = Reflect.apply(r109, r54, [r98]);
            r98 = r98.byteSwap;
            r100 = Reflect.apply(r98, r54, [r9]);
            r99 = r102;
            r98 = r108;
            if (!(r9 === r21)) { block = 4684; continue; }
            r101 = r106[0];
            r101 = Reflect.apply(r109, r54, [r101]);
            r101 = r101.byteSwap;
            r101 = Reflect.apply(r101, r54, [r102]);
            r101 = r101 + r10;
            r9 = r101 >>> 0;
            r101 = r106[0];
            r101 = Reflect.apply(r109, r54, [r101]);
            r101 = r101.byteSwap;
            r102 = Reflect.apply(r101, r54, [r9]);
            r99 = r102;
            r98 = r108;
            if (!(r9 === r21)) { block = 4684; continue; }
            r101 = r106[0];
            r101 = Reflect.apply(r109, r54, [r101]);
            r101 = r101.byteSwap;
            r106 = r106[0];
            r106 = Reflect.apply(r109, r54, [r106]);
            r106 = r106.byteSwap;
            r106 = Reflect.apply(r106, r54, [r108]);
            r106 = r106 + r10;
            r9 = r106 >>> 0;
            r98 = Reflect.apply(r101, r54, [r9]);
            r99 = r102;
          case 4684:
            r109 = r98 ^ r89;
            r108 = r99 ^ r88;
            r106 = r100 ^ r87;
            r9 = r109 & r1;
            r102 = r103[r9];
            r9 = r108 >>> r2;
            r9 = r9 & r1;
            r101 = r107[r9];
            r102 = r102 ^ r101;
            r9 = r106 >>> r3;
            r9 = r9 & r1;
            r101 = r105[r9];
            r101 = r102 ^ r101;
            r94 = r101 ^ r85;
            r9 = r108 & r1;
            r110 = r103[r9];
            r9 = r106 >>> r2;
            r9 = r9 & r1;
            r102 = r107[r9];
            r110 = r110 ^ r102;
            r9 = r109 >>> r4;
            r102 = r104[r9];
            r102 = r110 ^ r102;
            r95 = r102 ^ r84;
            r9 = r106 & r1;
            r110 = r103[r9];
            r9 = r109 >>> r3;
            r9 = r9 & r1;
            r103 = r105[r9];
            r110 = r110 ^ r103;
            r9 = r108 >>> r4;
            r103 = r104[r9];
            r103 = r110 ^ r103;
            r96 = r103 ^ r83;
            r9 = r109 >>> r2;
            r9 = r9 & r1;
            r107 = r107[r9];
            r9 = r108 >>> r3;
            r9 = r9 & r1;
            r105 = r105[r9];
            r105 = r107 ^ r105;
            r9 = r106 >>> r4;
            r104 = r104[r9];
            r104 = r105 ^ r104;
            r97 = r104 ^ r82;
            r92 = r99;
            r91 = r98;
            r93 = r100;
          case 4873:
            r74 = r97;
            r75 = r96;
            r76 = r95;
            r77 = r94;
            r72 = r93;
            r71 = r92;
            r63 = r91;
            r16 = r8;
            r15 = r16;
            r64 = r72;
            r65 = r71;
            r60 = r63;
            r73 = r90;
            if (r73 < r66) { block = 844; continue; }
          case 4919:
            r63 = r57;
            r71 = r15;
            if (r62) { block = 4959; continue; }
            r73 = r56[0];
            r72 = r56[1];
            r72 = r72[0];
            r72 = Reflect.apply(r73, r54, [r72]);
            r72 = r72.byteSwap;
            r63 = Reflect.apply(r72, r54, [r15]);
            r71 = r60;
          case 4959:
            r60 = r56[22];
            r60[r21] = r71;
            r60[r10] = r65;
            r60[r12] = r64;
            r60[r11] = r63;
            return r54;
          case 4981:
            r21 = 0;
            r55 = r21 < r66;
            r22 = 4;
            r54 = void 0;
            r10 = 1;
            r12 = 2;
            r11 = 3;
            r16 = 0;
            r15 = r23;
            r65 = r57;
            r64 = r58;
            r63 = r59;
            r60 = r61;
            r23 = r15;
            r57 = r65;
            r58 = r64;
            r59 = r63;
            r61 = r60;
            if (!r55) { block = 5480; continue; }
          case 5039:
            r19 = r16;
            r18 = r15;
            r72 = r65;
            r77 = r64;
            r76 = r63;
            r73 = r60;
            r71 = r18;
            if (r62) { block = 5094; continue; }
            r75 = r56[0];
            r74 = r56[1];
            r74 = r74[0];
            r74 = Reflect.apply(r75, r54, [r74]);
            r74 = r74.byteSwap;
            r72 = Reflect.apply(r74, r54, [r18]);
            r71 = r73;
          case 5094:
            r73 = r56[31];
            r178 = void 0;
            r177 = r71;
            r176 = r76;
            r175 = r77;
            r174 = r72;
            r173 = r70;
            r55 = Reflect.apply(r73, r178, [r177, r176, r175, r174, r173]);
            r75 = r68[r19];
            r73 = r56[22];
            r74 = r73[0];
            r74 = r75 ^ r74;
            r67[r19] = r74;
            r14 = r19 + r10;
            r75 = r68[r14];
            r74 = r73[1];
            r74 = r75 ^ r74;
            r67[r14] = r74;
            r14 = r19 + r12;
            r75 = r68[r14];
            r74 = r73[2];
            r74 = r75 ^ r74;
            r67[r14] = r74;
            r14 = r19 + r11;
            r74 = r68[r14];
            r73 = r73[3];
            r73 = r74 ^ r73;
            r67[r14] = r73;
            r18 = r18 + r10;
            r18 = r18 >>> 0;
            r74 = r72;
            r79 = r71;
            r73 = r77;
            r72 = r76;
            r71 = r79;
            if (r69) { block = 5439; continue; }
            r73 = r77;
            r72 = r76;
            r71 = r79;
            if (r62) { block = 5439; continue; }
            r73 = r77;
            r72 = r76;
            r71 = r79;
            if (!(r18 === r21)) { block = 5439; continue; }
            r80 = r56[0];
            r78 = r56[1];
            r75 = r78[0];
            r75 = Reflect.apply(r80, r54, [r75]);
            r75 = r75.byteSwap;
            r75 = Reflect.apply(r75, r54, [r77]);
            r75 = r75 + r10;
            r14 = r75 >>> 0;
            r75 = r78[0];
            r75 = Reflect.apply(r80, r54, [r75]);
            r75 = r75.byteSwap;
            r77 = Reflect.apply(r75, r54, [r14]);
            r73 = r77;
            r72 = r76;
            r71 = r79;
            if (!(r14 === r21)) { block = 5439; continue; }
            r75 = r78[0];
            r75 = Reflect.apply(r80, r54, [r75]);
            r75 = r75.byteSwap;
            r75 = Reflect.apply(r75, r54, [r76]);
            r75 = r75 + r10;
            r14 = r75 >>> 0;
            r75 = r78[0];
            r75 = Reflect.apply(r80, r54, [r75]);
            r75 = r75.byteSwap;
            r76 = Reflect.apply(r75, r54, [r14]);
            r73 = r77;
            r72 = r76;
            r71 = r79;
            if (!(r14 === r21)) { block = 5439; continue; }
            r75 = r78[0];
            r75 = Reflect.apply(r80, r54, [r75]);
            r75 = r75.byteSwap;
            r78 = r78[0];
            r78 = Reflect.apply(r80, r54, [r78]);
            r78 = r78.byteSwap;
            r78 = Reflect.apply(r78, r54, [r79]);
            r78 = r78 + r10;
            r14 = r78 >>> 0;
            r71 = Reflect.apply(r75, r54, [r14]);
            r73 = r77;
            r72 = r76;
          case 5439:
            r16 = r19 + r22;
            r64 = r73;
            r63 = r72;
            r60 = r71;
            r15 = r18;
            r65 = r74;
            r23 = r15;
            r57 = r65;
            r58 = r64;
            r59 = r63;
            r61 = r60;
            if (r16 < r66) { block = 5039; continue; }
          case 5480:
            r60 = r23;
            if (r62) { block = 5517; continue; }
            r63 = r56[0];
            r62 = r56[1];
            r62 = r62[0];
            r62 = Reflect.apply(r63, r54, [r62]);
            r62 = r62.byteSwap;
            r57 = Reflect.apply(r62, r54, [r23]);
            r60 = r61;
          case 5517:
            r56 = r56[22];
            r56[r21] = r60;
            r56[r10] = r59;
            r56[r12] = r58;
            r56[r11] = r57;
            return r54;
        }
      }
    }, env);
  }

  // F8553 · ctrCoreXK
  function make8553(env) {
    return H.capture(function ctrCoreXK(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r19 = arg1;
              r8 = arg4;
              r7 = arg5;
              r5 = arg6;
              r4 = arg7;
              r11 = arg8;
              r10 = arg9;
              r0 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r13 = void 0;
              r12 = void 0;
              r9 = r11.length;
              r1 = r2[2];
              r1 = r9 % r1;
              r6 = r9 - r1;
              r3 = 0;
              if (!(r3 < r6)) { block = 590; continue; }
              r17 = arg2;
              r16 = arg3;
              r14 = r2[0];
              r1 = r2[1];
              r1 = r1[0];
              r1 = Reflect.apply(r14, r0, [r1]);
              r1 = r1.isLE;
              if (!r1) { block = 132; continue; }
              r14 = r11.byteOffset;
              r1 = r10.byteOffset;
              r14 = r14 | r1;
              r1 = 3;
              r1 = r14 & r1;
              if (r1 === r3) { block = 409; continue; }
            case 132:
              handler = 391;
              r26 = 0;
              r18 = 4;
              r15 = 2;
              r14 = 4096;
              if (!(r3 < r6)) { block = 372; continue; }
            case 153:
              handler = 391;
              r1 = r26;
              r27 = r6 - r1;
              r1 = r14;
              if (r1 < r27) { block = 174; continue; }
              r27 = r26;
              r1 = r6 - r27;
            case 174:
              handler = 391;
              r25 = r1;
              r1 = r1 >>> r15;
              r24 = r1;
              r23 = 0;
              r22 = r26;
              if (!(r3 < r1)) { block = 234; continue; }
            case 193:
              handler = 391;
              r29 = r2[23];
              r27 = r23;
              r28 = r2[26];
              r1 = r22;
              r28 = Reflect.apply(r28, r0, [r11, r1]);
              r29[r27] = r28;
              r27 = H.inc(r27);
              r23 = r27;
              r22 = r1 + r18;
              r1 = r24;
              if (r27 < r1) { block = 193; continue; }
            case 234:
              handler = 391;
              r32 = r2[34];
              r39 = r8;
              r38 = r7;
              r37 = r5;
              r36 = r4;
              r27 = r2[23];
              r1 = r24;
              r43 = void 0;
              r42 = r19;
              r41 = r17;
              r40 = r16;
              r35 = r27;
              r34 = r27;
              r33 = r1;
              r27 = Reflect.apply(r32, r43, [r42, r41, r40, r39, r38, r37, r36, r35, r34, r33]);
              r27 = r2[22];
              r8 = r27[0];
              r7 = r27[1];
              r5 = r27[2];
              r4 = r27[3];
              r21 = 0;
              r20 = r26;
              if (!(r3 < r1)) { block = 352; continue; }
            case 310:
              handler = 391;
              r29 = r2[27];
              r1 = r20;
              r28 = r2[23];
              r27 = r21;
              r28 = r28[r27];
              r28 = Reflect.apply(r29, r0, [r10, r1, r28]);
              r27 = H.inc(r27);
              r21 = r27;
              r20 = r1 + r18;
              r1 = r24;
              if (r27 < r1) { block = 310; continue; }
            case 352:
              handler = 391;
              r27 = r26;
              r1 = r25;
              r1 = r27 + r1;
              r26 = r1;
              if (r1 < r6) { block = 153; continue; }
            case 372:
              handler = -1;
              r14 = r2[23];
              r1 = r14.fill;
              r1 = Reflect.apply(r1, r14, [r3]);
              block = 590; continue;
            case 391:
              handler = -1;
              r1 = caught;
              r15 = r2[23];
              r14 = r15.fill;
              r14 = Reflect.apply(r14, r15, [r3]);
              throw r1;
            case 409:
              handler = -1;
              r15 = 2;
              r14 = globalThis;
              r1 = 0;
              if (!(r1 < r6)) { block = 590; continue; }
            case 423:
              handler = -1;
              r20 = r6 - r1;
              r21 = r2[35];
              r18 = r1;
              if (!(r20 > r21)) { block = 441; continue; }
              r20 = r21;
            case 441:
              handler = -1;
              r28 = r20 >>> r15;
              r23 = H.globalValue("Int32Array");
              r42 = r11.buffer;
              r21 = r11.byteOffset;
              r41 = r21 + r18;
              r29 = void 0;
              r43 = r29;
              r40 = r28;
              r21 = Reflect.construct(r23, [r42, r41, r40]);
              r24 = H.globalValue("Int32Array");
              r42 = r10.buffer;
              r22 = r10.byteOffset;
              r41 = r22 + r18;
              r30 = void 0;
              r43 = r30;
              r40 = r28;
              r22 = Reflect.construct(r24, [r42, r41, r40]);
              r27 = r2[34];
              r39 = r8;
              r38 = r7;
              r37 = r5;
              r36 = r4;
              r34 = H.isObject(r22) ? r22 : r30;
              r35 = H.isObject(r21) ? r21 : r29;
              r43 = void 0;
              r42 = r19;
              r41 = r17;
              r40 = r16;
              r33 = r28;
              r21 = Reflect.apply(r27, r43, [r42, r41, r40, r39, r38, r37, r36, r35, r34, r33]);
              r21 = r2[22];
              r8 = r21[0];
              r7 = r21[1];
              r5 = r21[2];
              r4 = r21[3];
              r1 = r18 + r20;
              if (r1 < r6) { block = 423; continue; }
            case 590:
              handler = -1;
              if (!(r6 < r9)) { block = 754; continue; }
              r18 = r2[31];
              r42 = r8;
              r41 = r7;
              r40 = r5;
              r39 = r4;
              r43 = void 0;
              r38 = r19;
              r14 = Reflect.apply(r18, r43, [r42, r41, r40, r39, r38]);
              handler = 794;
              r17 = r2[27];
              r16 = r2[24];
              r1 = r16;
              r14 = r2[22];
              r15 = r14[0];
              r15 = Reflect.apply(r17, r0, [r16, r3, r15]);
              r18 = r14[1];
              r15 = 4;
              r15 = Reflect.apply(r17, r0, [r16, r15, r18]);
              r18 = r14[2];
              r15 = 8;
              r15 = Reflect.apply(r17, r0, [r16, r15, r18]);
              r15 = r14[3];
              r14 = 12;
              r14 = Reflect.apply(r17, r0, [r16, r14, r15]);
              r13 = r6;
              r12 = 0;
              if (!(r6 < r9)) { block = 741; continue; }
            case 699:
              handler = 794;
              r6 = r13;
              r16 = r11[r6];
              r15 = r2[24];
              r1 = r15;
              r14 = r12;
              r15 = r15[r14];
              r15 = r16 ^ r15;
              r10[r6] = r15;
              r6 = H.inc(r6);
              r13 = r6;
              r12 = H.inc(r14);
              if (r6 < r9) { block = 699; continue; }
            case 741:
              handler = -1;
              r9 = r1;
              r6 = r9.fill;
              r6 = Reflect.apply(r6, r9, [r3]);
            case 754:
              handler = -1;
              r6 = r2[22];
              r6[r3] = r8;
              r8 = r7;
              r7 = 1;
              r6[r7] = r8;
              r7 = r5;
              r5 = 2;
              r6[r5] = r7;
              r5 = r4;
              r4 = 3;
              r6[r4] = r5;
              return r0;
            case 794:
              handler = -1;
              r0 = caught;
              r2 = r2[24];
              r1 = r2;
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F8554 · loadXkToScratch
  function make8554(env) {
    return H.capture(function loadXkToScratch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r4 = r5.length;
            r1 = 44;
            if (r4 === r1) { block = 32; continue; }
            r1 = 52;
            if (r4 === r1) { block = 32; continue; }
            r1 = 60;
            if (!(r4 === r1)) { block = 66; continue; }
          case 32:
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 64; continue; }
          case 44:
            r8 = r6[21];
            r7 = r5[r0];
            r8[r0] = r7;
            r0 = r0 + r1;
            if (r0 < r4) { block = 44; continue; }
          case 64:
            return r4;
          case 66:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r9 = "invalid expanded key length";
            r10 = r5;
            r4 = Reflect.construct(r6, [r9]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F8555 · ctrCounter
  function make8555(env) {
    return H.capture(function ctrCounter(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r8 = arg2;
              r16 = arg3;
              r4 = r2[0];
              r3 = r2[1];
              r0 = r3[0];
              r7 = void 0;
              r0 = Reflect.apply(r4, r7, [r0]);
              r6 = r0.abytes;
              r5 = r2[2];
              r0 = "nonce";
              r0 = Reflect.apply(r6, r7, [r8, r5, r0]);
              r0 = r3[0];
              r0 = Reflect.apply(r4, r7, [r0]);
              r0 = r0.abytes;
              r0 = Reflect.apply(r0, r7, [r16]);
              r0 = r3[0];
              r0 = Reflect.apply(r4, r7, [r0]);
              r6 = r0.getOutput;
              r5 = r16.length;
              r0 = arg4;
              r0 = Reflect.apply(r6, r7, [r5, r0]);
              r3 = r3[0];
              r3 = Reflect.apply(r4, r7, [r3]);
              r3 = r3.complexOverlapBytes;
              r3 = Reflect.apply(r3, r7, [r16, r0]);
              r4 = r2[37];
              r3 = arg1;
              r15 = Reflect.apply(r4, r7, [r3]);
              handler = 277;
              r14 = r2[36];
              r3 = r2[26];
              r5 = 0;
              r22 = Reflect.apply(r3, r7, [r8, r5]);
              r11 = 4;
              r21 = Reflect.apply(r3, r7, [r8, r11]);
              r10 = 8;
              r20 = Reflect.apply(r3, r7, [r8, r10]);
              r6 = 12;
              r19 = Reflect.apply(r3, r7, [r8, r6]);
              r26 = void 0;
              r25 = r15;
              r24 = false;
              r23 = false;
              r18 = r16;
              r17 = r0;
              r3 = Reflect.apply(r14, r26, [r25, r24, r23, r22, r21, r20, r19, r18, r17]);
              r4 = r2[27];
              r3 = r2[22];
              r1 = r3;
              r9 = r3[0];
              r9 = Reflect.apply(r4, r7, [r8, r5, r9]);
              r9 = r3[1];
              r9 = Reflect.apply(r4, r7, [r8, r11, r9]);
              r9 = r3[2];
              r9 = Reflect.apply(r4, r7, [r8, r10, r9]);
              r3 = r3[3];
              r3 = Reflect.apply(r4, r7, [r8, r6, r3]);
              handler = -1;
              r4 = r2[21];
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              r4 = r1;
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              return r0;
            case 277:
              handler = -1;
              r0 = caught;
              r5 = r2[21];
              r4 = r5.fill;
              r3 = 0;
              r4 = Reflect.apply(r4, r5, [r3]);
              r2 = r2[22];
              r1 = r2;
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F8556 · ctr32
  function make8556(env) {
    return H.capture(function ctr32(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r7 = arg3;
              r15 = arg4;
              r4 = r2[0];
              r3 = r2[1];
              r0 = r3[0];
              r6 = void 0;
              r0 = Reflect.apply(r4, r6, [r0]);
              r8 = r0.abytes;
              r5 = r2[2];
              r0 = "nonce";
              r0 = Reflect.apply(r8, r6, [r7, r5, r0]);
              r0 = r3[0];
              r0 = Reflect.apply(r4, r6, [r0]);
              r0 = r0.abytes;
              r0 = Reflect.apply(r0, r6, [r15]);
              r0 = r3[0];
              r0 = Reflect.apply(r4, r6, [r0]);
              r8 = r0.getOutput;
              r5 = r15.length;
              r0 = arg5;
              r0 = Reflect.apply(r8, r6, [r5, r0]);
              r3 = r3[0];
              r3 = Reflect.apply(r4, r6, [r3]);
              r3 = r3.complexOverlapBytes;
              r3 = Reflect.apply(r3, r6, [r15, r0]);
              r4 = r2[37];
              r3 = arg1;
              r14 = Reflect.apply(r4, r6, [r3]);
              handler = 264;
              r8 = arg2;
              r13 = r2[36];
              r3 = r2[26];
              r5 = 0;
              r21 = Reflect.apply(r3, r6, [r7, r5]);
              r4 = 4;
              r20 = Reflect.apply(r3, r6, [r7, r4]);
              r4 = 8;
              r19 = Reflect.apply(r3, r6, [r7, r4]);
              r9 = 12;
              r18 = Reflect.apply(r3, r6, [r7, r9]);
              r22 = true;
              r25 = void 0;
              r24 = r14;
              r23 = r8;
              r17 = r15;
              r16 = r0;
              r3 = Reflect.apply(r13, r25, [r24, r23, r22, r21, r20, r19, r18, r17, r16]);
              r4 = r2[27];
              r3 = r2[22];
              r1 = r3;
              if (r8) { block = 224; continue; }
              r8 = r3[3];
              r8 = Reflect.apply(r4, r6, [r7, r9, r8]);
              block = 235; continue;
            case 224:
              handler = 264;
              r3 = r3[0];
              r3 = Reflect.apply(r4, r6, [r7, r5, r3]);
            case 235:
              handler = -1;
              r4 = r2[21];
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              r4 = r1;
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              return r0;
            case 264:
              handler = -1;
              r0 = caught;
              r5 = r2[21];
              r4 = r5.fill;
              r3 = 0;
              r4 = Reflect.apply(r4, r5, [r3]);
              r2 = r2[22];
              r1 = r2;
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F8557 · processCtr
  function make8557(env) {
    return H.capture(function processCtr(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r12 = arg3;
              r0 = arg4;
              r11 = void 0;
              r3 = void 0;
              r4 = r1[0];
              r2 = r1[1];
              r5 = r2[0];
              r5 = Reflect.apply(r4, r11, [r5]);
              r5 = r5.abytes;
              r5 = Reflect.apply(r5, r11, [r12]);
              if (r0 === r11) { block = 169; continue; }
              r5 = r2[0];
              r5 = Reflect.apply(r4, r11, [r5]);
              r5 = r5.abytes;
              r5 = Reflect.apply(r5, r11, [r0]);
              r5 = r2[0];
              r5 = Reflect.apply(r4, r11, [r5]);
              r5 = r5.isAligned32;
              r5 = Reflect.apply(r5, r11, [r0]);
              if (r5) { block = 122; continue; }
              r5 = globalThis;
              r7 = H.globalValue("Error");
              r6 = void 0;
              r22 = "unaligned destination";
              r23 = r6;
              r5 = Reflect.construct(r7, [r22]);
              r5 = H.isObject(r5) ? r5 : r6;
              throw r5;
            case 122:
              handler = -1;
              r5 = r2[0];
              r5 = Reflect.apply(r4, r11, [r5]);
              r6 = r5.getOutput;
              r5 = r12.length;
              r5 = Reflect.apply(r6, r11, [r5, r0]);
              r2 = r2[0];
              r2 = Reflect.apply(r4, r11, [r2]);
              r2 = r2.complexOverlapBytes;
              r2 = Reflect.apply(r2, r11, [r12, r0]);
            case 169:
              handler = 320;
              r6 = arg1;
              r5 = r1[29];
              r4 = r1[21];
              r2 = r4;
              r3 = Reflect.apply(r5, r11, [r6, r4]);
              r4 = null;
              if (!(r0 == r4)) { block = 223; continue; }
              r4 = globalThis;
              r6 = H.globalValue("Uint8Array");
              r22 = r12.length;
              r5 = void 0;
              r23 = r5;
              r4 = Reflect.construct(r6, [r22]);
              r0 = H.isObject(r4) ? r4 : r5;
            case 223:
              handler = 320;
              r13 = arg2;
              r10 = r1[36];
              r9 = r3;
              r4 = r1[26];
              r5 = 0;
              r19 = Reflect.apply(r4, r11, [r13, r5]);
              r3 = 4;
              r18 = Reflect.apply(r4, r11, [r13, r3]);
              r3 = 8;
              r17 = Reflect.apply(r4, r11, [r13, r3]);
              r3 = 12;
              r16 = Reflect.apply(r4, r11, [r13, r3]);
              r23 = void 0;
              r22 = r9;
              r21 = false;
              r20 = false;
              r15 = r12;
              r14 = r0;
              r3 = Reflect.apply(r10, r23, [r22, r21, r20, r19, r18, r17, r16, r15, r14]);
              handler = -1;
              r4 = r2;
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              r4 = r1[22];
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              return r0;
            case 320:
              handler = -1;
              r0 = caught;
              r4 = r1[21];
              r2 = r4;
              r2 = r4.fill;
              r3 = 0;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r1[22];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F8558 · validateBlockDecrypt
  function make8558(env) {
    return H.capture(function validateBlockDecrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = env;
      r6 = arg1;
      r7 = r8[0];
      r4 = r8[1];
      r5 = r4[0];
      r2 = void 0;
      r5 = Reflect.apply(r7, r2, [r5]);
      r5 = r5.abytes;
      r5 = Reflect.apply(r5, r2, [r6]);
      r5 = r6.length;
      r3 = r8[2];
      r0 = r5 % r3;
      r1 = 0;
      if (!(!(r0 === r1))) {
        r5 = arg2;
        if (!(r5 === r2)) {
          r8 = r4[0];
          r8 = Reflect.apply(r7, r2, [r8]);
          r9 = r8.getOutput;
          r8 = r6.length;
          r8 = Reflect.apply(r9, r2, [r8, r5]);
          r4 = r4[0];
          r4 = Reflect.apply(r7, r2, [r4]);
          r4 = r4.complexOverlapBytes;
          r4 = Reflect.apply(r4, r2, [r6, r5]);
        }
        return r2;
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r5 = void 0;
      r11 = "ciphertext must be multiple of 16";
      r12 = r5;
      r4 = Reflect.construct(r6, [r11]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F8559 · validateBlockEncrypt
  function make8559(env) {
    return H.capture(function validateBlockEncrypt(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r8 = arg1;
      r10 = arg2;
      r9 = r5[0];
      r6 = r5[1];
      r7 = r6[0];
      r3 = void 0;
      r7 = Reflect.apply(r9, r3, [r7]);
      r7 = r7.abytes;
      r7 = Reflect.apply(r7, r3, [r8]);
      r7 = r8.length;
      r4 = r5[2];
      r0 = r7 % r4;
      if (!(r10)) {
        r1 = 0;
        if (!(r0 === r1)) {
          r5 = globalThis;
          r12 = H.globalValue("Error");
          r11 = void 0;
          r14 = "plaintext must be multiple of 16";
          r15 = r11;
          r5 = Reflect.construct(r12, [r14]);
          r5 = H.isObject(r5) ? r5 : r11;
          throw r5;
        }
      }
      r5 = r7;
      if (r10) {
        r2 = r4 - r0;
        if (!(r2)) {
          r2 = r4;
        }
        r5 = r7 + r2;
      }
      r7 = arg3;
      if (!(r7 === r3)) {
        r10 = r6[0];
        r10 = Reflect.apply(r9, r3, [r10]);
        r10 = r10.getOutput;
        r10 = Reflect.apply(r10, r3, [r5, r7]);
        r6 = r6[0];
        r6 = Reflect.apply(r9, r3, [r6]);
        r6 = r6.complexOverlapBytes;
        r6 = Reflect.apply(r6, r3, [r8, r7]);
      }
      return r5;
    }, env);
  }

  // F8560 · validatePKCS
  function make8560(env) {
    return H.capture(function validatePKCS(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r11 = arg2;
            if (r11) { block = 11; continue; }
            return r13;
          case 11:
            r14 = r13.length;
            r8 = 0;
            if (r14 === r8) { block = 223; continue; }
            r5 = 1;
            r0 = r14 - r5;
            r11 = r13[r0];
            r0 = r11 - r5;
            r9 = 16;
            r1 = r9 - r11;
            r7 = 31;
            r1 = r1 >>> r7;
            r1 = r1 ^ r5;
            r0 = r0 >>> r7;
            r0 = r0 ^ r5;
            r0 = r5 & r0;
            r4 = r0 & r1;
            r1 = 0;
          case 76:
            r0 = r1 - r11;
            r3 = r14 - r5;
            r3 = r3 - r1;
            r12 = r13[r3];
            r12 = r12 ^ r11;
            r3 = r1;
            r6 = r4;
            r2 = 0;
            if (!(r12 === r2)) { block = 111; continue; }
            r2 = r5;
          case 111:
            r0 = r0 >>> r7;
            r0 = r0 ^ r5;
            r0 = r2 | r0;
            r0 = r6 & r0;
            r1 = r3 + r5;
            r4 = r0;
            if (r1 < r9) { block = 76; continue; }
            if (r0) { block = 205; continue; }
            r12 = env;
            r15 = r12[0];
            r12 = r12[1];
            r12 = r12[0];
            r10 = void 0;
            r12 = Reflect.apply(r15, r10, [r12]);
            r12 = r12.clean;
            r12 = Reflect.apply(r12, r10, [r13]);
            r12 = globalThis;
            r16 = H.globalValue("Error");
            r15 = void 0;
            r18 = "aes: bad decrypt";
            r19 = r15;
            r12 = Reflect.construct(r16, [r18]);
            r12 = H.isObject(r12) ? r12 : r15;
            throw r12;
          case 205:
            r12 = r13.subarray;
            r11 = r14 - r11;
            r11 = Reflect.apply(r12, r13, [r8, r11]);
            return r11;
          case 223:
            r11 = globalThis;
            r13 = H.globalValue("Error");
            r12 = void 0;
            r18 = "pkcs7: empty ciphertext not allowed";
            r19 = r12;
            r11 = Reflect.construct(r13, [r18]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
        }
      }
    }, env);
  }

  // F8561 · cbcEncLoop
  function make8561(env) {
    return H.capture(function cbcEncLoop(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = env;
            r24 = arg1;
            r23 = arg2;
            r27 = arg3;
            r28 = arg4;
            r92 = arg5;
            r91 = arg6;
            r90 = arg7;
            r89 = arg8;
            r26 = r20[21];
            r88 = r26[0];
            r87 = r26[1];
            r86 = r26[2];
            r85 = r26[3];
            r84 = r26[4];
            r83 = r26[5];
            r82 = r26[6];
            r81 = r26[7];
            r80 = r26[8];
            r79 = r26[9];
            r78 = r26[10];
            r77 = r26[11];
            r76 = r26[12];
            r75 = r26[13];
            r74 = r26[14];
            r73 = r26[15];
            r72 = r26[16];
            r71 = r26[17];
            r70 = r26[18];
            r69 = r26[19];
            r68 = r26[r89];
            r15 = 1;
            r25 = r89 + r15;
            r67 = r26[r25];
            r16 = 2;
            r25 = r89 + r16;
            r66 = r26[r25];
            r17 = 3;
            r25 = r89 + r17;
            r65 = r26[r25];
            r14 = 4;
            r25 = r89 + r14;
            r64 = r26[r25];
            r10 = 5;
            r25 = r89 + r10;
            r63 = r26[r25];
            r10 = 6;
            r25 = r89 + r10;
            r62 = r26[r25];
            r10 = 7;
            r25 = r89 + r10;
            r61 = r26[r25];
            r2 = 8;
            r25 = r89 + r2;
            r60 = r26[r25];
            r10 = 9;
            r25 = r89 + r10;
            r59 = r26[r25];
            r10 = 10;
            r25 = r89 + r10;
            r58 = r26[r25];
            r10 = 11;
            r25 = r89 + r10;
            r57 = r26[r25];
            r18 = 12;
            r25 = r89 + r18;
            r56 = r26[r25];
            r10 = 13;
            r25 = r89 + r10;
            r55 = r26[r25];
            r10 = 14;
            r25 = r89 + r10;
            r54 = r26[r25];
            r10 = 15;
            r25 = r89 + r10;
            r53 = r26[r25];
            r3 = 16;
            r25 = r89 + r3;
            r52 = r26[r25];
            r10 = 17;
            r25 = r89 + r10;
            r51 = r26[r25];
            r10 = 18;
            r25 = r89 + r10;
            r50 = r26[r25];
            r10 = 19;
            r25 = r89 + r10;
            r49 = r26[r25];
            r10 = 20;
            r25 = r89 + r10;
            r48 = r26[r25];
            r10 = 21;
            r25 = r89 + r10;
            r47 = r26[r25];
            r10 = 22;
            r25 = r89 + r10;
            r46 = r26[r25];
            r10 = 23;
            r25 = r89 + r10;
            r45 = r26[r25];
            r4 = 24;
            r25 = r89 + r4;
            r44 = r26[r25];
            r10 = 25;
            r25 = r89 + r10;
            r43 = r26[r25];
            r10 = 26;
            r25 = r89 + r10;
            r42 = r26[r25];
            r10 = 27;
            r25 = r89 + r10;
            r41 = r26[r25];
            r10 = 28;
            r25 = r89 + r10;
            r40 = r26[r25];
            r10 = 29;
            r25 = r89 + r10;
            r39 = r26[r25];
            r10 = 30;
            r25 = r89 + r10;
            r38 = r26[r25];
            r10 = 31;
            r25 = r89 + r10;
            r37 = r26[r25];
            r10 = 32;
            r25 = r89 + r10;
            r36 = r26[r25];
            r10 = 33;
            r25 = r89 + r10;
            r35 = r26[r25];
            r10 = 34;
            r25 = r89 + r10;
            r34 = r26[r25];
            r10 = 35;
            r25 = r89 + r10;
            r33 = r26[r25];
            r10 = 36;
            r25 = r89 + r10;
            r32 = r26[r25];
            r10 = 37;
            r25 = r89 + r10;
            r31 = r26[r25];
            r10 = 38;
            r25 = r89 + r10;
            r30 = r26[r25];
            r10 = 39;
            r25 = r89 + r10;
            r29 = r26[r25];
            r10 = 0;
            r19 = r10 < r90;
            r1 = 255;
            r9 = 0;
            r26 = r23;
            r25 = r24;
            r21 = r28;
            r22 = r27;
            r23 = r26;
            r24 = r25;
            if (!r19) { block = 3951; continue; }
          case 579:
            r93 = r92[r9];
            r93 = r25 ^ r93;
            r95 = r93 ^ r88;
            r7 = r9 + r15;
            r93 = r92[r7];
            r93 = r26 ^ r93;
            r94 = r93 ^ r87;
            r6 = r9 + r16;
            r93 = r92[r6];
            r93 = r27 ^ r93;
            r93 = r93 ^ r86;
            r12 = r9 + r17;
            r96 = r92[r12];
            r96 = r28 ^ r96;
            r107 = r96 ^ r85;
            r13 = r9;
            r103 = r107;
            r98 = r93;
            r100 = r94;
            r102 = r95;
            if (!(r89 > r14)) { block = 1592; continue; }
            r105 = r20[12];
            r0 = r95 & r1;
            r97 = r105[r0];
            r101 = r20[13];
            r0 = r94 >>> r2;
            r0 = r0 & r1;
            r96 = r101[r0];
            r99 = r97 ^ r96;
            r97 = r20[14];
            r0 = r93 >>> r3;
            r0 = r0 & r1;
            r96 = r97[r0];
            r104 = r99 ^ r96;
            r96 = r20[15];
            r0 = r107 >>> r4;
            r99 = r96[r0];
            r99 = r104 ^ r99;
            r106 = r99 ^ r84;
            r0 = r94 & r1;
            r104 = r105[r0];
            r0 = r93 >>> r2;
            r0 = r0 & r1;
            r99 = r101[r0];
            r104 = r104 ^ r99;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r99 = r97[r0];
            r104 = r104 ^ r99;
            r0 = r95 >>> r4;
            r99 = r96[r0];
            r99 = r104 ^ r99;
            r104 = r99 ^ r83;
            r0 = r93 & r1;
            r108 = r105[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r99 = r101[r0];
            r108 = r108 ^ r99;
            r0 = r95 >>> r3;
            r0 = r0 & r1;
            r99 = r97[r0];
            r108 = r108 ^ r99;
            r0 = r94 >>> r4;
            r99 = r96[r0];
            r99 = r108 ^ r99;
            r99 = r99 ^ r82;
            r0 = r107 & r1;
            r107 = r105[r0];
            r0 = r95 >>> r2;
            r0 = r0 & r1;
            r95 = r101[r0];
            r95 = r107 ^ r95;
            r0 = r94 >>> r3;
            r0 = r0 & r1;
            r94 = r97[r0];
            r94 = r95 ^ r94;
            r0 = r93 >>> r4;
            r93 = r96[r0];
            r93 = r94 ^ r93;
            r107 = r93 ^ r81;
            r0 = r106 & r1;
            r94 = r105[r0];
            r0 = r104 >>> r2;
            r0 = r0 & r1;
            r93 = r101[r0];
            r94 = r94 ^ r93;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r93 = r97[r0];
            r94 = r94 ^ r93;
            r0 = r107 >>> r4;
            r93 = r96[r0];
            r93 = r94 ^ r93;
            r95 = r93 ^ r80;
            r0 = r104 & r1;
            r94 = r105[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r93 = r101[r0];
            r94 = r94 ^ r93;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r93 = r97[r0];
            r94 = r94 ^ r93;
            r0 = r106 >>> r4;
            r93 = r96[r0];
            r93 = r94 ^ r93;
            r94 = r93 ^ r79;
            r0 = r99 & r1;
            r108 = r105[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r93 = r101[r0];
            r108 = r108 ^ r93;
            r0 = r106 >>> r3;
            r0 = r0 & r1;
            r93 = r97[r0];
            r108 = r108 ^ r93;
            r0 = r104 >>> r4;
            r93 = r96[r0];
            r93 = r108 ^ r93;
            r93 = r93 ^ r78;
            r0 = r107 & r1;
            r107 = r105[r0];
            r0 = r106 >>> r2;
            r0 = r0 & r1;
            r106 = r101[r0];
            r106 = r107 ^ r106;
            r0 = r104 >>> r3;
            r0 = r0 & r1;
            r104 = r97[r0];
            r104 = r106 ^ r104;
            r0 = r99 >>> r4;
            r99 = r96[r0];
            r99 = r104 ^ r99;
            r107 = r99 ^ r77;
            r103 = r107;
            r98 = r93;
            r100 = r94;
            r102 = r95;
            if (!(r89 > r18)) { block = 1592; continue; }
            r0 = r95 & r1;
            r104 = r105[r0];
            r0 = r94 >>> r2;
            r0 = r0 & r1;
            r99 = r101[r0];
            r104 = r104 ^ r99;
            r0 = r93 >>> r3;
            r0 = r0 & r1;
            r99 = r97[r0];
            r104 = r104 ^ r99;
            r0 = r107 >>> r4;
            r99 = r96[r0];
            r99 = r104 ^ r99;
            r106 = r99 ^ r76;
            r0 = r94 & r1;
            r104 = r105[r0];
            r0 = r93 >>> r2;
            r0 = r0 & r1;
            r99 = r101[r0];
            r104 = r104 ^ r99;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r99 = r97[r0];
            r104 = r104 ^ r99;
            r0 = r95 >>> r4;
            r99 = r96[r0];
            r99 = r104 ^ r99;
            r104 = r99 ^ r75;
            r0 = r93 & r1;
            r108 = r105[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r99 = r101[r0];
            r108 = r108 ^ r99;
            r0 = r95 >>> r3;
            r0 = r0 & r1;
            r99 = r97[r0];
            r108 = r108 ^ r99;
            r0 = r94 >>> r4;
            r99 = r96[r0];
            r99 = r108 ^ r99;
            r99 = r99 ^ r74;
            r0 = r107 & r1;
            r107 = r105[r0];
            r0 = r95 >>> r2;
            r0 = r0 & r1;
            r95 = r101[r0];
            r95 = r107 ^ r95;
            r0 = r94 >>> r3;
            r0 = r0 & r1;
            r94 = r97[r0];
            r94 = r95 ^ r94;
            r0 = r93 >>> r4;
            r93 = r96[r0];
            r93 = r94 ^ r93;
            r107 = r93 ^ r73;
            r0 = r106 & r1;
            r94 = r105[r0];
            r0 = r104 >>> r2;
            r0 = r0 & r1;
            r93 = r101[r0];
            r94 = r94 ^ r93;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r93 = r97[r0];
            r94 = r94 ^ r93;
            r0 = r107 >>> r4;
            r93 = r96[r0];
            r93 = r94 ^ r93;
            r102 = r93 ^ r72;
            r0 = r104 & r1;
            r95 = r105[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r94 = r101[r0];
            r95 = r95 ^ r94;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r94 = r97[r0];
            r95 = r95 ^ r94;
            r0 = r106 >>> r4;
            r94 = r96[r0];
            r94 = r95 ^ r94;
            r100 = r94 ^ r71;
            r0 = r99 & r1;
            r108 = r105[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r95 = r101[r0];
            r108 = r108 ^ r95;
            r0 = r106 >>> r3;
            r0 = r0 & r1;
            r95 = r97[r0];
            r108 = r108 ^ r95;
            r0 = r104 >>> r4;
            r95 = r96[r0];
            r95 = r108 ^ r95;
            r98 = r95 ^ r70;
            r0 = r107 & r1;
            r105 = r105[r0];
            r0 = r106 >>> r2;
            r0 = r0 & r1;
            r101 = r101[r0];
            r101 = r105 ^ r101;
            r0 = r104 >>> r3;
            r0 = r0 & r1;
            r97 = r97[r0];
            r97 = r101 ^ r97;
            r0 = r99 >>> r4;
            r96 = r96[r0];
            r96 = r97 ^ r96;
            r103 = r96 ^ r69;
          case 1592:
            r101 = r20[12];
            r0 = r102 & r1;
            r94 = r101[r0];
            r99 = r20[13];
            r0 = r100 >>> r2;
            r0 = r0 & r1;
            r93 = r99[r0];
            r94 = r94 ^ r93;
            r96 = r20[14];
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r93 = r96[r0];
            r95 = r94 ^ r93;
            r93 = r20[15];
            r0 = r103 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r97 = r94 ^ r68;
            r0 = r100 & r1;
            r95 = r101[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r102 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r95 = r94 ^ r67;
            r0 = r98 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r104 = r104 ^ r94;
            r0 = r102 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r104 = r104 ^ r94;
            r0 = r100 >>> r4;
            r94 = r93[r0];
            r94 = r104 ^ r94;
            r94 = r94 ^ r66;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r102 >>> r2;
            r0 = r0 & r1;
            r102 = r99[r0];
            r102 = r103 ^ r102;
            r0 = r100 >>> r3;
            r0 = r0 & r1;
            r100 = r96[r0];
            r100 = r102 ^ r100;
            r0 = r98 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r103 = r98 ^ r65;
            r0 = r97 & r1;
            r100 = r101[r0];
            r0 = r95 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r94 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r102 = r98 ^ r64;
            r0 = r95 & r1;
            r100 = r101[r0];
            r0 = r94 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r97 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r100 = r98 ^ r63;
            r0 = r94 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r104 = r104 ^ r98;
            r0 = r97 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r104 = r104 ^ r98;
            r0 = r95 >>> r4;
            r98 = r93[r0];
            r98 = r104 ^ r98;
            r98 = r98 ^ r62;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r97 >>> r2;
            r0 = r0 & r1;
            r97 = r99[r0];
            r97 = r103 ^ r97;
            r0 = r95 >>> r3;
            r0 = r0 & r1;
            r95 = r96[r0];
            r95 = r97 ^ r95;
            r0 = r94 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r103 = r94 ^ r61;
            r0 = r102 & r1;
            r95 = r101[r0];
            r0 = r100 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r97 = r94 ^ r60;
            r0 = r100 & r1;
            r95 = r101[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r102 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r95 = r94 ^ r59;
            r0 = r98 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r104 = r104 ^ r94;
            r0 = r102 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r104 = r104 ^ r94;
            r0 = r100 >>> r4;
            r94 = r93[r0];
            r94 = r104 ^ r94;
            r94 = r94 ^ r58;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r102 >>> r2;
            r0 = r0 & r1;
            r102 = r99[r0];
            r102 = r103 ^ r102;
            r0 = r100 >>> r3;
            r0 = r0 & r1;
            r100 = r96[r0];
            r100 = r102 ^ r100;
            r0 = r98 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r103 = r98 ^ r57;
            r0 = r97 & r1;
            r100 = r101[r0];
            r0 = r95 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r94 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r102 = r98 ^ r56;
            r0 = r95 & r1;
            r100 = r101[r0];
            r0 = r94 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r97 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r100 = r98 ^ r55;
            r0 = r94 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r104 = r104 ^ r98;
            r0 = r97 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r104 = r104 ^ r98;
            r0 = r95 >>> r4;
            r98 = r93[r0];
            r98 = r104 ^ r98;
            r98 = r98 ^ r54;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r97 >>> r2;
            r0 = r0 & r1;
            r97 = r99[r0];
            r97 = r103 ^ r97;
            r0 = r95 >>> r3;
            r0 = r0 & r1;
            r95 = r96[r0];
            r95 = r97 ^ r95;
            r0 = r94 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r103 = r94 ^ r53;
            r0 = r102 & r1;
            r95 = r101[r0];
            r0 = r100 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r97 = r94 ^ r52;
            r0 = r100 & r1;
            r95 = r101[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r102 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r95 = r94 ^ r51;
            r0 = r98 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r104 = r104 ^ r94;
            r0 = r102 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r104 = r104 ^ r94;
            r0 = r100 >>> r4;
            r94 = r93[r0];
            r94 = r104 ^ r94;
            r94 = r94 ^ r50;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r102 >>> r2;
            r0 = r0 & r1;
            r102 = r99[r0];
            r102 = r103 ^ r102;
            r0 = r100 >>> r3;
            r0 = r0 & r1;
            r100 = r96[r0];
            r100 = r102 ^ r100;
            r0 = r98 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r103 = r98 ^ r49;
            r0 = r97 & r1;
            r100 = r101[r0];
            r0 = r95 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r94 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r102 = r98 ^ r48;
            r0 = r95 & r1;
            r100 = r101[r0];
            r0 = r94 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r97 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r100 = r98 ^ r47;
            r0 = r94 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r104 = r104 ^ r98;
            r0 = r97 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r104 = r104 ^ r98;
            r0 = r95 >>> r4;
            r98 = r93[r0];
            r98 = r104 ^ r98;
            r98 = r98 ^ r46;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r97 >>> r2;
            r0 = r0 & r1;
            r97 = r99[r0];
            r97 = r103 ^ r97;
            r0 = r95 >>> r3;
            r0 = r0 & r1;
            r95 = r96[r0];
            r95 = r97 ^ r95;
            r0 = r94 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r103 = r94 ^ r45;
            r0 = r102 & r1;
            r95 = r101[r0];
            r0 = r100 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r97 = r94 ^ r44;
            r0 = r100 & r1;
            r95 = r101[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r102 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r95 = r94 ^ r43;
            r0 = r98 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r104 = r104 ^ r94;
            r0 = r102 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r104 = r104 ^ r94;
            r0 = r100 >>> r4;
            r94 = r93[r0];
            r94 = r104 ^ r94;
            r94 = r94 ^ r42;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r102 >>> r2;
            r0 = r0 & r1;
            r102 = r99[r0];
            r102 = r103 ^ r102;
            r0 = r100 >>> r3;
            r0 = r0 & r1;
            r100 = r96[r0];
            r100 = r102 ^ r100;
            r0 = r98 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r103 = r98 ^ r41;
            r0 = r97 & r1;
            r100 = r101[r0];
            r0 = r95 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r94 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r102 = r98 ^ r40;
            r0 = r95 & r1;
            r100 = r101[r0];
            r0 = r94 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r100 = r100 ^ r98;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r100 = r100 ^ r98;
            r0 = r97 >>> r4;
            r98 = r93[r0];
            r98 = r100 ^ r98;
            r100 = r98 ^ r39;
            r0 = r94 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r98 = r99[r0];
            r104 = r104 ^ r98;
            r0 = r97 >>> r3;
            r0 = r0 & r1;
            r98 = r96[r0];
            r104 = r104 ^ r98;
            r0 = r95 >>> r4;
            r98 = r93[r0];
            r98 = r104 ^ r98;
            r98 = r98 ^ r38;
            r0 = r103 & r1;
            r103 = r101[r0];
            r0 = r97 >>> r2;
            r0 = r0 & r1;
            r97 = r99[r0];
            r97 = r103 ^ r97;
            r0 = r95 >>> r3;
            r0 = r0 & r1;
            r95 = r96[r0];
            r95 = r97 ^ r95;
            r0 = r94 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r103 = r94 ^ r37;
            r0 = r102 & r1;
            r95 = r101[r0];
            r0 = r100 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r97 = r94 ^ r36;
            r0 = r100 & r1;
            r95 = r101[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r95 = r95 ^ r94;
            r0 = r103 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r95 = r95 ^ r94;
            r0 = r102 >>> r4;
            r94 = r93[r0];
            r94 = r95 ^ r94;
            r95 = r94 ^ r35;
            r0 = r98 & r1;
            r104 = r101[r0];
            r0 = r103 >>> r2;
            r0 = r0 & r1;
            r94 = r99[r0];
            r104 = r104 ^ r94;
            r0 = r102 >>> r3;
            r0 = r0 & r1;
            r94 = r96[r0];
            r104 = r104 ^ r94;
            r0 = r100 >>> r4;
            r94 = r93[r0];
            r94 = r104 ^ r94;
            r94 = r94 ^ r34;
            r0 = r103 & r1;
            r101 = r101[r0];
            r0 = r102 >>> r2;
            r0 = r0 & r1;
            r99 = r99[r0];
            r99 = r101 ^ r99;
            r0 = r100 >>> r3;
            r0 = r0 & r1;
            r96 = r96[r0];
            r96 = r99 ^ r96;
            r0 = r98 >>> r4;
            r93 = r93[r0];
            r93 = r96 ^ r93;
            r96 = r93 ^ r33;
            r93 = r20[8];
            r0 = r97 & r1;
            r98 = r93[r0];
            r0 = r95 >>> r2;
            r0 = r0 & r1;
            r99 = r93[r0];
            r0 = r99 << r2;
            r8 = r98 | r0;
            r0 = r94 >>> r3;
            r0 = r0 & r1;
            r98 = r93[r0];
            r0 = r98 << r3;
            r5 = r96 >>> r4;
            r98 = r93[r5];
            r5 = r98 << r4;
            r0 = r8 | r0;
            r0 = r0 | r5;
            r0 = r0 ^ r32;
            r91[r13] = r0;
            r5 = r95 & r1;
            r98 = r93[r5];
            r5 = r94 >>> r2;
            r5 = r5 & r1;
            r99 = r93[r5];
            r5 = r99 << r2;
            r11 = r98 | r5;
            r5 = r96 >>> r3;
            r5 = r5 & r1;
            r98 = r93[r5];
            r5 = r98 << r3;
            r8 = r97 >>> r4;
            r98 = r93[r8];
            r8 = r98 << r4;
            r5 = r11 | r5;
            r5 = r5 | r8;
            r5 = r5 ^ r31;
            r91[r7] = r5;
            r7 = r94 & r1;
            r98 = r93[r7];
            r7 = r96 >>> r2;
            r7 = r7 & r1;
            r99 = r93[r7];
            r7 = r99 << r2;
            r11 = r98 | r7;
            r7 = r97 >>> r3;
            r7 = r7 & r1;
            r98 = r93[r7];
            r7 = r98 << r3;
            r8 = r95 >>> r4;
            r98 = r93[r8];
            r8 = r98 << r4;
            r7 = r11 | r7;
            r7 = r7 | r8;
            r7 = r7 ^ r30;
            r91[r6] = r7;
            r6 = r96 & r1;
            r96 = r93[r6];
            r6 = r97 >>> r2;
            r6 = r6 & r1;
            r97 = r93[r6];
            r6 = r97 << r2;
            r11 = r96 | r6;
            r6 = r95 >>> r3;
            r6 = r6 & r1;
            r95 = r93[r6];
            r6 = r95 << r3;
            r8 = r94 >>> r4;
            r93 = r93[r8];
            r8 = r93 << r4;
            r6 = r11 | r6;
            r6 = r6 | r8;
            r6 = r6 ^ r29;
            r91[r12] = r6;
            r9 = r13 + r14;
            r28 = r6;
            r27 = r7;
            r26 = r5;
            r25 = r0;
            r21 = r28;
            r22 = r27;
            r23 = r26;
            r24 = r25;
            if (r9 < r90) { block = 579; continue; }
          case 3951:
            r20 = r20[22];
            r20[r10] = r24;
            r20[r15] = r23;
            r20[r16] = r22;
            r20[r17] = r21;
            r19 = void 0;
            return r19;
        }
      }
    }, env);
  }

  // F8562 · cbcDecLoop
  function make8562(env) {
    return H.capture(function cbcDecLoop(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108, r109, r110, r111;
      var r112, r113, r114, r115;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r23 = arg1;
            r22 = arg2;
            r26 = arg3;
            r27 = arg4;
            r91 = arg5;
            r90 = arg6;
            r89 = arg7;
            r88 = arg8;
            r25 = r19[21];
            r87 = r25[0];
            r86 = r25[1];
            r85 = r25[2];
            r84 = r25[3];
            r83 = r25[4];
            r82 = r25[5];
            r81 = r25[6];
            r80 = r25[7];
            r79 = r25[8];
            r78 = r25[9];
            r77 = r25[10];
            r76 = r25[11];
            r75 = r25[12];
            r74 = r25[13];
            r73 = r25[14];
            r72 = r25[15];
            r71 = r25[16];
            r70 = r25[17];
            r69 = r25[18];
            r68 = r25[19];
            r67 = r25[r88];
            r14 = 1;
            r24 = r88 + r14;
            r66 = r25[r24];
            r15 = 2;
            r24 = r88 + r15;
            r65 = r25[r24];
            r16 = 3;
            r24 = r88 + r16;
            r64 = r25[r24];
            r13 = 4;
            r24 = r88 + r13;
            r63 = r25[r24];
            r8 = 5;
            r24 = r88 + r8;
            r62 = r25[r24];
            r8 = 6;
            r24 = r88 + r8;
            r61 = r25[r24];
            r8 = 7;
            r24 = r88 + r8;
            r60 = r25[r24];
            r2 = 8;
            r24 = r88 + r2;
            r59 = r25[r24];
            r8 = 9;
            r24 = r88 + r8;
            r58 = r25[r24];
            r8 = 10;
            r24 = r88 + r8;
            r57 = r25[r24];
            r8 = 11;
            r24 = r88 + r8;
            r56 = r25[r24];
            r17 = 12;
            r24 = r88 + r17;
            r55 = r25[r24];
            r8 = 13;
            r24 = r88 + r8;
            r54 = r25[r24];
            r8 = 14;
            r24 = r88 + r8;
            r53 = r25[r24];
            r8 = 15;
            r24 = r88 + r8;
            r52 = r25[r24];
            r3 = 16;
            r24 = r88 + r3;
            r51 = r25[r24];
            r8 = 17;
            r24 = r88 + r8;
            r50 = r25[r24];
            r8 = 18;
            r24 = r88 + r8;
            r49 = r25[r24];
            r8 = 19;
            r24 = r88 + r8;
            r48 = r25[r24];
            r8 = 20;
            r24 = r88 + r8;
            r47 = r25[r24];
            r8 = 21;
            r24 = r88 + r8;
            r46 = r25[r24];
            r8 = 22;
            r24 = r88 + r8;
            r45 = r25[r24];
            r8 = 23;
            r24 = r88 + r8;
            r44 = r25[r24];
            r4 = 24;
            r24 = r88 + r4;
            r43 = r25[r24];
            r8 = 25;
            r24 = r88 + r8;
            r42 = r25[r24];
            r8 = 26;
            r24 = r88 + r8;
            r41 = r25[r24];
            r8 = 27;
            r24 = r88 + r8;
            r40 = r25[r24];
            r8 = 28;
            r24 = r88 + r8;
            r39 = r25[r24];
            r8 = 29;
            r24 = r88 + r8;
            r38 = r25[r24];
            r8 = 30;
            r24 = r88 + r8;
            r37 = r25[r24];
            r8 = 31;
            r24 = r88 + r8;
            r36 = r25[r24];
            r8 = 32;
            r24 = r88 + r8;
            r35 = r25[r24];
            r8 = 33;
            r24 = r88 + r8;
            r34 = r25[r24];
            r8 = 34;
            r24 = r88 + r8;
            r33 = r25[r24];
            r8 = 35;
            r24 = r88 + r8;
            r32 = r25[r24];
            r8 = 36;
            r24 = r88 + r8;
            r31 = r25[r24];
            r8 = 37;
            r24 = r88 + r8;
            r30 = r25[r24];
            r8 = 38;
            r24 = r88 + r8;
            r29 = r25[r24];
            r8 = 39;
            r24 = r88 + r8;
            r28 = r25[r24];
            r8 = 0;
            r18 = r8 < r89;
            r1 = 255;
            r6 = 0;
            r25 = r22;
            r24 = r23;
            r20 = r27;
            r21 = r26;
            r22 = r25;
            r23 = r24;
            if (!r18) { block = 3963; continue; }
          case 579:
            r92 = r91[r6];
            r7 = r6 + r14;
            r93 = r91[r7];
            r9 = r6 + r15;
            r94 = r91[r9];
            r11 = r6 + r16;
            r95 = r91[r11];
            r97 = r92 ^ r87;
            r98 = r93 ^ r86;
            r99 = r94 ^ r85;
            r114 = r95 ^ r84;
            r12 = r6;
            r96 = r27;
            r102 = r26;
            r103 = r25;
            r104 = r24;
            r110 = r114;
            r109 = r99;
            r107 = r98;
            r105 = r97;
            if (!(r88 > r13)) { block = 1588; continue; }
            r112 = r19[16];
            r0 = r97 & r1;
            r101 = r112[r0];
            r108 = r19[17];
            r0 = r114 >>> r2;
            r0 = r0 & r1;
            r100 = r108[r0];
            r106 = r101 ^ r100;
            r101 = r19[18];
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r100 = r101[r0];
            r111 = r106 ^ r100;
            r100 = r19[19];
            r0 = r98 >>> r4;
            r106 = r100[r0];
            r106 = r111 ^ r106;
            r106 = r106 ^ r83;
            r0 = r98 & r1;
            r113 = r112[r0];
            r0 = r97 >>> r2;
            r0 = r0 & r1;
            r111 = r108[r0];
            r113 = r113 ^ r111;
            r0 = r114 >>> r3;
            r0 = r0 & r1;
            r111 = r101[r0];
            r113 = r113 ^ r111;
            r0 = r99 >>> r4;
            r111 = r100[r0];
            r111 = r113 ^ r111;
            r111 = r111 ^ r82;
            r0 = r99 & r1;
            r115 = r112[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r113 = r108[r0];
            r115 = r115 ^ r113;
            r0 = r97 >>> r3;
            r0 = r0 & r1;
            r113 = r101[r0];
            r115 = r115 ^ r113;
            r0 = r114 >>> r4;
            r113 = r100[r0];
            r113 = r115 ^ r113;
            r113 = r113 ^ r81;
            r0 = r114 & r1;
            r114 = r112[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r99 = r108[r0];
            r99 = r114 ^ r99;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r98 = r101[r0];
            r98 = r99 ^ r98;
            r0 = r97 >>> r4;
            r97 = r100[r0];
            r97 = r98 ^ r97;
            r114 = r97 ^ r80;
            r0 = r106 & r1;
            r98 = r112[r0];
            r0 = r114 >>> r2;
            r0 = r0 & r1;
            r97 = r108[r0];
            r98 = r98 ^ r97;
            r0 = r113 >>> r3;
            r0 = r0 & r1;
            r97 = r101[r0];
            r98 = r98 ^ r97;
            r0 = r111 >>> r4;
            r97 = r100[r0];
            r97 = r98 ^ r97;
            r97 = r97 ^ r79;
            r0 = r111 & r1;
            r99 = r112[r0];
            r0 = r106 >>> r2;
            r0 = r0 & r1;
            r98 = r108[r0];
            r99 = r99 ^ r98;
            r0 = r114 >>> r3;
            r0 = r0 & r1;
            r98 = r101[r0];
            r99 = r99 ^ r98;
            r0 = r113 >>> r4;
            r98 = r100[r0];
            r98 = r99 ^ r98;
            r98 = r98 ^ r78;
            r0 = r113 & r1;
            r115 = r112[r0];
            r0 = r111 >>> r2;
            r0 = r0 & r1;
            r99 = r108[r0];
            r115 = r115 ^ r99;
            r0 = r106 >>> r3;
            r0 = r0 & r1;
            r99 = r101[r0];
            r115 = r115 ^ r99;
            r0 = r114 >>> r4;
            r99 = r100[r0];
            r99 = r115 ^ r99;
            r99 = r99 ^ r77;
            r0 = r114 & r1;
            r114 = r112[r0];
            r0 = r113 >>> r2;
            r0 = r0 & r1;
            r113 = r108[r0];
            r113 = r114 ^ r113;
            r0 = r111 >>> r3;
            r0 = r0 & r1;
            r111 = r101[r0];
            r111 = r113 ^ r111;
            r0 = r106 >>> r4;
            r106 = r100[r0];
            r106 = r111 ^ r106;
            r114 = r106 ^ r76;
            r110 = r114;
            r109 = r99;
            r107 = r98;
            r105 = r97;
            if (!(r88 > r17)) { block = 1588; continue; }
            r0 = r97 & r1;
            r111 = r112[r0];
            r0 = r114 >>> r2;
            r0 = r0 & r1;
            r106 = r108[r0];
            r111 = r111 ^ r106;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r106 = r101[r0];
            r111 = r111 ^ r106;
            r0 = r98 >>> r4;
            r106 = r100[r0];
            r106 = r111 ^ r106;
            r106 = r106 ^ r75;
            r0 = r98 & r1;
            r113 = r112[r0];
            r0 = r97 >>> r2;
            r0 = r0 & r1;
            r111 = r108[r0];
            r113 = r113 ^ r111;
            r0 = r114 >>> r3;
            r0 = r0 & r1;
            r111 = r101[r0];
            r113 = r113 ^ r111;
            r0 = r99 >>> r4;
            r111 = r100[r0];
            r111 = r113 ^ r111;
            r111 = r111 ^ r74;
            r0 = r99 & r1;
            r115 = r112[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r113 = r108[r0];
            r115 = r115 ^ r113;
            r0 = r97 >>> r3;
            r0 = r0 & r1;
            r113 = r101[r0];
            r115 = r115 ^ r113;
            r0 = r114 >>> r4;
            r113 = r100[r0];
            r113 = r115 ^ r113;
            r113 = r113 ^ r73;
            r0 = r114 & r1;
            r114 = r112[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r99 = r108[r0];
            r99 = r114 ^ r99;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r98 = r101[r0];
            r98 = r99 ^ r98;
            r0 = r97 >>> r4;
            r97 = r100[r0];
            r97 = r98 ^ r97;
            r114 = r97 ^ r72;
            r0 = r106 & r1;
            r98 = r112[r0];
            r0 = r114 >>> r2;
            r0 = r0 & r1;
            r97 = r108[r0];
            r98 = r98 ^ r97;
            r0 = r113 >>> r3;
            r0 = r0 & r1;
            r97 = r101[r0];
            r98 = r98 ^ r97;
            r0 = r111 >>> r4;
            r97 = r100[r0];
            r97 = r98 ^ r97;
            r105 = r97 ^ r71;
            r0 = r111 & r1;
            r99 = r112[r0];
            r0 = r106 >>> r2;
            r0 = r0 & r1;
            r98 = r108[r0];
            r99 = r99 ^ r98;
            r0 = r114 >>> r3;
            r0 = r0 & r1;
            r98 = r101[r0];
            r99 = r99 ^ r98;
            r0 = r113 >>> r4;
            r98 = r100[r0];
            r98 = r99 ^ r98;
            r107 = r98 ^ r70;
            r0 = r113 & r1;
            r115 = r112[r0];
            r0 = r111 >>> r2;
            r0 = r0 & r1;
            r99 = r108[r0];
            r115 = r115 ^ r99;
            r0 = r106 >>> r3;
            r0 = r0 & r1;
            r99 = r101[r0];
            r115 = r115 ^ r99;
            r0 = r114 >>> r4;
            r99 = r100[r0];
            r99 = r115 ^ r99;
            r109 = r99 ^ r69;
            r0 = r114 & r1;
            r112 = r112[r0];
            r0 = r113 >>> r2;
            r0 = r0 & r1;
            r108 = r108[r0];
            r108 = r112 ^ r108;
            r0 = r111 >>> r3;
            r0 = r0 & r1;
            r101 = r101[r0];
            r101 = r108 ^ r101;
            r0 = r106 >>> r4;
            r100 = r100[r0];
            r100 = r101 ^ r100;
            r110 = r100 ^ r68;
          case 1588:
            r108 = r19[16];
            r0 = r105 & r1;
            r98 = r108[r0];
            r106 = r19[17];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r97 = r106[r0];
            r98 = r98 ^ r97;
            r100 = r19[18];
            r0 = r109 >>> r3;
            r0 = r0 & r1;
            r97 = r100[r0];
            r99 = r98 ^ r97;
            r97 = r19[19];
            r0 = r107 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r98 = r98 ^ r67;
            r0 = r107 & r1;
            r101 = r108[r0];
            r0 = r105 >>> r2;
            r0 = r0 & r1;
            r99 = r106[r0];
            r101 = r101 ^ r99;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r101 = r101 ^ r99;
            r0 = r109 >>> r4;
            r99 = r97[r0];
            r99 = r101 ^ r99;
            r99 = r99 ^ r66;
            r0 = r109 & r1;
            r111 = r108[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r111 = r111 ^ r101;
            r0 = r105 >>> r3;
            r0 = r0 & r1;
            r101 = r100[r0];
            r111 = r111 ^ r101;
            r0 = r110 >>> r4;
            r101 = r97[r0];
            r101 = r111 ^ r101;
            r101 = r101 ^ r65;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r109 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r109 = r110 ^ r109;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r107 = r109 ^ r107;
            r0 = r105 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r110 = r105 ^ r64;
            r0 = r98 & r1;
            r107 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r105 = r106[r0];
            r107 = r107 ^ r105;
            r0 = r101 >>> r3;
            r0 = r0 & r1;
            r105 = r100[r0];
            r107 = r107 ^ r105;
            r0 = r99 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r105 = r105 ^ r63;
            r0 = r99 & r1;
            r109 = r108[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r107 = r106[r0];
            r109 = r109 ^ r107;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r109 = r109 ^ r107;
            r0 = r101 >>> r4;
            r107 = r97[r0];
            r107 = r109 ^ r107;
            r107 = r107 ^ r62;
            r0 = r101 & r1;
            r111 = r108[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r111 = r111 ^ r109;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r109 = r100[r0];
            r111 = r111 ^ r109;
            r0 = r110 >>> r4;
            r109 = r97[r0];
            r109 = r111 ^ r109;
            r109 = r109 ^ r61;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r101 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r101 = r110 ^ r101;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r99 = r101 ^ r99;
            r0 = r98 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r110 = r98 ^ r60;
            r0 = r105 & r1;
            r99 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r98 = r106[r0];
            r99 = r99 ^ r98;
            r0 = r109 >>> r3;
            r0 = r0 & r1;
            r98 = r100[r0];
            r99 = r99 ^ r98;
            r0 = r107 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r98 = r98 ^ r59;
            r0 = r107 & r1;
            r101 = r108[r0];
            r0 = r105 >>> r2;
            r0 = r0 & r1;
            r99 = r106[r0];
            r101 = r101 ^ r99;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r101 = r101 ^ r99;
            r0 = r109 >>> r4;
            r99 = r97[r0];
            r99 = r101 ^ r99;
            r99 = r99 ^ r58;
            r0 = r109 & r1;
            r111 = r108[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r111 = r111 ^ r101;
            r0 = r105 >>> r3;
            r0 = r0 & r1;
            r101 = r100[r0];
            r111 = r111 ^ r101;
            r0 = r110 >>> r4;
            r101 = r97[r0];
            r101 = r111 ^ r101;
            r101 = r101 ^ r57;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r109 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r109 = r110 ^ r109;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r107 = r109 ^ r107;
            r0 = r105 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r110 = r105 ^ r56;
            r0 = r98 & r1;
            r107 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r105 = r106[r0];
            r107 = r107 ^ r105;
            r0 = r101 >>> r3;
            r0 = r0 & r1;
            r105 = r100[r0];
            r107 = r107 ^ r105;
            r0 = r99 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r105 = r105 ^ r55;
            r0 = r99 & r1;
            r109 = r108[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r107 = r106[r0];
            r109 = r109 ^ r107;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r109 = r109 ^ r107;
            r0 = r101 >>> r4;
            r107 = r97[r0];
            r107 = r109 ^ r107;
            r107 = r107 ^ r54;
            r0 = r101 & r1;
            r111 = r108[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r111 = r111 ^ r109;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r109 = r100[r0];
            r111 = r111 ^ r109;
            r0 = r110 >>> r4;
            r109 = r97[r0];
            r109 = r111 ^ r109;
            r109 = r109 ^ r53;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r101 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r101 = r110 ^ r101;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r99 = r101 ^ r99;
            r0 = r98 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r110 = r98 ^ r52;
            r0 = r105 & r1;
            r99 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r98 = r106[r0];
            r99 = r99 ^ r98;
            r0 = r109 >>> r3;
            r0 = r0 & r1;
            r98 = r100[r0];
            r99 = r99 ^ r98;
            r0 = r107 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r98 = r98 ^ r51;
            r0 = r107 & r1;
            r101 = r108[r0];
            r0 = r105 >>> r2;
            r0 = r0 & r1;
            r99 = r106[r0];
            r101 = r101 ^ r99;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r101 = r101 ^ r99;
            r0 = r109 >>> r4;
            r99 = r97[r0];
            r99 = r101 ^ r99;
            r99 = r99 ^ r50;
            r0 = r109 & r1;
            r111 = r108[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r111 = r111 ^ r101;
            r0 = r105 >>> r3;
            r0 = r0 & r1;
            r101 = r100[r0];
            r111 = r111 ^ r101;
            r0 = r110 >>> r4;
            r101 = r97[r0];
            r101 = r111 ^ r101;
            r101 = r101 ^ r49;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r109 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r109 = r110 ^ r109;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r107 = r109 ^ r107;
            r0 = r105 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r110 = r105 ^ r48;
            r0 = r98 & r1;
            r107 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r105 = r106[r0];
            r107 = r107 ^ r105;
            r0 = r101 >>> r3;
            r0 = r0 & r1;
            r105 = r100[r0];
            r107 = r107 ^ r105;
            r0 = r99 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r105 = r105 ^ r47;
            r0 = r99 & r1;
            r109 = r108[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r107 = r106[r0];
            r109 = r109 ^ r107;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r109 = r109 ^ r107;
            r0 = r101 >>> r4;
            r107 = r97[r0];
            r107 = r109 ^ r107;
            r107 = r107 ^ r46;
            r0 = r101 & r1;
            r111 = r108[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r111 = r111 ^ r109;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r109 = r100[r0];
            r111 = r111 ^ r109;
            r0 = r110 >>> r4;
            r109 = r97[r0];
            r109 = r111 ^ r109;
            r109 = r109 ^ r45;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r101 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r101 = r110 ^ r101;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r99 = r101 ^ r99;
            r0 = r98 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r110 = r98 ^ r44;
            r0 = r105 & r1;
            r99 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r98 = r106[r0];
            r99 = r99 ^ r98;
            r0 = r109 >>> r3;
            r0 = r0 & r1;
            r98 = r100[r0];
            r99 = r99 ^ r98;
            r0 = r107 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r98 = r98 ^ r43;
            r0 = r107 & r1;
            r101 = r108[r0];
            r0 = r105 >>> r2;
            r0 = r0 & r1;
            r99 = r106[r0];
            r101 = r101 ^ r99;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r101 = r101 ^ r99;
            r0 = r109 >>> r4;
            r99 = r97[r0];
            r99 = r101 ^ r99;
            r99 = r99 ^ r42;
            r0 = r109 & r1;
            r111 = r108[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r111 = r111 ^ r101;
            r0 = r105 >>> r3;
            r0 = r0 & r1;
            r101 = r100[r0];
            r111 = r111 ^ r101;
            r0 = r110 >>> r4;
            r101 = r97[r0];
            r101 = r111 ^ r101;
            r101 = r101 ^ r41;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r109 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r109 = r110 ^ r109;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r107 = r109 ^ r107;
            r0 = r105 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r110 = r105 ^ r40;
            r0 = r98 & r1;
            r107 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r105 = r106[r0];
            r107 = r107 ^ r105;
            r0 = r101 >>> r3;
            r0 = r0 & r1;
            r105 = r100[r0];
            r107 = r107 ^ r105;
            r0 = r99 >>> r4;
            r105 = r97[r0];
            r105 = r107 ^ r105;
            r105 = r105 ^ r39;
            r0 = r99 & r1;
            r109 = r108[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r107 = r106[r0];
            r109 = r109 ^ r107;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r107 = r100[r0];
            r109 = r109 ^ r107;
            r0 = r101 >>> r4;
            r107 = r97[r0];
            r107 = r109 ^ r107;
            r107 = r107 ^ r38;
            r0 = r101 & r1;
            r111 = r108[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r109 = r106[r0];
            r111 = r111 ^ r109;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r109 = r100[r0];
            r111 = r111 ^ r109;
            r0 = r110 >>> r4;
            r109 = r97[r0];
            r109 = r111 ^ r109;
            r109 = r109 ^ r37;
            r0 = r110 & r1;
            r110 = r108[r0];
            r0 = r101 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r101 = r110 ^ r101;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r99 = r101 ^ r99;
            r0 = r98 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r110 = r98 ^ r36;
            r0 = r105 & r1;
            r99 = r108[r0];
            r0 = r110 >>> r2;
            r0 = r0 & r1;
            r98 = r106[r0];
            r99 = r99 ^ r98;
            r0 = r109 >>> r3;
            r0 = r0 & r1;
            r98 = r100[r0];
            r99 = r99 ^ r98;
            r0 = r107 >>> r4;
            r98 = r97[r0];
            r98 = r99 ^ r98;
            r98 = r98 ^ r35;
            r0 = r107 & r1;
            r101 = r108[r0];
            r0 = r105 >>> r2;
            r0 = r0 & r1;
            r99 = r106[r0];
            r101 = r101 ^ r99;
            r0 = r110 >>> r3;
            r0 = r0 & r1;
            r99 = r100[r0];
            r101 = r101 ^ r99;
            r0 = r109 >>> r4;
            r99 = r97[r0];
            r99 = r101 ^ r99;
            r99 = r99 ^ r34;
            r0 = r109 & r1;
            r111 = r108[r0];
            r0 = r107 >>> r2;
            r0 = r0 & r1;
            r101 = r106[r0];
            r111 = r111 ^ r101;
            r0 = r105 >>> r3;
            r0 = r0 & r1;
            r101 = r100[r0];
            r111 = r111 ^ r101;
            r0 = r110 >>> r4;
            r101 = r97[r0];
            r101 = r111 ^ r101;
            r101 = r101 ^ r33;
            r0 = r110 & r1;
            r108 = r108[r0];
            r0 = r109 >>> r2;
            r0 = r0 & r1;
            r106 = r106[r0];
            r106 = r108 ^ r106;
            r0 = r107 >>> r3;
            r0 = r0 & r1;
            r100 = r100[r0];
            r100 = r106 ^ r100;
            r0 = r105 >>> r4;
            r97 = r97[r0];
            r97 = r100 ^ r97;
            r100 = r97 ^ r32;
            r97 = r19[9];
            r0 = r98 & r1;
            r105 = r97[r0];
            r0 = r100 >>> r2;
            r0 = r0 & r1;
            r106 = r97[r0];
            r0 = r106 << r2;
            r10 = r105 | r0;
            r0 = r101 >>> r3;
            r0 = r0 & r1;
            r105 = r97[r0];
            r0 = r105 << r3;
            r5 = r99 >>> r4;
            r105 = r97[r5];
            r5 = r105 << r4;
            r0 = r10 | r0;
            r0 = r0 | r5;
            r0 = r0 ^ r31;
            r0 = r0 ^ r104;
            r90[r12] = r0;
            r0 = r99 & r1;
            r104 = r97[r0];
            r0 = r98 >>> r2;
            r0 = r0 & r1;
            r105 = r97[r0];
            r0 = r105 << r2;
            r10 = r104 | r0;
            r0 = r100 >>> r3;
            r0 = r0 & r1;
            r104 = r97[r0];
            r0 = r104 << r3;
            r5 = r101 >>> r4;
            r104 = r97[r5];
            r5 = r104 << r4;
            r0 = r10 | r0;
            r0 = r0 | r5;
            r0 = r0 ^ r30;
            r0 = r0 ^ r103;
            r90[r7] = r0;
            r0 = r101 & r1;
            r103 = r97[r0];
            r0 = r99 >>> r2;
            r0 = r0 & r1;
            r104 = r97[r0];
            r0 = r104 << r2;
            r5 = r103 | r0;
            r0 = r98 >>> r3;
            r0 = r0 & r1;
            r103 = r97[r0];
            r0 = r103 << r3;
            r7 = r100 >>> r4;
            r103 = r97[r7];
            r7 = r103 << r4;
            r0 = r5 | r0;
            r0 = r0 | r7;
            r0 = r0 ^ r29;
            r0 = r0 ^ r102;
            r90[r9] = r0;
            r0 = r100 & r1;
            r100 = r97[r0];
            r0 = r101 >>> r2;
            r0 = r0 & r1;
            r101 = r97[r0];
            r0 = r101 << r2;
            r7 = r100 | r0;
            r0 = r99 >>> r3;
            r0 = r0 & r1;
            r99 = r97[r0];
            r0 = r99 << r3;
            r9 = r98 >>> r4;
            r97 = r97[r9];
            r9 = r97 << r4;
            r0 = r7 | r0;
            r0 = r0 | r9;
            r0 = r0 ^ r28;
            r0 = r0 ^ r96;
            r90[r11] = r0;
            r6 = r12 + r13;
            r27 = r95;
            r26 = r94;
            r25 = r93;
            r24 = r92;
            r20 = r27;
            r21 = r26;
            r22 = r25;
            r23 = r24;
            if (r6 < r89) { block = 579; continue; }
          case 3963:
            r19 = r19[22];
            r19[r8] = r23;
            r19[r14] = r22;
            r19[r15] = r21;
            r19[r16] = r20;
            r18 = void 0;
            return r18;
        }
      }
    }, env);
  }

  // F8563 · feedAeadLengths
  function make8563(env) {
    return H.capture(function feedAeadLengths(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r6 = arg1;
      r0 = 8;
      r7 = arg2;
      r2 = r7 * r0;
      r7 = arg3;
      r0 = r7 * r0;
      r7 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.floor;
      r1 = 4294967296.0;
      r3 = r2 / r1;
      r8 = Reflect.apply(r8, r9, [r3]);
      r3 = r8 | 0;
      r2 = r2 | 0;
      r8 = H.globalValue("Math");
      r7 = r8.floor;
      r1 = r0 / r1;
      r7 = Reflect.apply(r7, r8, [r1]);
      r1 = r7 | 0;
      r0 = r0 | 0;
      r7 = r5[0];
      r5 = r5[1];
      r5 = r5[1];
      r4 = void 0;
      r5 = Reflect.apply(r7, r4, [r5]);
      r5 = r5._ghashScratchWord;
      r7 = arg4;
      if (!(r7)) {
        r15 = void 0;
        r14 = r6;
        r13 = r3;
        r12 = r2;
        r11 = r1;
        r10 = r0;
        r7 = Reflect.apply(r5, r15, [r14, r13, r12, r11, r10]);
      } else {
        r15 = void 0;
        r14 = r6;
        r13 = r1;
        r12 = r0;
        r11 = r3;
        r10 = r2;
        r5 = Reflect.apply(r5, r15, [r14, r13, r12, r11, r10]);
      }
      return r4;
    }, env);
  }

  // F8564 · encryptBlock
  function make8564(env) {
    return H.capture(function encryptBlock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r7 = env;
      r12 = arg1;
      r3 = arg2;
      r6 = r7[0];
      r4 = r7[1];
      r5 = r4[0];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r8 = r5.abytes;
      r5 = "block";
      r0 = 16;
      r5 = Reflect.apply(r8, r1, [r3, r0, r5]);
      r5 = globalThis;
      r8 = H.globalValue("Uint32Array");
      r8 = r12 instanceof r8;
      if (!(r8)) {
        r10 = H.globalValue("ArrayBuffer");
        r9 = r10.isView;
        r9 = Reflect.apply(r9, r10, [r12]);
        if (r9) {
          r10 = r12.constructor;
          r11 = r10.name;
          r10 = "Uint32Array";
          r9 = r11 === r10;
        }
        r8 = r9;
      }
      if (!(r8)) {
        r9 = H.globalValue("Error");
        r8 = void 0;
        r17 = "_encryptBlock accepts result of expandKeyLE";
        r18 = r8;
        r5 = Reflect.construct(r9, [r17]);
        r5 = H.isObject(r5) ? r5 : r8;
        throw r5;
      }
      r5 = r4[0];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.u32;
      r5 = Reflect.apply(r5, r1, [r3]);
      r8 = r4[0];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.swap32IfBE;
      r8 = Reflect.apply(r8, r1, [r5]);
      r11 = r7[32];
      r16 = r5[0];
      r15 = r5[1];
      r14 = r5[2];
      r13 = r5[3];
      r18 = void 0;
      r17 = r12;
      r7 = Reflect.apply(r11, r18, [r17, r16, r15, r14, r13]);
      r10 = r7.s0;
      r9 = r7.s1;
      r8 = r7.s2;
      r7 = r7.s3;
      r0 = 0;
      r5[r0] = r10;
      r0 = 1;
      r5[r0] = r9;
      r0 = 2;
      r5[r0] = r8;
      r0 = 3;
      r5[r0] = r7;
      r4 = r4[0];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.swap32IfBE;
      r4 = Reflect.apply(r4, r1, [r5]);
      return r3;
    }, env);
  }

  // F8565 · decryptBlock
  function make8565(env) {
    return H.capture(function decryptBlock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r7 = env;
      r12 = arg1;
      r3 = arg2;
      r6 = r7[0];
      r4 = r7[1];
      r5 = r4[0];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r8 = r5.abytes;
      r5 = "block";
      r0 = 16;
      r5 = Reflect.apply(r8, r1, [r3, r0, r5]);
      r5 = globalThis;
      r8 = H.globalValue("Uint32Array");
      r8 = r12 instanceof r8;
      if (!(r8)) {
        r10 = H.globalValue("ArrayBuffer");
        r9 = r10.isView;
        r9 = Reflect.apply(r9, r10, [r12]);
        if (r9) {
          r10 = r12.constructor;
          r11 = r10.name;
          r10 = "Uint32Array";
          r9 = r11 === r10;
        }
        r8 = r9;
      }
      if (!(r8)) {
        r9 = H.globalValue("Error");
        r8 = void 0;
        r17 = "_decryptBlock accepts result of expandKeyLE";
        r18 = r8;
        r5 = Reflect.construct(r9, [r17]);
        r5 = H.isObject(r5) ? r5 : r8;
        throw r5;
      }
      r5 = r4[0];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.u32;
      r5 = Reflect.apply(r5, r1, [r3]);
      r8 = r4[0];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.swap32IfBE;
      r8 = Reflect.apply(r8, r1, [r5]);
      r11 = r7[33];
      r16 = r5[0];
      r15 = r5[1];
      r14 = r5[2];
      r13 = r5[3];
      r18 = void 0;
      r17 = r12;
      r7 = Reflect.apply(r11, r18, [r17, r16, r15, r14, r13]);
      r10 = r7.s0;
      r9 = r7.s1;
      r8 = r7.s2;
      r7 = r7.s3;
      r0 = 0;
      r5[r0] = r10;
      r0 = 1;
      r5[r0] = r9;
      r0 = 2;
      r5[r0] = r8;
      r0 = 3;
      r5[r0] = r7;
      r4 = r4[0];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.swap32IfBE;
      r4 = Reflect.apply(r4, r1, [r5]);
      return r3;
    }, env);
  }

  // F8566 · dbl
  function make8566(env) {
    return H.capture(function dbl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = 15;
            r7 = 0;
            r5 = 128;
            r6 = 7;
            r4 = 1;
            r0 = r8;
            r1 = 0;
          case 22:
            r10 = r9[r0];
            r2 = r10 & r5;
            r2 = r2 >>> r6;
            r10 = r9[r0];
            r3 = r10 << r4;
            r3 = r3 | r1;
            r9[r0] = r3;
            r0 = r0 - r4;
            r1 = r2;
            if (r7 <= r0) { block = 22; continue; }
            r10 = r9[15];
            r1 = 135;
            r2 = -r2;
            r2 = r1 & r2;
            r2 = r10 ^ r2;
            r9[r8] = r2;
            return r9;
        }
      }
    }, env);
  }

  // F8567 · xorBlock
  function make8567(env) {
    return H.capture(function xorBlock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r6 = arg2;
            r7 = r4.length;
            r5 = r6.length;
            if (!(r7 === r5)) { block = 68; continue; }
            r5 = r4.length;
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 66; continue; }
          case 37:
            r7 = r4[r0];
            r5 = r6[r0];
            r5 = r7 ^ r5;
            r4[r0] = r5;
            r0 = r0 + r1;
            r5 = r4.length;
            if (r0 < r5) { block = 37; continue; }
          case 66:
            return r4;
          case 68:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r8 = "xorBlock: blocks must have same length";
            r9 = r5;
            r4 = Reflect.construct(r6, [r8]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F8568 · xorend
  function make8568(env) {
    return H.capture(function xorend(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r8 = arg2;
            r7 = r8.length;
            r6 = r5.length;
            if (r7 > r6) { block = 90; continue; }
            r7 = r5.length;
            r6 = r8.length;
            r7 = r7 - r6;
            r6 = r8.length;
            r0 = 0;
            r4 = r0 < r6;
            r2 = 1;
            if (!r4) { block = 88; continue; }
          case 51:
            r3 = r7 + r0;
            r1 = r7 + r0;
            r9 = r5[r1];
            r6 = r8[r0];
            r6 = r9 ^ r6;
            r5[r3] = r6;
            r0 = r0 + r2;
            r6 = r8.length;
            if (r0 < r6) { block = 51; continue; }
          case 88:
            return r5;
          case 90:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r10 = "xorend: expected len(B) <= len(A)";
            r11 = r6;
            r5 = Reflect.construct(r7, [r10]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F8569 · cmacOne
  function make8569(env) {
    return H.capture(function cmacOne(arg1, arg2) {
      const value = env[53];
      const value2 = Reflect.construct(value, [arg2]);
      const get_update = value2.update;
      const value3 = Reflect.apply(get_update, value2, [arg1]);
      const get_digest = value3.digest;
      return Reflect.apply(get_digest, value3, []);
    }, env);
  }

  // F8570 · s2v
  function make8570(env) {
    return H.capture(function s2v(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = arg1;
            r17 = [16, 24, 32];
            r16 = r17.includes;
            r14 = r15.length;
            r14 = Reflect.apply(r16, r17, [r14]);
            if (r14) { block = 71; continue; }
            r14 = globalThis;
            r17 = H.globalValue("Error");
            r16 = r15.length;
            r14 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r27 = r14 + r16;
            r16 = void 0;
            r28 = r16;
            r14 = Reflect.construct(r17, [r27]);
            r14 = H.isObject(r14) ? r14 : r16;
            throw r14;
          case 71:
            r16 = arg2;
            r18 = r16.length;
            r3 = 127;
            if (r18 > r3) { block = 906; continue; }
            r14 = env;
            r6 = 0;
            if (r18 === r6) { block = 862; continue; }
            r17 = r14[54];
            r21 = r14[4];
            r19 = r14[53];
            r20 = void 0;
            r12 = void 0;
            r28 = void 0;
            r27 = r15;
            r20 = Reflect.construct(r19, [r27]);
            r19 = r20.update;
            r20 = Reflect.apply(r19, r20, [r21]);
            r19 = r20.digest;
            r20 = Reflect.apply(r19, r20, []);
            r3 = 1;
            r5 = r18 - r3;
            r11 = 135;
            r10 = 15;
            r7 = 128;
            r8 = 7;
            r9 = 0;
            if (!(r6 < r5)) { block = 395; continue; }
          case 177:
            r5 = r9;
            r1 = r10;
            r2 = 0;
          case 185:
            r19 = r20[r1];
            r0 = r19 & r7;
            r0 = r0 >>> r8;
            r19 = r20[r1];
            r4 = r19 << r3;
            r4 = r4 | r2;
            r20[r1] = r4;
            r1 = r1 - r3;
            r2 = r0;
            if (r6 <= r1) { block = 185; continue; }
            r19 = r20[15];
            r0 = -r0;
            r0 = r11 & r0;
            r0 = r19 ^ r0;
            r20[r10] = r0;
            r19 = r14[54];
            r23 = r16[r5];
            r21 = r14[53];
            r22 = void 0;
            r28 = void 0;
            r27 = r15;
            r22 = Reflect.construct(r21, [r27]);
            r21 = r22.update;
            r22 = Reflect.apply(r21, r22, [r23]);
            r21 = r22.digest;
            r22 = Reflect.apply(r21, r22, []);
            r23 = r20.length;
            r21 = r22.length;
            if (!(r23 === r21)) { block = 831; continue; }
            r21 = r20.length;
            r13 = r6 < r21;
            r0 = 0;
            if (!r13) { block = 349; continue; }
          case 320:
            r23 = r20[r0];
            r21 = r22[r0];
            r21 = r23 ^ r21;
            r20[r0] = r21;
            r0 = r0 + r3;
            r21 = r20.length;
            if (r0 < r21) { block = 320; continue; }
          case 349:
            r23 = r14[0];
            r21 = r14[1];
            r21 = r21[0];
            r21 = Reflect.apply(r23, r12, [r21]);
            r21 = r21.clean;
            r21 = Reflect.apply(r21, r12, [r22]);
            r9 = r5 + r3;
            r5 = r18 - r3;
            r17 = r19;
            if (r9 < r5) { block = 177; continue; }
          case 395:
            r5 = r18 - r3;
            r24 = r16[r5];
            r21 = r14[0];
            r18 = r14[1];
            r16 = r18[0];
            r16 = Reflect.apply(r21, r12, [r16]);
            r16 = r16.abytes;
            r16 = Reflect.apply(r16, r12, [r24]);
            r16 = r24.byteLength;
            r13 = r14[2];
            if (r16 >= r13) { block = 670; continue; }
            r16 = globalThis;
            r19 = H.globalValue("Uint8Array");
            r22 = void 0;
            r28 = r22;
            r27 = r13;
            r19 = Reflect.construct(r19, [r27]);
            r22 = H.isObject(r19) ? r19 : r22;
            r19 = r22.set;
            r19 = Reflect.apply(r19, r22, [r24]);
            r19 = r24.length;
            r22[r19] = r7;
            r0 = r10;
            r9 = 0;
          case 498:
            r19 = r20[r0];
            r5 = r19 & r7;
            r5 = r5 >>> r8;
            r19 = r20[r0];
            r2 = r19 << r3;
            r2 = r2 | r9;
            r20[r0] = r2;
            r0 = r0 - r3;
            r9 = r5;
            if (r6 <= r0) { block = 498; continue; }
            r19 = r20[15];
            r5 = -r5;
            r5 = r11 & r5;
            r5 = r19 ^ r5;
            r20[r10] = r5;
            r23 = r20.length;
            r19 = r22.length;
            if (!(r23 === r19)) { block = 641; continue; }
            r19 = r20.length;
            r13 = r6 < r19;
            r5 = 0;
            if (!r13) { block = 613; continue; }
          case 584:
            r23 = r20[r5];
            r19 = r22[r5];
            r19 = r23 ^ r19;
            r20[r5] = r19;
            r5 = r5 + r3;
            r19 = r20.length;
            if (r5 < r19) { block = 584; continue; }
          case 613:
            r19 = r18[0];
            r19 = Reflect.apply(r21, r12, [r19]);
            r19 = r19.clean;
            r19 = Reflect.apply(r19, r12, [r22]);
            r19 = r20;
            block = 773; continue;
          case 641:
            r23 = H.globalValue("Error");
            r22 = void 0;
            r27 = "xorBlock: blocks must have same length";
            r28 = r22;
            r16 = Reflect.construct(r23, [r27]);
            r16 = H.isObject(r16) ? r16 : r22;
            throw r16;
          case 670:
            r16 = globalThis;
            r23 = H.globalValue("Uint8Array");
            r22 = r23.from;
            r24 = Reflect.apply(r22, r23, [r24]);
            r23 = r20.length;
            r22 = r24.length;
            if (r23 > r22) { block = 802; continue; }
            r23 = r24.length;
            r22 = r20.length;
            r23 = r23 - r22;
            r22 = r20.length;
            r13 = r6 < r22;
            r6 = 0;
            r19 = r24;
            if (!r13) { block = 773; continue; }
          case 733:
            r5 = r23 + r6;
            r10 = r23 + r6;
            r25 = r24[r10];
            r22 = r20[r6];
            r22 = r25 ^ r22;
            r24[r5] = r22;
            r6 = r6 + r3;
            r22 = r20.length;
            r19 = r24;
            if (r6 < r22) { block = 733; continue; }
          case 773:
            r17 = Reflect.apply(r17, r12, [r19, r15]);
            r18 = r18[0];
            r18 = Reflect.apply(r21, r12, [r18]);
            r18 = r18.clean;
            r18 = Reflect.apply(r18, r12, [r20, r19]);
            return r17;
          case 802:
            r18 = H.globalValue("Error");
            r17 = void 0;
            r27 = "xorend: expected len(B) <= len(A)";
            r28 = r17;
            r16 = Reflect.construct(r18, [r27]);
            r16 = H.isObject(r16) ? r16 : r17;
            throw r16;
          case 831:
            r16 = globalThis;
            r18 = H.globalValue("Error");
            r17 = void 0;
            r27 = "xorBlock: blocks must have same length";
            r28 = r17;
            r16 = Reflect.construct(r18, [r27]);
            r16 = H.isObject(r16) ? r16 : r17;
            throw r16;
          case 862:
            r16 = r14[5];
            r14 = r14[53];
            r17 = void 0;
            r28 = void 0;
            r27 = r15;
            r15 = Reflect.construct(r14, [r27]);
            r14 = r15.update;
            r15 = Reflect.apply(r14, r15, [r16]);
            r14 = r15.digest;
            r14 = Reflect.apply(r14, r15, []);
            return r14;
          case 906:
            r14 = globalThis;
            r16 = H.globalValue("Error");
            r15 = void 0;
            r27 = "s2v: expected <= 127 inputs";
            r28 = r15;
            r14 = Reflect.construct(r16, [r27]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
        }
      }
    }, env);
  }

  // F8571 · incBytes
  function make8571(env) {
    return H.capture(function incBytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = arg2;
            r11 = arguments[2];
            r8 = void 0;
            if (!(r11 === r8)) { block = 15; continue; }
            r11 = 1;
          case 15:
            r10 = globalThis;
            r13 = H.globalValue("Number");
            r12 = r13.isSafeInteger;
            r12 = Reflect.apply(r12, r13, [r11]);
            if (!r12) { block = 193; continue; }
            r2 = 0;
            if (r11 < r2) { block = 193; continue; }
            r4 = 4294967040.0;
            if (r11 > r4) { block = 193; continue; }
            r12 = env;
            r14 = arg1;
            r13 = r12[0];
            r12 = r12[1];
            r12 = r12[0];
            r12 = Reflect.apply(r13, r8, [r12]);
            r12 = r12.abytes;
            r12 = Reflect.apply(r12, r8, [r14]);
            r12 = r14.length;
            r9 = r2 < r12;
            r5 = 255;
            r6 = 8;
            r4 = 1;
            r2 = 0;
            r13 = r11;
            if (!r9) { block = 191; continue; }
          case 126:
            r3 = r2;
            r12 = r13;
            r1 = r3;
            if (r15) { block = 151; continue; }
            r16 = r14.length;
            r0 = r16 - r4;
            r1 = r0 - r3;
          case 151:
            r16 = r14[r1];
            r0 = r16 & r5;
            r12 = r12 + r0;
            r0 = r12 | 0;
            r7 = r0 & r5;
            r14[r1] = r7;
            r13 = r0 >>> r6;
            r2 = r3 + r4;
            r12 = r14.length;
            if (r2 < r12) { block = 126; continue; }
          case 191:
            return r8;
          case 193:
            r12 = H.globalValue("Error");
            r10 = "incBytes: wrong carry ";
            r17 = r10 + r11;
            r11 = void 0;
            r18 = r11;
            r10 = Reflect.construct(r12, [r17]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
        }
      }
    }, env);
  }

  // F8572 · rotr32_8
  function make8572(env) {
    return H.capture(function rotr32_8(arg1) {
    }, env);
  }

  // F8573 · rotl32_8
  function make8573(env) {
    return H.capture(function rotl32_8(arg1) {
    }, env);
  }

  // F8574 · genEncT
  function make8574(env) {
    return H.capture(function genEncT(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = env;
            r21 = arg1;
            r20 = globalThis;
            r20 = H.globalValue("Int32Array");
            r23 = void 0;
            r18 = 256;
            r26 = r23;
            r25 = r18;
            r20 = Reflect.construct(r20, [r25]);
            r20 = H.isObject(r20) ? r20 : r23;
            r13 = 0;
            r5 = 1;
            r10 = 24;
            r11 = 8;
            r15 = 16;
            r16 = 2;
            r8 = 7;
            r17 = 3;
            r12 = 0;
          case 63:
            r23 = r22[8];
            r23 = r23[r12];
            r14 = r12;
            r2 = 0;
            r0 = r17;
            r24 = r23;
          case 82:
            r3 = r0 & r5;
            r3 = -r3;
            r3 = r24 & r3;
            r3 = r2 ^ r3;
            r1 = r24 << r5;
            r19 = r22[6];
            r4 = r24 >> r8;
            r4 = -r4;
            r4 = r19 & r4;
            r24 = r1 ^ r4;
            r0 = r0 >> r5;
            r2 = r3;
            if (r13 < r0) { block = 82; continue; }
            r4 = r23 << r15;
            r2 = r23 << r11;
            r6 = 0;
            r1 = r16;
          case 144:
            r0 = r1 & r5;
            r0 = -r0;
            r0 = r23 & r0;
            r0 = r6 ^ r0;
            r9 = r23 << r5;
            r19 = r22[6];
            r7 = r23 >> r8;
            r7 = -r7;
            r7 = r19 & r7;
            r23 = r9 ^ r7;
            r1 = r1 >> r5;
            r6 = r0;
            if (r13 < r1) { block = 144; continue; }
            r3 = r3 << r10;
            r3 = r3 | r4;
            r3 = r3 | r2;
            r0 = r3 | r0;
            r19 = r13 < r21;
            r2 = 0;
            r3 = r0;
            if (!r19) { block = 272; continue; }
          case 221:
            r23 = r22[11];
            r4 = r2;
            r1 = r0;
            if (typeof r23 === "function") { block = 249; continue; }
            r25 = "Trying to call a non-function";
            r23 = H.invalid(r25);
          case 249:
            r6 = r1 >>> r10;
            r1 = r1 << r11;
            r0 = r1 | r6;
            r2 = r4 + r5;
            r3 = r0;
            if (r2 < r21) { block = 221; continue; }
          case 272:
            r20[r14] = r3;
            r12 = r14 + r5;
            if (r12 < r18) { block = 63; continue; }
            return r20;
        }
      }
    }, env);
  }

  // F8575 · genDecT
  function make8575(env) {
    return H.capture(function genDecT(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = env;
            r23 = arg1;
            r22 = globalThis;
            r22 = H.globalValue("Int32Array");
            r25 = void 0;
            r20 = 256;
            r28 = r25;
            r27 = r20;
            r22 = Reflect.construct(r22, [r27]);
            r22 = H.isObject(r22) ? r22 : r25;
            r12 = 0;
            r5 = 1;
            r10 = 24;
            r15 = 16;
            r11 = 8;
            r16 = 14;
            r8 = 7;
            r17 = 9;
            r18 = 13;
            r19 = 11;
            r13 = 0;
          case 69:
            r25 = r24[9];
            r25 = r25[r13];
            r14 = r13;
            r0 = 0;
            r3 = r19;
            r26 = r25;
          case 88:
            r1 = r3 & r5;
            r1 = -r1;
            r1 = r26 & r1;
            r7 = r0 ^ r1;
            r2 = r26 << r5;
            r21 = r24[6];
            r1 = r26 >> r8;
            r1 = -r1;
            r1 = r21 & r1;
            r26 = r2 ^ r1;
            r3 = r3 >> r5;
            r0 = r7;
            if (r12 < r3) { block = 88; continue; }
            r0 = 0;
            r3 = r18;
            r26 = r25;
          case 145:
            r1 = r3 & r5;
            r1 = -r1;
            r1 = r26 & r1;
            r1 = r0 ^ r1;
            r4 = r26 << r5;
            r21 = r24[6];
            r2 = r26 >> r8;
            r2 = -r2;
            r2 = r21 & r2;
            r26 = r4 ^ r2;
            r3 = r3 >> r5;
            r0 = r1;
            if (r12 < r3) { block = 145; continue; }
            r2 = 0;
            r0 = r17;
            r26 = r25;
          case 202:
            r3 = r0 & r5;
            r3 = -r3;
            r3 = r26 & r3;
            r3 = r2 ^ r3;
            r6 = r26 << r5;
            r21 = r24[6];
            r4 = r26 >> r8;
            r4 = -r4;
            r4 = r21 & r4;
            r26 = r6 ^ r4;
            r0 = r0 >> r5;
            r2 = r3;
            if (r12 < r0) { block = 202; continue; }
            r4 = 0;
            r2 = r16;
          case 256:
            r0 = r2 & r5;
            r0 = -r0;
            r0 = r25 & r0;
            r0 = r4 ^ r0;
            r9 = r25 << r5;
            r21 = r24[6];
            r6 = r25 >> r8;
            r6 = -r6;
            r6 = r21 & r6;
            r25 = r9 ^ r6;
            r2 = r2 >> r5;
            r4 = r0;
            if (r12 < r2) { block = 256; continue; }
            r7 = r7 << r10;
            r1 = r1 << r15;
            r1 = r7 | r1;
            r3 = r3 << r11;
            r3 = r1 | r3;
            r0 = r3 | r0;
            r21 = r12 < r23;
            r1 = 0;
            r3 = r0;
            if (!r21) { block = 392; continue; }
          case 341:
            r25 = r24[11];
            r7 = r1;
            r2 = r0;
            if (typeof r25 === "function") { block = 369; continue; }
            r27 = "Trying to call a non-function";
            r25 = H.invalid(r27);
          case 369:
            r4 = r2 >>> r10;
            r2 = r2 << r11;
            r0 = r2 | r4;
            r1 = r7 + r5;
            r3 = r0;
            if (r1 < r23) { block = 341; continue; }
          case 392:
            r22[r14] = r3;
            r13 = r14 + r5;
            if (r13 < r20) { block = 69; continue; }
            return r22;
        }
      }
    }, env);
  }

  // F8576 · le32
  function make8576(env) {
    return H.capture(function le32(arg1, arg2) {
      const value = arg1[arg2];
      const value2 = arg2 + 1;
      const value3 = arg1[value2];
      const value4 = value3 << 8;
      const value5 = value | value4;
      const value6 = arg2 + 2;
      const value7 = arg1[value6];
      const value8 = value7 << 16;
      const value9 = arg2 + 3;
      const value10 = arg1[value9];
      const value11 = value10 << 24;
      const value12 = value5 | value8;
      return value12 | value11;
    }, env);
  }

  // F8577 · putLE32
  function make8577(env) {
    return H.capture(function putLE32(arg1, arg2, arg3) {
      arg1[arg2] = arg3;
      const value = arg2 + 1;
      const value2 = arg3 >>> 8;
      arg1[value] = value2;
      const value3 = arg2 + 2;
      const value4 = arg3 >>> 16;
      arg1[value3] = value4;
      const value5 = arg2 + 3;
      const value6 = arg3 >>> 24;
      arg1[value5] = value6;
      return void 0;
    }, env);
  }

  // F8578 · subWord
  function make8578(env) {
    return H.capture(function subWord(arg1) {
    }, env);
  }

  // F8579 · aesctr
  function make8579(env) {
    return H.capture(function aesctr(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = {encrypt: null, decrypt: null};
      value.encrypt = make21373(scope);
      value.decrypt = make21374(scope);
      return value;
    }, env);
  }

  // F8580 · aesecb
  function make8580(env) {
    return H.capture(function aesecb(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r7 = arguments[1];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = {};
      }
      r2 = env;
      r3[1] = r0;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[0];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.checkOpts;
      r5 = {disablePadding: false};
      r5 = Reflect.apply(r6, r0, [r5, r7]);
      r5 = r5.disablePadding;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.abool;
      r2 = "disablePadding";
      r2 = Reflect.apply(r4, r0, [r5, r2]);
      r0 = !r2;
      r3[1] = r0;
      r2 = {encrypt: null, decrypt: null};
      r4 = make21375(r3);
      r2.encrypt = r4;
      r3 = make21376(r3);
      r2.decrypt = r3;
      return r2;
    }, env);
  }

  // F8581 · aescbc
  function make8581(env) {
    return H.capture(function aescbc(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r2 = arg2;
      r3[1] = r2;
      r7 = arguments[2];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = {};
      }
      r2 = env;
      r3[2] = r0;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[0];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.checkOpts;
      r5 = {disablePadding: false};
      r5 = Reflect.apply(r6, r0, [r5, r7]);
      r5 = r5.disablePadding;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.abool;
      r2 = "disablePadding";
      r2 = Reflect.apply(r4, r0, [r5, r2]);
      r0 = !r2;
      r3[2] = r0;
      r2 = {encrypt: null, decrypt: null};
      r4 = make21377(r3);
      r2.encrypt = r4;
      r3 = make21378(r3);
      r2.decrypt = r3;
      return r2;
    }, env);
  }

  // F8582 · aescfb
  function make8582(env) {
    return H.capture(function aescfb(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = make21379(scope);
      const value = {encrypt: null, decrypt: null};
      value.encrypt = make21380(scope);
      value.decrypt = make21381(scope);
      return value;
    }, env);
  }

  // F8583 · aesgcm
  function make8583(env) {
    return H.capture(function aesgcm(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = H.scope(env);
      r3 = arg1;
      r4[0] = r3;
      r3 = arg2;
      r4[1] = r3;
      r6 = arg3;
      r4[2] = r6;
      r9 = 3;
      r6 = H.rest(arguments, r9);
      r1 = void 0;
      r4[3] = r1;
      r4[4] = r1;
      r7 = make21382(r4);
      r4[5] = r7;
      r7 = r5[0];
      r5 = r5[1];
      r5 = r5[0];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r5._checkExtraAAD;
      r2 = true;
      r5 = Reflect.apply(r5, r1, [r6, r2]);
      r5 = r3.length;
      r0 = 8;
      if (!(r5 < r0)) {
        r0 = 16;
        r4[3] = r0;
        r3 = r3.length;
        r0 = 12;
        r2 = r3 === r0;
        r4[4] = r2;
        r3 = {encrypt: null, decrypt: null};
        r5 = make21383(r4);
        r3.encrypt = r5;
        r4 = make21384(r4);
        r3.decrypt = r4;
        return r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r9 = "aes/gcm: invalid nonce length";
      r10 = r4;
      r3 = Reflect.construct(r5, [r9]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8584 · limit
  function make8584(env) {
    return H.capture(function limit(arg1, arg2, arg3) {
    }, env);
  }

  // F8585 · aessiv
  function make8585(env) {
    return H.capture(function aessiv(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r14 = H.scope(env);
            r11 = arg1;
            r14[0] = r11;
            r13 = arg3;
            r14[1] = r13;
            r21 = 3;
            r17 = H.rest(arguments, r21);
            r8 = void 0;
            r14[2] = r8;
            r14[3] = r8;
            r14[4] = r8;
            r14[5] = r8;
            r14[6] = r8;
            r14[7] = r8;
            r10 = make21386(r14);
            r14[8] = r10;
            r10 = make21387(r14);
            r14[9] = r10;
            r12 = r15[0];
            r10 = r15[1];
            r16 = r10[0];
            r16 = Reflect.apply(r12, r8, [r16]);
            r16 = r16._checkExtraAAD;
            r9 = true;
            r16 = Reflect.apply(r16, r8, [r17, r9]);
            r2 = 16;
            r14[2] = r2;
            r16 = r15[45];
            if (typeof r16 === "function") { block = 131; continue; }
            r21 = "Trying to call a non-function";
            r17 = H.invalid(r21);
          case 131:
            if (typeof r16 === "function") { block = 149; continue; }
            r21 = "Trying to call a non-function";
            r17 = H.invalid(r21);
          case 149:
            r17 = H.scope(null);
            r18 = "plaintext";
            r17[0] = r18;
            r7 = 0;
            r17[1] = r7;
            r4 = 68719476736.0;
            r17[2] = r4;
            r17 = make21385(r17);
            r14[3] = r17;
            if (typeof r16 === "function") { block = 210; continue; }
            r21 = "Trying to call a non-function";
            r17 = H.invalid(r21);
          case 210:
            if (typeof r16 === "function") { block = 228; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 228:
            r16 = H.scope(null);
            r17 = "ciphertext";
            r16[0] = r17;
            r16[1] = r2;
            r1 = 68719476752.0;
            r16[2] = r1;
            r16 = make21385(r16);
            r14[4] = r16;
            r10 = r10[0];
            r10 = Reflect.apply(r12, r8, [r10]);
            r12 = r10.abytes;
            r10 = "aes key";
            r10 = Reflect.apply(r12, r8, [r11, r8, r10]);
            r16 = [16, 24, 32];
            r12 = r16.includes;
            r10 = r11.length;
            r12 = Reflect.apply(r12, r16, [r10]);
            r10 = globalThis;
            if (r12) { block = 367; continue; }
            r16 = H.globalValue("Error");
            r12 = r11.length;
            r11 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r21 = r11 + r12;
            r12 = void 0;
            r22 = r12;
            r11 = Reflect.construct(r16, [r21]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 367:
            r12 = arg2;
            r11 = r12.length;
            r17 = H.globalValue("Number");
            r16 = r17.isSafeInteger;
            r16 = Reflect.apply(r16, r17, [r11]);
            if (!r16) { block = 761; continue; }
            r1 = 12;
            if (r1 > r11) { block = 761; continue; }
            if (r11 > r1) { block = 761; continue; }
            if (r13 === r8) { block = 461; continue; }
            r13 = r13.length;
            r17 = H.globalValue("Number");
            r16 = r17.isSafeInteger;
            r16 = Reflect.apply(r16, r17, [r13]);
            if (!r16) { block = 683; continue; }
            if (r7 > r13) { block = 683; continue; }
            if (r13 > r4) { block = 683; continue; }
          case 461:
            r15 = r15[26];
            if (typeof r15 === "function") { block = 483; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 483:
            r16 = r12[0];
            r17 = r12[1];
            r3 = 8;
            r1 = r17 << r3;
            r5 = r16 | r1;
            r16 = r12[2];
            r0 = r16 << r2;
            r16 = r12[3];
            r1 = 24;
            r6 = r16 << r1;
            r0 = r5 | r0;
            r0 = r0 | r6;
            r14[5] = r0;
            if (typeof r15 === "function") { block = 551; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 551:
            r16 = r12[4];
            r17 = r12[5];
            r0 = r17 << r3;
            r5 = r16 | r0;
            r16 = r12[6];
            r0 = r16 << r2;
            r16 = r12[7];
            r6 = r16 << r1;
            r0 = r5 | r0;
            r0 = r0 | r6;
            r14[6] = r0;
            if (typeof r15 === "function") { block = 613; continue; }
            r21 = "Trying to call a non-function";
            r15 = H.invalid(r21);
          case 613:
            r15 = r12[8];
            r16 = r12[9];
            r3 = r16 << r3;
            r3 = r15 | r3;
            r15 = r12[10];
            r2 = r15 << r2;
            r12 = r12[11];
            r1 = r12 << r1;
            r2 = r3 | r2;
            r2 = r2 | r1;
            r14[7] = r2;
            r12 = {encrypt: null, decrypt: null};
            r15 = make21388(r14);
            r12.encrypt = r15;
            r14 = make21389(r14);
            r12.decrypt = r14;
            return r12;
          case 683:
            r14 = H.globalValue("Error");
            r12 = H.globalValue("HermesInternal");
            r17 = r12.concat;
            r16 = "], got ";
            r15 = "AAD: expected value in range ";
            r18 = "..";
            r12 = "[";
            r12 = r12 + r7;
            r12 = r12 + r18;
            r12 = r12 + r4;
            r12 = Reflect.apply(r17, r15, [r12, r16]);
            r21 = r12 + r13;
            r13 = void 0;
            r22 = r13;
            r12 = Reflect.construct(r14, [r21]);
            r12 = H.isObject(r12) ? r12 : r13;
            throw r12;
          case 761:
            r12 = H.globalValue("Error");
            r10 = H.globalValue("HermesInternal");
            r15 = r10.concat;
            r14 = "], got ";
            r13 = "nonce: expected value in range ";
            r4 = 12;
            r16 = "..";
            r10 = "[";
            r10 = r10 + r4;
            r10 = r10 + r16;
            r10 = r10 + r4;
            r10 = Reflect.apply(r15, r13, [r10, r14]);
            r21 = r10 + r11;
            r11 = void 0;
            r22 = r11;
            r10 = Reflect.construct(r12, [r21]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
        }
      }
    }, env);
  }

  // F8586 · encrypt
  function make8586(env) {
    return H.capture(function encrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg2;
            r14 = r16.length;
            r2 = 4294967296.0;
            if (r14 >= r2) { block = 498; continue; }
            r14 = env;
            r20 = arg1;
            r19 = r14[0];
            r17 = r14[1];
            r15 = r17[0];
            r12 = void 0;
            r15 = Reflect.apply(r19, r12, [r15]);
            r18 = r15.abytes;
            r15 = "aes key";
            r15 = Reflect.apply(r18, r12, [r20, r12, r15]);
            r21 = [16, 24, 32];
            r18 = r21.includes;
            r15 = r20.length;
            r18 = Reflect.apply(r18, r21, [r15]);
            r15 = globalThis;
            if (r18) { block = 137; continue; }
            r22 = H.globalValue("Error");
            r21 = r20.length;
            r18 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r34 = r18 + r21;
            r21 = void 0;
            r35 = r21;
            r18 = Reflect.construct(r22, [r34]);
            r18 = H.isObject(r18) ? r18 : r21;
            throw r18;
          case 137:
            r21 = H.globalValue("Uint32Array");
            r15 = r20.length;
            r2 = 28;
            r34 = r15 + r2;
            r18 = void 0;
            r35 = r18;
            r15 = Reflect.construct(r21, [r34]);
            r15 = H.isObject(r15) ? r15 : r18;
            r18 = r14[29];
            r18 = Reflect.apply(r18, r12, [r20, r15]);
            r18 = r16.length;
            r2 = 16;
            if (r18 === r2) { block = 474; continue; }
            r18 = r17[0];
            r18 = Reflect.apply(r19, r12, [r18]);
            r18 = r18.u32;
            r18 = Reflect.apply(r18, r12, [r16]);
            r17 = r17[0];
            r17 = Reflect.apply(r19, r12, [r17]);
            r17 = r17.swap32IfBE;
            r17 = Reflect.apply(r17, r12, [r18]);
            r21 = r18[0];
            r20 = r18[1];
            r2 = 1;
            r9 = 0;
            r10 = 6;
            r5 = 2;
            r6 = r2;
            r7 = 0;
          case 259:
            r17 = r18.length;
            r13 = r5 < r17;
            r0 = r6;
            r8 = r7;
            r24 = r20;
            r23 = r21;
            r1 = r5;
            r4 = r0;
            r17 = r24;
            r19 = r23;
            if (!r13) { block = 416; continue; }
          case 295:
            r26 = r14[32];
            r31 = r18[r1];
            r3 = r1 + r2;
            r30 = r18[r3];
            r35 = void 0;
            r34 = r15;
            r33 = r23;
            r32 = r24;
            r22 = Reflect.apply(r26, r35, [r34, r33, r32, r31, r30]);
            r23 = r22.s0;
            r28 = r22.s1;
            r27 = r22.s2;
            r22 = r22.s3;
            r29 = r14[0];
            r26 = r14[1];
            r26 = r26[0];
            r26 = Reflect.apply(r29, r12, [r26]);
            r26 = r26.byteSwap;
            r26 = Reflect.apply(r26, r12, [r0]);
            r24 = r28 ^ r26;
            r18[r1] = r27;
            r18[r3] = r22;
            r1 = r1 + r5;
            r0 = r0 + r2;
            r22 = r18.length;
            r4 = r0;
            r17 = r24;
            r19 = r23;
            if (r1 < r22) { block = 295; continue; }
          case 416:
            r7 = r8 + r2;
            r6 = r4;
            r20 = r17;
            r21 = r19;
            if (r7 < r10) { block = 259; continue; }
            r18[r9] = r19;
            r18[r2] = r17;
            r19 = r14[0];
            r17 = r14[1];
            r17 = r17[0];
            r17 = Reflect.apply(r19, r12, [r17]);
            r17 = r17.swap32IfBE;
            r17 = Reflect.apply(r17, r12, [r18]);
            block = 484; continue;
          case 474:
            r14 = r14[46];
            r14 = Reflect.apply(r14, r12, [r15, r16]);
          case 484:
            r14 = r15.fill;
            r2 = 0;
            r14 = Reflect.apply(r14, r15, [r2]);
            return r12;
          case 498:
            r14 = globalThis;
            r16 = H.globalValue("Error");
            r15 = void 0;
            r34 = "plaintext should be less than 4gb";
            r35 = r15;
            r14 = Reflect.construct(r16, [r34]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
        }
      }
    }, env);
  }

  // F8587 · decrypt
  function make8587(env) {
    return H.capture(function decrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg2;
            r14 = r16.length;
            r2 = 8;
            r6 = r14 - r2;
            r10 = 4294967296.0;
            if (r10 <= r6) { block = 499; continue; }
            r14 = env;
            r20 = arg1;
            r19 = r14[0];
            r17 = r14[1];
            r15 = r17[0];
            r13 = void 0;
            r15 = Reflect.apply(r19, r13, [r15]);
            r18 = r15.abytes;
            r15 = "aes key";
            r15 = Reflect.apply(r18, r13, [r20, r13, r15]);
            r21 = [16, 24, 32];
            r18 = r21.includes;
            r15 = r20.length;
            r18 = Reflect.apply(r18, r21, [r15]);
            r15 = globalThis;
            if (r18) { block = 144; continue; }
            r22 = H.globalValue("Error");
            r21 = r20.length;
            r18 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r32 = r18 + r21;
            r21 = void 0;
            r33 = r21;
            r18 = Reflect.construct(r22, [r32]);
            r18 = H.isObject(r18) ? r18 : r21;
            throw r18;
          case 144:
            r21 = H.globalValue("Uint32Array");
            r15 = r20.length;
            r10 = 28;
            r32 = r15 + r10;
            r18 = void 0;
            r33 = r18;
            r15 = Reflect.construct(r21, [r32]);
            r15 = H.isObject(r15) ? r15 : r18;
            r18 = r14[30];
            r18 = Reflect.apply(r18, r13, [r20, r15]);
            r18 = r16.length;
            r10 = r18 / r2;
            r2 = 1;
            r6 = r10 - r2;
            if (r6 === r2) { block = 475; continue; }
            r18 = r17[0];
            r18 = Reflect.apply(r19, r13, [r18]);
            r18 = r18.u32;
            r18 = Reflect.apply(r18, r13, [r16]);
            r17 = r17[0];
            r17 = Reflect.apply(r19, r13, [r17]);
            r17 = r17.swap32IfBE;
            r17 = Reflect.apply(r17, r13, [r18]);
            r21 = r18[0];
            r20 = r18[1];
            r11 = 6;
            r7 = r6 * r11;
            r10 = 0;
            r5 = 2;
            r9 = r6 * r5;
            r6 = 0;
          case 276:
            r0 = r7;
            r8 = r6;
            r23 = r20;
            r22 = r21;
            r4 = r0;
            r17 = r23;
            r19 = r22;
            r1 = r9;
            if (!(r2 <= r1)) { block = 417; continue; }
          case 304:
            r25 = r14[0];
            r24 = r14[1];
            r24 = r24[0];
            r24 = Reflect.apply(r25, r13, [r24]);
            r24 = r24.byteSwap;
            r24 = Reflect.apply(r24, r13, [r0]);
            r30 = r23 ^ r24;
            r26 = r14[33];
            r29 = r18[r1];
            r3 = r1 + r2;
            r28 = r18[r3];
            r33 = void 0;
            r32 = r15;
            r31 = r22;
            r26 = Reflect.apply(r26, r33, [r32, r31, r30, r29, r28]);
            r22 = r26.s0;
            r23 = r26.s1;
            r27 = r26.s2;
            r26 = r26.s3;
            r18[r1] = r27;
            r18[r3] = r26;
            r1 = r1 - r5;
            r0 = r0 - r2;
            r4 = r0;
            r17 = r23;
            r19 = r22;
            if (r2 <= r1) { block = 304; continue; }
          case 417:
            r6 = r8 + r2;
            r7 = r4;
            r20 = r17;
            r21 = r19;
            if (r6 < r11) { block = 276; continue; }
            r18[r10] = r19;
            r18[r2] = r17;
            r19 = r14[0];
            r17 = r14[1];
            r17 = r17[0];
            r17 = Reflect.apply(r19, r13, [r17]);
            r17 = r17.swap32IfBE;
            r17 = Reflect.apply(r17, r13, [r18]);
            block = 485; continue;
          case 475:
            r14 = r14[47];
            r14 = Reflect.apply(r14, r13, [r15, r16]);
          case 485:
            r14 = r15.fill;
            r2 = 0;
            r14 = Reflect.apply(r14, r15, [r2]);
            return r13;
          case 499:
            r14 = globalThis;
            r16 = H.globalValue("Error");
            r15 = void 0;
            r32 = "ciphertext should be less than 4gb";
            r33 = r15;
            r14 = Reflect.construct(r16, [r32]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
        }
      }
    }, env);
  }

  // F8588
  function make8588(env) {
    return H.capture(function fn8588(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {encrypt: null, decrypt: null};
      value.encrypt = make21390(scope);
      value.decrypt = make21391(scope);
      return value;
    }, env);
  }

  // F8589
  function make8589(env) {
    return H.capture(function fn8589(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {encrypt: null, decrypt: null};
      value.encrypt = make21392(scope);
      value.decrypt = make21393(scope);
      return value;
    }, env);
  }

  // F8590 · _AesCtrDRBG
  function make8590(env) {
    return H.capture(function _AesCtrDRBG(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = new.target;
            r9 = r9.prototype;
            r9 = Object.setPrototypeOf({destroyed: false}, r9);
            r8 = r10[2];
            r9.blockLen = r8;
            r6 = 8;
            r11 = arg1;
            r3 = r11 / r6;
            r12 = globalThis;
            r11 = H.globalValue("Uint8Array");
            r2 = 16;
            r1 = r3 + r2;
            r13 = void 0;
            r17 = r13;
            r16 = r1;
            r11 = Reflect.construct(r11, [r16]);
            r11 = H.isObject(r11) ? r11 : r13;
            r9.state = r11;
            r13 = r9.state;
            r11 = r13.subarray;
            r2 = 0;
            r11 = Reflect.apply(r11, r13, [r2, r3]);
            r9.key = r11;
            r13 = r9.state;
            r11 = r13.subarray;
            r11 = Reflect.apply(r11, r13, [r3, r1]);
            r9.nonce = r11;
            r4 = 1;
            r9.reseedCnt = r4;
            r13 = r10[7];
            r11 = r9.nonce;
            if (typeof r13 === "function") { block = 165; continue; }
            r16 = "Trying to call a non-function";
            r13 = H.invalid(r16);
          case 165:
            r14 = H.globalValue("Number");
            r13 = r14.isSafeInteger;
            r13 = Reflect.apply(r13, r14, [r4]);
            if (r13) { block = 218; continue; }
            r14 = H.globalValue("Error");
            r13 = void 0;
            r12 = "incBytes: wrong carry ";
            r16 = r12 + r4;
            r17 = r13;
            r12 = Reflect.construct(r14, [r16]);
            r12 = H.isObject(r12) ? r12 : r13;
            throw r12;
          case 218:
            r12 = r10[0];
            r10 = r10[1];
            r10 = r10[0];
            r8 = void 0;
            r10 = Reflect.apply(r12, r8, [r10]);
            r10 = r10.abytes;
            r10 = Reflect.apply(r10, r8, [r11]);
            r10 = r11.length;
            r8 = r2 < r10;
            r3 = 255;
            r1 = 0;
            r2 = r4;
            if (!r8) { block = 321; continue; }
          case 268:
            r10 = r11.length;
            r0 = r10 - r4;
            r5 = r0 - r1;
            r10 = r11[r5];
            r0 = r10 & r3;
            r0 = r2 + r0;
            r0 = r0 | 0;
            r7 = r0 & r3;
            r11[r5] = r7;
            r2 = r0 >>> r6;
            r1 = r1 + r4;
            r10 = r11.length;
            if (r1 < r10) { block = 268; continue; }
          case 321:
            r12 = arg2;
            r11 = arg3;
            r10 = r9.addEntropy;
            r10 = Reflect.apply(r10, r9, [r12, r11]);
            return r9;
        }
      }
    }, env);
  }

  // F8591 · update
  function make8591(env) {
    return H.capture(function update(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = this;
            r10 = env;
            r14 = arg1;
            r18 = r10[38];
            r17 = r11.key;
            r22 = r11.nonce;
            r12 = globalThis;
            r15 = H.globalValue("Uint8Array");
            r13 = r11.state;
            r23 = r13.length;
            r19 = void 0;
            r24 = r19;
            r13 = Reflect.construct(r15, [r23]);
            r20 = r11.state;
            r8 = void 0;
            r21 = H.isObject(r13) ? r13 : r19;
            r24 = void 0;
            r23 = r17;
            r13 = Reflect.apply(r18, r24, [r23, r22, r21, r20]);
            if (!r14) { block = 155; continue; }
            r15 = r10[0];
            r13 = r10[1];
            r13 = r13[0];
            r13 = Reflect.apply(r15, r8, [r13]);
            r13 = r13.abytes;
            r13 = Reflect.apply(r13, r8, [r14]);
            r13 = r14.length;
            r1 = 0;
            r9 = r1 < r13;
            r3 = 1;
            if (!r9) { block = 155; continue; }
          case 121:
            r15 = r11.state;
            r16 = r15[r1];
            r13 = r14[r1];
            r13 = r16 ^ r13;
            r15[r1] = r13;
            r1 = r1 + r3;
            r13 = r14.length;
            if (r1 < r13) { block = 121; continue; }
          case 155:
            r13 = r10[7];
            r11 = r11.nonce;
            if (typeof r13 === "function") { block = 183; continue; }
            r23 = "Trying to call a non-function";
            r13 = H.invalid(r23);
          case 183:
            r14 = H.globalValue("Number");
            r13 = r14.isSafeInteger;
            r4 = 1;
            r13 = Reflect.apply(r13, r14, [r4]);
            if (r13) { block = 239; continue; }
            r14 = H.globalValue("Error");
            r13 = void 0;
            r12 = "incBytes: wrong carry ";
            r23 = r12 + r4;
            r24 = r13;
            r12 = Reflect.construct(r14, [r23]);
            r12 = H.isObject(r12) ? r12 : r13;
            throw r12;
          case 239:
            r12 = r10[0];
            r10 = r10[1];
            r10 = r10[0];
            r10 = Reflect.apply(r12, r8, [r10]);
            r10 = r10.abytes;
            r10 = Reflect.apply(r10, r8, [r11]);
            r10 = r11.length;
            r2 = 0;
            r9 = r2 < r10;
            r5 = 255;
            r1 = 8;
            r3 = r4;
            if (!r9) { block = 343; continue; }
          case 290:
            r10 = r11.length;
            r0 = r10 - r4;
            r6 = r0 - r2;
            r10 = r11[r6];
            r0 = r10 & r5;
            r0 = r3 + r0;
            r0 = r0 | 0;
            r7 = r0 & r5;
            r11[r6] = r7;
            r3 = r0 >>> r1;
            r2 = r2 + r4;
            r10 = r11.length;
            if (r2 < r10) { block = 290; continue; }
          case 343:
            return r8;
        }
      }
    }, env);
  }

  // F8592 · addEntropy
  function make8592(env) {
    return H.capture(function addEntropy(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r0 = void 0;
              r6 = void 0;
              r1 = r2.destroyed;
              if (r1) { block = 264; continue; }
              r1 = env;
              r5 = arg1;
              r4 = r1[0];
              r1 = r1[1];
              r3 = r1[0];
              r3 = Reflect.apply(r4, r0, [r3]);
              r8 = r3.abytes;
              r3 = r2.state;
              r7 = r3.length;
              r3 = "seed";
              r3 = Reflect.apply(r8, r0, [r5, r7, r3]);
              r3 = r1[0];
              r3 = Reflect.apply(r4, r0, [r3]);
              r3 = r3.copyBytes;
              r3 = Reflect.apply(r3, r0, [r5]);
              handler = 248;
              r5 = arg2;
              if (r5 === r0) { block = 183; continue; }
              r1 = r1[0];
              r1 = Reflect.apply(r4, r0, [r1]);
              r4 = r1.abytes;
              r1 = "info";
              r1 = Reflect.apply(r4, r0, [r5, r0, r1]);
              r4 = r5.length;
              r1 = r3.length;
              if (r4 > r1) { block = 217; continue; }
              r4 = 0;
              r6 = 0;
              r1 = r5.length;
              if (!(r4 < r1)) { block = 183; continue; }
            case 149:
              handler = 248;
              r1 = r6;
              r7 = r3[r1];
              r4 = r5[r1];
              r4 = r7 ^ r4;
              r3[r1] = r4;
              r4 = H.inc(r1);
              r6 = r4;
              r1 = r5.length;
              if (r4 < r1) { block = 149; continue; }
            case 183:
              handler = 248;
              r1 = r2.update;
              r1 = Reflect.apply(r1, r2, [r3]);
              r1 = 1;
              r2.reseedCnt = r1;
              handler = -1;
              r2 = r3.fill;
              r1 = 0;
              r1 = Reflect.apply(r2, r3, [r1]);
              return r0;
            case 217:
              handler = 248;
              r0 = globalThis;
              r2 = H.globalValue("RangeError");
              r1 = void 0;
              r11 = "info length is too big";
              r12 = r1;
              r0 = Reflect.construct(r2, [r11]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 248:
              handler = -1;
              r0 = caught;
              r2 = r3.fill;
              r1 = 0;
              r1 = Reflect.apply(r2, r3, [r1]);
              throw r0;
            case 264:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r11 = "cannot use destroyed DRBG";
              r12 = r1;
              r0 = Reflect.construct(r2, [r11]);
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

  // F8593 · randomBytes
  function make8593(env) {
    return H.capture(function randomBytes(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = this;
            r8 = r12.destroyed;
            if (r8) { block = 578; continue; }
            r9 = env;
            r19 = arg1;
            r14 = r9[0];
            r11 = r9[1];
            r8 = r11[0];
            r7 = void 0;
            r8 = Reflect.apply(r14, r7, [r8]);
            r8 = r8.anumber;
            r8 = Reflect.apply(r8, r7, [r19]);
            r5 = 65536;
            if (r19 > r5) { block = 547; continue; }
            r8 = r12.reseedCnt;
            r5 = 281474976710656.0;
            if (r8 > r5) { block = 516; continue; }
            r13 = arg2;
            if (r13 === r7) { block = 161; continue; }
            r8 = r11[0];
            r8 = Reflect.apply(r14, r7, [r8]);
            r10 = r8.abytes;
            r8 = "info";
            r8 = Reflect.apply(r10, r7, [r13, r7, r8]);
            r10 = r13.length;
            r8 = r12.state;
            r8 = r8.length;
            if (r10 > r8) { block = 485; continue; }
            r8 = r13.length;
            if (!r8) { block = 161; continue; }
            r8 = r12.update;
            r8 = Reflect.apply(r8, r12, [r13]);
          case 161:
            r8 = globalThis;
            r10 = H.globalValue("Uint8Array");
            r15 = void 0;
            r24 = r15;
            r23 = r19;
            r10 = Reflect.construct(r10, [r23]);
            r10 = H.isObject(r10) ? r10 : r15;
            r17 = r9[38];
            r23 = r12.key;
            r22 = r12.nonce;
            r24 = void 0;
            r21 = r10;
            r20 = r10;
            r15 = Reflect.apply(r17, r24, [r23, r22, r21, r20]);
            r16 = r9[7];
            r15 = r12.nonce;
            r18 = H.globalValue("Math");
            r17 = r18.ceil;
            r9 = r12.blockLen;
            r9 = r19 / r9;
            r9 = Reflect.apply(r17, r18, [r9]);
            if (typeof r16 === "function") { block = 269; continue; }
            r23 = "Trying to call a non-function";
            r16 = H.invalid(r23);
          case 269:
            if (!(r9 === r7)) { block = 276; continue; }
            r9 = 1;
          case 276:
            r17 = H.globalValue("Number");
            r16 = r17.isSafeInteger;
            r16 = Reflect.apply(r16, r17, [r9]);
            if (!r16) { block = 452; continue; }
            r1 = 0;
            if (r9 < r1) { block = 452; continue; }
            r5 = 4294967040.0;
            if (r9 > r5) { block = 452; continue; }
            r11 = r11[0];
            r11 = Reflect.apply(r14, r7, [r11]);
            r11 = r11.abytes;
            r11 = Reflect.apply(r11, r7, [r15]);
            r11 = r15.length;
            r7 = r1 < r11;
            r2 = 1;
            r3 = 255;
            r5 = 8;
            r1 = 0;
            r14 = r9;
            if (!r7) { block = 424; continue; }
          case 371:
            r11 = r15.length;
            r0 = r11 - r2;
            r4 = r0 - r1;
            r11 = r15[r4];
            r0 = r11 & r3;
            r11 = r14 + r0;
            r0 = r11 | 0;
            r6 = r0 & r3;
            r15[r4] = r6;
            r14 = r0 >>> r5;
            r1 = r1 + r2;
            r11 = r15.length;
            if (r1 < r11) { block = 371; continue; }
          case 424:
            r11 = r12.update;
            r11 = Reflect.apply(r11, r12, [r13]);
            r11 = r12.reseedCnt;
            r11 = H.inc(r11);
            r12.reseedCnt = r11;
            return r10;
          case 452:
            r10 = H.globalValue("Error");
            r8 = "incBytes: wrong carry ";
            r23 = r8 + r9;
            r9 = void 0;
            r24 = r9;
            r8 = Reflect.construct(r10, [r23]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 485:
            r8 = globalThis;
            r10 = H.globalValue("RangeError");
            r9 = void 0;
            r23 = "info length is too big";
            r24 = r9;
            r8 = Reflect.construct(r10, [r23]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 516:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r9 = void 0;
            r23 = "entropy exhausted";
            r24 = r9;
            r8 = Reflect.construct(r10, [r23]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 547:
            r8 = globalThis;
            r10 = H.globalValue("RangeError");
            r9 = void 0;
            r23 = "requested output is too big";
            r24 = r9;
            r8 = Reflect.construct(r10, [r23]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 578:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r9 = void 0;
            r23 = "cannot use destroyed DRBG";
            r24 = r9;
            r8 = Reflect.construct(r10, [r23]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F8594 · clean
  function make8594(env) {
    return H.capture(function clean() {
      "use strict";
      const get_state = this.state;
      const get_fill = get_state.fill;
      Reflect.apply(get_fill, get_state, [0]);
      this.reseedCnt = 0;
      this.destroyed = true;
      return void 0;
    }, env);
  }

  // F8595 · _CMAC
  function make8595(env) {
    return H.capture(function _CMAC(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r13 = new.target;
            r13 = r13.prototype;
            r13 = Object.setPrototypeOf({blockLen: null, outputLen: null}, r13);
            r11 = r16[2];
            r13.blockLen = r11;
            r13.outputLen = r11;
            r20 = arg1;
            r17 = r16[0];
            r15 = r16[1];
            r14 = r15[0];
            r10 = void 0;
            r14 = Reflect.apply(r17, r10, [r14]);
            r14 = r14.abytes;
            r18 = "aes key";
            r14 = Reflect.apply(r14, r10, [r20, r10, r18]);
            r21 = [16, 24, 32];
            r19 = r21.includes;
            r14 = r20.length;
            r14 = Reflect.apply(r19, r21, [r14]);
            if (r14) { block = 142; continue; }
            r14 = globalThis;
            r21 = H.globalValue("Error");
            r19 = r20.length;
            r14 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r24 = r14 + r19;
            r19 = void 0;
            r25 = r19;
            r14 = Reflect.construct(r21, [r24]);
            r14 = H.isObject(r14) ? r14 : r19;
            throw r14;
          case 142:
            r14 = r15[0];
            r14 = Reflect.apply(r17, r10, [r14]);
            r14 = r14.abytes;
            r14 = Reflect.apply(r14, r10, [r20, r10, r18]);
            r19 = [16, 24, 32];
            r18 = r19.includes;
            r14 = r20.length;
            r18 = Reflect.apply(r18, r19, [r14]);
            r14 = globalThis;
            if (r18) { block = 232; continue; }
            r21 = H.globalValue("Error");
            r19 = r20.length;
            r18 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r24 = r18 + r19;
            r19 = void 0;
            r25 = r19;
            r18 = Reflect.construct(r21, [r24]);
            r18 = H.isObject(r18) ? r18 : r19;
            throw r18;
          case 232:
            r21 = H.globalValue("Uint32Array");
            r18 = r20.length;
            r2 = 28;
            r24 = r18 + r2;
            r19 = void 0;
            r25 = r19;
            r18 = Reflect.construct(r21, [r24]);
            r18 = H.isObject(r18) ? r18 : r19;
            r19 = r16[29];
            r19 = Reflect.apply(r19, r10, [r20, r18]);
            r13.xk = r18;
            r18 = H.globalValue("Uint8Array");
            r19 = void 0;
            r25 = r19;
            r24 = r11;
            r18 = Reflect.construct(r18, [r24]);
            r18 = H.isObject(r18) ? r18 : r19;
            r13.buffer = r18;
            r8 = 0;
            r13.pos = r8;
            r12 = false;
            r13.finished = r12;
            r13.destroyed = r12;
            r18 = H.globalValue("Uint8Array");
            r19 = void 0;
            r25 = r19;
            r24 = r11;
            r18 = Reflect.construct(r18, [r24]);
            r18 = H.isObject(r18) ? r18 : r19;
            r13.x = r18;
            r15 = r15[0];
            r15 = Reflect.apply(r17, r10, [r15]);
            r17 = r15.u32;
            r15 = r13.x;
            r15 = Reflect.apply(r17, r10, [r15]);
            r13.x32 = r15;
            r15 = H.globalValue("Uint8Array");
            r17 = void 0;
            r25 = r17;
            r24 = r11;
            r15 = Reflect.construct(r15, [r24]);
            r15 = H.isObject(r15) ? r15 : r17;
            r17 = r16[46];
            r16 = r13.xk;
            r16 = Reflect.apply(r17, r10, [r16, r15]);
            r9 = 15;
            r6 = 128;
            r7 = 7;
            r4 = 1;
            r0 = r9;
            r3 = 0;
          case 451:
            r16 = r15[r0];
            r2 = r16 & r6;
            r2 = r2 >>> r7;
            r16 = r15[r0];
            r1 = r16 << r4;
            r1 = r1 | r3;
            r15[r0] = r1;
            r0 = r0 - r4;
            r3 = r2;
            if (r8 <= r0) { block = 451; continue; }
            r16 = r15[15];
            r3 = 135;
            r2 = -r2;
            r2 = r3 & r2;
            r2 = r16 ^ r2;
            r15[r9] = r2;
            r13.k1 = r15;
            r16 = H.globalValue("Uint8Array");
            r24 = r13.k1;
            r15 = void 0;
            r25 = r15;
            r14 = Reflect.construct(r16, [r24]);
            r14 = H.isObject(r14) ? r14 : r15;
            r1 = r9;
            r0 = 0;
          case 550:
            r15 = r14[r1];
            r2 = r15 & r6;
            r2 = r2 >>> r7;
            r15 = r14[r1];
            r5 = r15 << r4;
            r5 = r5 | r0;
            r14[r1] = r5;
            r1 = r1 - r4;
            r0 = r2;
            if (r8 <= r1) { block = 550; continue; }
            r15 = r14[15];
            r2 = -r2;
            r2 = r3 & r2;
            r2 = r15 ^ r2;
            r14[r9] = r2;
            r13.k2 = r14;
            return r13;
        }
      }
    }, env);
  }

  // F8596 · process
  function make8596(env) {
    return H.capture(function process(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = this;
            r8 = env;
            r9 = arg1;
            r7 = arg2;
            r5 = r10.x;
            r6 = r10.x32;
            r13 = r10.xk;
            r4 = r8[2];
            r2 = 0;
            r1 = 1;
            r0 = 0;
            if (!(r0 < r4)) { block = 76; continue; }
          case 44:
            r11 = r5[r0];
            r10 = r7 + r0;
            r10 = r9[r10];
            r10 = r11 ^ r10;
            r5[r0] = r10;
            r0 = r0 + r1;
            r4 = r8[2];
            if (r0 < r4) { block = 44; continue; }
          case 76:
            r7 = r8[0];
            r5 = r8[1];
            r9 = r5[0];
            r4 = void 0;
            r9 = Reflect.apply(r7, r4, [r9]);
            r9 = r9.swap32IfBE;
            r9 = Reflect.apply(r9, r4, [r6]);
            r12 = r8[32];
            r17 = r6[0];
            r16 = r6[1];
            r15 = r6[2];
            r14 = r6[3];
            r19 = void 0;
            r18 = r13;
            r8 = Reflect.apply(r12, r19, [r18, r17, r16, r15, r14]);
            r11 = r8.s0;
            r10 = r8.s1;
            r9 = r8.s2;
            r8 = r8.s3;
            r6[r2] = r11;
            r6[r1] = r10;
            r1 = 2;
            r6[r1] = r9;
            r1 = 3;
            r6[r1] = r8;
            r5 = r5[0];
            r5 = Reflect.apply(r7, r4, [r5]);
            r5 = r5.swap32IfBE;
            r5 = Reflect.apply(r5, r4, [r6]);
            return r4;
        }
      }
    }, env);
  }

  // F8597 · update
  function make8597(env) {
    return H.capture(function update(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r9 = env;
            r4 = arg1;
            r6 = r9[0];
            r5 = r9[1];
            r7 = r5[0];
            r2 = void 0;
            r7 = Reflect.apply(r6, r2, [r7]);
            r7 = r7.aexists;
            r7 = Reflect.apply(r7, r2, [r3]);
            r5 = r5[0];
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.abytes;
            r5 = Reflect.apply(r5, r2, [r4]);
            r6 = r3.pos;
            r0 = 0;
            r5 = 0;
            if (!r6) { block = 216; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.min;
            r2 = r9[2];
            r6 = r3.pos;
            r1 = r2 - r6;
            r6 = r4.length;
            r6 = Reflect.apply(r7, r8, [r1, r6]);
            r11 = r3.buffer;
            r10 = r11.set;
            r7 = r4.subarray;
            r8 = Reflect.apply(r7, r4, [r0, r6]);
            r7 = r3.pos;
            r7 = Reflect.apply(r10, r11, [r8, r7]);
            r7 = r3.pos;
            r7 = r7 + r6;
            r3.pos = r7;
            r7 = r3.pos;
            r5 = r6;
            if (!(r7 === r2)) { block = 216; continue; }
            r7 = r4.length;
            r5 = r6;
            if (!(r6 < r7)) { block = 216; continue; }
            r8 = r3.process;
            r7 = r3.buffer;
            r7 = Reflect.apply(r8, r3, [r7, r0]);
            r3.pos = r0;
            r5 = r6;
          case 216:
            r2 = r9[2];
            r7 = r5 + r2;
            r6 = r4.length;
            r8 = r5;
            r5 = r8;
            if (!(r7 < r6)) { block = 278; continue; }
          case 239:
            r6 = r3.process;
            r6 = Reflect.apply(r6, r3, [r4, r8]);
            r2 = r9[2];
            r10 = r8 + r2;
            r7 = r4.length;
            r6 = r10 + r2;
            r8 = r10;
            r5 = r8;
            if (r6 < r7) { block = 239; continue; }
          case 278:
            r6 = r4.length;
            if (!(r5 < r6)) { block = 330; continue; }
            r8 = r3.buffer;
            r7 = r8.set;
            r6 = r4.subarray;
            r6 = Reflect.apply(r6, r4, [r5]);
            r6 = Reflect.apply(r7, r8, [r6, r0]);
            r4 = r4.length;
            r4 = r4 - r5;
            r3.pos = r4;
          case 330:
            return r3;
        }
      }
    }, env);
  }

  // F8598 · digestInto
  function make8598(env) {
    return H.capture(function digestInto(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = this;
            r11 = env;
            r12 = arg1;
            r9 = r11[0];
            r7 = r11[1];
            r6 = r7[0];
            r4 = void 0;
            r6 = Reflect.apply(r9, r4, [r6]);
            r6 = r6.aexists;
            r6 = Reflect.apply(r6, r4, [r10]);
            r6 = r7[0];
            r6 = Reflect.apply(r9, r4, [r6]);
            r6 = r6.aoutput32;
            r6 = Reflect.apply(r6, r4, [r12, r10]);
            r5 = true;
            r10.finished = r5;
            r8 = r12.subarray;
            r6 = r10.outputLen;
            r1 = 0;
            r12 = Reflect.apply(r8, r12, [r1, r6]);
            r6 = globalThis;
            r8 = H.globalValue("Uint8Array");
            r5 = r11[2];
            r13 = void 0;
            r20 = r13;
            r19 = r5;
            r8 = Reflect.construct(r8, [r19]);
            r8 = H.isObject(r8) ? r8 : r13;
            r13 = r10.pos;
            if (r13 === r5) { block = 288; continue; }
            r14 = r8.set;
            r16 = r10.buffer;
            r15 = r16.subarray;
            r13 = r10.pos;
            r13 = Reflect.apply(r15, r16, [r1, r13]);
            r13 = Reflect.apply(r14, r8, [r13]);
            r13 = r10.pos;
            r0 = 128;
            r8[r13] = r0;
            r16 = r11[52];
            r15 = r10.k2;
            r14 = r8.length;
            r13 = r15.length;
            if (!(r14 === r13)) { block = 259; continue; }
            r13 = r8.length;
            r5 = r1 < r13;
            r2 = 1;
            r0 = 0;
            r13 = r16;
            if (!r5) { block = 380; continue; }
          case 225:
            r17 = r8[r0];
            r14 = r15[r0];
            r14 = r17 ^ r14;
            r8[r0] = r14;
            r0 = r0 + r2;
            r14 = r8.length;
            r13 = r16;
            if (r0 < r14) { block = 225; continue; }
            block = 380; continue;
          case 259:
            r16 = H.globalValue("Error");
            r15 = void 0;
            r19 = "xorBlock: blocks must have same length";
            r20 = r15;
            r14 = Reflect.construct(r16, [r19]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
          case 288:
            r15 = r8.set;
            r14 = r10.buffer;
            r14 = Reflect.apply(r15, r8, [r14]);
            r16 = r11[52];
            r15 = r10.k1;
            r17 = r8.length;
            r14 = r15.length;
            if (!(r17 === r14)) { block = 439; continue; }
            r14 = r8.length;
            r5 = r1 < r14;
            r0 = 1;
            r1 = 0;
            r13 = r16;
            if (!r5) { block = 380; continue; }
          case 348:
            r17 = r8[r1];
            r14 = r15[r1];
            r14 = r17 ^ r14;
            r8[r1] = r14;
            r1 = r1 + r0;
            r14 = r8.length;
            r13 = r16;
            if (r1 < r14) { block = 348; continue; }
          case 380:
            r15 = r12.set;
            r14 = r10.x;
            r14 = Reflect.apply(r15, r12, [r14]);
            r13 = Reflect.apply(r13, r4, [r12, r8]);
            r11 = r11[46];
            r10 = r10.xk;
            r10 = Reflect.apply(r11, r4, [r10, r12]);
            r7 = r7[0];
            r7 = Reflect.apply(r9, r4, [r7]);
            r7 = r7.clean;
            r7 = Reflect.apply(r7, r4, [r8]);
            return r4;
          case 439:
            r8 = H.globalValue("Error");
            r7 = void 0;
            r19 = "xorBlock: blocks must have same length";
            r20 = r7;
            r6 = Reflect.construct(r8, [r19]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
        }
      }
    }, env);
  }

  // F8599 · digest
  function make8599(env) {
    return H.capture(function digest() {
      "use strict";
      const get_buffer = this.buffer;
      const get_outputLen = this.outputLen;
      const get_digestInto = this.digestInto;
      Reflect.apply(get_digestInto, this, [get_buffer]);
      const get_slice = get_buffer.slice;
      const value = Reflect.apply(get_slice, get_buffer, [0, get_outputLen]);
      const get_destroy = this.destroy;
      Reflect.apply(get_destroy, this, []);
      return value;
    }, env);
  }

  // F8600 · destroy
  function make8600(env) {
    return H.capture(function destroy() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = this;
      r6 = r7.buffer;
      r1 = r7.destroyed;
      r5 = r7.x;
      r4 = r7.xk;
      r3 = r7.k1;
      r2 = r7.k2;
      if (!(r1)) {
        r1 = env;
        r0 = true;
        r7.destroyed = r0;
        r7 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r7, r0, [r1]);
        r1 = r1.clean;
        r13 = void 0;
        r12 = r6;
        r11 = r5;
        r10 = r4;
        r9 = r3;
        r8 = r2;
        r1 = Reflect.apply(r1, r13, [r12, r11, r10, r9, r8]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F8601
  function make8601(env) {
    return H.capture(function fn8601(arg1) {
      const value = env[53];
      return Reflect.construct(value, [arg1]);
    }, env);
  }

  // F8602 · siv
  function make8602(env) {
    return H.capture(function siv() {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["\"siv\" from v1 is now \"gcmsiv\""]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F8603 · aessiv
  function make8603(env) {
    return H.capture(function aessiv(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = H.scope(env);
      r12 = 1;
      r9 = H.rest(arguments, r12);
      r5[0] = r9;
      r3 = void 0;
      r5[1] = r3;
      r5[2] = r3;
      r5[3] = r3;
      r5[4] = r3;
      r6 = r4[45];
      if (!(typeof r6 === "function")) {
        r12 = "Trying to call a non-function";
        r7 = H.invalid(r12);
      }
      r7 = H.scope(null);
      r8 = "plaintext";
      r7[0] = r8;
      r2 = 0;
      r7[1] = r2;
      r0 = 5.444517870735016e+39;
      r7[2] = r0;
      r7 = make21385(r7);
      r5[1] = r7;
      if (!(typeof r6 === "function")) {
        r12 = "Trying to call a non-function";
        r6 = H.invalid(r12);
      }
      r6 = H.scope(null);
      r7 = "ciphertext";
      r6[0] = r7;
      r1 = 16;
      r6[1] = r1;
      r6[2] = r0;
      r6 = make21385(r6);
      r5[2] = r6;
      r6 = r9.length;
      r0 = 126;
      if (!(r6 > r0)) {
        r6 = arg1;
        r8 = r9.forEach;
        r7 = make21395(r4);
        r7 = Reflect.apply(r8, r9, [r7]);
        r7 = r4[0];
        r4 = r4[1];
        r4 = r4[0];
        r4 = Reflect.apply(r7, r3, [r4]);
        r7 = r4.abytes;
        r4 = "aes key";
        r4 = Reflect.apply(r7, r3, [r6, r3, r4]);
        r8 = [32, 48, 64];
        r7 = r8.includes;
        r4 = r6.length;
        r4 = Reflect.apply(r7, r8, [r4]);
        if (!(r4)) {
          r4 = globalThis;
          r8 = H.globalValue("Error");
          r7 = r6.length;
          r4 = "\"aes key\" expected Uint8Array of length 32/48/64, got length=";
          r12 = r4 + r7;
          r7 = void 0;
          r13 = r7;
          r4 = Reflect.construct(r8, [r12]);
          r4 = H.isObject(r4) ? r4 : r7;
          throw r4;
        }
        r4 = r6.subarray;
        r7 = r6.length;
        r0 = 2;
        r1 = r7 / r0;
        r4 = Reflect.apply(r4, r6, [r2, r1]);
        r5[3] = r4;
        r4 = r6.subarray;
        r7 = r6.length;
        r0 = r7 / r0;
        r4 = Reflect.apply(r4, r6, [r0]);
        r5[4] = r4;
        r4 = {encrypt: null, decrypt: null};
        r6 = make21396(r5);
        r4.encrypt = r6;
        r5 = make21397(r5);
        r4.decrypt = r5;
        return r4;
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r5 = void 0;
      r12 = "\"AAD\" expected <= 126 items";
      r13 = r5;
      r4 = Reflect.construct(r6, [r12]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F21373 · encrypt
  function make21373(env) {
    return H.capture(function encrypt(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[38];
      const value2 = env[0];
      const value3 = env[1];
      return value(value2, value3, arg1, arg2);
    }, env);
  }

  // F21374 · decrypt
  function make21374(env) {
    return H.capture(function decrypt(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[38];
      const value2 = env[0];
      const value3 = env[1];
      return value(value2, value3, arg1, arg2);
    }, env);
  }

  // F21375 · encrypt
  function make21375(env) {
    return H.capture(function encrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r16 = arg1;
            r13 = env.p;
            r10 = r17[1];
            r22 = r13[0];
            r20 = r13[1];
            r12 = r20[0];
            r9 = void 0;
            r12 = Reflect.apply(r22, r9, [r12]);
            r12 = r12.abytes;
            r12 = Reflect.apply(r12, r9, [r16]);
            r12 = r16.length;
            r11 = r13[2];
            r5 = r12 % r11;
            if (r10) { block = 96; continue; }
            r4 = 0;
            if (r5 === r4) { block = 96; continue; }
            r14 = globalThis;
            r18 = H.globalValue("Error");
            r15 = void 0;
            r30 = "plaintext must be multiple of 16";
            r31 = r15;
            r14 = Reflect.construct(r18, [r30]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
          case 96:
            r21 = r12;
            if (!r10) { block = 116; continue; }
            r10 = r11 - r5;
            if (r10) { block = 112; continue; }
            r10 = r11;
          case 112:
            r21 = r12 + r10;
          case 116:
            r12 = arg2;
            if (r12 === r9) { block = 165; continue; }
            r14 = r20[0];
            r14 = Reflect.apply(r22, r9, [r14]);
            r14 = r14.getOutput;
            r14 = Reflect.apply(r14, r9, [r21, r12]);
            r14 = r20[0];
            r14 = Reflect.apply(r22, r9, [r14]);
            r14 = r14.complexOverlapBytes;
            r14 = Reflect.apply(r14, r9, [r16, r12]);
          case 165:
            r19 = r17[0];
            r14 = r20[0];
            r14 = Reflect.apply(r22, r9, [r14]);
            r15 = r14.abytes;
            r14 = "aes key";
            r14 = Reflect.apply(r15, r9, [r19, r9, r14]);
            r18 = [16, 24, 32];
            r15 = r18.includes;
            r14 = r19.length;
            r14 = Reflect.apply(r15, r18, [r14]);
            r15 = globalThis;
            if (r14) { block = 265; continue; }
            r23 = H.globalValue("Error");
            r18 = r19.length;
            r14 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r30 = r14 + r18;
            r18 = void 0;
            r31 = r18;
            r14 = Reflect.construct(r23, [r30]);
            r14 = H.isObject(r14) ? r14 : r18;
            throw r14;
          case 265:
            r23 = H.globalValue("Uint32Array");
            r14 = r19.length;
            r5 = 28;
            r30 = r14 + r5;
            r18 = void 0;
            r31 = r18;
            r14 = Reflect.construct(r23, [r30]);
            r18 = H.isObject(r14) ? r14 : r18;
            r14 = r13[29];
            r14 = Reflect.apply(r14, r9, [r19, r18]);
            if (!(r12 === r9)) { block = 336; continue; }
            r14 = H.globalValue("Uint8Array");
            r19 = void 0;
            r31 = r19;
            r30 = r21;
            r14 = Reflect.construct(r14, [r30]);
            r12 = H.isObject(r14) ? r14 : r19;
          case 336:
            r14 = r20[0];
            r14 = Reflect.apply(r22, r9, [r14]);
            r14 = r14.isLE;
            if (!r14) { block = 380; continue; }
            r14 = r20[0];
            r14 = Reflect.apply(r22, r9, [r14]);
            r14 = r14.isAligned32;
            r19 = Reflect.apply(r14, r9, [r16]);
            r14 = r16;
            if (r19) { block = 400; continue; }
          case 380:
            r19 = r20[0];
            r19 = Reflect.apply(r22, r9, [r19]);
            r19 = r19.copyBytes;
            r14 = Reflect.apply(r19, r9, [r16]);
          case 400:
            r19 = r20[0];
            r19 = Reflect.apply(r22, r9, [r19]);
            r19 = r19.u32;
            r19 = Reflect.apply(r19, r9, [r12]);
            r21 = r20[0];
            r21 = Reflect.apply(r22, r9, [r21]);
            r21 = r21.u32;
            r21 = Reflect.apply(r21, r9, [r14]);
            r20 = r20[0];
            r20 = Reflect.apply(r22, r9, [r20]);
            r20 = r20.swap32IfBE;
            r20 = Reflect.apply(r20, r9, [r21]);
            r20 = r21.length;
            r3 = 4;
            r10 = r3 <= r20;
            r6 = 0;
            r4 = 1;
            r7 = 2;
            r8 = 3;
            r0 = 0;
            r5 = 0;
            if (!r10) { block = 606; continue; }
          case 490:
            r25 = r13[32];
            r2 = r0 + r6;
            r29 = r21[r2];
            r2 = r0 + r4;
            r28 = r21[r2];
            r1 = r0 + r7;
            r27 = r21[r1];
            r1 = r0 + r8;
            r26 = r21[r1];
            r31 = void 0;
            r30 = r18;
            r20 = Reflect.apply(r25, r31, [r30, r29, r28, r27, r26]);
            r24 = r20.s0;
            r23 = r20.s1;
            r22 = r20.s2;
            r20 = r20.s3;
            r19[r0] = r24;
            r1 = r2 + r4;
            r19[r2] = r23;
            r2 = r1 + r4;
            r19[r1] = r22;
            r1 = r2 + r4;
            r19[r2] = r20;
            r20 = r21.length;
            r2 = r1 + r3;
            r0 = r1;
            r5 = r0;
            if (r2 <= r20) { block = 490; continue; }
          case 606:
            r10 = r17[1];
            if (!r10) { block = 859; continue; }
            r17 = r16.subarray;
            r3 = r5 * r3;
            r20 = Reflect.apply(r17, r16, [r3]);
            r15 = H.globalValue("Uint8Array");
            r17 = void 0;
            r30 = 16;
            r31 = r17;
            r15 = Reflect.construct(r15, [r30]);
            r15 = H.isObject(r15) ? r15 : r17;
            r21 = r13[0];
            r17 = r13[1];
            r17 = r17[0];
            r17 = Reflect.apply(r21, r9, [r17]);
            r17 = r17.u32;
            r17 = Reflect.apply(r17, r9, [r15]);
            r21 = r15.set;
            r21 = Reflect.apply(r21, r15, [r20]);
            r10 = r13[2];
            r20 = r20.length;
            r2 = r10 - r20;
            r3 = r10 - r2;
            if (!(r3 < r10)) { block = 730; continue; }
          case 714:
            r15[r3] = r2;
            r3 = r3 + r4;
            r10 = r13[2];
            if (r3 < r10) { block = 714; continue; }
          case 730:
            r20 = r13[0];
            r15 = r13[1];
            r21 = r15[0];
            r21 = Reflect.apply(r20, r9, [r21]);
            r21 = r21.swap32IfBE;
            r21 = Reflect.apply(r21, r9, [r17]);
            r25 = r13[32];
            r29 = r17[0];
            r28 = r17[1];
            r27 = r17[2];
            r26 = r17[3];
            r31 = void 0;
            r30 = r18;
            r21 = Reflect.apply(r25, r31, [r30, r29, r28, r27, r26]);
            r24 = r21.s0;
            r23 = r21.s1;
            r22 = r21.s2;
            r21 = r21.s3;
            r3 = r5 + r4;
            r19[r5] = r24;
            r5 = r3 + r4;
            r19[r3] = r23;
            r19[r5] = r22;
            r5 = r5 + r4;
            r19[r5] = r21;
            r15 = r15[0];
            r15 = Reflect.apply(r20, r9, [r15]);
            r15 = r15.clean;
            r15 = Reflect.apply(r15, r9, [r17]);
          case 859:
            r15 = r13[0];
            r13 = r13[1];
            r17 = r13[0];
            r17 = Reflect.apply(r15, r9, [r17]);
            r17 = r17.swap32IfBE;
            r17 = Reflect.apply(r17, r9, [r19]);
            r17 = r13[0];
            r17 = Reflect.apply(r15, r9, [r17]);
            r17 = r17.clean;
            r17 = Reflect.apply(r17, r9, [r18]);
            if (r14 === r16) { block = 931; continue; }
            r13 = r13[0];
            r13 = Reflect.apply(r15, r9, [r13]);
            r13 = r13.clean;
            r13 = Reflect.apply(r13, r9, [r14]);
          case 931:
            return r12;
        }
      }
    }, env);
  }

  // F21376 · decrypt
  function make21376(env) {
    return H.capture(function decrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = arg1;
            r10 = env.p;
            r18 = r10[0];
            r13 = r10[1];
            r11 = r13[0];
            r8 = void 0;
            r11 = Reflect.apply(r18, r8, [r11]);
            r11 = r11.abytes;
            r11 = Reflect.apply(r11, r8, [r20]);
            r11 = r20.length;
            r9 = r10[2];
            r1 = r11 % r9;
            r4 = 0;
            if (!(r1 === r4)) { block = 659; continue; }
            r11 = arg2;
            if (r11 === r8) { block = 112; continue; }
            r12 = r13[0];
            r12 = Reflect.apply(r18, r8, [r12]);
            r14 = r12.getOutput;
            r12 = r20.length;
            r12 = Reflect.apply(r14, r8, [r12, r11]);
            r12 = r13[0];
            r12 = Reflect.apply(r18, r8, [r12]);
            r12 = r12.complexOverlapBytes;
            r12 = Reflect.apply(r12, r8, [r20, r11]);
          case 112:
            r12 = env;
            r17 = r12[0];
            r14 = r13[0];
            r14 = Reflect.apply(r18, r8, [r14]);
            r15 = r14.abytes;
            r14 = "aes key";
            r14 = Reflect.apply(r15, r8, [r17, r8, r14]);
            r16 = [16, 24, 32];
            r15 = r16.includes;
            r14 = r17.length;
            r15 = Reflect.apply(r15, r16, [r14]);
            r14 = globalThis;
            if (r15) { block = 215; continue; }
            r19 = H.globalValue("Error");
            r16 = r17.length;
            r15 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r26 = r15 + r16;
            r16 = void 0;
            r27 = r16;
            r15 = Reflect.construct(r19, [r26]);
            r15 = H.isObject(r15) ? r15 : r16;
            throw r15;
          case 215:
            r19 = H.globalValue("Uint32Array");
            r15 = r17.length;
            r1 = 28;
            r26 = r15 + r1;
            r16 = void 0;
            r27 = r16;
            r15 = Reflect.construct(r19, [r26]);
            r16 = H.isObject(r15) ? r15 : r16;
            r15 = r10[30];
            r15 = Reflect.apply(r15, r8, [r17, r16]);
            if (!(r11 === r8)) { block = 288; continue; }
            r17 = H.globalValue("Uint8Array");
            r26 = r20.length;
            r15 = void 0;
            r27 = r15;
            r14 = Reflect.construct(r17, [r26]);
            r11 = H.isObject(r14) ? r14 : r15;
          case 288:
            r15 = [];
            r15[0] = r16;
            r14 = r13[0];
            r14 = Reflect.apply(r18, r8, [r14]);
            r14 = r14.isLE;
            if (!r14) { block = 340; continue; }
            r14 = r13[0];
            r14 = Reflect.apply(r18, r8, [r14]);
            r14 = r14.isAligned32;
            r14 = Reflect.apply(r14, r8, [r20]);
            r17 = r20;
            if (r14) { block = 373; continue; }
          case 340:
            r19 = r15.push;
            r14 = r13[0];
            r14 = Reflect.apply(r18, r8, [r14]);
            r14 = r14.copyBytes;
            r14 = Reflect.apply(r14, r8, [r20]);
            r19 = Reflect.apply(r19, r15, [r14]);
            r17 = r14;
          case 373:
            r14 = r13[0];
            r14 = Reflect.apply(r18, r8, [r14]);
            r14 = r14.u32;
            r14 = Reflect.apply(r14, r8, [r17]);
            r17 = r13[0];
            r17 = Reflect.apply(r18, r8, [r17]);
            r17 = r17.u32;
            r17 = Reflect.apply(r17, r8, [r11]);
            r13 = r13[0];
            r13 = Reflect.apply(r18, r8, [r13]);
            r13 = r13.swap32IfBE;
            r13 = Reflect.apply(r13, r8, [r14]);
            r13 = r14.length;
            r5 = 4;
            r9 = r5 <= r13;
            r3 = 1;
            r6 = 2;
            r7 = 3;
            r2 = 0;
            if (!r9) { block = 572; continue; }
          case 459:
            r21 = r10[33];
            r1 = r2 + r4;
            r25 = r14[r1];
            r1 = r2 + r3;
            r24 = r14[r1];
            r0 = r2 + r6;
            r23 = r14[r0];
            r0 = r2 + r7;
            r22 = r14[r0];
            r27 = void 0;
            r26 = r16;
            r13 = Reflect.apply(r21, r27, [r26, r25, r24, r23, r22]);
            r20 = r13.s0;
            r19 = r13.s1;
            r18 = r13.s2;
            r13 = r13.s3;
            r17[r2] = r20;
            r0 = r1 + r3;
            r17[r1] = r19;
            r1 = r0 + r3;
            r17[r0] = r18;
            r0 = r1 + r3;
            r17[r1] = r13;
            r13 = r14.length;
            r1 = r0 + r5;
            r2 = r0;
            if (r1 <= r13) { block = 459; continue; }
          case 572:
            r14 = r10[0];
            r13 = r10[1];
            r16 = r13[0];
            r16 = Reflect.apply(r14, r8, [r16]);
            r16 = r16.swap32IfBE;
            r16 = Reflect.apply(r16, r8, [r17]);
            r13 = r13[0];
            r13 = Reflect.apply(r14, r8, [r13]);
            r14 = r13.clean;
            r13 = [];
            r26 = r13;
            r25 = r15;
            r24 = 0;
            r4 = H.append(r26, r25, r24);
            r26 = r14;
            r25 = r13;
            r24 = void 0;
            r13 = Reflect.apply(r26, r24, r25);
            r10 = r10[41];
            r9 = r12[1];
            r10 = Reflect.apply(r10, r8, [r11, r9]);
            return r10;
          case 659:
            r10 = globalThis;
            r12 = H.globalValue("Error");
            r11 = void 0;
            r26 = "ciphertext must be multiple of 16";
            r27 = r11;
            r10 = Reflect.construct(r12, [r26]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
        }
      }
    }, env);
  }

  // F21377 · encrypt
  function make21377(env) {
    return H.capture(function encrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r19 = arg1;
              r4 = arg2;
              r8 = void 0;
              r5 = void 0;
              r0 = void 0;
              r6 = void 0;
              r12 = void 0;
              r7 = void 0;
              r15 = void 0;
              r14 = void 0;
              r3 = void 0;
              r25 = void 0;
              r24 = void 0;
              r32 = void 0;
              r31 = void 0;
              r30 = void 0;
              r29 = void 0;
              r28 = void 0;
              r27 = void 0;
              r26 = void 0;
              r13 = void 0;
              r17 = void 0;
              r20 = void 0;
              r16 = void 0;
              r1 = env.p;
              r10 = r1[40];
              r9 = r2[2];
              r11 = Reflect.apply(r10, r8, [r19, r9, r4]);
              handler = 1087;
              r18 = r1[29];
              r10 = r2[0];
              r9 = r1[21];
              r5 = Reflect.apply(r18, r8, [r10, r9]);
              r9 = null;
              if (!(r4 == r9)) { block = 121; continue; }
              r9 = globalThis;
              r9 = H.globalValue("Uint8Array");
              r10 = void 0;
              r47 = r10;
              r46 = r11;
              r9 = Reflect.construct(r9, [r46]);
              r4 = H.isObject(r9) ? r9 : r10;
            case 121:
              handler = 1087;
              r0 = r4;
              r21 = r1[26];
              r18 = r2[1];
              r4 = 0;
              r6 = Reflect.apply(r21, r8, [r18, r4]);
              r11 = 4;
              r12 = Reflect.apply(r21, r8, [r18, r11]);
              r10 = 8;
              r7 = Reflect.apply(r21, r8, [r18, r10]);
              r9 = 12;
              r15 = Reflect.apply(r21, r8, [r18, r9]);
              r21 = r19.length;
              r14 = r21;
              r18 = r1[2];
              r18 = r21 % r18;
              r18 = r21 - r18;
              r3 = r18;
              r22 = r5;
              r21 = 40;
              r25 = r22 - r21;
              if (!(r4 < r18)) { block = 754; continue; }
              r21 = r1[0];
              r18 = r1[1];
              r18 = r18[0];
              r18 = Reflect.apply(r21, r8, [r18]);
              r18 = r18.isLE;
              if (!r18) { block = 266; continue; }
              r21 = r19.byteOffset;
              r18 = r0;
              r18 = r18.byteOffset;
              r21 = r21 | r18;
              r18 = 3;
              r18 = r21 & r18;
              if (r18 === r4) { block = 549; continue; }
            case 266:
              handler = 531;
              r32 = 0;
              r18 = r3;
              r23 = 2;
              r22 = 4096;
              if (!(r4 < r18)) { block = 512; continue; }
            case 287:
              handler = 531;
              r21 = r3;
              r18 = r32;
              r21 = r21 - r18;
              r18 = r22;
              if (r18 < r21) { block = 314; continue; }
              r33 = r3;
              r21 = r32;
              r18 = r33 - r21;
            case 314:
              handler = 531;
              r31 = r18;
              r18 = r18 >>> r23;
              r30 = r18;
              r29 = 0;
              r28 = r32;
              if (!(r4 < r18)) { block = 374; continue; }
            case 333:
              handler = 531;
              r34 = r1[23];
              r21 = r29;
              r33 = r1[26];
              r18 = r28;
              r33 = Reflect.apply(r33, r8, [r19, r18]);
              r34[r21] = r33;
              r21 = H.inc(r21);
              r29 = r21;
              r28 = r18 + r11;
              r18 = r30;
              if (r21 < r18) { block = 333; continue; }
            case 374:
              handler = 531;
              r38 = r1[42];
              r46 = r6;
              r45 = r12;
              r44 = r7;
              r43 = r15;
              r33 = r1[23];
              r18 = r30;
              r39 = r25;
              r47 = void 0;
              r42 = r33;
              r41 = r33;
              r40 = r18;
              r21 = Reflect.apply(r38, r47, [r46, r45, r44, r43, r42, r41, r40, r39]);
              r21 = r1[22];
              r6 = r21[0];
              r12 = r21[1];
              r7 = r21[2];
              r15 = r21[3];
              r27 = 0;
              r26 = r32;
              if (!(r4 < r18)) { block = 489; continue; }
            case 444:
              handler = 531;
              r35 = r1[27];
              r34 = r0;
              r18 = r26;
              r33 = r1[23];
              r21 = r27;
              r33 = r33[r21];
              r33 = Reflect.apply(r35, r8, [r34, r18, r33]);
              r21 = H.inc(r21);
              r27 = r21;
              r26 = r18 + r11;
              r18 = r30;
              if (r21 < r18) { block = 444; continue; }
            case 489:
              handler = 531;
              r21 = r32;
              r18 = r31;
              r21 = r21 + r18;
              r32 = r21;
              r18 = r3;
              if (r21 < r18) { block = 287; continue; }
            case 512:
              handler = 1087;
              r21 = r1[23];
              r18 = r21.fill;
              r18 = Reflect.apply(r18, r21, [r4]);
              block = 754; continue;
            case 531:
              handler = 1087;
              r18 = caught;
              r22 = r1[23];
              r21 = r22.fill;
              r21 = Reflect.apply(r21, r22, [r4]);
              throw r18;
            case 549:
              handler = 1087;
              r24 = 0;
              r18 = r3;
              r23 = 2;
              r22 = globalThis;
              if (!(r4 < r18)) { block = 754; continue; }
            case 566:
              handler = 1087;
              r26 = r3;
              r21 = r24;
              r18 = r1[35];
              r21 = r26 - r21;
              if (r21 > r18) { block = 596; continue; }
              r26 = r3;
              r21 = r24;
              r21 = r26 - r21;
              block = 599; continue;
            case 596:
              handler = 1087;
              r21 = r18;
            case 599:
              handler = 1087;
              r34 = r21 >>> r23;
              r28 = H.globalValue("Int32Array");
              r46 = r19.buffer;
              r26 = r19.byteOffset;
              r18 = r24;
              r45 = r26 + r18;
              r35 = void 0;
              r47 = r35;
              r44 = r34;
              r26 = Reflect.construct(r28, [r46, r45, r44]);
              r29 = H.globalValue("Int32Array");
              r27 = r0;
              r46 = r27.buffer;
              r27 = r27.byteOffset;
              r45 = r27 + r18;
              r36 = void 0;
              r47 = r36;
              r44 = r34;
              r27 = Reflect.construct(r29, [r46, r45, r44]);
              r33 = r1[42];
              r46 = r6;
              r45 = r12;
              r44 = r7;
              r43 = r15;
              r39 = r25;
              r41 = H.isObject(r27) ? r27 : r36;
              r42 = H.isObject(r26) ? r26 : r35;
              r47 = void 0;
              r40 = r34;
              r26 = Reflect.apply(r33, r47, [r46, r45, r44, r43, r42, r41, r40, r39]);
              r26 = r1[22];
              r6 = r26[0];
              r12 = r26[1];
              r7 = r26[2];
              r15 = r26[3];
              r21 = r18 + r21;
              r24 = r21;
              r18 = r3;
              if (r21 < r18) { block = 566; continue; }
            case 754:
              handler = 1087;
              r2 = r2[2];
              if (!r2) { block = 1036; continue; }
              r18 = r14;
              r14 = r3;
              r18 = r18 - r14;
              r13 = r18;
              r14 = r1[2];
              r17 = r14 - r18;
              handler = 1066;
              r20 = 0;
              r14 = r13;
              if (!(r4 < r14)) { block = 832; continue; }
            case 794:
              handler = 1066;
              r21 = r1[24];
              r2 = r21;
              r14 = r20;
              r18 = r3;
              r18 = r18 + r14;
              r18 = r19[r18];
              r21[r14] = r18;
              r18 = H.inc(r14);
              r20 = r18;
              r14 = r13;
              if (r18 < r14) { block = 794; continue; }
            case 832:
              handler = 1066;
              r14 = r13;
              r16 = r14;
              r13 = r1[2];
              if (!(r14 < r13)) { block = 877; continue; }
            case 846:
              handler = 1066;
              r18 = r1[24];
              r2 = r18;
              r13 = r16;
              r14 = r17;
              r18[r13] = r14;
              r14 = H.inc(r13);
              r16 = r14;
              r13 = r1[2];
              if (r14 < r13) { block = 846; continue; }
            case 877:
              handler = 1066;
              r14 = r1[31];
              r17 = r6;
              r16 = r1[26];
              r6 = r1[24];
              r2 = r6;
              r13 = Reflect.apply(r16, r8, [r6, r4]);
              r13 = r17 ^ r13;
              r17 = r12;
              r12 = Reflect.apply(r16, r8, [r6, r11]);
              r12 = r17 ^ r12;
              r17 = r7;
              r7 = Reflect.apply(r16, r8, [r6, r10]);
              r44 = r17 ^ r7;
              r6 = Reflect.apply(r16, r8, [r6, r9]);
              r43 = r15 ^ r6;
              r42 = r5;
              r47 = void 0;
              r46 = r13;
              r45 = r12;
              r5 = Reflect.apply(r14, r47, [r46, r45, r44, r43, r42]);
              r7 = r1[27];
              r6 = r0;
              r5 = r1[22];
              r12 = r5[0];
              r12 = Reflect.apply(r7, r8, [r6, r3, r12]);
              r12 = r5[1];
              r11 = r3 + r11;
              r11 = Reflect.apply(r7, r8, [r6, r11, r12]);
              r11 = r5[2];
              r10 = r3 + r10;
              r10 = Reflect.apply(r7, r8, [r6, r10, r11]);
              r5 = r5[3];
              r3 = r3 + r9;
              r3 = Reflect.apply(r7, r8, [r6, r3, r5]);
              handler = 1087;
              r5 = r2;
              r3 = r5.fill;
              r3 = Reflect.apply(r3, r5, [r4]);
            case 1036:
              handler = -1;
              r5 = r1[21];
              r3 = r5.fill;
              r3 = Reflect.apply(r3, r5, [r4]);
              r5 = r1[22];
              r3 = r5.fill;
              r3 = Reflect.apply(r3, r5, [r4]);
              return r0;
            case 1066:
              handler = 1087;
              r0 = caught;
              r3 = r1[24];
              r2 = r3;
              r2 = r3.fill;
              r2 = Reflect.apply(r2, r3, [r4]);
              throw r0;
            case 1087:
              handler = -1;
              r0 = caught;
              r4 = r1[21];
              r2 = r4.fill;
              r3 = 0;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r1[22];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F21378 · decrypt
  function make21378(env) {
    return H.capture(function decrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg1;
              r5 = arg2;
              r4 = void 0;
              r2 = void 0;
              r3 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r1 = env.p;
              r0 = r1[39];
              r0 = Reflect.apply(r0, r4, [r9, r5]);
              r8 = r9.length;
              handler = 739;
              r0 = env;
              r16 = r1[30];
              r7 = r0[0];
              r6 = r1[21];
              r3 = Reflect.apply(r16, r4, [r7, r6]);
              r6 = null;
              if (!(r5 == r6)) { block = 109; continue; }
              r6 = globalThis;
              r6 = H.globalValue("Uint8Array");
              r7 = void 0;
              r39 = r7;
              r38 = r8;
              r6 = Reflect.construct(r6, [r38]);
              r5 = H.isObject(r6) ? r6 : r7;
            case 109:
              handler = 739;
              r2 = r5;
              r24 = r1[26];
              r7 = r0[1];
              r6 = 0;
              r15 = Reflect.apply(r24, r4, [r7, r6]);
              r16 = 4;
              r14 = Reflect.apply(r24, r4, [r7, r16]);
              r5 = 8;
              r13 = Reflect.apply(r24, r4, [r7, r5]);
              r5 = 12;
              r12 = Reflect.apply(r24, r4, [r7, r5]);
              r5 = r3;
              r3 = 40;
              r11 = r5 - r3;
              if (!(r8 > r6)) { block = 695; continue; }
              r5 = r1[0];
              r3 = r1[1];
              r3 = r3[0];
              r3 = Reflect.apply(r5, r4, [r3]);
              r3 = r3.isLE;
              if (!r3) { block = 231; continue; }
              r5 = r9.byteOffset;
              r3 = r2;
              r3 = r3.byteOffset;
              r5 = r5 | r3;
              r3 = 3;
              r3 = r5 & r3;
              if (r3 === r6) { block = 502; continue; }
            case 231:
              handler = 484;
              r23 = 0;
              r7 = 2;
              r5 = 4096;
              if (!(r6 < r8)) { block = 465; continue; }
            case 249:
              handler = 484;
              r3 = r23;
              r24 = r8 - r3;
              r3 = r5;
              if (r3 < r24) { block = 270; continue; }
              r24 = r23;
              r3 = r8 - r24;
            case 270:
              handler = 484;
              r22 = r3;
              r3 = r3 >>> r7;
              r21 = r3;
              r20 = 0;
              r19 = r23;
              if (!(r6 < r3)) { block = 330; continue; }
            case 289:
              handler = 484;
              r26 = r1[23];
              r24 = r20;
              r25 = r1[26];
              r3 = r19;
              r25 = Reflect.apply(r25, r4, [r9, r3]);
              r26[r24] = r25;
              r24 = H.inc(r24);
              r20 = r24;
              r19 = r3 + r16;
              r3 = r21;
              if (r24 < r3) { block = 289; continue; }
            case 330:
              handler = 484;
              r30 = r1[43];
              r38 = r15;
              r37 = r14;
              r36 = r13;
              r35 = r12;
              r25 = r1[23];
              r3 = r21;
              r31 = r11;
              r39 = void 0;
              r34 = r25;
              r33 = r25;
              r32 = r3;
              r24 = Reflect.apply(r30, r39, [r38, r37, r36, r35, r34, r33, r32, r31]);
              r24 = r1[22];
              r15 = r24[0];
              r14 = r24[1];
              r13 = r24[2];
              r12 = r24[3];
              r18 = 0;
              r17 = r23;
              if (!(r6 < r3)) { block = 445; continue; }
            case 400:
              handler = 484;
              r27 = r1[27];
              r26 = r2;
              r3 = r17;
              r25 = r1[23];
              r24 = r18;
              r25 = r25[r24];
              r25 = Reflect.apply(r27, r4, [r26, r3, r25]);
              r24 = H.inc(r24);
              r18 = r24;
              r17 = r3 + r16;
              r3 = r21;
              if (r24 < r3) { block = 400; continue; }
            case 445:
              handler = 484;
              r24 = r23;
              r3 = r22;
              r3 = r24 + r3;
              r23 = r3;
              if (r3 < r8) { block = 249; continue; }
            case 465:
              handler = 739;
              r5 = r1[23];
              r3 = r5.fill;
              r3 = Reflect.apply(r3, r5, [r6]);
              block = 695; continue;
            case 484:
              handler = 739;
              r3 = caught;
              r7 = r1[23];
              r5 = r7.fill;
              r5 = Reflect.apply(r5, r7, [r6]);
              throw r3;
            case 502:
              handler = 739;
              r10 = 0;
              r7 = 2;
              r5 = globalThis;
              if (!(r6 < r8)) { block = 695; continue; }
            case 516:
              handler = 739;
              r3 = r10;
              r16 = r8 - r3;
              r3 = r1[35];
              if (r16 > r3) { block = 540; continue; }
              r16 = r10;
              r16 = r8 - r16;
              block = 543; continue;
            case 540:
              handler = 739;
              r16 = r3;
            case 543:
              handler = 739;
              r25 = r16 >>> r7;
              r19 = H.globalValue("Int32Array");
              r38 = r9.buffer;
              r17 = r9.byteOffset;
              r3 = r10;
              r37 = r17 + r3;
              r26 = void 0;
              r39 = r26;
              r36 = r25;
              r17 = Reflect.construct(r19, [r38, r37, r36]);
              r20 = H.globalValue("Int32Array");
              r18 = r2;
              r38 = r18.buffer;
              r18 = r18.byteOffset;
              r37 = r18 + r3;
              r27 = void 0;
              r39 = r27;
              r36 = r25;
              r18 = Reflect.construct(r20, [r38, r37, r36]);
              r24 = r1[43];
              r38 = r15;
              r37 = r14;
              r36 = r13;
              r35 = r12;
              r31 = r11;
              r33 = H.isObject(r18) ? r18 : r27;
              r34 = H.isObject(r17) ? r17 : r26;
              r39 = void 0;
              r32 = r25;
              r17 = Reflect.apply(r24, r39, [r38, r37, r36, r35, r34, r33, r32, r31]);
              r17 = r1[22];
              r15 = r17[0];
              r14 = r17[1];
              r13 = r17[2];
              r12 = r17[3];
              r3 = r3 + r16;
              r10 = r3;
              if (r3 < r8) { block = 516; continue; }
            case 695:
              handler = -1;
              r5 = r1[21];
              r3 = r5.fill;
              r3 = Reflect.apply(r3, r5, [r6]);
              r5 = r1[22];
              r3 = r5.fill;
              r3 = Reflect.apply(r3, r5, [r6]);
              r3 = r1[41];
              r0 = r0[2];
              r0 = Reflect.apply(r3, r4, [r2, r0]);
              return r0;
            case 739:
              handler = -1;
              r0 = caught;
              r4 = r1[21];
              r2 = r4.fill;
              r3 = 0;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r1[22];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F21379 · processCfb
  function make21379(env) {
    return H.capture(function processCfb(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = arg1;
            r12 = env.p;
            r20 = r12[0];
            r15 = r12[1];
            r11 = r15[0];
            r8 = void 0;
            r11 = Reflect.apply(r20, r8, [r11]);
            r11 = r11.abytes;
            r11 = Reflect.apply(r11, r8, [r22]);
            r16 = r22.length;
            r11 = r15[0];
            r11 = Reflect.apply(r20, r8, [r11]);
            r13 = r11.getOutput;
            r11 = arg3;
            r11 = Reflect.apply(r13, r8, [r16, r11]);
            r13 = r15[0];
            r13 = Reflect.apply(r20, r8, [r13]);
            r13 = r13.overlapBytes;
            r13 = Reflect.apply(r13, r8, [r22, r11]);
            if (r13) { block = 1163; continue; }
            r13 = env;
            r17 = r13[0];
            r14 = r15[0];
            r14 = Reflect.apply(r20, r8, [r14]);
            r18 = r14.abytes;
            r14 = "aes key";
            r14 = Reflect.apply(r18, r8, [r17, r8, r14]);
            r19 = [16, 24, 32];
            r18 = r19.includes;
            r14 = r17.length;
            r14 = Reflect.apply(r18, r19, [r14]);
            r18 = globalThis;
            if (r14) { block = 195; continue; }
            r21 = H.globalValue("Error");
            r19 = r17.length;
            r14 = "\"aes key\" expected Uint8Array of length 16/24/32, got length=";
            r38 = r14 + r19;
            r19 = void 0;
            r39 = r19;
            r14 = Reflect.construct(r21, [r38]);
            r14 = H.isObject(r14) ? r14 : r19;
            throw r14;
          case 195:
            r21 = H.globalValue("Uint32Array");
            r14 = r17.length;
            r5 = 28;
            r38 = r14 + r5;
            r19 = void 0;
            r39 = r19;
            r14 = Reflect.construct(r21, [r38]);
            r25 = H.isObject(r14) ? r14 : r19;
            r14 = r12[29];
            r14 = Reflect.apply(r14, r8, [r17, r25]);
            r19 = r13[1];
            r14 = [];
            r14[0] = r25;
            r13 = r15[0];
            r13 = Reflect.apply(r20, r8, [r13]);
            r13 = r13.isLE;
            if (!r13) { block = 294; continue; }
            r13 = r15[0];
            r13 = Reflect.apply(r20, r8, [r13]);
            r13 = r13.isAligned32;
            r13 = Reflect.apply(r13, r8, [r19]);
            r21 = r19;
            if (r13) { block = 327; continue; }
          case 294:
            r17 = r14.push;
            r13 = r15[0];
            r13 = Reflect.apply(r20, r8, [r13]);
            r13 = r13.copyBytes;
            r13 = Reflect.apply(r13, r8, [r19]);
            r17 = Reflect.apply(r17, r14, [r13]);
            r21 = r13;
          case 327:
            r13 = r15[0];
            r13 = Reflect.apply(r20, r8, [r13]);
            r13 = r13.isLE;
            if (!r13) { block = 371; continue; }
            r13 = r15[0];
            r13 = Reflect.apply(r20, r8, [r13]);
            r13 = r13.isAligned32;
            r17 = Reflect.apply(r13, r8, [r22]);
            r13 = r22;
            if (r17) { block = 404; continue; }
          case 371:
            r19 = r14.push;
            r17 = r15[0];
            r17 = Reflect.apply(r20, r8, [r17]);
            r17 = r17.copyBytes;
            r17 = Reflect.apply(r17, r8, [r22]);
            r19 = Reflect.apply(r19, r14, [r17]);
            r13 = r17;
          case 404:
            r19 = arg2;
            r17 = r15[0];
            r17 = Reflect.apply(r20, r8, [r17]);
            r17 = r17.u32;
            r27 = Reflect.apply(r17, r8, [r13]);
            r17 = r15[0];
            r17 = Reflect.apply(r20, r8, [r17]);
            r17 = r17.u32;
            r17 = Reflect.apply(r17, r8, [r11]);
            r29 = r27;
            if (!r19) { block = 456; continue; }
            r29 = r17;
          case 456:
            r19 = r15[0];
            r19 = Reflect.apply(r20, r8, [r19]);
            r19 = r19.u32;
            r19 = Reflect.apply(r19, r8, [r21]);
            r21 = r15[0];
            r21 = Reflect.apply(r20, r8, [r21]);
            r21 = r21.swap32IfBE;
            r21 = Reflect.apply(r21, r8, [r27]);
            r15 = r15[0];
            r15 = Reflect.apply(r20, r8, [r15]);
            r15 = r15.swap32IfBE;
            r15 = Reflect.apply(r15, r8, [r19]);
            r15 = r19[0];
            r20 = r19[1];
            r26 = r19[2];
            r28 = r19[3];
            r19 = r27.length;
            r6 = 4;
            r9 = r6 <= r19;
            r5 = 0;
            r4 = 1;
            r7 = 2;
            r3 = 3;
            r0 = 0;
            r19 = r15;
            r24 = r28;
            r23 = r26;
            r22 = r20;
            r21 = r19;
            if (!r9) { block = 750; continue; }
          case 578:
            r15 = r12[32];
            r39 = void 0;
            r38 = r25;
            r37 = r19;
            r36 = r20;
            r35 = r26;
            r34 = r28;
            r15 = Reflect.apply(r15, r39, [r38, r37, r36, r35, r34]);
            r33 = r15.s0;
            r32 = r15.s1;
            r31 = r15.s2;
            r30 = r15.s3;
            r1 = r0 + r5;
            r15 = r27[r1];
            r15 = r15 ^ r33;
            r17[r1] = r15;
            r1 = r0 + r4;
            r15 = r27[r1];
            r15 = r15 ^ r32;
            r17[r1] = r15;
            r2 = r0 + r7;
            r15 = r27[r2];
            r15 = r15 ^ r31;
            r17[r2] = r15;
            r2 = r0 + r3;
            r15 = r27[r2];
            r15 = r15 ^ r30;
            r17[r2] = r15;
            r19 = r29[r0];
            r2 = r1 + r4;
            r20 = r29[r1];
            r1 = r2 + r4;
            r26 = r29[r2];
            r2 = r1 + r4;
            r28 = r29[r1];
            r15 = r27.length;
            r1 = r2 + r6;
            r0 = r2;
            r24 = r28;
            r23 = r26;
            r22 = r20;
            r21 = r19;
            if (r1 <= r15) { block = 578; continue; }
          case 750:
            r9 = r12[2];
            r19 = H.globalValue("Math");
            r15 = r19.floor;
            r20 = r27.length;
            r10 = r12[3];
            r1 = r20 / r10;
            r15 = Reflect.apply(r15, r19, [r1]);
            r1 = r9 * r15;
            if (!(r1 < r16)) { block = 1056; continue; }
            r19 = r12[0];
            r15 = r12[1];
            r20 = r15[0];
            r20 = Reflect.apply(r19, r8, [r20]);
            r20 = r20.isLE;
            if (r20) { block = 855; continue; }
            r20 = r15[0];
            r20 = Reflect.apply(r19, r8, [r20]);
            r26 = r20.swap32IfBE;
            r20 = r27.subarray;
            r0 = r1 / r6;
            r20 = Reflect.apply(r20, r27, [r0]);
            r20 = Reflect.apply(r26, r8, [r20]);
          case 855:
            r20 = r12[32];
            r39 = void 0;
            r38 = r25;
            r37 = r21;
            r36 = r22;
            r35 = r23;
            r34 = r24;
            r20 = Reflect.apply(r20, r39, [r38, r37, r36, r35, r34]);
            r24 = r20.s0;
            r23 = r20.s1;
            r22 = r20.s2;
            r20 = r20.s3;
            r21 = H.globalValue("Uint32Array");
            r18 = [];
            r18[0] = r24;
            r18[1] = r23;
            r18[2] = r22;
            r18[3] = r20;
            r20 = void 0;
            r39 = r20;
            r38 = r18;
            r18 = Reflect.construct(r21, [r38]);
            r18 = H.isObject(r18) ? r18 : r20;
            r20 = r15[0];
            r20 = Reflect.apply(r19, r8, [r20]);
            r20 = r20.swap32IfBE;
            r20 = Reflect.apply(r20, r8, [r18]);
            r15 = r15[0];
            r15 = Reflect.apply(r19, r8, [r15]);
            r15 = r15.u8;
            r15 = Reflect.apply(r15, r8, [r18]);
            r9 = r1 < r16;
            r3 = 0;
            r0 = r1;
            if (!r9) { block = 1028; continue; }
          case 1000:
            r19 = r13[r0];
            r18 = r15[r3];
            r18 = r19 ^ r18;
            r11[r0] = r18;
            r0 = r0 + r4;
            r3 = r3 + r4;
            if (r0 < r16) { block = 1000; continue; }
          case 1028:
            r16 = r12[0];
            r13 = r12[1];
            r13 = r13[0];
            r13 = Reflect.apply(r16, r8, [r13]);
            r13 = r13.clean;
            r13 = Reflect.apply(r13, r8, [r15]);
          case 1056:
            r13 = r12[0];
            r12 = r12[1];
            r15 = r12[0];
            r15 = Reflect.apply(r13, r8, [r15]);
            r15 = r15.isLE;
            if (r15) { block = 1118; continue; }
            r15 = r12[0];
            r15 = Reflect.apply(r13, r8, [r15]);
            r16 = r15.swap32IfBE;
            r15 = r17.subarray;
            r1 = r1 / r6;
            r15 = Reflect.apply(r15, r17, [r5, r1]);
            r15 = Reflect.apply(r16, r8, [r15]);
          case 1118:
            r12 = r12[0];
            r12 = Reflect.apply(r13, r8, [r12]);
            r13 = r12.clean;
            r12 = [];
            r38 = r12;
            r37 = r14;
            r36 = 0;
            r5 = H.append(r38, r37, r36);
            r38 = r13;
            r37 = r12;
            r36 = void 0;
            r12 = Reflect.apply(r38, r36, r37);
            return r11;
          case 1163:
            r11 = globalThis;
            r13 = H.globalValue("RangeError");
            r12 = void 0;
            r38 = "overlapping src and dst not supported";
            r39 = r12;
            r11 = Reflect.construct(r13, [r38]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
        }
      }
    }, env);
  }

  // F21380 · encrypt
  function make21380(env) {
    return H.capture(function encrypt(arg1, arg2) {
      const value = env[2];
      return value(arg1, true, arg2);
    }, env);
  }

  // F21381 · decrypt
  function make21381(env) {
    return H.capture(function decrypt(arg1, arg2) {
      const value = env[2];
      return value(arg1, false, arg2);
    }, env);
  }

  // F21382 · initGcm
  function make21382(env) {
    return H.capture(function initGcm(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      r14 = env;
      r11 = r14[2];
      r20 = 0;
      if (r11) {
        r20 = r11.length;
      }
      r13 = arg1;
      r11 = arg2;
      r15 = env.p;
      r12 = r15[31];
      r9 = void 0;
      r31 = void 0;
      r30 = 0;
      r29 = 0;
      r28 = 0;
      r27 = 0;
      r26 = r13;
      r10 = Reflect.apply(r12, r31, [r30, r29, r28, r27, r26]);
      r10 = r14[4];
      r11 = r11 + r20;
      if (!(r10)) {
        r16 = r14[1];
        r16 = r16.length;
        r24 = r11 + r16;
      } else {
        r24 = r11;
      }
      r23 = r15[0];
      r16 = r15[1];
      r11 = r16[1];
      r11 = Reflect.apply(r23, r9, [r11]);
      r22 = r11._ghashScratchInit;
      r11 = r16[0];
      r11 = Reflect.apply(r23, r9, [r11]);
      r18 = r11.byteSwap;
      r11 = r15[22];
      r17 = r11[0];
      r21 = Reflect.apply(r18, r9, [r17]);
      r17 = r16[0];
      r17 = Reflect.apply(r23, r9, [r17]);
      r18 = r17.byteSwap;
      r17 = r11[1];
      r29 = Reflect.apply(r18, r9, [r17]);
      r17 = r16[0];
      r17 = Reflect.apply(r23, r9, [r17]);
      r18 = r17.byteSwap;
      r17 = r11[2];
      r28 = Reflect.apply(r18, r9, [r17]);
      r17 = r16[0];
      r17 = Reflect.apply(r23, r9, [r17]);
      r25 = r17.byteSwap;
      r17 = r11[3];
      r27 = Reflect.apply(r25, r9, [r17]);
      r31 = void 0;
      r30 = r21;
      r26 = r24;
      r21 = Reflect.apply(r22, r31, [r30, r29, r28, r27, r26]);
      if (!(r10)) {
        r17 = r16[1];
        r17 = Reflect.apply(r23, r9, [r17]);
        r18 = r17._ghashScratchUpdate;
        r17 = r14[1];
        r10 = false;
        r18 = Reflect.apply(r18, r9, [r21, r17, r10]);
        r17 = r17.length;
        r0 = 8;
        r0 = r17 * r0;
        r17 = r16[1];
        r17 = Reflect.apply(r23, r9, [r17]);
        r17 = r17._ghashScratchWord;
        r18 = globalThis;
        r19 = H.globalValue("Math");
        r18 = r19.floor;
        r2 = 4294967296.0;
        r2 = r0 / r2;
        r18 = Reflect.apply(r18, r19, [r2]);
        r27 = r18 | 0;
        r26 = r0 | 0;
        r31 = void 0;
        r30 = r21;
        r29 = 0;
        r28 = 0;
        r17 = Reflect.apply(r17, r31, [r30, r29, r28, r27, r26]);
        r17 = r16[1];
        r17 = Reflect.apply(r23, r9, [r17]);
        r17 = r17._ghashScratchState;
        r22 = Reflect.apply(r17, r9, []);
        r17 = r16[0];
        r17 = Reflect.apply(r23, r9, [r17]);
        r18 = r17.byteSwap;
        r17 = r22[0];
        r19 = Reflect.apply(r18, r9, [r17]);
        r17 = r16[0];
        r17 = Reflect.apply(r23, r9, [r17]);
        r18 = r17.byteSwap;
        r17 = r22[1];
        r18 = Reflect.apply(r18, r9, [r17]);
        r17 = r16[0];
        r17 = Reflect.apply(r23, r9, [r17]);
        r24 = r17.byteSwap;
        r17 = r22[2];
        r17 = Reflect.apply(r24, r9, [r17]);
        r24 = r16[0];
        r24 = Reflect.apply(r23, r9, [r24]);
        r24 = r24.byteSwap;
        r22 = r22[3];
        r22 = Reflect.apply(r24, r9, [r22]);
        r24 = r16[1];
        r24 = Reflect.apply(r23, r9, [r24]);
        r24 = r24._ghashScratchReset;
        r24 = Reflect.apply(r24, r9, []);
      } else {
        r15 = r15[26];
        r14 = r14[1];
        if (!(typeof r15 === "function")) {
          r30 = "Trying to call a non-function";
          r24 = H.invalid(r30);
        }
        r24 = r14[0];
        r25 = r14[1];
        r3 = 8;
        r0 = r25 << r3;
        r5 = r24 | r0;
        r24 = r14[2];
        r1 = 16;
        r0 = r24 << r1;
        r24 = r14[3];
        r4 = 24;
        r6 = r24 << r4;
        if (!(typeof r15 === "function")) {
          r30 = "Trying to call a non-function";
          r24 = H.invalid(r30);
        }
        r24 = r14[4];
        r25 = r14[5];
        r2 = r25 << r3;
        r7 = r24 | r2;
        r24 = r14[6];
        r2 = r24 << r1;
        r24 = r14[7];
        r8 = r24 << r4;
        if (!(typeof r15 === "function")) {
          r30 = "Trying to call a non-function";
          r15 = H.invalid(r30);
        }
        r0 = r5 | r0;
        r19 = r0 | r6;
        r2 = r7 | r2;
        r18 = r2 | r8;
        r15 = r14[8];
        r24 = r14[9];
        r3 = r24 << r3;
        r3 = r15 | r3;
        r15 = r14[10];
        r1 = r15 << r1;
        r14 = r14[11];
        r4 = r14 << r4;
        r1 = r3 | r1;
        r17 = r1 | r4;
        r22 = 16777216;
      }
      r31 = void 0;
      r30 = r19;
      r29 = r18;
      r28 = r17;
      r27 = r22;
      r26 = r13;
      r10 = Reflect.apply(r12, r31, [r30, r29, r28, r27, r26]);
      r12 = r16[0];
      r12 = Reflect.apply(r23, r9, [r12]);
      r13 = r12.byteSwap;
      r12 = r11[0];
      r15 = Reflect.apply(r13, r9, [r12]);
      r12 = r16[0];
      r12 = Reflect.apply(r23, r9, [r12]);
      r13 = r12.byteSwap;
      r12 = r11[1];
      r14 = Reflect.apply(r13, r9, [r12]);
      r12 = r16[0];
      r12 = Reflect.apply(r23, r9, [r12]);
      r13 = r12.byteSwap;
      r12 = r11[2];
      r13 = Reflect.apply(r13, r9, [r12]);
      r12 = r16[0];
      r12 = Reflect.apply(r23, r9, [r12]);
      r12 = r12.byteSwap;
      r11 = r11[3];
      r12 = Reflect.apply(r12, r9, [r11]);
      r11 = r16[0];
      r11 = Reflect.apply(r23, r9, [r11]);
      r11 = r11.byteSwap;
      r16 = r16[0];
      r16 = Reflect.apply(r23, r9, [r16]);
      r16 = r16.byteSwap;
      r16 = Reflect.apply(r16, r9, [r22]);
      r0 = 1;
      r16 = r16 + r0;
      r0 = r16 >>> 0;
      r16 = Reflect.apply(r11, r9, [r0]);
      r11 = {wipeLen: null, aadLen: null, j0: null, j1: null, j2: null, c3: null, tm0: null, tm1: null, tm2: null, tm3: null};
      r11.wipeLen = r21;
      r11.aadLen = r20;
      r11.j0 = r19;
      r11.j1 = r18;
      r11.j2 = r17;
      r11.c3 = r16;
      r11.tm0 = r15;
      r11.tm1 = r14;
      r11.tm2 = r13;
      r11.tm3 = r12;
      return r11;
    }, env);
  }

  // F21383 · encrypt
  function make21383(env) {
    return H.capture(function encrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r18 = arg1;
              r3 = void 0;
              r1 = void 0;
              r0 = void 0;
              r4 = void 0;
              r5 = void 0;
              r11 = r18.length;
              r6 = 0;
              r1 = 0;
              handler = 403;
              r7 = env;
              r2 = env.p;
              r10 = r2[29];
              r9 = r7[0];
              r8 = r2[21];
              r17 = Reflect.apply(r10, r3, [r9, r8]);
              r8 = globalThis;
              r10 = H.globalValue("Uint8Array");
              r8 = r7[3];
              r27 = r11 + r8;
              r9 = void 0;
              r28 = r9;
              r8 = Reflect.construct(r10, [r27]);
              r10 = H.isObject(r8) ? r8 : r9;
              r0 = r10;
              r8 = r7[5];
              r8 = Reflect.apply(r8, r3, [r17, r11]);
              r4 = r8;
              r1 = r8.wipeLen;
              r9 = r10.subarray;
              r16 = Reflect.apply(r9, r10, [r6, r11]);
              r5 = r16;
              r15 = r2[36];
              r24 = r8.j0;
              r23 = r8.j1;
              r22 = r8.j2;
              r21 = r8.c3;
              r25 = true;
              r10 = false;
              r28 = void 0;
              r27 = r17;
              r26 = false;
              r20 = r18;
              r19 = r16;
              r8 = Reflect.apply(r15, r28, [r27, r26, r25, r24, r23, r22, r21, r20, r19]);
              r9 = r7[2];
              if (!r9) { block = 215; continue; }
              r7 = r4;
              r7 = r7.aadLen;
              if (!r7) { block = 215; continue; }
              r8 = r2[0];
              r7 = r2[1];
              r7 = r7[1];
              r7 = Reflect.apply(r8, r3, [r7]);
              r8 = r7._ghashScratchUpdate;
              r7 = r1;
              r7 = Reflect.apply(r8, r3, [r7, r9, r10]);
            case 215:
              handler = 403;
              if (!r11) { block = 251; continue; }
              r8 = r2[0];
              r7 = r2[1];
              r7 = r7[1];
              r7 = Reflect.apply(r8, r3, [r7]);
              r8 = r7._ghashScratchUpdate;
              r7 = r1;
              r5 = Reflect.apply(r8, r3, [r7, r5, r10]);
            case 251:
              handler = 403;
              r8 = r2[44];
              r27 = r1;
              r26 = r4.aadLen;
              r28 = void 0;
              r25 = r11;
              r24 = false;
              r5 = Reflect.apply(r8, r28, [r27, r26, r25, r24]);
              r7 = r2[0];
              r5 = r2[1];
              r5 = r5[1];
              r5 = Reflect.apply(r7, r3, [r5]);
              r9 = r5._ghashScratchDigest;
              r25 = r4.tm0;
              r24 = r4.tm1;
              r23 = r4.tm2;
              r22 = r4.tm3;
              r28 = void 0;
              r27 = r0;
              r26 = r11;
              r21 = false;
              r4 = Reflect.apply(r9, r28, [r27, r26, r25, r24, r23, r22, r21]);
              handler = -1;
              r5 = r2[21];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r5 = r2[22];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r4 = r1;
              if (!r4) { block = 401; continue; }
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[1];
              r2 = Reflect.apply(r4, r3, [r2]);
              r4 = r2._ghashScratchWipe;
              r2 = r1;
              r2 = Reflect.apply(r4, r3, [r2]);
            case 401:
              handler = -1;
              return r0;
            case 403:
              handler = -1;
              r0 = caught;
              r2 = env.p;
              r5 = r2[21];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r5 = r2[22];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r4 = r1;
              if (!r4) { block = 470; continue; }
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[1];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2._ghashScratchWipe;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 470:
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

  // F21384 · decrypt
  function make21384(env) {
    return H.capture(function decrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r3 = void 0;
              r1 = void 0;
              r5 = void 0;
              r4 = void 0;
              r0 = r7.subarray;
              r2 = -16;
              r6 = 0;
              r13 = Reflect.apply(r0, r7, [r6, r2]);
              r0 = r7.subarray;
              r9 = Reflect.apply(r0, r7, [r2]);
              r8 = r13.length;
              r1 = 0;
              handler = 494;
              r0 = env;
              r2 = env.p;
              r11 = r2[29];
              r10 = r0[0];
              r7 = r2[21];
              r10 = Reflect.apply(r11, r3, [r10, r7]);
              r5 = r10;
              r7 = r0[5];
              r7 = Reflect.apply(r7, r3, [r10, r8]);
              r4 = r7;
              r1 = r7.wipeLen;
              r11 = r0[2];
              if (!r11) { block = 149; continue; }
              r0 = r4;
              r0 = r0.aadLen;
              if (!r0) { block = 149; continue; }
              r7 = r2[0];
              r0 = r2[1];
              r0 = r0[1];
              r0 = Reflect.apply(r7, r3, [r0]);
              r10 = r0._ghashScratchUpdate;
              r7 = r1;
              r0 = false;
              r0 = Reflect.apply(r10, r3, [r7, r11, r0]);
            case 149:
              handler = 494;
              if (!r8) { block = 187; continue; }
              r7 = r2[0];
              r0 = r2[1];
              r0 = r0[1];
              r0 = Reflect.apply(r7, r3, [r0]);
              r10 = r0._ghashScratchUpdate;
              r7 = r1;
              r0 = false;
              r0 = Reflect.apply(r10, r3, [r7, r13, r0]);
            case 187:
              handler = 494;
              r11 = r2[44];
              r24 = r1;
              r0 = r4;
              r23 = r0.aadLen;
              r25 = void 0;
              r22 = r8;
              r21 = false;
              r7 = Reflect.apply(r11, r25, [r24, r23, r22, r21]);
              r10 = r2[0];
              r7 = r2[1];
              r7 = r7[1];
              r7 = Reflect.apply(r10, r3, [r7]);
              r15 = r7._ghashScratchDigest;
              r24 = r2[25];
              r22 = r0.tm0;
              r21 = r0.tm1;
              r20 = r0.tm2;
              r19 = r0.tm3;
              r25 = void 0;
              r23 = 0;
              r18 = false;
              r0 = Reflect.apply(r15, r25, [r24, r23, r22, r21, r20, r19, r18]);
              r7 = r2[0];
              r0 = r2[1];
              r0 = r0[0];
              r0 = Reflect.apply(r7, r3, [r0]);
              r7 = r0.equalBytes;
              r0 = r2[25];
              r7 = Reflect.apply(r7, r3, [r0, r9]);
              r0 = globalThis;
              if (r7) { block = 342; continue; }
              r10 = H.globalValue("Error");
              r9 = void 0;
              r24 = "aes-gcm: invalid tag";
              r25 = r9;
              r7 = Reflect.construct(r10, [r24]);
              r7 = H.isObject(r7) ? r7 : r9;
              throw r7;
            case 342:
              handler = 494;
              r0 = H.globalValue("Uint8Array");
              r7 = void 0;
              r25 = r7;
              r24 = r8;
              r0 = Reflect.construct(r0, [r24]);
              r0 = H.isObject(r0) ? r0 : r7;
              r11 = r2[36];
              r24 = r5;
              r21 = r4.j0;
              r20 = r4.j1;
              r19 = r4.j2;
              r18 = r4.c3;
              r22 = true;
              r25 = void 0;
              r23 = false;
              r17 = r13;
              r16 = r0;
              r4 = Reflect.apply(r11, r25, [r24, r23, r22, r21, r20, r19, r18, r17, r16]);
              handler = -1;
              r5 = r2[21];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r5 = r2[22];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r5 = r2[25];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r4 = r1;
              if (!r4) { block = 492; continue; }
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[1];
              r2 = Reflect.apply(r4, r3, [r2]);
              r4 = r2._ghashScratchWipe;
              r2 = r1;
              r2 = Reflect.apply(r4, r3, [r2]);
            case 492:
              handler = -1;
              return r0;
            case 494:
              handler = -1;
              r0 = caught;
              r2 = env.p;
              r5 = r2[21];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r5 = r2[22];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r5 = r2[25];
              r4 = r5.fill;
              r4 = Reflect.apply(r4, r5, [r6]);
              r4 = r1;
              if (!r4) { block = 575; continue; }
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[1];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2._ghashScratchWipe;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 575:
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

  // F21385
  function make21385(env) {
    return H.capture(function fn21385(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r4 = arg1;
      r3 = globalThis;
      r7 = H.globalValue("Number");
      r5 = r7.isSafeInteger;
      r5 = Reflect.apply(r5, r7, [r4]);
      if (r5) {
        r0 = r6[1];
        if (!(r0 > r4)) {
          r0 = r6[2];
          if (!(r4 > r0)) {
            r2 = void 0;
            return r2;
          }
        }
      }
      r1 = r6[1];
      r0 = r6[2];
      r5 = H.globalValue("Error");
      r6 = r6[0];
      r9 = r6 + "";
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = "], got ";
      r6 = ": expected value in range ";
      r10 = "..";
      r3 = "[";
      r3 = r3 + r1;
      r3 = r3 + r10;
      r3 = r3 + r0;
      r3 = Reflect.apply(r8, r9, [r6, r3, r7]);
      r13 = r3 + r4;
      r4 = void 0;
      r14 = r4;
      r3 = Reflect.construct(r5, [r13]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F21386 · deriveKeysIntoXK
  function make21386(env) {
    return H.capture(function deriveKeysIntoXK() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r15 = env;
              r9 = void 0;
              r1 = void 0;
              r4 = void 0;
              r5 = void 0;
              r6 = void 0;
              r14 = void 0;
              r13 = void 0;
              r0 = env.p;
              r7 = r0[29];
              r2 = r15[0];
              r3 = r0[21];
              r7 = Reflect.apply(r7, r9, [r2, r3]);
              r3 = globalThis;
              r8 = H.globalValue("Uint8Array");
              r24 = r2.length;
              r3 = void 0;
              r25 = r3;
              r2 = Reflect.construct(r8, [r24]);
              r3 = H.isObject(r2) ? r2 : r3;
              handler = 377;
              r19 = r0[31];
              r18 = r15[5];
              r16 = r15[6];
              r10 = r15[7];
              r2 = 0;
              r25 = void 0;
              r24 = 0;
              r23 = r18;
              r22 = r16;
              r21 = r10;
              r20 = r7;
              r8 = Reflect.apply(r19, r25, [r24, r23, r22, r21, r20]);
              r8 = r0[22];
              r12 = r8[0];
              r17 = r8[1];
              r11 = 1;
              r24 = r11;
              r23 = r18;
              r22 = r16;
              r21 = r10;
              r20 = r7;
              r10 = Reflect.apply(r19, r25, [r24, r23, r22, r21, r20]);
              r16 = r8[0];
              r10 = r8[1];
              r8 = r12 & r11;
              r19 = r12 >>> r11;
              r12 = 31;
              r18 = r17 << r12;
              r1 = r19 | r18;
              r18 = r17 >>> r11;
              r17 = r16 << r12;
              r4 = r18 | r17;
              r16 = r16 >>> r11;
              r12 = r10 << r12;
              r5 = r16 | r12;
              r10 = r10 >>> r11;
              r11 = 3774873600.0;
              r8 = -r8;
              r8 = r11 & r8;
              r6 = r10 ^ r8;
              r14 = 0;
              r13 = 2;
              r8 = r3.length;
              r12 = 4;
              r11 = 8;
              if (!(r2 < r8)) { block = 321; continue; }
            case 234:
              handler = 377;
              r18 = r0[31];
              r8 = r13;
              r23 = r15[5];
              r22 = r15[6];
              r21 = r15[7];
              r25 = void 0;
              r24 = r8;
              r20 = r7;
              r10 = Reflect.apply(r18, r25, [r24, r23, r22, r21, r20]);
              r18 = r0[27];
              r10 = r14;
              r16 = r0[22];
              r17 = r16[0];
              r17 = Reflect.apply(r18, r9, [r3, r10, r17]);
              r17 = r16[1];
              r16 = r10 + r12;
              r16 = Reflect.apply(r18, r9, [r3, r16, r17]);
              r10 = r10 + r11;
              r14 = r10;
              r13 = H.inc(r8);
              r8 = r3.length;
              if (r10 < r8) { block = 234; continue; }
            case 321:
              handler = 377;
              r8 = r0[29];
              r0 = r0[21];
              r0 = Reflect.apply(r8, r9, [r3, r0]);
              r0 = {tw: null, h0: null, h1: null, h2: null, h3: null};
              r0.tw = r7;
              r0.h0 = r6;
              r0.h1 = r5;
              r0.h2 = r4;
              r0.h3 = r1;
              handler = -1;
              r1 = r3.fill;
              r1 = Reflect.apply(r1, r3, [r2]);
              return r0;
            case 377:
              handler = -1;
              r0 = caught;
              r2 = r3.fill;
              r1 = 0;
              r1 = Reflect.apply(r2, r3, [r1]);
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

  // F21387 · computeSivTagXK
  function make21387(env) {
    return H.capture(function computeSivTagXK(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r9 = r5[1];
              r10 = 0;
              if (!r9) { block = 17; continue; }
              r10 = r9.length;
            case 17:
              handler = -1;
              r13 = arg2;
              r17 = arg3;
              r16 = arg4;
              r15 = arg5;
              r0 = arg6;
              r6 = env.p;
              r4 = r6[0];
              r1 = r6[1];
              r2 = r1[1];
              r3 = void 0;
              r2 = Reflect.apply(r4, r3, [r2]);
              r7 = r2._ghashScratchInit;
              r2 = r0.length;
              r14 = r2 + r10;
              r19 = void 0;
              r18 = r13;
              r2 = Reflect.apply(r7, r19, [r18, r17, r16, r15, r14]);
              handler = 267;
              if (!r9) { block = 108; continue; }
              if (!r10) { block = 108; continue; }
              r7 = r1[1];
              r7 = Reflect.apply(r4, r3, [r7]);
              r8 = r7._ghashScratchUpdate;
              r7 = true;
              r7 = Reflect.apply(r8, r3, [r2, r9, r7]);
            case 108:
              handler = 267;
              r7 = r0.length;
              if (!r7) { block = 140; continue; }
              r7 = r1[1];
              r7 = Reflect.apply(r4, r3, [r7]);
              r8 = r7._ghashScratchUpdate;
              r7 = true;
              r7 = Reflect.apply(r8, r3, [r2, r0, r7]);
            case 140:
              handler = 267;
              r14 = arg1;
              r8 = r6[44];
              r16 = r0.length;
              r15 = true;
              r19 = void 0;
              r18 = r2;
              r17 = r10;
              r0 = Reflect.apply(r8, r19, [r18, r17, r16, r15]);
              r0 = r1[1];
              r0 = Reflect.apply(r4, r3, [r0]);
              r0 = r0._ghashScratchState;
              r0 = Reflect.apply(r0, r3, []);
              r8 = r6[31];
              r7 = r0[3];
              r6 = r5[5];
              r18 = r7 ^ r6;
              r10 = r0[2];
              r6 = r5[6];
              r17 = r10 ^ r6;
              r10 = r0[1];
              r5 = r5[7];
              r16 = r10 ^ r5;
              r10 = r0[0];
              r0 = 2147483647;
              r15 = r10 & r0;
              r19 = void 0;
              r0 = Reflect.apply(r8, r19, [r18, r17, r16, r15, r14]);
              handler = -1;
              r0 = r1[1];
              r0 = Reflect.apply(r4, r3, [r0]);
              r0 = r0._ghashScratchWipe;
              r0 = Reflect.apply(r0, r3, [r2]);
              return r3;
            case 267:
              handler = -1;
              r0 = caught;
              r1 = r1[1];
              r1 = Reflect.apply(r4, r3, [r1]);
              r1 = r1._ghashScratchWipe;
              r1 = Reflect.apply(r1, r3, [r2]);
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

  // F21388 · encrypt
  function make21388(env) {
    return H.capture(function encrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r12 = arg1;
              r2 = r1[3];
              r0 = r12.length;
              r11 = void 0;
              r0 = Reflect.apply(r2, r11, [r0]);
              r4 = r12.length;
              handler = 287;
              r0 = r1[8];
              r0 = Reflect.apply(r0, r11, []);
              r10 = r0.tw;
              r20 = r0.h0;
              r19 = r0.h1;
              r18 = r0.h2;
              r17 = r0.h3;
              r0 = globalThis;
              r8 = H.globalValue("Uint8Array");
              r0 = r1[2];
              r21 = r4 + r0;
              r7 = void 0;
              r22 = r7;
              r0 = Reflect.construct(r8, [r21]);
              r0 = H.isObject(r0) ? r0 : r7;
              r1 = r1[9];
              r22 = void 0;
              r21 = r10;
              r16 = r12;
              r1 = Reflect.apply(r1, r22, [r21, r20, r19, r18, r17, r16]);
              r1 = env.p;
              r2 = r1[22];
              r9 = r2[0];
              r2 = r1[22];
              r8 = r2[1];
              r2 = r1[22];
              r7 = r2[2];
              r2 = r1[22];
              r3 = r2[3];
              r5 = r1[27];
              r2 = Reflect.apply(r5, r11, [r0, r4, r9]);
              r2 = 4;
              r2 = r4 + r2;
              r2 = Reflect.apply(r5, r11, [r0, r2, r8]);
              r2 = 8;
              r2 = r4 + r2;
              r2 = Reflect.apply(r5, r11, [r0, r2, r7]);
              r2 = 12;
              r2 = r4 + r2;
              r2 = Reflect.apply(r5, r11, [r0, r2, r3]);
              r6 = r1[36];
              r2 = 2147483648.0;
              r15 = r3 | r2;
              r2 = r0.subarray;
              r3 = 0;
              r13 = Reflect.apply(r2, r0, [r3, r4]);
              r22 = void 0;
              r21 = r10;
              r20 = true;
              r19 = true;
              r18 = r9;
              r17 = r8;
              r16 = r7;
              r14 = r12;
              r2 = Reflect.apply(r6, r22, [r21, r20, r19, r18, r17, r16, r15, r14, r13]);
              handler = -1;
              r4 = r1[21];
              r2 = r4.fill;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r1[22];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
              return r0;
            case 287:
              handler = -1;
              r0 = caught;
              r1 = env.p;
              r4 = r1[21];
              r2 = r4.fill;
              r3 = 0;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r1[22];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F21389 · decrypt
  function make21389(env) {
    return H.capture(function decrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r5 = arg1;
              r6 = void 0;
              r0 = void 0;
              r2 = r4[4];
              r1 = r5.length;
              r1 = Reflect.apply(r2, r6, [r1]);
              r1 = r5.subarray;
              r2 = -16;
              r3 = 0;
              r22 = Reflect.apply(r1, r5, [r3, r2]);
              r1 = r5.subarray;
              r9 = Reflect.apply(r1, r5, [r2]);
              handler = 439;
              r1 = r4[8];
              r1 = Reflect.apply(r1, r6, []);
              r15 = r1.tw;
              r14 = r1.h0;
              r13 = r1.h1;
              r12 = r1.h2;
              r7 = r1.h3;
              r2 = globalThis;
              r8 = H.globalValue("Uint8Array");
              r32 = r22.length;
              r5 = void 0;
              r33 = r5;
              r1 = Reflect.construct(r8, [r32]);
              r5 = H.isObject(r1) ? r1 : r5;
              r0 = r5;
              r1 = env.p;
              r21 = r1[36];
              r16 = r1[26];
              r29 = Reflect.apply(r16, r6, [r9, r3]);
              r11 = 4;
              r28 = Reflect.apply(r16, r6, [r9, r11]);
              r10 = 8;
              r27 = Reflect.apply(r16, r6, [r9, r10]);
              r8 = 12;
              r23 = Reflect.apply(r16, r6, [r9, r8]);
              r16 = 2147483648.0;
              r26 = r23 | r16;
              r33 = void 0;
              r32 = r15;
              r31 = true;
              r30 = true;
              r25 = r22;
              r24 = r5;
              r16 = Reflect.apply(r21, r33, [r32, r31, r30, r29, r28, r27, r26, r25, r24]);
              r4 = r4[9];
              r32 = r15;
              r31 = r14;
              r30 = r13;
              r29 = r12;
              r28 = r7;
              r27 = r5;
              r4 = Reflect.apply(r4, r33, [r32, r31, r30, r29, r28, r27]);
              r7 = r1[27];
              r5 = r1[25];
              r4 = r1[22];
              r4 = r4[0];
              r4 = Reflect.apply(r7, r6, [r5, r3, r4]);
              r5 = r1[25];
              r4 = r1[22];
              r4 = r4[1];
              r4 = Reflect.apply(r7, r6, [r5, r11, r4]);
              r5 = r1[25];
              r4 = r1[22];
              r4 = r4[2];
              r4 = Reflect.apply(r7, r6, [r5, r10, r4]);
              r5 = r1[25];
              r4 = r1[22];
              r4 = r4[3];
              r4 = Reflect.apply(r7, r6, [r5, r8, r4]);
              r5 = r1[0];
              r4 = r1[1];
              r7 = r4[0];
              r7 = Reflect.apply(r5, r6, [r7]);
              r8 = r7.equalBytes;
              r7 = r1[25];
              r7 = Reflect.apply(r8, r6, [r9, r7]);
              if (r7) { block = 395; continue; }
              r4 = r4[0];
              r4 = Reflect.apply(r5, r6, [r4]);
              r5 = r4.clean;
              r4 = r0;
              r4 = Reflect.apply(r5, r6, [r4]);
              r5 = H.globalValue("Error");
              r4 = void 0;
              r32 = "invalid polyval tag";
              r33 = r4;
              r2 = Reflect.construct(r5, [r32]);
              r2 = H.isObject(r2) ? r2 : r4;
              throw r2;
            case 395:
              handler = -1;
              r4 = r1[21];
              r2 = r4.fill;
              r2 = Reflect.apply(r2, r4, [r3]);
              r4 = r1[22];
              r2 = r4.fill;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r1[25];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
              return r0;
            case 439:
              handler = -1;
              r0 = caught;
              r1 = env.p;
              r4 = r1[21];
              r2 = r4.fill;
              r2 = Reflect.apply(r2, r4, [r3]);
              r4 = r1[22];
              r2 = r4.fill;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r1[25];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F21390 · encrypt
  function make21390(env) {
    return H.capture(function encrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r8 = arg1;
      r4 = r8.length;
      if (r4) {
        r4 = r8.length;
        r0 = 8;
        r1 = r4 % r0;
        r2 = 0;
        if (!(!(r1 === r2))) {
          r4 = r8.length;
          if (!(r4 === r0)) {
            r5 = env;
            r6 = env.p;
            r7 = r6[0];
            r4 = r6[1];
            r4 = r4[0];
            r3 = void 0;
            r4 = Reflect.apply(r7, r3, [r4]);
            r7 = r4.concatBytes;
            r4 = r6[49];
            r4 = Reflect.apply(r7, r3, [r4, r8]);
            r7 = r6[48];
            r6 = r7.encrypt;
            r5 = r5[0];
            r5 = Reflect.apply(r6, r7, [r5, r4]);
            return r4;
          }
          r4 = globalThis;
          r6 = H.globalValue("Error");
          r5 = void 0;
          r10 = "8-byte keys not allowed, use AESKWP";
          r11 = r5;
          r4 = Reflect.construct(r6, [r10]);
          r4 = H.isObject(r4) ? r4 : r5;
          throw r4;
        }
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r5 = void 0;
      r10 = "invalid plaintext length";
      r11 = r5;
      r4 = Reflect.construct(r6, [r10]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F21391 · decrypt
  function make21391(env) {
    return H.capture(function decrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = arg1;
      r4 = r9.length;
      r0 = 8;
      r2 = r4 % r0;
      r1 = 0;
      if (!(!(r2 === r1))) {
        r4 = r9.length;
        r2 = 24;
        if (!(r4 < r2)) {
          r8 = env;
          r4 = env.p;
          r7 = r4[0];
          r6 = r4[1];
          r5 = r6[0];
          r3 = void 0;
          r5 = Reflect.apply(r7, r3, [r5]);
          r5 = r5.copyBytes;
          r5 = Reflect.apply(r5, r3, [r9]);
          r10 = r4[48];
          r9 = r10.decrypt;
          r8 = r8[0];
          r8 = Reflect.apply(r9, r10, [r8, r5]);
          r6 = r6[0];
          r6 = Reflect.apply(r7, r3, [r6]);
          r7 = r6.equalBytes;
          r6 = r5.subarray;
          r6 = Reflect.apply(r6, r5, [r1, r0]);
          r4 = r4[49];
          r4 = Reflect.apply(r7, r3, [r6, r4]);
          if (!(r4)) {
            r4 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r12 = "integrity check failed";
            r13 = r6;
            r4 = Reflect.construct(r7, [r12]);
            r4 = H.isObject(r4) ? r4 : r6;
            throw r4;
          }
          r4 = r5.subarray;
          r6 = Reflect.apply(r4, r5, [r1, r0]);
          r4 = r6.fill;
          r4 = Reflect.apply(r4, r6, [r1]);
          r4 = r5.subarray;
          r4 = Reflect.apply(r4, r5, [r0]);
          return r4;
        }
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r5 = void 0;
      r12 = "invalid ciphertext length";
      r13 = r5;
      r4 = Reflect.construct(r6, [r12]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F21392 · encrypt
  function make21392(env) {
    return H.capture(function encrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arg1;
      r5 = r7.length;
      r4 = globalThis;
      if (!(r5)) {
        r8 = H.globalValue("Error");
        r6 = void 0;
        r13 = "invalid plaintext length";
        r14 = r6;
        r5 = Reflect.construct(r8, [r13]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r5 = env;
      r8 = H.globalValue("Math");
      r6 = r8.ceil;
      r9 = r7.length;
      r0 = 8;
      r1 = r9 / r0;
      r6 = Reflect.apply(r6, r8, [r1]);
      r1 = r6 * r0;
      r4 = H.globalValue("Uint8Array");
      r6 = void 0;
      r13 = r0 + r1;
      r14 = r6;
      r4 = Reflect.construct(r4, [r13]);
      r4 = H.isObject(r4) ? r4 : r6;
      r6 = r4.set;
      r6 = Reflect.apply(r6, r4, [r7, r0]);
      r6 = env.p;
      r11 = r6[0];
      r10 = r6[1];
      r8 = r10[0];
      r2 = void 0;
      r8 = Reflect.apply(r11, r2, [r8]);
      r8 = r8.u32;
      r8 = Reflect.apply(r8, r2, [r4]);
      r9 = r10[0];
      r9 = Reflect.apply(r11, r2, [r9]);
      r9 = r9.swap8IfBE;
      r3 = r6[50];
      r9 = Reflect.apply(r9, r2, [r3]);
      r0 = 0;
      r8[r0] = r9;
      r9 = r10[0];
      r9 = Reflect.apply(r11, r2, [r9]);
      r9 = r9.swap8IfBE;
      r10 = r10[0];
      r10 = Reflect.apply(r11, r2, [r10]);
      r10 = r10.byteSwap;
      r7 = r7.length;
      r7 = Reflect.apply(r10, r2, [r7]);
      r7 = Reflect.apply(r9, r2, [r7]);
      r0 = 1;
      r8[r0] = r7;
      r7 = r6[48];
      r6 = r7.encrypt;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r7, [r5, r4]);
      return r4;
    }, env);
  }

  // F21393 · decrypt
  function make21393(env) {
    return H.capture(function decrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r8 = r10.length;
            r4 = 16;
            if (r8 < r4) { block = 349; continue; }
            r8 = env;
            r11 = env.p;
            r13 = r11[0];
            r12 = r11[1];
            r9 = r12[0];
            r7 = void 0;
            r9 = Reflect.apply(r13, r7, [r9]);
            r9 = r9.copyBytes;
            r10 = Reflect.apply(r9, r7, [r10]);
            r9 = r12[0];
            r9 = Reflect.apply(r13, r7, [r9]);
            r9 = r9.u32;
            r9 = Reflect.apply(r9, r7, [r10]);
            r15 = r11[48];
            r14 = r15.decrypt;
            r8 = r8[0];
            r8 = Reflect.apply(r14, r15, [r8, r10]);
            r8 = r12[0];
            r8 = Reflect.apply(r13, r7, [r8]);
            r14 = r8.byteSwap;
            r8 = r12[0];
            r8 = Reflect.apply(r13, r7, [r8]);
            r15 = r8.swap8IfBE;
            r8 = r9[1];
            r8 = Reflect.apply(r15, r7, [r8]);
            r8 = Reflect.apply(r14, r7, [r8]);
            r4 = r8 >>> 0;
            r8 = globalThis;
            r15 = H.globalValue("Math");
            r14 = r15.ceil;
            r2 = 8;
            r5 = r4 / r2;
            r14 = Reflect.apply(r14, r15, [r5]);
            r6 = r14 * r2;
            r12 = r12[0];
            r12 = Reflect.apply(r13, r7, [r12]);
            r12 = r12.swap8IfBE;
            r9 = r9[0];
            r9 = Reflect.apply(r12, r7, [r9]);
            r7 = r11[50];
            if (!(r9 === r7)) { block = 320; continue; }
            r9 = r10.length;
            r5 = r9 - r2;
            if (!(r5 === r6)) { block = 320; continue; }
            r3 = 1;
            r5 = 0;
            r0 = r4;
            if (!(r0 < r6)) { block = 251; continue; }
          case 228:
            r1 = r2 + r0;
            r9 = r10[r1];
            r1 = r0;
            if (!(r9 === r5)) { block = 291; continue; }
            r0 = r1 + r3;
            if (r0 < r6) { block = 228; continue; }
          case 251:
            r9 = r10.subarray;
            r11 = Reflect.apply(r9, r10, [r5, r2]);
            r9 = r11.fill;
            r9 = Reflect.apply(r9, r11, [r5]);
            r9 = r10.subarray;
            r4 = r2 + r4;
            r9 = Reflect.apply(r9, r10, [r2, r4]);
            return r9;
          case 291:
            r11 = H.globalValue("Error");
            r10 = void 0;
            r17 = "integrity check failed";
            r18 = r10;
            r9 = Reflect.construct(r11, [r17]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 320:
            r10 = H.globalValue("Error");
            r9 = void 0;
            r17 = "integrity check failed";
            r18 = r9;
            r8 = Reflect.construct(r10, [r17]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 349:
            r8 = globalThis;
            r10 = H.globalValue("Error");
            r9 = void 0;
            r17 = "invalid ciphertext length";
            r18 = r9;
            r8 = Reflect.construct(r10, [r17]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F21394
  function make21394(env) {
    return H.capture(function fn21394(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = void 0;
      }
      r5 = env;
      r7 = arg1;
      r2 = env.p;
      r2 = r2[51];
      r8 = r5[0];
      r5 = void 0;
      r9 = void 0;
      r6 = r4;
      r2 = Reflect.construct(r2, [r8, r7, r6]);
      return r2;
    }, env);
  }

  // F21395
  function make21395(env) {
    return H.capture(function fn21395(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_abytes = value4.abytes;
      return get_abytes(arg1);
    }, env);
  }

  // F21396 · encrypt
  function make21396(env) {
    return H.capture(function encrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r12 = arg1;
      r4 = r8[1];
      r5 = r12.length;
      if (!(typeof r4 === "function")) {
        r16 = "Trying to call a non-function";
        r6 = H.invalid(r16);
      }
      r7 = H.enclosing(r4);
      r4 = globalThis;
      r9 = H.globalValue("Number");
      r6 = r9.isSafeInteger;
      r6 = Reflect.apply(r6, r9, [r5]);
      if (r6) {
        r0 = r7[1];
        if (!(r0 > r5)) {
          r0 = r7[2];
          if (!(r5 > r0)) {
            r6 = env.p;
            r11 = r6[55];
            r10 = r8[3];
            r15 = r8[0];
            r9 = [];
            r14 = 0;
            r16 = r9;
            r0 = H.append(r16, r15, r14);
            H.own(r9, r0, r12, true);
            r3 = void 0;
            r9 = Reflect.apply(r11, r3, [r10, r9]);
            r11 = H.globalValue("Uint8Array");
            r10 = r11.from;
            r11 = Reflect.apply(r10, r11, [r9]);
            r10 = r11[8];
            r0 = 127;
            r2 = r10 & r0;
            r1 = 8;
            r11[r1] = r2;
            r10 = r11[12];
            r1 = r10 & r0;
            r0 = 12;
            r11[r0] = r1;
            r10 = r6[38];
            r8 = r8[4];
            r8 = Reflect.apply(r10, r3, [r8, r11, r12]);
            r10 = r6[0];
            r6 = r6[1];
            r6 = r6[0];
            r6 = Reflect.apply(r10, r3, [r6]);
            r6 = r6.concatBytes;
            r6 = Reflect.apply(r6, r3, [r9, r8]);
            return r6;
          }
        }
      }
      r1 = r7[1];
      r0 = r7[2];
      r6 = H.globalValue("Error");
      r7 = r7[0];
      r10 = r7 + "";
      r4 = H.globalValue("HermesInternal");
      r9 = r4.concat;
      r8 = "], got ";
      r7 = ": expected value in range ";
      r11 = "..";
      r4 = "[";
      r4 = r4 + r1;
      r4 = r4 + r11;
      r4 = r4 + r0;
      r4 = Reflect.apply(r9, r10, [r7, r4, r8]);
      r16 = r4 + r5;
      r5 = void 0;
      r17 = r5;
      r4 = Reflect.construct(r6, [r16]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F21397 · decrypt
  function make21397(env) {
    return H.capture(function decrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = env;
      r11 = arg1;
      r5 = r10[2];
      r6 = r11.length;
      if (!(typeof r5 === "function")) {
        r17 = "Trying to call a non-function";
        r7 = H.invalid(r17);
      }
      r8 = H.enclosing(r5);
      r5 = globalThis;
      r9 = H.globalValue("Number");
      r7 = r9.isSafeInteger;
      r7 = Reflect.apply(r7, r9, [r6]);
      if (r7) {
        r0 = r8[1];
        if (!(r0 > r6)) {
          r0 = r8[2];
          if (!(r6 > r0)) {
            r7 = r11.subarray;
            r9 = env.p;
            r4 = r9[2];
            r0 = 0;
            r13 = Reflect.apply(r7, r11, [r0, r4]);
            r7 = r11.subarray;
            r14 = Reflect.apply(r7, r11, [r4]);
            r11 = H.globalValue("Uint8Array");
            r7 = r11.from;
            r12 = Reflect.apply(r7, r11, [r13]);
            r7 = r12[8];
            r1 = 127;
            r3 = r7 & r1;
            r2 = 8;
            r12[r2] = r3;
            r7 = r12[12];
            r2 = r7 & r1;
            r1 = 12;
            r12[r1] = r2;
            r11 = r9[38];
            r7 = r10[4];
            r4 = void 0;
            r7 = Reflect.apply(r11, r4, [r7, r12, r14]);
            r12 = r9[55];
            r11 = r10[3];
            r16 = r10[0];
            r10 = [];
            r17 = r10;
            r15 = 0;
            r0 = H.append(r17, r16, r15);
            H.own(r10, r0, r7, true);
            r12 = Reflect.apply(r12, r4, [r11, r10]);
            r10 = r9[0];
            r9 = r9[1];
            r11 = r9[0];
            r11 = Reflect.apply(r10, r4, [r11]);
            r11 = r11.equalBytes;
            r11 = Reflect.apply(r11, r4, [r12, r13]);
            if (!(r11)) {
              r9 = r9[0];
              r9 = Reflect.apply(r10, r4, [r9]);
              r9 = r9.clean;
              r9 = Reflect.apply(r9, r4, [r7]);
              r11 = H.globalValue("Error");
              r10 = void 0;
              r17 = "invalid siv tag";
              r18 = r10;
              r9 = Reflect.construct(r11, [r17]);
              r9 = H.isObject(r9) ? r9 : r10;
              throw r9;
            }
            return r7;
          }
        }
      }
      r1 = r8[1];
      r0 = r8[2];
      r7 = H.globalValue("Error");
      r8 = r8[0];
      r11 = r8 + "";
      r5 = H.globalValue("HermesInternal");
      r10 = r5.concat;
      r9 = "], got ";
      r8 = ": expected value in range ";
      r12 = "..";
      r5 = "[";
      r5 = r5 + r1;
      r5 = r5 + r12;
      r5 = r5 + r0;
      r5 = Reflect.apply(r10, r11, [r8, r5, r9]);
      r17 = r5 + r6;
      r6 = void 0;
      r18 = r6;
      r5 = Reflect.construct(r7, [r17]);
      r5 = H.isObject(r5) ? r5 : r6;
      throw r5;
    }, env);
  }

  return make1144(void 0);
};
