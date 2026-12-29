// Metro 1101 · binaryStringOfBytes
module.exports = function(H) {
  // F1102
  function make1102(env) {
    return H.capture(function module1101(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.binaryStringOfBytes = make8219(void 0);
      exports.bytesOfBinaryString = make8216(void 0);
      exports.bytesOfUtf8 = make8218(void 0);
      exports.isBinary = make8221(void 0);
      exports.toUnsignedBytes = make8217(void 0);
      exports.uint8Of = make8222(void 0);
      exports.uint8OfBinaryString = make8223(void 0);
      exports.utf8OfBytes = make8220(void 0);
      return void 0;
    }, env);
  }

  // F8216 · bytesOfBinaryString
  function make8216(env) {
    return H.capture(function bytesOfBinaryString(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r5 = globalThis;
            r8 = H.globalValue("Array");
            r9 = r7.length;
            r6 = void 0;
            r10 = r6;
            r5 = Reflect.construct(r8, [r9]);
            r5 = H.isObject(r5) ? r5 : r6;
            r6 = r7.length;
            r0 = 0;
            r4 = r0 < r6;
            r1 = 255;
            r2 = 1;
            if (!r4) { block = 83; continue; }
          case 51:
            r6 = r7.charCodeAt;
            r6 = Reflect.apply(r6, r7, [r0]);
            r3 = r6 & r1;
            r5[r0] = r3;
            r0 = r0 + r2;
            r6 = r7.length;
            if (r0 < r6) { block = 51; continue; }
          case 83:
            return r5;
        }
      }
    }, env);
  }

  // F8217 · toUnsignedBytes
  function make8217(env) {
    return H.capture(function toUnsignedBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r2 = Reflect.apply(r1, r2, [r4]);
      r1 = r4;
      if (r2) {
        r3 = r4.map;
        r0 = void 0;
        r2 = make21288(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F8218 · bytesOfUtf8
  function make8218(env) {
    return H.capture(function bytesOfUtf8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r26 = arg1;
            r24 = [];
            r25 = r26.length;
            r4 = 0;
            r23 = r4 < r25;
            r9 = 1;
            r8 = 6;
            r5 = 63;
            r6 = 128;
            r11 = 192;
            r10 = 12;
            r12 = 224;
            r13 = 18;
            r14 = 240;
            r15 = 65536;
            r20 = 2048;
            r16 = 65533;
            r21 = 57343;
            r17 = 55296;
            r18 = 56320;
            r19 = 10;
            r22 = 56319;
            if (!r23) { block = 386; continue; }
          case 96:
            r25 = r26.charCodeAt;
            r28 = Reflect.apply(r25, r26, [r4]);
            r0 = r4;
            r25 = r28;
            r1 = r0;
            if (!(r28 >= r17)) { block = 203; continue; }
            r25 = r28;
            r1 = r0;
            if (!(r28 <= r22)) { block = 203; continue; }
            r2 = r0 + r9;
            r27 = r26.length;
            r25 = r28;
            r1 = r0;
            if (!(r2 < r27)) { block = 203; continue; }
            r27 = r26.charCodeAt;
            r27 = Reflect.apply(r27, r26, [r2]);
            r25 = r28;
            r1 = r0;
            if (!(r27 >= r18)) { block = 203; continue; }
            r25 = r28;
            r1 = r0;
            if (!(r27 <= r21)) { block = 203; continue; }
            r0 = r28 - r17;
            r3 = r27 - r18;
            r0 = r0 << r19;
            r0 = r15 + r0;
            r25 = r0 + r3;
            r1 = r2;
          case 203:
            r27 = r25;
            if (!(r25 >= r17)) { block = 220; continue; }
            r27 = r25;
            if (!(r27 <= r21)) { block = 220; continue; }
            r27 = r16;
          case 220:
            if (r27 < r6) { block = 360; continue; }
            if (r27 < r20) { block = 331; continue; }
            if (r27 < r15) { block = 289; continue; }
            r25 = r24.push;
            r2 = r27 >> r13;
            r0 = r27 >> r10;
            r3 = r27 >> r8;
            r7 = r27 & r5;
            r29 = r6 | r7;
            r3 = r3 & r5;
            r30 = r6 | r3;
            r0 = r0 & r5;
            r31 = r6 | r0;
            r32 = r14 | r2;
            r33 = r24;
            r25 = Reflect.apply(r25, r33, [r32, r31, r30, r29]);
            block = 370; continue;
          case 289:
            r25 = r24.push;
            r2 = r27 >> r10;
            r0 = r27 >> r8;
            r3 = r27 & r5;
            r3 = r6 | r3;
            r0 = r0 & r5;
            r0 = r6 | r0;
            r2 = r12 | r2;
            r25 = Reflect.apply(r25, r24, [r2, r0, r3]);
            block = 370; continue;
          case 331:
            r25 = r24.push;
            r2 = r27 >> r8;
            r0 = r27 & r5;
            r0 = r6 | r0;
            r2 = r11 | r2;
            r25 = Reflect.apply(r25, r24, [r2, r0]);
            block = 370; continue;
          case 360:
            r25 = r24.push;
            r25 = Reflect.apply(r25, r24, [r27]);
          case 370:
            r4 = r1 + r9;
            r25 = r26.length;
            if (r4 < r25) { block = 96; continue; }
          case 386:
            return r24;
        }
      }
    }, env);
  }

  // F8219 · binaryStringOfBytes
  function make8219(env) {
    return H.capture(function binaryStringOfBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r6 = r10.length;
            r0 = 0;
            r5 = r0 < r6;
            r8 = "";
            r9 = globalThis;
            r2 = 8192;
            r3 = void 0;
            r4 = null;
            r6 = r8;
            if (!r5) { block = 108; continue; }
          case 36:
            r7 = H.globalValue("String");
            r12 = r7.fromCharCode;
            r11 = r12.apply;
            r7 = r10.slice;
            r1 = r0 + r2;
            r14 = Reflect.apply(r7, r10, [r0, r1]);
            r13 = r14.map;
            r7 = make21289(r3);
            r7 = Reflect.apply(r13, r14, [r7]);
            r7 = Reflect.apply(r11, r12, [r4, r7]);
            r8 = r8 + r7;
            r7 = r10.length;
            r6 = r8;
            r0 = r1;
            if (r0 < r7) { block = 36; continue; }
          case 108:
            return r6;
        }
      }
    }, env);
  }

  // F8220 · utf8OfBytes
  function make8220(env) {
    return H.capture(function utf8OfBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r60 = arg1;
            r55 = r60.length;
            r25 = 3;
            r54 = r55 >= r25;
            r33 = 0;
            r23 = 0;
            if (!r54) { block = 79; continue; }
            r55 = r60[0];
            r41 = 255;
            r43 = r55 & r41;
            r42 = 239;
            r23 = 0;
            if (!(r43 === r42)) { block = 79; continue; }
            r55 = r60[1];
            r43 = r55 & r41;
            r42 = 187;
            r23 = 0;
            if (!(r43 === r42)) { block = 79; continue; }
            r55 = r60[2];
            r42 = r55 & r41;
            r41 = 191;
            r23 = 0;
            if (!(r42 === r41)) { block = 79; continue; }
            r23 = r25;
          case 79:
            r58 = [];
            r55 = r60.length;
            r50 = r23 < r55;
            r59 = "";
            r10 = 1;
            r55 = globalThis;
            r54 = null;
            r44 = 8192;
            r26 = 65536;
            r27 = 56320;
            r28 = 1023;
            r29 = 55296;
            r30 = 10;
            r31 = 65533;
            r17 = 63;
            r18 = 6;
            r12 = 191;
            r13 = 128;
            r16 = 255;
            r19 = -1;
            r34 = 31;
            r35 = 159;
            r32 = 2;
            r36 = 15;
            r45 = 237;
            r37 = 160;
            r46 = 224;
            r38 = 143;
            r39 = 7;
            r47 = 244;
            r40 = 144;
            r48 = 240;
            r43 = 239;
            r42 = 223;
            r41 = 194;
            r56 = r59;
            if (!r50) { block = 780; continue; }
          case 217:
            r57 = r60[r23];
            r15 = r57 & r16;
            r63 = r59;
            r24 = r23;
            if (r15 < r13) { block = 660; continue; }
            if (!(r41 <= r15)) { block = 249; continue; }
            if (r15 <= r42) { block = 417; continue; }
          case 249:
            if (!(r46 <= r15)) { block = 257; continue; }
            if (r15 <= r43) { block = 373; continue; }
          case 257:
            if (!(r48 <= r15)) { block = 265; continue; }
            if (r15 <= r47) { block = 329; continue; }
          case 265:
            r57 = r58.push;
            r57 = Reflect.apply(r57, r58, [r31]);
            r57 = r58.length;
            r61 = r63;
            if (!(r57 >= r44)) { block = 320; continue; }
            r57 = H.globalValue("String");
            r62 = r57.fromCharCode;
            r57 = r62.apply;
            r57 = Reflect.apply(r57, r62, [r54, r58]);
            r61 = r63 + r57;
            r58.length = r33;
          case 320:
            r22 = r24 + r10;
            block = 759; continue;
          case 329:
            r6 = r13;
            if (!(r15 === r48)) { block = 339; continue; }
            r6 = r40;
          case 339:
            r9 = r15 & r39;
            r3 = r12;
            r4 = r6;
            r1 = r9;
            r14 = r25;
            if (!(r15 === r47)) { block = 430; continue; }
            r3 = r38;
            r4 = r6;
            r1 = r9;
            r14 = r25;
            block = 430; continue;
          case 373:
            r6 = r13;
            if (!(r15 === r46)) { block = 383; continue; }
            r6 = r37;
          case 383:
            r9 = r15 & r36;
            r3 = r12;
            r4 = r6;
            r1 = r9;
            r14 = r32;
            if (!(r15 === r45)) { block = 430; continue; }
            r3 = r35;
            r4 = r6;
            r1 = r9;
            r14 = r32;
            block = 430; continue;
          case 417:
            r1 = r15 & r34;
            r3 = r12;
            r4 = r13;
            r14 = r10;
          case 430:
            r2 = r24 + r10;
            r5 = r1;
            r50 = true;
            r9 = r2;
            r6 = r5;
            r1 = 0;
            if (!(r1 < r14)) { block = 551; continue; }
          case 451:
            r57 = r60.length;
            r53 = r2 < r57;
            r11 = r1;
            r8 = r2;
            r21 = r3;
            r20 = r4;
            r7 = r5;
            r0 = r19;
            if (!r53) { block = 489; continue; }
            r57 = r60[r8];
            r0 = r57 & r16;
          case 489:
            r50 = false;
            r9 = r8;
            r6 = r7;
            if (r0 < r20) { block = 551; continue; }
            r50 = false;
            r9 = r8;
            r6 = r7;
            if (r21 < r0) { block = 551; continue; }
            r0 = r0 & r17;
            r7 = r7 << r18;
            r5 = r7 | r0;
            r2 = r8 + r10;
            r1 = r11 + r10;
            r3 = r12;
            r4 = r13;
            r50 = true;
            r9 = r2;
            r6 = r5;
            if (r1 < r14) { block = 451; continue; }
          case 551:
            r1 = r31;
            if (!r50) { block = 560; continue; }
            r1 = r6;
          case 560:
            if (r26 <= r1) { block = 576; continue; }
            r57 = r58.push;
            r57 = Reflect.apply(r57, r58, [r1]);
            block = 607; continue;
          case 576:
            r1 = r1 - r26;
            r57 = r58.push;
            r6 = r1 & r28;
            r6 = r27 + r6;
            r1 = r1 >> r30;
            r1 = r29 + r1;
            r57 = Reflect.apply(r57, r58, [r1, r6]);
          case 607:
            r62 = r58.length;
            r57 = r63;
            if (!(r62 >= r44)) { block = 652; continue; }
            r62 = H.globalValue("String");
            r64 = r62.fromCharCode;
            r62 = r64.apply;
            r62 = Reflect.apply(r62, r64, [r54, r58]);
            r57 = r63 + r62;
            r58.length = r33;
          case 652:
            r61 = r57;
            r22 = r9;
            block = 759; continue;
          case 660:
            if (r26 <= r15) { block = 676; continue; }
            r57 = r58.push;
            r57 = Reflect.apply(r57, r58, [r15]);
            block = 707; continue;
          case 676:
            r15 = r15 - r26;
            r57 = r58.push;
            r9 = r15 & r28;
            r9 = r27 + r9;
            r15 = r15 >> r30;
            r15 = r29 + r15;
            r57 = Reflect.apply(r57, r58, [r15, r9]);
          case 707:
            r62 = r58.length;
            r57 = r63;
            if (!(r62 >= r44)) { block = 752; continue; }
            r62 = H.globalValue("String");
            r64 = r62.fromCharCode;
            r62 = r64.apply;
            r62 = Reflect.apply(r62, r64, [r54, r58]);
            r57 = r63 + r62;
            r58.length = r33;
          case 752:
            r22 = r24 + r10;
            r61 = r57;
          case 759:
            r57 = r60.length;
            r59 = r61;
            r23 = r22;
            r56 = r59;
            if (r23 < r57) { block = 217; continue; }
          case 780:
            r55 = H.globalValue("String");
            r57 = r55.fromCharCode;
            r55 = r57.apply;
            r55 = Reflect.apply(r55, r57, [r54, r58]);
            r55 = r56 + r55;
            return r55;
        }
      }
    }, env);
  }

  // F8221 · isBinary
  function make8221(env) {
    return H.capture(function isBinary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r0 = H.globalValue("ArrayBuffer");
      r0 = r3 instanceof r0;
      if (!(r0)) {
        r2 = H.globalValue("ArrayBuffer");
        r1 = r2.isView;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F8222 · uint8Of
  function make8222(env) {
    return H.capture(function uint8Of(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("ArrayBuffer");
      r0 = r4 instanceof r2;
      r2 = H.globalValue("Uint8Array");
      if (!(r0)) {
        r9 = r4.buffer;
        r8 = r4.byteOffset;
        r7 = r4.byteLength;
        r3 = void 0;
        r10 = r3;
        r1 = Reflect.construct(r2, [r9, r8, r7]);
        r1 = H.isObject(r1) ? r1 : r3;
      } else {
        r3 = void 0;
        r10 = r3;
        r9 = r4;
        r2 = Reflect.construct(r2, [r9]);
        r1 = H.isObject(r2) ? r2 : r3;
      }
      return r1;
    }, env);
  }

  // F8223 · uint8OfBinaryString
  function make8223(env) {
    return H.capture(function uint8OfBinaryString(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r5 = globalThis;
            r8 = H.globalValue("Uint8Array");
            r9 = r7.length;
            r6 = void 0;
            r10 = r6;
            r5 = Reflect.construct(r8, [r9]);
            r5 = H.isObject(r5) ? r5 : r6;
            r6 = r7.length;
            r0 = 0;
            r4 = r0 < r6;
            r1 = 255;
            r2 = 1;
            if (!r4) { block = 83; continue; }
          case 51:
            r6 = r7.charCodeAt;
            r6 = Reflect.apply(r6, r7, [r0]);
            r3 = r6 & r1;
            r5[r0] = r3;
            r0 = r0 + r2;
            r6 = r7.length;
            if (r0 < r6) { block = 51; continue; }
          case 83:
            return r5;
        }
      }
    }, env);
  }

  // F21288
  function make21288(env) {
    return H.capture(function fn21288(arg1) {
      return arg1 & 255;
    }, env);
  }

  // F21289
  function make21289(env) {
    return H.capture(function fn21289(arg1) {
      return arg1 & 255;
    }, env);
  }

  return make1102(void 0);
};
