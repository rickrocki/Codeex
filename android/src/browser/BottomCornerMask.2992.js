// Metro 2992 · BottomCornerMask
module.exports = function(H) {
  // F2993
  function make2993(env) {
    return H.capture(function module2992(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BottomCornerMask = make19117(scope);
      exports.PreviewMenu = make19116(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[5];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[6];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {menu: null, quickActions: null, quickButton: null, forwardIcon: null, menuRow: null, menuScroll: null, menuNote: null, menuLabel: null, menuGroup: null, menuSep: null, menuCheck: null, menuDim: null, recentRow: null, recentLabel: null, recentRemove: null, recentRemoveText: null};
      const value13 = {position: "absolute", right: 8, top: 6, minWidth: 190, maxWidth: "95%", borderWidth: null, borderRadius: 12, borderCurve: "continuous", paddingVertical: 6, elevation: 12, shadowColor: null, shadowOpacity: 0.18, shadowRadius: 14, shadowOffset: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value13.borderWidth = get_hairlineWidth;
      const value14 = dependencies[15];
      const imported9 = metroRequire(value14);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value13.shadowColor = get_shadow;
      const value15 = {width: 0, height: 8};
      value13.shadowOffset = value15;
      value12.menu = value13;
      const value16 = {flexDirection: "row", paddingHorizontal: 6};
      value12.quickActions = value16;
      const value17 = {flex: 1, minWidth: 40, height: 40, alignItems: "center", justifyContent: "center"};
      value12.quickButton = value17;
      const value18 = {transform: null};
      const value19 = [];
      const value20 = {rotate: "180deg"};
      value19[0] = value20;
      value18.transform = value19;
      value12.forwardIcon = value18;
      const value21 = {flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 9};
      value12.menuRow = value21;
      const value22 = {paddingVertical: 0};
      value12.menuScroll = value22;
      const value23 = {fontSize: 10, paddingHorizontal: 10, paddingBottom: 6, marginTop: -4};
      value12.menuNote = value23;
      const value24 = {fontSize: 13, flexShrink: 1, minWidth: 0};
      value12.menuLabel = value24;
      const value25 = {fontSize: 10, paddingHorizontal: 10, paddingTop: 4, paddingBottom: 2};
      value12.menuGroup = value25;
      const value26 = {height: null, marginVertical: 4, marginHorizontal: 6};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value26.height = get_hairlineWidth2;
      value12.menuSep = value26;
      const value27 = {width: 16, alignItems: "center"};
      value12.menuCheck = value27;
      const value28 = {marginLeft: "auto", fontSize: 11};
      value12.menuDim = value28;
      const value29 = {flexDirection: "row", alignItems: "center"};
      value12.recentRow = value29;
      const value30 = {flex: 1, flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 9};
      value12.recentLabel = value30;
      const value31 = {paddingHorizontal: 10, paddingVertical: 9};
      value12.recentRemove = value31;
      const value32 = {fontSize: 15, lineHeight: 15};
      value12.recentRemoveText = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[6] = value33;
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_create2 = get_StyleSheet4.create;
      const value34 = {cornerMask: null, cornerBottomLeft: null, cornerBottomRight: null};
      const value35 = {position: "absolute", bottom: 0, width: null, height: null};
      const value36 = dependencies[16];
      const imported10 = metroRequire(value36);
      const get_PAGE_CARD_RADIUS = imported10.PAGE_CARD_RADIUS;
      value35.width = get_PAGE_CARD_RADIUS;
      const value37 = dependencies[16];
      const imported11 = metroRequire(value37);
      const get_PAGE_CARD_RADIUS2 = imported11.PAGE_CARD_RADIUS;
      value35.height = get_PAGE_CARD_RADIUS2;
      value34.cornerMask = value35;
      const value38 = {left: 0};
      value34.cornerBottomLeft = value38;
      const value39 = {right: 0};
      value34.cornerBottomRight = value39;
      const value40 = Reflect.apply(get_create2, get_StyleSheet4, [value34]);
      scope[7] = value40;
      return void 0;
    }, env);
  }

  // F19116 · PreviewMenu
  function make19116(env) {
    return H.capture(function PreviewMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r36 = H.scope(env);
            r5 = arg1;
            r37 = r6[0];
            r12 = r6[1];
            r7 = r12[7];
            r2 = void 0;
            r7 = Reflect.apply(r37, r2, [r7]);
            r7 = r7.c;
            r0 = 192;
            r7 = Reflect.apply(r7, r2, [r0]);
            r10 = r5.pageUrl;
            r36[0] = r10;
            r39 = r5.canGoForward;
            r13 = r5.viewport;
            r36[1] = r13;
            r28 = r5.recents;
            r17 = r5.annotating;
            r14 = r5.desktopUa;
            r11 = r5.erudaOn;
            r16 = r5.canAnnotate;
            r20 = r5.onToggleFullscreen;
            r25 = r5.onGoForward;
            r19 = r5.onToggleAnnotate;
            r15 = r5.onApplyViewport;
            r36[2] = r15;
            r24 = r5.onCopyAddress;
            r38 = r5.onOpenExternal;
            r26 = r5.onOpenFind;
            r34 = r5.onToggleDesktopUa;
            r35 = r5.onToggleEruda;
            r32 = r5.onShowDebugHint;
            r30 = r5.onOpenRecent;
            r36[3] = r30;
            r29 = r5.onRemoveRecent;
            r36[4] = r29;
            r33 = r5.canDebugConnect;
            r21 = r5.onHint;
            r36[5] = r21;
            r5 = r12[8];
            r5 = Reflect.apply(r37, r2, [r5]);
            r5 = r5.useT;
            r8 = Reflect.apply(r5, r2, []);
            r36[6] = r8;
            r5 = r12[9];
            r5 = Reflect.apply(r37, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r31 = r5.colors;
            r36[7] = r31;
            r5 = r12[10];
            r5 = Reflect.apply(r37, r2, [r5]);
            r5 = r5.useWindowSize;
            r5 = Reflect.apply(r5, r2, []);
            r23 = r5.height;
            r5 = globalThis;
            r18 = H.globalValue("Math");
            r9 = r18.max;
            r22 = H.globalValue("Math");
            r5 = r22.min;
            r0 = 0.62;
            r1 = r23 * r0;
            r0 = 560;
            r5 = Reflect.apply(r5, r22, [r0, r1]);
            r0 = 240;
            r18 = Reflect.apply(r9, r18, [r0, r5]);
            r9 = r7[0];
            r5 = r31.border;
            if (!(r9 === r5)) { block = 361; continue; }
            r9 = r7[1];
            r5 = r31.surface;
            if (!(r9 === r5)) { block = 361; continue; }
            r9 = r7[2];
            block = 440; continue;
          case 361:
            r5 = r6[6];
            r22 = r5.menu;
            r5 = [];
            r5[0] = r22;
            r22 = {backgroundColor: null, borderColor: null};
            r23 = r31.surface;
            r22.backgroundColor = r23;
            r23 = r31.border;
            r22.borderColor = r23;
            r5[1] = r22;
            r22 = r31.border;
            r0 = 0;
            r7[r0] = r22;
            r22 = r31.surface;
            r0 = 1;
            r7[r0] = r22;
            r0 = 2;
            r7[r0] = r5;
            r9 = r5;
          case 440:
            r5 = r7[3];
            if (!(r5 === r18)) { block = 454; continue; }
            r27 = r7[4];
            block = 481; continue;
          case 454:
            r5 = {maxHeight: null};
            r5.maxHeight = r18;
            r0 = 3;
            r7[r0] = r18;
            r0 = 4;
            r7[r0] = r5;
            r27 = r5;
          case 481:
            r5 = r7[5];
            if (!(r5 === r8)) { block = 495; continue; }
            r22 = r7[6];
            block = 521; continue;
          case 495:
            r5 = "previewBrowser.copyAddress";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 5;
            r7[r0] = r8;
            r0 = 6;
            r7[r0] = r5;
            r22 = r5;
          case 521:
            if (r10) { block = 531; continue; }
            r23 = r31.textMuted;
            block = 536; continue;
          case 531:
            r23 = r31.text;
          case 536:
            r5 = r7[7];
            if (!(r5 === r23)) { block = 550; continue; }
            r18 = r7[8];
            block = 611; continue;
          case 550:
            r5 = r6[5];
            r41 = r5.jsx;
            r5 = r12[11];
            r5 = Reflect.apply(r37, r2, [r5]);
            r40 = r5.IconCopyOutline16;
            r5 = {size: 16, color: null};
            r5.color = r23;
            r5 = Reflect.apply(r41, r2, [r40, r5]);
            r0 = 7;
            r7[r0] = r23;
            r0 = 8;
            r7[r0] = r5;
            r18 = r5;
          case 611:
            r5 = r7[9];
            if (!(r5 === r24)) { block = 649; continue; }
            r5 = r7[10];
            if (!(r5 === r10)) { block = 649; continue; }
            r5 = r7[11];
            if (!(r5 === r22)) { block = 649; continue; }
            r5 = r7[12];
            if (!(r5 === r18)) { block = 649; continue; }
            r23 = r7[13];
            block = 713; continue;
          case 649:
            r5 = {label: null, action: null, enabled: null, icon: null};
            r5.label = r22;
            r5.action = r24;
            r5.enabled = r10;
            r5.icon = r18;
            r0 = 9;
            r7[r0] = r24;
            r0 = 10;
            r7[r0] = r10;
            r0 = 11;
            r7[r0] = r22;
            r0 = 12;
            r7[r0] = r18;
            r0 = 13;
            r7[r0] = r5;
            r23 = r5;
          case 713:
            r5 = r7[14];
            if (!(r5 === r8)) { block = 727; continue; }
            r24 = r7[15];
            block = 753; continue;
          case 727:
            r5 = "previewBrowser.forward";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 14;
            r7[r0] = r8;
            r0 = 15;
            r7[r0] = r5;
            r24 = r5;
          case 753:
            if (r39) { block = 763; continue; }
            r22 = r31.textMuted;
            block = 768; continue;
          case 763:
            r22 = r31.text;
          case 768:
            r5 = r7[16];
            if (!(r5 === r22)) { block = 782; continue; }
            r18 = r7[17];
            block = 887; continue;
          case 782:
            r42 = r6[5];
            r41 = r42.jsx;
            r5 = r6[2];
            r40 = r5.View;
            r5 = {style: null, children: null};
            r43 = r6[6];
            r43 = r43.forwardIcon;
            r5.style = r43;
            r44 = r42.jsx;
            r42 = r12[11];
            r42 = Reflect.apply(r37, r2, [r42]);
            r43 = r42.IconArrowLeftOutline18;
            r42 = {size: 18, color: null};
            r42.color = r22;
            r42 = Reflect.apply(r44, r2, [r43, r42]);
            r5.children = r42;
            r5 = Reflect.apply(r41, r2, [r40, r5]);
            r0 = 16;
            r7[r0] = r22;
            r0 = 17;
            r7[r0] = r5;
            r18 = r5;
          case 887:
            r5 = r7[18];
            if (!(r5 === r39)) { block = 925; continue; }
            r5 = r7[19];
            if (!(r5 === r25)) { block = 925; continue; }
            r5 = r7[20];
            if (!(r5 === r24)) { block = 925; continue; }
            r5 = r7[21];
            if (!(r5 === r18)) { block = 925; continue; }
            r22 = r7[22];
            block = 989; continue;
          case 925:
            r5 = {label: null, action: null, enabled: null, icon: null};
            r5.label = r24;
            r5.action = r25;
            r5.enabled = r39;
            r5.icon = r18;
            r0 = 18;
            r7[r0] = r39;
            r0 = 19;
            r7[r0] = r25;
            r0 = 20;
            r7[r0] = r24;
            r0 = 21;
            r7[r0] = r18;
            r0 = 22;
            r7[r0] = r5;
            r22 = r5;
          case 989:
            r5 = r7[23];
            if (!(r5 === r8)) { block = 1003; continue; }
            r24 = r7[24];
            block = 1029; continue;
          case 1003:
            r5 = "previewBrowser.find";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 23;
            r7[r0] = r8;
            r0 = 24;
            r7[r0] = r5;
            r24 = r5;
          case 1029:
            if (r10) { block = 1039; continue; }
            r25 = r31.textMuted;
            block = 1044; continue;
          case 1039:
            r25 = r31.text;
          case 1044:
            r5 = r7[25];
            if (!(r5 === r25)) { block = 1058; continue; }
            r18 = r7[26];
            block = 1119; continue;
          case 1058:
            r5 = r6[5];
            r40 = r5.jsx;
            r5 = r12[11];
            r5 = Reflect.apply(r37, r2, [r5]);
            r39 = r5.IconSearchOutline14;
            r5 = {size: 16, color: null};
            r5.color = r25;
            r5 = Reflect.apply(r40, r2, [r39, r5]);
            r0 = 25;
            r7[r0] = r25;
            r0 = 26;
            r7[r0] = r5;
            r18 = r5;
          case 1119:
            r5 = r7[27];
            if (!(r5 === r26)) { block = 1157; continue; }
            r5 = r7[28];
            if (!(r5 === r10)) { block = 1157; continue; }
            r5 = r7[29];
            if (!(r5 === r24)) { block = 1157; continue; }
            r5 = r7[30];
            if (!(r5 === r18)) { block = 1157; continue; }
            r25 = r7[31];
            block = 1221; continue;
          case 1157:
            r5 = {label: null, action: null, enabled: null, icon: null};
            r5.label = r24;
            r5.action = r26;
            r5.enabled = r10;
            r5.icon = r18;
            r0 = 27;
            r7[r0] = r26;
            r0 = 28;
            r7[r0] = r10;
            r0 = 29;
            r7[r0] = r24;
            r0 = 30;
            r7[r0] = r18;
            r0 = 31;
            r7[r0] = r5;
            r25 = r5;
          case 1221:
            r5 = r7[32];
            if (!(r5 === r8)) { block = 1235; continue; }
            r26 = r7[33];
            block = 1261; continue;
          case 1235:
            r5 = "previewBrowser.openExternal";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 32;
            r7[r0] = r8;
            r0 = 33;
            r7[r0] = r5;
            r26 = r5;
          case 1261:
            if (r10) { block = 1271; continue; }
            r24 = r31.textMuted;
            block = 1276; continue;
          case 1271:
            r24 = r31.text;
          case 1276:
            r5 = r7[34];
            if (!(r5 === r24)) { block = 1290; continue; }
            r18 = r7[35];
            block = 1351; continue;
          case 1290:
            r5 = r6[5];
            r40 = r5.jsx;
            r5 = r12[11];
            r5 = Reflect.apply(r37, r2, [r5]);
            r39 = r5.IconGlobeOutline18;
            r5 = {size: 18, color: null};
            r5.color = r24;
            r5 = Reflect.apply(r40, r2, [r39, r5]);
            r0 = 34;
            r7[r0] = r24;
            r0 = 35;
            r7[r0] = r5;
            r18 = r5;
          case 1351:
            r5 = r7[36];
            if (!(r5 === r38)) { block = 1389; continue; }
            r5 = r7[37];
            if (!(r5 === r10)) { block = 1389; continue; }
            r5 = r7[38];
            if (!(r5 === r26)) { block = 1389; continue; }
            r5 = r7[39];
            if (!(r5 === r18)) { block = 1389; continue; }
            r24 = r7[40];
            block = 1453; continue;
          case 1389:
            r5 = {label: null, action: null, enabled: null, icon: null};
            r5.label = r26;
            r5.action = r38;
            r5.enabled = r10;
            r5.icon = r18;
            r0 = 36;
            r7[r0] = r38;
            r0 = 37;
            r7[r0] = r10;
            r0 = 38;
            r7[r0] = r26;
            r0 = 39;
            r7[r0] = r18;
            r0 = 40;
            r7[r0] = r5;
            r24 = r5;
          case 1453:
            r5 = r7[41];
            if (!(r5 === r25)) { block = 1491; continue; }
            r5 = r7[42];
            if (!(r5 === r24)) { block = 1491; continue; }
            r5 = r7[43];
            if (!(r5 === r23)) { block = 1491; continue; }
            r5 = r7[44];
            if (!(r5 === r22)) { block = 1491; continue; }
            r18 = r7[45];
            block = 1549; continue;
          case 1491:
            r5 = [];
            r5[0] = r23;
            r5[1] = r22;
            r5[2] = r25;
            r5[3] = r24;
            r0 = 41;
            r7[r0] = r25;
            r0 = 42;
            r7[r0] = r24;
            r0 = 43;
            r7[r0] = r23;
            r0 = 44;
            r7[r0] = r22;
            r0 = 45;
            r7[r0] = r5;
            r18 = r5;
          case 1549:
            r5 = r7[46];
            if (!(r5 === r21)) { block = 1571; continue; }
            r5 = r7[47];
            if (!(r5 === r18)) { block = 1571; continue; }
            r26 = r7[48];
            block = 1658; continue;
          case 1571:
            r5 = r6[5];
            r23 = r5.jsx;
            r5 = r6[2];
            r22 = r5.View;
            r5 = {style: null, children: null};
            r24 = r6[6];
            r24 = r24.quickActions;
            r5.style = r24;
            r25 = r18.map;
            r24 = make30140(r36);
            r24 = Reflect.apply(r25, r18, [r24]);
            r5.children = r24;
            r5 = Reflect.apply(r23, r2, [r22, r5]);
            r0 = 46;
            r7[r0] = r21;
            r0 = 47;
            r7[r0] = r18;
            r0 = 48;
            r7[r0] = r5;
            r26 = r5;
          case 1658:
            r18 = r7[49];
            r5 = r31.border;
            if (!(r18 === r5)) { block = 1677; continue; }
            r25 = r7[50];
            block = 1770; continue;
          case 1677:
            r5 = r6[5];
            r21 = r5.jsx;
            r5 = r6[2];
            r18 = r5.View;
            r5 = {style: null};
            r22 = r6[6];
            r23 = r22.menuSep;
            r22 = [];
            r22[0] = r23;
            r23 = {backgroundColor: null};
            r24 = r31.border;
            r23.backgroundColor = r24;
            r22[1] = r23;
            r5.style = r22;
            r5 = Reflect.apply(r21, r2, [r18, r5]);
            r18 = r31.border;
            r0 = 49;
            r7[r0] = r18;
            r0 = 50;
            r7[r0] = r5;
            r25 = r5;
          case 1770:
            r3 = !r10;
            if (r10) { block = 1783; continue; }
            r18 = r31.textMuted;
            block = 1788; continue;
          case 1783:
            r18 = r31.text;
          case 1788:
            r5 = r7[51];
            if (!(r5 === r18)) { block = 1802; continue; }
            r22 = r7[52];
            block = 1851; continue;
          case 1802:
            r5 = r6[6];
            r21 = r5.menuLabel;
            r5 = [];
            r5[0] = r21;
            r21 = {color: null};
            r21.color = r18;
            r5[1] = r21;
            r0 = 51;
            r7[r0] = r18;
            r0 = 52;
            r7[r0] = r5;
            r22 = r5;
          case 1851:
            r5 = r7[53];
            if (!(r5 === r8)) { block = 1865; continue; }
            r21 = r7[54];
            block = 1891; continue;
          case 1865:
            r5 = "previewBrowser.fullscreen";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 53;
            r7[r0] = r8;
            r0 = 54;
            r7[r0] = r5;
            r21 = r5;
          case 1891:
            r5 = r7[55];
            if (!(r5 === r22)) { block = 1913; continue; }
            r5 = r7[56];
            if (!(r5 === r21)) { block = 1913; continue; }
            r18 = r7[57];
            block = 1979; continue;
          case 1913:
            r5 = r6[5];
            r24 = r5.jsx;
            r5 = r6[4];
            r23 = r5.default;
            r5 = {numberOfLines: 1, style: null, children: null};
            r5.style = r22;
            r5.children = r21;
            r5 = Reflect.apply(r24, r2, [r23, r5]);
            r0 = 55;
            r7[r0] = r22;
            r0 = 56;
            r7[r0] = r21;
            r0 = 57;
            r7[r0] = r5;
            r18 = r5;
          case 1979:
            r5 = r7[58];
            if (!(r5 === r20)) { block = 2009; continue; }
            r5 = r7[59];
            if (!(r5 === r3)) { block = 2009; continue; }
            r5 = r7[60];
            if (!(r5 === r18)) { block = 2009; continue; }
            r24 = r7[61];
            block = 2100; continue;
          case 2009:
            r5 = r6[5];
            r22 = r5.jsx;
            r5 = r6[2];
            r21 = r5.Pressable;
            r5 = {style: null, accessibilityRole: "button", disabled: null, onPress: null, children: null};
            r23 = r6[6];
            r23 = r23.menuRow;
            r5.style = r23;
            r5.disabled = r3;
            r5.onPress = r20;
            r5.children = r18;
            r5 = Reflect.apply(r22, r2, [r21, r5]);
            r0 = 58;
            r7[r0] = r20;
            r0 = 59;
            r7[r0] = r3;
            r0 = 60;
            r7[r0] = r18;
            r0 = 61;
            r7[r0] = r5;
            r24 = r5;
          case 2100:
            r18 = r7[62];
            r5 = r31.border;
            if (!(r18 === r5)) { block = 2119; continue; }
            r23 = r7[63];
            block = 2212; continue;
          case 2119:
            r5 = r6[5];
            r20 = r5.jsx;
            r5 = r6[2];
            r18 = r5.View;
            r5 = {style: null};
            r21 = r6[6];
            r22 = r21.menuSep;
            r21 = [];
            r21[0] = r22;
            r22 = {backgroundColor: null};
            r38 = r31.border;
            r22.backgroundColor = r38;
            r21[1] = r22;
            r5.style = r21;
            r5 = Reflect.apply(r20, r2, [r18, r5]);
            r18 = r31.border;
            r0 = 62;
            r7[r0] = r18;
            r0 = 63;
            r7[r0] = r5;
            r23 = r5;
          case 2212:
            r5 = r7[64];
            if (!(r5 === r17)) { block = 2226; continue; }
            r18 = r7[65];
            block = 2253; continue;
          case 2226:
            r5 = {selected: null};
            r5.selected = r17;
            r0 = 64;
            r7[r0] = r17;
            r0 = 65;
            r7[r0] = r5;
            r18 = r5;
          case 2253:
            r3 = !r10;
            if (!r10) { block = 2262; continue; }
            r3 = !r16;
          case 2262:
            if (!r10) { block = 2268; continue; }
            if (r16) { block = 2275; continue; }
          case 2268:
            r20 = r31.textMuted;
            block = 2280; continue;
          case 2275:
            r20 = r31.text;
          case 2280:
            r5 = r7[66];
            if (!(r5 === r20)) { block = 2294; continue; }
            r21 = r7[67];
            block = 2343; continue;
          case 2294:
            r5 = r6[6];
            r22 = r5.menuLabel;
            r5 = [];
            r5[0] = r22;
            r22 = {color: null};
            r22.color = r20;
            r5[1] = r22;
            r0 = 66;
            r7[r0] = r20;
            r0 = 67;
            r7[r0] = r5;
            r21 = r5;
          case 2343:
            r5 = r7[68];
            if (!(r5 === r17)) { block = 2365; continue; }
            r5 = r7[69];
            if (!(r5 === r8)) { block = 2365; continue; }
            r20 = r7[70];
            block = 2412; continue;
          case 2365:
            if (r17) { block = 2379; continue; }
            r5 = "previewBrowser.annotate";
            r5 = Reflect.apply(r8, r2, [r5]);
            block = 2388; continue;
          case 2379:
            r22 = "previewBrowser.annotateExit";
            r5 = Reflect.apply(r8, r2, [r22]);
          case 2388:
            r0 = 68;
            r7[r0] = r17;
            r0 = 69;
            r7[r0] = r8;
            r0 = 70;
            r7[r0] = r5;
            r20 = r5;
          case 2412:
            r5 = r7[71];
            if (!(r5 === r21)) { block = 2434; continue; }
            r5 = r7[72];
            if (!(r5 === r20)) { block = 2434; continue; }
            r17 = r7[73];
            block = 2500; continue;
          case 2434:
            r5 = r6[5];
            r38 = r5.jsx;
            r5 = r6[4];
            r22 = r5.default;
            r5 = {numberOfLines: 1, style: null, children: null};
            r5.style = r21;
            r5.children = r20;
            r5 = Reflect.apply(r38, r2, [r22, r5]);
            r0 = 71;
            r7[r0] = r21;
            r0 = 72;
            r7[r0] = r20;
            r0 = 73;
            r7[r0] = r5;
            r17 = r5;
          case 2500:
            r5 = r7[74];
            if (!(r5 === r19)) { block = 2538; continue; }
            r5 = r7[75];
            if (!(r5 === r18)) { block = 2538; continue; }
            r5 = r7[76];
            if (!(r5 === r3)) { block = 2538; continue; }
            r5 = r7[77];
            if (!(r5 === r17)) { block = 2538; continue; }
            r22 = r7[78];
            block = 2640; continue;
          case 2538:
            r5 = r6[5];
            r21 = r5.jsx;
            r5 = r6[2];
            r20 = r5.Pressable;
            r5 = {style: null, accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, children: null};
            r38 = r6[6];
            r38 = r38.menuRow;
            r5.style = r38;
            r5.accessibilityState = r18;
            r5.disabled = r3;
            r5.onPress = r19;
            r5.children = r17;
            r5 = Reflect.apply(r21, r2, [r20, r5]);
            r0 = 74;
            r7[r0] = r19;
            r0 = 75;
            r7[r0] = r18;
            r0 = 76;
            r7[r0] = r3;
            r0 = 77;
            r7[r0] = r17;
            r0 = 78;
            r7[r0] = r5;
            r22 = r5;
          case 2640:
            r5 = r7[79];
            if (!(r5 === r16)) { block = 2686; continue; }
            r17 = r7[80];
            r5 = r31.textMuted;
            if (!(r17 === r5)) { block = 2686; continue; }
            r5 = r7[81];
            if (!(r5 === r10)) { block = 2686; continue; }
            r5 = r7[82];
            if (!(r5 === r8)) { block = 2686; continue; }
            r21 = r7[83];
            block = 2823; continue;
          case 2686:
            r5 = null;
            if (!r10) { block = 2780; continue; }
            r5 = null;
            if (r16) { block = 2780; continue; }
            r17 = r6[5];
            r19 = r17.jsx;
            r17 = r6[4];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r20 = r6[6];
            r38 = r20.menuNote;
            r20 = [];
            r20[0] = r38;
            r38 = {color: null};
            r39 = r31.textMuted;
            r38.color = r39;
            r20[1] = r38;
            r17.style = r20;
            r20 = "previewBrowser.annotateLocalOnly";
            r20 = Reflect.apply(r8, r2, [r20]);
            r17.children = r20;
            r5 = Reflect.apply(r19, r2, [r18, r17]);
          case 2780:
            r0 = 79;
            r7[r0] = r16;
            r16 = r31.textMuted;
            r0 = 80;
            r7[r0] = r16;
            r0 = 81;
            r7[r0] = r10;
            r0 = 82;
            r7[r0] = r8;
            r0 = 83;
            r7[r0] = r5;
            r21 = r5;
          case 2823:
            r16 = r7[84];
            r5 = r31.border;
            if (!(r16 === r5)) { block = 2842; continue; }
            r20 = r7[85];
            block = 2935; continue;
          case 2842:
            r5 = r6[5];
            r17 = r5.jsx;
            r5 = r6[2];
            r16 = r5.View;
            r5 = {style: null};
            r18 = r6[6];
            r19 = r18.menuSep;
            r18 = [];
            r18[0] = r19;
            r19 = {backgroundColor: null};
            r38 = r31.border;
            r19.backgroundColor = r38;
            r18[1] = r19;
            r5.style = r18;
            r5 = Reflect.apply(r17, r2, [r16, r5]);
            r16 = r31.border;
            r0 = 84;
            r7[r0] = r16;
            r0 = 85;
            r7[r0] = r5;
            r20 = r5;
          case 2935:
            r16 = r7[86];
            r5 = r31.textMuted;
            if (!(r16 === r5)) { block = 2954; continue; }
            r17 = r7[87];
            block = 3013; continue;
          case 2954:
            r5 = r6[6];
            r16 = r5.menuGroup;
            r5 = [];
            r5[0] = r16;
            r16 = {color: null};
            r18 = r31.textMuted;
            r16.color = r18;
            r5[1] = r16;
            r16 = r31.textMuted;
            r0 = 86;
            r7[r0] = r16;
            r0 = 87;
            r7[r0] = r5;
            r17 = r5;
          case 3013:
            r5 = r7[88];
            if (!(r5 === r8)) { block = 3027; continue; }
            r16 = r7[89];
            block = 3053; continue;
          case 3027:
            r5 = "previewBrowser.viewport";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 88;
            r7[r0] = r8;
            r0 = 89;
            r7[r0] = r5;
            r16 = r5;
          case 3053:
            r5 = r7[90];
            if (!(r5 === r17)) { block = 3075; continue; }
            r5 = r7[91];
            if (!(r5 === r16)) { block = 3075; continue; }
            r19 = r7[92];
            block = 3137; continue;
          case 3075:
            r5 = r6[5];
            r38 = r5.jsx;
            r5 = r6[4];
            r18 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r17;
            r5.children = r16;
            r5 = Reflect.apply(r38, r2, [r18, r5]);
            r0 = 90;
            r7[r0] = r17;
            r0 = 91;
            r7[r0] = r16;
            r0 = 92;
            r7[r0] = r5;
            r19 = r5;
          case 3137:
            r16 = r7[93];
            r5 = r31.primary;
            if (!(r16 === r5)) { block = 3214; continue; }
            r16 = r7[94];
            r5 = r31.text;
            if (!(r16 === r5)) { block = 3214; continue; }
            r16 = r7[95];
            r5 = r31.textMuted;
            if (!(r16 === r5)) { block = 3214; continue; }
            r5 = r7[96];
            if (!(r5 === r15)) { block = 3214; continue; }
            r5 = r7[97];
            if (!(r5 === r10)) { block = 3214; continue; }
            r5 = r7[98];
            if (!(r5 === r8)) { block = 3214; continue; }
            r5 = r7[99];
            if (!(r5 === r13)) { block = 3214; continue; }
            r18 = r7[100];
            block = 3318; continue;
          case 3214:
            r5 = r12[12];
            r5 = Reflect.apply(r37, r2, [r5]);
            r17 = r5.PREVIEW_VIEWPORTS;
            r16 = r17.map;
            r5 = make30141(r36);
            r5 = Reflect.apply(r16, r17, [r5]);
            r16 = r31.primary;
            r0 = 93;
            r7[r0] = r16;
            r16 = r31.text;
            r0 = 94;
            r7[r0] = r16;
            r16 = r31.textMuted;
            r0 = 95;
            r7[r0] = r16;
            r0 = 96;
            r7[r0] = r15;
            r0 = 97;
            r7[r0] = r10;
            r0 = 98;
            r7[r0] = r8;
            r0 = 99;
            r7[r0] = r13;
            r0 = 100;
            r7[r0] = r5;
            r18 = r5;
          case 3318:
            r13 = r7[101];
            r5 = r31.border;
            if (!(r13 === r5)) { block = 3337; continue; }
            r17 = r7[102];
            block = 3430; continue;
          case 3337:
            r5 = r6[5];
            r15 = r5.jsx;
            r5 = r6[2];
            r13 = r5.View;
            r5 = {style: null};
            r16 = r6[6];
            r38 = r16.menuSep;
            r16 = [];
            r16[0] = r38;
            r38 = {backgroundColor: null};
            r39 = r31.border;
            r38.backgroundColor = r39;
            r16[1] = r38;
            r5.style = r16;
            r5 = Reflect.apply(r15, r2, [r13, r5]);
            r13 = r31.border;
            r0 = 101;
            r7[r0] = r13;
            r0 = 102;
            r7[r0] = r5;
            r17 = r5;
          case 3430:
            r5 = r7[103];
            if (!(r5 === r14)) { block = 3444; continue; }
            r15 = r7[104];
            block = 3471; continue;
          case 3444:
            r5 = {selected: null};
            r5.selected = r14;
            r0 = 103;
            r7[r0] = r14;
            r0 = 104;
            r7[r0] = r5;
            r15 = r5;
          case 3471:
            r3 = !r10;
            r13 = r7[105];
            r5 = r31.primary;
            if (!(r13 === r5)) { block = 3501; continue; }
            r5 = r7[106];
            if (!(r5 === r14)) { block = 3501; continue; }
            r13 = r7[107];
            block = 3584; continue;
          case 3501:
            r5 = null;
            if (!r14) { block = 3555; continue; }
            r16 = r6[5];
            r39 = r16.jsx;
            r16 = r12[11];
            r16 = Reflect.apply(r37, r2, [r16]);
            r38 = r16.IconCheckOutline16;
            r16 = {size: 14, color: null};
            r40 = r31.primary;
            r16.color = r40;
            r5 = Reflect.apply(r39, r2, [r38, r16]);
          case 3555:
            r16 = r31.primary;
            r0 = 105;
            r7[r0] = r16;
            r0 = 106;
            r7[r0] = r14;
            r0 = 107;
            r7[r0] = r5;
            r13 = r5;
          case 3584:
            r5 = r7[108];
            if (!(r5 === r13)) { block = 3598; continue; }
            r14 = r7[109];
            block = 3663; continue;
          case 3598:
            r5 = r6[5];
            r38 = r5.jsx;
            r5 = r6[2];
            r16 = r5.View;
            r5 = {style: null, children: null};
            r39 = r6[6];
            r39 = r39.menuCheck;
            r5.style = r39;
            r5.children = r13;
            r5 = Reflect.apply(r38, r2, [r16, r5]);
            r0 = 108;
            r7[r0] = r13;
            r0 = 109;
            r7[r0] = r5;
            r14 = r5;
          case 3663:
            if (r10) { block = 3673; continue; }
            r13 = r31.textMuted;
            block = 3678; continue;
          case 3673:
            r13 = r31.text;
          case 3678:
            r5 = r7[110];
            if (!(r5 === r13)) { block = 3692; continue; }
            r38 = r7[111];
            block = 3741; continue;
          case 3692:
            r5 = r6[6];
            r16 = r5.menuLabel;
            r5 = [];
            r5[0] = r16;
            r16 = {color: null};
            r16.color = r13;
            r5[1] = r16;
            r0 = 110;
            r7[r0] = r13;
            r0 = 111;
            r7[r0] = r5;
            r38 = r5;
          case 3741:
            r5 = r7[112];
            if (!(r5 === r8)) { block = 3755; continue; }
            r16 = r7[113];
            block = 3781; continue;
          case 3755:
            r5 = "previewBrowser.desktopUa";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 112;
            r7[r0] = r8;
            r0 = 113;
            r7[r0] = r5;
            r16 = r5;
          case 3781:
            r5 = r7[114];
            if (!(r5 === r38)) { block = 3803; continue; }
            r5 = r7[115];
            if (!(r5 === r16)) { block = 3803; continue; }
            r13 = r7[116];
            block = 3869; continue;
          case 3803:
            r5 = r6[5];
            r40 = r5.jsx;
            r5 = r6[4];
            r39 = r5.default;
            r5 = {numberOfLines: 1, style: null, children: null};
            r5.style = r38;
            r5.children = r16;
            r5 = Reflect.apply(r40, r2, [r39, r5]);
            r0 = 114;
            r7[r0] = r38;
            r0 = 115;
            r7[r0] = r16;
            r0 = 116;
            r7[r0] = r5;
            r13 = r5;
          case 3869:
            r5 = r7[117];
            if (!(r5 === r34)) { block = 3915; continue; }
            r5 = r7[118];
            if (!(r5 === r15)) { block = 3915; continue; }
            r5 = r7[119];
            if (!(r5 === r3)) { block = 3915; continue; }
            r5 = r7[120];
            if (!(r5 === r14)) { block = 3915; continue; }
            r5 = r7[121];
            if (!(r5 === r13)) { block = 3915; continue; }
            r16 = r7[122];
            block = 4036; continue;
          case 3915:
            r5 = r6[5];
            r39 = r5.jsxs;
            r5 = r6[2];
            r38 = r5.Pressable;
            r5 = {style: null, accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, children: null};
            r40 = r6[6];
            r40 = r40.menuRow;
            r5.style = r40;
            r5.accessibilityState = r15;
            r5.disabled = r3;
            r5.onPress = r34;
            r40 = [];
            r40[0] = r14;
            r40[1] = r13;
            r5.children = r40;
            r5 = Reflect.apply(r39, r2, [r38, r5]);
            r0 = 117;
            r7[r0] = r34;
            r0 = 118;
            r7[r0] = r15;
            r0 = 119;
            r7[r0] = r3;
            r0 = 120;
            r7[r0] = r14;
            r0 = 121;
            r7[r0] = r13;
            r0 = 122;
            r7[r0] = r5;
            r16 = r5;
          case 4036:
            r13 = r7[123];
            r5 = r31.border;
            if (!(r13 === r5)) { block = 4055; continue; }
            r15 = r7[124];
            block = 4148; continue;
          case 4055:
            r5 = r6[5];
            r14 = r5.jsx;
            r5 = r6[2];
            r13 = r5.View;
            r5 = {style: null};
            r34 = r6[6];
            r38 = r34.menuSep;
            r34 = [];
            r34[0] = r38;
            r38 = {backgroundColor: null};
            r39 = r31.border;
            r38.backgroundColor = r39;
            r34[1] = r38;
            r5.style = r34;
            r5 = Reflect.apply(r14, r2, [r13, r5]);
            r13 = r31.border;
            r0 = 123;
            r7[r0] = r13;
            r0 = 124;
            r7[r0] = r5;
            r15 = r5;
          case 4148:
            r13 = r7[125];
            r5 = r31.textMuted;
            if (!(r13 === r5)) { block = 4167; continue; }
            r34 = r7[126];
            block = 4226; continue;
          case 4167:
            r5 = r6[6];
            r13 = r5.menuGroup;
            r5 = [];
            r5[0] = r13;
            r13 = {color: null};
            r14 = r31.textMuted;
            r13.color = r14;
            r5[1] = r13;
            r13 = r31.textMuted;
            r0 = 125;
            r7[r0] = r13;
            r0 = 126;
            r7[r0] = r5;
            r34 = r5;
          case 4226:
            r5 = r7[127];
            if (!(r5 === r8)) { block = 4240; continue; }
            r13 = r7[128];
            block = 4266; continue;
          case 4240:
            r5 = "previewBrowser.debugGroup";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 127;
            r7[r0] = r8;
            r0 = 128;
            r7[r0] = r5;
            r13 = r5;
          case 4266:
            r5 = r7[129];
            if (!(r5 === r34)) { block = 4288; continue; }
            r5 = r7[130];
            if (!(r5 === r13)) { block = 4288; continue; }
            r14 = r7[131];
            block = 4350; continue;
          case 4288:
            r5 = r6[5];
            r39 = r5.jsx;
            r5 = r6[4];
            r38 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r34;
            r5.children = r13;
            r5 = Reflect.apply(r39, r2, [r38, r5]);
            r0 = 129;
            r7[r0] = r34;
            r0 = 130;
            r7[r0] = r13;
            r0 = 131;
            r7[r0] = r5;
            r14 = r5;
          case 4350:
            r5 = r7[132];
            if (!(r5 === r11)) { block = 4364; continue; }
            r34 = r7[133];
            block = 4391; continue;
          case 4364:
            r5 = {selected: null};
            r5.selected = r11;
            r0 = 132;
            r7[r0] = r11;
            r0 = 133;
            r7[r0] = r5;
            r34 = r5;
          case 4391:
            r3 = !r10;
            r13 = r7[134];
            r5 = r31.primary;
            if (!(r13 === r5)) { block = 4421; continue; }
            r5 = r7[135];
            if (!(r5 === r11)) { block = 4421; continue; }
            r13 = r7[136];
            block = 4504; continue;
          case 4421:
            r5 = null;
            if (!r11) { block = 4475; continue; }
            r38 = r6[5];
            r38 = r38.jsx;
            r12 = r12[11];
            r12 = Reflect.apply(r37, r2, [r12]);
            r37 = r12.IconCheckOutline16;
            r12 = {size: 14, color: null};
            r39 = r31.primary;
            r12.color = r39;
            r5 = Reflect.apply(r38, r2, [r37, r12]);
          case 4475:
            r12 = r31.primary;
            r0 = 134;
            r7[r0] = r12;
            r0 = 135;
            r7[r0] = r11;
            r0 = 136;
            r7[r0] = r5;
            r13 = r5;
          case 4504:
            r5 = r7[137];
            if (!(r5 === r13)) { block = 4518; continue; }
            r12 = r7[138];
            block = 4583; continue;
          case 4518:
            r5 = r6[5];
            r38 = r5.jsx;
            r5 = r6[2];
            r37 = r5.View;
            r5 = {style: null, children: null};
            r39 = r6[6];
            r39 = r39.menuCheck;
            r5.style = r39;
            r5.children = r13;
            r5 = Reflect.apply(r38, r2, [r37, r5]);
            r0 = 137;
            r7[r0] = r13;
            r0 = 138;
            r7[r0] = r5;
            r12 = r5;
          case 4583:
            if (r10) { block = 4593; continue; }
            r13 = r31.textMuted;
            block = 4598; continue;
          case 4593:
            r13 = r31.text;
          case 4598:
            r5 = r7[139];
            if (!(r5 === r13)) { block = 4612; continue; }
            r37 = r7[140];
            block = 4661; continue;
          case 4612:
            r5 = r6[6];
            r38 = r5.menuLabel;
            r5 = [];
            r5[0] = r38;
            r38 = {color: null};
            r38.color = r13;
            r5[1] = r38;
            r0 = 139;
            r7[r0] = r13;
            r0 = 140;
            r7[r0] = r5;
            r37 = r5;
          case 4661:
            r5 = r7[141];
            if (!(r5 === r11)) { block = 4683; continue; }
            r5 = r7[142];
            if (!(r5 === r8)) { block = 4683; continue; }
            r13 = r7[143];
            block = 4730; continue;
          case 4683:
            if (r11) { block = 4697; continue; }
            r5 = "previewBrowser.devtools";
            r5 = Reflect.apply(r8, r2, [r5]);
            block = 4706; continue;
          case 4697:
            r38 = "previewBrowser.devtoolsOff";
            r5 = Reflect.apply(r8, r2, [r38]);
          case 4706:
            r0 = 141;
            r7[r0] = r11;
            r0 = 142;
            r7[r0] = r8;
            r0 = 143;
            r7[r0] = r5;
            r13 = r5;
          case 4730:
            r5 = r7[144];
            if (!(r5 === r37)) { block = 4752; continue; }
            r5 = r7[145];
            if (!(r5 === r13)) { block = 4752; continue; }
            r11 = r7[146];
            block = 4818; continue;
          case 4752:
            r5 = r6[5];
            r39 = r5.jsx;
            r5 = r6[4];
            r38 = r5.default;
            r5 = {numberOfLines: 1, style: null, children: null};
            r5.style = r37;
            r5.children = r13;
            r5 = Reflect.apply(r39, r2, [r38, r5]);
            r0 = 144;
            r7[r0] = r37;
            r0 = 145;
            r7[r0] = r13;
            r0 = 146;
            r7[r0] = r5;
            r11 = r5;
          case 4818:
            r5 = r7[147];
            if (!(r5 === r35)) { block = 4864; continue; }
            r5 = r7[148];
            if (!(r5 === r34)) { block = 4864; continue; }
            r5 = r7[149];
            if (!(r5 === r3)) { block = 4864; continue; }
            r5 = r7[150];
            if (!(r5 === r12)) { block = 4864; continue; }
            r5 = r7[151];
            if (!(r5 === r11)) { block = 4864; continue; }
            r13 = r7[152];
            block = 4985; continue;
          case 4864:
            r5 = r6[5];
            r38 = r5.jsxs;
            r5 = r6[2];
            r37 = r5.Pressable;
            r5 = {style: null, accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, children: null};
            r39 = r6[6];
            r39 = r39.menuRow;
            r5.style = r39;
            r5.accessibilityState = r34;
            r5.disabled = r3;
            r5.onPress = r35;
            r39 = [];
            r39[0] = r12;
            r39[1] = r11;
            r5.children = r39;
            r5 = Reflect.apply(r38, r2, [r37, r5]);
            r0 = 147;
            r7[r0] = r35;
            r0 = 148;
            r7[r0] = r34;
            r0 = 149;
            r7[r0] = r3;
            r0 = 150;
            r7[r0] = r12;
            r0 = 151;
            r7[r0] = r11;
            r0 = 152;
            r7[r0] = r5;
            r13 = r5;
          case 4985:
            r11 = r7[153];
            r5 = r31.border;
            if (!(r11 === r5)) { block = 5004; continue; }
            r12 = r7[154];
            block = 5097; continue;
          case 5004:
            r5 = r6[5];
            r34 = r5.jsx;
            r5 = r6[2];
            r11 = r5.View;
            r5 = {style: null};
            r35 = r6[6];
            r37 = r35.menuSep;
            r35 = [];
            r35[0] = r37;
            r37 = {backgroundColor: null};
            r38 = r31.border;
            r37.backgroundColor = r38;
            r35[1] = r37;
            r5.style = r35;
            r5 = Reflect.apply(r34, r2, [r11, r5]);
            r11 = r31.border;
            r0 = 153;
            r7[r0] = r11;
            r0 = 154;
            r7[r0] = r5;
            r12 = r5;
          case 5097:
            r5 = r7[155];
            if (!(r5 === r33)) { block = 5164; continue; }
            r11 = r7[156];
            r5 = r31.text;
            if (!(r11 === r5)) { block = 5164; continue; }
            r11 = r7[157];
            r5 = r31.textMuted;
            if (!(r11 === r5)) { block = 5164; continue; }
            r5 = r7[158];
            if (!(r5 === r32)) { block = 5164; continue; }
            r5 = r7[159];
            if (!(r5 === r10)) { block = 5164; continue; }
            r5 = r7[160];
            if (!(r5 === r8)) { block = 5164; continue; }
            r11 = r7[161];
            block = 5387; continue;
          case 5164:
            r5 = null;
            if (!r33) { block = 5325; continue; }
            r39 = r6[5];
            r37 = r39.jsx;
            r34 = r6[2];
            r35 = r34.Pressable;
            r34 = {style: null, accessibilityRole: "button", disabled: null, onPress: null, children: null};
            r38 = r6[6];
            r40 = r38.menuRow;
            r34.style = r40;
            r3 = !r10;
            r34.disabled = r3;
            r34.onPress = r32;
            r40 = r39.jsx;
            r39 = r6[4];
            r39 = r39.default;
            r38 = r38.menuLabel;
            r41 = [];
            r41[0] = r38;
            if (r10) { block = 5263; continue; }
            r43 = r31.textMuted;
            block = 5268; continue;
          case 5263:
            r43 = r31.text;
          case 5268:
            r38 = {numberOfLines: 1, style: null, children: null};
            r42 = {color: null};
            r42.color = r43;
            r41[1] = r42;
            r38.style = r41;
            r41 = "previewBrowser.debugConnect";
            r41 = Reflect.apply(r8, r2, [r41]);
            r38.children = r41;
            r38 = Reflect.apply(r40, r2, [r39, r38]);
            r34.children = r38;
            r5 = Reflect.apply(r37, r2, [r35, r34]);
          case 5325:
            r0 = 155;
            r7[r0] = r33;
            r33 = r31.text;
            r0 = 156;
            r7[r0] = r33;
            r33 = r31.textMuted;
            r0 = 157;
            r7[r0] = r33;
            r0 = 158;
            r7[r0] = r32;
            r0 = 159;
            r7[r0] = r10;
            r0 = 160;
            r7[r0] = r8;
            r0 = 161;
            r7[r0] = r5;
            r11 = r5;
          case 5387:
            r10 = r7[162];
            r5 = r31.border;
            if (!(r10 === r5)) { block = 5467; continue; }
            r10 = r7[163];
            r5 = r31.text;
            if (!(r10 === r5)) { block = 5467; continue; }
            r10 = r7[164];
            r5 = r31.textMuted;
            if (!(r10 === r5)) { block = 5467; continue; }
            r5 = r7[165];
            if (!(r5 === r30)) { block = 5467; continue; }
            r5 = r7[166];
            if (!(r5 === r29)) { block = 5467; continue; }
            r5 = r7[167];
            if (!(r5 === r28)) { block = 5467; continue; }
            r5 = r7[168];
            if (!(r5 === r8)) { block = 5467; continue; }
            r10 = r7[169];
            block = 5764; continue;
          case 5467:
            r5 = r28.length;
            r0 = 0;
            r3 = r5 > r0;
            r5 = null;
            if (!r3) { block = 5690; continue; }
            r37 = r6[5];
            r34 = r37.jsxs;
            r33 = r37.Fragment;
            r32 = {children: null};
            r39 = r37.jsx;
            r35 = r6[2];
            r38 = r35.View;
            r35 = {style: null};
            r40 = r6[6];
            r42 = r40.menuSep;
            r41 = [];
            r41[0] = r42;
            r42 = {backgroundColor: null};
            r43 = r31.border;
            r42.backgroundColor = r43;
            r41[1] = r42;
            r35.style = r41;
            r38 = Reflect.apply(r39, r2, [r38, r35]);
            r35 = [];
            r35[0] = r38;
            r39 = r37.jsx;
            r37 = r6[4];
            r38 = r37.default;
            r37 = {style: null, children: null};
            r41 = r40.menuGroup;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r31.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r37.style = r40;
            r40 = "previewBrowser.recents";
            r40 = Reflect.apply(r8, r2, [r40]);
            r37.children = r40;
            r37 = Reflect.apply(r39, r2, [r38, r37]);
            r35[1] = r37;
            r37 = r28.map;
            r36 = make30142(r36);
            r36 = Reflect.apply(r37, r28, [r36]);
            r35[2] = r36;
            r32.children = r35;
            r5 = Reflect.apply(r34, r2, [r33, r32]);
          case 5690:
            r32 = r31.border;
            r0 = 162;
            r7[r0] = r32;
            r32 = r31.text;
            r0 = 163;
            r7[r0] = r32;
            r31 = r31.textMuted;
            r0 = 164;
            r7[r0] = r31;
            r0 = 165;
            r7[r0] = r30;
            r0 = 166;
            r7[r0] = r29;
            r0 = 167;
            r7[r0] = r28;
            r0 = 168;
            r7[r0] = r8;
            r0 = 169;
            r7[r0] = r5;
            r10 = r5;
          case 5764:
            r5 = r7[170];
            if (!(r5 === r27)) { block = 5929; continue; }
            r5 = r7[171];
            if (!(r5 === r26)) { block = 5929; continue; }
            r5 = r7[172];
            if (!(r5 === r25)) { block = 5929; continue; }
            r5 = r7[173];
            if (!(r5 === r24)) { block = 5929; continue; }
            r5 = r7[174];
            if (!(r5 === r23)) { block = 5929; continue; }
            r5 = r7[175];
            if (!(r5 === r22)) { block = 5929; continue; }
            r5 = r7[176];
            if (!(r5 === r21)) { block = 5929; continue; }
            r5 = r7[177];
            if (!(r5 === r20)) { block = 5929; continue; }
            r5 = r7[178];
            if (!(r5 === r19)) { block = 5929; continue; }
            r5 = r7[179];
            if (!(r5 === r18)) { block = 5929; continue; }
            r5 = r7[180];
            if (!(r5 === r17)) { block = 5929; continue; }
            r5 = r7[181];
            if (!(r5 === r16)) { block = 5929; continue; }
            r5 = r7[182];
            if (!(r5 === r15)) { block = 5929; continue; }
            r5 = r7[183];
            if (!(r5 === r14)) { block = 5929; continue; }
            r5 = r7[184];
            if (!(r5 === r13)) { block = 5929; continue; }
            r5 = r7[185];
            if (!(r5 === r12)) { block = 5929; continue; }
            r5 = r7[186];
            if (!(r5 === r11)) { block = 5929; continue; }
            r5 = r7[187];
            if (!(r5 === r10)) { block = 5929; continue; }
            r8 = r7[188];
            block = 6194; continue;
          case 5929:
            r5 = r6[5];
            r29 = r5.jsxs;
            r5 = r6[2];
            r28 = r5.ScrollView;
            r5 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r5.style = r27;
            r30 = r6[6];
            r30 = r30.menuScroll;
            r5.contentContainerStyle = r30;
            r30 = [];
            r30[0] = r26;
            r30[1] = r25;
            r30[2] = r24;
            r30[3] = r23;
            r30[4] = r22;
            r30[5] = r21;
            r30[6] = r20;
            r30[7] = r19;
            r30[8] = r18;
            r30[9] = r17;
            r30[10] = r16;
            r30[11] = r15;
            r30[12] = r14;
            r30[13] = r13;
            r30[14] = r12;
            r30[15] = r11;
            r30[16] = r10;
            r5.children = r30;
            r5 = Reflect.apply(r29, r2, [r28, r5]);
            r0 = 170;
            r7[r0] = r27;
            r0 = 171;
            r7[r0] = r26;
            r0 = 172;
            r7[r0] = r25;
            r0 = 173;
            r7[r0] = r24;
            r0 = 174;
            r7[r0] = r23;
            r0 = 175;
            r7[r0] = r22;
            r0 = 176;
            r7[r0] = r21;
            r0 = 177;
            r7[r0] = r20;
            r0 = 178;
            r7[r0] = r19;
            r0 = 179;
            r7[r0] = r18;
            r0 = 180;
            r7[r0] = r17;
            r0 = 181;
            r7[r0] = r16;
            r0 = 182;
            r7[r0] = r15;
            r0 = 183;
            r7[r0] = r14;
            r0 = 184;
            r7[r0] = r13;
            r0 = 185;
            r7[r0] = r12;
            r0 = 186;
            r7[r0] = r11;
            r0 = 187;
            r7[r0] = r10;
            r0 = 188;
            r7[r0] = r5;
            r8 = r5;
          case 6194:
            r5 = r7[189];
            if (!(r5 === r9)) { block = 6216; continue; }
            r5 = r7[190];
            if (!(r5 === r8)) { block = 6216; continue; }
            r5 = r7[191];
            block = 6278; continue;
          case 6216:
            r10 = r6[5];
            r11 = r10.jsx;
            r6 = r6[2];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 189;
            r7[r0] = r9;
            r0 = 190;
            r7[r0] = r8;
            r0 = 191;
            r7[r0] = r6;
            r5 = r6;
          case 6278:
            return r5;
        }
      }
    }, env);
  }

  // F19117 · BottomCornerMask
  function make19117(env) {
    return H.capture(function BottomCornerMask(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = r4[0];
            r3 = r4[1];
            r5 = r3[7];
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.c;
            r0 = 13;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = arg1;
            r6 = r6.side;
            r7 = r3[9];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r10 = r7.colors;
            r7 = r3[13];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.useShellCompact;
            r7 = Reflect.apply(r7, r1, []);
            r9 = r5[0];
            if (!(r9 === r7)) { block = 100; continue; }
            r9 = r5[1];
            block = 136; continue;
          case 100:
            r3 = r3[14];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.shellRadius;
            r3 = Reflect.apply(r3, r1, [r7]);
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r3;
            r9 = r3;
          case 136:
            r0 = 0;
            if (r9 === r0) { block = 657; continue; }
            r3 = "left";
            r2 = r6 === r3;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r13 = r3.concat;
            if (r2) { block = 242; continue; }
            r15 = ",0 Z";
            r17 = " 0 0 0 ";
            r11 = ",";
            r21 = " A";
            r23 = " L0,";
            r27 = ",0 L";
            r29 = "M";
            r28 = r9;
            r26 = r9;
            r25 = r11;
            r24 = r9;
            r22 = r9;
            r20 = r9;
            r19 = r11;
            r18 = r9;
            r16 = r9;
            r6 = Reflect.apply(r13, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20, r19, r18, r17, r16, r15]);
            block = 297; continue;
          case 242:
            r19 = " 0 0 1 0,0 Z";
            r11 = ",";
            r23 = " A";
            r27 = " L";
            r29 = "M0,0 L0,";
            r28 = r9;
            r26 = r9;
            r25 = r11;
            r24 = r9;
            r22 = r9;
            r21 = r11;
            r20 = r9;
            r6 = Reflect.apply(r13, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20, r19]);
          case 297:
            r11 = r4[7];
            if (r2) { block = 315; continue; }
            r8 = r11.cornerBottomRight;
            r3 = r11;
            block = 324; continue;
          case 315:
            r8 = r11.cornerBottomLeft;
            r3 = r11;
          case 324:
            r7 = r5[2];
            if (!(r7 === r8)) { block = 338; continue; }
            r7 = r5[3];
            block = 373; continue;
          case 338:
            r11 = r3.cornerMask;
            r3 = [];
            r3[0] = r11;
            r3[1] = r8;
            r0 = 2;
            r5[r0] = r8;
            r0 = 3;
            r5[r0] = r3;
            r7 = r3;
          case 373:
            r8 = r5[4];
            r3 = r10.sidebarBackground;
            if (!(r8 === r3)) { block = 401; continue; }
            r3 = r5[5];
            if (!(r3 === r6)) { block = 401; continue; }
            r8 = r5[6];
            block = 475; continue;
          case 401:
            r3 = r4[5];
            r12 = r3.jsx;
            r3 = r4[3];
            r11 = r3.Path;
            r3 = {d: null, fill: null};
            r3.d = r6;
            r13 = r10.sidebarBackground;
            r3.fill = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r10 = r10.sidebarBackground;
            r0 = 4;
            r5[r0] = r10;
            r0 = 5;
            r5[r0] = r6;
            r0 = 6;
            r5[r0] = r3;
            r8 = r3;
          case 475:
            r3 = r5[7];
            if (!(r3 === r9)) { block = 497; continue; }
            r3 = r5[8];
            if (!(r3 === r8)) { block = 497; continue; }
            r6 = r5[9];
            block = 567; continue;
          case 497:
            r3 = r4[5];
            r11 = r3.jsx;
            r3 = r4[3];
            r10 = r3.default;
            r3 = {width: null, height: null, children: null};
            r3.width = r9;
            r3.height = r9;
            r3.children = r8;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 7;
            r5[r0] = r9;
            r0 = 8;
            r5[r0] = r8;
            r0 = 9;
            r5[r0] = r3;
            r6 = r3;
          case 567:
            r3 = r5[10];
            if (!(r3 === r7)) { block = 589; continue; }
            r3 = r5[11];
            if (!(r3 === r6)) { block = 589; continue; }
            r3 = r5[12];
            block = 655; continue;
          case 589:
            r8 = r4[5];
            r9 = r8.jsx;
            r4 = r4[2];
            r8 = r4.View;
            r4 = {pointerEvents: "none", style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 10;
            r5[r0] = r7;
            r0 = 11;
            r5[r0] = r6;
            r0 = 12;
            r5[r0] = r4;
            r3 = r4;
          case 655:
            return r3;
          case 657:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F30140
  function make30140(env) {
    return H.capture(function fn30140(arg1) {
      const scope = H.scope(env);
      const get_label = arg1.label;
      scope[0] = get_label;
      const get_action = arg1.action;
      const get_enabled = arg1.enabled;
      const get_icon = arg1.icon;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[2];
      const get_Pressable = value2.Pressable;
      const value3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onLongPress: null, onPress: null, children: null};
      const value4 = get_p[6];
      const get_quickButton = value4.quickButton;
      value3.style = get_quickButton;
      value3.accessibilityLabel = get_label;
      const value5 = {disabled: null};
      const value6 = !get_enabled;
      value5.disabled = value6;
      value3.accessibilityState = value5;
      const value7 = !get_enabled;
      value3.disabled = value7;
      value3.onLongPress = make35715(scope);
      value3.onPress = get_action;
      value3.children = get_icon;
      return get_jsx(get_Pressable, value3, get_label);
    }, env);
  }

  // F30141
  function make30141(env) {
    return H.capture(function fn30141(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r14 = env;
      r12 = H.scope(env);
      r6 = arg1;
      r12[0] = r6;
      r3 = r14[1];
      r4 = "phone";
      if (!(r6 === r4)) {
        r4 = "tablet";
        if (!(r6 === r4)) {
          r5 = r14[6];
          r4 = "previewBrowser.viewportDesktop";
          r0 = void 0;
          r16 = Reflect.apply(r5, r0, [r4]);
        } else {
          r5 = r14[6];
          r4 = "previewBrowser.viewportTablet";
          r0 = void 0;
          r16 = Reflect.apply(r5, r0, [r4]);
        }
      } else {
        r5 = r14[6];
        r4 = "previewBrowser.viewportPhone";
        r0 = void 0;
        r16 = Reflect.apply(r5, r0, [r4]);
      }
      r2 = r6 === r3;
      r8 = env.p;
      r19 = r8[0];
      r18 = r8[1];
      r3 = r18[12];
      r0 = void 0;
      r3 = Reflect.apply(r19, r0, [r3]);
      r3 = r3.viewportWidthOf;
      r13 = Reflect.apply(r3, r0, [r6]);
      r9 = r8[5];
      r5 = r9.jsxs;
      r7 = r8[2];
      r4 = r7.Pressable;
      r3 = {style: null, accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, children: null};
      r11 = r8[6];
      r10 = r11.menuRow;
      r3.style = r10;
      r10 = {selected: null};
      r10.selected = r2;
      r3.accessibilityState = r10;
      r10 = r14[0];
      r1 = !r10;
      r3.disabled = r1;
      r12 = make35716(r12);
      r3.onPress = r12;
      r15 = r9.jsx;
      r12 = r7.View;
      r7 = {style: null, children: null};
      r17 = r11.menuCheck;
      r7.style = r17;
      r1 = null;
      r17 = null;
      if (r2) {
        r20 = r9.jsx;
        r18 = r18[11];
        r18 = Reflect.apply(r19, r0, [r18]);
        r19 = r18.IconCheckOutline16;
        r18 = {size: 14, color: null};
        r21 = r14[7];
        r21 = r21.primary;
        r18.color = r21;
        r17 = Reflect.apply(r20, r0, [r19, r18]);
      }
      r7.children = r17;
      r12 = Reflect.apply(r15, r0, [r12, r7]);
      r7 = [];
      r7[0] = r12;
      r15 = r9.jsx;
      r8 = r8[4];
      r12 = r8.default;
      r18 = r11.menuLabel;
      r17 = [];
      r17[0] = r18;
      r18 = r14[7];
      if (!(r10)) {
        r19 = r18.textMuted;
        r14 = r18;
      } else {
        r19 = r18.text;
        r14 = r18;
      }
      r10 = {numberOfLines: 1, style: null, children: null};
      r18 = {color: null};
      r18.color = r19;
      r17[1] = r18;
      r10.style = r17;
      r10.children = r16;
      r10 = Reflect.apply(r15, r0, [r12, r10]);
      r7[1] = r10;
      r10 = r9.jsx;
      r9 = r8.default;
      r8 = {style: null, children: null};
      r12 = r11.menuDim;
      r11 = [];
      r11[0] = r12;
      r12 = {color: null};
      r14 = r14.textMuted;
      r12.color = r14;
      r11[1] = r12;
      r8.style = r11;
      r1 = r13 == r1;
      r11 = "";
      if (!(r1)) {
        r12 = globalThis;
        r12 = H.globalValue("String");
        r11 = Reflect.apply(r12, r0, [r13]);
      }
      r8.children = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r7[2] = r8;
      r3.children = r7;
      r3 = Reflect.apply(r5, r0, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F30142
  function make30142(env) {
    return H.capture(function fn30142(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsxs = value.jsxs;
      const value2 = get_p[2];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[6];
      const get_recentRow = value4.recentRow;
      value3.style = get_recentRow;
      const get_jsx = value.jsx;
      const get_Pressable = value2.Pressable;
      const value5 = {style: null, accessibilityRole: "button", onPress: null, children: null};
      const get_recentLabel = value4.recentLabel;
      value5.style = get_recentLabel;
      value5.onPress = make35717(scope);
      const get_jsx2 = value.jsx;
      const value6 = get_p[4];
      const get_default = value6.default;
      const value7 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      const get_menuLabel = value4.menuLabel;
      const value8 = [];
      value8[0] = get_menuLabel;
      const value9 = {color: null};
      const value10 = env[7];
      const get_text = value10.text;
      value9.color = get_text;
      value8[1] = value9;
      value7.style = value8;
      value7.children = arg1;
      const value11 = get_jsx2(get_default, value7);
      value5.children = value11;
      const value12 = get_jsx(get_Pressable, value5);
      const value13 = [];
      value13[0] = value12;
      const get_jsx3 = value.jsx;
      const get_Pressable2 = value2.Pressable;
      const value14 = {hitSlop: 10, style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      const get_recentRemove = value4.recentRemove;
      value14.style = get_recentRemove;
      const value15 = env[6];
      const value16 = value15("previewBrowser.removeRecent");
      value14.accessibilityLabel = value16;
      value14.onPress = make35718(scope);
      const get_jsx4 = value.jsx;
      const get_default2 = value6.default;
      const value17 = {style: null, children: "×"};
      const get_recentRemoveText = value4.recentRemoveText;
      const value18 = [];
      value18[0] = get_recentRemoveText;
      const value19 = {color: null};
      const get_textMuted = value10.textMuted;
      value19.color = get_textMuted;
      value18[1] = value19;
      value17.style = value18;
      const value20 = get_jsx4(get_default2, value17);
      value14.children = value20;
      const value21 = get_jsx3(get_Pressable2, value14);
      value13[1] = value21;
      value3.children = value13;
      return get_jsxs(get_View, value3, arg1);
    }, env);
  }

  // F35715 · onLongPress
  function make35715(env) {
    return H.capture(function onLongPress() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35716 · onPress
  function make35716(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35717 · onPress
  function make35717(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35718 · onPress
  function make35718(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2993(void 0);
};
