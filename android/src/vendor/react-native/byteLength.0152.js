// Metro 152 · byteLength
module.exports = function(H) {
  // F153
  function make153(env) {
    return H.capture(function module152(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = H.scope(env);
            r7 = exports;
            r4 = void 0;
            r6 = make4259(r4);
            r7.byteLength = r6;
            r6 = make4260(r8);
            r7.toByteArray = r6;
            r6 = make4261(r8);
            r7.fromByteArray = r6;
            r9 = [];
            r8[0] = r9;
            r7 = [];
            r8[1] = r7;
            r10 = globalThis;
            r6 = r10.Uint8Array;
            if (!(typeof r6 === "undefined")) { block = 81; continue; }
            r6 = H.globalValue("Array");
            block = 87; continue;
          case 81:
            r6 = H.globalValue("Uint8Array");
          case 87:
            r8[2] = r6;
            r8 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            r6 = r8.length;
            r2 = 0;
            r5 = r2 < r6;
            r1 = 1;
            r0 = 0;
            if (!r5) { block = 145; continue; }
          case 114:
            r10 = r8[r0];
            r9[r0] = r10;
            r10 = r8.charCodeAt;
            r10 = Reflect.apply(r10, r8, [r0]);
            r7[r10] = r0;
            r0 = r0 + r1;
            if (r0 < r6) { block = 114; continue; }
          case 145:
            r8 = "-";
            r6 = r8.charCodeAt;
            r6 = Reflect.apply(r6, r8, [r2]);
            r0 = 62;
            r7[r6] = r0;
            r8 = "_";
            r6 = r8.charCodeAt;
            r6 = Reflect.apply(r6, r8, [r2]);
            r2 = 63;
            r7[r6] = r2;
            return r4;
        }
      }
    }, env);
  }

  // F4259 · byteLength
  function make4259(env) {
    return H.capture(function byteLength(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r3 = r6.length;
      r1 = 4;
      r2 = r3 % r1;
      r0 = 0;
      if (!(r0 < r2)) {
        r5 = r6.indexOf;
        r4 = "=";
        r4 = Reflect.apply(r5, r6, [r4]);
        r2 = -1;
        if (!(!(r4 === r2))) {
          r4 = r3;
        }
        r0 = 0;
        if (!(r4 === r3)) {
          r2 = r4 % r1;
          r0 = r1 - r2;
        }
        r3 = [];
        r3[0] = r4;
        r3[1] = r0;
        r4 = r3[0];
        r3 = r3[1];
        r4 = r4 + r3;
        r0 = 3;
        r0 = r4 * r0;
        r0 = r0 / r1;
        r0 = r0 - r3;
        return r0;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r7 = "Invalid string. Length must be a multiple of 4";
      r8 = r4;
      r3 = Reflect.construct(r5, [r7]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F4260 · toByteArray
  function make4260(env) {
    return H.capture(function toByteArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = arg1;
            r19 = r22.length;
            r8 = 4;
            r3 = r19 % r8;
            r10 = 0;
            if (r10 < r3) { block = 519; continue; }
            r21 = r22.indexOf;
            r20 = "=";
            r21 = Reflect.apply(r21, r22, [r20]);
            r3 = -1;
            if (!(r21 === r3)) { block = 51; continue; }
            r21 = r19;
          case 51:
            r3 = 0;
            if (r21 === r19) { block = 65; continue; }
            r4 = r21 % r8;
            r3 = r8 - r4;
          case 65:
            r20 = env;
            r19 = [];
            r19[0] = r21;
            r19[1] = r3;
            r25 = r19[0];
            r21 = r19[1];
            r19 = r20[2];
            r23 = r25 + r21;
            r15 = 3;
            r3 = r23 * r15;
            r3 = r3 / r8;
            r26 = r3 - r21;
            r24 = void 0;
            r27 = r24;
            r19 = Reflect.construct(r19, [r26]);
            r23 = r25;
            if (!(r21 > r10)) { block = 133; continue; }
            r23 = r25 - r8;
          case 133:
            r19 = H.isObject(r19) ? r19 : r24;
            r18 = r10 < r23;
            r16 = 18;
            r4 = 1;
            r17 = 12;
            r12 = 2;
            r14 = 6;
            r7 = 255;
            r11 = 16;
            r13 = 8;
            r1 = 0;
            r3 = 0;
            r9 = 0;
            r10 = 0;
            if (!r18) { block = 340; continue; }
          case 179:
            r25 = r20[1];
            r24 = r22.charCodeAt;
            r24 = Reflect.apply(r24, r22, [r1]);
            r24 = r25[r24];
            r6 = r24 << r16;
            r24 = r22.charCodeAt;
            r0 = r1 + r4;
            r24 = Reflect.apply(r24, r22, [r0]);
            r24 = r25[r24];
            r0 = r24 << r17;
            r24 = r22.charCodeAt;
            r2 = r1 + r12;
            r24 = Reflect.apply(r24, r22, [r2]);
            r24 = r25[r24];
            r2 = r24 << r14;
            r24 = r22.charCodeAt;
            r5 = r1 + r15;
            r24 = Reflect.apply(r24, r22, [r5]);
            r24 = r25[r24];
            r0 = r6 | r0;
            r0 = r0 | r2;
            r0 = r0 | r24;
            r5 = r3 + r4;
            r2 = r0 >> r11;
            r2 = r2 & r7;
            r19[r3] = r2;
            r6 = r5 + r4;
            r2 = r0 >> r13;
            r2 = r2 & r7;
            r19[r5] = r2;
            r3 = r6 + r4;
            r0 = r0 & r7;
            r19[r6] = r0;
            r1 = r1 + r8;
            r10 = r3;
            r9 = r1;
            if (r9 < r23) { block = 179; continue; }
          case 340:
            r3 = r10;
            if (!(r21 === r12)) { block = 409; continue; }
            r24 = r20[1];
            r23 = r22.charCodeAt;
            r23 = Reflect.apply(r23, r22, [r9]);
            r23 = r24[r23];
            r14 = r23 << r12;
            r23 = r22.charCodeAt;
            r1 = r9 + r4;
            r23 = Reflect.apply(r23, r22, [r1]);
            r23 = r24[r23];
            r11 = r23 >> r8;
            r3 = r10 + r4;
            r11 = r14 | r11;
            r11 = r11 & r7;
            r19[r10] = r11;
          case 409:
            if (!(r21 === r4)) { block = 517; continue; }
            r21 = r20[1];
            r20 = r22.charCodeAt;
            r20 = Reflect.apply(r20, r22, [r9]);
            r20 = r21[r20];
            r1 = 10;
            r1 = r20 << r1;
            r20 = r22.charCodeAt;
            r11 = r9 + r4;
            r20 = Reflect.apply(r20, r22, [r11]);
            r20 = r21[r20];
            r8 = r20 << r8;
            r20 = r22.charCodeAt;
            r9 = r9 + r12;
            r20 = Reflect.apply(r20, r22, [r9]);
            r20 = r21[r20];
            r12 = r20 >> r12;
            r8 = r1 | r8;
            r8 = r8 | r12;
            r13 = r8 >> r13;
            r13 = r13 & r7;
            r19[r3] = r13;
            r8 = r8 & r7;
            r3 = r3 + r4;
            r19[r3] = r8;
          case 517:
            return r19;
          case 519:
            r19 = globalThis;
            r21 = H.globalValue("Error");
            r20 = void 0;
            r26 = "Invalid string. Length must be a multiple of 4";
            r27 = r20;
            r19 = Reflect.construct(r21, [r26]);
            r19 = H.isObject(r19) ? r19 : r20;
            throw r19;
        }
      }
    }, env);
  }

  // F4261 · fromByteArray
  function make4261(env) {
    return H.capture(function fromByteArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = env;
            r25 = arg1;
            r26 = r25.length;
            r8 = 3;
            r21 = r26 % r8;
            r24 = [];
            r19 = r26 - r21;
            r23 = "";
            r9 = 16;
            r7 = 1;
            r5 = 8;
            r6 = 2;
            r10 = 255;
            r11 = 65280;
            r12 = 16711680;
            r3 = 63;
            r13 = 18;
            r14 = 12;
            r15 = 6;
            r20 = 16383;
            r17 = 0;
            if (!(r17 < r19)) { block = 268; continue; }
          case 84:
            r28 = r24.push;
            r18 = r17 + r20;
            r2 = r17;
            r16 = r18;
            if (!(r19 < r16)) { block = 106; continue; }
            r16 = r19;
          case 106:
            r29 = [];
            if (!(r2 < r16)) { block = 243; continue; }
          case 117:
            r27 = r25[r2];
            r1 = r27 << r9;
            r0 = r2 + r7;
            r27 = r25[r0];
            r4 = r27 << r5;
            r0 = r2 + r6;
            r27 = r25[r0];
            r0 = r27 & r10;
            r4 = r4 & r11;
            r1 = r1 & r12;
            r1 = r1 + r4;
            r1 = r1 + r0;
            r30 = r29.push;
            r27 = r22[0];
            r0 = r1 >> r13;
            r0 = r0 & r3;
            r32 = r27[r0];
            r0 = r1 >> r14;
            r0 = r0 & r3;
            r31 = r27[r0];
            r32 = r32 + r31;
            r0 = r1 >> r15;
            r0 = r0 & r3;
            r31 = r27[r0];
            r31 = r32 + r31;
            r1 = r1 & r3;
            r27 = r27[r1];
            r27 = r31 + r27;
            r27 = Reflect.apply(r30, r29, [r27]);
            r2 = r2 + r8;
            if (r2 < r16) { block = 117; continue; }
          case 243:
            r27 = r29.join;
            r27 = Reflect.apply(r27, r29, [r23]);
            r27 = Reflect.apply(r28, r24, [r27]);
            r17 = r18;
            if (r18 < r19) { block = 84; continue; }
          case 268:
            if (r21 === r7) { block = 373; continue; }
            if (!(r21 === r6)) { block = 432; continue; }
            r21 = r26 - r6;
            r27 = r25[r21];
            r5 = r27 << r5;
            r21 = r26 - r7;
            r27 = r25[r21];
            r30 = r5 + r27;
            r28 = r24.push;
            r27 = r22[0];
            r5 = 10;
            r5 = r30 >> r5;
            r31 = r27[r5];
            r5 = 4;
            r5 = r30 >> r5;
            r5 = r5 & r3;
            r29 = r27[r5];
            r29 = r31 + r29;
            r5 = r30 << r6;
            r5 = r5 & r3;
            r27 = r27[r5];
            r29 = r29 + r27;
            r27 = "=";
            r27 = r29 + r27;
            r27 = Reflect.apply(r28, r24, [r27]);
            block = 432; continue;
          case 373:
            r7 = r26 - r7;
            r27 = r25[r7];
            r25 = r24.push;
            r22 = r22[0];
            r6 = r27 >> r6;
            r26 = r22[r6];
            r6 = 4;
            r6 = r27 << r6;
            r6 = r6 & r3;
            r22 = r22[r6];
            r26 = r26 + r22;
            r22 = "==";
            r22 = r26 + r22;
            r22 = Reflect.apply(r25, r24, [r22]);
          case 432:
            r22 = r24.join;
            r22 = Reflect.apply(r22, r24, [r23]);
            return r22;
        }
      }
    }, env);
  }

  return make153(void 0);
};
