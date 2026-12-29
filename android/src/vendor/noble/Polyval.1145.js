// Metro 1145 · Polyval
module.exports = function(H) {
  // F1146
  function make1146(env) {
    return H.capture(function module1145(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = H.scope(env);
            r17 = metroRequire;
            r19[0] = r17;
            r18 = exports;
            r17 = dependencies;
            r19[1] = r17;
            r15 = void 0;
            r17 = make8649(r15);
            r19[14] = r17;
            r17 = make8650(r19);
            r19[15] = r17;
            r17 = make8651(r19);
            r19[16] = r17;
            r23 = make8652(r19);
            r19[17] = r23;
            r22 = make8654(r19);
            r19[18] = r22;
            r24 = make8657(r19);
            r19[19] = r24;
            r21 = make8658(r19);
            r19[20] = r21;
            r20 = make8659(r15);
            r19[21] = r20;
            r17 = globalThis;
            r28 = H.globalValue("Object");
            r27 = r28.defineProperty;
            r26 = "__esModule";
            r25 = {value: true};
            r25 = Reflect.apply(r27, r28, [r18, r26, r25]);
            r18.GHASH = r15;
            r18.Polyval = r15;
            r18._ghashScratchDigest = r24;
            r18._ghashScratchInit = r23;
            r23 = make8653(r19);
            r18._ghashScratchReset = r23;
            r23 = make8656(r19);
            r18._ghashScratchState = r23;
            r18._ghashScratchUpdate = r22;
            r18._ghashScratchWipe = r21;
            r21 = make8655(r19);
            r18._ghashScratchWord = r21;
            r18._toGHASHKey = r20;
            r18.ghash = r15;
            r18.polyval = r15;
            r13 = 16;
            r19[2] = r13;
            r10 = 512;
            r19[3] = r10;
            r20 = H.globalValue("Int32Array");
            r21 = void 0;
            r12 = 256;
            r32 = r21;
            r31 = r12;
            r20 = Reflect.construct(r20, [r31]);
            r20 = H.isObject(r20) ? r20 : r21;
            r6 = 1;
            r14 = 8;
            r8 = 3774873600.0;
            r9 = 7;
            r10 = 0;
          case 285:
            r7 = r10;
            r1 = 0;
            r2 = 0;
          case 292:
            r0 = r6 << r1;
            r3 = r7 & r0;
            r5 = r1;
            r4 = r2;
            r0 = r4;
            if (!r3) { block = 324; continue; }
            r3 = r9 - r5;
            r3 = r8 >>> r3;
            r0 = r4 ^ r3;
          case 324:
            r1 = r5 + r6;
            r2 = r0;
            if (r1 < r14) { block = 292; continue; }
            r20[r7] = r0;
            r10 = r7 + r6;
            if (r10 < r12) { block = 285; continue; }
            r19[4] = r20;
            r20 = H.globalValue("Int32Array");
            r21 = void 0;
            r10 = 1024;
            r32 = r21;
            r31 = r10;
            r20 = Reflect.construct(r20, [r31]);
            r20 = H.isObject(r20) ? r20 : r21;
            r19[5] = r20;
            r20 = H.globalValue("Int32Array");
            r21 = void 0;
            r32 = r21;
            r20 = Reflect.construct(r20, [r31]);
            r20 = H.isObject(r20) ? r20 : r21;
            r19[6] = r20;
            r20 = H.globalValue("Int32Array");
            r21 = void 0;
            r32 = r21;
            r20 = Reflect.construct(r20, [r31]);
            r20 = H.isObject(r20) ? r20 : r21;
            r19[7] = r20;
            r20 = H.globalValue("Int32Array");
            r21 = void 0;
            r32 = r21;
            r20 = Reflect.construct(r20, [r31]);
            r20 = H.isObject(r20) ? r20 : r21;
            r19[8] = r20;
            r20 = H.globalValue("Int32Array");
            r21 = void 0;
            r31 = 4;
            r32 = r21;
            r20 = Reflect.construct(r20, [r31]);
            r20 = H.isObject(r20) ? r20 : r21;
            r19[9] = r20;
            r17 = H.globalValue("Uint8Array");
            r20 = void 0;
            r32 = r20;
            r31 = r13;
            r17 = Reflect.construct(r17, [r31]);
            r17 = H.isObject(r17) ? r17 : r20;
            r19[10] = r17;
            r17 = make8660(r15);
            r19[11] = r17;
            r17 = make8661(r15);
            r19[12] = r17;
            r17 = make8662(r15);
            r19[13] = r17;
            r17 = make8663(r19); r20 = r17.prototype;
            r23 = r20;
            r21 = "_promote";
            r20 = make8664(r19);
            H.own(r23, r21, r20, false);
            r21 = "_updateBlock";
            r20 = make8665(r19);
            H.own(r23, r21, r20, false);
            r21 = "update";
            r20 = make8666(r19);
            H.own(r23, r21, r20, false);
            r21 = "destroy";
            r20 = make8667(r15);
            H.own(r23, r21, r20, false);
            r22 = "digestInto";
            r20 = make8668(r19);
            H.own(r23, r22, r20, false);
            r21 = "digest";
            r20 = make8669(r19);
            H.own(r23, r21, r20, false);
            r19[22] = r17;
            r18.GHASH = r17;
            r17 = H.derived(make8670(r19), r17); r20 = r17.prototype;
            r21 = make8671(r19);
            H.own(r20, r22, r21, false);
            r19[25] = r17;
            r19[24] = r20;
            r19[23] = r17;
            r18.Polyval = r17;
            r17 = H.scope(r19);
            r16 = false;
            r17[0] = r16;
            r17 = make21405(r17);
            r17.outputLen = r13;
            r17.blockLen = r13;
            r20 = make8672(r19);
            r17.create = r20;
            r18.ghash = r17;
            r17 = H.scope(r19);
            r16 = true;
            r17[0] = r16;
            r17 = make21405(r17);
            r17.outputLen = r13;
            r17.blockLen = r13;
            r19 = make8673(r19);
            r17.create = r19;
            r18.polyval = r17;
            return r15;
        }
      }
    }, env);
  }

  // F8649 · fillTables
  function make8649(env) {
    return H.capture(function fillTables(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r25 = arg1;
            r24 = arg2;
            r23 = arg3;
            r22 = arg4;
            r21 = arg5;
            r20 = arg7;
            r19 = arg8;
            r18 = arg9;
            r17 = arg10;
            r3 = 1;
            r26 = arg6;
            r12 = r3 << r26;
            r15 = 0;
            r16 = r15 < r21;
            r13 = 2;
            r14 = r12 >>> r3;
            r8 = 31;
            r9 = 3774873600.0;
            r10 = 0;
            if (!r16) { block = 352; continue; }
          case 71:
            r5 = r10 * r12;
            r25[r5] = r15;
            r24[r5] = r15;
            r23[r5] = r15;
            r22[r5] = r15;
            r11 = r10;
            r33 = r17;
            r32 = r18;
            r31 = r19;
            r30 = r20;
            r29 = r33;
            r28 = r32;
            r27 = r31;
            r26 = r30;
            r4 = r14;
            if (!(r3 <= r4)) { block = 220; continue; }
          case 125:
            r7 = r5 + r4;
            r25[r7] = r30;
            r24[r7] = r31;
            r23[r7] = r32;
            r22[r7] = r33;
            r7 = r33 & r3;
            r2 = r33 >>> r3;
            r0 = r32 << r8;
            r33 = r2 | r0;
            r2 = r32 >>> r3;
            r0 = r31 << r8;
            r32 = r2 | r0;
            r2 = r31 >>> r3;
            r0 = r30 << r8;
            r31 = r2 | r0;
            r0 = r30 >>> r3;
            r7 = -r7;
            r7 = r9 & r7;
            r30 = r0 ^ r7;
            r4 = r4 >>> r3;
            r29 = r33;
            r28 = r32;
            r27 = r31;
            r26 = r30;
            if (r3 <= r4) { block = 125; continue; }
          case 220:
            r4 = r13;
            if (!(r4 < r12)) { block = 329; continue; }
          case 227:
            r2 = r5 + r4;
            r33 = r25[r2];
            r32 = r24[r2];
            r31 = r23[r2];
            r30 = r22[r2];
            r7 = r4;
            r0 = r3;
            if (!(r0 < r7)) { block = 321; continue; }
          case 257:
            r1 = r5 + r0;
            r6 = r2 + r0;
            r34 = r25[r1];
            r34 = r33 ^ r34;
            r25[r6] = r34;
            r34 = r24[r1];
            r34 = r32 ^ r34;
            r24[r6] = r34;
            r34 = r23[r1];
            r34 = r31 ^ r34;
            r23[r6] = r34;
            r34 = r22[r1];
            r34 = r30 ^ r34;
            r22[r6] = r34;
            r0 = r0 + r3;
            if (r0 < r7) { block = 257; continue; }
          case 321:
            r4 = r7 << r3;
            if (r4 < r12) { block = 227; continue; }
          case 329:
            r10 = r11 + r3;
            r17 = r29;
            r18 = r28;
            r19 = r27;
            r20 = r26;
            if (r10 < r21) { block = 71; continue; }
          case 352:
            r16 = void 0;
            return r16;
        }
      }
    }, env);
  }

  // F8650 · mulBlock
  function make8650(env) {
    return H.capture(function mulBlock(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r39 = env;
            r48 = arg1;
            r47 = arg2;
            r46 = arg3;
            r45 = arg4;
            r44 = arg5;
            r43 = arg6;
            r42 = arg7;
            r41 = arg8;
            r40 = arg9;
            r37 = 3;
            r28 = 0;
            r15 = 1;
            r11 = 24;
            r16 = 16;
            r29 = 256;
            r14 = 255;
            r9 = 8;
            r30 = 512;
            r31 = 768;
            r32 = 25;
            r33 = 30;
            r34 = 31;
            r35 = 7;
            r36 = 2;
            r17 = 4;
            r13 = 15;
            r25 = r37;
            r22 = 0;
            r23 = 0;
            r24 = 0;
            r26 = 0;
          case 100:
            r27 = r25;
            r18 = r22;
            r19 = r23;
            r20 = r24;
            r21 = r26;
            r49 = r40;
            if (r27 === r37) { block = 145; continue; }
            r50 = r41;
            if (r27 === r36) { block = 142; continue; }
            r51 = r43;
            if (!(r27 === r15)) { block = 139; continue; }
            r51 = r42;
          case 139:
            r50 = r51;
          case 142:
            r49 = r50;
          case 145:
            r2 = 0;
            r50 = r49;
            r4 = r18;
            r5 = r19;
            r6 = r20;
            r7 = r21;
            if (r44) { block = 345; continue; }
          case 168:
            r51 = r39[4];
            r0 = r4 & r14;
            r51 = r51[r0];
            r0 = r7 >>> r9;
            r1 = r0 ^ r51;
            r0 = r50 >>> r17;
            r3 = r0 & r13;
            r0 = r50 & r13;
            r0 = r0 + r16;
            r52 = r48[r3];
            r51 = r48[r0];
            r51 = r52 ^ r51;
            r10 = r1 ^ r51;
            r52 = r47[r3];
            r51 = r47[r0];
            r51 = r52 ^ r51;
            r8 = r7 << r11;
            r1 = r6 >>> r9;
            r1 = r1 | r8;
            r8 = r1 ^ r51;
            r52 = r46[r3];
            r51 = r46[r0];
            r51 = r52 ^ r51;
            r12 = r6 << r11;
            r1 = r5 >>> r9;
            r1 = r1 | r12;
            r1 = r1 ^ r51;
            r52 = r45[r3];
            r51 = r45[r0];
            r51 = r52 ^ r51;
            r3 = r5 << r11;
            r0 = r4 >>> r9;
            r0 = r0 | r3;
            r4 = r0 ^ r51;
            r50 = r50 >>> r9;
            r2 = r2 + r15;
            r5 = r1;
            r6 = r8;
            r7 = r10;
            r0 = r4;
            r1 = r5;
            r8 = r6;
            r10 = r7;
            if (r2 < r17) { block = 168; continue; }
            block = 579; continue;
          case 345:
            r4 = r18;
            r5 = r19;
            r6 = r20;
            r7 = r21;
            if (!(r27 < r37)) { block = 415; continue; }
            r3 = r18 << r32;
            r12 = r18 << r33;
            r2 = r18 << r34;
            r2 = r21 ^ r2;
            r2 = r2 ^ r12;
            r6 = r2 ^ r3;
            r12 = r18 >>> r35;
            r21 = r18 >>> r36;
            r2 = r18 >>> r15;
            r2 = r18 ^ r2;
            r2 = r2 ^ r21;
            r7 = r2 ^ r12;
            r4 = r19;
            r5 = r20;
          case 415:
            r19 = r49 >>> r11;
            r2 = r49 >>> r16;
            r2 = r2 & r14;
            r20 = r2 + r29;
            r2 = r49 >>> r9;
            r2 = r2 & r14;
            r3 = r2 + r30;
            r2 = r49 & r14;
            r2 = r2 + r31;
            r50 = r48[r19];
            r49 = r48[r20];
            r50 = r50 ^ r49;
            r49 = r48[r3];
            r50 = r50 ^ r49;
            r49 = r48[r2];
            r49 = r50 ^ r49;
            r10 = r7 ^ r49;
            r50 = r47[r19];
            r49 = r47[r20];
            r50 = r50 ^ r49;
            r49 = r47[r3];
            r50 = r50 ^ r49;
            r49 = r47[r2];
            r49 = r50 ^ r49;
            r8 = r6 ^ r49;
            r50 = r46[r19];
            r49 = r46[r20];
            r50 = r50 ^ r49;
            r49 = r46[r3];
            r50 = r50 ^ r49;
            r49 = r46[r2];
            r49 = r50 ^ r49;
            r1 = r5 ^ r49;
            r50 = r45[r19];
            r49 = r45[r20];
            r50 = r50 ^ r49;
            r49 = r45[r3];
            r50 = r50 ^ r49;
            r49 = r45[r2];
            r49 = r50 ^ r49;
            r0 = r4 ^ r49;
          case 579:
            r25 = r27 - r15;
            r22 = r0;
            r23 = r1;
            r24 = r8;
            r26 = r10;
            if (r28 <= r25) { block = 100; continue; }
            r39 = r39[9];
            r39[r28] = r10;
            r39[r15] = r8;
            r39[r36] = r1;
            r39[r37] = r0;
            r38 = void 0;
            return r38;
        }
      }
    }, env);
  }

  // F8651 · qm8ScratchBlocks
  function make8651(env) {
    return H.capture(function qm8ScratchBlocks(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r40 = env;
            r50 = arg1;
            r49 = arg2;
            r41 = r40[9];
            r51 = r41[0];
            r52 = r41[1];
            r53 = r41[2];
            r54 = r41[3];
            r38 = 0;
            r39 = r38 < r49;
            r41 = arg3;
            if (r41) { block = 1173; continue; }
            r14 = 24;
            r30 = 12;
            r12 = 16;
            r23 = 13;
            r15 = 256;
            r8 = 255;
            r13 = 8;
            r24 = 14;
            r16 = 512;
            r25 = 15;
            r19 = 768;
            r21 = 31;
            r22 = 30;
            r20 = 25;
            r26 = 1;
            r27 = 2;
            r28 = 7;
            r31 = 9;
            r32 = 10;
            r33 = 11;
            r34 = 4;
            r35 = 5;
            r36 = 6;
            r37 = 3;
            r5 = 0;
            r48 = r54;
            r47 = r53;
            r46 = r52;
            r45 = r51;
            r41 = r48;
            r42 = r47;
            r43 = r46;
            r44 = r45;
            if (!r39) { block = 2297; continue; }
          case 157:
            r2 = r48 >>> r14;
            r0 = r5 + r30;
            r55 = r50[r0];
            r4 = r2 ^ r55;
            r2 = r48 >>> r12;
            r0 = r5 + r23;
            r55 = r50[r0];
            r2 = r2 ^ r55;
            r2 = r2 & r8;
            r1 = r2 + r15;
            r2 = r48 >>> r13;
            r0 = r5 + r24;
            r55 = r50[r0];
            r2 = r2 ^ r55;
            r2 = r2 & r8;
            r0 = r2 + r16;
            r2 = r5 + r25;
            r55 = r50[r2];
            r55 = r48 ^ r55;
            r2 = r55 & r8;
            r2 = r2 + r19;
            r58 = r40[5];
            r56 = r58[r4];
            r55 = r58[r1];
            r56 = r56 ^ r55;
            r55 = r58[r0];
            r56 = r56 ^ r55;
            r55 = r58[r2];
            r62 = r56 ^ r55;
            r57 = r40[6];
            r56 = r57[r4];
            r55 = r57[r1];
            r56 = r56 ^ r55;
            r55 = r57[r0];
            r56 = r56 ^ r55;
            r55 = r57[r2];
            r60 = r56 ^ r55;
            r56 = r40[7];
            r59 = r56[r4];
            r55 = r56[r1];
            r59 = r59 ^ r55;
            r55 = r56[r0];
            r59 = r59 ^ r55;
            r55 = r56[r2];
            r61 = r59 ^ r55;
            r55 = r40[8];
            r63 = r55[r4];
            r59 = r55[r1];
            r63 = r63 ^ r59;
            r59 = r55[r0];
            r63 = r63 ^ r59;
            r59 = r55[r2];
            r59 = r63 ^ r59;
            r2 = r59 << r21;
            r10 = r62 ^ r2;
            r2 = r59 << r22;
            r6 = r59 << r20;
            r0 = r59 >>> r26;
            r9 = r59 ^ r0;
            r7 = r59 >>> r27;
            r11 = r59 >>> r28;
            r0 = r47 >>> r14;
            r1 = r5 + r13;
            r59 = r50[r1];
            r3 = r0 ^ r59;
            r0 = r47 >>> r12;
            r1 = r5 + r31;
            r59 = r50[r1];
            r0 = r0 ^ r59;
            r0 = r0 & r8;
            r4 = r0 + r15;
            r0 = r47 >>> r13;
            r1 = r5 + r32;
            r59 = r50[r1];
            r0 = r0 ^ r59;
            r0 = r0 & r8;
            r1 = r0 + r16;
            r0 = r5 + r33;
            r59 = r50[r0];
            r59 = r47 ^ r59;
            r0 = r59 & r8;
            r0 = r0 + r19;
            r62 = r58[r3];
            r59 = r58[r4];
            r62 = r62 ^ r59;
            r59 = r58[r1];
            r62 = r62 ^ r59;
            r59 = r58[r0];
            r59 = r62 ^ r59;
            r7 = r9 ^ r7;
            r7 = r7 ^ r11;
            r11 = r7 ^ r59;
            r62 = r57[r3];
            r59 = r57[r4];
            r62 = r62 ^ r59;
            r59 = r57[r1];
            r62 = r62 ^ r59;
            r59 = r57[r0];
            r59 = r62 ^ r59;
            r2 = r10 ^ r2;
            r2 = r2 ^ r6;
            r2 = r2 ^ r59;
            r62 = r56[r3];
            r59 = r56[r4];
            r62 = r62 ^ r59;
            r59 = r56[r1];
            r62 = r62 ^ r59;
            r59 = r56[r0];
            r59 = r62 ^ r59;
            r60 = r60 ^ r59;
            r62 = r55[r3];
            r59 = r55[r4];
            r62 = r62 ^ r59;
            r59 = r55[r1];
            r62 = r62 ^ r59;
            r59 = r55[r0];
            r59 = r62 ^ r59;
            r59 = r61 ^ r59;
            r4 = r59 << r21;
            r7 = r59 << r22;
            r10 = r59 << r20;
            r0 = r59 >>> r26;
            r17 = r59 ^ r0;
            r9 = r59 >>> r27;
            r18 = r59 >>> r28;
            r0 = r46 >>> r14;
            r1 = r5 + r34;
            r59 = r50[r1];
            r6 = r0 ^ r59;
            r0 = r46 >>> r12;
            r1 = r5 + r35;
            r59 = r50[r1];
            r0 = r0 ^ r59;
            r0 = r0 & r8;
            r3 = r0 + r15;
            r0 = r46 >>> r13;
            r1 = r5 + r36;
            r59 = r50[r1];
            r0 = r0 ^ r59;
            r0 = r0 & r8;
            r1 = r0 + r16;
            r0 = r5 + r28;
            r59 = r50[r0];
            r59 = r46 ^ r59;
            r0 = r59 & r8;
            r0 = r0 + r19;
            r61 = r58[r6];
            r59 = r58[r3];
            r61 = r61 ^ r59;
            r59 = r58[r1];
            r61 = r61 ^ r59;
            r59 = r58[r0];
            r59 = r61 ^ r59;
            r9 = r17 ^ r9;
            r9 = r9 ^ r18;
            r18 = r9 ^ r59;
            r61 = r57[r6];
            r59 = r57[r3];
            r61 = r61 ^ r59;
            r59 = r57[r1];
            r61 = r61 ^ r59;
            r59 = r57[r0];
            r59 = r61 ^ r59;
            r4 = r11 ^ r4;
            r4 = r4 ^ r7;
            r4 = r4 ^ r10;
            r4 = r4 ^ r59;
            r61 = r56[r6];
            r59 = r56[r3];
            r61 = r61 ^ r59;
            r59 = r56[r1];
            r61 = r61 ^ r59;
            r59 = r56[r0];
            r59 = r61 ^ r59;
            r2 = r2 ^ r59;
            r61 = r55[r6];
            r59 = r55[r3];
            r61 = r61 ^ r59;
            r59 = r55[r1];
            r61 = r61 ^ r59;
            r59 = r55[r0];
            r59 = r61 ^ r59;
            r59 = r60 ^ r59;
            r1 = r59 << r21;
            r9 = r59 << r22;
            r11 = r59 << r20;
            r0 = r59 >>> r26;
            r29 = r59 ^ r0;
            r0 = r59 >>> r27;
            r17 = r59 >>> r28;
            r3 = r45 >>> r14;
            r59 = r50[r5];
            r7 = r3 ^ r59;
            r3 = r45 >>> r12;
            r6 = r5 + r26;
            r59 = r50[r6];
            r3 = r3 ^ r59;
            r3 = r3 & r8;
            r10 = r3 + r15;
            r3 = r45 >>> r13;
            r6 = r5 + r27;
            r59 = r50[r6];
            r3 = r3 ^ r59;
            r3 = r3 & r8;
            r6 = r3 + r16;
            r3 = r5 + r37;
            r59 = r50[r3];
            r59 = r45 ^ r59;
            r3 = r59 & r8;
            r3 = r3 + r19;
            r59 = r58[r7];
            r0 = r29 ^ r0;
            r0 = r0 ^ r17;
            r0 = r0 ^ r59;
            r59 = r58[r10];
            r0 = r0 ^ r59;
            r59 = r58[r6];
            r0 = r0 ^ r59;
            r58 = r58[r3];
            r45 = r0 ^ r58;
            r58 = r57[r7];
            r1 = r18 ^ r1;
            r1 = r1 ^ r9;
            r1 = r1 ^ r11;
            r1 = r1 ^ r58;
            r58 = r57[r10];
            r1 = r1 ^ r58;
            r58 = r57[r6];
            r1 = r1 ^ r58;
            r57 = r57[r3];
            r46 = r1 ^ r57;
            r57 = r56[r7];
            r4 = r4 ^ r57;
            r57 = r56[r10];
            r4 = r4 ^ r57;
            r57 = r56[r6];
            r4 = r4 ^ r57;
            r56 = r56[r3];
            r47 = r4 ^ r56;
            r56 = r55[r7];
            r2 = r2 ^ r56;
            r56 = r55[r10];
            r2 = r2 ^ r56;
            r56 = r55[r6];
            r2 = r2 ^ r56;
            r55 = r55[r3];
            r48 = r2 ^ r55;
            r5 = r5 + r12;
            r41 = r48;
            r42 = r47;
            r43 = r46;
            r44 = r45;
            if (r5 < r49) { block = 157; continue; }
            block = 2297; continue;
          case 1173:
            r14 = 24;
            r30 = 3;
            r12 = 16;
            r23 = 2;
            r15 = 256;
            r8 = 255;
            r13 = 8;
            r24 = 1;
            r16 = 512;
            r25 = 768;
            r19 = 31;
            r21 = 30;
            r22 = 25;
            r20 = 7;
            r26 = 6;
            r27 = 5;
            r28 = 4;
            r31 = 11;
            r32 = 10;
            r33 = 9;
            r34 = 15;
            r35 = 14;
            r36 = 13;
            r37 = 12;
            r5 = 0;
            r48 = r54;
            r47 = r53;
            r46 = r52;
            r45 = r51;
            r41 = r48;
            r42 = r47;
            r43 = r46;
            r44 = r45;
            if (!r39) { block = 2297; continue; }
          case 1286:
            r2 = r48 >>> r14;
            r0 = r5 + r30;
            r51 = r50[r0];
            r4 = r2 ^ r51;
            r2 = r48 >>> r12;
            r0 = r5 + r23;
            r51 = r50[r0];
            r2 = r2 ^ r51;
            r2 = r2 & r8;
            r1 = r2 + r15;
            r2 = r48 >>> r13;
            r0 = r5 + r24;
            r51 = r50[r0];
            r2 = r2 ^ r51;
            r2 = r2 & r8;
            r0 = r2 + r16;
            r51 = r50[r5];
            r51 = r48 ^ r51;
            r2 = r51 & r8;
            r2 = r2 + r25;
            r54 = r40[5];
            r52 = r54[r4];
            r51 = r54[r1];
            r52 = r52 ^ r51;
            r51 = r54[r0];
            r52 = r52 ^ r51;
            r51 = r54[r2];
            r58 = r52 ^ r51;
            r53 = r40[6];
            r52 = r53[r4];
            r51 = r53[r1];
            r52 = r52 ^ r51;
            r51 = r53[r0];
            r52 = r52 ^ r51;
            r51 = r53[r2];
            r56 = r52 ^ r51;
            r52 = r40[7];
            r55 = r52[r4];
            r51 = r52[r1];
            r55 = r55 ^ r51;
            r51 = r52[r0];
            r55 = r55 ^ r51;
            r51 = r52[r2];
            r57 = r55 ^ r51;
            r51 = r40[8];
            r59 = r51[r4];
            r55 = r51[r1];
            r59 = r59 ^ r55;
            r55 = r51[r0];
            r59 = r59 ^ r55;
            r55 = r51[r2];
            r55 = r59 ^ r55;
            r2 = r55 << r19;
            r10 = r58 ^ r2;
            r2 = r55 << r21;
            r6 = r55 << r22;
            r0 = r55 >>> r24;
            r9 = r55 ^ r0;
            r7 = r55 >>> r23;
            r11 = r55 >>> r20;
            r0 = r47 >>> r14;
            r1 = r5 + r20;
            r55 = r50[r1];
            r3 = r0 ^ r55;
            r0 = r47 >>> r12;
            r1 = r5 + r26;
            r55 = r50[r1];
            r0 = r0 ^ r55;
            r0 = r0 & r8;
            r4 = r0 + r15;
            r0 = r47 >>> r13;
            r1 = r5 + r27;
            r55 = r50[r1];
            r0 = r0 ^ r55;
            r0 = r0 & r8;
            r1 = r0 + r16;
            r0 = r5 + r28;
            r55 = r50[r0];
            r55 = r47 ^ r55;
            r0 = r55 & r8;
            r0 = r0 + r25;
            r58 = r54[r3];
            r55 = r54[r4];
            r58 = r58 ^ r55;
            r55 = r54[r1];
            r58 = r58 ^ r55;
            r55 = r54[r0];
            r55 = r58 ^ r55;
            r7 = r9 ^ r7;
            r7 = r7 ^ r11;
            r11 = r7 ^ r55;
            r58 = r53[r3];
            r55 = r53[r4];
            r58 = r58 ^ r55;
            r55 = r53[r1];
            r58 = r58 ^ r55;
            r55 = r53[r0];
            r55 = r58 ^ r55;
            r2 = r10 ^ r2;
            r2 = r2 ^ r6;
            r2 = r2 ^ r55;
            r58 = r52[r3];
            r55 = r52[r4];
            r58 = r58 ^ r55;
            r55 = r52[r1];
            r58 = r58 ^ r55;
            r55 = r52[r0];
            r55 = r58 ^ r55;
            r56 = r56 ^ r55;
            r58 = r51[r3];
            r55 = r51[r4];
            r58 = r58 ^ r55;
            r55 = r51[r1];
            r58 = r58 ^ r55;
            r55 = r51[r0];
            r55 = r58 ^ r55;
            r55 = r57 ^ r55;
            r4 = r55 << r19;
            r7 = r55 << r21;
            r10 = r55 << r22;
            r0 = r55 >>> r24;
            r17 = r55 ^ r0;
            r9 = r55 >>> r23;
            r18 = r55 >>> r20;
            r0 = r46 >>> r14;
            r1 = r5 + r31;
            r55 = r50[r1];
            r6 = r0 ^ r55;
            r0 = r46 >>> r12;
            r1 = r5 + r32;
            r55 = r50[r1];
            r0 = r0 ^ r55;
            r0 = r0 & r8;
            r3 = r0 + r15;
            r0 = r46 >>> r13;
            r1 = r5 + r33;
            r55 = r50[r1];
            r0 = r0 ^ r55;
            r0 = r0 & r8;
            r1 = r0 + r16;
            r0 = r5 + r13;
            r55 = r50[r0];
            r55 = r46 ^ r55;
            r0 = r55 & r8;
            r0 = r0 + r25;
            r57 = r54[r6];
            r55 = r54[r3];
            r57 = r57 ^ r55;
            r55 = r54[r1];
            r57 = r57 ^ r55;
            r55 = r54[r0];
            r55 = r57 ^ r55;
            r9 = r17 ^ r9;
            r9 = r9 ^ r18;
            r18 = r9 ^ r55;
            r57 = r53[r6];
            r55 = r53[r3];
            r57 = r57 ^ r55;
            r55 = r53[r1];
            r57 = r57 ^ r55;
            r55 = r53[r0];
            r55 = r57 ^ r55;
            r4 = r11 ^ r4;
            r4 = r4 ^ r7;
            r4 = r4 ^ r10;
            r4 = r4 ^ r55;
            r57 = r52[r6];
            r55 = r52[r3];
            r57 = r57 ^ r55;
            r55 = r52[r1];
            r57 = r57 ^ r55;
            r55 = r52[r0];
            r55 = r57 ^ r55;
            r2 = r2 ^ r55;
            r57 = r51[r6];
            r55 = r51[r3];
            r57 = r57 ^ r55;
            r55 = r51[r1];
            r57 = r57 ^ r55;
            r55 = r51[r0];
            r55 = r57 ^ r55;
            r55 = r56 ^ r55;
            r1 = r55 << r19;
            r9 = r55 << r21;
            r11 = r55 << r22;
            r0 = r55 >>> r24;
            r29 = r55 ^ r0;
            r0 = r55 >>> r23;
            r17 = r55 >>> r20;
            r3 = r45 >>> r14;
            r6 = r5 + r34;
            r55 = r50[r6];
            r7 = r3 ^ r55;
            r3 = r45 >>> r12;
            r6 = r5 + r35;
            r55 = r50[r6];
            r3 = r3 ^ r55;
            r3 = r3 & r8;
            r10 = r3 + r15;
            r3 = r45 >>> r13;
            r6 = r5 + r36;
            r55 = r50[r6];
            r3 = r3 ^ r55;
            r3 = r3 & r8;
            r6 = r3 + r16;
            r3 = r5 + r37;
            r55 = r50[r3];
            r55 = r45 ^ r55;
            r3 = r55 & r8;
            r3 = r3 + r25;
            r55 = r54[r7];
            r0 = r29 ^ r0;
            r0 = r0 ^ r17;
            r0 = r0 ^ r55;
            r55 = r54[r10];
            r0 = r0 ^ r55;
            r55 = r54[r6];
            r0 = r0 ^ r55;
            r54 = r54[r3];
            r45 = r0 ^ r54;
            r54 = r53[r7];
            r1 = r18 ^ r1;
            r1 = r1 ^ r9;
            r1 = r1 ^ r11;
            r1 = r1 ^ r54;
            r54 = r53[r10];
            r1 = r1 ^ r54;
            r54 = r53[r6];
            r1 = r1 ^ r54;
            r53 = r53[r3];
            r46 = r1 ^ r53;
            r53 = r52[r7];
            r4 = r4 ^ r53;
            r53 = r52[r10];
            r4 = r4 ^ r53;
            r53 = r52[r6];
            r4 = r4 ^ r53;
            r52 = r52[r3];
            r47 = r4 ^ r52;
            r52 = r51[r7];
            r2 = r2 ^ r52;
            r52 = r51[r10];
            r2 = r2 ^ r52;
            r52 = r51[r6];
            r2 = r2 ^ r52;
            r51 = r51[r3];
            r48 = r2 ^ r51;
            r5 = r5 + r12;
            r41 = r48;
            r42 = r47;
            r43 = r46;
            r44 = r45;
            if (r5 < r49) { block = 1286; continue; }
          case 2297:
            r40 = r40[9];
            r40[r38] = r44;
            r38 = 1;
            r40[r38] = r43;
            r38 = 2;
            r40[r38] = r42;
            r38 = 3;
            r40[r38] = r41;
            r39 = void 0;
            return r39;
        }
      }
    }, env);
  }

  // F8652 · _ghashScratchInit
  function make8652(env) {
    return H.capture(function _ghashScratchInit(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r5 = env;
      r6 = r5[9];
      r2 = 0;
      r6[r2] = r2;
      r0 = 1;
      r6[r0] = r2;
      r1 = 2;
      r6[r1] = r2;
      r0 = 3;
      r6[r0] = r2;
      r4 = r5[3];
      r6 = arg5;
      r4 = r6 > r4;
      r13 = r5[14];
      r12 = r5[5];
      r11 = r5[6];
      r10 = r5[7];
      r9 = r5[8];
      if (r4) {
        r1 = 4;
      }
      r0 = 4;
      if (r4) {
        r0 = 8;
      }
      r17 = arg1;
      r16 = arg2;
      r15 = arg3;
      r14 = arg4;
      r24 = void 0;
      r23 = r12;
      r22 = r11;
      r21 = r10;
      r20 = r9;
      r19 = r1;
      r18 = r0;
      r3 = Reflect.apply(r13, r24, [r23, r22, r21, r20, r19, r18, r17, r16, r15, r14]);
      r0 = 32;
      if (r4) {
        r0 = 1024;
      }
      return r0;
    }, env);
  }

  // F8653 · _ghashScratchReset
  function make8653(env) {
    return H.capture(function _ghashScratchReset() {
      const value = env[9];
      value[0] = 0;
      value[1] = 0;
      value[2] = 0;
      value[3] = 0;
      return void 0;
    }, env);
  }

  // F8654 · _ghashScratchUpdate
  function make8654(env) {
    return H.capture(function _ghashScratchUpdate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = arg1;
              r9 = arg2;
              r5 = arg3;
              r1 = r9.length;
              r2 = r0[2];
              r3 = r1 % r2;
              r8 = r1 - r3;
              r3 = 0;
              r4 = r2;
              if (!(r3 < r8)) { block = 325; continue; }
              r7 = 1024;
              if (r6 === r7) { block = 309; continue; }
              r14 = void 0;
              r13 = 12;
              r12 = 8;
              r11 = 4;
              r4 = r2;
              r7 = 0;
              if (!(r7 < r8)) { block = 325; continue; }
            case 77:
              handler = -1;
              r24 = r0[15];
              r23 = r0[5];
              r22 = r0[6];
              r21 = r0[7];
              r20 = r0[8];
              r25 = r0[9];
              r18 = r25[0];
              r15 = r7;
              if (r5) { block = 201; continue; }
              r28 = r0[11];
              r16 = Reflect.apply(r28, r14, [r9, r15]);
              r32 = r18 ^ r16;
              r17 = r25[1];
              r16 = r15 + r11;
              r16 = Reflect.apply(r28, r14, [r9, r16]);
              r31 = r17 ^ r16;
              r17 = r25[2];
              r16 = r15 + r12;
              r16 = Reflect.apply(r28, r14, [r9, r16]);
              r30 = r17 ^ r16;
              r27 = r25[3];
              r16 = r15 + r13;
              r16 = Reflect.apply(r28, r14, [r9, r16]);
              r29 = r27 ^ r16;
              r38 = void 0;
              r37 = r23;
              r36 = r22;
              r35 = r21;
              r34 = r20;
              r33 = false;
              r16 = Reflect.apply(r24, r38, [r37, r36, r35, r34, r33, r32, r31, r30, r29]);
              block = 289; continue;
            case 201:
              handler = -1;
              r16 = r0[12];
              r17 = r15 + r13;
              r17 = Reflect.apply(r16, r14, [r9, r17]);
              r32 = r18 ^ r17;
              r18 = r25[1];
              r17 = r15 + r12;
              r17 = Reflect.apply(r16, r14, [r9, r17]);
              r31 = r18 ^ r17;
              r26 = r25[2];
              r17 = r15 + r11;
              r17 = Reflect.apply(r16, r14, [r9, r17]);
              r30 = r26 ^ r17;
              r25 = r25[3];
              r16 = Reflect.apply(r16, r14, [r9, r15]);
              r29 = r25 ^ r16;
              r38 = void 0;
              r37 = r23;
              r36 = r22;
              r35 = r21;
              r34 = r20;
              r33 = false;
              r16 = Reflect.apply(r24, r38, [r37, r36, r35, r34, r33, r32, r31, r30, r29]);
            case 289:
              handler = -1;
              r16 = r0[2];
              r7 = r15 + r16;
              r4 = r16;
              if (r7 < r8) { block = 77; continue; }
              block = 325; continue;
            case 309:
              handler = -1;
              r10 = r0[16];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8, r5]);
              r4 = r2;
            case 325:
              handler = -1;
              if (!(r8 < r1)) { block = 612; continue; }
              r2 = r0[10];
              r1 = r2.fill;
              r1 = Reflect.apply(r1, r2, [r3]);
              r7 = r2.set;
              r1 = r9.subarray;
              r1 = Reflect.apply(r1, r9, [r8]);
              r1 = Reflect.apply(r7, r2, [r1]);
              handler = 616;
              r1 = 1024;
              if (r6 === r1) { block = 589; continue; }
              r15 = r0[15];
              r14 = r0[5];
              r13 = r0[6];
              r12 = r0[7];
              r11 = r0[8];
              r6 = r0[9];
              r8 = r6[0];
              if (r5) { block = 500; continue; }
              r18 = r0[11];
              r17 = void 0;
              r1 = Reflect.apply(r18, r17, [r2, r3]);
              r32 = r8 ^ r1;
              r7 = r6[1];
              r1 = 4;
              r1 = Reflect.apply(r18, r17, [r2, r1]);
              r31 = r7 ^ r1;
              r7 = r6[2];
              r1 = 8;
              r1 = Reflect.apply(r18, r17, [r2, r1]);
              r30 = r7 ^ r1;
              r7 = r6[3];
              r1 = 12;
              r1 = Reflect.apply(r18, r17, [r2, r1]);
              r29 = r7 ^ r1;
              r33 = false;
              r38 = void 0;
              r37 = r14;
              r36 = r13;
              r35 = r12;
              r34 = r11;
              r1 = Reflect.apply(r15, r38, [r37, r36, r35, r34, r33, r32, r31, r30, r29]);
              block = 602; continue;
            case 500:
              handler = 616;
              r1 = r0[12];
              r7 = 12;
              r10 = void 0;
              r7 = Reflect.apply(r1, r10, [r2, r7]);
              r32 = r8 ^ r7;
              r8 = r6[1];
              r7 = 8;
              r7 = Reflect.apply(r1, r10, [r2, r7]);
              r31 = r8 ^ r7;
              r16 = r6[2];
              r7 = 4;
              r7 = Reflect.apply(r1, r10, [r2, r7]);
              r30 = r16 ^ r7;
              r6 = r6[3];
              r1 = Reflect.apply(r1, r10, [r2, r3]);
              r29 = r6 ^ r1;
              r33 = false;
              r38 = void 0;
              r37 = r14;
              r36 = r13;
              r35 = r12;
              r34 = r11;
              r1 = Reflect.apply(r15, r38, [r37, r36, r35, r34, r33, r32, r31, r30, r29]);
              block = 602; continue;
            case 589:
              handler = 616;
              r1 = r0[16];
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2, r4, r5]);
            case 602:
              handler = -1;
              r0 = r2.fill;
              r0 = Reflect.apply(r0, r2, [r3]);
            case 612:
              handler = -1;
              r0 = void 0;
              return r0;
            case 616:
              handler = -1;
              r0 = caught;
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

  // F8655 · _ghashScratchWord
  function make8655(env) {
    return H.capture(function _ghashScratchWord(arg1, arg2, arg3, arg4, arg5) {
      const value = env[15];
      const value2 = env[5];
      const value3 = env[6];
      const value4 = env[7];
      const value5 = env[8];
      const value6 = env[9];
      const value7 = value6[0];
      const value8 = value7 ^ arg2;
      const value9 = value6[1];
      const value10 = value9 ^ arg3;
      const value11 = value6[2];
      const value12 = value11 ^ arg4;
      const value13 = value6[3];
      const value14 = value13 ^ arg5;
      const value15 = arg1 === 1024;
      value(value2, value3, value4, value5, value15, value8, value10, value12, value14);
      return void 0;
    }, env);
  }

  // F8656 · _ghashScratchState
  function make8656(env) {
    return H.capture(function _ghashScratchState() {
      return env[9];
    }, env);
  }

  // F8657 · _ghashScratchDigest
  function make8657(env) {
    return H.capture(function _ghashScratchDigest(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r8 = env;
      r9 = r8[13];
      r13 = r8[9];
      r11 = r13[0];
      r10 = arg3;
      r14 = r11 ^ r10;
      if (!(typeof r9 === "function")) {
        r18 = "Trying to call a non-function";
        r10 = H.invalid(r18);
      }
      r11 = arg1;
      r10 = arg2;
      r15 = arg4;
      r3 = 24;
      r1 = r14 >>> r3;
      r11[r10] = r1;
      r5 = 1;
      r12 = r10 + r5;
      r4 = 16;
      r1 = r14 >>> r4;
      r11[r12] = r1;
      r6 = 2;
      r12 = r10 + r6;
      r2 = 8;
      r1 = r14 >>> r2;
      r11[r12] = r1;
      r1 = 3;
      r12 = r10 + r1;
      r11[r12] = r14;
      r0 = 4;
      r12 = r10 + r0;
      r14 = r13[1];
      r14 = r14 ^ r15;
      if (!(typeof r9 === "function")) {
        r18 = "Trying to call a non-function";
        r15 = H.invalid(r18);
      }
      r15 = arg5;
      r0 = r14 >>> r3;
      r11[r12] = r0;
      r0 = r14 >>> r4;
      r16 = r12 + r5;
      r11[r16] = r0;
      r0 = r14 >>> r2;
      r16 = r12 + r6;
      r11[r16] = r0;
      r12 = r12 + r1;
      r11[r12] = r14;
      r12 = r10 + r2;
      r14 = r13[2];
      r15 = r14 ^ r15;
      if (!(typeof r9 === "function")) {
        r18 = "Trying to call a non-function";
        r14 = H.invalid(r18);
      }
      r14 = arg6;
      r0 = r15 >>> r3;
      r11[r12] = r0;
      r0 = r15 >>> r4;
      r16 = r12 + r5;
      r11[r16] = r0;
      r0 = r15 >>> r2;
      r16 = r12 + r6;
      r11[r16] = r0;
      r12 = r12 + r1;
      r11[r12] = r15;
      r0 = 12;
      r12 = r10 + r0;
      r13 = r13[3];
      r13 = r13 ^ r14;
      if (!(typeof r9 === "function")) {
        r18 = "Trying to call a non-function";
        r9 = H.invalid(r18);
      }
      r9 = arg7;
      r3 = r13 >>> r3;
      r11[r12] = r3;
      r4 = r13 >>> r4;
      r14 = r12 + r5;
      r11[r14] = r4;
      r2 = r13 >>> r2;
      r14 = r12 + r6;
      r11[r14] = r2;
      r12 = r12 + r1;
      r11[r12] = r13;
      if (r9) {
        r9 = r11.subarray;
        r7 = r8[2];
        r8 = r10 + r7;
        r9 = Reflect.apply(r9, r11, [r10, r8]);
        r8 = r9.reverse;
        r8 = Reflect.apply(r8, r9, []);
      }
      r7 = void 0;
      return r7;
    }, env);
  }

  // F8658 · _ghashScratchWipe
  function make8658(env) {
    return H.capture(function _ghashScratchWipe(arg1) {
      const value = env[9];
      const get_fill = value.fill;
      Reflect.apply(get_fill, value, [0]);
      const value2 = env[10];
      const get_fill2 = value2.fill;
      Reflect.apply(get_fill2, value2, [0]);
      const value3 = env[5];
      const get_fill3 = value3.fill;
      Reflect.apply(get_fill3, value3, [0, 0, arg1]);
      const value4 = env[6];
      const get_fill4 = value4.fill;
      Reflect.apply(get_fill4, value4, [0, 0, arg1]);
      const value5 = env[7];
      const get_fill5 = value5.fill;
      Reflect.apply(get_fill5, value5, [0, 0, arg1]);
      const value6 = env[8];
      const get_fill6 = value6.fill;
      Reflect.apply(get_fill6, value6, [0, 0, arg1]);
      return void 0;
    }, env);
  }

  // F8659 · _toGHASHKey
  function make8659(env) {
    return H.capture(function _toGHASHKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r10 = r9.reverse;
            r10 = Reflect.apply(r10, r9, []);
            r10 = r9[15];
            r3 = 1;
            r5 = r10 & r3;
            r10 = r9.length;
            r6 = 0;
            r8 = r6 < r10;
            r4 = 7;
            r0 = 0;
            r1 = 0;
            if (!r8) { block = 82; continue; }
          case 45:
            r10 = r9[r0];
            r2 = r10 >>> r3;
            r2 = r2 | r1;
            r9[r0] = r2;
            r2 = r10 & r3;
            r1 = r2 << r4;
            r0 = r0 + r3;
            r10 = r9.length;
            if (r0 < r10) { block = 45; continue; }
          case 82:
            r10 = r9[0];
            r1 = 225;
            r5 = -r5;
            r5 = r5 & r1;
            r5 = r10 ^ r5;
            r9[r6] = r5;
            return r9;
        }
      }
    }, env);
  }

  // F8660 · be32
  function make8660(env) {
    return H.capture(function be32(arg1, arg2) {
      const value = arg1[arg2];
      const value2 = value << 24;
      const value3 = arg2 + 1;
      const value4 = arg1[value3];
      const value5 = value4 << 16;
      const value6 = arg2 + 2;
      const value7 = arg1[value6];
      const value8 = value7 << 8;
      const value9 = arg2 + 3;
      const value10 = arg1[value9];
      const value11 = value2 | value5;
      const value12 = value11 | value8;
      return value12 | value10;
    }, env);
  }

  // F8661 · rbe32
  function make8661(env) {
    return H.capture(function rbe32(arg1, arg2) {
      const value = arg2 + 3;
      const value2 = arg1[value];
      const value3 = value2 << 24;
      const value4 = arg2 + 2;
      const value5 = arg1[value4];
      const value6 = value5 << 16;
      const value7 = arg2 + 1;
      const value8 = arg1[value7];
      const value9 = value8 << 8;
      const value10 = arg1[arg2];
      const value11 = value3 | value6;
      const value12 = value11 | value9;
      return value12 | value10;
    }, env);
  }

  // F8662 · putBE32
  function make8662(env) {
    return H.capture(function putBE32(arg1, arg2, arg3) {
    }, env);
  }

  // F8663 · GHASH
  function make8663(env) {
    return H.capture(function GHASH(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r11 = env;
      r10 = new.target;
      r10 = r10.prototype;
      r10 = Object.setPrototypeOf({blockLen: null, outputLen: null, s0: 0, s1: 0, s2: 0, s3: 0, finished: false, destroyed: false, rev: false, seen: 0}, r10);
      r8 = r11[2];
      r10.blockLen = r8;
      r10.outputLen = r8;
      r13 = arg1;
      r12 = arg2;
      r15 = r11[0];
      r14 = r11[1];
      r16 = r14[0];
      r8 = void 0;
      r16 = Reflect.apply(r15, r8, [r16]);
      r17 = r16.abytes;
      r16 = "key";
      r0 = 16;
      r16 = Reflect.apply(r17, r8, [r13, r0, r16]);
      if (!(r12 === r8)) {
        r14 = r14[0];
        r14 = Reflect.apply(r15, r8, [r14]);
        r15 = r14.anumber;
        r14 = "expectedLength";
        r14 = Reflect.apply(r15, r8, [r12, r14]);
      }
      r14 = r11[11];
      if (!(typeof r14 === "function")) {
        r27 = "Trying to call a non-function";
        r15 = H.invalid(r27);
      }
      r15 = r13[0];
      r2 = 24;
      r5 = r15 << r2;
      r15 = r13[1];
      r1 = r15 << r0;
      r15 = r13[2];
      r4 = 8;
      r3 = r15 << r4;
      r15 = r13[3];
      r1 = r5 | r1;
      r1 = r1 | r3;
      r7 = r1 | r15;
      if (!(typeof r14 === "function")) {
        r27 = "Trying to call a non-function";
        r15 = H.invalid(r27);
      }
      r15 = r13[4];
      r5 = r15 << r2;
      r15 = r13[5];
      r1 = r15 << r0;
      r15 = r13[6];
      r3 = r15 << r4;
      r15 = r13[7];
      r1 = r5 | r1;
      r1 = r1 | r3;
      r5 = r1 | r15;
      if (!(typeof r14 === "function")) {
        r27 = "Trying to call a non-function";
        r15 = H.invalid(r27);
      }
      r15 = r13[8];
      r6 = r15 << r2;
      r15 = r13[9];
      r1 = r15 << r0;
      r15 = r13[10];
      r3 = r15 << r4;
      r15 = r13[11];
      r1 = r6 | r1;
      r1 = r1 | r3;
      r3 = r1 | r15;
      if (!(typeof r14 === "function")) {
        r27 = "Trying to call a non-function";
        r14 = H.invalid(r27);
      }
      r14 = r13[12];
      r1 = r14 << r2;
      r14 = r13[13];
      r0 = r14 << r0;
      r14 = r13[14];
      r2 = r14 << r4;
      r13 = r13[15];
      r0 = r1 | r0;
      r0 = r0 | r2;
      r1 = r0 | r13;
      r10.h0 = r7;
      r10.h1 = r5;
      r10.h2 = r3;
      r10.h3 = r1;
      if (!(r12)) {
        r12 = 0;
      }
      r9 = r11[3];
      r9 = r12 > r9;
      r10.big = r9;
      r0 = 32;
      if (r9) {
        r0 = 1024;
      }
      r12 = globalThis;
      r13 = H.globalValue("Int32Array");
      r14 = void 0;
      r28 = r14;
      r27 = r0;
      r13 = Reflect.construct(r13, [r27]);
      r13 = H.isObject(r13) ? r13 : r14;
      r10.w0 = r13;
      r13 = H.globalValue("Int32Array");
      r14 = void 0;
      r28 = r14;
      r27 = r0;
      r13 = Reflect.construct(r13, [r27]);
      r13 = H.isObject(r13) ? r13 : r14;
      r10.w1 = r13;
      r13 = H.globalValue("Int32Array");
      r14 = void 0;
      r28 = r14;
      r27 = r0;
      r13 = Reflect.construct(r13, [r27]);
      r13 = H.isObject(r13) ? r13 : r14;
      r10.w2 = r13;
      r12 = H.globalValue("Int32Array");
      r13 = void 0;
      r28 = r13;
      r27 = r0;
      r12 = Reflect.construct(r12, [r27]);
      r12 = H.isObject(r12) ? r12 : r13;
      r10.w3 = r12;
      r15 = r11[14];
      r14 = r10.w0;
      r13 = r10.w1;
      r12 = r10.w2;
      r11 = r10.w3;
      r2 = 2;
      if (r9) {
        r2 = 4;
      }
      r0 = 4;
      if (r9) {
        r0 = r4;
      }
      r28 = void 0;
      r27 = r14;
      r26 = r13;
      r25 = r12;
      r24 = r11;
      r23 = r2;
      r22 = r0;
      r21 = r7;
      r20 = r5;
      r19 = r3;
      r18 = r1;
      r8 = Reflect.apply(r15, r28, [r27, r26, r25, r24, r23, r22, r21, r20, r19, r18]);
      return r10;
    }, env);
  }

  // F8664 · _promote
  function make8664(env) {
    return H.capture(function _promote() {
      "use strict";
      const get_w0 = this.w0;
      const get_fill = get_w0.fill;
      Reflect.apply(get_fill, get_w0, [0]);
      const get_w1 = this.w1;
      const get_fill2 = get_w1.fill;
      Reflect.apply(get_fill2, get_w1, [0]);
      const get_w2 = this.w2;
      const get_fill3 = get_w2.fill;
      Reflect.apply(get_fill3, get_w2, [0]);
      const get_w3 = this.w3;
      const get_fill4 = get_w3.fill;
      Reflect.apply(get_fill4, get_w3, [0]);
      const global_Int32Array = H.globalValue("Int32Array");
      const value = Reflect.construct(global_Int32Array, [1024]);
      const value2 = H.isObject(value) ? value : void 0;
      this.w0 = value2;
      const global_Int32Array2 = H.globalValue("Int32Array");
      const value3 = Reflect.construct(global_Int32Array2, [1024]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      this.w1 = value4;
      const global_Int32Array3 = H.globalValue("Int32Array");
      const value5 = Reflect.construct(global_Int32Array3, [1024]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      this.w2 = value6;
      const global_Int32Array4 = H.globalValue("Int32Array");
      const value7 = Reflect.construct(global_Int32Array4, [1024]);
      const value8 = H.isObject(value7) ? value7 : void 0;
      this.w3 = value8;
      this.big = true;
      const value9 = env[14];
      const get_w02 = this.w0;
      const get_w12 = this.w1;
      const get_w22 = this.w2;
      const get_w32 = this.w3;
      const get_h0 = this.h0;
      const get_h1 = this.h1;
      const get_h2 = this.h2;
      const get_h3 = this.h3;
      value9(get_w02, get_w12, get_w22, get_w32, 4, 8, get_h0, get_h1, get_h2, get_h3);
      return void 0;
    }, env);
  }

  // F8665 · _updateBlock
  function make8665(env) {
    return H.capture(function _updateBlock(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[15];
      const get_w0 = this.w0;
      const get_w1 = this.w1;
      const get_w2 = this.w2;
      const get_w3 = this.w3;
      const get_big = this.big;
      const get_s0 = this.s0;
      const value2 = get_s0 ^ arg1;
      const get_s1 = this.s1;
      const value3 = get_s1 ^ arg2;
      const get_s2 = this.s2;
      const value4 = get_s2 ^ arg3;
      const get_s3 = this.s3;
      const value5 = get_s3 ^ arg4;
      value(get_w0, get_w1, get_w2, get_w3, get_big, value2, value3, value4, value5);
      const value6 = env[9];
      const value7 = value6[0];
      this.s0 = value7;
      const value8 = value6[1];
      this.s1 = value8;
      const value9 = value6[2];
      this.s2 = value9;
      const value10 = value6[3];
      this.s3 = value10;
      value6[0] = 0;
      value6[1] = 0;
      value6[2] = 0;
      value6[3] = 0;
      return void 0;
    }, env);
  }

  // F8666 · update
  function make8666(env) {
    return H.capture(function update(arg1) {
      "use strict";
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
              r0 = this;
              r2 = env;
              r22 = arg1;
              r18 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = void 0;
              r3 = void 0;
              r20 = void 0;
              r5 = r2[0];
              r1 = r2[1];
              r8 = r1[0];
              r8 = Reflect.apply(r5, r18, [r8]);
              r8 = r8.aexists;
              r8 = Reflect.apply(r8, r18, [r0]);
              r1 = r1[0];
              r1 = Reflect.apply(r5, r18, [r1]);
              r1 = r1.abytes;
              r1 = Reflect.apply(r1, r18, [r22]);
              r12 = r22.length;
              r1 = r0.seen;
              r1 = r1 + r12;
              r0.seen = r1;
              r1 = r0.big;
              if (r1) { block = 123; continue; }
              r5 = r0.seen;
              r1 = r2[3];
              if (!(r5 > r1)) { block = 123; continue; }
              r1 = r0._promote;
              r1 = Reflect.apply(r1, r0, []);
            case 123:
              handler = -1;
              r17 = r0.w0;
              r16 = r0.w1;
              r15 = r0.w2;
              r14 = r0.w3;
              r13 = r0.big;
              r8 = r0.rev;
              r5 = r2[2];
              r5 = r12 % r5;
              r21 = r12 - r5;
              r7 = r0.s0;
              r6 = r0.s1;
              r4 = r0.s2;
              r3 = r0.s3;
              handler = 734;
              r5 = 0;
              r20 = 0;
              r11 = 12;
              r10 = 8;
              r9 = 4;
              if (!(r5 < r21)) { block = 446; continue; }
            case 215:
              handler = 734;
              r26 = r2[15];
              r24 = r7;
              if (r8) { block = 316; continue; }
              r29 = r2[11];
              r19 = r20;
              r23 = Reflect.apply(r29, r18, [r22, r19]);
              r33 = r24 ^ r23;
              r25 = r6;
              r23 = r19 + r9;
              r23 = Reflect.apply(r29, r18, [r22, r23]);
              r32 = r25 ^ r23;
              r28 = r4;
              r23 = r19 + r10;
              r23 = Reflect.apply(r29, r18, [r22, r23]);
              r31 = r28 ^ r23;
              r28 = r3;
              r19 = r19 + r11;
              r19 = Reflect.apply(r29, r18, [r22, r19]);
              r30 = r28 ^ r19;
              r39 = void 0;
              r38 = r17;
              r37 = r16;
              r36 = r15;
              r35 = r14;
              r34 = r13;
              r19 = Reflect.apply(r26, r39, [r38, r37, r36, r35, r34, r33, r32, r31, r30]);
              block = 405; continue;
            case 316:
              handler = 734;
              r28 = r2[12];
              r19 = r20;
              r23 = r19 + r11;
              r23 = Reflect.apply(r28, r18, [r22, r23]);
              r33 = r24 ^ r23;
              r24 = r6;
              r23 = r19 + r10;
              r23 = Reflect.apply(r28, r18, [r22, r23]);
              r32 = r24 ^ r23;
              r27 = r4;
              r23 = r19 + r9;
              r23 = Reflect.apply(r28, r18, [r22, r23]);
              r31 = r27 ^ r23;
              r27 = r3;
              r19 = Reflect.apply(r28, r18, [r22, r19]);
              r30 = r27 ^ r19;
              r39 = void 0;
              r38 = r17;
              r37 = r16;
              r36 = r15;
              r35 = r14;
              r34 = r13;
              r19 = Reflect.apply(r26, r39, [r38, r37, r36, r35, r34, r33, r32, r31, r30]);
            case 405:
              handler = 734;
              r19 = r2[9];
              r7 = r19[0];
              r6 = r19[1];
              r4 = r19[2];
              r3 = r19[3];
              r23 = r20;
              r19 = r2[2];
              r19 = r23 + r19;
              r20 = r19;
              if (r19 < r21) { block = 215; continue; }
            case 446:
              handler = 734;
              if (!(r21 < r12)) { block = 677; continue; }
              r20 = r2[10];
              r1 = r20;
              r12 = r20.fill;
              r12 = Reflect.apply(r12, r20, [r5]);
              r19 = r20.set;
              r12 = r22.subarray;
              r12 = Reflect.apply(r12, r22, [r21]);
              r12 = Reflect.apply(r19, r20, [r12]);
              r12 = r2[15];
              r19 = r7;
              if (r8) { block = 580; continue; }
              r24 = r2[11];
              r8 = r1;
              r20 = Reflect.apply(r24, r18, [r8, r5]);
              r33 = r19 ^ r20;
              r21 = r6;
              r20 = Reflect.apply(r24, r18, [r8, r9]);
              r32 = r21 ^ r20;
              r23 = r4;
              r20 = Reflect.apply(r24, r18, [r8, r10]);
              r31 = r23 ^ r20;
              r23 = r3;
              r8 = Reflect.apply(r24, r18, [r8, r11]);
              r30 = r23 ^ r8;
              r39 = void 0;
              r38 = r17;
              r37 = r16;
              r36 = r15;
              r35 = r14;
              r34 = r13;
              r8 = Reflect.apply(r12, r39, [r38, r37, r36, r35, r34, r33, r32, r31, r30]);
              block = 657; continue;
            case 580:
              handler = 734;
              r20 = r2[12];
              r8 = r1;
              r11 = Reflect.apply(r20, r18, [r8, r11]);
              r33 = r19 ^ r11;
              r19 = r6;
              r10 = Reflect.apply(r20, r18, [r8, r10]);
              r32 = r19 ^ r10;
              r19 = r4;
              r9 = Reflect.apply(r20, r18, [r8, r9]);
              r31 = r19 ^ r9;
              r19 = r3;
              r8 = Reflect.apply(r20, r18, [r8, r5]);
              r30 = r19 ^ r8;
              r39 = void 0;
              r38 = r17;
              r37 = r16;
              r36 = r15;
              r35 = r14;
              r34 = r13;
              r8 = Reflect.apply(r12, r39, [r38, r37, r36, r35, r34, r33, r32, r31, r30]);
            case 657:
              handler = 734;
              r8 = r2[9];
              r7 = r8[0];
              r6 = r8[1];
              r4 = r8[2];
              r3 = r8[3];
            case 677:
              handler = 734;
              r0.s0 = r7;
              r0.s1 = r6;
              r0.s2 = r4;
              r0.s3 = r3;
              handler = -1;
              r4 = r2[9];
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              r4 = r2[10];
              r1 = r4;
              r3 = r4.fill;
              r3 = Reflect.apply(r3, r4, [r5]);
              return r0;
            case 734:
              handler = -1;
              r0 = caught;
              r5 = r2[9];
              r4 = r5.fill;
              r3 = 0;
              r4 = Reflect.apply(r4, r5, [r3]);
              r2 = r2[10];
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

  // F8667 · destroy
  function make8667(env) {
    return H.capture(function destroy() {
      "use strict";
      this.destroyed = true;
      this.s0 = 0;
      this.s1 = 0;
      this.s2 = 0;
      this.s3 = 0;
      this.h0 = 0;
      this.h1 = 0;
      this.h2 = 0;
      this.h3 = 0;
      const get_w0 = this.w0;
      const get_fill = get_w0.fill;
      Reflect.apply(get_fill, get_w0, [0]);
      const get_w1 = this.w1;
      const get_fill2 = get_w1.fill;
      Reflect.apply(get_fill2, get_w1, [0]);
      const get_w2 = this.w2;
      const get_fill3 = get_w2.fill;
      Reflect.apply(get_fill3, get_w2, [0]);
      const get_w3 = this.w3;
      const get_fill4 = get_w3.fill;
      Reflect.apply(get_fill4, get_w3, [0]);
      return void 0;
    }, env);
  }

  // F8668 · digestInto
  function make8668(env) {
    return H.capture(function digestInto(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = this;
      r9 = env;
      r8 = arg1;
      r11 = r9[0];
      r10 = r9[1];
      r12 = r10[0];
      r5 = void 0;
      r12 = Reflect.apply(r11, r5, [r12]);
      r12 = r12.aexists;
      r12 = Reflect.apply(r12, r5, [r7]);
      r10 = r10[0];
      r10 = Reflect.apply(r11, r5, [r10]);
      r10 = r10.aoutput;
      r10 = Reflect.apply(r10, r5, [r8, r7]);
      r6 = true;
      r7.finished = r6;
      r9 = r9[13];
      r10 = r7.s0;
      if (!(typeof r9 === "function")) {
        r14 = "Trying to call a non-function";
        r11 = H.invalid(r14);
      }
      r3 = 24;
      r2 = r10 >>> r3;
      r1 = 0;
      r8[r1] = r2;
      r2 = 16;
      r0 = r10 >>> r2;
      r1 = 1;
      r8[r1] = r0;
      r1 = 8;
      r4 = r10 >>> r1;
      r0 = 2;
      r8[r0] = r4;
      r0 = 3;
      r8[r0] = r10;
      r10 = r7.s1;
      if (!(typeof r9 === "function")) {
        r14 = "Trying to call a non-function";
        r11 = H.invalid(r14);
      }
      r4 = r10 >>> r3;
      r0 = 4;
      r8[r0] = r4;
      r4 = r10 >>> r2;
      r0 = 5;
      r8[r0] = r4;
      r4 = r10 >>> r1;
      r0 = 6;
      r8[r0] = r4;
      r0 = 7;
      r8[r0] = r10;
      r10 = r7.s2;
      if (!(typeof r9 === "function")) {
        r14 = "Trying to call a non-function";
        r11 = H.invalid(r14);
      }
      r0 = r10 >>> r3;
      r8[r1] = r0;
      r4 = r10 >>> r2;
      r0 = 9;
      r8[r0] = r4;
      r4 = r10 >>> r1;
      r0 = 10;
      r8[r0] = r4;
      r0 = 11;
      r8[r0] = r10;
      r7 = r7.s3;
      if (!(typeof r9 === "function")) {
        r14 = "Trying to call a non-function";
        r9 = H.invalid(r14);
      }
      r0 = r7 >>> r3;
      r3 = 12;
      r8[r3] = r0;
      r3 = r7 >>> r2;
      r2 = 13;
      r8[r2] = r3;
      r2 = r7 >>> r1;
      r1 = 14;
      r8[r1] = r2;
      r1 = 15;
      r8[r1] = r7;
      return r5;
    }, env);
  }

  // F8669 · digest
  function make8669(env) {
    return H.capture(function digest() {
      "use strict";
      const global_Uint8Array = H.globalValue("Uint8Array");
      const value = env[2];
      const value2 = Reflect.construct(global_Uint8Array, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      const get_digestInto = this.digestInto;
      Reflect.apply(get_digestInto, this, [value3]);
      const get_destroy = this.destroy;
      Reflect.apply(get_destroy, this, []);
      return value3;
    }, env);
  }

  // F8670 · Polyval
  function make8670(env) {
    return H.capture(function Polyval(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = H.EMPTY;
              r7 = arg1;
              r4 = r5[0];
              r1 = r5[1];
              r2 = r1[0];
              r3 = void 0;
              r2 = Reflect.apply(r4, r3, [r2]);
              r8 = r2.abytes;
              r6 = "key";
              r2 = 16;
              r2 = Reflect.apply(r8, r3, [r7, r2, r6]);
              r6 = r5[21];
              r2 = r1[0];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.copyBytes;
              r2 = Reflect.apply(r2, r3, [r7]);
              r6 = Reflect.apply(r6, r3, [r2]);
              handler = 143;
              r10 = arg2;
              r7 = new.target;
              r5 = r5[25];
              r5 = H.proto(r5);
              r6 = void 0;
              r12 = r6;
              r11 = r2;
              r5 = Reflect.construct(r5, [r11, r10], r7);
              r7 = r0;
              if (r7 !== H.EMPTY) H.invalid('Repeated super call');
              r0 = H.isObject(r5) ? r5 : r6;
              handler = -1;
              r5 = r1[0];
              r5 = Reflect.apply(r4, r3, [r5]);
              r5 = r5.clean;
              r5 = Reflect.apply(r5, r3, [r2]);
              r5 = true;
              r0.rev = r5;
              return r0;
            case 143:
              handler = -1;
              r0 = caught;
              r1 = r1[0];
              r1 = Reflect.apply(r4, r3, [r1]);
              r1 = r1.clean;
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

  // F8671 · digestInto
  function make8671(env) {
    return H.capture(function digestInto(arg1) {
      "use strict";
      const value = env[24];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "digestInto", this);
      Reflect.apply(value3, this, [arg1]);
      const get_subarray = arg1.subarray;
      const get_outputLen = this.outputLen;
      const value4 = Reflect.apply(get_subarray, arg1, [0, get_outputLen]);
      const get_reverse = value4.reverse;
      Reflect.apply(get_reverse, value4, []);
      return void 0;
    }, env);
  }

  // F8672
  function make8672(env) {
    return H.capture(function fn8672(arg1, arg2) {
      const value = env[22];
      return Reflect.construct(value, [arg1, arg2]);
    }, env);
  }

  // F8673
  function make8673(env) {
    return H.capture(function fn8673(arg1, arg2) {
      const value = env[23];
      return Reflect.construct(value, [arg1, arg2]);
    }, env);
  }

  // F21405 · fn
  function make21405(env) {
    return H.capture(function fn(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r12 = arg2;
              r1 = env.p;
              r2 = r1[0];
              r0 = r1[1];
              r4 = r0[0];
              r3 = void 0;
              r4 = Reflect.apply(r2, r3, [r4]);
              r7 = r4.abytes;
              r6 = "key";
              r4 = 16;
              r4 = Reflect.apply(r7, r3, [r12, r4, r6]);
              r0 = r0[0];
              r0 = Reflect.apply(r2, r3, [r0]);
              r0 = r0.abytes;
              r0 = Reflect.apply(r0, r3, [r5]);
              r0 = env;
              r6 = r0[0];
              if (r6) { block = 128; continue; }
              r8 = r1[11];
              r0 = 0;
              r0 = Reflect.apply(r8, r3, [r12, r0]);
              r2 = 4;
              r2 = Reflect.apply(r8, r3, [r12, r2]);
              r4 = 8;
              r4 = Reflect.apply(r8, r3, [r12, r4]);
              r7 = 12;
              r9 = Reflect.apply(r8, r3, [r12, r7]);
              r8 = r4;
              r7 = r2;
              r4 = r0;
              block = 238; continue;
            case 128:
              handler = -1;
              r11 = r1[12];
              r0 = 12;
              r13 = Reflect.apply(r11, r3, [r12, r0]);
              r0 = 8;
              r2 = Reflect.apply(r11, r3, [r12, r0]);
              r0 = 4;
              r10 = Reflect.apply(r11, r3, [r12, r0]);
              r0 = 0;
              r12 = Reflect.apply(r11, r3, [r12, r0]);
              r14 = 31;
              r15 = r10 << r14;
              r0 = 1;
              r11 = r12 >>> r0;
              r9 = r11 | r15;
              r15 = r2 << r14;
              r10 = r10 >>> r0;
              r8 = r10 | r15;
              r14 = r13 << r14;
              r2 = r2 >>> r0;
              r7 = r2 | r14;
              r14 = 3774873600.0;
              r12 = r12 & r0;
              r12 = -r12;
              r12 = r14 & r12;
              r0 = r13 >>> r0;
              r4 = r0 ^ r12;
            case 238:
              handler = -1;
              r2 = r1[17];
              r18 = r5.length;
              r23 = void 0;
              r22 = r4;
              r21 = r7;
              r20 = r8;
              r19 = r9;
              r2 = Reflect.apply(r2, r23, [r22, r21, r20, r19, r18]);
              r0 = globalThis;
              r7 = H.globalValue("Uint8Array");
              r22 = r1[2];
              r4 = void 0;
              r23 = r4;
              r0 = Reflect.construct(r7, [r22]);
              handler = 340;
              r0 = H.isObject(r0) ? r0 : r4;
              r4 = r1[18];
              r4 = Reflect.apply(r4, r3, [r2, r5, r6]);
              r5 = r1[19];
              r23 = void 0;
              r22 = r0;
              r21 = 0;
              r20 = 0;
              r19 = 0;
              r18 = 0;
              r17 = 0;
              r16 = r6;
              r4 = Reflect.apply(r5, r23, [r22, r21, r20, r19, r18, r17, r16]);
              handler = -1;
              r4 = r1[20];
              r4 = Reflect.apply(r4, r3, [r2]);
              return r0;
            case 340:
              handler = -1;
              r0 = caught;
              r1 = r1[20];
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

  return make1146(void 0);
};
