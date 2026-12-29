// Metro 97 · diff
module.exports = function(H) {
  // F98
  function make98(env) {
    return H.capture(function module97(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make3960(scope);
      scope[7] = make3961(scope);
      scope[8] = make3962(scope);
      scope[9] = make3963(scope);
      scope[10] = make3964(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.create = make3965(scope);
      exports.diff = make3966(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = {};
      scope[2] = value8;
      scope[3] = null;
      scope[4] = 0;
      const value9 = {unsafelyIgnoreFunctions: true};
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F3960 · restoreDeletedValuesInNestedArray
  function make3960(env) {
    return H.capture(function restoreDeletedValuesInNestedArray(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r11 = arg1;
            r10 = arg2;
            r9 = arg3;
            r8 = globalThis;
            r13 = H.globalValue("Array");
            r8 = r13.isArray;
            r8 = Reflect.apply(r8, r13, [r10]);
            if (r8) { block = 233; continue; }
            if (!r10) { block = 291; continue; }
            r3 = r12[4];
            r1 = 0;
            if (!(r3 > r1)) { block = 291; continue; }
            r13 = r12[3];
            r7 = false;
            r3 = void 0;
            r14 = H.keys(r13); r2 = 0; r1 = r14 && r14.length;
            if (r14 === void 0) { block = 291; continue; }
          case 74:
            r8 = r14[r2++];
            if (r8 === void 0) { block = 291; continue; }
            r16 = r8;
            r15 = r12[3];
            r15 = r15[r16];
            if (!r15) { block = 74; continue; }
            r15 = r10[r16];
            if (r15 === r3) { block = 74; continue; }
            r19 = r9[r16];
            if (!r19) { block = 74; continue; }
            if (!(typeof r15 === "function")) { block = 125; continue; }
            r15 = true;
          case 125:
            if (!(typeof r15 === "undefined")) { block = 135; continue; }
            r15 = null;
          case 135:
            if (!(typeof r19 === "object")) { block = 205; continue; }
            r17 = r19.diff;
            if (typeof r17 === "function") { block = 171; continue; }
            r17 = r19.process;
            if (!(typeof r17 === "function")) { block = 209; continue; }
          case 171:
            r18 = r19.process;
            r17 = r15;
            if (!(typeof r18 === "function")) { block = 199; continue; }
            r18 = r19.process;
            r17 = Reflect.apply(r18, r19, [r15]);
          case 199:
            r11[r16] = r17;
            block = 209; continue;
          case 205:
            r11[r16] = r15;
          case 209:
            r15 = r12[3];
            r15[r16] = r7;
            r5 = r12[4];
            r0 = H.dec(r5);
            r12[4] = r0;
            block = 74; continue;
          case 233:
            r8 = r10.length;
            r8 = H.numeric(r8);
            if (!r8) { block = 291; continue; }
            r8 = H.dec(r8);
            r3 = r12[4];
            r1 = 0;
            r4 = void 0;
            if (!(r3 > r1)) { block = 291; continue; }
          case 259:
            r14 = r12[6];
            r13 = r10[r8];
            r3 = Reflect.apply(r14, r4, [r11, r13, r9]);
            r13 = H.numeric(r8);
            if (!r13) { block = 291; continue; }
            r8 = H.dec(r13);
            r3 = r12[4];
            if (r3 > r1) { block = 259; continue; }
          case 291:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F3961 · diffNestedProperty
  function make3961(env) {
    return H.capture(function diffNestedProperty(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r18 = arg2;
            r16 = arg3;
            if (r11) { block = 18; continue; }
            if (!(r18 === r16)) { block = 18; continue; }
            return r11;
          case 18:
            r15 = env;
            r14 = arg4;
            if (!r18) { block = 33; continue; }
            if (r16) { block = 288; continue; }
          case 33:
            if (r16) { block = 273; continue; }
            if (r18) { block = 44; continue; }
            return r11;
          case 44:
            r12 = r11;
            if (!r18) { block = 271; continue; }
            r20 = globalThis;
            r17 = H.globalValue("Array");
            r13 = r17.isArray;
            r13 = Reflect.apply(r13, r17, [r18]);
            if (r13) { block = 102; continue; }
            r17 = r15[9];
            r29 = r15[2];
            r32 = void 0;
            r31 = r11;
            r30 = r18;
            r28 = r14;
            r12 = Reflect.apply(r17, r32, [r31, r30, r29, r28]);
            block = 271; continue;
          case 102:
            r13 = r18.length;
            r6 = 0;
            r10 = r6 < r13;
            r1 = 1;
            r9 = void 0;
            r7 = 0;
            r19 = r11;
            r13 = r19;
            if (!r10) { block = 268; continue; }
          case 132:
            r24 = r18[r7];
            r4 = r7;
            r17 = r19;
            r21 = r17;
            if (!r24) { block = 246; continue; }
            r23 = H.globalValue("Array");
            r22 = r23.isArray;
            r22 = Reflect.apply(r22, r23, [r24]);
            if (r22) { block = 192; continue; }
            r23 = r15[9];
            r29 = r15[2];
            r32 = void 0;
            r31 = r17;
            r30 = r24;
            r28 = r14;
            r21 = Reflect.apply(r23, r32, [r31, r30, r29, r28]);
            block = 246; continue;
          case 192:
            r22 = r24.length;
            r10 = r6 < r22;
            r2 = 0;
            r23 = r17;
            r17 = r23;
            if (!r10) { block = 243; continue; }
          case 212:
            r25 = r15[8];
            r22 = r24[r2];
            r23 = Reflect.apply(r25, r9, [r23, r22, r14]);
            r2 = r2 + r1;
            r22 = r24.length;
            r17 = r23;
            if (r2 < r22) { block = 212; continue; }
          case 243:
            r21 = r17;
          case 246:
            r7 = r4 + r1;
            r17 = r18.length;
            r19 = r21;
            r13 = r19;
            if (r7 < r17) { block = 132; continue; }
          case 268:
            r12 = r13;
          case 271:
            return r12;
          case 273:
            r12 = r15[10];
            r9 = void 0;
            r12 = Reflect.apply(r12, r9, [r11, r16, r14]);
            return r12;
          case 288:
            r17 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r18]);
            if (r12) { block = 352; continue; }
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r16]);
            if (r12) { block = 352; continue; }
            r12 = r15[9];
            r32 = void 0;
            r31 = r11;
            r30 = r18;
            r29 = r16;
            r28 = r14;
            r12 = Reflect.apply(r12, r32, [r31, r30, r29, r28]);
            return r12;
          case 352:
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r18]);
            if (!r12) { block = 390; continue; }
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r16]);
            if (r12) { block = 468; continue; }
          case 390:
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r19 = Reflect.apply(r12, r13, [r18]);
            r13 = r15[9];
            r12 = r15[0];
            r12 = r12.default;
            r9 = void 0;
            if (r19) { block = 446; continue; }
            r29 = Reflect.apply(r12, r9, [r16]);
            r32 = void 0;
            r31 = r11;
            r30 = r18;
            r28 = r14;
            r19 = Reflect.apply(r13, r32, [r31, r30, r29, r28]);
            return r19;
          case 446:
            r30 = Reflect.apply(r12, r9, [r18]);
            r32 = void 0;
            r31 = r11;
            r29 = r16;
            r28 = r14;
            r12 = Reflect.apply(r13, r32, [r31, r30, r29, r28]);
            return r12;
          case 468:
            r13 = r18.length;
            r12 = r16.length;
            if (r13 < r12) { block = 489; continue; }
            r13 = r16.length;
            block = 494; continue;
          case 489:
            r13 = r18.length;
          case 494:
            r4 = 0;
            r10 = r4 < r13;
            r9 = void 0;
            r1 = 1;
            r6 = 0;
            r12 = r11;
            r7 = 0;
            r11 = r12;
            if (!r10) { block = 556; continue; }
          case 518:
            r21 = r15[7];
            r30 = r18[r6];
            r29 = r16[r6];
            r32 = void 0;
            r31 = r12;
            r28 = r14;
            r12 = Reflect.apply(r21, r32, [r31, r30, r29, r28]);
            r6 = r6 + r1;
            r11 = r12;
            r7 = r6;
            if (r7 < r13) { block = 518; continue; }
          case 556:
            r12 = r18.length;
            r6 = r7;
            r13 = r11;
            r11 = r13;
            r7 = r6;
            if (!(r7 < r12)) { block = 833; continue; }
          case 580:
            r22 = r18[r6];
            r2 = r6;
            r12 = r13;
            r19 = r12;
            if (!r22) { block = 808; continue; }
            r21 = H.globalValue("Array");
            r20 = r21.isArray;
            r20 = Reflect.apply(r20, r21, [r22]);
            if (r20) { block = 646; continue; }
            r21 = r15[9];
            r29 = r15[2];
            r32 = void 0;
            r31 = r12;
            r30 = r22;
            r28 = r14;
            r19 = Reflect.apply(r21, r32, [r31, r30, r29, r28]);
            block = 808; continue;
          case 646:
            r20 = r22.length;
            r10 = r4 < r20;
            r3 = 0;
            r21 = r12;
            r12 = r21;
            if (!r10) { block = 805; continue; }
          case 669:
            r26 = r22[r3];
            r5 = r3;
            r20 = r21;
            r23 = r20;
            if (!r26) { block = 783; continue; }
            r25 = H.globalValue("Array");
            r24 = r25.isArray;
            r24 = Reflect.apply(r24, r25, [r26]);
            if (r24) { block = 729; continue; }
            r25 = r15[9];
            r29 = r15[2];
            r32 = void 0;
            r31 = r20;
            r30 = r26;
            r28 = r14;
            r23 = Reflect.apply(r25, r32, [r31, r30, r29, r28]);
            block = 783; continue;
          case 729:
            r24 = r26.length;
            r10 = r4 < r24;
            r0 = 0;
            r25 = r20;
            r20 = r25;
            if (!r10) { block = 780; continue; }
          case 749:
            r27 = r15[8];
            r24 = r26[r0];
            r25 = Reflect.apply(r27, r9, [r25, r24, r14]);
            r0 = r0 + r1;
            r24 = r26.length;
            r20 = r25;
            if (r0 < r24) { block = 749; continue; }
          case 780:
            r23 = r20;
          case 783:
            r3 = r5 + r1;
            r20 = r22.length;
            r21 = r23;
            r12 = r21;
            if (r3 < r20) { block = 669; continue; }
          case 805:
            r19 = r12;
          case 808:
            r6 = r2 + r1;
            r12 = r18.length;
            r13 = r19;
            r11 = r13;
            r7 = r6;
            if (r7 < r12) { block = 580; continue; }
          case 833:
            r12 = r16.length;
            r13 = r11;
            r11 = r13;
            if (!(r7 < r12)) { block = 894; continue; }
          case 848:
            r19 = r16[r7];
            r6 = r7;
            r18 = r13;
            r17 = r18;
            if (!r19) { block = 875; continue; }
            r12 = r15[10];
            r17 = Reflect.apply(r12, r9, [r18, r19, r14]);
          case 875:
            r7 = r6 + r1;
            r12 = r16.length;
            r13 = r17;
            r11 = r13;
            if (r7 < r12) { block = 848; continue; }
          case 894:
            return r11;
        }
      }
    }, env);
  }

  // F3962 · clearNestedProperty
  function make3962(env) {
    return H.capture(function clearNestedProperty(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r10 = arg2;
            if (r10) { block = 11; continue; }
            return r5;
          case 11:
            r9 = env;
            r8 = arg3;
            r6 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r6 = Reflect.apply(r6, r7, [r10]);
            if (r6) { block = 63; continue; }
            r7 = r9[9];
            r13 = r9[2];
            r16 = void 0;
            r15 = r5;
            r14 = r10;
            r12 = r8;
            r6 = Reflect.apply(r7, r16, [r15, r14, r13, r12]);
            return r6;
          case 63:
            r6 = r10.length;
            r0 = 0;
            r4 = r0 < r6;
            r3 = void 0;
            r1 = 1;
            r7 = r5;
            r5 = r7;
            if (!r4) { block = 119; continue; }
          case 88:
            r11 = r9[8];
            r6 = r10[r0];
            r7 = Reflect.apply(r11, r3, [r7, r6, r8]);
            r0 = r0 + r1;
            r6 = r10.length;
            r5 = r7;
            if (r0 < r6) { block = 88; continue; }
          case 119:
            return r5;
        }
      }
    }, env);
  }

  // F3963 · diffProperties
  function make3963(env) {
    return H.capture(function diffProperties(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = env;
            r15 = arg1;
            r22 = arg2;
            r21 = arg3;
            r20 = arg4;
            r17 = r21;
            r8 = void 0;
            r11 = true;
            r12 = null;
            r3 = 0;
            r9 = false;
            r14 = r15;
            r18 = H.keys(r17); r5 = 0; r1 = r18 && r18.length;
            if (r18 === void 0) { block = 619; continue; }
          case 42:
            r19 = r15;
            r14 = r19;
            r16 = r18[r5++];
            if (r16 === void 0) { block = 619; continue; }
            r25 = r16;
            r28 = r20[r25];
            r15 = r19;
            if (!r28) { block = 42; continue; }
            r27 = r22[r25];
            r29 = r21[r25];
            r26 = r27;
            r24 = r29;
            if (!(typeof r29 === "function")) { block = 145; continue; }
            r10 = typeof r28 === "object";
            if (!(typeof r28 === "object")) { block = 119; continue; }
            r30 = r28.process;
            r10 = typeof r30 === "function";
          case 119:
            r26 = r27;
            r24 = r29;
            if (r10) { block = 145; continue; }
            r26 = r27;
            r24 = true;
            if (!(typeof r27 === "function")) { block = 145; continue; }
            r26 = true;
            r24 = true;
          case 145:
            r30 = r26;
            if (!(typeof r24 === "undefined")) { block = 173; continue; }
            r30 = r26;
            r24 = null;
            if (!(typeof r26 === "undefined")) { block = 173; continue; }
            r30 = null;
            r24 = null;
          case 173:
            r26 = r23[3];
            if (!r26) { block = 184; continue; }
            r26[r25] = r9;
          case 184:
            if (!r19) { block = 198; continue; }
            r26 = r19[r25];
            if (!(r26 === r8)) { block = 528; continue; }
          case 198:
            r15 = r19;
            if (r30 === r24) { block = 42; continue; }
            if (!(typeof r28 === "object")) { block = 457; continue; }
            r26 = r28.diff;
            if (typeof r26 === "function") { block = 320; continue; }
            r26 = r28.process;
            if (typeof r26 === "function") { block = 320; continue; }
            r23[3] = r12;
            r23[4] = r3;
            r26 = r23[7];
            r41 = void 0;
            r40 = r19;
            r39 = r30;
            r38 = r24;
            r37 = r28;
            r26 = Reflect.apply(r26, r41, [r40, r39, r38, r37]);
            r10 = r23[4];
            r15 = r26;
            if (!(r10 > r3)) { block = 42; continue; }
            r15 = r26;
            if (!r15) { block = 42; continue; }
            r27 = r23[6];
            r10 = Reflect.apply(r27, r8, [r26, r24, r28]);
            r23[3] = r12;
            r15 = r26;
            block = 42; continue;
          case 320:
            r26 = r30 === r8;
            if (r26) { block = 394; continue; }
            r27 = r28.diff;
            if (typeof r27 === "function") { block = 379; continue; }
            r27 = true;
            if (!(typeof r24 === "object")) { block = 377; continue; }
            r27 = true;
            if (r24 === r12) { block = 377; continue; }
            r29 = r23[1];
            r31 = r29.default;
            r29 = r23[5];
            r27 = Reflect.apply(r31, r8, [r30, r24, r29]);
          case 377:
            block = 391; continue;
          case 379:
            r29 = r28.diff;
            r27 = Reflect.apply(r29, r28, [r30, r24]);
          case 391:
            r26 = r27;
          case 394:
            r15 = r19;
            if (!r26) { block = 42; continue; }
            r26 = r28.process;
            r29 = r24;
            if (!(typeof r26 === "function")) { block = 431; continue; }
            r26 = r28.process;
            r29 = Reflect.apply(r26, r28, [r24]);
          case 431:
            r27 = r19;
            r26 = r27;
            if (r19) { block = 445; continue; }
            r27 = {};
            r26 = r27;
          case 445:
            r27[r25] = r29;
            r15 = r26;
            block = 42; continue;
          case 457:
            r26 = true;
            if (!(typeof r24 === "object")) { block = 493; continue; }
            r26 = true;
            if (r24 === r12) { block = 493; continue; }
            r27 = r23[1];
            r29 = r27.default;
            r27 = r23[5];
            r26 = Reflect.apply(r29, r8, [r30, r24, r27]);
          case 493:
            r15 = r19;
            if (!r26) { block = 42; continue; }
            r27 = r19;
            r26 = r27;
            if (r19) { block = 516; continue; }
            r27 = {};
            r26 = r27;
          case 516:
            r27[r25] = r24;
            r15 = r26;
            block = 42; continue;
          case 528:
            if (!(typeof r28 === "object")) { block = 607; continue; }
            r26 = r28.diff;
            if (typeof r26 === "function") { block = 567; continue; }
            r26 = r28.process;
            r15 = r19;
            if (!(typeof r26 === "function")) { block = 42; continue; }
          case 567:
            r27 = r28.process;
            r26 = r24;
            if (!(typeof r27 === "function")) { block = 595; continue; }
            r27 = r28.process;
            r26 = Reflect.apply(r27, r28, [r24]);
          case 595:
            r19[r25] = r26;
            r15 = r19;
            block = 42; continue;
          case 607:
            r19[r25] = r24;
            r15 = r19;
            block = 42; continue;
          case 619:
            r18 = r22;
            r1 = 1;
            r16 = globalThis;
            r15 = r14;
            r14 = r15;
            r19 = H.keys(r18); r6 = 0; r5 = r19 && r19.length;
            if (r19 === void 0) { block = 1047; continue; }
          case 644:
            r27 = r15;
            r14 = r27;
            r17 = r19[r6++];
            if (r17 === void 0) { block = 1047; continue; }
            r26 = r17;
            r24 = r21[r26];
            r15 = r27;
            if (!(r24 === r8)) { block = 644; continue; }
            r31 = r20[r26];
            r15 = r27;
            if (!r31) { block = 644; continue; }
            if (!r27) { block = 700; continue; }
            r24 = r27[r26];
            r15 = r27;
            if (!(r24 === r8)) { block = 644; continue; }
          case 700:
            r30 = r22[r26];
            r15 = r27;
            if (r30 === r8) { block = 644; continue; }
            if (!(typeof r31 === "object")) { block = 973; continue; }
            r24 = r31.diff;
            if (typeof r24 === "function") { block = 973; continue; }
            r24 = r31.process;
            if (typeof r24 === "function") { block = 973; continue; }
            r24 = r27;
            if (!r30) { block = 965; continue; }
            r28 = H.globalValue("Array");
            r25 = r28.isArray;
            r25 = Reflect.apply(r25, r28, [r30]);
            if (r25) { block = 803; continue; }
            r28 = r23[9];
            r38 = r23[2];
            r41 = void 0;
            r40 = r27;
            r39 = r30;
            r37 = r31;
            r24 = Reflect.apply(r28, r41, [r40, r39, r38, r37]);
            block = 965; continue;
          case 803:
            r25 = r30.length;
            r9 = r3 < r25;
            r2 = 0;
            r29 = r27;
            r25 = r29;
            if (!r9) { block = 962; continue; }
          case 826:
            r35 = r30[r2];
            r4 = r2;
            r28 = r29;
            r32 = r28;
            if (!r35) { block = 940; continue; }
            r34 = H.globalValue("Array");
            r33 = r34.isArray;
            r33 = Reflect.apply(r33, r34, [r35]);
            if (r33) { block = 886; continue; }
            r34 = r23[9];
            r38 = r23[2];
            r41 = void 0;
            r40 = r28;
            r39 = r35;
            r37 = r31;
            r32 = Reflect.apply(r34, r41, [r40, r39, r38, r37]);
            block = 940; continue;
          case 886:
            r33 = r35.length;
            r9 = r3 < r33;
            r0 = 0;
            r34 = r28;
            r28 = r34;
            if (!r9) { block = 937; continue; }
          case 906:
            r36 = r23[8];
            r33 = r35[r0];
            r34 = Reflect.apply(r36, r8, [r34, r33, r31]);
            r0 = r0 + r1;
            r33 = r35.length;
            r28 = r34;
            if (r0 < r33) { block = 906; continue; }
          case 937:
            r32 = r28;
          case 940:
            r2 = r4 + r1;
            r28 = r30.length;
            r29 = r32;
            r25 = r29;
            if (r2 < r28) { block = 826; continue; }
          case 962:
            r24 = r25;
          case 965:
            r15 = r24;
            block = 644; continue;
          case 973:
            r25 = r27;
            r24 = r25;
            if (r27) { block = 987; continue; }
            r25 = {};
            r24 = r25;
          case 987:
            r25[r26] = r12;
            r25 = r23[3];
            if (r25) { block = 1007; continue; }
            r27 = {};
            r23[3] = r27;
            r25 = r27;
          case 1007:
            r25 = r25[r26];
            r15 = r24;
            if (r25) { block = 644; continue; }
            r25 = r23[3];
            r25[r26] = r11;
            r9 = r23[4];
            r2 = H.inc(r9);
            r23[4] = r2;
            r15 = r24;
            block = 644; continue;
          case 1047:
            return r14;
        }
      }
    }, env);
  }

  // F3964 · addNestedProperty
  function make3964(env) {
    return H.capture(function addNestedProperty(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r6 = arg1;
            r10 = arg2;
            r9 = arg3;
            r7 = globalThis;
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r7 = Reflect.apply(r7, r8, [r10]);
            if (r7) { block = 232; continue; }
            r13 = r10;
            r4 = void 0;
            r5 = null;
            r8 = r6;
            r7 = r8;
            r14 = H.keys(r13); r0 = 0; r1 = r14 && r14.length;
            if (r14 === void 0) { block = 230; continue; }
          case 60:
            r18 = r8;
            r7 = r18;
            r12 = r14[r0++];
            if (r12 === void 0) { block = 230; continue; }
            r17 = r12;
            r20 = r10[r17];
            r19 = r9[r17];
            r8 = r18;
            if (r19 == r5) { block = 60; continue; }
            if (r20 === r4) { block = 171; continue; }
            if (typeof r19 === "object") { block = 123; continue; }
            r16 = true;
            if (typeof r20 === "function") { block = 190; continue; }
            r16 = r20;
            block = 190; continue;
          case 123:
            r15 = r19.process;
            if (typeof r15 === "function") { block = 158; continue; }
            r15 = r19.diff;
            r16 = void 0;
            if (!(typeof r15 === "function")) { block = 190; continue; }
            r16 = r20;
            block = 190; continue;
          case 158:
            r15 = r19.process;
            r16 = Reflect.apply(r15, r19, [r20]);
            block = 190; continue;
          case 171:
            r8 = r18;
            if (!r18) { block = 60; continue; }
            r15 = r18[r17];
            r8 = r18;
            r16 = null;
            if (r15 === r4) { block = 60; continue; }
          case 190:
            if (!(r16 === r4)) { block = 210; continue; }
            r15 = r11[10];
            r8 = Reflect.apply(r15, r4, [r18, r20, r19]);
            block = 60; continue;
          case 210:
            r15 = r18;
            if (r18) { block = 218; continue; }
            r15 = {};
          case 218:
            r15[r17] = r16;
            r8 = r15;
            block = 60; continue;
          case 230:
            return r7;
          case 232:
            r7 = r10.length;
            r0 = 0;
            r5 = r0 < r7;
            r3 = void 0;
            r1 = 1;
            r8 = r6;
            r6 = r8;
            if (!r5) { block = 288; continue; }
          case 257:
            r12 = r11[10];
            r7 = r10[r0];
            r8 = Reflect.apply(r12, r3, [r8, r7, r9]);
            r0 = r0 + r1;
            r7 = r10.length;
            r6 = r8;
            if (r0 < r7) { block = 257; continue; }
          case 288:
            return r6;
        }
      }
    }, env);
  }

  // F3965 · create
  function make3965(env) {
    return H.capture(function create(arg1, arg2) {
      const value = env[10];
      return value(null, arg1, arg2);
    }, env);
  }

  // F3966 · diff
  function make3966(env) {
    return H.capture(function diff(arg1, arg2, arg3) {
      const value = env[9];
      return value(null, arg1, arg2, arg3);
    }, env);
  }

  return make98(void 0);
};
