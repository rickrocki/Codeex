// Metro 1255 · tokenize
module.exports = function(H) {
  // F1256
  function make1256(env) {
    return H.capture(function module1255(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r2 = H.scope(env);
      r1 = metroRequire;
      r2[0] = r1;
      r4 = exports;
      r1 = dependencies;
      r2[1] = r1;
      r1 = make9631(r2);
      r2[5] = r1;
      r3 = make9632(r2);
      r2[6] = r3;
      r1 = make9633(r2);
      r2[7] = r1;
      r0 = void 0;
      r1 = make9634(r0);
      r2[8] = r1;
      r5 = make9636(r2);
      r2[12] = r5;
      r1 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r4, r7, r6]);
      r6 = make9635(r2);
      r4.isFenceClose = r6;
      r6 = make9637(r2);
      r4.parseBlocks = r6;
      r4.parseBlocksWithOffsets = r5;
      r4.tokenize = r3;
      r3 = new RegExp("(\\*\\*|__|\\*|_|~~|`|!\\[[^\\]]*]\\([^)]*\\)|\\[[^\\]]*]\\([^)]*\\)|\\\\\\(|\\$|<!--[\\s\\S]*?-->|<\\/?[a-zA-Z][a-zA-Z0-9-]*(?:\\s[^<>]*)?\\/?>)", "");
      r2[2] = r3;
      r6 = H.globalValue("RegExp");
      r3 = H.globalValue("HermesInternal");
      r11 = r3.concat;
      r12 = "]*)?";
      r9 = "\\s<>\"'`（）、，。：；？！【】《》〈〉「」『』〔〕“”‘’…—～";
      r14 = "):\\d{1,5}(?:/[^";
      r15 = "localhost|127\\.0\\.0\\.1|0\\.0\\.0\\.0|\\[::1\\]|\\[::\\]|10(?:\\.\\d{1,3}){3}|192\\.168(?:\\.\\d{1,3}){2}|172\\.(?:1[6-9]|2\\d|3[01])(?:\\.\\d{1,3}){2}";
      r16 = "]+|(?:";
      r18 = "]+|www\\.[^";
      r20 = "https?://[^";
      r19 = r9;
      r17 = r9;
      r13 = r9;
      r19 = Reflect.apply(r11, r20, [r19, r18, r17, r16, r15, r14, r13, r12]);
      r4 = void 0;
      r18 = "g";
      r20 = r4;
      r3 = Reflect.construct(r6, [r19, r18]);
      r3 = H.isObject(r3) ? r3 : r4;
      r2[3] = r3;
      r4 = H.globalValue("Set");
      r3 = void 0;
      r19 = ["*", "**", "_", "__", "~~"];
      r20 = r3;
      r1 = Reflect.construct(r4, [r19]);
      r1 = H.isObject(r1) ? r1 : r3;
      r2[4] = r1;
      r1 = new RegExp("^(`{3,}|~{3,})[ \\t]*(.*)$", "");
      r2[9] = r1;
      r1 = new RegExp("^(`{3,}|~{3,})[ \\t]*$", "");
      r2[10] = r1;
      r1 = new RegExp("^(=+|-+)[ \\t]*$", "");
      r2[11] = r1;
      return r0;
    }, env);
  }

  // F9631 · pushText
  function make9631(env) {
    return H.capture(function pushText(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            r1 = void 0;
            if (r6) { block = 10; continue; }
            return r1;
          case 10:
            r9 = env;
            r5 = arg1;
            r3 = arg3;
            r7 = r9[0];
            r4 = r9[1];
            r4 = r4[0];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.decodeHtmlEntitiesText;
            r8 = Reflect.apply(r4, r1, [r6]);
            if (r3) { block = 76; continue; }
            r4 = r5.push;
            r3 = {t: "text", s: null};
            r3.s = r8;
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
          case 76:
            r4 = r9[3];
            r0 = 0;
            r4.lastIndex = r0;
            r3 = r4.exec;
            r3 = Reflect.apply(r3, r4, [r8]);
            r2 = null;
            r6 = "";
            r4 = 0;
            r7 = 0;
            if (r3 === r2) { block = 341; continue; }
          case 115:
            r10 = r3[0];
            r12 = r10.replace;
            r11 = new RegExp("[.,;:!?)\\]\"'”’]+$", "");
            r15 = Reflect.apply(r12, r10, [r11, r6]);
            r12 = r10.slice;
            r11 = r15.length;
            r14 = Reflect.apply(r12, r10, [r11]);
            r12 = r15.length;
            r11 = r3;
            r18 = r4;
            if (!(r12 > r0)) { block = 303; continue; }
            r12 = r11.index;
            if (!(r12 > r18)) { block = 226; continue; }
            r13 = r5.push;
            r12 = {t: "text", s: null};
            r17 = r8.slice;
            r16 = r11.index;
            r16 = Reflect.apply(r17, r8, [r18, r16]);
            r12.s = r16;
            r12 = Reflect.apply(r13, r5, [r12]);
          case 226:
            r13 = r5.push;
            r12 = {t: "link", url: null, kids: null};
            r12.url = r15;
            r16 = {t: "text", s: null};
            r16.s = r15;
            r15 = [];
            r15[0] = r16;
            r12.kids = r15;
            r12 = Reflect.apply(r13, r5, [r12]);
            if (!r14) { block = 303; continue; }
            r13 = r5.push;
            r12 = {t: "text", s: null};
            r12.s = r14;
            r12 = Reflect.apply(r13, r5, [r12]);
          case 303:
            r11 = r11.index;
            r10 = r10.length;
            r4 = r11 + r10;
            r12 = r9[3];
            r10 = r12.exec;
            r3 = Reflect.apply(r10, r12, [r8]);
            r7 = r4;
            if (!(r3 === r2)) { block = 115; continue; }
          case 341:
            r3 = r8.length;
            if (!(r7 < r3)) { block = 384; continue; }
            r4 = r5.push;
            r3 = {t: "text", s: null};
            r6 = r8.slice;
            r6 = Reflect.apply(r6, r8, [r7]);
            r3.s = r6;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 384:
            return r1;
        }
      }
    }, env);
  }

  // F9632 · tokenize
  function make9632(env) {
    return H.capture(function tokenize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r58 = arguments[1];
            r15 = void 0;
            if (!(r58 === r15)) { block = 11; continue; }
            r58 = 0;
          case 11:
            r57 = arguments[2];
            if (!(r57 === r15)) { block = 20; continue; }
            r57 = true;
          case 20:
            r56 = env;
            r55 = arg1;
            r54 = [];
            if (!r57) { block = 169; continue; }
            r22 = r56[3];
            r11 = 0;
            r22.lastIndex = r11;
            r21 = r22.exec;
            r21 = Reflect.apply(r21, r22, [r55]);
            r18 = null;
            r11 = 1;
            if (r21 === r18) { block = 169; continue; }
          case 67:
            r22 = r21[0];
            r22 = r22.length;
            r24 = r21;
            if (r22) { block = 104; continue; }
            r23 = r56[3];
            r22 = r23.lastIndex;
            r22 = r22 + r11;
            r23.lastIndex = r22;
            block = 151; continue;
          case 104:
            r23 = r54.push;
            r22 = {s: null, e: null};
            r25 = r24.index;
            r22.s = r25;
            r25 = r24.index;
            r24 = r24[0];
            r24 = r24.length;
            r24 = r25 + r24;
            r22.e = r24;
            r22 = Reflect.apply(r23, r54, [r22]);
          case 151:
            r23 = r56[3];
            r22 = r23.exec;
            r21 = Reflect.apply(r22, r23, [r55]);
            if (!(r21 === r18)) { block = 67; continue; }
          case 169:
            r21 = [];
            r22 = r55.length;
            r9 = 0;
            r13 = r22 > r9;
            r7 = -1;
            r2 = 1;
            r53 = "";
            r19 = null;
            r52 = globalThis;
            r51 = "a";
            r50 = "tt";
            r49 = "samp";
            r48 = "kbd";
            r47 = "code";
            r46 = "img";
            r45 = "wbr";
            r44 = "br";
            r43 = "<!--";
            r8 = 2;
            r42 = ")";
            r41 = "\\";
            r40 = "$";
            r39 = "`";
            r38 = ">";
            r37 = "<";
            r36 = "(";
            r35 = "]";
            r18 = false;
            r34 = "del";
            r33 = "em";
            r32 = "~~";
            r31 = "strong";
            r30 = "__";
            r29 = "**";
            r28 = "_";
            r27 = "[";
            r26 = "![";
            r25 = "\\(";
            r24 = r7;
            r11 = 0;
            r23 = r55;
            if (!r13) { block = 4377; continue; }
          case 366:
            r61 = r23.length;
            r59 = r24;
            r10 = r11;
            r60 = r23;
            r22 = r60;
            if (!(r61 === r59)) { block = 419; continue; }
            r61 = r56[5];
            r59 = r60.slice;
            r59 = Reflect.apply(r59, r60, [r9, r2]);
            r13 = Reflect.apply(r61, r15, [r21, r59, r57]);
            r59 = r60.slice;
            r22 = Reflect.apply(r59, r60, [r2]);
          case 419:
            r60 = r22.length;
            r61 = r56[2];
            r59 = r61.exec;
            r63 = Reflect.apply(r59, r61, [r22]);
            r62 = r22;
            if (r63) { block = 466; continue; }
            r22 = r56[5];
            r13 = Reflect.apply(r22, r15, [r21, r62, r57]);
            r6 = r10;
            r59 = r53;
            block = 4356; continue;
          case 466:
            r22 = r63[1];
            r64 = r55.length;
            r61 = r62.length;
            r64 = r64 - r61;
            r61 = r63.index;
            r65 = r64 + r61;
            r64 = r63.index;
            r5 = r64 - r2;
            r3 = r5 - r9;
            r5 = 0;
            if (!(r9 <= r3)) { block = 573; continue; }
            r3 = r64 - r2;
            r3 = r3 - r9;
            r61 = r62[r3];
            r3 = 0;
            r5 = 0;
            if (!(r61 === r41)) { block = 573; continue; }
          case 532:
            r1 = r3 + r2;
            r0 = r64 - r2;
            r0 = r0 - r1;
            r5 = r1;
            if (!(r9 <= r0)) { block = 573; continue; }
            r0 = r64 - r2;
            r0 = r0 - r1;
            r61 = r62[r0];
            r3 = r1;
            r5 = r3;
            if (r61 === r41) { block = 532; continue; }
          case 573:
            r5 = r5 % r8;
            if (r5 === r2) { block = 4274; continue; }
            r61 = r54.length;
            r3 = r10;
            if (!r61) { block = 738; continue; }
            r64 = r56[4];
            r61 = r64.has;
            r61 = Reflect.apply(r61, r64, [r22]);
            r3 = r10;
            if (!r61) { block = 738; continue; }
            r61 = r54.length;
            r5 = r10;
            if (!(r10 < r61)) { block = 686; continue; }
            r61 = r54[r10];
            r61 = r61.e;
            r1 = r10;
            r5 = r1;
            if (!(r61 <= r65)) { block = 686; continue; }
          case 650:
            r0 = r1 + r2;
            r61 = r54.length;
            r5 = r0;
            if (!(r0 < r61)) { block = 686; continue; }
            r61 = r54[r0];
            r61 = r61.e;
            r1 = r0;
            r5 = r1;
            if (r61 <= r65) { block = 650; continue; }
          case 686:
            r61 = r54.length;
            r13 = r5 < r61;
            r61 = void 0;
            if (!r13) { block = 704; continue; }
            r61 = r54[r5];
          case 704:
            r3 = r5;
            if (!r61) { block = 738; continue; }
            r64 = r61.s;
            r3 = r5;
            if (!(r64 < r65)) { block = 738; continue; }
            r64 = r61.e;
            r3 = r5;
            if (r65 < r64) { block = 4213; continue; }
          case 738:
            r65 = r62.slice;
            r64 = r63.index;
            r65 = Reflect.apply(r65, r62, [r9, r64]);
            r64 = r56[5];
            r13 = Reflect.apply(r64, r15, [r21, r65, r57]);
            r65 = r22.startsWith;
            r65 = Reflect.apply(r65, r22, [r37]);
            if (r65) { block = 2951; continue; }
            if (r22 === r25) { block = 2740; continue; }
            if (r22 === r40) { block = 2334; continue; }
            if (r22 === r39) { block = 2193; continue; }
            r65 = r22.startsWith;
            r65 = Reflect.apply(r65, r22, [r26]);
            if (r65) { block = 1763; continue; }
            r65 = r22.startsWith;
            r65 = Reflect.apply(r65, r22, [r27]);
            if (r65) { block = 1338; continue; }
            r17 = r22 === r28;
            if (r17) { block = 845; continue; }
            r17 = r22 === r30;
          case 845:
            if (!r17) { block = 900; continue; }
            r65 = r63.index;
            r1 = r65 - r2;
            r68 = r62[r1];
            r13 = !r68;
            r65 = !r13;
            if (!r65) { block = 894; continue; }
            r67 = new RegExp("[0-9A-Za-z]", "");
            r66 = r67.test;
            r65 = Reflect.apply(r66, r67, [r68]);
          case 894:
            if (r65) { block = 1282; continue; }
          case 900:
            r66 = r63.index;
            r65 = r22.length;
            r67 = r66 + r65;
            r65 = r62.length;
            r14 = r67 < r65;
            r13 = false;
            if (!r14) { block = 1086; continue; }
          case 931:
            r65 = r62[r67];
            r16 = r13;
            r66 = r67;
            if (r65 === r41) { block = 1061; continue; }
            if (r65 === r39) { block = 1052; continue; }
            if (r16) { block = 1043; continue; }
            r65 = r62.startsWith;
            r65 = Reflect.apply(r65, r62, [r22, r66]);
            if (!r65) { block = 1043; continue; }
            if (!r17) { block = 1018; continue; }
            r65 = r22.length;
            r65 = r66 + r65;
            r70 = r62[r65];
            r14 = !r70;
            r65 = !r14;
            if (!r65) { block = 1015; continue; }
            r69 = new RegExp("[0-9A-Za-z]", "");
            r68 = r69.test;
            r65 = Reflect.apply(r68, r69, [r70]);
          case 1015:
            if (r65) { block = 1043; continue; }
          case 1018:
            r65 = {open: null, end: null};
            r65.open = r66;
            r68 = r22.length;
            r68 = r66 + r68;
            r65.end = r68;
            block = 1096; continue;
          case 1043:
            r68 = r66 + r2;
            r14 = r16;
            block = 1068; continue;
          case 1052:
            r14 = !r16;
            r68 = r66 + r2;
            block = 1068; continue;
          case 1061:
            r68 = r66 + r8;
            r14 = r16;
          case 1068:
            r66 = r62.length;
            r13 = r14;
            r67 = r68;
            if (r67 < r66) { block = 931; continue; }
          case 1086:
            r65 = {open: -1, end: -1};
          case 1096:
            r66 = r65.open;
            if (r66 < r9) { block = 1226; continue; }
            r68 = r62.slice;
            r67 = r63.index;
            r66 = r22.length;
            r67 = r67 + r66;
            r66 = r65.open;
            r70 = Reflect.apply(r68, r62, [r67, r66]);
            r68 = r31;
            if (r22 === r29) { block = 1164; continue; }
            r68 = r31;
            if (r22 === r30) { block = 1164; continue; }
            r66 = r33;
            if (!(r22 === r32)) { block = 1161; continue; }
            r66 = r34;
          case 1161:
            r68 = r66;
          case 1164:
            r67 = r21.push;
            r66 = {t: null, kids: null};
            r66.t = r68;
            r69 = r56[6];
            r68 = r58 + r2;
            r68 = Reflect.apply(r69, r15, [r70, r68, r57]);
            r66.kids = r68;
            r66 = Reflect.apply(r67, r21, [r66]);
            r66 = r62.slice;
            r65 = r65.end;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 1226:
            r66 = r21.push;
            r65 = {t: "text", s: null};
            r65.s = r22;
            r65 = Reflect.apply(r66, r21, [r65]);
            r66 = r62.slice;
            r67 = r63.index;
            r65 = r22.length;
            r65 = r67 + r65;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 1282:
            r66 = r21.push;
            r65 = {t: "text", s: null};
            r65.s = r22;
            r65 = Reflect.apply(r66, r21, [r65]);
            r66 = r62.slice;
            r67 = r63.index;
            r65 = r22.length;
            r65 = r67 + r65;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 1338:
            r66 = r62.indexOf;
            r65 = r63.index;
            r69 = Reflect.apply(r66, r62, [r35, r65]);
            r13 = r69 >= r9;
            r66 = r7;
            if (!r13) { block = 1375; continue; }
            r65 = r62.indexOf;
            r66 = Reflect.apply(r65, r62, [r36, r69]);
          case 1375:
            r13 = r66 >= r9;
            r65 = r7;
            if (!r13) { block = 1493; continue; }
            r67 = r62.length;
            r13 = r66 < r67;
            r68 = r66;
            r1 = 0;
            r67 = r7;
            if (!r13) { block = 1490; continue; }
          case 1405:
            r72 = r62[r68];
            r71 = r68;
            r4 = r1;
            if (r72 === r41) { block = 1458; continue; }
            if (r72 === r36) { block = 1449; continue; }
            r70 = r71;
            r0 = r4;
            if (!(r72 === r42)) { block = 1465; continue; }
            r0 = r4 - r2;
            r70 = r71;
            r67 = r70;
            if (r0 === r9) { block = 1490; continue; }
            block = 1465; continue;
          case 1449:
            r0 = r4 + r2;
            r70 = r71;
            block = 1465; continue;
          case 1458:
            r70 = r71 + r2;
            r0 = r4;
          case 1465:
            r70 = r70 + r2;
            r71 = r62.length;
            r13 = r70 < r71;
            r1 = r0;
            r68 = r70;
            r67 = r7;
            if (r13) { block = 1405; continue; }
          case 1490:
            r65 = r67;
          case 1493:
            if (!(r69 >= r9)) { block = 1505; continue; }
            if (!(r66 >= r9)) { block = 1505; continue; }
            if (r65 >= r9) { block = 1561; continue; }
          case 1505:
            r68 = r21.push;
            r67 = {t: "text", s: null};
            r67.s = r22;
            r67 = Reflect.apply(r68, r21, [r67]);
            r68 = r62.slice;
            r70 = r63.index;
            r67 = r22.length;
            r67 = r70 + r67;
            r59 = Reflect.apply(r68, r62, [r67]);
            r6 = r3;
            block = 4356; continue;
          case 1561:
            r68 = r62.slice;
            r67 = r63.index;
            r67 = r67 + r2;
            r70 = Reflect.apply(r68, r62, [r67, r69]);
            r67 = r62.slice;
            r66 = r66 + r2;
            r67 = Reflect.apply(r67, r62, [r66, r65]);
            r68 = r56[0];
            r66 = r56[1];
            r66 = r66[0];
            r66 = Reflect.apply(r68, r15, [r66]);
            r66 = r66.decodeHtmlEntitiesText;
            r67 = Reflect.apply(r66, r15, [r67]);
            r66 = r67.trim;
            r67 = Reflect.apply(r66, r67, []);
            r66 = r67.length;
            r68 = r67;
            if (!(r66 >= r8)) { block = 1698; continue; }
            r66 = r67.startsWith;
            r66 = Reflect.apply(r66, r67, [r37]);
            r68 = r67;
            if (!r66) { block = 1698; continue; }
            r66 = r67.endsWith;
            r66 = Reflect.apply(r66, r67, [r38]);
            r68 = r67;
            if (!r66) { block = 1698; continue; }
            r66 = r67.slice;
            r67 = Reflect.apply(r66, r67, [r2, r7]);
            r66 = r67.trim;
            r68 = Reflect.apply(r66, r67, []);
          case 1698:
            r67 = r21.push;
            r66 = {t: "link", url: null, kids: null};
            r66.url = r68;
            r69 = r56[6];
            r68 = r58 + r2;
            r68 = Reflect.apply(r69, r15, [r70, r68, r18]);
            r66.kids = r68;
            r66 = Reflect.apply(r67, r21, [r66]);
            r66 = r62.slice;
            r65 = r65 + r2;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 1763:
            r66 = r62.indexOf;
            r65 = r63.index;
            r72 = Reflect.apply(r66, r62, [r35, r65]);
            r13 = r72 >= r9;
            r67 = r7;
            if (!r13) { block = 1800; continue; }
            r65 = r62.indexOf;
            r67 = Reflect.apply(r65, r62, [r36, r72]);
          case 1800:
            r13 = r67 >= r9;
            r65 = r7;
            if (!r13) { block = 1918; continue; }
            r66 = r62.length;
            r13 = r67 < r66;
            r68 = r67;
            r1 = 0;
            r66 = r7;
            if (!r13) { block = 1915; continue; }
          case 1830:
            r71 = r62[r68];
            r70 = r68;
            r4 = r1;
            if (r71 === r41) { block = 1883; continue; }
            if (r71 === r36) { block = 1874; continue; }
            r69 = r70;
            r0 = r4;
            if (!(r71 === r42)) { block = 1890; continue; }
            r0 = r4 - r2;
            r69 = r70;
            r66 = r69;
            if (r0 === r9) { block = 1915; continue; }
            block = 1890; continue;
          case 1874:
            r0 = r4 + r2;
            r69 = r70;
            block = 1890; continue;
          case 1883:
            r69 = r70 + r2;
            r0 = r4;
          case 1890:
            r69 = r69 + r2;
            r70 = r62.length;
            r13 = r69 < r70;
            r1 = r0;
            r68 = r69;
            r66 = r7;
            if (r13) { block = 1830; continue; }
          case 1915:
            r65 = r66;
          case 1918:
            if (!(r72 >= r9)) { block = 1930; continue; }
            if (!(r67 >= r9)) { block = 1930; continue; }
            if (r65 >= r9) { block = 1986; continue; }
          case 1930:
            r68 = r21.push;
            r66 = {t: "text", s: null};
            r66.s = r22;
            r66 = Reflect.apply(r68, r21, [r66]);
            r68 = r62.slice;
            r69 = r63.index;
            r66 = r22.length;
            r66 = r69 + r66;
            r59 = Reflect.apply(r68, r62, [r66]);
            r6 = r3;
            block = 4356; continue;
          case 1986:
            r68 = r56[0];
            r66 = r56[1];
            r69 = r66[0];
            r69 = Reflect.apply(r68, r15, [r69]);
            r70 = r69.decodeHtmlEntitiesText;
            r71 = r62.slice;
            r69 = r63.index;
            r69 = r69 + r8;
            r69 = Reflect.apply(r71, r62, [r69, r72]);
            r69 = Reflect.apply(r70, r15, [r69]);
            r70 = r62.slice;
            r67 = r67 + r2;
            r67 = Reflect.apply(r70, r62, [r67, r65]);
            r66 = r66[0];
            r66 = Reflect.apply(r68, r15, [r66]);
            r66 = r66.decodeHtmlEntitiesText;
            r67 = Reflect.apply(r66, r15, [r67]);
            r66 = r67.trim;
            r67 = Reflect.apply(r66, r67, []);
            r66 = r67.length;
            r68 = r67;
            if (!(r66 >= r8)) { block = 2143; continue; }
            r66 = r67.startsWith;
            r66 = Reflect.apply(r66, r67, [r37]);
            r68 = r67;
            if (!r66) { block = 2143; continue; }
            r66 = r67.endsWith;
            r66 = Reflect.apply(r66, r67, [r38]);
            r68 = r67;
            if (!r66) { block = 2143; continue; }
            r66 = r67.slice;
            r67 = Reflect.apply(r66, r67, [r2, r7]);
            r66 = r67.trim;
            r68 = Reflect.apply(r66, r67, []);
          case 2143:
            r67 = r21.push;
            r66 = {t: "img", alt: null, url: null};
            r66.alt = r69;
            r66.url = r68;
            r66 = Reflect.apply(r67, r21, [r66]);
            r66 = r62.slice;
            r65 = r65 + r2;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 2193:
            r66 = r62.indexOf;
            r65 = r63.index;
            r65 = r65 + r2;
            r65 = Reflect.apply(r66, r62, [r39, r65]);
            if (r65 >= r9) { block = 2268; continue; }
            r67 = r21.push;
            r66 = {t: "text", s: null};
            r66.s = r22;
            r66 = Reflect.apply(r67, r21, [r66]);
            r67 = r62.slice;
            r66 = r63.index;
            r66 = r66 + r2;
            r59 = Reflect.apply(r67, r62, [r66]);
            r6 = r3;
            block = 4356; continue;
          case 2268:
            r67 = r21.push;
            r66 = {t: "code", s: null};
            r69 = r62.slice;
            r68 = r63.index;
            r68 = r68 + r2;
            r68 = Reflect.apply(r69, r62, [r68, r65]);
            r66.s = r68;
            r66 = Reflect.apply(r67, r21, [r66]);
            r66 = r62.slice;
            r65 = r65 + r2;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 2334:
            r65 = r63.index;
            r65 = r65 + r2;
            r65 = r62[r65];
            if (r65 === r40) { block = 2693; continue; }
            r65 = r63.index;
            r66 = r65 + r2;
            r65 = r62.length;
            r13 = r66 < r65;
            r65 = r7;
            if (!r13) { block = 2424; continue; }
          case 2378:
            r67 = r62[r66];
            r68 = r66;
            if (r67 === r41) { block = 2402; continue; }
            r65 = r68;
            if (r67 === r40) { block = 2424; continue; }
            r67 = r68 + r2;
            block = 2406; continue;
          case 2402:
            r67 = r68 + r8;
          case 2406:
            r68 = r62.length;
            r13 = r67 < r68;
            r66 = r67;
            r65 = r7;
            if (r13) { block = 2378; continue; }
          case 2424:
            r66 = r63.index;
            r66 = r66 + r2;
            r68 = r53;
            if (!(r65 > r66)) { block = 2460; continue; }
            r67 = r62.slice;
            r66 = r63.index;
            r66 = r66 + r2;
            r68 = Reflect.apply(r67, r62, [r66, r65]);
          case 2460:
            r69 = r53;
            if (!(r65 >= r9)) { block = 2485; continue; }
            r66 = r65 + r2;
            r66 = r62[r66];
            if (!(r66 == r19)) { block = 2482; continue; }
            r66 = r53;
          case 2482:
            r69 = r66;
          case 2485:
            r66 = r63.index;
            r66 = r66 + r2;
            r66 = r62[r66];
            r13 = !r66;
            r13 = !r13;
            if (!r13) { block = 2547; continue; }
            r70 = new RegExp("\\s", "");
            r67 = r70.test;
            r66 = r63.index;
            r66 = r66 + r2;
            r66 = r62[r66];
            r66 = Reflect.apply(r67, r70, [r66]);
            r13 = !r66;
          case 2547:
            if (!r13) { block = 2556; continue; }
            r17 = !r68;
            r13 = !r17;
          case 2556:
            if (!r13) { block = 2572; continue; }
            r66 = r68.trim;
            r66 = Reflect.apply(r66, r68, []);
            r13 = r66 === r68;
          case 2572:
            if (!r13) { block = 2602; continue; }
            r67 = new RegExp("[0-9]", "");
            r66 = r67.test;
            r66 = Reflect.apply(r66, r67, [r69]);
            r13 = !r66;
          case 2602:
            r67 = r21.push;
            if (r13) { block = 2652; continue; }
            r66 = {t: "text", s: "$"};
            r66 = Reflect.apply(r67, r21, [r66]);
            r69 = r62.slice;
            r66 = r63.index;
            r66 = r66 + r2;
            r59 = Reflect.apply(r69, r62, [r66]);
            r6 = r3;
            block = 4356; continue;
          case 2652:
            r66 = {t: "math", s: null};
            r66.s = r68;
            r66 = Reflect.apply(r67, r21, [r66]);
            r66 = r62.slice;
            r65 = r65 + r2;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 2693:
            r66 = r21.push;
            r65 = {t: "text", s: "$$"};
            r65 = Reflect.apply(r66, r21, [r65]);
            r66 = r62.slice;
            r65 = r63.index;
            r65 = r65 + r8;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 2740:
            r65 = r63.index;
            r66 = r65 + r8;
            r65 = r62.length;
            r13 = r66 < r65;
            r65 = r7;
            if (!r13) { block = 2812; continue; }
          case 2764:
            r68 = r62[r66];
            r67 = r66;
            if (!(r68 === r41)) { block = 2790; continue; }
            r68 = r67 + r2;
            r68 = r62[r68];
            r65 = r67;
            if (r68 === r42) { block = 2812; continue; }
          case 2790:
            r67 = r67 + r2;
            r68 = r62.length;
            r13 = r67 < r68;
            r66 = r67;
            r65 = r7;
            if (r13) { block = 2764; continue; }
          case 2812:
            r66 = r63.index;
            r66 = r66 + r8;
            if (r65 > r66) { block = 2876; continue; }
            r67 = r21.push;
            r66 = {t: "text", s: null};
            r66.s = r22;
            r66 = Reflect.apply(r67, r21, [r66]);
            r67 = r62.slice;
            r66 = r63.index;
            r66 = r66 + r8;
            r59 = Reflect.apply(r67, r62, [r66]);
            r6 = r3;
            block = 4356; continue;
          case 2876:
            r67 = r21.push;
            r66 = {t: "math", s: null};
            r69 = r62.slice;
            r68 = r63.index;
            r68 = r68 + r8;
            r69 = Reflect.apply(r69, r62, [r68, r65]);
            r68 = r69.trim;
            r68 = Reflect.apply(r68, r69, []);
            r66.s = r68;
            r66 = Reflect.apply(r67, r21, [r66]);
            r66 = r62.slice;
            r65 = r65 + r8;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 2951:
            r65 = r22.startsWith;
            r65 = Reflect.apply(r65, r22, [r43]);
            if (r65) { block = 4181; continue; }
            r68 = r56[0];
            r66 = r56[1];
            r65 = r66[0];
            r65 = Reflect.apply(r68, r15, [r65]);
            r65 = r65.parseHtmlTag;
            r69 = Reflect.apply(r65, r15, [r22]);
            if (r69) { block = 3045; continue; }
            r67 = r21.push;
            r65 = {t: "text", s: "<"};
            r65 = Reflect.apply(r67, r21, [r65]);
            r67 = r62.slice;
            r65 = r63.index;
            r65 = r65 + r2;
            r59 = Reflect.apply(r67, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 3045:
            r67 = r69.name;
            r70 = r63.index;
            r65 = r22.length;
            r65 = r70 + r65;
            r70 = r69.closing;
            if (r70) { block = 4156; continue; }
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r70 = r70.isHtmlTagKnown;
            r70 = Reflect.apply(r70, r15, [r67]);
            if (r70) { block = 3284; continue; }
            r70 = r69.selfClosing;
            if (r70) { block = 3266; continue; }
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r70 = r70.findHtmlClose;
            r70 = Reflect.apply(r70, r15, [r62, r65, r67]);
            r72 = r21.push;
            if (r70) { block = 3186; continue; }
            r71 = {t: "text", s: "<"};
            r71 = Reflect.apply(r72, r21, [r71]);
            r73 = r62.slice;
            r71 = r63.index;
            r71 = r71 + r2;
            r59 = Reflect.apply(r73, r62, [r71]);
            r6 = r3;
            block = 4356; continue;
          case 3186:
            r74 = r56[6];
            r73 = r62.slice;
            r71 = r70.start;
            r73 = Reflect.apply(r73, r62, [r65, r71]);
            r71 = r58 + r2;
            r78 = Reflect.apply(r74, r15, [r73, r71, r57]);
            r71 = [];
            r79 = r71;
            r77 = 0;
            r1 = H.append(r79, r78, r77);
            r79 = r72;
            r78 = r71;
            r77 = r21;
            r71 = Reflect.apply(r79, r77, r78);
            r71 = r62.slice;
            r70 = r70.end;
            r59 = Reflect.apply(r71, r62, [r70]);
            r6 = r3;
            block = 4356; continue;
          case 3266:
            r70 = r62.slice;
            r59 = Reflect.apply(r70, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 3284:
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r70 = r70.isHtmlDropTag;
            r70 = Reflect.apply(r70, r15, [r67]);
            if (r70) { block = 4074; continue; }
            if (r67 === r44) { block = 4036; continue; }
            if (r67 === r45) { block = 4018; continue; }
            if (r67 === r46) { block = 3862; continue; }
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r70 = r70.isHtmlVoidTag;
            r70 = Reflect.apply(r70, r15, [r67]);
            if (r70) { block = 3844; continue; }
            r70 = r69.selfClosing;
            if (r70) { block = 3826; continue; }
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r70 = r70.findHtmlClose;
            r71 = Reflect.apply(r70, r15, [r62, r65, r67]);
            r72 = r62.slice;
            if (r71) { block = 3406; continue; }
            r74 = Reflect.apply(r72, r62, [r65]);
            block = 3417; continue;
          case 3406:
            r70 = r71.start;
            r74 = Reflect.apply(r72, r62, [r65, r70]);
          case 3417:
            if (r67 === r47) { block = 3750; continue; }
            if (r67 === r48) { block = 3750; continue; }
            if (r67 === r49) { block = 3750; continue; }
            if (r67 === r50) { block = 3750; continue; }
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r72 = r70.htmlStyleFromAttrs;
            r70 = r69.attrs;
            r73 = Reflect.apply(r72, r15, [r67, r70]);
            r72 = r56[6];
            r70 = r58 + r2;
            r70 = Reflect.apply(r72, r15, [r74, r70, r57]);
            if (r67 === r51) { block = 3588; continue; }
            r75 = H.globalValue("Object");
            r72 = r75.keys;
            r72 = Reflect.apply(r72, r75, [r73]);
            r72 = r72.length;
            if (r72 > r9) { block = 3555; continue; }
            r75 = r21.push;
            r72 = [];
            r79 = r72;
            r78 = r70;
            r77 = 0;
            r1 = H.append(r79, r78, r77);
            r79 = r75;
            r78 = r72;
            r77 = r21;
            r72 = Reflect.apply(r79, r77, r78);
            block = 3718; continue;
          case 3555:
            r75 = r21.push;
            r72 = {t: "styled", style: null, kids: null};
            r72.style = r73;
            r72.kids = r70;
            r72 = Reflect.apply(r75, r21, [r72]);
            block = 3718; continue;
          case 3588:
            r72 = r66[0];
            r72 = Reflect.apply(r68, r15, [r72]);
            r76 = r72.decodeHtmlEntitiesText;
            r72 = r69.attrs;
            r72 = r72.href;
            if (!(r72 == r19)) { block = 3622; continue; }
            r72 = r53;
          case 3622:
            r75 = {t: "link", url: null, kids: null};
            r72 = Reflect.apply(r76, r15, [r72]);
            r75.url = r72;
            r75.kids = r70;
            r72 = H.globalValue("Object");
            r70 = r72.keys;
            r70 = Reflect.apply(r70, r72, [r73]);
            r70 = r70.length;
            if (r70 > r9) { block = 3682; continue; }
            r70 = r21.push;
            r70 = Reflect.apply(r70, r21, [r75]);
            block = 3718; continue;
          case 3682:
            r72 = r21.push;
            r70 = {t: "styled", style: null, kids: null};
            r70.style = r73;
            r73 = [];
            r73[0] = r75;
            r70.kids = r73;
            r70 = Reflect.apply(r72, r21, [r70]);
          case 3718:
            r70 = r53;
            if (!r71) { block = 3739; continue; }
            r73 = r62.slice;
            r72 = r71.end;
            r70 = Reflect.apply(r73, r62, [r72]);
          case 3739:
            r59 = r70;
            r6 = r3;
            block = 4356; continue;
          case 3750:
            r72 = r21.push;
            r70 = {t: "code", s: null};
            r73 = r66[0];
            r73 = Reflect.apply(r68, r15, [r73]);
            r73 = r73.htmlTextContent;
            r73 = Reflect.apply(r73, r15, [r74]);
            r70.s = r73;
            r70 = Reflect.apply(r72, r21, [r70]);
            r70 = r53;
            if (!r71) { block = 3815; continue; }
            r72 = r62.slice;
            r71 = r71.end;
            r70 = Reflect.apply(r72, r62, [r71]);
          case 3815:
            r59 = r70;
            r6 = r3;
            block = 4356; continue;
          case 3826:
            r70 = r62.slice;
            r59 = Reflect.apply(r70, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 3844:
            r70 = r62.slice;
            r59 = Reflect.apply(r70, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 3862:
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r71 = r70.decodeHtmlEntitiesText;
            r70 = r69.attrs;
            r70 = r70.alt;
            if (!(r70 == r19)) { block = 3896; continue; }
            r70 = r53;
          case 3896:
            r73 = Reflect.apply(r71, r15, [r70]);
            r70 = r66[0];
            r70 = Reflect.apply(r68, r15, [r70]);
            r71 = r70.decodeHtmlEntitiesText;
            r70 = r69.attrs;
            r70 = r70.src;
            if (!(r70 == r19)) { block = 3935; continue; }
            r70 = r53;
          case 3935:
            r72 = Reflect.apply(r71, r15, [r70]);
            if (r72) { block = 3972; continue; }
            if (!r73) { block = 4000; continue; }
            r71 = r21.push;
            r70 = {t: "text", s: null};
            r70.s = r73;
            r70 = Reflect.apply(r71, r21, [r70]);
            block = 4000; continue;
          case 3972:
            r71 = r21.push;
            r70 = {t: "img", alt: null, url: null};
            r70.alt = r73;
            r70.url = r72;
            r70 = Reflect.apply(r71, r21, [r70]);
          case 4000:
            r70 = r62.slice;
            r59 = Reflect.apply(r70, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 4018:
            r70 = r62.slice;
            r59 = Reflect.apply(r70, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 4036:
            r71 = r21.push;
            r70 = {t: "text", s: "\n"};
            r70 = Reflect.apply(r71, r21, [r70]);
            r70 = r62.slice;
            r59 = Reflect.apply(r70, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 4074:
            r69 = r69.selfClosing;
            if (r69) { block = 4138; continue; }
            r66 = r66[0];
            r66 = Reflect.apply(r68, r15, [r66]);
            r66 = r66.findHtmlClose;
            r68 = Reflect.apply(r66, r15, [r62, r65, r67]);
            r67 = r62.slice;
            if (r68) { block = 4120; continue; }
            r66 = r62.length;
            block = 4125; continue;
          case 4120:
            r66 = r68.end;
          case 4125:
            r59 = Reflect.apply(r67, r62, [r66]);
            r6 = r3;
            block = 4356; continue;
          case 4138:
            r66 = r62.slice;
            r59 = Reflect.apply(r66, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 4156:
            r13 = Reflect.apply(r64, r15, [r21, r22, r57]);
            r64 = r62.slice;
            r59 = Reflect.apply(r64, r62, [r65]);
            r6 = r3;
            block = 4356; continue;
          case 4181:
            r65 = r62.slice;
            r66 = r63.index;
            r64 = r22.length;
            r64 = r66 + r64;
            r59 = Reflect.apply(r65, r62, [r64]);
            r6 = r3;
            block = 4356; continue;
          case 4213:
            r64 = r61.e;
            r65 = r55.length;
            r61 = r62.length;
            r61 = r65 - r61;
            r64 = r64 - r61;
            r65 = r56[5];
            r61 = r62.slice;
            r61 = Reflect.apply(r61, r62, [r9, r64]);
            r13 = Reflect.apply(r65, r15, [r21, r61, r57]);
            r61 = r62.slice;
            r59 = Reflect.apply(r61, r62, [r64]);
            r6 = r5;
            block = 4356; continue;
          case 4274:
            r64 = r56[5];
            r61 = r62.slice;
            r65 = r63.index;
            r5 = r65 - r2;
            r61 = Reflect.apply(r61, r62, [r9, r5]);
            r13 = Reflect.apply(r64, r15, [r21, r61, r57]);
            r64 = r21.push;
            r61 = {t: "text", s: null};
            r61.s = r22;
            r61 = Reflect.apply(r64, r21, [r61]);
            r61 = r62.slice;
            r63 = r63.index;
            r22 = r22.length;
            r22 = r63 + r22;
            r59 = Reflect.apply(r61, r62, [r22]);
            r6 = r10;
          case 4356:
            r22 = r59.length;
            r11 = r6;
            r23 = r59;
            r24 = r60;
            if (r22 > r9) { block = 366; continue; }
          case 4377:
            return r21;
        }
      }
    }, env);
  }

  // F9633 · parseListItems
  function make9633(env) {
    return H.capture(function parseListItems(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r25 = env;
            r24 = arg1;
            r10 = arg2;
            r23 = arg3;
            r14 = [];
            r11 = r24.length;
            r7 = r10 < r11;
            r8 = true;
            r22 = "";
            r4 = void 0;
            r21 = "\n";
            r20 = globalThis;
            r1 = 1;
            r19 = "x";
            r2 = 10;
            r18 = r10;
            r17 = r22;
            r16 = void 0;
            r15 = true;
            r11 = r18;
            r12 = void 0;
            r13 = true;
            if (!r7) { block = 1202; continue; }
          case 72:
            r27 = r24[r18];
            r26 = new RegExp("^(\\s*)([-*+]|\\d+[.)])(\\s+)(.*)$", "");
            r10 = r26.exec;
            r30 = Reflect.apply(r10, r26, [r27]);
            r10 = r18;
            r7 = r8;
            r28 = r17;
            r31 = r16;
            r27 = r15;
            r26 = null;
            if (!r30) { block = 203; continue; }
            r29 = {indent: null, marker: null, content: null, ordered: null};
            r32 = r30[1];
            r32 = r32.length;
            r29.indent = r32;
            r32 = r30[2];
            r29.marker = r32;
            r33 = r30[4];
            r32 = r33.trim;
            r32 = Reflect.apply(r32, r33, []);
            r29.content = r32;
            r33 = new RegExp("^\\d", "");
            r32 = r33.test;
            r30 = r30[2];
            r30 = Reflect.apply(r32, r33, [r30]);
            r29.ordered = r30;
            r26 = r29;
          case 203:
            r11 = r10;
            r12 = r31;
            r13 = r27;
            if (!r26) { block = 1202; continue; }
            r29 = r26.indent;
            r11 = r10;
            r12 = r31;
            r13 = r27;
            if (!(r29 === r23)) { block = 1202; continue; }
            if (r7) { block = 357; continue; }
            r29 = r26.marker;
            r32 = new RegExp("^\\d", "");
            r30 = r32.test;
            r30 = Reflect.apply(r30, r32, [r29]);
            r33 = new RegExp("^\\d", "");
            r32 = r33.test;
            r32 = Reflect.apply(r32, r33, [r28]);
            r3 = false;
            if (!(r30 === r32)) { block = 342; continue; }
            if (r30) { block = 312; continue; }
            r3 = r29 === r28;
            block = 342; continue;
          case 312:
            r30 = r29.length;
            r0 = r30 - r1;
            r30 = r29[r0];
            r29 = r28.length;
            r0 = r29 - r1;
            r29 = r28[r0];
            r3 = r30 === r29;
          case 342:
            r11 = r10;
            r12 = r31;
            r13 = r27;
            if (!r3) { block = 1202; continue; }
          case 357:
            r29 = r28;
            r28 = r31;
            if (!r7) { block = 410; continue; }
            r30 = r26.ordered;
            r32 = r26.marker;
            if (!r30) { block = 399; continue; }
            r34 = H.globalValue("Number");
            r33 = r34.parseInt;
            r31 = Reflect.apply(r33, r34, [r32, r2]);
          case 399:
            r28 = r31;
            r7 = false;
            r29 = r32;
            r27 = r30;
          case 410:
            r32 = r26.content;
            r30 = new RegExp("^\\[([ xX])\\]\\s+", "");
            r26 = r30.exec;
            r30 = Reflect.apply(r26, r30, [r32]);
            r3 = void 0;
            r26 = r32;
            if (!r30) { block = 483; continue; }
            r33 = r30[1];
            r31 = r33.toLowerCase;
            r31 = Reflect.apply(r31, r33, []);
            r3 = r31 === r19;
            r31 = r32.slice;
            r30 = r30[0];
            r30 = r30.length;
            r26 = Reflect.apply(r31, r32, [r30]);
          case 483:
            r30 = {text: null};
            r30.text = r26;
            if (r3 === r4) { block = 503; continue; }
            r30.checked = r3;
          case 503:
            r26 = r14.push;
            r26 = Reflect.apply(r26, r14, [r30]);
            r26 = r10 + r1;
            r35 = [];
            r10 = r24.length;
            r3 = r26 < r10;
            r40 = r22;
            r39 = void 0;
            r38 = void 0;
            r37 = void 0;
            r36 = void 0;
            r34 = r26;
            r10 = void 0;
            r31 = void 0;
            r32 = void 0;
            r26 = r34;
            if (!r3) { block = 1074; continue; }
          case 559:
            r42 = r24[r34];
            r41 = new RegExp("^(\\s*)([-*+]|\\d+[.)])(\\s+)(.*)$", "");
            r33 = r41.exec;
            r41 = Reflect.apply(r33, r41, [r42]);
            r56 = r40;
            r55 = r39;
            r54 = r38;
            r53 = r37;
            r58 = r36;
            r48 = r34;
            r51 = null;
            if (!r41) { block = 693; continue; }
            r33 = {indent: null, marker: null, content: null, ordered: null};
            r42 = r41[1];
            r42 = r42.length;
            r33.indent = r42;
            r42 = r41[2];
            r33.marker = r42;
            r43 = r41[4];
            r42 = r43.trim;
            r42 = Reflect.apply(r42, r43, []);
            r33.content = r42;
            r43 = new RegExp("^\\d", "");
            r42 = r43.test;
            r41 = r41[2];
            r41 = Reflect.apply(r42, r43, [r41]);
            r33.ordered = r41;
            r51 = r33;
          case 693:
            if (!r51) { block = 706; continue; }
            r33 = r51.indent;
            if (r33 > r23) { block = 802; continue; }
          case 706:
            r10 = r54;
            r31 = r53;
            r32 = r58;
            r26 = r48;
            if (r51) { block = 1074; continue; }
            r41 = r24[r48];
            r33 = r41.trim;
            r33 = Reflect.apply(r33, r41, []);
            r10 = r54;
            r31 = r53;
            r32 = r58;
            r26 = r48;
            if (!r33) { block = 1074; continue; }
            r41 = r35.push;
            r42 = r24[r48];
            r33 = r42.trim;
            r33 = Reflect.apply(r33, r42, []);
            r33 = Reflect.apply(r41, r35, [r33]);
            r41 = r48 + r1;
            r46 = r56;
            r45 = r55;
            r44 = r54;
            r43 = r53;
            r42 = r58;
            block = 1032; continue;
          case 802:
            if (!r58) { block = 935; continue; }
            r33 = r51.indent;
            if (!(r33 === r55)) { block = 935; continue; }
            r33 = r51.marker;
            r49 = new RegExp("^\\d", "");
            r47 = r49.test;
            r47 = Reflect.apply(r47, r49, [r33]);
            r50 = new RegExp("^\\d", "");
            r49 = r50.test;
            r49 = Reflect.apply(r49, r50, [r56]);
            r3 = false;
            if (!(r47 === r49)) { block = 917; continue; }
            if (r47) { block = 887; continue; }
            r3 = r33 === r56;
            block = 917; continue;
          case 887:
            r47 = r33.length;
            r0 = r47 - r1;
            r47 = r33[r0];
            r33 = r56.length;
            r0 = r33 - r1;
            r33 = r56[r0];
            r3 = r47 === r33;
          case 917:
            r10 = r54;
            r31 = r53;
            r32 = r58;
            r26 = r48;
            if (!r3) { block = 1074; continue; }
          case 935:
            r47 = r25[7];
            r33 = r51.indent;
            r33 = Reflect.apply(r47, r4, [r24, r48, r33]);
            if (r58) { block = 985; continue; }
            r47 = r33.items;
            r48 = r33.ordered;
            r49 = r33.start;
            r50 = r51.indent;
            r51 = r51.marker;
            block = 1012; continue;
          case 985:
            r57 = r58.concat;
            r52 = r33.items;
            r47 = Reflect.apply(r57, r58, [r52]);
            r51 = r56;
            r50 = r55;
            r49 = r54;
            r48 = r53;
          case 1012:
            r41 = r33.next;
            r46 = r51;
            r45 = r50;
            r44 = r49;
            r43 = r48;
            r42 = r47;
          case 1032:
            r33 = r24.length;
            r40 = r46;
            r39 = r45;
            r38 = r44;
            r37 = r43;
            r36 = r42;
            r34 = r41;
            r10 = r38;
            r31 = r37;
            r32 = r36;
            r26 = r34;
            if (r26 < r33) { block = 559; continue; }
          case 1074:
            r33 = r35.length;
            if (!r33) { block = 1141; continue; }
            r33 = r30.text;
            if (r33) { block = 1102; continue; }
            r33 = r35.join;
            r33 = Reflect.apply(r33, r35, [r21]);
            block = 1135; continue;
          case 1102:
            r36 = r30.text;
            r34 = r35.join;
            r35 = Reflect.apply(r34, r35, [r21]);
            r34 = H.globalValue("HermesInternal");
            r34 = r34.concat;
            r33 = Reflect.apply(r34, r22, [r36, r21, r35]);
          case 1135:
            r30.text = r33;
          case 1141:
            if (!r32) { block = 1166; continue; }
            r30.children = r32;
            r30.childOrdered = r31;
            if (r10 === r4) { block = 1166; continue; }
            r30.childStart = r10;
          case 1166:
            r10 = r24.length;
            r18 = r26;
            r8 = r7;
            r17 = r29;
            r16 = r28;
            r15 = r27;
            r12 = r16;
            r13 = r15;
            r11 = r18;
            if (r11 < r10) { block = 72; continue; }
          case 1202:
            r10 = {items: null, ordered: null, start: null, next: null};
            r10.items = r14;
            r10.ordered = r13;
            r10.start = r12;
            r10.next = r11;
            return r10;
        }
      }
    }, env);
  }

  // F9634 · tableCells
  function make9634(env) {
    return H.capture(function tableCells(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = r7.trim;
            r8 = Reflect.apply(r6, r7, []);
            r6 = r8.includes;
            r13 = "|";
            r6 = Reflect.apply(r6, r8, [r13]);
            if (r6) { block = 35; continue; }
            r5 = null;
            return r5;
          case 35:
            r6 = r8.startsWith;
            r6 = Reflect.apply(r6, r8, [r13]);
            r7 = r8;
            if (!r6) { block = 64; continue; }
            r6 = r8.slice;
            r4 = 1;
            r7 = Reflect.apply(r6, r8, [r4]);
          case 64:
            r6 = r7.endsWith;
            r6 = Reflect.apply(r6, r7, [r13]);
            r12 = r7;
            if (!r6) { block = 129; continue; }
            r6 = r7.length;
            r4 = 2;
            r4 = r6 - r4;
            r8 = r7[r4];
            r6 = "\\";
            r12 = r7;
            if (r8 === r6) { block = 129; continue; }
            r6 = r7.slice;
            r1 = -1;
            r4 = 0;
            r12 = Reflect.apply(r6, r7, [r4, r1]);
          case 129:
            r6 = [];
            r7 = r12.length;
            r1 = 0;
            r5 = r1 < r7;
            r11 = "";
            r4 = 1;
            r10 = "\\";
            r8 = r11;
            r9 = r8;
            if (!r5) { block = 258; continue; }
          case 166:
            r14 = r12[r1];
            r2 = r1;
            r7 = r8;
            if (!(r14 === r10)) { block = 192; continue; }
            r3 = r2 + r4;
            r15 = r12[r3];
            if (r15 === r13) { block = 232; continue; }
          case 192:
            if (r14 === r13) { block = 205; continue; }
            r14 = r7 + r14;
            r0 = r2;
            block = 239; continue;
          case 205:
            r16 = r6.push;
            r15 = r7.trim;
            r15 = Reflect.apply(r15, r7, []);
            r15 = Reflect.apply(r16, r6, [r15]);
            r0 = r2;
            r14 = r11;
            block = 239; continue;
          case 232:
            r14 = r7 + r13;
            r0 = r3;
          case 239:
            r1 = r0 + r4;
            r7 = r12.length;
            r8 = r14;
            r9 = r8;
            if (r1 < r7) { block = 166; continue; }
          case 258:
            r8 = r6.push;
            r7 = r9.trim;
            r7 = Reflect.apply(r7, r9, []);
            r7 = Reflect.apply(r8, r6, [r7]);
            return r6;
        }
      }
    }, env);
  }

  // F9635 · isFenceClose
  function make9635(env) {
    return H.capture(function isFenceClose(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = arg2;
      r1 = env;
      r4 = r1[10];
      r3 = r4.exec;
      r1 = r5.trim;
      r1 = Reflect.apply(r1, r5, []);
      r3 = Reflect.apply(r3, r4, [r1]);
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r3]);
      if (r1) {
        r4 = r3[1];
        r5 = r4[0];
        r4 = r2[0];
        r1 = r5 === r4;
      }
      if (r1) {
        r3 = r3[1];
        r3 = r3.length;
        r2 = r2.length;
        r1 = r3 >= r2;
      }
      return r1;
    }, env);
  }

  // F9636 · parseBlocksWithOffsets
  function make9636(env) {
    return H.capture(function parseBlocksWithOffsets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r28 = env;
            r14 = arg1;
            r13 = r14.split;
            r12 = new RegExp("\\r?\\n", "");
            r27 = Reflect.apply(r13, r14, [r12]);
            r26 = globalThis;
            r14 = H.globalValue("Array");
            r52 = r27.length;
            r13 = void 0;
            r53 = r13;
            r12 = Reflect.construct(r14, [r52]);
            r25 = H.isObject(r12) ? r12 : r13;
            r12 = r27.length;
            r2 = 0;
            r8 = r2 < r12;
            r0 = 1;
            r3 = 0;
            r13 = 0;
            if (!r8) { block = 113; continue; }
          case 79:
            r25[r3] = r13;
            r12 = r27[r3];
            r12 = r12.length;
            r12 = r12 + r0;
            r13 = r13 + r12;
            r3 = r3 + r0;
            r12 = r27.length;
            if (r3 < r12) { block = 79; continue; }
          case 113:
            r24 = H.scope(null);
            r14 = [];
            r24[0] = r14;
            r13 = [];
            r24[1] = r13;
            r12 = r27.length;
            r5 = r2 < r12;
            r23 = "\n";
            r22 = "math";
            r9 = void 0;
            r21 = "";
            r20 = "$$";
            r19 = "\\]";
            r1 = 2;
            r18 = "=";
            r17 = ">";
            r16 = "\\[";
            r3 = -1;
            r15 = 0;
            if (!r5) { block = 5191; continue; }
          case 203:
            r33 = H.scope(r24);
            r31 = r25[r15];
            r33[0] = r31;
            r12 = make31469(r33);
            r33[1] = r12;
            r29 = r27[r15];
            r12 = r29.trim;
            r37 = Reflect.apply(r12, r29, []);
            r29 = r28[9];
            r12 = r29.exec;
            r30 = Reflect.apply(r12, r29, [r37]);
            r12 = r15;
            if (r30) { block = 4865; continue; }
            r35 = r28[0];
            r34 = r28[1];
            r29 = r34[0];
            r29 = Reflect.apply(r35, r9, [r29]);
            r29 = r29.htmlBlockStart;
            r29 = Reflect.apply(r29, r9, [r37]);
            if (r29) { block = 4685; continue; }
            r29 = r37.startsWith;
            r29 = Reflect.apply(r29, r37, [r20]);
            if (!r29) { block = 738; continue; }
            r32 = new RegExp("^\\$\\$(.*)\\$\\$$", "");
            r29 = r32.exec;
            r29 = Reflect.apply(r29, r32, [r37]);
            r32 = r21;
            if (!r29) { block = 356; continue; }
            r36 = r29[1];
            r29 = r36.trim;
            r32 = Reflect.apply(r29, r36, []);
          case 356:
            if (r32) { block = 4642; continue; }
            r36 = new RegExp("^\\$\\$\\s*$", "");
            r29 = r36.test;
            r29 = Reflect.apply(r29, r36, [r37]);
            if (r29) { block = 708; continue; }
            r29 = r37.slice;
            r36 = Reflect.apply(r29, r37, [r1]);
            r29 = r36.includes;
            r29 = Reflect.apply(r29, r36, [r20]);
            if (r29) { block = 708; continue; }
            r36 = r12 + r0;
            r29 = r27.length;
            r5 = r36 < r29;
            r29 = r3;
            if (!r5) { block = 493; continue; }
          case 437:
            r39 = r27[r36];
            r38 = r39.trimEnd;
            r39 = Reflect.apply(r38, r39, []);
            r38 = r39.endsWith;
            r39 = Reflect.apply(r38, r39, [r20]);
            r38 = r36;
            r29 = r38;
            if (r39) { block = 493; continue; }
            r38 = r38 + r0;
            r39 = r27.length;
            r5 = r38 < r39;
            r36 = r38;
            r29 = r3;
            if (r5) { block = 437; continue; }
          case 493:
            if (!(r29 >= r2)) { block = 708; continue; }
            r39 = [];
            r36 = r37.slice;
            r38 = Reflect.apply(r36, r37, [r1]);
            r36 = r38.trim;
            r38 = Reflect.apply(r36, r38, []);
            if (!r38) { block = 536; continue; }
            r36 = r39.push;
            r36 = Reflect.apply(r36, r39, [r38]);
          case 536:
            r36 = r12 + r0;
            if (!(r36 < r29)) { block = 581; continue; }
          case 544:
            r40 = r27[r36];
            r38 = r40.trim;
            r41 = Reflect.apply(r38, r40, []);
            r38 = r36;
            if (!r41) { block = 573; continue; }
            r40 = r39.push;
            r40 = Reflect.apply(r40, r39, [r41]);
          case 573:
            r36 = r38 + r0;
            if (r36 < r29) { block = 544; continue; }
          case 581:
            r38 = r27[r29];
            r36 = r38.trimEnd;
            r38 = Reflect.apply(r36, r38, []);
            r36 = r38.slice;
            r40 = r38.length;
            r4 = r40 - r1;
            r38 = Reflect.apply(r36, r38, [r2, r4]);
            r36 = r38.trim;
            r38 = Reflect.apply(r36, r38, []);
            if (!r38) { block = 637; continue; }
            r36 = r39.push;
            r36 = Reflect.apply(r36, r39, [r38]);
          case 637:
            r36 = r39.length;
            if (!(r36 > r2)) { block = 699; continue; }
            r38 = {type: "math", text: null};
            r36 = r39.join;
            r39 = Reflect.apply(r36, r39, [r23]);
            r36 = r39.trim;
            r36 = Reflect.apply(r36, r39, []);
            r38.text = r36;
            r36 = r14.push;
            r36 = Reflect.apply(r36, r14, [r38]);
            r36 = r13.push;
            r36 = Reflect.apply(r36, r13, [r31]);
          case 699:
            r29 = r29 + r0;
            block = 5176; continue;
          case 708:
            r38 = new RegExp("^\\$\\$\\s*$", "");
            r36 = r38.test;
            r36 = Reflect.apply(r36, r38, [r37]);
            if (r36) { block = 4451; continue; }
          case 738:
            r36 = r37.startsWith;
            r36 = Reflect.apply(r36, r37, [r16]);
            if (r36) { block = 4172; continue; }
            r38 = r12 + r0;
            r36 = r27.length;
            if (!(r38 < r36)) { block = 1381; continue; }
            r38 = r27[r12];
            r36 = r38.trim;
            r38 = Reflect.apply(r36, r38, []);
            r5 = false;
            if (!r38) { block = 1341; continue; }
            r40 = r28[9];
            r39 = r40.test;
            r36 = r38.trim;
            r36 = Reflect.apply(r36, r38, []);
            r36 = Reflect.apply(r39, r40, [r36]);
            r5 = false;
            if (r36) { block = 1341; continue; }
            r39 = r27[r12];
            r36 = r39.trim;
            r39 = Reflect.apply(r36, r39, []);
            r36 = r39.startsWith;
            r36 = Reflect.apply(r36, r39, [r20]);
            r7 = false;
            if (!r36) { block = 1027; continue; }
            r40 = new RegExp("^\\$\\$(.*)\\$\\$$", "");
            r36 = r40.exec;
            r36 = Reflect.apply(r36, r40, [r39]);
            if (!r36) { block = 901; continue; }
            r40 = r36[1];
            r36 = r40.trim;
            r36 = Reflect.apply(r36, r40, []);
            r7 = true;
            if (r36) { block = 1027; continue; }
          case 901:
            r40 = new RegExp("^\\$\\$\\s*$", "");
            r36 = r40.test;
            r36 = Reflect.apply(r36, r40, [r39]);
            r7 = true;
            if (r36) { block = 1027; continue; }
            r36 = r39.slice;
            r39 = Reflect.apply(r36, r39, [r1]);
            r36 = r39.includes;
            r36 = Reflect.apply(r36, r39, [r20]);
            r7 = false;
            if (r36) { block = 1027; continue; }
            r36 = r12 + r0;
            r39 = r27.length;
            r10 = r36 < r39;
            r7 = false;
            if (!r10) { block = 1027; continue; }
          case 973:
            r40 = r27[r36];
            r39 = r40.trimEnd;
            r40 = Reflect.apply(r39, r40, []);
            r39 = r40.endsWith;
            r40 = Reflect.apply(r39, r40, [r20]);
            r39 = r36;
            r7 = true;
            if (r40) { block = 1027; continue; }
            r39 = r39 + r0;
            r40 = r27.length;
            r10 = r39 < r40;
            r36 = r39;
            r7 = false;
            if (r10) { block = 973; continue; }
          case 1027:
            r5 = false;
            if (r7) { block = 1341; continue; }
            r36 = r38.startsWith;
            r36 = Reflect.apply(r36, r38, [r16]);
            r5 = false;
            if (r36) { block = 1341; continue; }
            r39 = r28[11];
            r36 = r39.test;
            r36 = Reflect.apply(r36, r39, [r38]);
            r5 = false;
            if (r36) { block = 1341; continue; }
            r39 = new RegExp("^(-{3,}|\\*{3,}|_{3,})$", "");
            r36 = r39.test;
            r36 = Reflect.apply(r36, r39, [r38]);
            r5 = false;
            if (r36) { block = 1341; continue; }
            r39 = new RegExp("^#{1,6}\\s", "");
            r36 = r39.test;
            r36 = Reflect.apply(r36, r39, [r38]);
            r5 = false;
            if (r36) { block = 1341; continue; }
            r36 = r38.startsWith;
            r36 = Reflect.apply(r36, r38, [r17]);
            r5 = false;
            if (r36) { block = 1341; continue; }
            r39 = new RegExp("^(?:[-*+]|\\d+[.)])\\s", "");
            r36 = r39.test;
            r36 = Reflect.apply(r36, r39, [r38]);
            r5 = false;
            if (r36) { block = 1341; continue; }
            r40 = r28[8];
            r36 = r27[r12];
            r43 = Reflect.apply(r40, r9, [r36]);
            r36 = false;
            if (!r43) { block = 1301; continue; }
            r39 = r43.length;
            r39 = r39 > r2;
            if (!r39) { block = 1235; continue; }
            r42 = r43.every;
            r41 = make22084(r9);
            r39 = Reflect.apply(r42, r43, [r41]);
          case 1235:
            r36 = false;
            if (r39) { block = 1301; continue; }
            r39 = r12 + r0;
            r39 = r27[r39];
            r36 = false;
            if (!r39) { block = 1301; continue; }
            r43 = Reflect.apply(r40, r9, [r39]);
            r7 = !r43;
            r39 = !r7;
            if (!r39) { block = 1298; continue; }
            r40 = r43.length;
            r40 = r40 > r2;
            if (!r40) { block = 1295; continue; }
            r42 = r43.every;
            r41 = make22084(r9);
            r40 = Reflect.apply(r42, r43, [r41]);
          case 1295:
            r39 = r40;
          case 1298:
            r36 = r39;
          case 1301:
            r5 = false;
            if (r36) { block = 1341; continue; }
            r39 = r28[0];
            r36 = r28[1];
            r36 = r36[0];
            r36 = Reflect.apply(r39, r9, [r36]);
            r36 = r36.htmlBlockStart;
            r36 = Reflect.apply(r36, r9, [r38]);
            r5 = true;
            if (!r36) { block = 1341; continue; }
            r5 = false;
          case 1341:
            if (!r5) { block = 1381; continue; }
            r39 = r28[11];
            r38 = r39.exec;
            r36 = r12 + r0;
            r40 = r27[r36];
            r36 = r40.trim;
            r36 = Reflect.apply(r36, r40, []);
            r36 = Reflect.apply(r38, r39, [r36]);
            if (r36) { block = 4107; continue; }
          case 1381:
            r39 = new RegExp("^(-{3,}|\\*{3,}|_{3,})$", "");
            r38 = r39.test;
            r38 = Reflect.apply(r38, r39, [r37]);
            if (r38) { block = 4068; continue; }
            r39 = new RegExp("^(#{1,6})\\s+(.*)$", "");
            r38 = r39.exec;
            r40 = Reflect.apply(r38, r39, [r37]);
            if (r40) { block = 3940; continue; }
            r38 = r37.startsWith;
            r38 = Reflect.apply(r38, r37, [r17]);
            if (r38) { block = 3753; continue; }
            r39 = r28[8];
            r38 = r27[r12];
            r44 = Reflect.apply(r39, r9, [r38]);
            r38 = false;
            if (!r44) { block = 1569; continue; }
            r41 = r44.length;
            r41 = r41 > r2;
            if (!r41) { block = 1503; continue; }
            r43 = r44.every;
            r42 = make22084(r9);
            r41 = Reflect.apply(r43, r44, [r42]);
          case 1503:
            r38 = false;
            if (r41) { block = 1569; continue; }
            r41 = r12 + r0;
            r41 = r27[r41];
            r38 = false;
            if (!r41) { block = 1569; continue; }
            r45 = Reflect.apply(r39, r9, [r41]);
            r5 = !r45;
            r41 = !r5;
            if (!r41) { block = 1566; continue; }
            r42 = r45.length;
            r42 = r42 > r2;
            if (!r42) { block = 1563; continue; }
            r44 = r45.every;
            r43 = make22084(r9);
            r42 = Reflect.apply(r44, r45, [r43]);
          case 1563:
            r41 = r42;
          case 1566:
            r38 = r41;
          case 1569:
            if (r38) { block = 3544; continue; }
            r41 = new RegExp("^(?:[-*+]|\\d+[.)])\\s+(.*)$", "");
            r38 = r41.exec;
            r38 = Reflect.apply(r38, r41, [r37]);
            if (r38) { block = 3304; continue; }
            if (r37) { block = 1617; continue; }
            r29 = r12 + r0;
            block = 5176; continue;
          case 1617:
            r42 = [];
            r38 = r27.length;
            r41 = r12;
            if (!(r12 < r38)) { block = 2992; continue; }
            r43 = r27[r12];
            r38 = r43.trim;
            r38 = Reflect.apply(r38, r43, []);
            r41 = r12;
            if (!r38) { block = 2992; continue; }
            r43 = r27[r12];
            r38 = r43.trim;
            r45 = Reflect.apply(r38, r43, []);
            r44 = r28[9];
            r43 = r44.test;
            r38 = r45.trim;
            r38 = Reflect.apply(r38, r45, []);
            r38 = Reflect.apply(r43, r44, [r38]);
            r41 = r12;
            if (r38) { block = 2992; continue; }
            r44 = new RegExp("^(-{3,}|\\*{3,}|_{3,})$", "");
            r43 = r44.test;
            r45 = r27[r12];
            r38 = r45.trim;
            r38 = Reflect.apply(r38, r45, []);
            r38 = Reflect.apply(r43, r44, [r38]);
            r41 = r12;
            if (r38) { block = 2992; continue; }
            r43 = r27[r12];
            r38 = r43.trim;
            r43 = Reflect.apply(r38, r43, []);
            r38 = r43.startsWith;
            r38 = Reflect.apply(r38, r43, [r20]);
            r5 = false;
            if (!r38) { block = 1954; continue; }
            r44 = new RegExp("^\\$\\$(.*)\\$\\$$", "");
            r38 = r44.exec;
            r38 = Reflect.apply(r38, r44, [r43]);
            if (!r38) { block = 1828; continue; }
            r44 = r38[1];
            r38 = r44.trim;
            r38 = Reflect.apply(r38, r44, []);
            r5 = true;
            if (r38) { block = 1954; continue; }
          case 1828:
            r44 = new RegExp("^\\$\\$\\s*$", "");
            r38 = r44.test;
            r38 = Reflect.apply(r38, r44, [r43]);
            r5 = true;
            if (r38) { block = 1954; continue; }
            r38 = r43.slice;
            r43 = Reflect.apply(r38, r43, [r1]);
            r38 = r43.includes;
            r38 = Reflect.apply(r38, r43, [r20]);
            r5 = false;
            if (r38) { block = 1954; continue; }
            r38 = r12 + r0;
            r43 = r27.length;
            r7 = r38 < r43;
            r5 = false;
            if (!r7) { block = 1954; continue; }
          case 1900:
            r44 = r27[r38];
            r43 = r44.trimEnd;
            r44 = Reflect.apply(r43, r44, []);
            r43 = r44.endsWith;
            r44 = Reflect.apply(r43, r44, [r20]);
            r43 = r38;
            r5 = true;
            if (r44) { block = 1954; continue; }
            r43 = r43 + r0;
            r44 = r27.length;
            r7 = r43 < r44;
            r38 = r43;
            r5 = false;
            if (r7) { block = 1900; continue; }
          case 1954:
            r41 = r12;
            if (r5) { block = 2992; continue; }
            r43 = r27[r12];
            r38 = r43.trim;
            r43 = Reflect.apply(r38, r43, []);
            r38 = r43.startsWith;
            r38 = Reflect.apply(r38, r43, [r16]);
            r41 = r12;
            if (r38) { block = 2992; continue; }
            r44 = new RegExp("^#{1,6}\\s", "");
            r43 = r44.test;
            r45 = r27[r12];
            r38 = r45.trim;
            r38 = Reflect.apply(r38, r45, []);
            r38 = Reflect.apply(r43, r44, [r38]);
            r41 = r12;
            if (r38) { block = 2992; continue; }
            r43 = r27[r12];
            r38 = r43.trim;
            r43 = Reflect.apply(r38, r43, []);
            r38 = r43.startsWith;
            r38 = Reflect.apply(r38, r43, [r17]);
            r41 = r12;
            if (r38) { block = 2992; continue; }
            r44 = new RegExp("^(?:[-*+]|\\d+[.)])\\s", "");
            r43 = r44.test;
            r45 = r27[r12];
            r38 = r45.trim;
            r38 = Reflect.apply(r38, r45, []);
            r38 = Reflect.apply(r43, r44, [r38]);
            r41 = r12;
            if (r38) { block = 2992; continue; }
            r43 = r28[0];
            r38 = r28[1];
            r38 = r38[0];
            r38 = Reflect.apply(r43, r9, [r38]);
            r43 = r38.htmlBlockStart;
            r44 = r27[r12];
            r38 = r44.trim;
            r38 = Reflect.apply(r38, r44, []);
            r38 = Reflect.apply(r43, r9, [r38]);
            r41 = r12;
            if (r38) { block = 2992; continue; }
            r44 = r28[8];
            r38 = r27[r12];
            r47 = Reflect.apply(r44, r9, [r38]);
            r38 = false;
            if (!r47) { block = 2281; continue; }
            r43 = r47.length;
            r43 = r43 > r2;
            if (!r43) { block = 2215; continue; }
            r46 = r47.every;
            r45 = make22084(r9);
            r43 = Reflect.apply(r46, r47, [r45]);
          case 2215:
            r38 = false;
            if (r43) { block = 2281; continue; }
            r43 = r12 + r0;
            r43 = r27[r43];
            r38 = false;
            if (!r43) { block = 2281; continue; }
            r47 = Reflect.apply(r44, r9, [r43]);
            r5 = !r47;
            r43 = !r5;
            if (!r43) { block = 2278; continue; }
            r44 = r47.length;
            r44 = r44 > r2;
            if (!r44) { block = 2275; continue; }
            r46 = r47.every;
            r45 = make22084(r9);
            r44 = Reflect.apply(r46, r47, [r45]);
          case 2275:
            r43 = r44;
          case 2278:
            r38 = r43;
          case 2281:
            r43 = r12;
            r41 = r43;
            if (r38) { block = 2992; continue; }
          case 2293:
            r44 = r42.push;
            r45 = r27[r43];
            r38 = r45.trim;
            r38 = Reflect.apply(r38, r45, []);
            r38 = Reflect.apply(r44, r42, [r38]);
            r44 = r43 + r0;
            r38 = r27.length;
            r41 = r44;
            if (!(r44 < r38)) { block = 2992; continue; }
            r45 = r27[r44];
            r38 = r45.trim;
            r38 = Reflect.apply(r38, r45, []);
            r41 = r44;
            if (!r38) { block = 2992; continue; }
            r45 = r27[r44];
            r38 = r45.trim;
            r47 = Reflect.apply(r38, r45, []);
            r46 = r28[9];
            r45 = r46.test;
            r38 = r47.trim;
            r38 = Reflect.apply(r38, r47, []);
            r38 = Reflect.apply(r45, r46, [r38]);
            r41 = r44;
            if (r38) { block = 2992; continue; }
            r46 = new RegExp("^(-{3,}|\\*{3,}|_{3,})$", "");
            r45 = r46.test;
            r47 = r27[r44];
            r38 = r47.trim;
            r38 = Reflect.apply(r38, r47, []);
            r38 = Reflect.apply(r45, r46, [r38]);
            r41 = r44;
            if (r38) { block = 2992; continue; }
            r45 = r27[r44];
            r38 = r45.trim;
            r45 = Reflect.apply(r38, r45, []);
            r38 = r45.startsWith;
            r38 = Reflect.apply(r38, r45, [r20]);
            r5 = false;
            if (!r38) { block = 2653; continue; }
            r46 = new RegExp("^\\$\\$(.*)\\$\\$$", "");
            r38 = r46.exec;
            r38 = Reflect.apply(r38, r46, [r45]);
            if (!r38) { block = 2527; continue; }
            r46 = r38[1];
            r38 = r46.trim;
            r38 = Reflect.apply(r38, r46, []);
            r5 = true;
            if (r38) { block = 2653; continue; }
          case 2527:
            r46 = new RegExp("^\\$\\$\\s*$", "");
            r38 = r46.test;
            r38 = Reflect.apply(r38, r46, [r45]);
            r5 = true;
            if (r38) { block = 2653; continue; }
            r38 = r45.slice;
            r45 = Reflect.apply(r38, r45, [r1]);
            r38 = r45.includes;
            r38 = Reflect.apply(r38, r45, [r20]);
            r5 = false;
            if (r38) { block = 2653; continue; }
            r38 = r44 + r0;
            r45 = r27.length;
            r7 = r38 < r45;
            r5 = false;
            if (!r7) { block = 2653; continue; }
          case 2599:
            r46 = r27[r38];
            r45 = r46.trimEnd;
            r46 = Reflect.apply(r45, r46, []);
            r45 = r46.endsWith;
            r46 = Reflect.apply(r45, r46, [r20]);
            r45 = r38;
            r5 = true;
            if (r46) { block = 2653; continue; }
            r45 = r45 + r0;
            r46 = r27.length;
            r7 = r45 < r46;
            r38 = r45;
            r5 = false;
            if (r7) { block = 2599; continue; }
          case 2653:
            r41 = r44;
            if (r5) { block = 2992; continue; }
            r45 = r27[r44];
            r38 = r45.trim;
            r45 = Reflect.apply(r38, r45, []);
            r38 = r45.startsWith;
            r38 = Reflect.apply(r38, r45, [r16]);
            r41 = r44;
            if (r38) { block = 2992; continue; }
            r46 = new RegExp("^#{1,6}\\s", "");
            r45 = r46.test;
            r47 = r27[r44];
            r38 = r47.trim;
            r38 = Reflect.apply(r38, r47, []);
            r38 = Reflect.apply(r45, r46, [r38]);
            r41 = r44;
            if (r38) { block = 2992; continue; }
            r45 = r27[r44];
            r38 = r45.trim;
            r45 = Reflect.apply(r38, r45, []);
            r38 = r45.startsWith;
            r38 = Reflect.apply(r38, r45, [r17]);
            r41 = r44;
            if (r38) { block = 2992; continue; }
            r46 = new RegExp("^(?:[-*+]|\\d+[.)])\\s", "");
            r45 = r46.test;
            r47 = r27[r44];
            r38 = r47.trim;
            r38 = Reflect.apply(r38, r47, []);
            r38 = Reflect.apply(r45, r46, [r38]);
            r41 = r44;
            if (r38) { block = 2992; continue; }
            r45 = r28[0];
            r38 = r28[1];
            r38 = r38[0];
            r38 = Reflect.apply(r45, r9, [r38]);
            r45 = r38.htmlBlockStart;
            r46 = r27[r44];
            r38 = r46.trim;
            r38 = Reflect.apply(r38, r46, []);
            r38 = Reflect.apply(r45, r9, [r38]);
            r41 = r44;
            if (r38) { block = 2992; continue; }
            r46 = r28[8];
            r38 = r27[r44];
            r49 = Reflect.apply(r46, r9, [r38]);
            r38 = false;
            if (!r49) { block = 2980; continue; }
            r45 = r49.length;
            r45 = r45 > r2;
            if (!r45) { block = 2914; continue; }
            r48 = r49.every;
            r47 = make22084(r9);
            r45 = Reflect.apply(r48, r49, [r47]);
          case 2914:
            r38 = false;
            if (r45) { block = 2980; continue; }
            r45 = r44 + r0;
            r45 = r27[r45];
            r38 = false;
            if (!r45) { block = 2980; continue; }
            r49 = Reflect.apply(r46, r9, [r45]);
            r5 = !r49;
            r45 = !r5;
            if (!r45) { block = 2977; continue; }
            r46 = r49.length;
            r46 = r46 > r2;
            if (!r46) { block = 2974; continue; }
            r48 = r49.every;
            r47 = make22084(r9);
            r46 = Reflect.apply(r48, r49, [r47]);
          case 2974:
            r45 = r46;
          case 2977:
            r38 = r45;
          case 2980:
            r43 = r44;
            r41 = r43;
            if (!r38) { block = 2293; continue; }
          case 2992:
            r38 = r42.length;
            if (!r38) { block = 3285; continue; }
            r38 = r42.join;
            r42 = Reflect.apply(r38, r42, [r23]);
            r43 = [];
          case 3017:
            r38 = r42.indexOf;
            r38 = Reflect.apply(r38, r42, [r16]);
            r45 = r42;
            if (r38 < r2) { block = 3225; continue; }
            r44 = r45.slice;
            r46 = Reflect.apply(r44, r45, [r2, r38]);
            r44 = r46.trim;
            r47 = Reflect.apply(r44, r46, []);
            if (!r47) { block = 3084; continue; }
            r46 = r43.push;
            r44 = {type: "para", text: null};
            r44.text = r47;
            r44 = Reflect.apply(r46, r43, [r44]);
          case 3084:
            r46 = r45.indexOf;
            r44 = r38 + r1;
            r44 = Reflect.apply(r46, r45, [r19, r44]);
            if (r44 < r2) { block = 3173; continue; }
            r47 = r45.slice;
            r46 = r38 + r1;
            r47 = Reflect.apply(r47, r45, [r46, r44]);
            r46 = r47.trim;
            r48 = Reflect.apply(r46, r47, []);
            if (!r48) { block = 3154; continue; }
            r47 = r43.push;
            r46 = {type: "math", text: null};
            r46.text = r48;
            r46 = Reflect.apply(r47, r43, [r46]);
          case 3154:
            r46 = r45.slice;
            r44 = r44 + r1;
            r42 = Reflect.apply(r46, r45, [r44]);
            block = 3017; continue;
          case 3173:
            r42 = r45.slice;
            r38 = r38 + r1;
            r42 = Reflect.apply(r42, r45, [r38]);
            r38 = r42.trim;
            r44 = Reflect.apply(r38, r42, []);
            if (!r44) { block = 3270; continue; }
            r42 = r43.push;
            r38 = {type: "math", text: null};
            r38.text = r44;
            r38 = Reflect.apply(r42, r43, [r38]);
            block = 3270; continue;
          case 3225:
            r38 = r45.trim;
            r38 = Reflect.apply(r38, r45, []);
            if (!r38) { block = 3270; continue; }
            r42 = r43.push;
            r38 = {type: "para", text: null};
            r44 = r45.trim;
            r44 = Reflect.apply(r44, r45, []);
            r38.text = r44;
            r38 = Reflect.apply(r42, r43, [r38]);
          case 3270:
            r42 = r43.forEach;
            r38 = make31472(r33);
            r38 = Reflect.apply(r42, r43, [r38]);
          case 3285:
            r38 = r41;
            if (!(r38 === r12)) { block = 3296; continue; }
            r38 = r41 + r0;
          case 3296:
            r29 = r38;
            block = 5176; continue;
          case 3304:
            r42 = r27[r12];
            r41 = new RegExp("^(\\s*)([-*+]|\\d+[.)])(\\s+)(.*)$", "");
            r38 = r41.exec;
            r42 = Reflect.apply(r38, r41, [r42]);
            r38 = null;
            if (!r42) { block = 3420; continue; }
            r41 = {indent: null, marker: null, content: null, ordered: null};
            r43 = r42[1];
            r43 = r43.length;
            r41.indent = r43;
            r43 = r42[2];
            r41.marker = r43;
            r44 = r42[4];
            r43 = r44.trim;
            r43 = Reflect.apply(r43, r44, []);
            r41.content = r43;
            r44 = new RegExp("^\\d", "");
            r43 = r44.test;
            r42 = r42[2];
            r42 = Reflect.apply(r43, r44, [r42]);
            r41.ordered = r42;
            r38 = r41;
          case 3420:
            r41 = 0;
            if (!r38) { block = 3431; continue; }
            r41 = r38.indent;
          case 3431:
            r38 = r28[7];
            r38 = Reflect.apply(r38, r9, [r27, r12, r41]);
            r42 = {type: "list", text: "", ordered: null};
            r41 = r38.ordered;
            r42.ordered = r41;
            r41 = r38.start;
            if (!(r41 === r9)) { block = 3475; continue; }
            r41 = {};
            block = 3493; continue;
          case 3475:
            r43 = {start: null};
            r44 = r38.start;
            r43.start = r44;
            r41 = r43;
          case 3493:
            r52 = r42;
            r51 = r41;
            r41 = H.spread(r52, r51);
            r41 = r38.items;
            H.own(r42, "items", r41);
            r41 = r14.push;
            r41 = Reflect.apply(r41, r14, [r42]);
            r41 = r13.push;
            r41 = Reflect.apply(r41, r13, [r31]);
            r29 = r38.next;
            block = 5176; continue;
          case 3544:
            r38 = r27[r12];
            r43 = Reflect.apply(r39, r9, [r38]);
            r38 = r12 + r0;
            r38 = r27[r38];
            r41 = Reflect.apply(r39, r9, [r38]);
            r39 = r41.map;
            r38 = make31471(r9);
            r42 = Reflect.apply(r39, r41, [r38]);
            r39 = [];
            r44 = r12 + r1;
            r41 = r27.length;
            r38 = r44;
            if (!(r38 < r41)) { block = 3703; continue; }
          case 3601:
            r45 = r28[8];
            r41 = r27[r44];
            r47 = Reflect.apply(r45, r9, [r41]);
            r41 = r44;
            r38 = r41;
            if (!r47) { block = 3703; continue; }
            r46 = r47.slice;
            r45 = r43.length;
            r46 = Reflect.apply(r46, r47, [r2, r45]);
            r47 = r46.length;
            r45 = r43.length;
            if (!(r47 < r45)) { block = 3677; continue; }
          case 3653:
            r45 = r46.push;
            r45 = Reflect.apply(r45, r46, [r21]);
            r47 = r46.length;
            r45 = r43.length;
            if (r47 < r45) { block = 3653; continue; }
          case 3677:
            r45 = r39.push;
            r45 = Reflect.apply(r45, r39, [r46]);
            r44 = r41 + r0;
            r41 = r27.length;
            r38 = r44;
            if (r38 < r41) { block = 3601; continue; }
          case 3703:
            r41 = {type: "table", text: "", header: null, align: null, rows: null};
            r41.header = r43;
            r41.align = r42;
            r41.rows = r39;
            r39 = r14.push;
            r39 = Reflect.apply(r39, r14, [r41]);
            r39 = r13.push;
            r39 = Reflect.apply(r39, r13, [r31]);
            r29 = r38;
            block = 5176; continue;
          case 3753:
            r42 = [];
            r39 = r27.length;
            r38 = r12;
            if (!(r12 < r39)) { block = 3888; continue; }
            r41 = r27[r12];
            r39 = r41.trim;
            r41 = Reflect.apply(r39, r41, []);
            r39 = r41.startsWith;
            r39 = Reflect.apply(r39, r41, [r17]);
            r41 = r12;
            r38 = r41;
            if (!r39) { block = 3888; continue; }
          case 3801:
            r43 = r42.push;
            r45 = r27[r41];
            r44 = r45.replace;
            r39 = new RegExp("^\\s*>\\s?", "");
            r39 = Reflect.apply(r44, r45, [r39, r21]);
            r39 = Reflect.apply(r43, r42, [r39]);
            r43 = r41 + r0;
            r39 = r27.length;
            r38 = r43;
            if (!(r43 < r39)) { block = 3888; continue; }
            r44 = r27[r43];
            r39 = r44.trim;
            r44 = Reflect.apply(r39, r44, []);
            r39 = r44.startsWith;
            r39 = Reflect.apply(r39, r44, [r17]);
            r41 = r43;
            r38 = r41;
            if (r39) { block = 3801; continue; }
          case 3888:
            r41 = {type: "quote", text: null};
            r39 = r42.join;
            r39 = Reflect.apply(r39, r42, [r23]);
            r41.text = r39;
            r39 = r14.push;
            r39 = Reflect.apply(r39, r14, [r41]);
            r39 = r13.push;
            r39 = Reflect.apply(r39, r13, [r31]);
            r29 = r38;
            block = 5176; continue;
          case 3940:
            r41 = new RegExp("^#+$", "");
            r39 = r41.test;
            r42 = r40[2];
            r38 = r42.trim;
            r38 = Reflect.apply(r38, r42, []);
            r39 = Reflect.apply(r39, r41, [r38]);
            r38 = r21;
            if (r39) { block = 4012; continue; }
            r42 = r40[2];
            r41 = r42.replace;
            r39 = new RegExp("\\s+#+\\s*$", "");
            r38 = Reflect.apply(r41, r42, [r39, r21]);
          case 4012:
            r39 = {type: "heading", level: null, text: null};
            r40 = r40[1];
            r40 = r40.length;
            r39.level = r40;
            r39.text = r38;
            r38 = r14.push;
            r38 = Reflect.apply(r38, r14, [r39]);
            r38 = r13.push;
            r38 = Reflect.apply(r38, r13, [r31]);
            r29 = r12 + r0;
            block = 5176; continue;
          case 4068:
            r39 = r14.push;
            r38 = {type: "hr", text: ""};
            r38 = Reflect.apply(r39, r14, [r38]);
            r38 = r13.push;
            r38 = Reflect.apply(r38, r13, [r31]);
            r29 = r12 + r0;
            block = 5176; continue;
          case 4107:
            r36 = r36[1];
            r36 = r36[0];
            r4 = r1;
            if (!(r36 === r18)) { block = 4125; continue; }
            r4 = r0;
          case 4125:
            r38 = {type: "heading", level: null, text: null};
            r38.level = r4;
            r38.text = r37;
            r36 = r14.push;
            r36 = Reflect.apply(r36, r14, [r38]);
            r36 = r13.push;
            r36 = Reflect.apply(r36, r13, [r31]);
            r29 = r12 + r1;
            block = 5176; continue;
          case 4172:
            r36 = r37.slice;
            r41 = Reflect.apply(r36, r37, [r1]);
            r38 = new RegExp("^(.*?)\\\\\\]\\s*$", "");
            r36 = r38.exec;
            r38 = Reflect.apply(r36, r38, [r41]);
            r40 = [];
            if (r38) { block = 4363; continue; }
            r36 = r41.trim;
            r36 = Reflect.apply(r36, r41, []);
            if (!r36) { block = 4247; continue; }
            r39 = r40.push;
            r36 = r41.trim;
            r36 = Reflect.apply(r36, r41, []);
            r36 = Reflect.apply(r39, r40, [r36]);
          case 4247:
            r44 = r12 + r0;
            r39 = r27.length;
            r36 = r44;
            if (!(r36 < r39)) { block = 4390; continue; }
          case 4266:
            r41 = r27[r44];
            r39 = r41.trim;
            r43 = Reflect.apply(r39, r41, []);
            r39 = r43.indexOf;
            r42 = Reflect.apply(r39, r43, [r19]);
            r39 = r44;
            if (r42 >= r2) { block = 4324; continue; }
            r41 = r40.push;
            r41 = Reflect.apply(r41, r40, [r43]);
            r44 = r39 + r0;
            r41 = r27.length;
            r36 = r44;
            if (r36 < r41) { block = 4266; continue; }
            block = 4390; continue;
          case 4324:
            r41 = r43.slice;
            r42 = Reflect.apply(r41, r43, [r2, r42]);
            r41 = r42.trim;
            r42 = Reflect.apply(r41, r42, []);
            if (!r42) { block = 4357; continue; }
            r41 = r40.push;
            r41 = Reflect.apply(r41, r40, [r42]);
          case 4357:
            r36 = r39 + r0;
            block = 4390; continue;
          case 4363:
            r39 = r40.push;
            r41 = r38[1];
            r38 = r41.trim;
            r38 = Reflect.apply(r38, r41, []);
            r38 = Reflect.apply(r39, r40, [r38]);
            r36 = r12 + r0;
          case 4390:
            r39 = {type: "math", text: null};
            r38 = r40.join;
            r40 = Reflect.apply(r38, r40, [r23]);
            r38 = r40.trim;
            r38 = Reflect.apply(r38, r40, []);
            r39.text = r38;
            r38 = r14.push;
            r38 = Reflect.apply(r38, r14, [r39]);
            r38 = r13.push;
            r38 = Reflect.apply(r38, r13, [r31]);
            r29 = r36;
            block = 5176; continue;
          case 4451:
            r40 = [];
            r41 = r12 + r0;
            r36 = r27.length;
            r38 = r41;
            if (!(r41 < r36)) { block = 4565; continue; }
            r39 = r27[r41];
            r36 = r39.trim;
            r39 = Reflect.apply(r36, r39, []);
            r36 = r39.startsWith;
            r36 = Reflect.apply(r36, r39, [r20]);
            r39 = r41;
            r38 = r39;
            if (r36) { block = 4565; continue; }
          case 4503:
            r41 = r40.push;
            r36 = r27[r39];
            r36 = Reflect.apply(r41, r40, [r36]);
            r41 = r39 + r0;
            r36 = r27.length;
            r38 = r41;
            if (!(r41 < r36)) { block = 4565; continue; }
            r42 = r27[r41];
            r36 = r42.trim;
            r42 = Reflect.apply(r36, r42, []);
            r36 = r42.startsWith;
            r36 = Reflect.apply(r36, r42, [r20]);
            r39 = r41;
            r38 = r39;
            if (!r36) { block = 4503; continue; }
          case 4565:
            r39 = r27.length;
            r36 = r38;
            if (!(r36 < r39)) { block = 4581; continue; }
            r36 = r38 + r0;
          case 4581:
            r39 = {type: "math", text: null};
            r38 = r40.join;
            r40 = Reflect.apply(r38, r40, [r23]);
            r38 = r40.trim;
            r38 = Reflect.apply(r38, r40, []);
            r39.text = r38;
            r38 = r14.push;
            r38 = Reflect.apply(r38, r14, [r39]);
            r38 = r13.push;
            r38 = Reflect.apply(r38, r13, [r31]);
            r29 = r36;
            block = 5176; continue;
          case 4642:
            r36 = {type: "math", text: null};
            r36.text = r32;
            r32 = r14.push;
            r32 = Reflect.apply(r32, r14, [r36]);
            r32 = r13.push;
            r32 = Reflect.apply(r32, r13, [r31]);
            r29 = r12 + r0;
            block = 5176; continue;
          case 4685:
            r36 = new RegExp("^<(!doctype\\b|html\\b)", "i");
            r32 = r36.test;
            r32 = Reflect.apply(r32, r36, [r37]);
            if (r32) { block = 4735; continue; }
            r32 = r34[0];
            r32 = Reflect.apply(r35, r9, [r32]);
            r32 = r32.consumeHtmlBlock;
            r32 = Reflect.apply(r32, r9, [r27, r12]);
            block = 4777; continue;
          case 4735:
            r36 = {end: null, text: null};
            r37 = r27.length;
            r36.end = r37;
            r37 = r27.slice;
            r38 = Reflect.apply(r37, r27, [r12]);
            r37 = r38.join;
            r37 = Reflect.apply(r37, r38, [r23]);
            r36.text = r37;
            r32 = r36;
          case 4777:
            r37 = r32.text;
            r36 = r37.trim;
            r36 = Reflect.apply(r36, r37, []);
            if (!r36) { block = 4834; continue; }
            r34 = r34[0];
            r34 = Reflect.apply(r35, r9, [r34]);
            r35 = r34.parseHtmlBlocks;
            r34 = r32.text;
            r35 = Reflect.apply(r35, r9, [r34]);
            r34 = r35.forEach;
            r33 = make31470(r33);
            r33 = Reflect.apply(r34, r35, [r33]);
          case 4834:
            r35 = H.globalValue("Math");
            r34 = r35.max;
            r33 = r32.end;
            r32 = r12 + r0;
            r29 = Reflect.apply(r34, r35, [r33, r32]);
            block = 5176; continue;
          case 4865:
            r35 = r30[1];
            r32 = r30[2];
            if (r32) { block = 4879; continue; }
            r32 = r21;
          case 4879:
            r30 = r32.trim;
            r33 = Reflect.apply(r30, r32, []);
            r32 = r33.split;
            r30 = new RegExp("\\s+", "");
            r30 = Reflect.apply(r32, r33, [r30]);
            r30 = r30[0];
            if (r30) { block = 4922; continue; }
            r30 = r21;
          case 4922:
            r33 = [];
            r34 = r12 + r0;
            r32 = r27.length;
            r12 = r34;
            if (!(r12 < r32)) { block = 5059; continue; }
          case 4942:
            r38 = r27[r34];
            r37 = r28[10];
            r36 = r37.exec;
            r32 = r38.trim;
            r32 = Reflect.apply(r32, r38, []);
            r37 = Reflect.apply(r36, r37, [r32]);
            r32 = H.globalValue("Boolean");
            r36 = Reflect.apply(r32, r9, [r37]);
            r32 = r34;
            if (!r36) { block = 5002; continue; }
            r38 = r37[1];
            r39 = r38[0];
            r38 = r35[0];
            r36 = r39 === r38;
          case 5002:
            if (!r36) { block = 5023; continue; }
            r37 = r37[1];
            r38 = r37.length;
            r37 = r35.length;
            r36 = r38 >= r37;
          case 5023:
            r12 = r32;
            if (r36) { block = 5059; continue; }
            r37 = r33.push;
            r36 = r27[r32];
            r36 = Reflect.apply(r37, r33, [r36]);
            r34 = r32 + r0;
            r32 = r27.length;
            r12 = r34;
            if (r12 < r32) { block = 4942; continue; }
          case 5059:
            r12 = r12 + r0;
            r32 = r30.toLowerCase;
            r32 = Reflect.apply(r32, r30, []);
            if (r32 === r22) { block = 5129; continue; }
            r32 = {type: "code", text: null, lang: null};
            r34 = r33.join;
            r34 = Reflect.apply(r34, r33, [r23]);
            r32.text = r34;
            r32.lang = r30;
            r30 = r14.push;
            r30 = Reflect.apply(r30, r14, [r32]);
            r30 = r13.push;
            r30 = Reflect.apply(r30, r13, [r31]);
            r29 = r12;
            block = 5176; continue;
          case 5129:
            r32 = {type: "math", text: null};
            r30 = r33.join;
            r30 = Reflect.apply(r30, r33, [r23]);
            r32.text = r30;
            r30 = r14.push;
            r30 = Reflect.apply(r30, r14, [r32]);
            r30 = r13.push;
            r30 = Reflect.apply(r30, r13, [r31]);
            r29 = r12;
          case 5176:
            r12 = r27.length;
            r15 = r29;
            if (r15 < r12) { block = 203; continue; }
          case 5191:
            r12 = {blocks: null, starts: null};
            r12.blocks = r14;
            r12.starts = r13;
            return r12;
        }
      }
    }, env);
  }

  // F9637 · parseBlocks
  function make9637(env) {
    return H.capture(function parseBlocks(arg1) {
      const value = env[12];
      const value2 = value(arg1);
      return value2.blocks;
    }, env);
  }

  // F22084
  function make22084(env) {
    return H.capture(function fn22084(arg1) {
      const value = new RegExp("^:?-+:?$", "");
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F31469 · emit
  function make31469(env) {
    return H.capture(function emit(arg1) {
    }, env);
  }

  // F31470
  function make31470(env) {
    return H.capture(function fn31470(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[1];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r5 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r3 = r4.push;
      r3 = Reflect.apply(r3, r4, [r5]);
      r3 = r2[1];
      r2 = r3.push;
      r1 = r1[0];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31471
  function make31471(env) {
    return H.capture(function fn31471(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = r1.trim;
            r2 = Reflect.apply(r0, r1, []);
            r0 = r2.startsWith;
            r1 = ":";
            r0 = Reflect.apply(r0, r2, [r1]);
            if (!r0) { block = 43; continue; }
            r0 = r2.endsWith;
            r0 = Reflect.apply(r0, r2, [r1]);
            if (r0) { block = 88; continue; }
          case 43:
            r0 = r2.endsWith;
            r0 = Reflect.apply(r0, r2, [r1]);
            if (r0) { block = 82; continue; }
            r0 = r2.startsWith;
            r0 = Reflect.apply(r0, r2, [r1]);
            if (r0) { block = 76; continue; }
            r0 = "";
            return r0;
          case 76:
            r0 = "left";
            return r0;
          case 82:
            r0 = "right";
            return r0;
          case 88:
            r0 = "center";
            return r0;
        }
      }
    }, env);
  }

  // F31472
  function make31472(env) {
    return H.capture(function fn31472(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[1];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r5 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r3 = r4.push;
      r3 = Reflect.apply(r3, r4, [r5]);
      r3 = r2[1];
      r2 = r3.push;
      r1 = r1[0];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1256(void 0);
};
