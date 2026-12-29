// Metro 1270 · ChatHeader
module.exports = function(H) {
  // F1271
  function make1271(env) {
    return H.capture(function module1270(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make9780(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatHeaderCaptionProvider = make9778(scope);
      exports.default = make9779(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_default3 = value4.default;
      const get_createContext = get_default3.createContext;
      const value10 = Reflect.apply(get_createContext, get_default3, [null]);
      scope[6] = value10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value11 = {header: null, titleRow: null, sideSlot: null, centerSlot: null, rightSlot: null, actionRow: null, actionItem: null, crumb: null, captionStack: null, captionTitle: null, captionText: null};
      const value12 = {paddingHorizontal: null};
      const value13 = dependencies[10];
      const imported7 = metroRequire(value13);
      const get_TOP_BAR_HORIZONTAL_PADDING = imported7.TOP_BAR_HORIZONTAL_PADDING;
      value12.paddingHorizontal = get_TOP_BAR_HORIZONTAL_PADDING;
      value11.header = value12;
      const value14 = {flexDirection: "row", alignItems: "center", height: null, position: "relative"};
      const value15 = dependencies[10];
      const imported8 = metroRequire(value15);
      const get_TOP_BAR_CONTENT_HEIGHT = imported8.TOP_BAR_CONTENT_HEIGHT;
      value14.height = get_TOP_BAR_CONTENT_HEIGHT;
      value11.titleRow = value14;
      const value16 = {minWidth: null, alignItems: "flex-start", flexShrink: 0};
      const value17 = dependencies[10];
      const imported9 = metroRequire(value17);
      const get_TOP_BAR_CONTROL_SIZE = imported9.TOP_BAR_CONTROL_SIZE;
      value16.minWidth = get_TOP_BAR_CONTROL_SIZE;
      value11.sideSlot = value16;
      const value18 = {flex: 1, minWidth: 0, paddingHorizontal: 8};
      value11.centerSlot = value18;
      const value19 = {minWidth: null, alignItems: "flex-end", marginLeft: "auto", flexShrink: 0};
      const value20 = dependencies[10];
      const imported10 = metroRequire(value20);
      const get_TOP_BAR_CONTROL_SIZE2 = imported10.TOP_BAR_CONTROL_SIZE;
      value19.minWidth = get_TOP_BAR_CONTROL_SIZE2;
      value11.rightSlot = value19;
      const value21 = {flexDirection: "row", alignItems: "center", marginLeft: "auto"};
      value11.actionRow = value21;
      const value22 = {minWidth: null, paddingHorizontal: 2, alignItems: "center", justifyContent: "center"};
      const value23 = dependencies[10];
      const imported11 = metroRequire(value23);
      const get_TOP_BAR_CONTROL_SIZE3 = imported11.TOP_BAR_CONTROL_SIZE;
      value22.minWidth = get_TOP_BAR_CONTROL_SIZE3;
      value11.actionItem = value22;
      const value24 = {position: "absolute", left: null, right: null, minWidth: 0, fontSize: 14, fontWeight: "500", lineHeight: 20, textAlign: "center", paddingHorizontal: 12};
      const value25 = dependencies[10];
      const imported12 = metroRequire(value25);
      const get_TOP_BAR_CONTROL_SIZE4 = imported12.TOP_BAR_CONTROL_SIZE;
      value24.left = get_TOP_BAR_CONTROL_SIZE4;
      const value26 = dependencies[10];
      const imported13 = metroRequire(value26);
      const get_TOP_BAR_CONTROL_SIZE5 = imported13.TOP_BAR_CONTROL_SIZE;
      value24.right = get_TOP_BAR_CONTROL_SIZE5;
      value11.crumb = value24;
      const value27 = {position: "absolute", top: 0, bottom: 0, minWidth: 0, alignItems: "center", justifyContent: "center", paddingHorizontal: 12};
      value11.captionStack = value27;
      const value28 = {maxWidth: "100%", fontSize: 14, fontWeight: "500", lineHeight: 20, textAlign: "center"};
      value11.captionTitle = value28;
      const value29 = {maxWidth: "100%", fontSize: 11, lineHeight: 15, textAlign: "center"};
      value11.captionText = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value11]);
      scope[8] = value30;
      return void 0;
    }, env);
  }

  // F9778 · ChatHeaderCaptionProvider
  function make9778(env) {
    return H.capture(function ChatHeaderCaptionProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.value;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 70; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 70; continue; }
            r2 = r4[2];
            block = 132; continue;
          case 70:
            r7 = r3[5];
            r8 = r7.jsx;
            r3 = r3[6];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 132:
            return r2;
        }
      }
    }, env);
  }

  // F9779 · ChatHeader
  function make9779(env) {
    return H.capture(function ChatHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r22 = r6[0];
            r20 = r6[1];
            r7 = r20[5];
            r2 = void 0;
            r7 = Reflect.apply(r22, r2, [r7]);
            r7 = r7.c;
            r0 = 52;
            r7 = Reflect.apply(r7, r2, [r0]);
            r24 = r5.title;
            r29 = r5.left;
            r8 = r5.right;
            r34 = r5.actions;
            r31 = r5.center;
            r9 = r5.topInset;
            r33 = r5.background;
            r26 = r5.caption;
            r27 = r5.onPressCaption;
            r32 = r5.captionAccessibilityLabel;
            r5 = r20[6];
            r5 = Reflect.apply(r22, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r25 = r5.colors;
            r5 = r20[7];
            r5 = Reflect.apply(r22, r2, [r5]);
            r5 = r5.useSafeAreaInsets;
            r10 = Reflect.apply(r5, r2, []);
            r5 = r20[8];
            r5 = Reflect.apply(r22, r2, [r5]);
            r5 = r5.useDuoPosture;
            r5 = Reflect.apply(r5, r2, []);
            r30 = r5.active;
            r5 = r7[0];
            if (!(r5 === r30)) { block = 201; continue; }
            r11 = r7[1];
            r5 = r10.top;
            if (!(r11 === r5)) { block = 201; continue; }
            r5 = r7[2];
            if (!(r5 === r9)) { block = 201; continue; }
            r28 = r7[3];
            block = 291; continue;
          case 201:
            r5 = r20[9];
            r5 = Reflect.apply(r22, r2, [r5]);
            r11 = r5.getTopBarInset;
            r5 = r10.top;
            r12 = Reflect.apply(r11, r2, [r5]);
            r3 = null;
            r5 = r9;
            if (!(r5 == r3)) { block = 256; continue; }
            r11 = r20[9];
            r11 = Reflect.apply(r22, r2, [r11]);
            r11 = r11.duoTopInset;
            r5 = Reflect.apply(r11, r2, [r12, r30]);
          case 256:
            r0 = 0;
            r7[r0] = r30;
            r10 = r10.top;
            r0 = 1;
            r7[r0] = r10;
            r0 = 2;
            r7[r0] = r9;
            r0 = 3;
            r7[r0] = r5;
            r28 = r5;
          case 291:
            r5 = r6[2];
            r10 = r5.default;
            r9 = r10.useContext;
            r5 = r6[6];
            r9 = Reflect.apply(r9, r10, [r5]);
            r3 = null;
            if (!(r26 == r3)) { block = 339; continue; }
            r4 = r9 == r3;
            r5 = void 0;
            if (r4) { block = 336; continue; }
            r5 = r9.caption;
          case 336:
            r26 = r5;
          case 339:
            if (!(r27 == r3)) { block = 360; continue; }
            r4 = r9 == r3;
            r5 = void 0;
            if (r4) { block = 357; continue; }
            r5 = r9.onPress;
          case 357:
            r27 = r5;
          case 360:
            if (!(r32 == r3)) { block = 381; continue; }
            r4 = r9 == r3;
            r5 = void 0;
            if (r4) { block = 378; continue; }
            r5 = r9.accessibilityLabel;
          case 378:
            r32 = r5;
          case 381:
            r5 = r7[4];
            if (!(r5 === r34)) { block = 506; continue; }
            r5 = r7[5];
            if (!(r5 === r33)) { block = 506; continue; }
            r5 = r7[6];
            if (!(r5 === r32)) { block = 506; continue; }
            r5 = r7[7];
            if (!(r5 === r31)) { block = 506; continue; }
            r5 = r7[8];
            if (!(r5 === r30)) { block = 506; continue; }
            r5 = r7[9];
            if (!(r5 === r29)) { block = 506; continue; }
            r5 = r7[10];
            if (!(r5 === r28)) { block = 506; continue; }
            r5 = r7[11];
            if (!(r5 === r27)) { block = 506; continue; }
            r5 = r7[12];
            if (!(r5 === r26)) { block = 506; continue; }
            r5 = r7[13];
            if (!(r5 === r25)) { block = 506; continue; }
            r5 = r7[14];
            if (!(r5 === r24)) { block = 506; continue; }
            r16 = r7[15];
            r10 = r7[16];
            r17 = r7[17];
            r15 = r7[18];
            r14 = r7[19];
            r13 = r7[20];
            r12 = r7[21];
            r9 = r7[22];
            block = 1651; continue;
          case 506:
            r19 = r34;
            if (!(r19 == r3)) { block = 517; continue; }
            r19 = [];
          case 517:
            r18 = r19.filter;
            r5 = globalThis;
            r11 = H.globalValue("Boolean");
            r18 = Reflect.apply(r18, r19, [r11]);
            r11 = r20[10];
            r11 = Reflect.apply(r22, r2, [r11]);
            r11 = r11.TOP_BAR_CONTROL_SIZE;
            r21 = H.globalValue("Math");
            r19 = r21.max;
            r5 = r18.length;
            r0 = 1;
            r5 = Reflect.apply(r19, r21, [r0, r5]);
            r36 = r11 * r5;
            r35 = r6[3];
            r11 = r35.View;
            r5 = r20[10];
            r5 = Reflect.apply(r22, r2, [r5]);
            r5 = r5.TOP_BAR_CONTENT_HEIGHT;
            r21 = r28 + r5;
            r5 = r20[10];
            r5 = Reflect.apply(r22, r2, [r5]);
            r19 = r5.TOP_BAR_HORIZONTAL_PADDING;
            r0 = 0;
            r5 = 0;
            if (!r30) { block = 644; continue; }
            r20 = r20[9];
            r20 = Reflect.apply(r22, r2, [r20]);
            r5 = r20.DUO_CORNER_INSET;
          case 644:
            r20 = r19 + r5;
            r19 = r33;
            if (!(r19 == r3)) { block = 661; continue; }
            r19 = r25.background;
          case 661:
            r5 = r7[23];
            if (!(r5 === r28)) { block = 699; continue; }
            r5 = r7[24];
            if (!(r5 === r21)) { block = 699; continue; }
            r5 = r7[25];
            if (!(r5 === r20)) { block = 699; continue; }
            r5 = r7[26];
            if (!(r5 === r19)) { block = 699; continue; }
            r23 = r7[27];
            block = 785; continue;
          case 699:
            r5 = r6[8];
            r22 = r5.header;
            r5 = [];
            r5[0] = r22;
            r22 = {height: null, paddingTop: null, paddingLeft: null, backgroundColor: null};
            r22.height = r21;
            r22.paddingTop = r28;
            r22.paddingLeft = r20;
            r22.backgroundColor = r19;
            r5[1] = r22;
            r1 = 23;
            r7[r1] = r28;
            r1 = 24;
            r7[r1] = r21;
            r1 = 25;
            r7[r1] = r20;
            r1 = 26;
            r7[r1] = r19;
            r1 = 27;
            r7[r1] = r5;
            r23 = r5;
          case 785:
            r5 = r35.View;
            r38 = r6[8];
            r19 = r38.titleRow;
            r20 = r7[28];
            if (!(r20 === r29)) { block = 814; continue; }
            r20 = r7[29];
            block = 871; continue;
          case 814:
            r21 = r6[5];
            r37 = r21.jsx;
            r22 = r35.View;
            r21 = {style: null, children: null};
            r39 = r38.sideSlot;
            r21.style = r39;
            r21.children = r29;
            r21 = Reflect.apply(r37, r2, [r22, r21]);
            r1 = 28;
            r7[r1] = r29;
            r1 = 29;
            r7[r1] = r21;
            r20 = r21;
          case 871:
            r21 = r7[30];
            if (!(r21 === r32)) { block = 936; continue; }
            r21 = r7[31];
            if (!(r21 === r31)) { block = 936; continue; }
            r21 = r7[32];
            if (!(r21 === r27)) { block = 936; continue; }
            r21 = r7[33];
            if (!(r21 === r26)) { block = 936; continue; }
            r21 = r7[34];
            if (!(r21 === r36)) { block = 936; continue; }
            r21 = r7[35];
            if (!(r21 === r25)) { block = 936; continue; }
            r21 = r7[36];
            if (!(r21 === r24)) { block = 936; continue; }
            r21 = r7[37];
            block = 1426; continue;
          case 936:
            r37 = r6[5];
            if (r31) { block = 1331; continue; }
            if (r26) { block = 1037; continue; }
            r40 = r37.jsx;
            r22 = r6[4];
            r39 = r22.default;
            r22 = {style: null, numberOfLines: 1, children: null};
            r42 = r38.crumb;
            r41 = [];
            r41[0] = r42;
            r42 = {left: null, right: null, color: null};
            r42.left = r36;
            r42.right = r36;
            r43 = r25.text;
            r42.color = r43;
            r41[1] = r42;
            r22.style = r41;
            r22.children = r24;
            r22 = Reflect.apply(r40, r2, [r39, r22]);
            block = 1329; continue;
          case 1037:
            r41 = r37.jsxs;
            r40 = r35.View;
            r39 = {style: null, children: null};
            r43 = r38.captionStack;
            r42 = [];
            r42[0] = r43;
            r43 = {left: null, right: null};
            r43.left = r36;
            r43.right = r36;
            r42[1] = r43;
            r39.style = r42;
            r45 = r37.jsx;
            r43 = r6[4];
            r44 = r43.default;
            r42 = {style: null, numberOfLines: 1, children: null};
            r47 = r38.captionTitle;
            r46 = [];
            r46[0] = r47;
            r47 = {color: null};
            r48 = r25.text;
            r47.color = r48;
            r46[1] = r47;
            r42.style = r46;
            r42.children = r24;
            r44 = Reflect.apply(r45, r2, [r44, r42]);
            r42 = [];
            r42[0] = r44;
            r46 = r37.jsx;
            r45 = r43.default;
            if (r27) { block = 1240; continue; }
            r43 = {style: null, numberOfLines: 1, children: null};
            r47 = r38.captionText;
            r44 = [];
            r44[0] = r47;
            r47 = {color: null};
            r48 = r25.textMuted;
            r47.color = r48;
            r44[1] = r47;
            r43.style = r44;
            r43.children = r26;
            r43 = Reflect.apply(r46, r2, [r45, r43]);
            block = 1315; continue;
          case 1240:
            r44 = {style: null, numberOfLines: 1, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r48 = r38.captionText;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r49 = r25.textMuted;
            r48.color = r49;
            r47[1] = r48;
            r44.style = r47;
            r47 = r32;
            if (!(r47 == r3)) { block = 1297; continue; }
            r47 = r26;
          case 1297:
            r44.accessibilityLabel = r47;
            r44.onPress = r27;
            r44.children = r26;
            r43 = Reflect.apply(r46, r2, [r45, r44]);
          case 1315:
            r42[1] = r43;
            r39.children = r42;
            r22 = Reflect.apply(r41, r2, [r40, r39]);
          case 1329:
            block = 1367; continue;
          case 1331:
            r40 = r37.jsx;
            r39 = r35.View;
            r37 = {style: null, children: null};
            r41 = r38.centerSlot;
            r37.style = r41;
            r37.children = r31;
            r22 = Reflect.apply(r40, r2, [r39, r37]);
          case 1367:
            r1 = 30;
            r7[r1] = r32;
            r1 = 31;
            r7[r1] = r31;
            r1 = 32;
            r7[r1] = r27;
            r1 = 33;
            r7[r1] = r26;
            r1 = 34;
            r7[r1] = r36;
            r1 = 35;
            r7[r1] = r25;
            r1 = 36;
            r7[r1] = r24;
            r1 = 37;
            r7[r1] = r22;
            r21 = r22;
          case 1426:
            r22 = r18.length;
            r4 = r22 > r0;
            r22 = null;
            if (!r4) { block = 1494; continue; }
            r36 = r6[5];
            r37 = r36.jsx;
            r36 = r35.View;
            r35 = {style: null, children: null};
            r38 = r38.actionRow;
            r35.style = r38;
            r39 = r18.map;
            r38 = r6[7];
            r38 = Reflect.apply(r39, r18, [r38]);
            r35.children = r38;
            r22 = Reflect.apply(r37, r2, [r36, r35]);
          case 1494:
            r0 = 4;
            r7[r0] = r34;
            r0 = 5;
            r7[r0] = r33;
            r0 = 6;
            r7[r0] = r32;
            r0 = 7;
            r7[r0] = r31;
            r0 = 8;
            r7[r0] = r30;
            r0 = 9;
            r7[r0] = r29;
            r0 = 10;
            r7[r0] = r28;
            r0 = 11;
            r7[r0] = r27;
            r0 = 12;
            r7[r0] = r26;
            r0 = 13;
            r7[r0] = r25;
            r0 = 14;
            r7[r0] = r24;
            r0 = 15;
            r7[r0] = r5;
            r0 = 16;
            r7[r0] = r11;
            r0 = 17;
            r7[r0] = r18;
            r0 = 18;
            r7[r0] = r19;
            r0 = 19;
            r7[r0] = r20;
            r0 = 20;
            r7[r0] = r21;
            r0 = 21;
            r7[r0] = r22;
            r0 = 22;
            r7[r0] = r23;
            r12 = r22;
            r9 = r23;
            r13 = r21;
            r14 = r20;
            r15 = r19;
            r17 = r18;
            r10 = r11;
            r16 = r5;
          case 1651:
            r11 = r7[38];
            r5 = r17.length;
            if (!(r11 === r5)) { block = 1678; continue; }
            r5 = r7[39];
            if (!(r5 === r8)) { block = 1678; continue; }
            r11 = r7[40];
            block = 1773; continue;
          case 1678:
            r18 = r17.length;
            r0 = 0;
            r5 = null;
            if (!(r18 === r0)) { block = 1744; continue; }
            r5 = null;
            if (!r8) { block = 1744; continue; }
            r18 = r6[5];
            r20 = r18.jsx;
            r18 = r6[3];
            r19 = r18.View;
            r18 = {style: null, children: null};
            r21 = r6[8];
            r21 = r21.rightSlot;
            r18.style = r21;
            r18.children = r8;
            r5 = Reflect.apply(r20, r2, [r19, r18]);
          case 1744:
            r17 = r17.length;
            r0 = 38;
            r7[r0] = r17;
            r0 = 39;
            r7[r0] = r8;
            r0 = 40;
            r7[r0] = r5;
            r11 = r5;
          case 1773:
            r5 = r7[41];
            if (!(r5 === r16)) { block = 1827; continue; }
            r5 = r7[42];
            if (!(r5 === r15)) { block = 1827; continue; }
            r5 = r7[43];
            if (!(r5 === r14)) { block = 1827; continue; }
            r5 = r7[44];
            if (!(r5 === r13)) { block = 1827; continue; }
            r5 = r7[45];
            if (!(r5 === r12)) { block = 1827; continue; }
            r5 = r7[46];
            if (!(r5 === r11)) { block = 1827; continue; }
            r8 = r7[47];
            block = 1928; continue;
          case 1827:
            r5 = r6[5];
            r17 = r5.jsxs;
            r5 = {style: null, children: null};
            r5.style = r15;
            r18 = [];
            r18[0] = r14;
            r18[1] = r13;
            r18[2] = r12;
            r18[3] = r11;
            r5.children = r18;
            r5 = Reflect.apply(r17, r2, [r16, r5]);
            r0 = 41;
            r7[r0] = r16;
            r0 = 42;
            r7[r0] = r15;
            r0 = 43;
            r7[r0] = r14;
            r0 = 44;
            r7[r0] = r13;
            r0 = 45;
            r7[r0] = r12;
            r0 = 46;
            r7[r0] = r11;
            r0 = 47;
            r7[r0] = r5;
            r8 = r5;
          case 1928:
            r5 = r7[48];
            if (!(r5 === r10)) { block = 1958; continue; }
            r5 = r7[49];
            if (!(r5 === r9)) { block = 1958; continue; }
            r5 = r7[50];
            if (!(r5 === r8)) { block = 1958; continue; }
            r5 = r7[51];
            block = 2018; continue;
          case 1958:
            r6 = r6[5];
            r11 = r6.jsx;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 48;
            r7[r0] = r10;
            r0 = 49;
            r7[r0] = r9;
            r0 = 50;
            r7[r0] = r8;
            r0 = 51;
            r7[r0] = r6;
            r5 = r6;
          case 2018:
            return r5;
        }
      }
    }, env);
  }

  // F9780 · _temp
  function make9780(env) {
    return H.capture(function _temp(arg1, arg2) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = env[8];
      const get_actionItem = value4.actionItem;
      value3.style = get_actionItem;
      value3.children = arg1;
      return get_jsx(get_View, value3, arg2);
    }, env);
  }

  return make1271(void 0);
};
