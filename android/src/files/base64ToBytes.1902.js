// Shared by bookmark file imports.
module.exports = function(H) {
  function make1903(env) {
    return H.capture(function module1902(global, metroRequire, importDefault, importAll, moduleRecord, exports) {
      exports.base64ToBytes = make13431(null);
    }, env);
  }

  // F13431 · base64ToBytes
  function make13431(env) {
    return H.capture(function base64ToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r27 = globalThis;
            r28 = H.globalValue("Int16Array");
            r29 = void 0;
            r19 = 128;
            r35 = r29;
            r34 = r19;
            r28 = Reflect.construct(r28, [r34]);
            r29 = H.isObject(r28) ? r28 : r29;
            r28 = r29.fill;
            r20 = -1;
            r30 = Reflect.apply(r28, r29, [r20]);
            r29 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            r28 = r29.length;
            r16 = 0;
            r26 = r16 < r28;
            r10 = 1;
            r0 = 0;
            if (!r26) { block = 96; continue; }
          case 68:
            r28 = r29.charCodeAt;
            r28 = Reflect.apply(r28, r29, [r0]);
            r30[r28] = r0;
            r0 = r0 + r10;
            r28 = r29.length;
            if (r0 < r28) { block = 68; continue; }
          case 96:
            r29 = arg1;
            r31 = H.globalValue("Uint8Array");
            r28 = H.globalValue("Math");
            r27 = r28.floor;
            r32 = r29.length;
            r18 = 3;
            r0 = r32 * r18;
            r25 = 4;
            r0 = r0 / r25;
            r27 = Reflect.apply(r27, r28, [r0]);
            r17 = 2;
            r34 = r27 + r17;
            r28 = void 0;
            r35 = r28;
            r27 = Reflect.construct(r31, [r34]);
            r28 = H.isObject(r27) ? r27 : r28;
            r27 = r29.length;
            r26 = r16 < r27;
            r11 = 255;
            r21 = 16;
            r22 = 8;
            r23 = 6;
            r6 = 0;
            r7 = 0;
            r8 = 0;
            r0 = 0;
            r12 = 0;
            r13 = 0;
            r15 = 0;
            if (!r26) { block = 357; continue; }
          case 203:
            r27 = r29.charCodeAt;
            r31 = Reflect.apply(r27, r29, [r6]);
            r26 = r31 < r19;
            r14 = r6;
            r2 = r7;
            r1 = r8;
            r9 = r0;
            r27 = r20;
            if (!r26) { block = 240; continue; }
            r27 = r30[r31];
          case 240:
            r3 = r2;
            r4 = r1;
            r5 = r9;
            if (r27 < r16) { block = 323; continue; }
            r1 = r1 << r23;
            r1 = r1 | r27;
            r3 = r2 + r10;
            r4 = r1;
            r5 = r9;
            if (!(r3 === r25)) { block = 323; continue; }
            r2 = r1 >> r21;
            r2 = r2 & r11;
            r28[r9] = r2;
            r2 = r1 >> r22;
            r24 = r2 & r11;
            r2 = r9 + r10;
            r28[r2] = r24;
            r2 = r1 & r11;
            r1 = r9 + r17;
            r28[r1] = r2;
            r5 = r9 + r18;
            r3 = 0;
            r4 = 0;
          case 323:
            r6 = r14 + r10;
            r27 = r29.length;
            r7 = r3;
            r8 = r4;
            r0 = r5;
            r12 = r7;
            r13 = r8;
            r15 = r0;
            if (r6 < r27) { block = 203; continue; }
          case 357:
            if (r12 === r17) { block = 405; continue; }
            r0 = r15;
            if (!(r12 === r18)) { block = 421; continue; }
            r12 = 10;
            r12 = r13 >> r12;
            r12 = r12 & r11;
            r28[r15] = r12;
            r12 = r13 >> r17;
            r18 = r12 & r11;
            r12 = r15 + r10;
            r28[r12] = r18;
            r0 = r15 + r17;
            block = 421; continue;
          case 405:
            r13 = r13 >> r25;
            r13 = r13 & r11;
            r28[r15] = r13;
            r0 = r15 + r10;
          case 421:
            r27 = r28.subarray;
            r27 = Reflect.apply(r27, r28, [r16, r0]);
            return r27;
        }
      }
    }, env);
  }

  return make1903(void 0);
};
