// Metro 1934 · BrandBackgroundPreview
module.exports = function(H) {
  // F1935
  function make1935(env) {
    return H.capture(function module1934(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13611(scope);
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
      scope[6] = "settings.brand.backgroundPreviewSampleUser";
      scope[7] = "settings.brand.backgroundPreviewSampleAssistant";
      scope[8] = 12;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {root: null, header: null, headerTitle: null, body: null, messages: null, bubbleRow: null, rowUser: null, userCard: null, userText: null, assistantText: null, composer: null, composerCard: null, composerText: null};
      const value11 = {flex: 1};
      value10.root = value11;
      const value12 = {paddingHorizontal: null, justifyContent: "center"};
      const value13 = dependencies[12];
      const imported7 = metroRequire(value13);
      const get_TOP_BAR_HORIZONTAL_PADDING = imported7.TOP_BAR_HORIZONTAL_PADDING;
      value12.paddingHorizontal = get_TOP_BAR_HORIZONTAL_PADDING;
      value10.header = value12;
      const value14 = {fontSize: 16, fontWeight: "700"};
      value10.headerTitle = value14;
      const value15 = {flex: 1};
      value10.body = value15;
      const value16 = {flex: 1, paddingHorizontal: 16, paddingTop: 12};
      value10.messages = value16;
      const value17 = {marginBottom: 16, flexDirection: "row"};
      value10.bubbleRow = value17;
      const value18 = {justifyContent: "flex-end"};
      value10.rowUser = value18;
      const value19 = {borderRadius: 22, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 10, maxWidth: "82%"};
      value10.userCard = value19;
      const value20 = {fontSize: 15, lineHeight: 22};
      value10.userText = value20;
      const value21 = {fontSize: 15, lineHeight: 22, paddingRight: 24};
      value10.assistantText = value21;
      const value22 = {position: "absolute", left: 0, right: 0, bottom: 0, paddingHorizontal: 12, paddingTop: 8};
      value10.composer = value22;
      const value23 = {width: "100%", borderWidth: 1, borderRadius: 22, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 14};
      value10.composerCard = value23;
      const value24 = {fontSize: 15};
      value10.composerText = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[9] = value25;
      return void 0;
    }, env);
  }

  // F13611 · BrandBackgroundPreview
  function make13611(env) {
    return H.capture(function BrandBackgroundPreview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r11 = H.scope(env);
            r5 = arg1;
            r17 = r10[0];
            r4 = r10[1];
            r6 = r4[6];
            r1 = void 0;
            r6 = Reflect.apply(r17, r1, [r6]);
            r6 = r6.c;
            r0 = 95;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r5.visible;
            r19 = r5.scope;
            r9 = r5.onClose;
            r5 = r4[7];
            r5 = Reflect.apply(r17, r1, [r5]);
            r5 = r5.useT;
            r18 = Reflect.apply(r5, r1, []);
            r5 = r4[8];
            r5 = Reflect.apply(r17, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r13 = r5.colors;
            r5 = r4[9];
            r5 = Reflect.apply(r17, r1, [r5]);
            r5 = r5.useBrand;
            r16 = Reflect.apply(r5, r1, []);
            r5 = r4[10];
            r5 = Reflect.apply(r17, r1, [r5]);
            r5 = r5.useSafeAreaInsets;
            r8 = Reflect.apply(r5, r1, []);
            r11[0] = r8;
            r5 = r10[3];
            r12 = r5.useWindowDimensions;
            r12 = Reflect.apply(r12, r1, []);
            r12 = r12.height;
            r14 = r4[11];
            r14 = Reflect.apply(r17, r1, [r14]);
            r15 = r14.getTopBarInset;
            r14 = r8.top;
            r15 = Reflect.apply(r15, r1, [r14]);
            r14 = "page";
            r3 = r19 === r14;
            r21 = "transparent";
            r22 = r21;
            if (r3) { block = 209; continue; }
            r22 = r13.background;
          case 209:
            r14 = r4[12];
            r14 = Reflect.apply(r17, r1, [r14]);
            r14 = r14.TOP_BAR_CONTENT_HEIGHT;
            r19 = r15 + r14;
            r14 = r6[0];
            if (!(r14 === r22)) { block = 258; continue; }
            r14 = r6[1];
            if (!(r14 === r15)) { block = 258; continue; }
            r14 = r6[2];
            if (!(r14 === r19)) { block = 258; continue; }
            r20 = r6[3];
            block = 332; continue;
          case 258:
            r14 = r10[9];
            r23 = r14.header;
            r14 = [];
            r14[0] = r23;
            r23 = {height: null, paddingTop: null, backgroundColor: null};
            r23.height = r19;
            r23.paddingTop = r15;
            r23.backgroundColor = r22;
            r14[1] = r23;
            r0 = 0;
            r6[r0] = r22;
            r0 = 1;
            r6[r0] = r15;
            r0 = 2;
            r6[r0] = r19;
            r0 = 3;
            r6[r0] = r14;
            r20 = r14;
          case 332:
            if (r3) { block = 341; continue; }
            r21 = r13.background;
          case 341:
            r14 = r4[13];
            r14 = Reflect.apply(r17, r1, [r14]);
            r19 = r14.useSharedValue;
            r14 = r8.bottom;
            r2 = r10[8];
            r14 = r14 + r2;
            r19 = Reflect.apply(r19, r1, [r14]);
            r11[1] = r19;
            r14 = r6[4];
            if (!(r14 === r19)) { block = 408; continue; }
            r22 = r6[5];
            r14 = r8.bottom;
            if (!(r22 === r14)) { block = 408; continue; }
            r22 = r6[6];
            r14 = r6[7];
            block = 469; continue;
          case 408:
            r11 = make24524(r11);
            r23 = [];
            r23[0] = r19;
            r24 = r8.bottom;
            r23[1] = r24;
            r0 = 4;
            r6[r0] = r19;
            r24 = r8.bottom;
            r0 = 5;
            r6[r0] = r24;
            r0 = 6;
            r6[r0] = r11;
            r0 = 7;
            r6[r0] = r23;
            r14 = r23;
            r22 = r11;
          case 469:
            r11 = r10[2];
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r1, [r22, r14]);
            r11 = r6[8];
            if (!(r11 === r19)) { block = 553; continue; }
            r14 = r6[9];
            r11 = r16.backgroundComposer;
            if (!(r14 === r11)) { block = 553; continue; }
            r14 = r6[10];
            r11 = r16.backgroundUri;
            if (!(r14 === r11)) { block = 553; continue; }
            r11 = r6[11];
            if (!(r11 === r15)) { block = 553; continue; }
            r11 = r6[12];
            if (!(r11 === r3)) { block = 553; continue; }
            r11 = r6[13];
            if (!(r11 === r12)) { block = 553; continue; }
            r14 = r6[14];
            block = 710; continue;
          case 553:
            r22 = r16.backgroundUri;
            r11 = void 0;
            if (!r22) { block = 646; continue; }
            r22 = r16.backgroundComposer;
            r11 = void 0;
            if (!r22) { block = 646; continue; }
            r23 = r12;
            if (r3) { block = 625; continue; }
            r22 = globalThis;
            r25 = H.globalValue("Math");
            r24 = r25.max;
            r22 = r4[12];
            r22 = Reflect.apply(r17, r1, [r22]);
            r22 = r22.TOP_BAR_CONTENT_HEIGHT;
            r22 = r15 + r22;
            r22 = r12 - r22;
            r0 = 0;
            r23 = Reflect.apply(r24, r25, [r0, r22]);
          case 625:
            r22 = {surfaceHeight: null, belowCardHeight: null, anchorBottomInset: 0};
            r22.surfaceHeight = r23;
            r22.belowCardHeight = r19;
            r11 = r22;
          case 646:
            r0 = 8;
            r6[r0] = r19;
            r19 = r16.backgroundComposer;
            r0 = 9;
            r6[r0] = r19;
            r16 = r16.backgroundUri;
            r0 = 10;
            r6[r0] = r16;
            r0 = 11;
            r6[r0] = r15;
            r0 = 12;
            r6[r0] = r3;
            r0 = 13;
            r6[r0] = r12;
            r0 = 14;
            r6[r0] = r11;
            r14 = r11;
          case 710:
            r12 = r6[15];
            r11 = r13.background;
            if (!(r12 === r11)) { block = 730; continue; }
            r12 = r6[16];
            block = 791; continue;
          case 730:
            r11 = r10[9];
            r15 = r11.root;
            r11 = [];
            r11[0] = r15;
            r15 = {backgroundColor: null};
            r16 = r13.background;
            r15.backgroundColor = r16;
            r11[1] = r15;
            r15 = r13.background;
            r0 = 15;
            r6[r0] = r15;
            r0 = 16;
            r6[r0] = r11;
            r12 = r11;
          case 791:
            r11 = r6[17];
            if (!(r11 === r3)) { block = 805; continue; }
            r11 = r6[18];
            block = 859; continue;
          case 805:
            r15 = null;
            if (!r3) { block = 842; continue; }
            r16 = r10[5];
            r22 = r16.jsx;
            r16 = r4[14];
            r16 = Reflect.apply(r17, r1, [r16]);
            r19 = r16.ChatBackground;
            r16 = {};
            r15 = Reflect.apply(r22, r1, [r19, r16]);
          case 842:
            r0 = 17;
            r6[r0] = r3;
            r0 = 18;
            r6[r0] = r15;
            r11 = r15;
          case 859:
            r16 = r6[19];
            r15 = r13.text;
            if (!(r16 === r15)) { block = 878; continue; }
            r22 = r6[20];
            block = 937; continue;
          case 878:
            r15 = r10[9];
            r16 = r15.headerTitle;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r19 = r13.text;
            r16.color = r19;
            r15[1] = r16;
            r16 = r13.text;
            r0 = 19;
            r6[r0] = r16;
            r0 = 20;
            r6[r0] = r15;
            r22 = r15;
          case 937:
            r15 = r6[21];
            if (!(r15 === r18)) { block = 951; continue; }
            r16 = r6[22];
            block = 977; continue;
          case 951:
            r15 = "settings.brand.backgroundPreviewTitle";
            r15 = Reflect.apply(r18, r1, [r15]);
            r0 = 21;
            r6[r0] = r18;
            r0 = 22;
            r6[r0] = r15;
            r16 = r15;
          case 977:
            r15 = r6[23];
            if (!(r15 === r22)) { block = 999; continue; }
            r15 = r6[24];
            if (!(r15 === r16)) { block = 999; continue; }
            r19 = r6[25];
            block = 1065; continue;
          case 999:
            r15 = r10[5];
            r24 = r15.jsx;
            r15 = r10[4];
            r23 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r15.style = r22;
            r15.children = r16;
            r15 = Reflect.apply(r24, r1, [r23, r15]);
            r0 = 23;
            r6[r0] = r22;
            r0 = 24;
            r6[r0] = r16;
            r0 = 25;
            r6[r0] = r15;
            r19 = r15;
          case 1065:
            r15 = r6[26];
            if (!(r15 === r20)) { block = 1087; continue; }
            r15 = r6[27];
            if (!(r15 === r19)) { block = 1087; continue; }
            r16 = r6[28];
            block = 1145; continue;
          case 1087:
            r15 = r10[5];
            r23 = r15.jsx;
            r22 = r5.View;
            r15 = {style: null, children: null};
            r15.style = r20;
            r15.children = r19;
            r15 = Reflect.apply(r23, r1, [r22, r15]);
            r0 = 26;
            r6[r0] = r20;
            r0 = 27;
            r6[r0] = r19;
            r0 = 28;
            r6[r0] = r15;
            r16 = r15;
          case 1145:
            r15 = r6[29];
            if (!(r15 === r3)) { block = 1159; continue; }
            r22 = r6[30];
            block = 1213; continue;
          case 1159:
            r15 = null;
            if (r3) { block = 1196; continue; }
            r19 = r10[5];
            r23 = r19.jsx;
            r19 = r4[14];
            r19 = Reflect.apply(r17, r1, [r19]);
            r20 = r19.ChatBackground;
            r19 = {};
            r15 = Reflect.apply(r23, r1, [r20, r19]);
          case 1196:
            r0 = 29;
            r6[r0] = r3;
            r0 = 30;
            r6[r0] = r15;
            r22 = r15;
          case 1213:
            r19 = r6[31];
            r15 = globalThis;
            r23 = H.globalValue("Symbol");
            r20 = r23.for;
            r15 = "react.memo_cache_sentinel";
            r15 = Reflect.apply(r20, r23, [r15]);
            if (r19 === r15) { block = 1249; continue; }
            r27 = r6[31];
            block = 1287; continue;
          case 1249:
            r19 = r10[9];
            r20 = r19.bubbleRow;
            r15 = [];
            r15[0] = r20;
            r19 = r19.rowUser;
            r15[1] = r19;
            r0 = 31;
            r6[r0] = r15;
            r27 = r15;
          case 1287:
            r19 = r6[32];
            r15 = r13.surface;
            if (!(r19 === r15)) { block = 1306; continue; }
            r20 = r6[33];
            block = 1365; continue;
          case 1306:
            r15 = r10[9];
            r19 = r15.userCard;
            r15 = [];
            r15[0] = r19;
            r19 = {backgroundColor: null};
            r23 = r13.surface;
            r19.backgroundColor = r23;
            r15[1] = r19;
            r19 = r13.surface;
            r0 = 32;
            r6[r0] = r19;
            r0 = 33;
            r6[r0] = r15;
            r20 = r15;
          case 1365:
            r19 = r6[34];
            r15 = r13.text;
            if (!(r19 === r15)) { block = 1384; continue; }
            r24 = r6[35];
            block = 1443; continue;
          case 1384:
            r15 = r10[9];
            r19 = r15.userText;
            r15 = [];
            r15[0] = r19;
            r19 = {color: null};
            r23 = r13.text;
            r19.color = r23;
            r15[1] = r19;
            r19 = r13.text;
            r0 = 34;
            r6[r0] = r19;
            r0 = 35;
            r6[r0] = r15;
            r24 = r15;
          case 1443:
            r15 = r6[36];
            if (!(r15 === r18)) { block = 1457; continue; }
            r23 = r6[37];
            block = 1483; continue;
          case 1457:
            r15 = r10[6];
            r15 = Reflect.apply(r18, r1, [r15]);
            r0 = 36;
            r6[r0] = r18;
            r0 = 37;
            r6[r0] = r15;
            r23 = r15;
          case 1483:
            r15 = r6[38];
            if (!(r15 === r24)) { block = 1505; continue; }
            r15 = r6[39];
            if (!(r15 === r23)) { block = 1505; continue; }
            r19 = r6[40];
            block = 1567; continue;
          case 1505:
            r15 = r10[5];
            r26 = r15.jsx;
            r15 = r10[4];
            r25 = r15.default;
            r15 = {style: null, children: null};
            r15.style = r24;
            r15.children = r23;
            r15 = Reflect.apply(r26, r1, [r25, r15]);
            r0 = 38;
            r6[r0] = r24;
            r0 = 39;
            r6[r0] = r23;
            r0 = 40;
            r6[r0] = r15;
            r19 = r15;
          case 1567:
            r15 = r6[41];
            if (!(r15 === r20)) { block = 1589; continue; }
            r15 = r6[42];
            if (!(r15 === r19)) { block = 1589; continue; }
            r23 = r6[43];
            block = 1677; continue;
          case 1589:
            r26 = r10[5];
            r25 = r26.jsx;
            r24 = r5.View;
            r15 = {style: null, children: null};
            r15.style = r27;
            r28 = r26.jsx;
            r27 = r5.View;
            r26 = {style: null, children: null};
            r26.style = r20;
            r26.children = r19;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r15.children = r26;
            r15 = Reflect.apply(r25, r1, [r24, r15]);
            r0 = 41;
            r6[r0] = r20;
            r0 = 42;
            r6[r0] = r19;
            r0 = 43;
            r6[r0] = r15;
            r23 = r15;
          case 1677:
            r19 = r6[44];
            r15 = r13.text;
            if (!(r19 === r15)) { block = 1696; continue; }
            r24 = r6[45];
            block = 1755; continue;
          case 1696:
            r15 = r10[9];
            r19 = r15.assistantText;
            r15 = [];
            r15[0] = r19;
            r19 = {color: null};
            r20 = r13.text;
            r19.color = r20;
            r15[1] = r19;
            r19 = r13.text;
            r0 = 44;
            r6[r0] = r19;
            r0 = 45;
            r6[r0] = r15;
            r24 = r15;
          case 1755:
            r15 = r6[46];
            if (!(r15 === r18)) { block = 1769; continue; }
            r20 = r6[47];
            block = 1795; continue;
          case 1769:
            r15 = r10[7];
            r15 = Reflect.apply(r18, r1, [r15]);
            r0 = 46;
            r6[r0] = r18;
            r0 = 47;
            r6[r0] = r15;
            r20 = r15;
          case 1795:
            r15 = r6[48];
            if (!(r15 === r24)) { block = 1817; continue; }
            r15 = r6[49];
            if (!(r15 === r20)) { block = 1817; continue; }
            r19 = r6[50];
            block = 1919; continue;
          case 1817:
            r27 = r10[5];
            r26 = r27.jsx;
            r25 = r5.View;
            r15 = {style: null, children: null};
            r28 = r10[9];
            r28 = r28.bubbleRow;
            r15.style = r28;
            r29 = r27.jsx;
            r27 = r10[4];
            r28 = r27.default;
            r27 = {style: null, children: null};
            r27.style = r24;
            r27.children = r20;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r15.children = r27;
            r15 = Reflect.apply(r26, r1, [r25, r15]);
            r0 = 48;
            r6[r0] = r24;
            r0 = 49;
            r6[r0] = r20;
            r0 = 50;
            r6[r0] = r15;
            r19 = r15;
          case 1919:
            r15 = r6[51];
            if (!(r15 === r23)) { block = 1941; continue; }
            r15 = r6[52];
            if (!(r15 === r19)) { block = 1941; continue; }
            r20 = r6[53];
            block = 2020; continue;
          case 1941:
            r15 = r10[5];
            r25 = r15.jsxs;
            r24 = r5.View;
            r15 = {style: null, children: null};
            r26 = r10[9];
            r26 = r26.messages;
            r15.style = r26;
            r26 = [];
            r26[0] = r23;
            r26[1] = r19;
            r15.children = r26;
            r15 = Reflect.apply(r25, r1, [r24, r15]);
            r0 = 51;
            r6[r0] = r23;
            r0 = 52;
            r6[r0] = r19;
            r0 = 53;
            r6[r0] = r15;
            r20 = r15;
          case 2020:
            r15 = r6[54];
            if (!(r15 === r22)) { block = 2042; continue; }
            r15 = r6[55];
            if (!(r15 === r20)) { block = 2042; continue; }
            r15 = r6[56];
            block = 2121; continue;
          case 2042:
            r19 = r10[5];
            r24 = r19.jsxs;
            r23 = r5.View;
            r19 = {style: null, children: null};
            r25 = r10[9];
            r25 = r25.body;
            r19.style = r25;
            r25 = [];
            r25[0] = r22;
            r25[1] = r20;
            r19.children = r25;
            r19 = Reflect.apply(r24, r1, [r23, r19]);
            r0 = 54;
            r6[r0] = r22;
            r0 = 55;
            r6[r0] = r20;
            r0 = 56;
            r6[r0] = r19;
            r15 = r19;
          case 2121:
            r8 = r8.bottom;
            r20 = r8 + r2;
            r8 = r6[57];
            if (!(r8 === r21)) { block = 2152; continue; }
            r8 = r6[58];
            if (!(r8 === r20)) { block = 2152; continue; }
            r19 = r6[59];
            block = 2212; continue;
          case 2152:
            r8 = r10[9];
            r22 = r8.composer;
            r8 = [];
            r8[0] = r22;
            r22 = {paddingBottom: null, backgroundColor: null};
            r22.paddingBottom = r20;
            r22.backgroundColor = r21;
            r8[1] = r22;
            r0 = 57;
            r6[r0] = r21;
            r0 = 58;
            r6[r0] = r20;
            r0 = 59;
            r6[r0] = r8;
            r19 = r8;
          case 2212:
            if (r14) { block = 2223; continue; }
            r20 = r13.inputBg;
            block = 2229; continue;
          case 2223:
            r20 = r13.background;
          case 2229:
            r21 = r6[60];
            r8 = r13.border;
            if (!(r21 === r8)) { block = 2256; continue; }
            r8 = r6[61];
            if (!(r8 === r20)) { block = 2256; continue; }
            r21 = r6[62];
            block = 2326; continue;
          case 2256:
            r8 = r10[9];
            r22 = r8.composerCard;
            r8 = [];
            r8[0] = r22;
            r22 = {backgroundColor: null, borderColor: null};
            r22.backgroundColor = r20;
            r23 = r13.border;
            r22.borderColor = r23;
            r8[1] = r22;
            r22 = r13.border;
            r0 = 60;
            r6[r0] = r22;
            r0 = 61;
            r6[r0] = r20;
            r0 = 62;
            r6[r0] = r8;
            r21 = r8;
          case 2326:
            r8 = r6[63];
            if (!(r8 === r14)) { block = 2340; continue; }
            r20 = r6[64];
            block = 2404; continue;
          case 2340:
            r8 = null;
            if (!r14) { block = 2387; continue; }
            r22 = r10[5];
            r24 = r22.jsx;
            r22 = r4[14];
            r22 = Reflect.apply(r17, r1, [r22]);
            r23 = r22.ComposerCardWallpaper;
            r22 = {};
            r31 = r22;
            r30 = r14;
            r25 = H.spread(r31, r30);
            r8 = Reflect.apply(r24, r1, [r23, r22]);
          case 2387:
            r0 = 63;
            r6[r0] = r14;
            r0 = 64;
            r6[r0] = r8;
            r20 = r8;
          case 2404:
            r14 = r6[65];
            r8 = r13.placeholder;
            if (!(r14 === r8)) { block = 2423; continue; }
            r22 = r6[66];
            block = 2482; continue;
          case 2423:
            r8 = r10[9];
            r14 = r8.composerText;
            r8 = [];
            r8[0] = r14;
            r14 = {color: null};
            r23 = r13.placeholder;
            r14.color = r23;
            r8[1] = r14;
            r13 = r13.placeholder;
            r0 = 65;
            r6[r0] = r13;
            r0 = 66;
            r6[r0] = r8;
            r22 = r8;
          case 2482:
            r8 = r6[67];
            if (!(r8 === r18)) { block = 2496; continue; }
            r13 = r6[68];
            block = 2522; continue;
          case 2496:
            r8 = "settings.brand.backgroundPreviewComposer";
            r8 = Reflect.apply(r18, r1, [r8]);
            r0 = 67;
            r6[r0] = r18;
            r0 = 68;
            r6[r0] = r8;
            r13 = r8;
          case 2522:
            r8 = r6[69];
            if (!(r8 === r22)) { block = 2544; continue; }
            r8 = r6[70];
            if (!(r8 === r13)) { block = 2544; continue; }
            r14 = r6[71];
            block = 2610; continue;
          case 2544:
            r8 = r10[5];
            r24 = r8.jsx;
            r8 = r10[4];
            r23 = r8.default;
            r8 = {style: null, numberOfLines: 1, children: null};
            r8.style = r22;
            r8.children = r13;
            r8 = Reflect.apply(r24, r1, [r23, r8]);
            r0 = 69;
            r6[r0] = r22;
            r0 = 70;
            r6[r0] = r13;
            r0 = 71;
            r6[r0] = r8;
            r14 = r8;
          case 2610:
            r8 = r6[72];
            if (!(r8 === r21)) { block = 2640; continue; }
            r8 = r6[73];
            if (!(r8 === r20)) { block = 2640; continue; }
            r8 = r6[74];
            if (!(r8 === r14)) { block = 2640; continue; }
            r13 = r6[75];
            block = 2717; continue;
          case 2640:
            r8 = r10[5];
            r23 = r8.jsxs;
            r22 = r5.View;
            r8 = {style: null, children: null};
            r8.style = r21;
            r24 = [];
            r24[0] = r20;
            r24[1] = r14;
            r8.children = r24;
            r8 = Reflect.apply(r23, r1, [r22, r8]);
            r0 = 72;
            r6[r0] = r21;
            r0 = 73;
            r6[r0] = r20;
            r0 = 74;
            r6[r0] = r14;
            r0 = 75;
            r6[r0] = r8;
            r13 = r8;
          case 2717:
            r8 = r6[76];
            if (!(r8 === r19)) { block = 2739; continue; }
            r8 = r6[77];
            if (!(r8 === r13)) { block = 2739; continue; }
            r14 = r6[78];
            block = 2797; continue;
          case 2739:
            r8 = r10[5];
            r21 = r8.jsx;
            r20 = r5.View;
            r8 = {style: null, children: null};
            r8.style = r19;
            r8.children = r13;
            r8 = Reflect.apply(r21, r1, [r20, r8]);
            r0 = 76;
            r6[r0] = r19;
            r0 = 77;
            r6[r0] = r13;
            r0 = 78;
            r6[r0] = r8;
            r14 = r8;
          case 2797:
            r8 = r6[79];
            if (!(r8 === r18)) { block = 2811; continue; }
            r8 = r6[80];
            block = 2837; continue;
          case 2811:
            r13 = "settings.brand.backgroundPreviewClose";
            r13 = Reflect.apply(r18, r1, [r13]);
            r0 = 79;
            r6[r0] = r18;
            r0 = 80;
            r6[r0] = r13;
            r8 = r13;
          case 2837:
            r13 = r6[81];
            if (!(r13 === r9)) { block = 2859; continue; }
            r13 = r6[82];
            if (!(r13 === r8)) { block = 2859; continue; }
            r13 = r6[83];
            block = 2927; continue;
          case 2859:
            r18 = r10[5];
            r18 = r18.jsx;
            r4 = r4[15];
            r4 = Reflect.apply(r17, r1, [r4]);
            r17 = r4.ModalBackdrop;
            r4 = {onDismiss: null, accessibilityLabel: null};
            r4.onDismiss = r9;
            r4.accessibilityLabel = r8;
            r4 = Reflect.apply(r18, r1, [r17, r4]);
            r0 = 81;
            r6[r0] = r9;
            r0 = 82;
            r6[r0] = r8;
            r0 = 83;
            r6[r0] = r4;
            r13 = r4;
          case 2927:
            r4 = r6[84];
            if (!(r4 === r16)) { block = 2981; continue; }
            r4 = r6[85];
            if (!(r4 === r15)) { block = 2981; continue; }
            r4 = r6[86];
            if (!(r4 === r14)) { block = 2981; continue; }
            r4 = r6[87];
            if (!(r4 === r13)) { block = 2981; continue; }
            r4 = r6[88];
            if (!(r4 === r12)) { block = 2981; continue; }
            r4 = r6[89];
            if (!(r4 === r11)) { block = 2981; continue; }
            r8 = r6[90];
            block = 3091; continue;
          case 2981:
            r4 = r10[5];
            r18 = r4.jsxs;
            r17 = r5.View;
            r4 = {style: null, children: null};
            r4.style = r12;
            r19 = [];
            r19[0] = r11;
            r19[1] = r16;
            r19[2] = r15;
            r19[3] = r14;
            r19[4] = r13;
            r4.children = r19;
            r4 = Reflect.apply(r18, r1, [r17, r4]);
            r0 = 84;
            r6[r0] = r16;
            r0 = 85;
            r6[r0] = r15;
            r0 = 86;
            r6[r0] = r14;
            r0 = 87;
            r6[r0] = r13;
            r0 = 88;
            r6[r0] = r12;
            r0 = 89;
            r6[r0] = r11;
            r0 = 90;
            r6[r0] = r4;
            r8 = r4;
          case 3091:
            r4 = r6[91];
            if (!(r4 === r9)) { block = 3121; continue; }
            r4 = r6[92];
            if (!(r4 === r8)) { block = 3121; continue; }
            r4 = r6[93];
            if (!(r4 === r7)) { block = 3121; continue; }
            r4 = r6[94];
            block = 3195; continue;
          case 3121:
            r10 = r10[5];
            r11 = r10.jsx;
            r10 = r5.Modal;
            r5 = {visible: null, animationType: "fade", onRequestClose: null, statusBarTranslucent: true, children: null};
            r5.visible = r7;
            r5.onRequestClose = r9;
            r5.children = r8;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 91;
            r6[r0] = r9;
            r0 = 92;
            r6[r0] = r8;
            r0 = 93;
            r6[r0] = r7;
            r0 = 94;
            r6[r0] = r5;
            r4 = r5;
          case 3195:
            return r4;
        }
      }
    }, env);
  }

  // F24524 · t3
  function make24524(env) {
    return H.capture(function t3() {
      const value = env[1];
      const value2 = env[0];
      const get_bottom = value2.bottom;
      const get_p = env.p;
      const value3 = get_p[8];
      const value4 = get_bottom + value3;
      value.value = value4;
      return void 0;
    }, env);
  }

  return make1935(void 0);
};
