// Metro 2614 · AttachmentImage
module.exports = function(H) {
  // F2615
  function make2615(env) {
    return H.capture(function module2614(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17634(scope);
      exports.inlineImageUri = make17632(void 0);
      exports.isInlineImage = make17633(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      return void 0;
    }, env);
  }

  // F17632 · inlineImageUri
  function make17632(env) {
    return H.capture(function inlineImageUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      if (r0) {
        r1 = r0.data;
        if (!(!(typeof r1 === "string"))) {
          r1 = r0.data;
          if (r1) {
            r4 = r0.mediaType;
            r3 = r0.data;
            r0 = globalThis;
            r0 = H.globalValue("HermesInternal");
            r2 = r0.concat;
            r1 = ";base64,";
            r0 = "data:";
            r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
            return r0;
          }
        }
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F17633 · isInlineImage
  function make17633(env) {
    return H.capture(function isInlineImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r3;
      if (r1) {
        r4 = r3.data;
        r1 = typeof r4 === "string";
      }
      if (r1) {
        r1 = r3.data;
      }
      if (r1) {
        r3 = r3.attachmentId;
        r1 = !r3;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F17634 · AttachmentImage
  function make17634(env) {
    return H.capture(function AttachmentImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r24 = H.scope(null);
            r5 = arg1;
            r34 = r6[0];
            r9 = r6[1];
            r7 = r9[4];
            r1 = void 0;
            r7 = Reflect.apply(r34, r1, [r7]);
            r7 = r7.c;
            r0 = 45;
            r7 = Reflect.apply(r7, r1, [r0]);
            r22 = r5.image;
            r14 = r5.uri;
            r32 = r5.api;
            r25 = r5.sessionId;
            r31 = r5.phase;
            r29 = r5.width;
            r21 = r5.height;
            r12 = r5.style;
            r19 = r5.containerStyle;
            r17 = r5.overlayStyle;
            r15 = r5.resizeMode;
            r11 = r5.downsample;
            r13 = r5.hideUntilSize;
            r8 = r5.compact;
            r10 = r5.accessibilityLabel;
            r23 = r5.onPress;
            r24[0] = r23;
            r5 = r5.onSize;
            r24[1] = r5;
            r16 = "contain";
            if (r15 === r1) { block = 156; continue; }
            r16 = r15;
          case 156:
            r18 = true;
            if (r11 === r1) { block = 165; continue; }
            r18 = r11;
          case 165:
            r11 = false;
            if (r13 === r1) { block = 174; continue; }
            r11 = r13;
          case 174:
            r20 = false;
            if (r8 === r1) { block = 183; continue; }
            r20 = r8;
          case 183:
            r8 = r7[0];
            if (!(r8 === r22)) { block = 197; continue; }
            r15 = r7[1];
            block = 262; continue;
          case 197:
            r8 = globalThis;
            r13 = H.globalValue("Boolean");
            r8 = r22;
            if (!r8) { block = 221; continue; }
            r26 = r22.data;
            r8 = typeof r26 === "string";
          case 221:
            if (!r8) { block = 229; continue; }
            r8 = r22.data;
          case 229:
            if (!r8) { block = 241; continue; }
            r26 = r22.attachmentId;
            r8 = !r26;
          case 241:
            r8 = Reflect.apply(r13, r1, [r8]);
            r0 = 0;
            r7[r0] = r22;
            r0 = 1;
            r7[r0] = r8;
            r15 = r8;
          case 262:
            r8 = r7[2];
            if (!(r8 === r22)) { block = 276; continue; }
            r30 = r7[3];
            block = 372; continue;
          case 276:
            r26 = "";
            r8 = r26;
            if (!r22) { block = 355; continue; }
            r13 = r22.data;
            r8 = r26;
            if (!(typeof r13 === "string")) { block = 355; continue; }
            r13 = r22.data;
            r8 = r26;
            if (!r13) { block = 355; continue; }
            r33 = r22.mediaType;
            r28 = r22.data;
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r27 = r13.concat;
            r26 = ";base64,";
            r13 = "data:";
            r8 = Reflect.apply(r27, r13, [r33, r26, r28]);
          case 355:
            r0 = 2;
            r7[r0] = r22;
            r0 = 3;
            r7[r0] = r8;
            r30 = r8;
          case 372:
            r26 = void 0;
            if (!r22) { block = 388; continue; }
            r26 = void 0;
            if (r15) { block = 388; continue; }
            r26 = r22.attachmentId;
          case 388:
            r28 = void 0;
            if (!r22) { block = 428; continue; }
            r28 = void 0;
            if (r15) { block = 428; continue; }
            r8 = r22.data;
            r28 = void 0;
            if (!(typeof r8 === "string")) { block = 428; continue; }
            r8 = r22.data;
            r28 = void 0;
            if (!r8) { block = 428; continue; }
            r28 = r22.data;
          case 428:
            r8 = !r14;
            if (r14) { block = 437; continue; }
            r8 = !r15;
          case 437:
            if (!r8) { block = 453; continue; }
            r13 = globalThis;
            r13 = H.globalValue("Boolean");
            r8 = Reflect.apply(r13, r1, [r26]);
          case 453:
            if (!r8) { block = 469; continue; }
            r13 = globalThis;
            r13 = H.globalValue("Boolean");
            r8 = Reflect.apply(r13, r1, [r32]);
          case 469:
            if (!r8) { block = 485; continue; }
            r13 = globalThis;
            r13 = H.globalValue("Boolean");
            r8 = Reflect.apply(r13, r1, [r25]);
          case 485:
            r13 = r7[4];
            if (!(r13 === r32)) { block = 515; continue; }
            r13 = r7[5];
            if (!(r13 === r8)) { block = 515; continue; }
            r13 = r7[6];
            if (!(r13 === r25)) { block = 515; continue; }
            r27 = r7[7];
            block = 583; continue;
          case 515:
            r13 = void 0;
            if (!r8) { block = 552; continue; }
            r13 = void 0;
            if (!r32) { block = 552; continue; }
            r13 = void 0;
            if (!r25) { block = 552; continue; }
            r33 = {session: null, sessionId: null};
            r35 = r32.session;
            r33.session = r35;
            r33.sessionId = r25;
            r13 = r33;
          case 552:
            r0 = 4;
            r7[r0] = r32;
            r0 = 5;
            r7[r0] = r8;
            r0 = 6;
            r7[r0] = r25;
            r0 = 7;
            r7[r0] = r13;
            r27 = r13;
          case 583:
            r13 = r7[8];
            if (!(r13 === r26)) { block = 700; continue; }
            r13 = r7[9];
            if (!(r13 === r21)) { block = 700; continue; }
            r25 = r7[10];
            r2 = null;
            r3 = r22 == r2;
            r13 = void 0;
            if (r3) { block = 619; continue; }
            r13 = r22.height;
          case 619:
            if (!(r25 === r13)) { block = 700; continue; }
            r25 = r7[11];
            r3 = r22 == r2;
            r13 = void 0;
            if (r3) { block = 641; continue; }
            r13 = r22.mediaType;
          case 641:
            if (!(r25 === r13)) { block = 700; continue; }
            r25 = r7[12];
            r2 = r22 == r2;
            r13 = void 0;
            if (r2) { block = 663; continue; }
            r13 = r22.width;
          case 663:
            if (!(r25 === r13)) { block = 700; continue; }
            r13 = r7[13];
            if (!(r13 === r8)) { block = 700; continue; }
            r13 = r7[14];
            if (!(r13 === r28)) { block = 700; continue; }
            r13 = r7[15];
            if (!(r13 === r29)) { block = 700; continue; }
            r25 = r7[16];
            block = 917; continue;
          case 700:
            r13 = void 0;
            if (!r8) { block = 807; continue; }
            r13 = void 0;
            if (!r26) { block = 807; continue; }
            r33 = {attachmentId: null, mediaType: null, width: null, height: null, seedData: null};
            r33.attachmentId = r26;
            r2 = null;
            r3 = r22 == r2;
            r35 = void 0;
            if (r3) { block = 740; continue; }
            r35 = r22.mediaType;
          case 740:
            r33.mediaType = r35;
            r35 = r29;
            if (!(r29 == r2)) { block = 768; continue; }
            r3 = r22 == r2;
            r36 = void 0;
            if (r3) { block = 765; continue; }
            r36 = r22.width;
          case 765:
            r35 = r36;
          case 768:
            r33.width = r35;
            r35 = r21;
            if (!(r21 == r2)) { block = 796; continue; }
            r2 = r22 == r2;
            r36 = void 0;
            if (r2) { block = 793; continue; }
            r36 = r22.height;
          case 793:
            r35 = r36;
          case 796:
            r33.height = r35;
            r33.seedData = r28;
            r13 = r33;
          case 807:
            r0 = 8;
            r7[r0] = r26;
            r0 = 9;
            r7[r0] = r21;
            r2 = null;
            r3 = r22 == r2;
            r33 = void 0;
            if (r3) { block = 837; continue; }
            r33 = r22.height;
          case 837:
            r0 = 10;
            r7[r0] = r33;
            r3 = r22 == r2;
            r33 = void 0;
            if (r3) { block = 858; continue; }
            r33 = r22.mediaType;
          case 858:
            r0 = 11;
            r7[r0] = r33;
            r2 = r22 == r2;
            r33 = void 0;
            if (r2) { block = 879; continue; }
            r33 = r22.width;
          case 879:
            r0 = 12;
            r7[r0] = r33;
            r0 = 13;
            r7[r0] = r8;
            r0 = 14;
            r7[r0] = r28;
            r0 = 15;
            r7[r0] = r29;
            r0 = 16;
            r7[r0] = r13;
            r25 = r13;
          case 917:
            r13 = r9[5];
            r13 = Reflect.apply(r34, r1, [r13]);
            r13 = r13.useOfflineReason;
            r33 = Reflect.apply(r13, r1, [r32]);
            r13 = r9[6];
            r13 = Reflect.apply(r34, r1, [r13]);
            r13 = r13.useImageResource;
            r9 = r9[7];
            r9 = Reflect.apply(r34, r1, [r9]);
            r42 = r9.attachmentResource;
            r2 = null;
            r3 = r33 !== r2;
            r43 = void 0;
            r41 = r27;
            r40 = r25;
            r39 = r32;
            r38 = r3;
            r42 = require('../../pilotThumbnails').previewFor(r42, r39, r40);
            r9 = Reflect.apply(r13, r43, [r42, r41, r40, r39, r38]);
            r27 = r9.view;
            r25 = r9.retry;
            r13 = r9.retrying;
            if (!(r14 == r2)) { block = 1075; continue; }
            r9 = r30;
            if (r15) { block = 1072; continue; }
            r4 = r27 == r2;
            r32 = void 0;
            if (r4) { block = 1033; continue; }
            r32 = r27.phase;
          case 1033:
            r15 = "ready";
            if (r32 === r15) { block = 1053; continue; }
            r15 = "";
            if (!r28) { block = 1051; continue; }
            r15 = r30;
          case 1051:
            block = 1069; continue;
          case 1053:
            r30 = r27.uri;
            if (!(r30 == r2)) { block = 1066; continue; }
            r30 = "";
          case 1066:
            r15 = r30;
          case 1069:
            r9 = r15;
          case 1072:
            r14 = r9;
          case 1075:
            r24[2] = r14;
            r9 = "ready";
            r15 = r9;
            if (r14) { block = 1113; continue; }
            r4 = r27 == r2;
            r30 = void 0;
            if (r4) { block = 1103; continue; }
            r30 = r27.phase;
          case 1103:
            if (!(r30 == r2)) { block = 1110; continue; }
            r30 = r31;
          case 1110:
            r15 = r30;
          case 1113:
            r24[3] = r15;
            r4 = r27 == r2;
            r33 = void 0;
            if (r4) { block = 1131; continue; }
            r33 = r27.width;
          case 1131:
            if (!(r33 == r2)) { block = 1138; continue; }
            r33 = r29;
          case 1138:
            if (!(r33 == r2)) { block = 1159; continue; }
            r4 = r22 == r2;
            r29 = void 0;
            if (r4) { block = 1156; continue; }
            r29 = r22.width;
          case 1156:
            r33 = r29;
          case 1159:
            r24[4] = r33;
            r4 = r27 == r2;
            r34 = void 0;
            if (r4) { block = 1177; continue; }
            r34 = r27.height;
          case 1177:
            if (!(r34 == r2)) { block = 1184; continue; }
            r34 = r21;
          case 1184:
            if (!(r34 == r2)) { block = 1205; continue; }
            r4 = r22 == r2;
            r21 = void 0;
            if (r4) { block = 1202; continue; }
            r21 = r22.height;
          case 1202:
            r34 = r21;
          case 1205:
            r24[5] = r34;
            r21 = globalThis;
            r29 = H.globalValue("Boolean");
            r21 = r33;
            if (!r21) { block = 1226; continue; }
            r21 = r34;
          case 1226:
            r21 = Reflect.apply(r29, r1, [r21]);
            r29 = r7[17];
            if (!(r29 === r5)) { block = 1273; continue; }
            r29 = r7[18];
            if (!(r29 === r34)) { block = 1273; continue; }
            r29 = r7[19];
            if (!(r29 === r15)) { block = 1273; continue; }
            r29 = r7[20];
            if (!(r29 === r33)) { block = 1273; continue; }
            r31 = r7[21];
            r30 = r7[22];
            block = 1346; continue;
          case 1273:
            r32 = make28100(r24);
            r29 = [];
            r29[0] = r15;
            r29[1] = r33;
            r29[2] = r34;
            r29[3] = r5;
            r0 = 17;
            r7[r0] = r5;
            r0 = 18;
            r7[r0] = r34;
            r0 = 19;
            r7[r0] = r15;
            r0 = 20;
            r7[r0] = r33;
            r0 = 21;
            r7[r0] = r29;
            r0 = 22;
            r7[r0] = r32;
            r30 = r32;
            r31 = r29;
          case 1346:
            r29 = r6[2];
            r29 = r29.useEffect;
            r29 = Reflect.apply(r29, r1, [r30, r31]);
            if (!r8) { block = 1603; continue; }
            if (r28) { block = 1603; continue; }
            if (r14) { block = 1603; continue; }
            if (r3) { block = 1442; continue; }
            r3 = r27 == r2;
            r29 = void 0;
            if (r3) { block = 1396; continue; }
            r29 = r27.phase;
          case 1396:
            r28 = "tooLarge";
            if (r29 === r28) { block = 1442; continue; }
            r3 = r27 == r2;
            r29 = void 0;
            if (r3) { block = 1418; continue; }
            r29 = r27.phase;
          case 1418:
            r28 = "missing";
            if (!(r29 === r28)) { block = 1603; continue; }
            r27 = r27.retryAt;
            if (!(r27 === r1)) { block = 1603; continue; }
          case 1442:
            r28 = r10;
            if (!(r10 == r2)) { block = 1466; continue; }
            r3 = r22 == r2;
            r27 = void 0;
            if (r3) { block = 1463; continue; }
            r27 = r22.name;
          case 1463:
            r28 = r27;
          case 1466:
            r27 = void 0;
            if (!r26) { block = 1474; continue; }
            r27 = r25;
          case 1474:
            r25 = r7[23];
            if (!(r25 === r20)) { block = 1512; continue; }
            r25 = r7[24];
            if (!(r25 === r12)) { block = 1512; continue; }
            r25 = r7[25];
            if (!(r25 === r28)) { block = 1512; continue; }
            r25 = r7[26];
            if (!(r25 === r27)) { block = 1512; continue; }
            r25 = r7[27];
            block = 1601; continue;
          case 1512:
            r26 = r6[4];
            r30 = r26.jsx;
            r26 = r6[3];
            r29 = r26.ImageUnavailable;
            r26 = {label: null, onRetry: null, style: null, compact: null};
            r26.label = r28;
            r26.onRetry = r27;
            r26.style = r12;
            r26.compact = r20;
            r26 = Reflect.apply(r30, r1, [r29, r26]);
            r0 = 23;
            r7[r0] = r20;
            r0 = 24;
            r7[r0] = r12;
            r0 = 25;
            r7[r0] = r28;
            r0 = 26;
            r7[r0] = r27;
            r0 = 27;
            r7[r0] = r26;
            r25 = r26;
          case 1601:
            return r25;
          case 1603:
            if (!r11) { block = 1609; continue; }
            r11 = !r21;
          case 1609:
            if (!r11) { block = 1616; continue; }
            r11 = r15 !== r9;
          case 1616:
            if (!(r10 == r2)) { block = 1637; continue; }
            r2 = r22 == r2;
            r9 = void 0;
            if (r2) { block = 1634; continue; }
            r9 = r22.name;
          case 1634:
            r10 = r9;
          case 1637:
            r9 = r7[28];
            if (!(r9 === r23)) { block = 1659; continue; }
            r9 = r7[29];
            if (!(r9 === r14)) { block = 1659; continue; }
            r9 = r7[30];
            block = 1698; continue;
          case 1659:
            r22 = void 0;
            if (!r23) { block = 1674; continue; }
            r22 = void 0;
            if (!r14) { block = 1674; continue; }
            r22 = make28101(r24);
          case 1674:
            r0 = 28;
            r7[r0] = r23;
            r0 = 29;
            r7[r0] = r14;
            r0 = 30;
            r7[r0] = r22;
            r9 = r22;
          case 1698:
            if (!r8) { block = 1706; continue; }
            r8 = void 0;
            if (r21) { block = 1709; continue; }
          case 1706:
            r8 = r5;
          case 1709:
            r5 = r7[31];
            if (!(r5 === r20)) { block = 1822; continue; }
            r5 = r7[32];
            if (!(r5 === r19)) { block = 1822; continue; }
            r5 = r7[33];
            if (!(r5 === r18)) { block = 1822; continue; }
            r5 = r7[34];
            if (!(r5 === r17)) { block = 1822; continue; }
            r5 = r7[35];
            if (!(r5 === r16)) { block = 1822; continue; }
            r5 = r7[36];
            if (!(r5 === r15)) { block = 1822; continue; }
            r5 = r7[37];
            if (!(r5 === r14)) { block = 1822; continue; }
            r5 = r7[38];
            if (!(r5 === r13)) { block = 1822; continue; }
            r5 = r7[39];
            if (!(r5 === r12)) { block = 1822; continue; }
            r5 = r7[40];
            if (!(r5 === r11)) { block = 1822; continue; }
            r5 = r7[41];
            if (!(r5 === r10)) { block = 1822; continue; }
            r5 = r7[42];
            if (!(r5 === r9)) { block = 1822; continue; }
            r5 = r7[43];
            if (!(r5 === r8)) { block = 1822; continue; }
            r5 = r7[44];
            block = 2009; continue;
          case 1822:
            r21 = r6[4];
            r22 = r21.jsx;
            r6 = r6[3];
            r21 = r6.default;
            r6 = {uri: null, phase: null, retrying: null, style: null, containerStyle: null, overlayStyle: null, resizeMode: null, downsample: null, hideUntilSize: null, compact: null, accessibilityLabel: null, onPress: null, onSize: null};
            r6.uri = r14;
            r6.phase = r15;
            r6.retrying = r13;
            r6.style = r12;
            r6.containerStyle = r19;
            r6.overlayStyle = r17;
            r6.resizeMode = r16;
            r6.downsample = r18;
            r6.hideUntilSize = r11;
            r6.compact = r20;
            r6.accessibilityLabel = r10;
            r6.onPress = r9;
            r6.onSize = r8;
            r6 = Reflect.apply(r22, r1, [r21, r6]);
            r0 = 31;
            r7[r0] = r20;
            r0 = 32;
            r7[r0] = r19;
            r0 = 33;
            r7[r0] = r18;
            r0 = 34;
            r7[r0] = r17;
            r0 = 35;
            r7[r0] = r16;
            r0 = 36;
            r7[r0] = r15;
            r0 = 37;
            r7[r0] = r14;
            r0 = 38;
            r7[r0] = r13;
            r0 = 39;
            r7[r0] = r12;
            r0 = 40;
            r7[r0] = r11;
            r0 = 41;
            r7[r0] = r10;
            r0 = 42;
            r7[r0] = r9;
            r0 = 43;
            r7[r0] = r8;
            r0 = 44;
            r7[r0] = r6;
            r5 = r6;
          case 2009:
            return r5;
        }
      }
    }, env);
  }

  // F28100 · t9
  function make28100(env) {
    return H.capture(function t9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[3];
      r2 = "ready";
      if (!(!(r3 === r2))) {
        r3 = r1[4];
        if (r3) {
          r2 = r1[5];
          if (r2) {
            r1 = r1[1];
            r0 = null;
            if (!(r1 == r0)) {
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, [r3, r2]);
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28101
  function make28101(env) {
    return H.capture(function fn28101() {
      const value = env[0];
      const value2 = env[2];
      return value(value2);
    }, env);
  }

  return make2615(void 0);
};
