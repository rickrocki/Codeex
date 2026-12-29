// Metro 2618 · ImageCandidateStrip
module.exports = function(H) {
  // F2619
  function make2619(env) {
    return H.capture(function module2618(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make17652(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ImageCandidateStrip = make17651(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {root: null, mainFrame: null, mainImage: null, candidates: null, thumb: null, thumbImage: null};
      const value11 = {gap: 6, marginTop: 6, alignItems: "flex-start"};
      value10.root = value11;
      const value12 = {borderRadius: 16, borderCurve: "continuous", borderWidth: null, overflow: "hidden", alignItems: "center", justifyContent: "center"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.borderWidth = get_hairlineWidth;
      value10.mainFrame = value12;
      const value13 = {position: "absolute", top: 0, left: 0};
      value10.mainImage = value13;
      const value14 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8, maxWidth: "100%"};
      value10.candidates = value14;
      const value15 = {width: 48, height: 48, borderRadius: 8, borderWidth: null, overflow: "hidden"};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value15.borderWidth = get_hairlineWidth2;
      value10.thumb = value15;
      const value16 = {width: 48, height: 48};
      value10.thumbImage = value16;
      const value17 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value17;
      return void 0;
    }, env);
  }

  // F17651 · ImageCandidateStrip
  function make17651(env) {
    return H.capture(function ImageCandidateStrip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r20 = H.scope(env);
            r28 = r12[0];
            r27 = r12[1];
            r4 = r27[8];
            r1 = void 0;
            r4 = Reflect.apply(r28, r1, [r4]);
            r4 = r4.c;
            r0 = 58;
            r7 = Reflect.apply(r4, r1, [r0]);
            r4 = arg1;
            r15 = r4.group;
            r20[0] = r15;
            r4 = r27[9];
            r4 = Reflect.apply(r28, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r16 = r4.colors;
            r20[1] = r16;
            r4 = r27[10];
            r4 = Reflect.apply(r28, r1, [r4]);
            r4 = r4.useT;
            r6 = Reflect.apply(r4, r1, []);
            r20[2] = r6;
            r4 = r27[11];
            r4 = Reflect.apply(r28, r1, [r4]);
            r4 = r4.useAttachmentScope;
            r13 = Reflect.apply(r4, r1, []);
            r20[3] = r13;
            r4 = r27[12];
            r4 = Reflect.apply(r28, r1, [r4]);
            r4 = r4.useChatImagePreview;
            r8 = Reflect.apply(r4, r1, []);
            r20[4] = r8;
            r4 = r27[12];
            r4 = Reflect.apply(r28, r1, [r4]);
            r4 = r4.useCandidateSelection;
            r4 = Reflect.apply(r4, r1, []);
            r23 = r4.selection;
            r10 = r4.select;
            r20[5] = r10;
            r4 = r12[2];
            r4 = r4.useRef;
            r2 = null;
            r21 = Reflect.apply(r4, r1, [r2]);
            r20[6] = r21;
            r4 = r7[0];
            if (!(r4 === r15)) { block = 246; continue; }
            r4 = r7[1];
            if (!(r4 === r23)) { block = 246; continue; }
            r14 = r7[2];
            r11 = r7[3];
            r20[7] = r11;
            r25 = r7[4];
            r9 = r7[5];
            r4 = r7[6];
            block = 511; continue;
          case 246:
            r5 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r5 = "react.early_return_sentinel";
            r26 = Reflect.apply(r17, r18, [r5]);
            r5 = r27[13];
            r5 = Reflect.apply(r28, r1, [r5]);
            r5 = r5.collapsedCandidates;
            r5 = Reflect.apply(r5, r1, [r15, r23]);
            r17 = r5.index;
            r20[7] = r17;
            r18 = r5.selected;
            r5 = r5.hidden;
            r22 = null;
            r19 = void 0;
            if (r18 === r1) { block = 448; continue; }
            r24 = r18.width;
            if (!(typeof r24 === "number")) { block = 348; continue; }
            r24 = r18.height;
            if (typeof r24 === "number") { block = 365; continue; }
          case 348:
            r24 = r27[7];
            r24 = Reflect.apply(r28, r1, [r24]);
            r30 = r24.MESSAGE_IMAGE_PENDING_BOX;
            block = 396; continue;
          case 365:
            r24 = r27[7];
            r24 = Reflect.apply(r28, r1, [r24]);
            r31 = r24.messageImageBox;
            r29 = r18.width;
            r24 = r18.height;
            r30 = Reflect.apply(r31, r1, [r29, r24]);
          case 396:
            r24 = {box: null, fill: null};
            r24.box = r30;
            r27 = r27[7];
            r27 = Reflect.apply(r28, r1, [r27]);
            r29 = r27.messageImageCoverFill;
            r28 = r18.width;
            r27 = r18.height;
            r27 = Reflect.apply(r29, r1, [r30, r28, r27]);
            r24.fill = r27;
            r22 = r26;
            r19 = r24;
          case 448:
            r0 = 0;
            r7[r0] = r15;
            r0 = 1;
            r7[r0] = r23;
            r0 = 2;
            r7[r0] = r5;
            r0 = 3;
            r7[r0] = r17;
            r0 = 4;
            r7[r0] = r18;
            r0 = 5;
            r7[r0] = r19;
            r0 = 6;
            r7[r0] = r22;
            r4 = r22;
            r9 = r19;
            r25 = r18;
            r11 = r17;
            r14 = r5;
          case 511:
            r5 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r5 = "react.early_return_sentinel";
            r5 = Reflect.apply(r17, r18, [r5]);
            if (!(r4 === r5)) { block = 2148; continue; }
            r5 = r9.box;
            r23 = r9.fill;
            r9 = r7[7];
            if (!(r9 === r11)) { block = 588; continue; }
            r17 = r7[8];
            r9 = r25.name;
            if (!(r17 === r9)) { block = 588; continue; }
            r9 = r7[9];
            if (!(r9 === r6)) { block = 588; continue; }
            r27 = r7[10];
            block = 660; continue;
          case 588:
            r9 = r25.name;
            if (!(r9 == r2)) { block = 624; continue; }
            r18 = {n: null};
            r0 = 1;
            r17 = r11 + r0;
            r18.n = r17;
            r17 = "imgver.candidate.pick";
            r9 = Reflect.apply(r6, r1, [r17, r18]);
          case 624:
            r0 = 7;
            r7[r0] = r11;
            r17 = r25.name;
            r0 = 8;
            r7[r0] = r17;
            r0 = 9;
            r7[r0] = r6;
            r0 = 10;
            r7[r0] = r9;
            r27 = r9;
          case 660:
            r20[8] = r27;
            r17 = r7[11];
            r9 = r15.images;
            if (!(r17 === r9)) { block = 744; continue; }
            r9 = r7[12];
            if (!(r9 === r27)) { block = 744; continue; }
            r9 = r7[13];
            if (!(r9 === r8)) { block = 744; continue; }
            r17 = r7[14];
            r3 = r13 == r2;
            r9 = void 0;
            if (r3) { block = 712; continue; }
            r9 = r13.api;
          case 712:
            if (!(r17 === r9)) { block = 744; continue; }
            r17 = r7[15];
            r3 = r13 == r2;
            r9 = void 0;
            if (r3) { block = 734; continue; }
            r9 = r13.sessionId;
          case 734:
            if (!(r17 === r9)) { block = 744; continue; }
            r26 = r7[16];
            block = 828; continue;
          case 744:
            r9 = r15.images;
            r0 = 11;
            r7[r0] = r9;
            r0 = 12;
            r7[r0] = r27;
            r0 = 13;
            r7[r0] = r8;
            r3 = r13 == r2;
            r8 = void 0;
            if (r3) { block = 785; continue; }
            r8 = r13.api;
          case 785:
            r0 = 14;
            r7[r0] = r8;
            r3 = r13 == r2;
            r9 = void 0;
            if (r3) { block = 806; continue; }
            r9 = r13.sessionId;
          case 806:
            r8 = make28129(r20);
            r0 = 15;
            r7[r0] = r9;
            r0 = 16;
            r7[r0] = r8;
            r26 = r8;
          case 828:
            r9 = r7[17];
            r8 = r5.height;
            if (!(r9 === r8)) { block = 889; continue; }
            r9 = r7[18];
            r8 = r5.width;
            if (!(r9 === r8)) { block = 889; continue; }
            r9 = r7[19];
            r8 = r16.border;
            if (!(r9 === r8)) { block = 889; continue; }
            r9 = r7[20];
            r8 = r16.cardBg;
            if (!(r9 === r8)) { block = 889; continue; }
            r8 = r7[21];
            block = 1015; continue;
          case 889:
            r9 = r12[7];
            r17 = r9.mainFrame;
            r9 = [];
            r9[0] = r17;
            r17 = {width: null, height: null, borderColor: null, backgroundColor: null};
            r18 = r5.width;
            r17.width = r18;
            r18 = r5.height;
            r17.height = r18;
            r18 = r16.border;
            r17.borderColor = r18;
            r18 = r16.cardBg;
            r17.backgroundColor = r18;
            r9[1] = r17;
            r17 = r5.height;
            r0 = 17;
            r7[r0] = r17;
            r17 = r5.width;
            r0 = 18;
            r7[r0] = r17;
            r17 = r16.border;
            r0 = 19;
            r7[r0] = r17;
            r17 = r16.cardBg;
            r0 = 20;
            r7[r0] = r17;
            r0 = 21;
            r7[r0] = r9;
            r8 = r9;
          case 1015:
            r3 = r13 == r2;
            r22 = void 0;
            if (r3) { block = 1029; continue; }
            r22 = r13.api;
          case 1029:
            r3 = r13 == r2;
            r19 = void 0;
            if (r3) { block = 1043; continue; }
            r19 = r13.sessionId;
          case 1043:
            r17 = r7[22];
            r9 = r23.height;
            if (!(r17 === r9)) { block = 1075; continue; }
            r17 = r7[23];
            r9 = r23.width;
            if (!(r17 === r9)) { block = 1075; continue; }
            r18 = r7[24];
            block = 1155; continue;
          case 1075:
            r9 = r12[7];
            r17 = r9.mainImage;
            r9 = [];
            r9[0] = r17;
            r17 = {width: null, height: null};
            r24 = r23.width;
            r17.width = r24;
            r24 = r23.height;
            r17.height = r24;
            r9[1] = r17;
            r17 = r23.height;
            r0 = 22;
            r7[r0] = r17;
            r17 = r23.width;
            r0 = 23;
            r7[r0] = r17;
            r0 = 24;
            r7[r0] = r9;
            r18 = r9;
          case 1155:
            r17 = r7[25];
            r9 = r23.height;
            if (!(r17 === r9)) { block = 1187; continue; }
            r17 = r7[26];
            r9 = r23.width;
            if (!(r17 === r9)) { block = 1187; continue; }
            r9 = r7[27];
            block = 1267; continue;
          case 1187:
            r17 = r12[7];
            r24 = r17.mainImage;
            r17 = [];
            r17[0] = r24;
            r24 = {width: null, height: null};
            r28 = r23.width;
            r24.width = r28;
            r28 = r23.height;
            r24.height = r28;
            r17[1] = r24;
            r24 = r23.height;
            r0 = 25;
            r7[r0] = r24;
            r23 = r23.width;
            r0 = 26;
            r7[r0] = r23;
            r0 = 27;
            r7[r0] = r17;
            r9 = r17;
          case 1267:
            r23 = r7[28];
            r17 = r5.height;
            if (!(r23 === r17)) { block = 1299; continue; }
            r23 = r7[29];
            r17 = r5.width;
            if (!(r23 === r17)) { block = 1299; continue; }
            r24 = r7[30];
            block = 1357; continue;
          case 1299:
            r17 = {width: null, height: null};
            r23 = r5.width;
            r17.width = r23;
            r23 = r5.height;
            r17.height = r23;
            r23 = r5.height;
            r0 = 28;
            r7[r0] = r23;
            r23 = r5.width;
            r0 = 29;
            r7[r0] = r23;
            r0 = 30;
            r7[r0] = r17;
            r24 = r17;
          case 1357:
            r5 = r5.crop;
            r23 = "contain";
            if (!r5) { block = 1374; continue; }
            r23 = "cover";
          case 1374:
            r5 = r7[31];
            if (!(r5 === r27)) { block = 1455; continue; }
            r5 = r7[32];
            if (!(r5 === r26)) { block = 1455; continue; }
            r5 = r7[33];
            if (!(r5 === r25)) { block = 1455; continue; }
            r5 = r7[34];
            if (!(r5 === r24)) { block = 1455; continue; }
            r5 = r7[35];
            if (!(r5 === r23)) { block = 1455; continue; }
            r5 = r7[36];
            if (!(r5 === r22)) { block = 1455; continue; }
            r5 = r7[37];
            if (!(r5 === r19)) { block = 1455; continue; }
            r5 = r7[38];
            if (!(r5 === r18)) { block = 1455; continue; }
            r5 = r7[39];
            if (!(r5 === r9)) { block = 1455; continue; }
            r17 = r7[40];
            block = 1598; continue;
          case 1455:
            r5 = r12[5];
            r29 = r5.jsx;
            r5 = r12[4];
            r28 = r5.default;
            r5 = {image: null, api: null, sessionId: null, style: null, containerStyle: null, overlayStyle: null, resizeMode: null, accessibilityLabel: null, onPress: null};
            r5.image = r25;
            r5.api = r22;
            r5.sessionId = r19;
            r5.style = r18;
            r5.containerStyle = r9;
            r5.overlayStyle = r24;
            r5.resizeMode = r23;
            r5.accessibilityLabel = r27;
            r5.onPress = r26;
            r5 = Reflect.apply(r29, r1, [r28, r5]);
            r0 = 31;
            r7[r0] = r27;
            r0 = 32;
            r7[r0] = r26;
            r0 = 33;
            r7[r0] = r25;
            r0 = 34;
            r7[r0] = r24;
            r0 = 35;
            r7[r0] = r23;
            r0 = 36;
            r7[r0] = r22;
            r0 = 37;
            r7[r0] = r19;
            r0 = 38;
            r7[r0] = r18;
            r0 = 39;
            r7[r0] = r9;
            r0 = 40;
            r7[r0] = r5;
            r17 = r5;
          case 1598:
            r5 = r7[41];
            if (!(r5 === r17)) { block = 1620; continue; }
            r5 = r7[42];
            if (!(r5 === r8)) { block = 1620; continue; }
            r9 = r7[43];
            block = 1690; continue;
          case 1620:
            r5 = r12[5];
            r19 = r5.jsx;
            r5 = r12[3];
            r18 = r5.View;
            r5 = {ref: null, collapsable: false, style: null, children: null};
            r5.ref = r21;
            r5.style = r8;
            r5.children = r17;
            r5 = Reflect.apply(r19, r1, [r18, r5]);
            r0 = 41;
            r7[r0] = r17;
            r0 = 42;
            r7[r0] = r8;
            r0 = 43;
            r7[r0] = r5;
            r9 = r5;
          case 1690:
            r8 = r7[44];
            r5 = r16.border;
            if (!(r8 === r5)) { block = 1831; continue; }
            r8 = r7[45];
            r5 = r16.cardBg;
            if (!(r8 === r5)) { block = 1831; continue; }
            r8 = r7[46];
            r5 = r15.id;
            if (!(r8 === r5)) { block = 1831; continue; }
            r8 = r7[47];
            r5 = r15.images;
            if (!(r8 === r5)) { block = 1831; continue; }
            r5 = r7[48];
            if (!(r5 === r14)) { block = 1831; continue; }
            r5 = r7[49];
            if (!(r5 === r11)) { block = 1831; continue; }
            r8 = r7[50];
            r3 = r13 == r2;
            r5 = void 0;
            if (r3) { block = 1780; continue; }
            r5 = r13.api;
          case 1780:
            if (!(r8 === r5)) { block = 1831; continue; }
            r8 = r7[51];
            r3 = r13 == r2;
            r5 = void 0;
            if (r3) { block = 1802; continue; }
            r5 = r13.sessionId;
          case 1802:
            if (!(r8 === r5)) { block = 1831; continue; }
            r5 = r7[52];
            if (!(r5 === r10)) { block = 1831; continue; }
            r5 = r7[53];
            if (!(r5 === r6)) { block = 1831; continue; }
            r8 = r7[54];
            block = 2040; continue;
          case 1831:
            r0 = 0;
            r3 = r14 > r0;
            r5 = null;
            if (!r3) { block = 1911; continue; }
            r17 = r12[5];
            r19 = r17.jsx;
            r17 = r12[3];
            r18 = r17.View;
            r17 = {style: null, children: null};
            r21 = r12[7];
            r21 = r21.candidates;
            r17.style = r21;
            r22 = r15.images;
            r21 = r22.map;
            r20 = make28130(r20);
            r20 = Reflect.apply(r21, r22, [r20]);
            r17.children = r20;
            r5 = Reflect.apply(r19, r1, [r18, r17]);
          case 1911:
            r17 = r16.border;
            r0 = 44;
            r7[r0] = r17;
            r16 = r16.cardBg;
            r0 = 45;
            r7[r0] = r16;
            r16 = r15.id;
            r0 = 46;
            r7[r0] = r16;
            r15 = r15.images;
            r0 = 47;
            r7[r0] = r15;
            r0 = 48;
            r7[r0] = r14;
            r0 = 49;
            r7[r0] = r11;
            r3 = r13 == r2;
            r11 = void 0;
            if (r3) { block = 1988; continue; }
            r11 = r13.api;
          case 1988:
            r0 = 50;
            r7[r0] = r11;
            r2 = r13 == r2;
            r11 = void 0;
            if (r2) { block = 2009; continue; }
            r11 = r13.sessionId;
          case 2009:
            r0 = 51;
            r7[r0] = r11;
            r0 = 52;
            r7[r0] = r10;
            r0 = 53;
            r7[r0] = r6;
            r0 = 54;
            r7[r0] = r5;
            r8 = r5;
          case 2040:
            r5 = r7[55];
            if (!(r5 === r9)) { block = 2062; continue; }
            r5 = r7[56];
            if (!(r5 === r8)) { block = 2062; continue; }
            r5 = r7[57];
            block = 2146; continue;
          case 2062:
            r6 = r12[5];
            r11 = r6.jsxs;
            r6 = r12[3];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r12 = r12[7];
            r12 = r12.root;
            r6.style = r12;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r6.children = r12;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 55;
            r7[r0] = r9;
            r0 = 56;
            r7[r0] = r8;
            r0 = 57;
            r7[r0] = r6;
            r5 = r6;
          case 2146:
            return r5;
          case 2148:
            return r4;
        }
      }
    }, env);
  }

  // F17652 · _temp
  function make17652(env) {
    return H.capture(function _temp(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F28129 · t4
  function make28129(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r3 = H.scope(env);
      r8 = arg1;
      r3[0] = r8;
      r5 = r4[0];
      r7 = r5.images;
      r6 = r7.map;
      r5 = make34646(r4);
      r7 = Reflect.apply(r6, r7, [r5]);
      r6 = r7.filter;
      r5 = env.p;
      r5 = r5[6];
      r9 = Reflect.apply(r6, r7, [r5]);
      r3[1] = r9;
      r5 = make34647(r3);
      r3[2] = r5;
      r5 = r4[6];
      r5 = r5.current;
      if (!(r5)) {
        r7 = r4[4];
        r6 = r4[8];
        r4 = r9.length;
        r0 = 1;
        r2 = r4 > r0;
        r1 = void 0;
        r4 = void 0;
        if (r2) {
          r4 = r9;
        }
        r14 = void 0;
        r13 = r8;
        r12 = r6;
        r11 = void 0;
        r10 = r4;
        r4 = Reflect.apply(r7, r14, [r13, r12, r11, r10]);
        return r1;
      }
      r4 = r5.measureInWindow;
      r3 = make34648(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28130
  function make28130(env) {
    return H.capture(function fn28130(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r13 = env;
      r10 = H.scope(env);
      r9 = arg2;
      r10[0] = r9;
      r4 = r13[7];
      if (!(r9 === r4)) {
        r14 = arg1;
        r11 = r14.name;
        r2 = null;
        if (!(!(r11 == r2))) {
          r6 = r13[2];
          r5 = {n: null};
          r0 = 1;
          r4 = r9 + r0;
          r5.n = r4;
          r4 = "imgver.candidate.pick";
          r1 = void 0;
          r11 = Reflect.apply(r6, r1, [r4, r5]);
        }
        r4 = env.p;
        r8 = r4[5];
        r7 = r8.jsx;
        r5 = r4[3];
        r6 = r5.Pressable;
        r5 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
        r10 = make34649(r10);
        r5.onPress = r10;
        r5.accessibilityLabel = r11;
        r12 = r4[7];
        r15 = r12.thumb;
        r10 = [];
        r10[0] = r15;
        r15 = {borderColor: null, backgroundColor: null};
        r16 = r13[1];
        r17 = r16.border;
        r15.borderColor = r17;
        r16 = r16.cardBg;
        r15.backgroundColor = r16;
        r10[1] = r15;
        r5.style = r10;
        r10 = r8.jsx;
        r4 = r4[4];
        r8 = r4.default;
        r4 = {image: null, api: null, sessionId: null, style: null, containerStyle: null, overlayStyle: null, resizeMode: "cover", compact: true, accessibilityLabel: null};
        r4.image = r14;
        r14 = r13[3];
        r3 = r14 == r2;
        r1 = void 0;
        r13 = void 0;
        if (!(r3)) {
          r13 = r14.api;
        }
        r4.api = r13;
        r2 = r14 == r2;
        r13 = void 0;
        if (!(r2)) {
          r13 = r14.sessionId;
        }
        r4.sessionId = r13;
        r13 = r12.thumbImage;
        r4.style = r13;
        r13 = r12.thumbImage;
        r4.containerStyle = r13;
        r12 = r12.thumbImage;
        r4.overlayStyle = r12;
        r4.accessibilityLabel = r11;
        r4 = Reflect.apply(r10, r1, [r8, r4]);
        r5.children = r4;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r4 = "candidate-";
        r4 = Reflect.apply(r8, r4, [r9]);
        r4 = Reflect.apply(r7, r1, [r6, r5, r4]);
        return r4;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F34646
  function make34646(env) {
    return H.capture(function fn34646(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[3];
            r1 = null;
            r2 = r4 == r1;
            r0 = void 0;
            r3 = void 0;
            if (r2) { block = 25; continue; }
            r3 = r4.api;
          case 25:
            r2 = r4 == r1;
            r7 = void 0;
            if (r2) { block = 39; continue; }
            r7 = r4.sessionId;
          case 39:
            r5 = arg1;
            r4 = r5.attachmentId;
            if (!r4) { block = 123; continue; }
            if (!r3) { block = 123; continue; }
            if (!r7) { block = 123; continue; }
            r4 = env.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[6];
            r4 = Reflect.apply(r6, r0, [r4]);
            r6 = r4.peekAttachment;
            r4 = r3.session;
            r3 = r5.attachmentId;
            r4 = Reflect.apply(r6, r0, [r4, r7, r3]);
            r1 = r4 == r1;
            r6 = void 0;
            if (r1) { block = 115; continue; }
            r6 = r4.status;
          case 115:
            r3 = "ready";
            if (r6 === r3) { block = 199; continue; }
          case 123:
            r6 = r5.data;
            r7 = "";
            r3 = r7;
            if (!(typeof r6 === "string")) { block = 204; continue; }
            r6 = r5.data;
            r3 = r7;
            if (r6 === r3) { block = 204; continue; }
            r9 = r5.mediaType;
            r8 = r5.data;
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = ";base64,";
            r5 = "data:";
            r3 = Reflect.apply(r7, r5, [r9, r6, r8]);
            block = 204; continue;
          case 199:
            r3 = r4.uri;
          case 204:
            return r3;
        }
      }
    }, env);
  }

  // F34647 · measure
  function make34647(env) {
    return H.capture(function measure(arg1) {
    }, env);
  }

  // F34648
  function make34648(env) {
    return H.capture(function fn34648(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = r3[2];
      r7 = {x: null, y: null, width: null, height: null};
      r5 = arg1;
      r7.x = r5;
      r5 = arg2;
      r7.y = r5;
      r5 = arg3;
      r7.width = r5;
      r5 = arg4;
      r7.height = r5;
      if (!(typeof r4 === "function")) {
        r12 = "Trying to call a non-function";
        r4 = H.invalid(r12);
      }
      r4 = env.p;
      r6 = r4[4];
      r5 = r3[0];
      r4 = r4[8];
      r8 = r3[1];
      r3 = r8.length;
      r0 = 1;
      r2 = r3 > r0;
      r1 = void 0;
      r3 = void 0;
      if (r2) {
        r3 = r8;
      }
      r13 = void 0;
      r12 = r5;
      r11 = r4;
      r10 = r7;
      r9 = r3;
      r3 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
      return r1;
    }, env);
  }

  // F34649 · onPress
  function make34649(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = get_p[0];
      const get_id = value2.id;
      const value3 = env[0];
      return value(get_id, value3);
    }, env);
  }

  return make2619(void 0);
};
