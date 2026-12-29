// Metro 2078 · LocalAgentModelsSection
module.exports = function(H) {
  // F2079
  function make2079(env) {
    return H.capture(function module2078(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14613(scope);
      scope[8] = make14614(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LocalAgentModelsSection = make14612(scope);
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
      const value10 = {text: "settings.localAgent.modelText", image: "settings.localAgent.modelImage", video: "settings.localAgent.modelVideo"};
      scope[6] = value10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value11 = {separator: null, row: null, rowCopy: null, rowTitle: null, subLine: null, modelChoice: null, emptyText: null};
      const value12 = {height: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.height = get_hairlineWidth;
      value11.separator = value12;
      const value13 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 11};
      value11.row = value13;
      const value14 = {flex: 1, minWidth: 0, gap: 2};
      value11.rowCopy = value14;
      const value15 = {fontSize: 15, lineHeight: 21};
      value11.rowTitle = value15;
      const value16 = {fontSize: 12, lineHeight: 17};
      value11.subLine = value16;
      const value17 = {flexDirection: "row", alignItems: "center"};
      value11.modelChoice = value17;
      const value18 = {fontSize: 13, lineHeight: 20, paddingVertical: 14};
      value11.emptyText = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value11]);
      scope[9] = value19;
      return void 0;
    }, env);
  }

  // F14612 · LocalAgentModelsSection
  function make14612(env) {
    return H.capture(function LocalAgentModelsSection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r13 = H.scope(env);
            r5 = arg1;
            r9 = r10[0];
            r7 = r10[1];
            r6 = r7[7];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.c;
            r0 = 45;
            r6 = Reflect.apply(r6, r1, [r0]);
            r12 = r5.value;
            r13[0] = r12;
            r8 = r5.onChange;
            r13[1] = r8;
            r5 = r7[8];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.useT;
            r21 = Reflect.apply(r5, r1, []);
            r13[2] = r21;
            r5 = r7[9];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r23 = r5.colors;
            r13[3] = r23;
            r5 = r6[0];
            if (!(r5 === r23)) { block = 123; continue; }
            r29 = r6[1];
            block = 159; continue;
          case 123:
            r5 = r7[10];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.menuStyles;
            r5 = Reflect.apply(r5, r1, [r23]);
            r0 = 0;
            r6[r0] = r23;
            r0 = 1;
            r6[r0] = r5;
            r29 = r5;
          case 159:
            r13[4] = r29;
            r5 = r7[6];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.useLocalAgentConfig;
            r5 = Reflect.apply(r5, r1, []);
            r14 = r5.channels;
            r11 = r14.filter;
            r5 = r10[8];
            r18 = Reflect.apply(r11, r14, [r5]);
            r13[5] = r18;
            r11 = r10[2];
            r5 = r11.useState;
            r4 = null;
            r5 = Reflect.apply(r5, r1, [r4]);
            r16 = r5;
            r14 = H.begin(r16);
            r5 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r5 = r14;
            r2 = r5 === r1;
            r5 = void 0;
            if (r2) { block = 250; continue; }
            r5 = r15;
          case 250:
            r13[6] = r5;
            r15 = void 0;
            if (r2) { block = 284; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r3 = r17 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 284; continue; }
            r15 = r16;
            r2 = r3;
          case 284:
            r13[7] = r15;
            if (r2) { block = 294; continue; }
            H.close(r14, false);
          case 294:
            r11 = r11.useState;
            r14 = Reflect.apply(r11, r1, [r4]);
            r15 = r14;
            r11 = H.begin(r15);
            r14 = r15;
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r16 = r11;
            r2 = r16 === r1;
            r20 = void 0;
            if (r2) { block = 332; continue; }
            r20 = r14;
          case 332:
            r13[8] = r20;
            r14 = void 0;
            if (r2) { block = 366; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r16 = r11;
            r3 = r16 === r1;
            r14 = void 0;
            r2 = r3;
            if (r3) { block = 366; continue; }
            r14 = r15;
            r2 = r3;
          case 366:
            r13[9] = r14;
            if (r2) { block = 376; continue; }
            H.close(r11, false);
          case 376:
            r15 = r6[2];
            r11 = globalThis;
            r16 = H.globalValue("Symbol");
            r14 = r16.for;
            r17 = "react.memo_cache_sentinel";
            r14 = Reflect.apply(r14, r16, [r17]);
            if (r15 === r14) { block = 412; continue; }
            r14 = r6[2];
            block = 427; continue;
          case 412:
            r15 = make25323(r13);
            r0 = 2;
            r6[r0] = r15;
            r14 = r15;
          case 427:
            r13[10] = r14;
            r15 = r6[3];
            r16 = H.globalValue("Symbol");
            r14 = r16.for;
            r14 = Reflect.apply(r14, r16, [r17]);
            if (r15 === r14) { block = 461; continue; }
            r15 = r6[3];
            block = 476; continue;
          case 461:
            r14 = make25324(r13);
            r0 = 3;
            r6[r0] = r14;
            r15 = r14;
          case 476:
            r13[11] = r15;
            r14 = r6[4];
            r16 = H.globalValue("Symbol");
            r11 = r16.for;
            r11 = Reflect.apply(r11, r16, [r17]);
            if (r14 === r11) { block = 510; continue; }
            r11 = r6[4];
            block = 525; continue;
          case 510:
            r14 = make25325(r13);
            r0 = 4;
            r6[r0] = r14;
            r11 = r14;
          case 525:
            r13[12] = r11;
            r11 = r6[5];
            if (!(r11 === r15)) { block = 567; continue; }
            r11 = r6[6];
            if (!(r11 === r8)) { block = 567; continue; }
            r11 = r6[7];
            if (!(r11 === r20)) { block = 567; continue; }
            r11 = r6[8];
            if (!(r11 === r5)) { block = 567; continue; }
            r11 = r6[9];
            block = 610; continue;
          case 567:
            r14 = make25326(r13);
            r0 = 5;
            r6[r0] = r15;
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r20;
            r0 = 8;
            r6[r0] = r5;
            r0 = 9;
            r6[r0] = r14;
            r11 = r14;
          case 610:
            r13[13] = r11;
            if (r5) { block = 624; continue; }
            r11 = r12.text;
            block = 628; continue;
          case 624:
            r11 = r12[r5];
          case 628:
            r13[14] = r11;
            r12 = r6[10];
            r11 = r23.textMuted;
            if (!(r12 === r11)) { block = 651; continue; }
            r16 = r6[11];
            block = 721; continue;
          case 651:
            r11 = r7[11];
            r11 = Reflect.apply(r9, r1, [r11]);
            r11 = r11.localAgentStyles;
            r12 = r11.groupTitle;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r14 = r23.textMuted;
            r12.color = r14;
            r11[1] = r12;
            r12 = r23.textMuted;
            r0 = 10;
            r6[r0] = r12;
            r0 = 11;
            r6[r0] = r11;
            r16 = r11;
          case 721:
            r11 = r6[12];
            if (!(r11 === r21)) { block = 735; continue; }
            r14 = r6[13];
            block = 761; continue;
          case 735:
            r11 = "settings.localAgent.defaultModels";
            r11 = Reflect.apply(r21, r1, [r11]);
            r0 = 12;
            r6[r0] = r21;
            r0 = 13;
            r6[r0] = r11;
            r14 = r11;
          case 761:
            r11 = r6[14];
            if (!(r11 === r16)) { block = 783; continue; }
            r11 = r6[15];
            if (!(r11 === r14)) { block = 783; continue; }
            r12 = r6[16];
            block = 845; continue;
          case 783:
            r11 = r10[5];
            r19 = r11.jsx;
            r11 = r10[4];
            r17 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r16;
            r11.children = r14;
            r11 = Reflect.apply(r19, r1, [r17, r11]);
            r0 = 14;
            r6[r0] = r16;
            r0 = 15;
            r6[r0] = r14;
            r0 = 16;
            r6[r0] = r11;
            r12 = r11;
          case 845:
            r14 = r6[17];
            r11 = r23.cardBg;
            if (!(r14 === r11)) { block = 864; continue; }
            r14 = r6[18];
            block = 933; continue;
          case 864:
            r11 = r7[11];
            r11 = Reflect.apply(r9, r1, [r11]);
            r11 = r11.localAgentStyles;
            r16 = r11.card;
            r11 = [];
            r11[0] = r16;
            r16 = {backgroundColor: null};
            r17 = r23.cardBg;
            r16.backgroundColor = r17;
            r11[1] = r16;
            r16 = r23.cardBg;
            r0 = 17;
            r6[r0] = r16;
            r0 = 18;
            r6[r0] = r11;
            r14 = r11;
          case 933:
            r7 = r7[10];
            r7 = Reflect.apply(r9, r1, [r7]);
            r16 = r7.BottomMenuModal;
            r7 = r6[19];
            if (!(r7 === r5)) { block = 970; continue; }
            r7 = r6[20];
            if (!(r7 === r21)) { block = 970; continue; }
            r11 = r6[21];
            block = 1012; continue;
          case 970:
            r7 = void 0;
            if (!r5) { block = 988; continue; }
            r9 = r10[6];
            r9 = r9[r5];
            r7 = Reflect.apply(r21, r1, [r9]);
          case 988:
            r0 = 19;
            r6[r0] = r5;
            r0 = 20;
            r6[r0] = r21;
            r0 = 21;
            r6[r0] = r7;
            r11 = r7;
          case 1012:
            r25 = r29.item;
            r7 = r6[22];
            if (!(r7 === r15)) { block = 1047; continue; }
            r7 = r6[23];
            if (!(r7 === r8)) { block = 1047; continue; }
            r7 = r6[24];
            if (!(r7 === r5)) { block = 1047; continue; }
            r19 = r6[25];
            block = 1083; continue;
          case 1047:
            r7 = make25327(r13);
            r0 = 22;
            r6[r0] = r15;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r5;
            r0 = 25;
            r6[r0] = r7;
            r19 = r7;
          case 1083:
            r7 = r6[26];
            if (!(r7 === r21)) { block = 1097; continue; }
            r17 = r6[27];
            block = 1123; continue;
          case 1097:
            r7 = "settings.localAgentChat.automatic";
            r7 = Reflect.apply(r21, r1, [r7]);
            r0 = 26;
            r6[r0] = r21;
            r0 = 27;
            r6[r0] = r7;
            r17 = r7;
          case 1123:
            r26 = r29.itemText;
            r7 = r6[28];
            if (!(r7 === r21)) { block = 1143; continue; }
            r8 = r6[29];
            block = 1169; continue;
          case 1143:
            r7 = "settings.localAgentChat.automatic";
            r7 = Reflect.apply(r21, r1, [r7]);
            r0 = 28;
            r6[r0] = r21;
            r0 = 29;
            r6[r0] = r7;
            r8 = r7;
          case 1169:
            r9 = r6[30];
            r7 = r29.itemText;
            if (!(r9 === r7)) { block = 1197; continue; }
            r7 = r6[31];
            if (!(r7 === r8)) { block = 1197; continue; }
            r9 = r6[32];
            block = 1265; continue;
          case 1197:
            r7 = r10[5];
            r24 = r7.jsx;
            r7 = r10[4];
            r22 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r26;
            r7.children = r8;
            r7 = Reflect.apply(r24, r1, [r22, r7]);
            r22 = r29.itemText;
            r0 = 30;
            r6[r0] = r22;
            r0 = 31;
            r6[r0] = r8;
            r0 = 32;
            r6[r0] = r7;
            r9 = r7;
          case 1265:
            r8 = r6[33];
            r7 = r29.item;
            if (!(r8 === r7)) { block = 1308; continue; }
            r7 = r6[34];
            if (!(r7 === r19)) { block = 1308; continue; }
            r7 = r6[35];
            if (!(r7 === r17)) { block = 1308; continue; }
            r7 = r6[36];
            if (!(r7 === r9)) { block = 1308; continue; }
            r8 = r6[37];
            block = 1401; continue;
          case 1308:
            r7 = r10[5];
            r24 = r7.jsx;
            r7 = r10[3];
            r22 = r7.Pressable;
            r7 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r7.style = r25;
            r7.onPress = r19;
            r7.accessibilityLabel = r17;
            r7.children = r9;
            r7 = Reflect.apply(r24, r1, [r22, r7]);
            r22 = r29.item;
            r0 = 33;
            r6[r0] = r22;
            r0 = 34;
            r6[r0] = r19;
            r0 = 35;
            r6[r0] = r17;
            r0 = 36;
            r6[r0] = r9;
            r0 = 37;
            r6[r0] = r7;
            r8 = r7;
          case 1401:
            if (r20 === r4) { block = 1687; continue; }
            r22 = r10[5];
            r17 = r22.jsxs;
            r9 = r22.Fragment;
            r25 = r22.jsx;
            r7 = r10[3];
            r24 = r7.Pressable;
            r19 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r7 = r29.item;
            r19.style = r7;
            r7 = make25329(r13);
            r19.onPress = r7;
            r28 = r22.jsxs;
            r7 = r10[4];
            r27 = r7.default;
            r26 = {style: null, children: null};
            r29 = r29.itemText;
            r26.style = r29;
            r30 = r20.name;
            if (r30) { block = 1507; continue; }
            r30 = r20.baseUrl;
          case 1507:
            r29 = ["‹ "];
            r29[1] = r30;
            r26.children = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r19.children = r26;
            r24 = Reflect.apply(r25, r1, [r24, r19]);
            r19 = [];
            r19[0] = r24;
            r24 = r20.models;
            r24 = r24.length;
            r0 = 0;
            if (r24 === r0) { block = 1589; continue; }
            r25 = r20.models;
            r24 = r25.map;
            r20 = make25330(r13);
            r20 = Reflect.apply(r24, r25, [r20]);
            block = 1665; continue;
          case 1589:
            r24 = r22.jsx;
            r22 = r7.default;
            r7 = {style: null, children: null};
            r25 = r10[9];
            r26 = r25.emptyText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r23.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r7.style = r25;
            r25 = "settings.localAgentChat.modelsEmpty";
            r25 = Reflect.apply(r21, r1, [r25]);
            r7.children = r25;
            r20 = Reflect.apply(r24, r1, [r22, r7]);
          case 1665:
            r7 = {children: null};
            r19[1] = r20;
            r7.children = r19;
            r7 = Reflect.apply(r17, r1, [r9, r7]);
            block = 1802; continue;
          case 1687:
            r9 = r18.length;
            r0 = 0;
            if (r9 === r0) { block = 1715; continue; }
            r17 = r18.map;
            r9 = make25328(r13);
            r9 = Reflect.apply(r17, r18, [r9]);
            block = 1799; continue;
          case 1715:
            r17 = r10[5];
            r19 = r17.jsx;
            r17 = r10[4];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r20 = r10[9];
            r22 = r20.emptyText;
            r20 = [];
            r20[0] = r22;
            r22 = {color: null};
            r23 = r23.textMuted;
            r22.color = r23;
            r20[1] = r22;
            r17.style = r20;
            r20 = "settings.localAgentChat.channelsEmpty";
            r20 = Reflect.apply(r21, r1, [r20]);
            r17.children = r20;
            r9 = Reflect.apply(r19, r1, [r18, r17]);
          case 1799:
            r7 = r9;
          case 1802:
            r4 = r5 !== r4;
            r5 = r6[38];
            if (!(r5 === r16)) { block = 1860; continue; }
            r5 = r6[39];
            if (!(r5 === r15)) { block = 1860; continue; }
            r5 = r6[40];
            if (!(r5 === r4)) { block = 1860; continue; }
            r5 = r6[41];
            if (!(r5 === r11)) { block = 1860; continue; }
            r5 = r6[42];
            if (!(r5 === r8)) { block = 1860; continue; }
            r5 = r6[43];
            if (!(r5 === r7)) { block = 1860; continue; }
            r9 = r6[44];
            block = 1965; continue;
          case 1860:
            r5 = r10[5];
            r17 = r5.jsxs;
            r5 = {visible: null, title: null, onCancel: null, scrollable: true, children: null};
            r5.visible = r4;
            r5.title = r11;
            r5.onCancel = r15;
            r18 = [];
            r18[0] = r8;
            r18[1] = r7;
            r5.children = r18;
            r5 = Reflect.apply(r17, r1, [r16, r5]);
            r0 = 38;
            r6[r0] = r16;
            r0 = 39;
            r6[r0] = r15;
            r0 = 40;
            r6[r0] = r4;
            r0 = 41;
            r6[r0] = r11;
            r0 = 42;
            r6[r0] = r8;
            r0 = 43;
            r6[r0] = r7;
            r0 = 44;
            r6[r0] = r5;
            r9 = r5;
          case 1965:
            r11 = r10[5];
            r7 = r11.jsxs;
            r6 = r11.Fragment;
            r5 = {children: null};
            r8 = [];
            r8[0] = r12;
            r12 = r11.jsx;
            r10 = r10[3];
            r11 = r10.View;
            r10 = {style: null, children: null};
            r10.style = r14;
            r15 = ["text", "image", "video"];
            r14 = r15.map;
            r13 = make25331(r13);
            r13 = Reflect.apply(r14, r15, [r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r8[1] = r10;
            r8[2] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F14613 · _temp2
  function make14613(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[11];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F14614 · _temp
  function make14614(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r4 = r3.baseUrl;
      r2 = r4.trim;
      r2 = Reflect.apply(r2, r4, []);
      if (r2) {
        r3 = r3.models;
        r3 = r3.length;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F25322
  function make25322(env) {
    return H.capture(function fn25322(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_channelId = value.channelId;
      return get_id === get_channelId;
    }, env);
  }

  // F25323 · t2
  function make25323(env) {
    return H.capture(function t2(arg1) {
      const value = env[9];
      value(null);
      const value2 = env[7];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F25324 · t3
  function make25324(env) {
    return H.capture(function t3() {
      const value = env[7];
      return value(null);
    }, env);
  }

  // F25325 · t4
  function make25325(env) {
    return H.capture(function t4(arg1) {
      const value = env[9];
      value(arg1);
      return void 0;
    }, env);
  }

  // F25326 · t5
  function make25326(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = r1[6];
            if (!r4) { block = 17; continue; }
            r6 = r1[8];
            if (r6) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r5 = arg1;
            r3 = r1[1];
            r2 = {channelId: null, model: null};
            r6 = r6.id;
            r2.channelId = r6;
            r2.model = r5;
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r4, r2]);
            r1 = r1[11];
            r1 = Reflect.apply(r1, r0, []);
            return r0;
        }
      }
    }, env);
  }

  // F25327 · t14
  function make25327(env) {
    return H.capture(function t14() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[6];
      if (r4) {
        r3 = r1[1];
        r0 = void 0;
        r2 = {channelId: "", model: ""};
        r2 = Reflect.apply(r3, r0, [r4, r2]);
      }
      r1 = r1[11];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F25328
  function make25328(env) {
    return H.capture(function fn25328(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r9 = H.scope(env);
      r1 = arg1;
      r9[0] = r1;
      r5 = env.p;
      r6 = r5[5];
      r4 = r6.jsx;
      r2 = r5[3];
      r3 = r2.Pressable;
      r2 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r8 = r7[4];
      r10 = r8.item;
      r2.style = r10;
      r9 = make33107(r9);
      r2.onPress = r9;
      r10 = r7[2];
      r7 = r1.name;
      if (!(r7)) {
        r7 = r1.baseUrl;
      }
      r9 = {name: null};
      r9.name = r7;
      r7 = "localAgentChat.model.selectChannelA11y";
      r0 = void 0;
      r7 = Reflect.apply(r10, r0, [r7, r9]);
      r2.accessibilityLabel = r7;
      r7 = r6.jsx;
      r5 = r5[4];
      r6 = r5.default;
      r5 = {style: null, numberOfLines: 1, children: null};
      r8 = r8.itemText;
      r5.style = r8;
      r8 = r1.name;
      if (!(r8)) {
        r8 = r1.baseUrl;
      }
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.id;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F25329 · onPress
  function make25329(env) {
    return H.capture(function onPress() {
      const value = env[9];
      return value(null);
    }, env);
  }

  // F25330
  function make25330(env) {
    return H.capture(function fn25330(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r11 = env;
      r7 = H.scope(env);
      r5 = arg1;
      r7[0] = r5;
      r15 = env.p;
      r10 = r15[5];
      r4 = r10.jsxs;
      r6 = r15[3];
      r3 = r6.Pressable;
      r2 = {style: null, onPress: null, accessibilityRole: "radio", accessibilityState: null, accessibilityLabel: null, children: null};
      r18 = r11[4];
      r9 = r18.item;
      r8 = [];
      r8[0] = r9;
      r16 = r15[9];
      r9 = r16.modelChoice;
      r8[1] = r9;
      r2.style = r8;
      r7 = make33108(r7);
      r2.onPress = r7;
      r12 = r11[14];
      r9 = r12.channelId;
      r7 = r11[8];
      r8 = r7.id;
      r0 = r9 === r8;
      if (r0) {
        r8 = r12.model;
        r0 = r8 === r5;
      }
      r8 = {checked: null};
      r8.checked = r0;
      r2.accessibilityState = r8;
      r17 = r11[2];
      r14 = {model: null};
      r9 = r15[0];
      r8 = r15[1];
      r13 = r8[6];
      r0 = void 0;
      r13 = Reflect.apply(r9, r0, [r13]);
      r13 = r13.stripModelGroup;
      r13 = Reflect.apply(r13, r0, [r5]);
      r14.model = r13;
      r13 = "localAgentChat.model.selectModelA11y";
      r13 = Reflect.apply(r17, r0, [r13, r14]);
      r2.accessibilityLabel = r13;
      r14 = r10.jsx;
      r13 = r6.View;
      r6 = {style: null, children: null};
      r16 = r16.rowCopy;
      r6.style = r16;
      r17 = r10.jsx;
      r15 = r15[4];
      r16 = r15.default;
      r15 = {style: null, numberOfLines: 1, children: null};
      r18 = r18.itemText;
      r15.style = r18;
      r18 = r8[6];
      r18 = Reflect.apply(r9, r0, [r18]);
      r18 = r18.stripModelGroup;
      r18 = Reflect.apply(r18, r0, [r5]);
      r15.children = r18;
      r15 = Reflect.apply(r17, r0, [r16, r15]);
      r6.children = r15;
      r13 = Reflect.apply(r14, r0, [r13, r6]);
      r6 = [];
      r6[0] = r13;
      r14 = r12.channelId;
      r13 = r7.id;
      r7 = null;
      if (!(!(r14 === r13))) {
        r12 = r12.model;
        r7 = null;
        if (!(!(r12 === r5))) {
          r10 = r10.jsx;
          r8 = r8[12];
          r8 = Reflect.apply(r9, r0, [r8]);
          r9 = r8.IconCheckOutline16;
          r8 = {size: 16, color: null};
          r11 = r11[3];
          r11 = r11.primary;
          r8.color = r11;
          r7 = Reflect.apply(r10, r0, [r9, r8]);
        }
      }
      r6[1] = r7;
      r2.children = r6;
      r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F25331
  function make25331(env) {
    return H.capture(function fn25331(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r14 = H.scope(env);
            r6 = arg1;
            r14[0] = r6;
            r12 = env.p;
            r13 = r12[5];
            r5 = r13.jsxs;
            r4 = r12[2];
            r4 = r4.default;
            r4 = r4.Fragment;
            r0 = 0;
            r7 = arg2;
            r1 = r7 > r0;
            r2 = null;
            r8 = null;
            if (!r1) { block = 128; continue; }
            r10 = r13.jsx;
            r7 = r12[3];
            r9 = r7.View;
            r7 = {style: null};
            r11 = r12[9];
            r15 = r11.separator;
            r11 = [];
            r11[0] = r15;
            r15 = {backgroundColor: null};
            r16 = r3[3];
            r16 = r16.border;
            r15.backgroundColor = r16;
            r11[1] = r15;
            r7.style = r11;
            r1 = void 0;
            r8 = Reflect.apply(r10, r1, [r9, r7]);
          case 128:
            r7 = [];
            r7[0] = r8;
            r10 = r13.jsxs;
            r11 = r12[3];
            r9 = r11.Pressable;
            r8 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r15 = r12[7];
            r8.style = r15;
            r14 = make33109(r14);
            r8.onPress = r14;
            r23 = r3[2];
            r22 = r12[6];
            r14 = r22[r6];
            r1 = void 0;
            r14 = Reflect.apply(r23, r1, [r14]);
            r8.accessibilityLabel = r14;
            r16 = r13.jsxs;
            r14 = r11.View;
            r11 = {style: null, children: null};
            r21 = r12[9];
            r15 = r21.rowCopy;
            r11.style = r15;
            r20 = r13.jsx;
            r18 = r12[4];
            r19 = r18.default;
            r17 = {style: null, children: null};
            r15 = r21.rowTitle;
            r24 = [];
            r24[0] = r15;
            r25 = {color: null};
            r15 = r3[3];
            r26 = r15.text;
            r25.color = r26;
            r24[1] = r25;
            r17.style = r24;
            r22 = r22[r6];
            r22 = Reflect.apply(r23, r1, [r22]);
            r17.children = r22;
            r19 = Reflect.apply(r20, r1, [r19, r17]);
            r17 = [];
            r17[0] = r19;
            r20 = r13.jsx;
            r19 = r18.default;
            r18 = {style: null, numberOfLines: 1, children: null};
            r22 = r21.subLine;
            r21 = [];
            r21[0] = r22;
            r22 = {color: null};
            r24 = r15.textMuted;
            r22.color = r24;
            r21[1] = r22;
            r18.style = r21;
            r22 = r3[0];
            r21 = r22[r6];
            r21 = r21.channelId;
            if (!r21) { block = 404; continue; }
            r21 = r22[r6];
            r21 = r21.model;
            if (r21) { block = 418; continue; }
          case 404:
            r21 = "settings.localAgentChat.automatic";
            r21 = Reflect.apply(r23, r1, [r21]);
            block = 602; continue;
          case 418:
            r22 = r22[r6];
            r26 = r3[5];
            r3 = "settings.localAgentChat.automatic";
            r25 = Reflect.apply(r23, r1, [r3]);
            r23 = H.scope(null);
            r23[0] = r22;
            r24 = r22.channelId;
            r3 = r25;
            if (!r24) { block = 599; continue; }
            r24 = r22.model;
            r3 = r25;
            if (!r24) { block = 599; continue; }
            r24 = r26.find;
            r23 = make25322(r23);
            r23 = Reflect.apply(r24, r26, [r23]);
            r2 = r23 == r2;
            r24 = void 0;
            if (r2) { block = 519; continue; }
            r28 = r23.models;
            r27 = r28.includes;
            r26 = r22.model;
            r24 = Reflect.apply(r27, r28, [r26]);
          case 519:
            r3 = r25;
            if (!r24) { block = 599; continue; }
            r26 = r23.name;
            if (r26) { block = 538; continue; }
            r26 = r23.baseUrl;
          case 538:
            r24 = r12[0];
            r23 = r12[1];
            r23 = r23[6];
            r23 = Reflect.apply(r24, r1, [r23]);
            r23 = r23.stripModelGroup;
            r22 = r22.model;
            r25 = Reflect.apply(r23, r1, [r22]);
            r22 = globalThis;
            r22 = H.globalValue("HermesInternal");
            r24 = r22.concat;
            r23 = " · ";
            r22 = "";
            r3 = Reflect.apply(r24, r22, [r26, r23, r25]);
          case 599:
            r21 = r3;
          case 602:
            r3 = {children: null};
            r18.children = r21;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r17[1] = r18;
            r11.children = r17;
            r14 = Reflect.apply(r16, r1, [r14, r11]);
            r11 = [];
            r11[0] = r14;
            r14 = r13.jsx;
            r13 = r12[0];
            r12 = r12[1];
            r12 = r12[12];
            r12 = Reflect.apply(r13, r1, [r12]);
            r13 = r12.IconChevronRightOutline14;
            r12 = {size: 14, color: null};
            r15 = r15.textMuted;
            r12.color = r15;
            r12 = Reflect.apply(r14, r1, [r13, r12]);
            r11[1] = r12;
            r8.children = r11;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r7[1] = r8;
            r3.children = r7;
            r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
            return r3;
        }
      }
    }, env);
  }

  // F33107 · onPress
  function make33107(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[12];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F33108 · onPress
  function make33108(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[13];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F33109 · onPress
  function make33109(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2079(void 0);
};
