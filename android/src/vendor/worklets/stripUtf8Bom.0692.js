// Metro 692 · stripUtf8Bom
module.exports = function(H) {
  // F693
  function make693(env) {
    return H.capture(function module692(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.stripUtf8Bom = make6423(void 0);
      exports.utf8Decode = make6422(void 0);
      exports.utf8Encode = make6421(void 0);
      return void 0;
    }, env);
  }

  // F6421 · utf8Encode
  function make6421(env) {
    return H.capture(function utf8Encode(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = arg1;
            r23 = globalThis;
            r22 = H.globalValue("globalThis");
            r22 = r22.TextEncoder;
            r21 = void 0;
            if (!(r22 === r21)) { block = 344; continue; }
            r26 = [];
            r25 = r24.length;
            r4 = 0;
            r21 = r4 < r25;
            r9 = 1;
            r8 = 6;
            r5 = 63;
            r6 = 128;
            r11 = 192;
            r10 = 12;
            r12 = 224;
            r13 = 18;
            r14 = 240;
            r16 = 65536;
            r17 = 2048;
            r15 = 65533;
            r18 = 57343;
            r19 = 55296;
            r20 = 65535;
            if (!r21) { block = 318; continue; }
          case 110:
            r25 = r24.codePointAt;
            r25 = Reflect.apply(r25, r24, [r4]);
            r1 = r4;
            r3 = r1;
            if (!(r25 > r20)) { block = 135; continue; }
            r3 = r1 + r9;
          case 135:
            r27 = r25;
            if (!(r25 >= r19)) { block = 152; continue; }
            r27 = r25;
            if (!(r27 <= r18)) { block = 152; continue; }
            r27 = r15;
          case 152:
            if (r27 < r6) { block = 292; continue; }
            if (r27 < r17) { block = 263; continue; }
            if (r27 < r16) { block = 221; continue; }
            r25 = r26.push;
            r1 = r27 >> r13;
            r0 = r27 >> r10;
            r2 = r27 >> r8;
            r7 = r27 & r5;
            r28 = r6 | r7;
            r2 = r2 & r5;
            r29 = r6 | r2;
            r0 = r0 & r5;
            r30 = r6 | r0;
            r31 = r14 | r1;
            r32 = r26;
            r25 = Reflect.apply(r25, r32, [r31, r30, r29, r28]);
            block = 302; continue;
          case 221:
            r25 = r26.push;
            r1 = r27 >> r10;
            r0 = r27 >> r8;
            r2 = r27 & r5;
            r2 = r6 | r2;
            r0 = r0 & r5;
            r0 = r6 | r0;
            r1 = r12 | r1;
            r25 = Reflect.apply(r25, r26, [r1, r0, r2]);
            block = 302; continue;
          case 263:
            r25 = r26.push;
            r1 = r27 >> r8;
            r0 = r27 & r5;
            r0 = r6 | r0;
            r1 = r11 | r1;
            r25 = Reflect.apply(r25, r26, [r1, r0]);
            block = 302; continue;
          case 292:
            r25 = r26.push;
            r25 = Reflect.apply(r25, r26, [r27]);
          case 302:
            r4 = r3 + r9;
            r25 = r24.length;
            if (r4 < r25) { block = 110; continue; }
          case 318:
            r23 = H.globalValue("Uint8Array");
            r25 = void 0;
            r32 = r25;
            r31 = r26;
            r23 = Reflect.construct(r23, [r31]);
            r23 = H.isObject(r23) ? r23 : r25;
            return r23;
          case 344:
            r23 = void 0;
            r32 = r23;
            r22 = Reflect.construct(r22, []);
            r23 = H.isObject(r22) ? r22 : r23;
            r22 = r23.encode;
            r22 = Reflect.apply(r22, r23, [r24]);
            return r22;
        }
      }
    }, env);
  }

  // F6422 · utf8Decode
  function make6422(env) {
    return H.capture(function utf8Decode(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r48 = arg1;
            r51 = [];
            r47 = r48.length;
            r24 = 0;
            r46 = r24 < r47;
            r14 = 191;
            r15 = 128;
            r27 = 31;
            r19 = 1;
            r28 = 15;
            r29 = 2;
            r30 = 159;
            r38 = 237;
            r31 = 160;
            r39 = 224;
            r32 = 7;
            r33 = 3;
            r34 = 143;
            r40 = 244;
            r35 = 144;
            r41 = 240;
            r9 = 65533;
            r42 = 239;
            r43 = 223;
            r44 = 194;
            r45 = 127;
            r36 = 63;
            r37 = 6;
            r13 = 0;
            r17 = r14;
            r18 = r15;
            r16 = 0;
            r11 = 0;
            r10 = 0;
            r26 = 0;
            if (!r46) { block = 483; continue; }
          case 112:
            r49 = r48[r13];
            r8 = r13;
            r20 = r17;
            r21 = r18;
            r12 = r16;
            r22 = r11;
            r23 = r10;
            if (r22 === r24) { block = 248; continue; }
            if (r49 < r21) { block = 218; continue; }
            if (r49 > r20) { block = 218; continue; }
            r1 = r49 & r36;
            r2 = r23 << r37;
            r3 = r2 | r1;
            r0 = r12 + r19;
            r25 = r8 + r19;
            r2 = r25;
            r4 = r14;
            r5 = r15;
            r6 = r3;
            r1 = r22;
            if (!(r0 === r1)) { block = 450; continue; }
            r47 = r51.push;
            r47 = Reflect.apply(r47, r51, [r3]);
            r2 = r25;
            r4 = r14;
            r5 = r15;
            r0 = 0;
            r1 = 0;
            r6 = 0;
            block = 450; continue;
          case 218:
            r47 = r51.push;
            r47 = Reflect.apply(r47, r51, [r9]);
            r2 = r8;
            r4 = r14;
            r5 = r15;
            r0 = 0;
            r1 = 0;
            r6 = 0;
            block = 450; continue;
          case 248:
            r8 = r8 + r19;
            if (r49 <= r45) { block = 422; continue; }
            if (!(r49 >= r44)) { block = 270; continue; }
            if (r49 <= r43) { block = 401; continue; }
          case 270:
            if (!(r49 >= r39)) { block = 278; continue; }
            if (r49 <= r42) { block = 360; continue; }
          case 278:
            if (!(r49 >= r41)) { block = 286; continue; }
            if (r49 <= r40) { block = 319; continue; }
          case 286:
            r47 = r51.push;
            r47 = Reflect.apply(r47, r51, [r9]);
            r2 = r8;
            r4 = r20;
            r5 = r21;
            r0 = r12;
            r1 = r22;
            r6 = r23;
            block = 450; continue;
          case 319:
            r3 = r15;
            if (!(r49 === r41)) { block = 329; continue; }
            r3 = r35;
          case 329:
            r7 = r14;
            if (!(r49 === r40)) { block = 339; continue; }
            r7 = r34;
          case 339:
            r6 = r49 & r32;
            r4 = r7;
            r2 = r8;
            r5 = r3;
            r0 = r12;
            r1 = r33;
            block = 450; continue;
          case 360:
            r3 = r15;
            if (!(r49 === r39)) { block = 370; continue; }
            r3 = r31;
          case 370:
            r7 = r14;
            if (!(r49 === r38)) { block = 380; continue; }
            r7 = r30;
          case 380:
            r6 = r49 & r28;
            r4 = r7;
            r2 = r8;
            r5 = r3;
            r0 = r12;
            r1 = r29;
            block = 450; continue;
          case 401:
            r6 = r49 & r27;
            r2 = r8;
            r4 = r20;
            r5 = r21;
            r0 = r12;
            r1 = r19;
            block = 450; continue;
          case 422:
            r47 = r51.push;
            r47 = Reflect.apply(r47, r51, [r49]);
            r2 = r8;
            r4 = r20;
            r5 = r21;
            r0 = r12;
            r1 = r22;
            r6 = r23;
          case 450:
            r47 = r48.length;
            r13 = r2;
            r17 = r4;
            r18 = r5;
            r16 = r0;
            r11 = r1;
            r10 = r6;
            r26 = r11;
            if (r13 < r47) { block = 112; continue; }
          case 483:
            if (r26 === r24) { block = 497; continue; }
            r47 = r51.push;
            r47 = Reflect.apply(r47, r51, [r9]);
          case 497:
            r47 = r51.length;
            r46 = r24 < r47;
            r49 = "";
            r50 = globalThis;
            r26 = 4096;
            r9 = 0;
            r47 = r49;
            if (!r46) { block = 598; continue; }
          case 526:
            r53 = H.globalValue("String");
            r52 = r53.fromCodePoint;
            r48 = r51.slice;
            r10 = r9 + r26;
            r56 = Reflect.apply(r48, r51, [r9, r10]);
            r48 = [];
            r57 = r48;
            r55 = 0;
            r11 = H.append(r57, r56, r55);
            r57 = r52;
            r56 = r48;
            r55 = r53;
            r48 = Reflect.apply(r57, r55, r56);
            r49 = r49 + r48;
            r48 = r51.length;
            r47 = r49;
            r9 = r10;
            if (r9 < r48) { block = 526; continue; }
          case 598:
            return r47;
        }
      }
    }, env);
  }

  // F6423 · stripUtf8Bom
  function make6423(env) {
    return H.capture(function stripUtf8Bom(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.length;
            r1 = 3;
            if (!(r2 >= r1)) { block = 48; continue; }
            r2 = r3[0];
            r0 = 239;
            if (!(r2 === r0)) { block = 48; continue; }
            r2 = r3[1];
            r0 = 187;
            if (!(r2 === r0)) { block = 48; continue; }
            r2 = r3[2];
            r0 = 191;
            if (r2 === r0) { block = 50; continue; }
          case 48:
            return r3;
          case 50:
            r2 = r3.subarray;
            r2 = Reflect.apply(r2, r3, [r1]);
            return r2;
        }
      }
    }, env);
  }

  return make693(void 0);
};
