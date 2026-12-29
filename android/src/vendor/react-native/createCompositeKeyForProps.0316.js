// Metro 316 · createCompositeKeyForProps
module.exports = function(H) {
  // F317
  function make317(env) {
    return H.capture(function module316(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r7 = exports;
      r4 = dependencies;
      r3[1] = r4;
      r6 = make5016(r3);
      r3[6] = r6;
      r2 = make5017(r3);
      r3[7] = r2;
      r2 = make5018(r3);
      r3[8] = r2;
      r2 = make5020(r3);
      r3[9] = r2;
      r2 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r7, r9, r8]);
      r8 = make5019(r3);
      r7.areCompositeKeysEqual = r8;
      r8 = make5015(r3);
      r7.createAnimatedPropsMemoHook = r8;
      r7.createCompositeKeyForProps = r6;
      r6 = r4[0];
      r0 = void 0;
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[1];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[2] = r6;
      r6 = r4[0];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[2];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[3] = r6;
      r6 = r4[0];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[3];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[4] = r6;
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[5] = r4;
      r4 = H.globalValue("Object");
      r4 = r4.prototype;
      r4 = r4.hasOwnProperty;
      r3[10] = r4;
      r2 = H.globalValue("Object");
      r2 = r2.hasOwn;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = make5021(r3);
      }
      r3[11] = r2;
      return r0;
    }, env);
  }

  // F5015 · createAnimatedPropsMemoHook
  function make5015(env) {
    return H.capture(function createAnimatedPropsMemoHook(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      return make19675(scope);
    }, env);
  }

  // F5016 · createCompositeKeyForProps
  function make5016(env) {
    return H.capture(function createCompositeKeyForProps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r18 = arg1;
            r17 = arg2;
            r16 = globalThis;
            r12 = H.globalValue("Object");
            r11 = r12.keys;
            r15 = Reflect.apply(r11, r12, [r18]);
            r14 = r15.length;
            r4 = 0;
            r9 = r4 < r14;
            r10 = null;
            r2 = 1;
            r8 = void 0;
            r13 = "style";
            r6 = 0;
            r12 = null;
            r11 = null;
            if (!r9) { block = 1098; continue; }
          case 61:
            r23 = r15[r6];
            r25 = r18[r23];
            r7 = r6;
            r24 = r12;
            if (r17 == r10) { block = 98; continue; }
            r20 = r19[11];
            r21 = Reflect.apply(r20, r8, [r17, r23]);
            r20 = r24;
            if (!r21) { block = 1081; continue; }
          case 98:
            if (r23 === r13) { block = 625; continue; }
            r21 = r19[2];
            r21 = r21.default;
            r9 = r25 instanceof r21;
            r22 = r25;
            if (r9) { block = 1058; continue; }
            r26 = r19[0];
            r21 = r19[1];
            r27 = r21[5];
            r27 = Reflect.apply(r26, r8, [r27]);
            r27 = r27.AnimatedEvent;
            r9 = r25 instanceof r27;
            r22 = r25;
            if (r9) { block = 1058; continue; }
            r28 = H.globalValue("Array");
            r27 = r28.isArray;
            r27 = Reflect.apply(r27, r28, [r25]);
            if (r27) { block = 601; continue; }
            r21 = r21[6];
            r21 = Reflect.apply(r26, r8, [r21]);
            r21 = r21.isPlainObject;
            r21 = Reflect.apply(r21, r8, [r25]);
            r22 = void 0;
            if (!r21) { block = 1058; continue; }
            r21 = r25;
            if (r17 == r10) { block = 593; continue; }
            r27 = H.globalValue("Object");
            r26 = r27.keys;
            r29 = Reflect.apply(r26, r27, [r25]);
            r28 = r29.length;
            r9 = r4 < r28;
            r3 = 0;
            r27 = null;
            r26 = null;
            if (!r9) { block = 590; continue; }
          case 260:
            r33 = r29[r3];
            r31 = r25[r33];
            r30 = r19[2];
            r30 = r30.default;
            r9 = r31 instanceof r30;
            r5 = r3;
            r34 = r27;
            r32 = r31;
            if (r9) { block = 550; continue; }
            r35 = H.globalValue("Array");
            r30 = r35.isArray;
            r30 = Reflect.apply(r30, r35, [r31]);
            if (r30) { block = 541; continue; }
            r35 = r19[0];
            r30 = r19[1];
            r30 = r30[6];
            r30 = Reflect.apply(r35, r8, [r30]);
            r30 = r30.isPlainObject;
            r30 = Reflect.apply(r30, r8, [r31]);
            r32 = void 0;
            if (!r30) { block = 550; continue; }
            r35 = H.globalValue("Object");
            r30 = r35.keys;
            r37 = Reflect.apply(r30, r35, [r31]);
            r36 = r37.length;
            r9 = r4 < r36;
            r0 = 0;
            r35 = null;
            r30 = null;
            if (!r9) { block = 536; continue; }
          case 391:
            r41 = r37[r0];
            r39 = r31[r41];
            r38 = r19[2];
            r38 = r38.default;
            r9 = r39 instanceof r38;
            r1 = r0;
            r42 = r35;
            r40 = r39;
            if (r9) { block = 496; continue; }
            r43 = H.globalValue("Array");
            r38 = r43.isArray;
            r38 = Reflect.apply(r38, r43, [r39]);
            if (r38) { block = 487; continue; }
            r43 = r19[0];
            r38 = r19[1];
            r38 = r38[6];
            r38 = Reflect.apply(r43, r8, [r38]);
            r38 = r38.isPlainObject;
            r38 = Reflect.apply(r38, r8, [r39]);
            r40 = void 0;
            if (!r38) { block = 496; continue; }
            r38 = r19[8];
            r40 = Reflect.apply(r38, r8, [r39]);
            block = 496; continue;
          case 487:
            r38 = r19[7];
            r40 = Reflect.apply(r38, r8, [r39]);
          case 496:
            r38 = r42;
            if (r40 == r10) { block = 519; continue; }
            r39 = r42;
            if (!(r42 == r10)) { block = 512; continue; }
            r39 = {};
          case 512:
            r39[r41] = r40;
            r38 = r39;
          case 519:
            r0 = r1 + r2;
            r35 = r38;
            r30 = r35;
            if (r0 < r36) { block = 391; continue; }
          case 536:
            r32 = r30;
            block = 550; continue;
          case 541:
            r30 = r19[7];
            r32 = Reflect.apply(r30, r8, [r31]);
          case 550:
            r30 = r34;
            if (r32 == r10) { block = 573; continue; }
            r31 = r34;
            if (!(r34 == r10)) { block = 566; continue; }
            r31 = {};
          case 566:
            r31[r33] = r32;
            r30 = r31;
          case 573:
            r3 = r5 + r2;
            r27 = r30;
            r26 = r27;
            if (r3 < r28) { block = 260; continue; }
          case 590:
            r21 = r26;
          case 593:
            r22 = r21;
            block = 1058; continue;
          case 601:
            r21 = r25;
            if (r17 == r10) { block = 617; continue; }
            r26 = r19[7];
            r21 = Reflect.apply(r26, r8, [r25]);
          case 617:
            r22 = r21;
            block = 1058; continue;
          case 625:
            r21 = r19[3];
            r21 = r21.default;
            r29 = Reflect.apply(r21, r8, [r25]);
            r9 = r29 != r10;
            r22 = void 0;
            if (!r9) { block = 1058; continue; }
            r9 = r17 == r10;
            r28 = void 0;
            if (r9) { block = 665; continue; }
            r28 = r17.style;
          case 665:
            r25 = H.globalValue("Object");
            r21 = r25.keys;
            r27 = Reflect.apply(r21, r25, [r29]);
            r26 = r27.length;
            r9 = r4 < r26;
            r3 = 0;
            r25 = null;
            r21 = null;
            if (!r9) { block = 1055; continue; }
          case 702:
            r33 = r27[r3];
            r5 = r3;
            r34 = r25;
            if (r28 == r10) { block = 735; continue; }
            r30 = r19[11];
            r31 = Reflect.apply(r30, r8, [r28, r33]);
            r30 = r34;
            if (!r31) { block = 1038; continue; }
          case 735:
            r35 = r29[r33];
            r31 = r19[2];
            r31 = r31.default;
            r9 = r35 instanceof r31;
            r32 = r35;
            if (r9) { block = 1015; continue; }
            r36 = H.globalValue("Array");
            r31 = r36.isArray;
            r31 = Reflect.apply(r31, r36, [r35]);
            if (r31) { block = 1006; continue; }
            r36 = r19[0];
            r31 = r19[1];
            r31 = r31[6];
            r31 = Reflect.apply(r36, r8, [r31]);
            r31 = r31.isPlainObject;
            r31 = Reflect.apply(r31, r8, [r35]);
            r32 = void 0;
            if (!r31) { block = 1015; continue; }
            r36 = H.globalValue("Object");
            r31 = r36.keys;
            r38 = Reflect.apply(r31, r36, [r35]);
            r37 = r38.length;
            r9 = r4 < r37;
            r0 = 0;
            r36 = null;
            r31 = null;
            if (!r9) { block = 1001; continue; }
          case 856:
            r42 = r38[r0];
            r40 = r35[r42];
            r39 = r19[2];
            r39 = r39.default;
            r9 = r40 instanceof r39;
            r1 = r0;
            r43 = r36;
            r41 = r40;
            if (r9) { block = 961; continue; }
            r44 = H.globalValue("Array");
            r39 = r44.isArray;
            r39 = Reflect.apply(r39, r44, [r40]);
            if (r39) { block = 952; continue; }
            r44 = r19[0];
            r39 = r19[1];
            r39 = r39[6];
            r39 = Reflect.apply(r44, r8, [r39]);
            r39 = r39.isPlainObject;
            r39 = Reflect.apply(r39, r8, [r40]);
            r41 = void 0;
            if (!r39) { block = 961; continue; }
            r39 = r19[8];
            r41 = Reflect.apply(r39, r8, [r40]);
            block = 961; continue;
          case 952:
            r39 = r19[7];
            r41 = Reflect.apply(r39, r8, [r40]);
          case 961:
            r39 = r43;
            if (r41 == r10) { block = 984; continue; }
            r40 = r43;
            if (!(r43 == r10)) { block = 977; continue; }
            r40 = {};
          case 977:
            r40[r42] = r41;
            r39 = r40;
          case 984:
            r0 = r1 + r2;
            r36 = r39;
            r31 = r36;
            if (r0 < r37) { block = 856; continue; }
          case 1001:
            r32 = r31;
            block = 1015; continue;
          case 1006:
            r31 = r19[7];
            r32 = Reflect.apply(r31, r8, [r35]);
          case 1015:
            r30 = r34;
            if (r32 == r10) { block = 1038; continue; }
            r31 = r34;
            if (!(r34 == r10)) { block = 1031; continue; }
            r31 = {};
          case 1031:
            r31[r33] = r32;
            r30 = r31;
          case 1038:
            r3 = r5 + r2;
            r25 = r30;
            r21 = r25;
            if (r3 < r26) { block = 702; continue; }
          case 1055:
            r22 = r21;
          case 1058:
            r20 = r24;
            if (r22 == r10) { block = 1081; continue; }
            r21 = r24;
            if (!(r24 == r10)) { block = 1074; continue; }
            r21 = {};
          case 1074:
            r21[r23] = r22;
            r20 = r21;
          case 1081:
            r6 = r7 + r2;
            r12 = r20;
            r11 = r12;
            if (r6 < r14) { block = 61; continue; }
          case 1098:
            return r11;
        }
      }
    }, env);
  }

  // F5017 · createCompositeKeyForArray
  function make5017(env) {
    return H.capture(function createCompositeKeyForArray(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r15 = arg1;
            r14 = r15.length;
            r4 = 0;
            r9 = r4 < r14;
            r10 = null;
            r2 = 1;
            r13 = globalThis;
            r8 = void 0;
            r6 = 0;
            r12 = null;
            r11 = null;
            if (!r9) { block = 583; continue; }
          case 38:
            r18 = r15[r6];
            r17 = r16[2];
            r17 = r17.default;
            r9 = r18 instanceof r17;
            r7 = r6;
            r20 = r12;
            r19 = r18;
            if (r9) { block = 509; continue; }
            r21 = H.globalValue("Array");
            r17 = r21.isArray;
            r17 = Reflect.apply(r17, r21, [r18]);
            if (r17) { block = 500; continue; }
            r21 = r16[0];
            r17 = r16[1];
            r17 = r17[6];
            r17 = Reflect.apply(r21, r8, [r17]);
            r17 = r17.isPlainObject;
            r17 = Reflect.apply(r17, r8, [r18]);
            r19 = void 0;
            if (!r17) { block = 509; continue; }
            r21 = H.globalValue("Object");
            r17 = r21.keys;
            r23 = Reflect.apply(r17, r21, [r18]);
            r22 = r23.length;
            r9 = r4 < r22;
            r3 = 0;
            r21 = null;
            r17 = null;
            if (!r9) { block = 495; continue; }
          case 165:
            r27 = r23[r3];
            r25 = r18[r27];
            r24 = r16[2];
            r24 = r24.default;
            r9 = r25 instanceof r24;
            r5 = r3;
            r28 = r21;
            r26 = r25;
            if (r9) { block = 455; continue; }
            r29 = H.globalValue("Array");
            r24 = r29.isArray;
            r24 = Reflect.apply(r24, r29, [r25]);
            if (r24) { block = 446; continue; }
            r29 = r16[0];
            r24 = r16[1];
            r24 = r24[6];
            r24 = Reflect.apply(r29, r8, [r24]);
            r24 = r24.isPlainObject;
            r24 = Reflect.apply(r24, r8, [r25]);
            r26 = void 0;
            if (!r24) { block = 455; continue; }
            r29 = H.globalValue("Object");
            r24 = r29.keys;
            r31 = Reflect.apply(r24, r29, [r25]);
            r30 = r31.length;
            r9 = r4 < r30;
            r0 = 0;
            r29 = null;
            r24 = null;
            if (!r9) { block = 441; continue; }
          case 296:
            r35 = r31[r0];
            r33 = r25[r35];
            r32 = r16[2];
            r32 = r32.default;
            r9 = r33 instanceof r32;
            r1 = r0;
            r36 = r29;
            r34 = r33;
            if (r9) { block = 401; continue; }
            r37 = H.globalValue("Array");
            r32 = r37.isArray;
            r32 = Reflect.apply(r32, r37, [r33]);
            if (r32) { block = 392; continue; }
            r37 = r16[0];
            r32 = r16[1];
            r32 = r32[6];
            r32 = Reflect.apply(r37, r8, [r32]);
            r32 = r32.isPlainObject;
            r32 = Reflect.apply(r32, r8, [r33]);
            r34 = void 0;
            if (!r32) { block = 401; continue; }
            r32 = r16[8];
            r34 = Reflect.apply(r32, r8, [r33]);
            block = 401; continue;
          case 392:
            r32 = r16[7];
            r34 = Reflect.apply(r32, r8, [r33]);
          case 401:
            r32 = r36;
            if (r34 == r10) { block = 424; continue; }
            r33 = r36;
            if (!(r36 == r10)) { block = 417; continue; }
            r33 = {};
          case 417:
            r33[r35] = r34;
            r32 = r33;
          case 424:
            r0 = r1 + r2;
            r29 = r32;
            r24 = r29;
            if (r0 < r30) { block = 296; continue; }
          case 441:
            r26 = r24;
            block = 455; continue;
          case 446:
            r24 = r16[7];
            r26 = Reflect.apply(r24, r8, [r25]);
          case 455:
            r24 = r28;
            if (r26 == r10) { block = 478; continue; }
            r25 = r28;
            if (!(r28 == r10)) { block = 471; continue; }
            r25 = {};
          case 471:
            r25[r27] = r26;
            r24 = r25;
          case 478:
            r3 = r5 + r2;
            r21 = r24;
            r17 = r21;
            if (r3 < r22) { block = 165; continue; }
          case 495:
            r19 = r17;
            block = 509; continue;
          case 500:
            r17 = r16[7];
            r19 = Reflect.apply(r17, r8, [r18]);
          case 509:
            r17 = r20;
            if (r19 == r10) { block = 566; continue; }
            r18 = r20;
            if (!(r20 == r10)) { block = 559; continue; }
            r22 = H.globalValue("Array");
            r38 = r15.length;
            r21 = void 0;
            r39 = r21;
            r20 = Reflect.construct(r22, [r38]);
            r21 = H.isObject(r20) ? r20 : r21;
            r20 = r21.fill;
            r18 = Reflect.apply(r20, r21, [r10]);
          case 559:
            r18[r7] = r19;
            r17 = r18;
          case 566:
            r6 = r7 + r2;
            r12 = r17;
            r11 = r12;
            if (r6 < r14) { block = 38; continue; }
          case 583:
            return r11;
        }
      }
    }, env);
  }

  // F5018 · createCompositeKeyForObject
  function make5018(env) {
    return H.capture(function createCompositeKeyForObject(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r12 = arg1;
            r11 = arg2;
            r10 = globalThis;
            r7 = H.globalValue("Object");
            r6 = r7.keys;
            r9 = Reflect.apply(r6, r7, [r12]);
            r8 = r9.length;
            r0 = 0;
            r4 = r0 < r8;
            r5 = null;
            r2 = 1;
            r3 = void 0;
            r7 = null;
            r6 = null;
            if (!r4) { block = 220; continue; }
          case 55:
            r17 = r9[r0];
            r1 = r0;
            r18 = r7;
            if (r11 == r5) { block = 85; continue; }
            r14 = r13[11];
            r15 = Reflect.apply(r14, r3, [r11, r17]);
            r14 = r18;
            if (!r15) { block = 203; continue; }
          case 85:
            r19 = r12[r17];
            r15 = r13[2];
            r15 = r15.default;
            r4 = r19 instanceof r15;
            r16 = r19;
            if (r4) { block = 180; continue; }
            r20 = H.globalValue("Array");
            r15 = r20.isArray;
            r15 = Reflect.apply(r15, r20, [r19]);
            if (r15) { block = 171; continue; }
            r20 = r13[0];
            r15 = r13[1];
            r15 = r15[6];
            r15 = Reflect.apply(r20, r3, [r15]);
            r15 = r15.isPlainObject;
            r15 = Reflect.apply(r15, r3, [r19]);
            r16 = void 0;
            if (!r15) { block = 180; continue; }
            r15 = r13[8];
            r16 = Reflect.apply(r15, r3, [r19]);
            block = 180; continue;
          case 171:
            r15 = r13[7];
            r16 = Reflect.apply(r15, r3, [r19]);
          case 180:
            r14 = r18;
            if (r16 == r5) { block = 203; continue; }
            r15 = r18;
            if (!(r18 == r5)) { block = 196; continue; }
            r15 = {};
          case 196:
            r15[r17] = r16;
            r14 = r15;
          case 203:
            r0 = r1 + r2;
            r7 = r14;
            r6 = r7;
            if (r0 < r8) { block = 55; continue; }
          case 220:
            return r6;
        }
      }
    }, env);
  }

  // F5019 · areCompositeKeysEqual
  function make5019(env) {
    return H.capture(function areCompositeKeysEqual(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r11 = arg1;
            r10 = arg2;
            r9 = arg3;
            if (r11 === r10) { block = 266; continue; }
            r5 = null;
            if (r11 === r5) { block = 262; continue; }
            if (r10 === r5) { block = 262; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Object");
            r7 = r8.keys;
            r8 = Reflect.apply(r7, r8, [r11]);
            r7 = r8.length;
            r13 = H.globalValue("Object");
            r6 = r13.keys;
            r6 = Reflect.apply(r6, r13, [r10]);
            r6 = r6.length;
            if (!(r7 === r6)) { block = 258; continue; }
            r0 = 0;
            r3 = r0 < r7;
            r2 = 1;
            r4 = void 0;
            r6 = "style";
            if (!r3) { block = 254; continue; }
          case 107:
            r13 = r8[r0];
            r14 = r12[11];
            r14 = Reflect.apply(r14, r4, [r10, r13]);
            r1 = r0;
            if (r14) { block = 131; continue; }
            r3 = false;
            return r3;
          case 131:
            r15 = r11[r13];
            r14 = r10[r13];
            if (r13 === r6) { block = 226; continue; }
            r13 = r12[2];
            r13 = r13.default;
            r3 = r15 instanceof r13;
            if (r3) { block = 218; continue; }
            r16 = r12[0];
            r13 = r12[1];
            r13 = r13[5];
            r13 = Reflect.apply(r16, r4, [r13]);
            r13 = r13.AnimatedEvent;
            r3 = r15 instanceof r13;
            if (r3) { block = 218; continue; }
            if (r9 == r5) { block = 210; continue; }
            r13 = r12[9];
            r3 = Reflect.apply(r13, r4, [r15, r14]);
            if (r3) { block = 243; continue; }
            r3 = false;
            return r3;
          case 210:
            if (r15 === r14) { block = 243; continue; }
            r3 = false;
            return r3;
          case 218:
            if (r15 === r14) { block = 243; continue; }
            r3 = false;
            return r3;
          case 226:
            r13 = r12[9];
            r3 = Reflect.apply(r13, r4, [r15, r14]);
            if (r3) { block = 243; continue; }
            r3 = false;
            return r3;
          case 243:
            r0 = r1 + r2;
            if (r0 < r7) { block = 107; continue; }
          case 254:
            r4 = true;
            return r4;
          case 258:
            r4 = false;
            return r4;
          case 262:
            r4 = false;
            return r4;
          case 266:
            r4 = true;
            return r4;
        }
      }
    }, env);
  }

  // F5020 · areCompositeKeyComponentsEqual
  function make5020(env) {
    return H.capture(function areCompositeKeyComponentsEqual(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = arg2;
            r5 = r9 === r8;
            if (r5) { block = 356; continue; }
            r7 = env;
            r6 = r7[2];
            r6 = r6.default;
            r3 = r9 instanceof r6;
            if (r3) { block = 354; continue; }
            r6 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r10 = Reflect.apply(r10, r11, [r9]);
            if (r10) { block = 259; continue; }
            r11 = r7[0];
            r10 = r7[1];
            r12 = r10[6];
            r3 = void 0;
            r12 = Reflect.apply(r11, r3, [r12]);
            r12 = r12.isPlainObject;
            r12 = Reflect.apply(r12, r3, [r9]);
            if (r12) { block = 99; continue; }
            r4 = false;
            return r4;
          case 99:
            r10 = r10[6];
            r10 = Reflect.apply(r11, r3, [r10]);
            r10 = r10.isPlainObject;
            r10 = Reflect.apply(r10, r3, [r8]);
            if (r10) { block = 126; continue; }
            r4 = false;
            return r4;
          case 126:
            r11 = H.globalValue("Object");
            r10 = r11.keys;
            r11 = Reflect.apply(r10, r11, [r9]);
            r10 = r11.length;
            r13 = H.globalValue("Object");
            r12 = r13.keys;
            r12 = Reflect.apply(r12, r13, [r8]);
            r12 = r12.length;
            if (!(r10 === r12)) { block = 255; continue; }
            r0 = 0;
            r4 = r0 < r10;
            r2 = 1;
            if (!r4) { block = 251; continue; }
          case 184:
            r12 = r11[r0];
            r14 = r7[11];
            r13 = r7[4];
            r13 = r13.default;
            r13 = Reflect.apply(r13, r3, [r8]);
            r13 = Reflect.apply(r14, r3, [r13, r12]);
            r1 = r0;
            if (!r13) { block = 239; continue; }
            r14 = r7[9];
            r13 = r9[r12];
            r12 = r8[r12];
            r4 = Reflect.apply(r14, r3, [r13, r12]);
            if (r4) { block = 243; continue; }
          case 239:
            r4 = false;
            return r4;
          case 243:
            r0 = r1 + r2;
            if (r0 < r10) { block = 184; continue; }
          case 251:
            r3 = true;
            return r3;
          case 255:
            r3 = false;
            return r3;
          case 259:
            r10 = H.globalValue("Array");
            r6 = r10.isArray;
            r6 = Reflect.apply(r6, r10, [r8]);
            if (r6) { block = 282; continue; }
            r3 = false;
            return r3;
          case 282:
            r6 = r9.length;
            r10 = r8.length;
            if (!(r6 === r10)) { block = 350; continue; }
            r0 = 0;
            r4 = r0 < r6;
            r2 = 1;
            r3 = void 0;
            if (!r4) { block = 346; continue; }
          case 310:
            r12 = r7[9];
            r11 = r9[r0];
            r10 = r8[r0];
            r4 = Reflect.apply(r12, r3, [r11, r10]);
            r1 = r0;
            if (r4) { block = 338; continue; }
            r4 = false;
            return r4;
          case 338:
            r0 = r1 + r2;
            if (r0 < r6) { block = 310; continue; }
          case 346:
            r3 = true;
            return r3;
          case 350:
            r3 = false;
            return r3;
          case 354:
            return r5;
          case 356:
            r5 = true;
            return r5;
        }
      }
    }, env);
  }

  // F5021
  function make5021(env) {
    return H.capture(function fn5021(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r0 = env;
      r1 = r0[10];
      r0 = r1.call;
      if (!(r0 === Function.prototype.call)) {
        r0 = Reflect.apply(r0, r1, [r3, r2]);
      } else {
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F19675 · useAnimatedPropsMemo
  function make19675(env) {
    return H.capture(function useAnimatedPropsMemo(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = H.scope(env);
            r11 = arg2;
            r9[0] = r11;
            r10 = env.p;
            r8 = r10[5];
            r13 = r8.useMemo;
            r12 = [];
            r12[0] = r11;
            r6 = void 0;
            r11 = make30522(r9);
            r13 = Reflect.apply(r13, r6, [r11, r12]);
            r8 = r8.useRef;
            r8 = Reflect.apply(r8, r6, []);
            r9[1] = r8;
            r8 = r8.current;
            r5 = null;
            if (r8 == r5) { block = 307; continue; }
            r15 = r8.compositeKey;
            r3 = true;
            if (r15 === r13) { block = 304; continue; }
            r3 = false;
            if (r15 === r5) { block = 304; continue; }
            r3 = false;
            if (r13 === r5) { block = 304; continue; }
            r11 = globalThis;
            r14 = H.globalValue("Object");
            r12 = r14.keys;
            r14 = Reflect.apply(r12, r14, [r15]);
            r12 = r14.length;
            r16 = H.globalValue("Object");
            r11 = r16.keys;
            r11 = Reflect.apply(r11, r16, [r13]);
            r11 = r11.length;
            r3 = false;
            if (!(r12 === r11)) { block = 304; continue; }
            r0 = 0;
            r5 = r0 < r12;
            r2 = 1;
            r11 = "style";
            r3 = true;
            if (!r5) { block = 304; continue; }
          case 177:
            r16 = r14[r0];
            r17 = r10[11];
            r17 = Reflect.apply(r17, r6, [r13, r16]);
            r1 = r0;
            r3 = false;
            if (!r17) { block = 304; continue; }
            r18 = r15[r16];
            r17 = r13[r16];
            if (r16 === r11) { block = 273; continue; }
            r16 = r10[2];
            r16 = r16.default;
            r5 = r18 instanceof r16;
            if (r5) { block = 265; continue; }
            r19 = r10[0];
            r16 = r10[1];
            r16 = r16[5];
            r16 = Reflect.apply(r19, r6, [r16]);
            r16 = r16.AnimatedEvent;
            r5 = r18 instanceof r16;
            if (r5) { block = 265; continue; }
            r3 = false;
            if (!(r18 === r17)) { block = 304; continue; }
            block = 288; continue;
          case 265:
            r3 = false;
            if (!(r18 === r17)) { block = 304; continue; }
            block = 288; continue;
          case 273:
            r16 = r10[9];
            r5 = Reflect.apply(r16, r6, [r18, r17]);
            r3 = false;
            if (!r5) { block = 304; continue; }
          case 288:
            r1 = r1 + r2;
            r5 = r1 < r12;
            r0 = r1;
            r3 = true;
            if (r5) { block = 177; continue; }
          case 304:
            if (r3) { block = 331; continue; }
          case 307:
            r12 = arg1;
            r11 = {compositeKey: null, node: null};
            r11.compositeKey = r13;
            r12 = Reflect.apply(r12, r6, []);
            r11.node = r12;
            r8 = r11;
          case 331:
            r9[2] = r8;
            r10 = r10[5];
            r11 = r10.useInsertionEffect;
            r10 = [];
            r10[0] = r8;
            r9 = make30523(r9);
            r9 = Reflect.apply(r11, r6, [r9, r10]);
            r8 = r8.node;
            return r8;
        }
      }
    }, env);
  }

  // F30522
  function make30522(env) {
    return H.capture(function fn30522() {
      const value = env.p.p;
      const value2 = value[6];
      const value3 = env[0];
      const get_p = env.p;
      const value4 = get_p[0];
      return value2(value3, value4);
    }, env);
  }

  // F30523
  function make30523(env) {
    return H.capture(function fn30523() {
      const value = env[1];
      const value2 = env[2];
      value.current = value2;
      return void 0;
    }, env);
  }

  return make317(void 0);
};
