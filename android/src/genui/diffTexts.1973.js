// Metro 1973 · diffTexts
module.exports = function(H) {
  // F1974
  function make1974(env) {
    return H.capture(function module1973(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make13832(scope);
      scope[3] = make13833(void 0);
      scope[4] = make13834(void 0);
      scope[5] = make13835(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DIFF_BUDGET = void 0;
      exports.diffTexts = make13836(scope);
      const value2 = {maxBytes: 262144, maxCells: 1500000, maxLines: 4000};
      exports.DIFF_BUDGET = value2;
      scope[0] = value2;
      scope[1] = 3;
      return void 0;
    }, env);
  }

  // F13832 · diffRange
  function make13832(env) {
    return H.capture(function diffRange(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r32 = arg1;
            r31 = arg2;
            r39 = arg3;
            r41 = arg4;
            r35 = arg5;
            r40 = arg6;
            r42 = arg7;
            r33 = r40;
            r36 = r39;
            if (!(r39 < r41)) { block = 148; continue; }
            r33 = r40;
            r36 = r39;
            if (!(r40 < r42)) { block = 148; continue; }
            r34 = r31[r39];
            r30 = r35[r40];
            r4 = 1;
            r38 = r40;
            r37 = r39;
            r33 = r38;
            r36 = r37;
            if (!(r34 === r30)) { block = 148; continue; }
          case 68:
            r34 = r32.push;
            r30 = {kind: "equal", text: null};
            r39 = r31[r37];
            r30.text = r39;
            r30 = Reflect.apply(r34, r32, [r30]);
            r39 = r37 + r4;
            r40 = r38 + r4;
            r33 = r40;
            r36 = r39;
            if (!(r39 < r41)) { block = 148; continue; }
            r33 = r40;
            r36 = r39;
            if (!(r40 < r42)) { block = 148; continue; }
            r34 = r31[r39];
            r30 = r35[r40];
            r38 = r40;
            r37 = r39;
            r33 = r38;
            r36 = r37;
            if (r34 === r30) { block = 68; continue; }
          case 148:
            r28 = r41 > r36;
            r22 = 0;
            r23 = 0;
            r34 = r42;
            r30 = r41;
            if (!r28) { block = 298; continue; }
            r28 = r42 > r33;
            r23 = 0;
            r34 = r42;
            r30 = r41;
            if (!r28) { block = 298; continue; }
            r11 = 1;
            r4 = r41 - r11;
            r38 = r31[r4];
            r4 = r42 - r11;
            r37 = r35[r4];
            r4 = 0;
            r40 = r42;
            r39 = r41;
            r23 = 0;
            r34 = r40;
            r30 = r39;
            if (!(r38 === r37)) { block = 298; continue; }
          case 222:
            r17 = r39 - r11;
            r18 = r40 - r11;
            r20 = r4 + r11;
            r23 = r20;
            r34 = r18;
            r30 = r17;
            if (!(r17 > r36)) { block = 298; continue; }
            r23 = r20;
            r34 = r18;
            r30 = r17;
            if (!(r18 > r33)) { block = 298; continue; }
            r19 = r17 - r11;
            r38 = r31[r19];
            r19 = r18 - r11;
            r37 = r35[r19];
            r4 = r20;
            r40 = r18;
            r39 = r17;
            r23 = r4;
            r34 = r40;
            r30 = r39;
            if (r38 === r37) { block = 222; continue; }
          case 298:
            if (r36 === r30) { block = 1510; continue; }
            if (r33 === r34) { block = 1465; continue; }
            r43 = r30 - r36;
            r41 = r34 - r33;
            r38 = globalThis;
            r39 = H.globalValue("Math");
            r37 = r39.ceil;
            r40 = r43 + r41;
            r11 = 2;
            r4 = r40 / r11;
            r44 = Reflect.apply(r37, r39, [r4]);
            r4 = r11 * r44;
            r25 = r4 + r11;
            r37 = H.globalValue("Int32Array");
            r39 = void 0;
            r58 = r39;
            r57 = r25;
            r37 = Reflect.construct(r37, [r57]);
            r39 = H.isObject(r37) ? r37 : r39;
            r37 = r39.fill;
            r26 = -1;
            r42 = Reflect.apply(r37, r39, [r26]);
            r37 = H.globalValue("Int32Array");
            r39 = void 0;
            r58 = r39;
            r57 = r25;
            r37 = Reflect.construct(r37, [r57]);
            r39 = H.isObject(r37) ? r37 : r39;
            r37 = r39.fill;
            r40 = Reflect.apply(r37, r39, [r26]);
            r4 = 1;
            r37 = r44 + r4;
            r42[r37] = r22;
            r37 = r44 + r4;
            r40[r37] = r22;
            r37 = r43 - r41;
            r27 = r37 % r11;
            r28 = r22 < r44;
            r21 = 0;
            r19 = 0;
            r20 = 0;
            r18 = 0;
            r17 = 0;
            if (!r28) { block = 1260; continue; }
          case 479:
            r24 = -r21;
            r7 = r24 + r17;
            r10 = r21 - r18;
            r12 = r21;
            r13 = r19;
            r14 = r20;
            r8 = r18;
            r9 = r17;
            r15 = r8;
            r16 = r9;
            if (!(r7 <= r10)) { block = 849; continue; }
          case 518:
            r39 = r44 + r7;
            r10 = r7;
            r5 = r8;
            r6 = r9;
            if (r10 === r24) { block = 573; continue; }
            if (r10 === r12) { block = 559; continue; }
            r1 = r39 - r4;
            r46 = r42[r1];
            r45 = r39 + r4;
            r45 = r42[r45];
            if (r46 < r45) { block = 573; continue; }
          case 559:
            r1 = r39 - r4;
            r45 = r42[r1];
            r49 = r45 + r4;
            block = 581; continue;
          case 573:
            r45 = r39 + r4;
            r49 = r42[r45];
          case 581:
            r0 = r49 - r10;
            r2 = r0;
            r45 = r49;
            if (!(r49 < r43)) { block = 697; continue; }
            r2 = r0;
            r45 = r49;
            if (!(r0 < r41)) { block = 697; continue; }
            r46 = r36 + r49;
            r47 = r31[r46];
            r46 = r33 + r0;
            r46 = r35[r46];
            r1 = r0;
            r48 = r49;
            r2 = r1;
            r45 = r48;
            if (!(r47 === r46)) { block = 697; continue; }
          case 637:
            r49 = r48 + r4;
            r0 = r1 + r4;
            r2 = r0;
            r45 = r49;
            if (!(r49 < r43)) { block = 697; continue; }
            r2 = r0;
            r45 = r49;
            if (!(r0 < r41)) { block = 697; continue; }
            r46 = r36 + r49;
            r47 = r31[r46];
            r46 = r33 + r0;
            r46 = r35[r46];
            r1 = r0;
            r48 = r49;
            r2 = r1;
            r45 = r48;
            if (r47 === r46) { block = 637; continue; }
          case 697:
            r42[r39] = r45;
            if (r45 > r43) { block = 815; continue; }
            if (r2 > r41) { block = 806; continue; }
            r0 = r5;
            r1 = r6;
            if (r27 === r22) { block = 822; continue; }
            r39 = r44 + r37;
            r3 = r39 - r10;
            r0 = r5;
            r1 = r6;
            if (!(r22 <= r3)) { block = 822; continue; }
            r0 = r5;
            r1 = r6;
            if (!(r3 < r25)) { block = 822; continue; }
            r39 = r40[r3];
            r0 = r5;
            r1 = r6;
            if (r39 === r26) { block = 822; continue; }
            r39 = r40[r3];
            r39 = r43 - r39;
            r0 = r5;
            r1 = r6;
            if (!(r45 >= r39)) { block = 822; continue; }
            r39 = {aMid: null, bMid: null};
            r45 = r36 + r45;
            r39.aMid = r45;
            r45 = r33 + r2;
            r39.bMid = r45;
            block = 1325; continue;
          case 806:
            r1 = r6 + r11;
            r0 = r5;
            block = 822; continue;
          case 815:
            r0 = r5 + r11;
            r1 = r6;
          case 822:
            r7 = r10 + r11;
            r10 = r12 - r0;
            r8 = r0;
            r9 = r1;
            r15 = r8;
            r16 = r9;
            if (r7 <= r10) { block = 518; continue; }
          case 849:
            r7 = r24 + r14;
            r10 = r12 - r13;
            r8 = r13;
            r9 = r14;
            r13 = r8;
            r14 = r9;
            if (!(r7 <= r10)) { block = 1237; continue; }
          case 876:
            r46 = r44 + r7;
            r10 = r7;
            r5 = r8;
            r6 = r9;
            if (r10 === r24) { block = 931; continue; }
            if (r10 === r12) { block = 917; continue; }
            r1 = r46 - r4;
            r47 = r40[r1];
            r45 = r46 + r4;
            r45 = r40[r45];
            if (r47 < r45) { block = 931; continue; }
          case 917:
            r1 = r46 - r4;
            r45 = r40[r1];
            r50 = r45 + r4;
            block = 939; continue;
          case 931:
            r45 = r46 + r4;
            r50 = r40[r45];
          case 939:
            r2 = r50 - r10;
            r1 = r2;
            r45 = r50;
            if (!(r50 < r43)) { block = 1071; continue; }
            r1 = r2;
            r45 = r50;
            if (!(r2 < r41)) { block = 1071; continue; }
            r47 = r30 - r50;
            r0 = r47 - r4;
            r48 = r31[r0];
            r0 = r34 - r2;
            r0 = r0 - r4;
            r47 = r35[r0];
            r0 = r2;
            r49 = r50;
            r1 = r0;
            r45 = r49;
            if (!(r48 === r47)) { block = 1071; continue; }
          case 1003:
            r50 = r49 + r4;
            r2 = r0 + r4;
            r1 = r2;
            r45 = r50;
            if (!(r50 < r43)) { block = 1071; continue; }
            r1 = r2;
            r45 = r50;
            if (!(r2 < r41)) { block = 1071; continue; }
            r3 = r30 - r50;
            r3 = r3 - r4;
            r48 = r31[r3];
            r3 = r34 - r2;
            r3 = r3 - r4;
            r47 = r35[r3];
            r0 = r2;
            r49 = r50;
            r1 = r0;
            r45 = r49;
            if (r48 === r47) { block = 1003; continue; }
          case 1071:
            r40[r46] = r45;
            if (r45 > r43) { block = 1203; continue; }
            if (r1 > r41) { block = 1194; continue; }
            r0 = r5;
            r1 = r6;
            if (!(r27 === r22)) { block = 1210; continue; }
            r46 = r44 + r37;
            r2 = r46 - r10;
            r0 = r5;
            r1 = r6;
            if (!(r22 <= r2)) { block = 1210; continue; }
            r0 = r5;
            r1 = r6;
            if (!(r2 < r25)) { block = 1210; continue; }
            r46 = r42[r2];
            r0 = r5;
            r1 = r6;
            if (r46 === r26) { block = 1210; continue; }
            r46 = r42[r2];
            r2 = r2 - r44;
            r2 = r46 - r2;
            r45 = r43 - r45;
            r0 = r5;
            r1 = r6;
            if (!(r46 >= r45)) { block = 1210; continue; }
            r45 = {aMid: null, bMid: null};
            r46 = r36 + r46;
            r45.aMid = r46;
            r46 = r33 + r2;
            r45.bMid = r46;
            r39 = r45;
            block = 1325; continue;
          case 1194:
            r1 = r6 + r11;
            r0 = r5;
            block = 1210; continue;
          case 1203:
            r0 = r5 + r11;
            r1 = r6;
          case 1210:
            r7 = r10 + r11;
            r10 = r12 - r0;
            r8 = r0;
            r9 = r1;
            r13 = r8;
            r14 = r9;
            if (r7 <= r10) { block = 876; continue; }
          case 1237:
            r21 = r12 + r4;
            r19 = r13;
            r20 = r14;
            r18 = r15;
            r17 = r16;
            if (r21 < r44) { block = 479; continue; }
          case 1260:
            r37 = {aMid: null, bMid: null};
            r42 = H.globalValue("Math");
            r40 = r42.floor;
            r17 = r43 / r11;
            r40 = Reflect.apply(r40, r42, [r17]);
            r40 = r36 + r40;
            r37.aMid = r40;
            r40 = H.globalValue("Math");
            r38 = r40.floor;
            r11 = r41 / r11;
            r38 = Reflect.apply(r38, r40, [r11]);
            r38 = r33 + r38;
            r37.bMid = r38;
            r39 = r37;
          case 1325:
            r37 = r39.aMid;
            if (!(r37 === r36)) { block = 1345; continue; }
            r37 = r39.bMid;
            if (r37 === r33) { block = 1371; continue; }
          case 1345:
            r38 = r39.aMid;
            r37 = r39;
            if (!(r38 === r30)) { block = 1392; continue; }
            r38 = r39.bMid;
            r37 = r39;
            if (!(r38 === r34)) { block = 1392; continue; }
          case 1371:
            r38 = {aMid: null, bMid: null};
            r39 = r36 + r4;
            r38.aMid = r39;
            r38.bMid = r33;
            r37 = r38;
          case 1392:
            r38 = env;
            r39 = r38[2];
            r54 = r37.aMid;
            r51 = r37.bMid;
            r58 = void 0;
            r57 = r32;
            r56 = r31;
            r55 = r36;
            r53 = r35;
            r52 = r33;
            r29 = Reflect.apply(r39, r58, [r57, r56, r55, r54, r53, r52, r51]);
            r55 = r37.aMid;
            r52 = r37.bMid;
            r57 = r32;
            r56 = r31;
            r54 = r30;
            r53 = r35;
            r51 = r34;
            r28 = Reflect.apply(r39, r58, [r57, r56, r55, r54, r53, r52, r51]);
            block = 1553; continue;
          case 1465:
            r4 = 1;
            if (!(r36 < r30)) { block = 1553; continue; }
          case 1472:
            r38 = r32.push;
            r37 = {kind: "del", text: null};
            r39 = r31[r36];
            r37.text = r39;
            r37 = Reflect.apply(r38, r32, [r37]);
            r36 = r36 + r4;
            if (r36 < r30) { block = 1472; continue; }
            block = 1553; continue;
          case 1510:
            r4 = 1;
            if (!(r33 < r34)) { block = 1553; continue; }
          case 1517:
            r37 = r32.push;
            r36 = {kind: "ins", text: null};
            r38 = r35[r33];
            r36.text = r38;
            r36 = Reflect.apply(r37, r32, [r36]);
            r33 = r33 + r4;
            if (r33 < r34) { block = 1517; continue; }
          case 1553:
            r4 = 1;
            r22 = 0;
            if (!(r22 < r23)) { block = 1602; continue; }
          case 1562:
            r34 = r32.push;
            r33 = {kind: "equal", text: null};
            r35 = r30 + r22;
            r35 = r31[r35];
            r33.text = r35;
            r33 = Reflect.apply(r34, r32, [r33]);
            r22 = r22 + r4;
            if (r22 < r23) { block = 1562; continue; }
          case 1602:
            r28 = void 0;
            return r28;
        }
      }
    }, env);
  }

  // F13833 · toHunks
  function make13833(env) {
    return H.capture(function toHunks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = arg1;
              r15 = void 0;
              r29 = void 0;
              r28 = void 0;
              r27 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r14 = globalThis;
              r2 = H.globalValue("Int32Array");
              r0 = r16.length;
              r13 = 1;
              r44 = r0 + r13;
              r1 = void 0;
              r45 = r1;
              r0 = Reflect.construct(r2, [r44]);
              r12 = H.isObject(r0) ? r0 : r1;
              r2 = H.globalValue("Int32Array");
              r0 = r16.length;
              r44 = r0 + r13;
              r1 = void 0;
              r45 = r1;
              r0 = Reflect.construct(r2, [r44]);
              r11 = H.isObject(r0) ? r0 : r1;
              r0 = r16.length;
              r10 = 0;
              r0 = r10 < r0;
              r9 = "del";
              r8 = "ins";
              r1 = 0;
              if (!r0) { block = 197; continue; }
            case 122:
              handler = -1;
              r0 = r16[r1];
              r5 = r12[r1];
              r2 = r0.kind;
              r3 = r1;
              r4 = r13;
              if (!(r2 === r8)) { block = 147; continue; }
              r4 = 0;
            case 147:
              handler = -1;
              r2 = r3 + r13;
              r4 = r5 + r4;
              r12[r2] = r4;
              r3 = r11[r3];
              r4 = r0.kind;
              r0 = r13;
              if (!(r4 === r9)) { block = 177; continue; }
              r0 = 0;
            case 177:
              handler = -1;
              r0 = r3 + r0;
              r11[r2] = r0;
              r0 = r16.length;
              r1 = r2;
              if (r1 < r0) { block = 122; continue; }
            case 197:
              handler = -1;
              r31 = [];
              r0 = r16.length;
              r0 = r10 < r0;
              r2 = "equal";
              r1 = 0;
              if (!r0) { block = 260; continue; }
            case 221:
              handler = -1;
              r0 = r16[r1];
              r3 = r0.kind;
              r0 = r1;
              if (r3 === r2) { block = 247; continue; }
              r3 = r31.push;
              r3 = Reflect.apply(r3, r31, [r0]);
            case 247:
              handler = -1;
              r1 = r0 + r13;
              r0 = r16.length;
              if (r1 < r0) { block = 221; continue; }
            case 260:
              handler = -1;
              r0 = r31.length;
              if (r0 === r10) { block = 951; continue; }
              r7 = arg2;
              r1 = [];
              r2 = r31[0];
              r5 = r31[0];
              r0 = r31.length;
              r0 = r13 < r0;
              r30 = 2;
              r6 = r13;
              r3 = r5;
              r4 = r2;
              if (!r0) { block = 406; continue; }
            case 311:
              handler = -1;
              r0 = r31[r6];
              r0 = r0 - r5;
              r34 = r0 - r13;
              r33 = r7 * r30;
              r0 = r6;
              r35 = r5;
              r32 = r2;
              if (r34 <= r33) { block = 374; continue; }
              r34 = r1.push;
              r33 = {from: null, to: null};
              r33.from = r32;
              r33.to = r35;
              r33 = Reflect.apply(r34, r1, [r33]);
              r33 = r31[r0];
              r34 = r31[r0];
              block = 381; continue;
            case 374:
              handler = -1;
              r34 = r31[r0];
              r33 = r32;
            case 381:
              handler = -1;
              r6 = r0 + r13;
              r0 = r31.length;
              r5 = r34;
              r2 = r33;
              r3 = r5;
              r4 = r2;
              if (r6 < r0) { block = 311; continue; }
            case 406:
              handler = -1;
              r2 = r1.push;
              r0 = {from: null, to: null};
              r0.from = r4;
              r0.to = r3;
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = [];
              r6 = r1;
              r2 = H.begin(r6);
              r5 = " @@";
              r4 = ",";
              r3 = " +";
              r1 = "@@ -";
            case 464:
              handler = -1;
              r30 = r6;
              step = H.next(r2); if (step) { r31 = step.value; } else { r2 = r31 = void 0; };
              r30 = r2;
              if (r30 === r15) { block = 949; continue; }
              handler = 942;
              r33 = H.globalValue("Math");
              r32 = r33.max;
              r30 = r31.from;
              r30 = r30 - r7;
              r30 = Reflect.apply(r32, r33, [r10, r30]);
              r29 = r30;
              r34 = H.globalValue("Math");
              r33 = r34.min;
              r32 = r16.length;
              r31 = r31.to;
              r31 = r31 + r7;
              r31 = r31 + r13;
              r31 = Reflect.apply(r33, r34, [r32, r31]);
              r28 = r31;
              r33 = r12[r30];
              r27 = r33;
              r32 = r11[r30];
              r26 = r32;
              r30 = r12[r31];
              r30 = r30 - r33;
              r25 = r30;
              r31 = r11[r31];
              r24 = r31 - r32;
              if (r30 === r10) { block = 595; continue; }
              r30 = r27;
              r30 = r30 + r13;
              block = 598; continue;
            case 595:
              handler = 942;
              r30 = r27;
            case 598:
              handler = 942;
              r23 = r30;
              r30 = r24;
              if (r30 === r10) { block = 617; continue; }
              r30 = r26;
              r30 = r30 + r13;
              block = 620; continue;
            case 617:
              handler = 942;
              r30 = r26;
            case 620:
              handler = 942;
              r22 = r30;
              r21 = [];
              r20 = r27;
              r19 = r26;
              r31 = r29;
              r18 = r31;
              r30 = r28;
              if (!(r31 < r30)) { block = 868; continue; }
            case 649:
              handler = 942;
              r30 = r18;
              r30 = r16[r30];
              r17 = r30;
              r30 = r30.kind;
              if (r30 === r8) { block = 799; continue; }
              r30 = r17;
              r30 = r30.kind;
              if (r30 === r9) { block = 748; continue; }
              r30 = r20;
              r34 = r30 + r13;
              r20 = r34;
              r30 = r19;
              r33 = r30 + r13;
              r19 = r33;
              r32 = r21;
              r31 = r32.push;
              r30 = {kind: "context", text: null, oldLine: null, newLine: null};
              r35 = r17;
              r35 = r35.text;
              r30.text = r35;
              r30.oldLine = r34;
              r30.newLine = r33;
              r30 = Reflect.apply(r31, r32, [r30]);
              block = 848; continue;
            case 748:
              handler = 942;
              r30 = r20;
              r33 = r30 + r13;
              r20 = r33;
              r32 = r21;
              r31 = r32.push;
              r30 = {kind: "del", text: null, oldLine: null, newLine: null};
              r34 = r17;
              r34 = r34.text;
              r30.text = r34;
              r30.oldLine = r33;
              r30 = Reflect.apply(r31, r32, [r30]);
              block = 848; continue;
            case 799:
              handler = 942;
              r30 = r19;
              r33 = r30 + r13;
              r19 = r33;
              r32 = r21;
              r31 = r32.push;
              r30 = {kind: "add", text: null, oldLine: null, newLine: null};
              r34 = r17;
              r34 = r34.text;
              r30.text = r34;
              r30.newLine = r33;
              r30 = Reflect.apply(r31, r32, [r30]);
            case 848:
              handler = 942;
              r30 = r18;
              r31 = r30 + r13;
              r18 = r31;
              r30 = r28;
              if (r31 < r30) { block = 649; continue; }
            case 868:
              handler = 942;
              r31 = r0.push;
              r30 = {header: null, lines: null};
              r44 = r23;
              r42 = r25;
              r40 = r22;
              r38 = r24;
              r32 = H.globalValue("HermesInternal");
              r32 = r32.concat;
              r45 = r1;
              r43 = r4;
              r41 = r3;
              r39 = r4;
              r37 = r5;
              r32 = Reflect.apply(r32, r45, [r44, r43, r42, r41, r40, r39, r38, r37]);
              r30.header = r32;
              r32 = r21;
              r30.lines = r32;
              r30 = Reflect.apply(r31, r0, [r30]);
              block = 464; continue;
            case 942:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 949:
              handler = -1;
              return r0;
            case 951:
              handler = -1;
              r0 = [];
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13834 · countChanges
  function make13834(env) {
    return H.capture(function countChanges(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = void 0;
              r8 = void 0;
              r2 = 0;
              r1 = 0;
              r6 = arg1;
              r3 = H.begin(r6);
              r5 = 1;
              r4 = "del";
              r0 = "ins";
            case 27:
              handler = -1;
              r9 = r6;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r7) { block = 90; continue; }
              handler = 83;
              r8 = r9;
              r9 = r9.kind;
              if (r9 === r0) { block = 74; continue; }
              r9 = r8;
              r9 = r9.kind;
              if (!(r9 === r4)) { block = 81; continue; }
              r9 = r1;
              r1 = r9 + r5;
              block = 81; continue;
            case 74:
              handler = 83;
              r9 = r2;
              r2 = r9 + r5;
            case 81:
              handler = 83;
              block = 27; continue;
            case 83:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 90:
              handler = -1;
              r0 = {additions: null, deletions: null};
              r0.additions = r2;
              r0.deletions = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13835 · wholeBlock
  function make13835(env) {
    return H.capture(function wholeBlock(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg3;
            r12 = r5.maxLines;
            r6 = [];
            r7 = r6.length;
            if (!(r7 < r12)) { block = 146; continue; }
            r10 = arg1;
            r7 = r10.length;
            r2 = 0;
            r4 = r2 <= r7;
            r0 = 1;
            r11 = "\n";
            r8 = 0;
            if (!r4) { block = 146; continue; }
          case 51:
            r7 = r10.indexOf;
            r7 = Reflect.apply(r7, r10, [r11, r8]);
            r9 = r8;
            if (r7 < r2) { block = 117; continue; }
            r14 = r6.push;
            r13 = r10.slice;
            r13 = Reflect.apply(r13, r10, [r9, r7]);
            r13 = Reflect.apply(r14, r6, [r13]);
            r13 = r7 + r0;
            r7 = r6.length;
            if (!(r7 < r12)) { block = 146; continue; }
            r7 = r10.length;
            r8 = r13;
            if (r8 <= r7) { block = 51; continue; }
            block = 146; continue;
          case 117:
            r7 = r10.length;
            if (!(r9 < r7)) { block = 146; continue; }
            r8 = r6.push;
            r7 = r10.slice;
            r7 = Reflect.apply(r7, r10, [r9]);
            r7 = Reflect.apply(r8, r6, [r7]);
          case 146:
            r12 = r5.maxLines;
            r7 = [];
            r5 = r7.length;
            if (!(r5 < r12)) { block = 289; continue; }
            r10 = arg2;
            r5 = r10.length;
            r2 = 0;
            r4 = r2 <= r5;
            r0 = 1;
            r11 = "\n";
            r8 = 0;
            if (!r4) { block = 289; continue; }
          case 194:
            r5 = r10.indexOf;
            r5 = Reflect.apply(r5, r10, [r11, r8]);
            r9 = r8;
            if (r5 < r2) { block = 260; continue; }
            r14 = r7.push;
            r13 = r10.slice;
            r13 = Reflect.apply(r13, r10, [r9, r5]);
            r13 = Reflect.apply(r14, r7, [r13]);
            r13 = r5 + r0;
            r5 = r7.length;
            if (!(r5 < r12)) { block = 289; continue; }
            r5 = r10.length;
            r8 = r13;
            if (r8 <= r5) { block = 194; continue; }
            block = 289; continue;
          case 260:
            r5 = r10.length;
            if (!(r9 < r5)) { block = 289; continue; }
            r8 = r7.push;
            r5 = r10.slice;
            r5 = Reflect.apply(r5, r10, [r9]);
            r5 = Reflect.apply(r8, r7, [r5]);
          case 289:
            r8 = [];
            r5 = r6.length;
            r3 = 0;
            r4 = r3 < r5;
            r2 = 1;
            r0 = 0;
            if (!r4) { block = 360; continue; }
          case 312:
            r9 = r8.push;
            r5 = {kind: "del", text: null, oldLine: null, newLine: null};
            r10 = r6[r0];
            r5.text = r10;
            r1 = r0 + r2;
            r5.oldLine = r1;
            r5 = Reflect.apply(r9, r8, [r5]);
            r5 = r6.length;
            r0 = r1;
            if (r0 < r5) { block = 312; continue; }
          case 360:
            r5 = r7.length;
            r4 = r3 < r5;
            r0 = 0;
            if (!r4) { block = 422; continue; }
          case 374:
            r9 = r8.push;
            r5 = {kind: "add", text: null, oldLine: null, newLine: null};
            r10 = r7[r0];
            r5.text = r10;
            r1 = r0 + r2;
            r5.newLine = r1;
            r5 = Reflect.apply(r9, r8, [r5]);
            r5 = r7.length;
            r0 = r1;
            if (r0 < r5) { block = 374; continue; }
          case 422:
            r5 = r6.length;
            r0 = r2;
            if (!(r5 === r3)) { block = 436; continue; }
            r0 = 0;
          case 436:
            r5 = r7.length;
            if (!(r5 === r3)) { block = 447; continue; }
            r2 = 0;
          case 447:
            r5 = r8.length;
            if (r5 === r3) { block = 543; continue; }
            r5 = {header: null, lines: null};
            r21 = r6.length;
            r17 = r7.length;
            r9 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r16 = " @@";
            r11 = ",";
            r20 = " +";
            r24 = "@@ -";
            r23 = r0;
            r22 = r11;
            r19 = r2;
            r18 = r11;
            r9 = Reflect.apply(r13, r24, [r23, r22, r21, r20, r19, r18, r17, r16]);
            r5.header = r9;
            r5.lines = r8;
            r8 = [];
            r8[0] = r5;
            block = 547; continue;
          case 543:
            r8 = [];
          case 547:
            r5 = {hunks: null, additions: null, deletions: null, tooLarge: true};
            r5.hunks = r8;
            r7 = r7.length;
            r5.additions = r7;
            r6 = r6.length;
            r5.deletions = r6;
            return r5;
        }
      }
    }, env);
  }

  // F13836 · diffTexts
  function make13836(env) {
    return H.capture(function diffTexts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = arg1;
            r20 = r23.length;
            r13 = 0;
            r18 = r13 < r20;
            r5 = 1;
            r10 = 2;
            r11 = 4;
            r12 = 3;
            r14 = 56319;
            r15 = 55296;
            r6 = 2048;
            r9 = 128;
            r4 = 0;
            r0 = 0;
            r2 = 0;
            if (!r18) { block = 143; continue; }
          case 56:
            r20 = r23.charCodeAt;
            r20 = Reflect.apply(r20, r23, [r4]);
            r7 = r4;
            r8 = r0;
            if (r20 < r9) { block = 117; continue; }
            if (r20 < r6) { block = 108; continue; }
            if (!(r20 >= r15)) { block = 89; continue; }
            if (r20 <= r14) { block = 98; continue; }
          case 89:
            r1 = r8 + r12;
            r3 = r7;
            block = 124; continue;
          case 98:
            r1 = r8 + r11;
            r3 = r7 + r5;
            block = 124; continue;
          case 108:
            r1 = r8 + r10;
            r3 = r7;
            block = 124; continue;
          case 117:
            r1 = r8 + r5;
            r3 = r7;
          case 124:
            r4 = r3 + r5;
            r20 = r23.length;
            r0 = r1;
            r2 = r0;
            if (r4 < r20) { block = 56; continue; }
          case 143:
            r20 = env;
            r22 = arg2;
            r21 = r20[0];
            r24 = r21.maxBytes;
            if (r2 > r24) { block = 928; continue; }
            r24 = r22.length;
            r18 = r13 < r24;
            r4 = 0;
            r0 = 0;
            r2 = 0;
            if (!r18) { block = 271; continue; }
          case 184:
            r24 = r22.charCodeAt;
            r24 = Reflect.apply(r24, r22, [r4]);
            r7 = r4;
            r8 = r0;
            if (r24 < r9) { block = 245; continue; }
            if (r24 < r6) { block = 236; continue; }
            if (!(r24 >= r15)) { block = 217; continue; }
            if (r24 <= r14) { block = 226; continue; }
          case 217:
            r1 = r8 + r12;
            r3 = r7;
            block = 252; continue;
          case 226:
            r1 = r8 + r11;
            r3 = r7 + r5;
            block = 252; continue;
          case 236:
            r1 = r8 + r10;
            r3 = r7;
            block = 252; continue;
          case 245:
            r1 = r8 + r5;
            r3 = r7;
          case 252:
            r4 = r3 + r5;
            r24 = r22.length;
            r0 = r1;
            r2 = r0;
            if (r4 < r24) { block = 184; continue; }
          case 271:
            r24 = r21.maxBytes;
            if (r2 > r24) { block = 928; continue; }
            r24 = "";
            if (r23 === r24) { block = 308; continue; }
            r26 = r23.split;
            r25 = "\n";
            r26 = Reflect.apply(r26, r23, [r25]);
            block = 312; continue;
          case 308:
            r26 = [];
          case 312:
            if (r22 === r24) { block = 332; continue; }
            r25 = r22.split;
            r24 = "\n";
            r25 = Reflect.apply(r25, r22, [r24]);
            block = 336; continue;
          case 332:
            r25 = [];
          case 336:
            r27 = r26.length;
            r24 = r21.maxLines;
            if (r27 > r24) { block = 913; continue; }
            r27 = r25.length;
            r24 = r21.maxLines;
            if (r27 > r24) { block = 913; continue; }
            r24 = r26.length;
            r18 = r13 < r24;
            r4 = 0;
            if (!r18) { block = 462; continue; }
            r24 = r25.length;
            r18 = r13 < r24;
            r4 = 0;
            if (!r18) { block = 462; continue; }
            r27 = r26[0];
            r24 = r25[0];
            r2 = 0;
            r4 = 0;
            if (!(r27 === r24)) { block = 462; continue; }
          case 416:
            r0 = r2 + r5;
            r24 = r26.length;
            r4 = r0;
            if (!(r0 < r24)) { block = 462; continue; }
            r24 = r25.length;
            r4 = r0;
            if (!(r0 < r24)) { block = 462; continue; }
            r27 = r26[r0];
            r24 = r25[r0];
            r2 = r0;
            r4 = r2;
            if (r27 === r24) { block = 416; continue; }
          case 462:
            r24 = r26.length;
            r0 = r24 - r4;
            r2 = 0;
            if (!(r13 < r0)) { block = 620; continue; }
            r24 = r25.length;
            r0 = r24 - r4;
            r2 = 0;
            if (!(r13 < r0)) { block = 620; continue; }
            r24 = r26.length;
            r0 = r24 - r5;
            r0 = r0 - r13;
            r27 = r26[r0];
            r24 = r25.length;
            r0 = r24 - r5;
            r0 = r0 - r13;
            r24 = r25[r0];
            r0 = 0;
            r2 = 0;
            if (!(r27 === r24)) { block = 620; continue; }
          case 540:
            r9 = r0 + r5;
            r24 = r26.length;
            r6 = r24 - r4;
            r2 = r9;
            if (!(r9 < r6)) { block = 620; continue; }
            r24 = r25.length;
            r6 = r24 - r4;
            r2 = r9;
            if (!(r9 < r6)) { block = 620; continue; }
            r24 = r26.length;
            r6 = r24 - r5;
            r6 = r6 - r9;
            r27 = r26[r6];
            r24 = r25.length;
            r6 = r24 - r5;
            r6 = r6 - r9;
            r24 = r25[r6];
            r0 = r9;
            r2 = r0;
            if (r27 === r24) { block = 540; continue; }
          case 620:
            r24 = r26.slice;
            r27 = r26.length;
            r0 = r27 - r2;
            r31 = Reflect.apply(r24, r26, [r4, r0]);
            r24 = r25.slice;
            r27 = r25.length;
            r0 = r27 - r2;
            r30 = Reflect.apply(r24, r25, [r4, r0]);
            r24 = r31.length;
            r28 = r24 + r5;
            r24 = r30.length;
            r27 = r24 + r5;
            r25 = r20[0];
            r24 = r25.maxCells;
            r0 = r28 * r27;
            if (r0 > r24) { block = 898; continue; }
            r28 = [];
            r0 = 0;
            if (!(r0 < r4)) { block = 745; continue; }
          case 709:
            r27 = r28.push;
            r24 = {kind: "equal", text: null};
            r29 = r26[r0];
            r24.text = r29;
            r24 = Reflect.apply(r27, r28, [r24]);
            r0 = r0 + r5;
            if (r0 < r4) { block = 709; continue; }
          case 745:
            r29 = r20[2];
            r35 = r31.length;
            r32 = r30.length;
            r19 = void 0;
            r39 = void 0;
            r38 = r28;
            r37 = r31;
            r36 = 0;
            r34 = r30;
            r33 = 0;
            r18 = Reflect.apply(r29, r39, [r38, r37, r36, r35, r34, r33, r32]);
            r24 = r26.length;
            r2 = r24 - r2;
            r24 = r26.length;
            if (!(r2 < r24)) { block = 839; continue; }
          case 798:
            r27 = r28.push;
            r24 = {kind: "equal", text: null};
            r29 = r26[r2];
            r24.text = r29;
            r24 = Reflect.apply(r27, r28, [r24]);
            r2 = r2 + r5;
            r24 = r26.length;
            if (r2 < r24) { block = 798; continue; }
          case 839:
            r24 = r20[4];
            r26 = Reflect.apply(r24, r19, [r28]);
            r24 = {hunks: null, additions: null, deletions: null, tooLarge: false};
            r27 = r20[3];
            r18 = r20[1];
            r27 = Reflect.apply(r27, r19, [r28, r18]);
            r24.hunks = r27;
            r27 = r26.additions;
            r24.additions = r27;
            r26 = r26.deletions;
            r24.deletions = r26;
            return r24;
          case 898:
            r24 = r20[5];
            r18 = void 0;
            r24 = Reflect.apply(r24, r18, [r23, r22, r25]);
            return r24;
          case 913:
            r24 = r20[5];
            r18 = void 0;
            r24 = Reflect.apply(r24, r18, [r23, r22, r21]);
            return r24;
          case 928:
            r20 = r20[5];
            r18 = void 0;
            r20 = Reflect.apply(r20, r18, [r23, r22, r21]);
            return r20;
        }
      }
    }, env);
  }

  return make1974(void 0);
};
