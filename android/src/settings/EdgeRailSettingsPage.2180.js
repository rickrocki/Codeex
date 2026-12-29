// Metro 2180 · EdgeRailSettingsPage
module.exports = function(H) {
  // F2181
  function make2181(env) {
    return H.capture(function module2180(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make15345(void 0);
      scope[11] = make15346(scope);
      scope[12] = make15347(void 0);
      scope[13] = make15348(scope);
      scope[14] = make15349(scope);
      scope[15] = make15350(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15344(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = {browser: null, hostweb: null, files: null, feedback: null, market: null, timers: null, bookmarks: null, stats: null, announcements: null, settings: null, devices: null, models: null, language: null, about: null, privacy: null, permissions: null, theme: null};
      const value17 = dependencies[8];
      const imported11 = metroRequire(value17);
      const get_IconGlobeOutline18 = imported11.IconGlobeOutline18;
      value16.browser = get_IconGlobeOutline18;
      value16.hostweb = make15351(scope);
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      const get_IconFolderOutline18 = imported12.IconFolderOutline18;
      value16.files = get_IconFolderOutline18;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const get_IconFeedbackOutline18 = imported13.IconFeedbackOutline18;
      value16.feedback = get_IconFeedbackOutline18;
      const value20 = dependencies[8];
      const imported14 = metroRequire(value20);
      const get_IconExtensionOutline18 = imported14.IconExtensionOutline18;
      value16.market = get_IconExtensionOutline18;
      const value21 = dependencies[8];
      const imported15 = metroRequire(value21);
      const get_IconClockOutline16 = imported15.IconClockOutline16;
      value16.timers = get_IconClockOutline16;
      const value22 = dependencies[8];
      const imported16 = metroRequire(value22);
      const get_IconBookmarkOutline16 = imported16.IconBookmarkOutline16;
      value16.bookmarks = get_IconBookmarkOutline16;
      const value23 = dependencies[8];
      const imported17 = metroRequire(value23);
      const get_IconStatsOutline16 = imported17.IconStatsOutline16;
      value16.stats = get_IconStatsOutline16;
      const value24 = dependencies[8];
      const imported18 = metroRequire(value24);
      const get_IconAnnouncementBoardOutline16 = imported18.IconAnnouncementBoardOutline16;
      value16.announcements = get_IconAnnouncementBoardOutline16;
      const value25 = dependencies[8];
      const imported19 = metroRequire(value25);
      const get_IconSlidersOutline16 = imported19.IconSlidersOutline16;
      value16.settings = get_IconSlidersOutline16;
      const value26 = dependencies[8];
      const imported20 = metroRequire(value26);
      const get_IconDeviceGeneric16 = imported20.IconDeviceGeneric16;
      value16.devices = get_IconDeviceGeneric16;
      const value27 = dependencies[8];
      const imported21 = metroRequire(value27);
      const get_IconSlidersOutline162 = imported21.IconSlidersOutline16;
      value16.models = get_IconSlidersOutline162;
      const value28 = dependencies[8];
      const imported22 = metroRequire(value28);
      const get_IconGlobeOutline182 = imported22.IconGlobeOutline18;
      value16.language = get_IconGlobeOutline182;
      const value29 = dependencies[8];
      const imported23 = metroRequire(value29);
      const get_IconInfoOutline16 = imported23.IconInfoOutline16;
      value16.about = get_IconInfoOutline16;
      const value30 = dependencies[8];
      const imported24 = metroRequire(value30);
      const get_IconInfoOutline162 = imported24.IconInfoOutline16;
      value16.privacy = get_IconInfoOutline162;
      const value31 = dependencies[8];
      const imported25 = metroRequire(value31);
      const get_IconBellOutline16 = imported25.IconBellOutline16;
      value16.permissions = get_IconBellOutline16;
      const value32 = dependencies[8];
      const imported26 = metroRequire(value32);
      const get_IconSunOutline16 = imported26.IconSunOutline16;
      value16.theme = get_IconSunOutline16;
      scope[8] = value16;
      scope[9] = make15352(void 0);
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value33 = {groupTitle: null, card: null, separator: null, caption: null, empty: null, rowTrailing: null, removeButton: null, sideToggle: null, sideOption: null, sideOptionText: null};
      const value34 = {width: "100%", fontSize: 13, fontWeight: "700", marginTop: 8, marginBottom: 8, paddingHorizontal: 4};
      value33.groupTitle = value34;
      const value35 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 4, marginBottom: 18, overflow: "hidden"};
      value33.card = value35;
      const value36 = {height: null, marginLeft: 46};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value36.height = get_hairlineWidth;
      value33.separator = value36;
      const value37 = {fontSize: 12, lineHeight: 18, paddingTop: 10, paddingHorizontal: 2};
      value33.caption = value37;
      const value38 = {fontSize: 13, lineHeight: 20, paddingVertical: 12, paddingHorizontal: 2};
      value33.empty = value38;
      const value39 = {flexDirection: "row", alignItems: "center", gap: 8};
      value33.rowTrailing = value39;
      const value40 = {width: 28, height: 28, alignItems: "center", justifyContent: "center"};
      value33.removeButton = value40;
      const value41 = {flexDirection: "row", borderRadius: 9, padding: 2, gap: 2};
      value33.sideToggle = value41;
      const value42 = {minWidth: 48, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 7, alignItems: "center", justifyContent: "center"};
      value33.sideOption = value42;
      const value43 = {fontSize: 13, fontWeight: "600"};
      value33.sideOptionText = value43;
      const value44 = Reflect.apply(get_create, get_StyleSheet, [value33]);
      scope[16] = value44;
      return void 0;
    }, env);
  }

  // F15344 · EdgeRailSettingsPage
  function make15344(env) {
    return H.capture(function EdgeRailSettingsPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r29 = H.scope(env);
            r31 = r6[0];
            r30 = r6[1];
            r5 = r30[9];
            r1 = void 0;
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.c;
            r0 = 105;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = r30[10];
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.useT;
            r22 = Reflect.apply(r5, r1, []);
            r29[0] = r22;
            r5 = r30[11];
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r26 = r5.colors;
            r29[1] = r26;
            r5 = r30[12];
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.useEdgeRail;
            r5 = Reflect.apply(r5, r1, []);
            r21 = r5.visible;
            r25 = r5.defaultExpanded;
            r24 = r5.edge;
            r29[2] = r24;
            r23 = r5.items;
            r29[3] = r23;
            r5 = r30[13];
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.useWindowSize;
            r5 = Reflect.apply(r5, r1, []);
            r9 = r5.width;
            r5 = r7[0];
            if (!(r5 === r9)) { block = 174; continue; }
            r8 = r7[1];
            block = 210; continue;
          case 174:
            r5 = r30[14];
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.isTabletLayout;
            r5 = Reflect.apply(r5, r1, [r9]);
            r0 = 0;
            r7[r0] = r9;
            r0 = 1;
            r7[r0] = r5;
            r8 = r5;
          case 210:
            r4 = !r8;
            r5 = r6[2];
            r5 = r5.useState;
            r2 = false;
            r9 = Reflect.apply(r5, r1, [r2]);
            r10 = r9;
            r5 = H.begin(r10);
            r9 = r10;
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r11 = r5;
            r2 = r11 === r1;
            r28 = void 0;
            if (r2) { block = 257; continue; }
            r28 = r9;
          case 257:
            r9 = void 0;
            if (r2) { block = 287; continue; }
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r3 = r11 === r1;
            r9 = void 0;
            r2 = r3;
            if (r3) { block = 287; continue; }
            r9 = r10;
            r2 = r3;
          case 287:
            r29[4] = r9;
            if (r2) { block = 297; continue; }
            H.close(r5, false);
          case 297:
            r9 = r7[2];
            r5 = globalThis;
            r11 = H.globalValue("Symbol");
            r10 = r11.for;
            r5 = "react.memo_cache_sentinel";
            r5 = Reflect.apply(r10, r11, [r5]);
            if (r9 === r5) { block = 333; continue; }
            r10 = r7[2];
            block = 362; continue;
          case 333:
            r5 = r30[12];
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.edgeRailCatalog;
            r5 = Reflect.apply(r5, r1, []);
            r0 = 2;
            r7[r0] = r5;
            r10 = r5;
          case 362:
            r5 = r30[15];
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.useExtensionEntries;
            r9 = Reflect.apply(r5, r1, []);
            r5 = r7[3];
            if (!(r5 === r9)) { block = 395; continue; }
            r27 = r7[4];
            block = 449; continue;
          case 395:
            r5 = [];
            r48 = 0;
            r50 = r5;
            r49 = r10;
            r48 = H.append(r50, r49, r48);
            r11 = r9.map;
            r10 = r6[15];
            r49 = Reflect.apply(r11, r9, [r10]);
            r50 = r5;
            r0 = H.append(r50, r49, r48);
            r0 = 3;
            r7[r0] = r9;
            r0 = 4;
            r7[r0] = r5;
            r27 = r5;
          case 449:
            r29[5] = r27;
            r5 = r7[5];
            if (!(r5 === r28)) { block = 558; continue; }
            r5 = r7[6];
            if (!(r5 === r27)) { block = 558; continue; }
            r5 = r7[7];
            if (!(r5 === r26)) { block = 558; continue; }
            r5 = r7[8];
            if (!(r5 === r25)) { block = 558; continue; }
            r5 = r7[9];
            if (!(r5 === r24)) { block = 558; continue; }
            r5 = r7[10];
            if (!(r5 === r23)) { block = 558; continue; }
            r5 = r7[11];
            if (!(r5 === r4)) { block = 558; continue; }
            r5 = r7[12];
            if (!(r5 === r22)) { block = 558; continue; }
            r5 = r7[13];
            if (!(r5 === r21)) { block = 558; continue; }
            r15 = r7[14];
            r14 = r7[15];
            r13 = r7[16];
            r12 = r7[17];
            r11 = r7[18];
            r10 = r7[19];
            r9 = r7[20];
            block = 3563; continue;
          case 558:
            r16 = r27.filter;
            r5 = make25931(r29);
            r17 = Reflect.apply(r16, r27, [r5]);
            r29[6] = r17;
            r5 = r7[21];
            if (!(r5 === r23)) { block = 591; continue; }
            r32 = r7[22];
            block = 613; continue;
          case 591:
            r5 = make25932(r29);
            r0 = 21;
            r7[r0] = r23;
            r0 = 22;
            r7[r0] = r5;
            r32 = r5;
          case 613:
            r29[7] = r32;
            r5 = r7[23];
            if (!(r5 === r27)) { block = 639; continue; }
            r5 = r7[24];
            if (!(r5 === r23)) { block = 639; continue; }
            r5 = r7[25];
            block = 668; continue;
          case 639:
            r16 = make25933(r29);
            r0 = 23;
            r7[r0] = r27;
            r0 = 24;
            r7[r0] = r23;
            r0 = 25;
            r7[r0] = r16;
            r5 = r16;
          case 668:
            r29[8] = r5;
            r40 = r6[14];
            r16 = r7[26];
            r5 = r26.cardBg;
            if (!(r16 === r5)) { block = 695; continue; }
            r35 = r7[27];
            block = 753; continue;
          case 695:
            r5 = r6[16];
            r16 = r5.card;
            r5 = [];
            r5[0] = r16;
            r16 = {backgroundColor: null};
            r18 = r26.cardBg;
            r16.backgroundColor = r18;
            r5[1] = r16;
            r16 = r26.cardBg;
            r0 = 26;
            r7[r0] = r16;
            r0 = 27;
            r7[r0] = r5;
            r35 = r5;
          case 753:
            r5 = r7[28];
            if (!(r5 === r22)) { block = 767; continue; }
            r19 = r7[29];
            block = 793; continue;
          case 767:
            r5 = "edgeRail.settings.show";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 28;
            r7[r0] = r22;
            r0 = 29;
            r7[r0] = r5;
            r19 = r5;
          case 793:
            r5 = r7[30];
            if (!(r5 === r22)) { block = 807; continue; }
            r18 = r7[31];
            block = 833; continue;
          case 807:
            r5 = "edgeRail.settings.showSummary";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 30;
            r7[r0] = r22;
            r0 = 31;
            r7[r0] = r5;
            r18 = r5;
          case 833:
            r5 = r7[32];
            if (!(r5 === r22)) { block = 847; continue; }
            r20 = r7[33];
            block = 873; continue;
          case 847:
            r5 = "edgeRail.settings.show";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 32;
            r7[r0] = r22;
            r0 = 33;
            r7[r0] = r5;
            r20 = r5;
          case 873:
            r5 = r7[34];
            if (!(r5 === r20)) { block = 895; continue; }
            r5 = r7[35];
            if (!(r5 === r21)) { block = 895; continue; }
            r16 = r7[36];
            block = 980; continue;
          case 895:
            r5 = r6[7];
            r34 = r5.jsx;
            r5 = r6[4];
            r33 = r5.default;
            r5 = {value: null, onValueChange: null, accessibilityLabel: null};
            r5.value = r21;
            r36 = r30[12];
            r36 = Reflect.apply(r31, r1, [r36]);
            r36 = r36.setEdgeRailVisible;
            r5.onValueChange = r36;
            r5.accessibilityLabel = r20;
            r5 = Reflect.apply(r34, r1, [r33, r5]);
            r0 = 34;
            r7[r0] = r20;
            r0 = 35;
            r7[r0] = r21;
            r0 = 36;
            r7[r0] = r5;
            r16 = r5;
          case 980:
            r5 = r7[37];
            if (!(r5 === r26)) { block = 1018; continue; }
            r5 = r7[38];
            if (!(r5 === r19)) { block = 1018; continue; }
            r5 = r7[39];
            if (!(r5 === r18)) { block = 1018; continue; }
            r5 = r7[40];
            if (!(r5 === r16)) { block = 1018; continue; }
            r34 = r7[41];
            block = 1131; continue;
          case 1018:
            r5 = r6[7];
            r33 = r5.jsx;
            r5 = r30[16];
            r5 = Reflect.apply(r31, r1, [r5]);
            r20 = r5.SettingRow;
            r5 = {icon: null, title: null, summary: null, colors: null, children: null};
            r36 = r30[8];
            r36 = Reflect.apply(r31, r1, [r36]);
            r36 = r36.IconSlidersOutline16;
            r5.icon = r36;
            r5.title = r19;
            r5.summary = r18;
            r5.colors = r26;
            r5.children = r16;
            r5 = Reflect.apply(r33, r1, [r20, r5]);
            r0 = 37;
            r7[r0] = r26;
            r0 = 38;
            r7[r0] = r19;
            r0 = 39;
            r7[r0] = r18;
            r0 = 40;
            r7[r0] = r16;
            r0 = 41;
            r7[r0] = r5;
            r34 = r5;
          case 1131:
            r16 = r7[42];
            r5 = r26.border;
            if (!(r16 === r5)) { block = 1150; continue; }
            r33 = r7[43];
            block = 1243; continue;
          case 1150:
            r5 = r6[7];
            r18 = r5.jsx;
            r5 = r6[3];
            r16 = r5.View;
            r5 = {style: null};
            r19 = r6[16];
            r20 = r19.separator;
            r19 = [];
            r19[0] = r20;
            r20 = {backgroundColor: null};
            r36 = r26.border;
            r20.backgroundColor = r36;
            r19[1] = r20;
            r5.style = r19;
            r5 = Reflect.apply(r18, r1, [r16, r5]);
            r16 = r26.border;
            r0 = 42;
            r7[r0] = r16;
            r0 = 43;
            r7[r0] = r5;
            r33 = r5;
          case 1243:
            r5 = r7[44];
            if (!(r5 === r26)) { block = 1284; continue; }
            r5 = r7[45];
            if (!(r5 === r24)) { block = 1284; continue; }
            r5 = r7[46];
            if (!(r5 === r4)) { block = 1284; continue; }
            r5 = r7[47];
            if (!(r5 === r22)) { block = 1284; continue; }
            r20 = r7[48];
            block = 1616; continue;
          case 1284:
            r5 = null;
            if (r8) { block = 1578; continue; }
            r37 = r6[7];
            r18 = r37.jsxs;
            r16 = r37.Fragment;
            r8 = {children: null};
            r41 = r37.jsx;
            r19 = r30[16];
            r19 = Reflect.apply(r31, r1, [r19]);
            r38 = r19.SettingRow;
            r19 = {icon: null, title: null, summary: null, colors: null, children: null};
            r36 = r30[8];
            r36 = Reflect.apply(r31, r1, [r36]);
            r36 = r36.IconSidebarShowOutline18;
            r19.icon = r36;
            r36 = "edgeRail.settings.side";
            r36 = Reflect.apply(r22, r1, [r36]);
            r19.title = r36;
            r36 = "edgeRail.settings.sideSummary";
            r36 = Reflect.apply(r22, r1, [r36]);
            r19.summary = r36;
            r19.colors = r26;
            r44 = r37.jsx;
            r36 = r6[3];
            r43 = r36.View;
            r42 = {style: null, children: null};
            r39 = r6[16];
            r46 = r39.sideToggle;
            r45 = [];
            r45[0] = r46;
            r46 = {backgroundColor: null};
            r47 = r26.surface;
            r46.backgroundColor = r47;
            r45[1] = r46;
            r42.style = r45;
            r47 = ["left", "right"];
            r46 = r47.map;
            r45 = make25934(r29);
            r45 = Reflect.apply(r46, r47, [r45]);
            r42.children = r45;
            r42 = Reflect.apply(r44, r1, [r43, r42]);
            r19.children = r42;
            r38 = Reflect.apply(r41, r1, [r38, r19]);
            r19 = [];
            r19[0] = r38;
            r38 = r37.jsx;
            r37 = r36.View;
            r36 = {style: null};
            r41 = r39.separator;
            r39 = [];
            r39[0] = r41;
            r41 = {backgroundColor: null};
            r42 = r26.border;
            r41.backgroundColor = r42;
            r39[1] = r41;
            r36.style = r39;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r19[1] = r36;
            r8.children = r19;
            r5 = Reflect.apply(r18, r1, [r16, r8]);
          case 1578:
            r0 = 44;
            r7[r0] = r26;
            r0 = 45;
            r7[r0] = r24;
            r0 = 46;
            r7[r0] = r4;
            r0 = 47;
            r7[r0] = r22;
            r0 = 48;
            r7[r0] = r5;
            r20 = r5;
          case 1616:
            r5 = r7[49];
            if (!(r5 === r22)) { block = 1630; continue; }
            r19 = r7[50];
            block = 1656; continue;
          case 1630:
            r5 = "edgeRail.settings.expand";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 49;
            r7[r0] = r22;
            r0 = 50;
            r7[r0] = r5;
            r19 = r5;
          case 1656:
            r5 = r7[51];
            if (!(r5 === r22)) { block = 1670; continue; }
            r16 = r7[52];
            block = 1696; continue;
          case 1670:
            r5 = "edgeRail.settings.expandSummary";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 51;
            r7[r0] = r22;
            r0 = 52;
            r7[r0] = r5;
            r16 = r5;
          case 1696:
            r5 = r7[53];
            if (!(r5 === r22)) { block = 1710; continue; }
            r18 = r7[54];
            block = 1736; continue;
          case 1710:
            r5 = "edgeRail.settings.expand";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 53;
            r7[r0] = r22;
            r0 = 54;
            r7[r0] = r5;
            r18 = r5;
          case 1736:
            r5 = r7[55];
            if (!(r5 === r25)) { block = 1758; continue; }
            r5 = r7[56];
            if (!(r5 === r18)) { block = 1758; continue; }
            r8 = r7[57];
            block = 1843; continue;
          case 1758:
            r5 = r6[7];
            r37 = r5.jsx;
            r5 = r6[4];
            r36 = r5.default;
            r5 = {value: null, onValueChange: null, accessibilityLabel: null};
            r5.value = r25;
            r38 = r30[12];
            r38 = Reflect.apply(r31, r1, [r38]);
            r38 = r38.setEdgeRailExpanded;
            r5.onValueChange = r38;
            r5.accessibilityLabel = r18;
            r5 = Reflect.apply(r37, r1, [r36, r5]);
            r0 = 55;
            r7[r0] = r25;
            r0 = 56;
            r7[r0] = r18;
            r0 = 57;
            r7[r0] = r5;
            r8 = r5;
          case 1843:
            r5 = r7[58];
            if (!(r5 === r26)) { block = 1881; continue; }
            r5 = r7[59];
            if (!(r5 === r19)) { block = 1881; continue; }
            r5 = r7[60];
            if (!(r5 === r16)) { block = 1881; continue; }
            r5 = r7[61];
            if (!(r5 === r8)) { block = 1881; continue; }
            r18 = r7[62];
            block = 1994; continue;
          case 1881:
            r5 = r6[7];
            r37 = r5.jsx;
            r5 = r30[16];
            r5 = Reflect.apply(r31, r1, [r5]);
            r36 = r5.SettingRow;
            r5 = {icon: null, title: null, summary: null, colors: null, children: null};
            r38 = r30[8];
            r38 = Reflect.apply(r31, r1, [r38]);
            r38 = r38.IconPlusOutline16;
            r5.icon = r38;
            r5.title = r19;
            r5.summary = r16;
            r5.colors = r26;
            r5.children = r8;
            r5 = Reflect.apply(r37, r1, [r36, r5]);
            r0 = 58;
            r7[r0] = r26;
            r0 = 59;
            r7[r0] = r19;
            r0 = 60;
            r7[r0] = r16;
            r0 = 61;
            r7[r0] = r8;
            r0 = 62;
            r7[r0] = r5;
            r18 = r5;
          case 1994:
            r8 = r7[63];
            r5 = r26.border;
            if (!(r8 === r5)) { block = 2013; continue; }
            r16 = r7[64];
            block = 2106; continue;
          case 2013:
            r5 = r6[7];
            r19 = r5.jsx;
            r5 = r6[3];
            r8 = r5.View;
            r5 = {style: null};
            r36 = r6[16];
            r37 = r36.separator;
            r36 = [];
            r36[0] = r37;
            r37 = {backgroundColor: null};
            r38 = r26.border;
            r37.backgroundColor = r38;
            r36[1] = r37;
            r5.style = r36;
            r5 = Reflect.apply(r19, r1, [r8, r5]);
            r8 = r26.border;
            r0 = 63;
            r7[r0] = r8;
            r0 = 64;
            r7[r0] = r5;
            r16 = r5;
          case 2106:
            r5 = r7[65];
            if (!(r5 === r22)) { block = 2120; continue; }
            r36 = r7[66];
            block = 2146; continue;
          case 2120:
            r5 = "edgeRail.settings.reset";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 65;
            r7[r0] = r22;
            r0 = 66;
            r7[r0] = r5;
            r36 = r5;
          case 2146:
            r5 = r7[67];
            if (!(r5 === r22)) { block = 2160; continue; }
            r19 = r7[68];
            block = 2186; continue;
          case 2160:
            r5 = "edgeRail.settings.resetSummary";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 67;
            r7[r0] = r22;
            r0 = 68;
            r7[r0] = r5;
            r19 = r5;
          case 2186:
            r5 = r7[69];
            if (!(r5 === r26)) { block = 2216; continue; }
            r5 = r7[70];
            if (!(r5 === r36)) { block = 2216; continue; }
            r5 = r7[71];
            if (!(r5 === r19)) { block = 2216; continue; }
            r8 = r7[72];
            block = 2326; continue;
          case 2216:
            r5 = r6[7];
            r38 = r5.jsx;
            r5 = r30[16];
            r5 = Reflect.apply(r31, r1, [r5]);
            r37 = r5.SettingRow;
            r5 = {icon: null, title: null, summary: null, onPress: null, colors: null};
            r39 = r30[8];
            r39 = Reflect.apply(r31, r1, [r39]);
            r39 = r39.IconSettingsOutline16;
            r5.icon = r39;
            r5.title = r36;
            r5.summary = r19;
            r39 = r6[13];
            r5.onPress = r39;
            r5.colors = r26;
            r5 = Reflect.apply(r38, r1, [r37, r5]);
            r0 = 69;
            r7[r0] = r26;
            r0 = 70;
            r7[r0] = r36;
            r0 = 71;
            r7[r0] = r19;
            r0 = 72;
            r7[r0] = r5;
            r8 = r5;
          case 2326:
            r5 = r7[73];
            if (!(r5 === r35)) { block = 2391; continue; }
            r5 = r7[74];
            if (!(r5 === r34)) { block = 2391; continue; }
            r5 = r7[75];
            if (!(r5 === r33)) { block = 2391; continue; }
            r5 = r7[76];
            if (!(r5 === r20)) { block = 2391; continue; }
            r5 = r7[77];
            if (!(r5 === r18)) { block = 2391; continue; }
            r5 = r7[78];
            if (!(r5 === r16)) { block = 2391; continue; }
            r5 = r7[79];
            if (!(r5 === r8)) { block = 2391; continue; }
            r19 = r7[80];
            block = 2516; continue;
          case 2391:
            r5 = r6[7];
            r37 = r5.jsxs;
            r5 = r6[3];
            r36 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r35;
            r38 = [];
            r38[0] = r34;
            r38[1] = r33;
            r38[2] = r20;
            r38[3] = r18;
            r38[4] = r16;
            r38[5] = r8;
            r5.children = r38;
            r5 = Reflect.apply(r37, r1, [r36, r5]);
            r0 = 73;
            r7[r0] = r35;
            r0 = 74;
            r7[r0] = r34;
            r0 = 75;
            r7[r0] = r33;
            r0 = 76;
            r7[r0] = r20;
            r0 = 77;
            r7[r0] = r18;
            r0 = 78;
            r7[r0] = r16;
            r0 = 79;
            r7[r0] = r8;
            r0 = 80;
            r7[r0] = r5;
            r19 = r5;
          case 2516:
            r8 = r7[81];
            r5 = r26.textMuted;
            if (!(r8 === r5)) { block = 2535; continue; }
            r16 = r7[82];
            block = 2594; continue;
          case 2535:
            r5 = r6[16];
            r8 = r5.groupTitle;
            r5 = [];
            r5[0] = r8;
            r8 = {color: null};
            r18 = r26.textMuted;
            r8.color = r18;
            r5[1] = r8;
            r8 = r26.textMuted;
            r0 = 81;
            r7[r0] = r8;
            r0 = 82;
            r7[r0] = r5;
            r16 = r5;
          case 2594:
            r5 = r7[83];
            if (!(r5 === r22)) { block = 2608; continue; }
            r8 = r7[84];
            block = 2634; continue;
          case 2608:
            r5 = "edgeRail.settings.entries";
            r5 = Reflect.apply(r22, r1, [r5]);
            r0 = 83;
            r7[r0] = r22;
            r0 = 84;
            r7[r0] = r5;
            r8 = r5;
          case 2634:
            r5 = r7[85];
            if (!(r5 === r16)) { block = 2656; continue; }
            r5 = r7[86];
            if (!(r5 === r8)) { block = 2656; continue; }
            r20 = r7[87];
            block = 2718; continue;
          case 2656:
            r5 = r6[7];
            r33 = r5.jsx;
            r5 = r6[5];
            r18 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r16;
            r5.children = r8;
            r5 = Reflect.apply(r33, r1, [r18, r5]);
            r0 = 85;
            r7[r0] = r16;
            r0 = 86;
            r7[r0] = r8;
            r0 = 87;
            r7[r0] = r5;
            r20 = r5;
          case 2718:
            r35 = r6[3];
            r5 = r35.View;
            r16 = r7[88];
            r8 = r26.cardBg;
            if (!(r16 === r8)) { block = 2746; continue; }
            r8 = r7[89];
            block = 2804; continue;
          case 2746:
            r16 = r6[16];
            r18 = r16.card;
            r16 = [];
            r16[0] = r18;
            r18 = {backgroundColor: null};
            r33 = r26.cardBg;
            r18.backgroundColor = r33;
            r16[1] = r18;
            r18 = r26.cardBg;
            r0 = 88;
            r7[r0] = r18;
            r0 = 89;
            r7[r0] = r16;
            r8 = r16;
          case 2804:
            r16 = r7[90];
            if (!(r16 === r26)) { block = 2845; continue; }
            r16 = r7[91];
            if (!(r16 === r23)) { block = 2845; continue; }
            r16 = r7[92];
            if (!(r16 === r32)) { block = 2845; continue; }
            r16 = r7[93];
            if (!(r16 === r22)) { block = 2845; continue; }
            r16 = r7[94];
            block = 3190; continue;
          case 2845:
            r18 = r23.length;
            r0 = 0;
            if (r18 === r0) { block = 3068; continue; }
            r37 = r6[7];
            r34 = r37.jsxs;
            r33 = r37.Fragment;
            r18 = {children: null};
            r39 = r37.jsx;
            r36 = r6[5];
            r38 = r36.default;
            r36 = {style: null, children: null};
            r41 = r6[16];
            r42 = r41.caption;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r43 = r26.textMuted;
            r42.color = r43;
            r41[1] = r42;
            r36.style = r41;
            r41 = "edgeRail.settings.entriesHint";
            r41 = Reflect.apply(r22, r1, [r41]);
            r36.children = r41;
            r38 = Reflect.apply(r39, r1, [r38, r36]);
            r36 = [];
            r36[0] = r38;
            r39 = r37.jsx;
            r37 = r30[17];
            r37 = Reflect.apply(r31, r1, [r37]);
            r38 = r37.MeasuredDragList;
            r37 = {items: null, keyOf: null, enabled: null, onDragActiveChange: null, onCommitOrder: null, renderRow: null};
            r37.items = r23;
            r41 = r6[9];
            r37.keyOf = r41;
            r41 = r23.length;
            r0 = 1;
            r2 = r41 > r0;
            r37.enabled = r2;
            r41 = r6[12];
            r37.onDragActiveChange = r41;
            r37.onCommitOrder = r40;
            r40 = make25935(r29);
            r37.renderRow = r40;
            r37 = Reflect.apply(r39, r1, [r38, r37]);
            r36[1] = r37;
            r18.children = r36;
            r18 = Reflect.apply(r34, r1, [r33, r18]);
            block = 3152; continue;
          case 3068:
            r33 = r6[7];
            r36 = r33.jsx;
            r33 = r6[5];
            r34 = r33.default;
            r33 = {style: null, children: null};
            r37 = r6[16];
            r38 = r37.empty;
            r37 = [];
            r37[0] = r38;
            r38 = {color: null};
            r39 = r26.textMuted;
            r38.color = r39;
            r37[1] = r38;
            r33.style = r37;
            r37 = "edgeRail.settings.empty";
            r37 = Reflect.apply(r22, r1, [r37]);
            r33.children = r37;
            r18 = Reflect.apply(r36, r1, [r34, r33]);
          case 3152:
            r0 = 90;
            r7[r0] = r26;
            r0 = 91;
            r7[r0] = r23;
            r0 = 92;
            r7[r0] = r32;
            r0 = 93;
            r7[r0] = r22;
            r0 = 94;
            r7[r0] = r18;
            r16 = r18;
          case 3190:
            r17 = r17.length;
            r0 = 0;
            r2 = r17 > r0;
            r17 = null;
            if (!r2) { block = 3395; continue; }
            r36 = r6[7];
            r34 = r36.jsxs;
            r33 = r36.Fragment;
            r32 = {children: null};
            r38 = r36.jsx;
            r37 = r35.View;
            r35 = {style: null};
            r39 = r6[16];
            r40 = r39.separator;
            r39 = [];
            r39[0] = r40;
            r40 = {backgroundColor: null};
            r41 = r26.border;
            r40.backgroundColor = r41;
            r39[1] = r40;
            r35.style = r39;
            r37 = Reflect.apply(r38, r1, [r37, r35]);
            r35 = [];
            r35[0] = r37;
            r38 = r36.jsx;
            r36 = r30[16];
            r36 = Reflect.apply(r31, r1, [r36]);
            r37 = r36.SettingRow;
            r36 = {icon: null, title: null, onPress: null, colors: null};
            r39 = r30[8];
            r39 = Reflect.apply(r31, r1, [r39]);
            r39 = r39.IconPlusOutline16;
            r36.icon = r39;
            r39 = "edgeRail.settings.add";
            r39 = Reflect.apply(r22, r1, [r39]);
            r36.title = r39;
            r39 = make25936(r29);
            r36.onPress = r39;
            r36.colors = r26;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r35[1] = r36;
            r32.children = r35;
            r17 = Reflect.apply(r34, r1, [r33, r32]);
          case 3395:
            r18 = null;
            if (!r28) { block = 3430; continue; }
            r30 = r30[12];
            r30 = Reflect.apply(r31, r1, [r30]);
            r31 = r30.EDGE_RAIL_GROUPS;
            r30 = r31.map;
            r29 = make25937(r29);
            r18 = Reflect.apply(r30, r31, [r29]);
          case 3430:
            r0 = 5;
            r7[r0] = r28;
            r0 = 6;
            r7[r0] = r27;
            r0 = 7;
            r7[r0] = r26;
            r0 = 8;
            r7[r0] = r25;
            r0 = 9;
            r7[r0] = r24;
            r0 = 10;
            r7[r0] = r23;
            r0 = 11;
            r7[r0] = r4;
            r0 = 12;
            r7[r0] = r22;
            r0 = 13;
            r7[r0] = r21;
            r0 = 14;
            r7[r0] = r5;
            r0 = 15;
            r7[r0] = r8;
            r0 = 16;
            r7[r0] = r16;
            r0 = 17;
            r7[r0] = r17;
            r0 = 18;
            r7[r0] = r18;
            r0 = 19;
            r7[r0] = r19;
            r0 = 20;
            r7[r0] = r20;
            r11 = r18;
            r9 = r20;
            r10 = r19;
            r12 = r17;
            r13 = r16;
            r14 = r8;
            r15 = r5;
          case 3563:
            r5 = r7[95];
            if (!(r5 === r15)) { block = 3609; continue; }
            r5 = r7[96];
            if (!(r5 === r14)) { block = 3609; continue; }
            r5 = r7[97];
            if (!(r5 === r13)) { block = 3609; continue; }
            r5 = r7[98];
            if (!(r5 === r12)) { block = 3609; continue; }
            r5 = r7[99];
            if (!(r5 === r11)) { block = 3609; continue; }
            r8 = r7[100];
            block = 3699; continue;
          case 3609:
            r5 = r6[7];
            r16 = r5.jsxs;
            r5 = {style: null, children: null};
            r5.style = r14;
            r17 = [];
            r17[0] = r13;
            r17[1] = r12;
            r17[2] = r11;
            r5.children = r17;
            r5 = Reflect.apply(r16, r1, [r15, r5]);
            r0 = 95;
            r7[r0] = r15;
            r0 = 96;
            r7[r0] = r14;
            r0 = 97;
            r7[r0] = r13;
            r0 = 98;
            r7[r0] = r12;
            r0 = 99;
            r7[r0] = r11;
            r0 = 100;
            r7[r0] = r5;
            r8 = r5;
          case 3699:
            r5 = r7[101];
            if (!(r5 === r10)) { block = 3729; continue; }
            r5 = r7[102];
            if (!(r5 === r9)) { block = 3729; continue; }
            r5 = r7[103];
            if (!(r5 === r8)) { block = 3729; continue; }
            r5 = r7[104];
            block = 3806; continue;
          case 3729:
            r6 = r6[7];
            r12 = r6.jsxs;
            r11 = r6.Fragment;
            r6 = {children: null};
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r13[2] = r8;
            r6.children = r13;
            r6 = Reflect.apply(r12, r1, [r11, r6]);
            r0 = 101;
            r7[r0] = r10;
            r0 = 102;
            r7[r0] = r9;
            r0 = 103;
            r7[r0] = r8;
            r0 = 104;
            r7[r0] = r6;
            r5 = r6;
          case 3806:
            return r5;
        }
      }
    }, env);
  }

  // F15345 · _temp6
  function make15345(env) {
    return H.capture(function _temp6(arg1) {
      return !arg1;
    }, env);
  }

  // F15346 · _temp5
  function make15346(env) {
    return H.capture(function _temp5(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = r2.pressed;
      r2 = env;
      r2 = r2[16];
      r4 = r2.removeButton;
      r2 = [];
      r2[0] = r4;
      r0 = 1;
      if (r3) {
        r0 = 0.55;
      }
      r3 = {opacity: null};
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F15347 · _temp4
  function make15347(env) {
    return H.capture(function _temp4() {
      return void 0;
    }, env);
  }

  // F15348 · _temp3
  function make15348(env) {
    return H.capture(function _temp3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_setEdgeRailOffsetRatio = value4.setEdgeRailOffsetRatio;
      const get_5 = 0.5;
      return get_setEdgeRailOffsetRatio(get_5);
    }, env);
  }

  // F15349 · _temp2
  function make15349(env) {
    return H.capture(function _temp2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = arg2;
      r5 = r3.ordered;
      r4 = r5.slice;
      r4 = Reflect.apply(r4, r5, []);
      r6 = r4.splice;
      r5 = r3.from;
      r0 = 1;
      r7 = Reflect.apply(r6, r4, [r5, r0]);
      r6 = r7;
      r5 = H.begin(r6);
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r7 = r5;
      r1 = void 0;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r6;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      if (!(r7)) {
        return r1;
      }
      r6 = r4.splice;
      r8 = r3.anchorIndex;
      r5 = r3.from;
      if (!(r8 > r5)) {
        r5 = r3.anchorIndex;
      } else {
        r3 = r3.anchorIndex;
        r5 = r3 - r0;
      }
      r3 = env;
      r0 = 0;
      r5 = Reflect.apply(r6, r4, [r5, r0, r7]);
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[12];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.setEdgeRailItems;
      r3 = Reflect.apply(r3, r1, [r4]);
      return r1;
    }, env);
  }

  // F15350 · _temp
  function make15350(env) {
    return H.capture(function _temp(arg1) {
      const value = {id: null, labelKey: null, label: null, iconUri: null, icon: "extension", value: null, tone: "token", kind: "entry", group: "pages"};
      const get_slug = arg1.slug;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "extension:", [get_slug]);
      value.id = value2;
      const get_entry = arg1.entry;
      const get_name = get_entry.name;
      value.labelKey = get_name;
      const get_entry2 = arg1.entry;
      const get_name2 = get_entry2.name;
      value.label = get_name2;
      const get_iconUri = arg1.iconUri;
      value.iconUri = get_iconUri;
      return value;
    }, env);
  }

  // F15351 · hostweb
  function make15351(env) {
    return H.capture(function hostweb(arg1) {
      const value = env[7];
      const get_jsx = value.jsx;
      const value2 = env[6];
      const get_default = value2.default;
      const value3 = {size: null, color: null};
      const get_size = arg1.size;
      value3.size = get_size;
      const get_color = arg1.color;
      value3.color = get_color;
      return get_jsx(get_default, value3);
    }, env);
  }

  // F15352 · itemKey
  function make15352(env) {
    return H.capture(function itemKey(arg1) {
      return arg1.id;
    }, env);
  }

  // F25930
  function make25930(env) {
    return H.capture(function fn25930(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r2 = env.p;
      r3 = r2[7];
      r4 = r3.jsx;
      r2 = r2[3];
      r3 = r2.Image;
      r2 = {source: null, style: null, resizeMode: "contain"};
      r5 = {uri: null};
      r7 = env;
      r7 = r7[0];
      r5.uri = r7;
      r2.source = r5;
      r7 = r6.size;
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = 18;
      }
      r5 = {width: null, height: null};
      r5.width = r7;
      r6 = r6.size;
      if (!(!(r6 == r1))) {
        r6 = 18;
      }
      r5.height = r6;
      r2.style = r5;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F25931
  function make25931(env) {
    return H.capture(function fn25931(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[3];
      const get_some = value.some;
      const value2 = make33457(scope);
      const value3 = Reflect.apply(get_some, value, [value2]);
      return !value3;
    }, env);
  }

  // F25932 · _t
  function make25932(env) {
    return H.capture(function _t(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_setEdgeRailItems = value4.setEdgeRailItems;
      const value5 = env[3];
      const get_filter = value5.filter;
      const value6 = make33458(scope);
      const value7 = Reflect.apply(get_filter, value5, [value6]);
      return get_setEdgeRailItems(value7);
    }, env);
  }

  // F25933 · _t2
  function make25933(env) {
    return H.capture(function _t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r5 = r2[5];
      r4 = r5.find;
      r3 = make33459(r3);
      r5 = Reflect.apply(r4, r5, [r3]);
      r1 = void 0;
      if (!(r5)) {
        return r1;
      }
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[12];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.setEdgeRailItems;
      r7 = r2[3];
      r2 = [];
      r6 = 0;
      r8 = r2;
      r0 = H.append(r8, r7, r6);
      r4 = {};
      r8 = r4;
      r7 = r5;
      r5 = H.spread(r8, r7);
      H.own(r2, r0, r4, true);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F25934
  function make25934(env) {
    return H.capture(function fn25934(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r7 = env;
      r8 = env.p;
      r10 = H.scope(r8);
      r6 = arg1;
      r10[0] = r6;
      r3 = r7[2];
      r1 = r3 === r6;
      r9 = r8[7];
      r5 = r9.jsx;
      r3 = r8[3];
      r4 = r3.Pressable;
      r12 = r8[16];
      r3 = r12.sideOption;
      r11 = [];
      r11[0] = r3;
      r13 = r1;
      if (r13) {
        r3 = {backgroundColor: null};
        r14 = r7[1];
        r14 = r14.primary;
        r3.backgroundColor = r14;
        r13 = r3;
      }
      r3 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, hitSlop: 6, children: null};
      r11[1] = r13;
      r3.style = r11;
      r10 = make33460(r10);
      r3.onPress = r10;
      r10 = {selected: null};
      r10.selected = r1;
      r3.accessibilityState = r10;
      r11 = r7[0];
      r10 = "left";
      r2 = r6 === r10;
      r10 = "edgeRail.settings.sideRight";
      r13 = r10;
      if (r2) {
        r13 = "edgeRail.settings.sideLeft";
      }
      r0 = void 0;
      r13 = Reflect.apply(r11, r0, [r13]);
      r3.accessibilityLabel = r13;
      r9 = r9.jsx;
      r8 = r8[5];
      r8 = r8.default;
      r13 = r12.sideOptionText;
      r12 = [];
      r12[0] = r13;
      r7 = r7[1];
      if (!(r1)) {
        r14 = r7.textMuted;
      } else {
        r14 = r7.white;
      }
      r7 = {style: null, numberOfLines: 1, maxFontSizeMultiplier: 1.3, children: null};
      r13 = {color: null};
      r13.color = r14;
      r12[1] = r13;
      r7.style = r12;
      if (r2) {
        r10 = "edgeRail.settings.sideLeft";
      }
      r10 = Reflect.apply(r11, r0, [r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r3.children = r7;
      r3 = Reflect.apply(r5, r0, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F25935 · renderRow
  function make25935(env) {
    return H.capture(function renderRow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = H.scope(env);
            r21 = arg1;
            r20[0] = r21;
            r23 = env.p;
            r3 = r21.id;
            r2 = r21.iconUri;
            r1 = H.scope(r23);
            r1[0] = r2;
            if (r2) { block = 125; continue; }
            r4 = r3.startsWith;
            r2 = "extension:";
            r2 = Reflect.apply(r4, r3, [r2]);
            if (r2) { block = 98; continue; }
            r2 = r23[8];
            r11 = r2[r3];
            r0 = null;
            if (!(r11 == r0)) { block = 96; continue; }
            r3 = r23[0];
            r2 = r23[1];
            r2 = r2[8];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r11 = r2.IconSlidersOutline16;
          case 96:
            block = 130; continue;
          case 98:
            r3 = r23[0];
            r2 = r23[1];
            r2 = r2[8];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r11 = r2.IconExtensionOutline18;
            block = 130; continue;
          case 125:
            r11 = make25930(r1);
          case 130:
            r10 = env;
            r4 = arg2;
            r7 = arg3;
            r18 = r23[7];
            r3 = r18.jsx;
            r17 = r23[0];
            r16 = r23[1];
            r1 = r16[18];
            r0 = void 0;
            r1 = Reflect.apply(r17, r0, [r1]);
            r2 = r1.GestureDetector;
            r1 = {gesture: null, children: null};
            r1.gesture = r4;
            r6 = r18.jsx;
            r13 = r23[3];
            r5 = r13.View;
            r4 = {onLayout: null, children: null};
            r4.onLayout = r7;
            r9 = r18.jsx;
            r7 = r16[16];
            r7 = Reflect.apply(r17, r0, [r7]);
            r8 = r7.SettingRow;
            r7 = {icon: null, title: null, colors: null, children: null};
            r7.icon = r11;
            r22 = r10[0];
            r11 = r21.labelKey;
            r11 = Reflect.apply(r22, r0, [r11]);
            r7.title = r11;
            r19 = r10[1];
            r7.colors = r19;
            r12 = r18.jsx;
            r11 = r13.View;
            r10 = {style: null, children: null};
            r14 = r23[16];
            r14 = r14.rowTrailing;
            r10.style = r14;
            r15 = r18.jsx;
            r14 = r13.Pressable;
            r13 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r23 = r23[11];
            r13.style = r23;
            r23 = "edgeRail.settings.remove";
            r25 = Reflect.apply(r22, r0, [r23]);
            r21 = r21.labelKey;
            r24 = Reflect.apply(r22, r0, [r21]);
            r21 = globalThis;
            r21 = H.globalValue("HermesInternal");
            r23 = r21.concat;
            r22 = "：";
            r21 = "";
            r21 = Reflect.apply(r23, r21, [r25, r22, r24]);
            r13.accessibilityLabel = r21;
            r20 = make33461(r20);
            r13.onPress = r20;
            r18 = r18.jsx;
            r16 = r16[8];
            r16 = Reflect.apply(r17, r0, [r16]);
            r17 = r16.IconCloseOutline16;
            r16 = {size: 16, color: null};
            r19 = r19.textMuted;
            r16.color = r19;
            r16 = Reflect.apply(r18, r0, [r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r0, [r14, r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r0, [r11, r10]);
            r7.children = r10;
            r7 = Reflect.apply(r9, r0, [r8, r7]);
            r4.children = r7;
            r4 = Reflect.apply(r6, r0, [r5, r4]);
            r1.children = r4;
            r1 = Reflect.apply(r3, r0, [r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F25936 · onPress
  function make25936(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const get_p = env.p;
      const value2 = get_p[10];
      return value(value2);
    }, env);
  }

  // F25937
  function make25937(env) {
    return H.capture(function fn25937(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r7 = env;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r5 = r7[6];
      r4 = r5.filter;
      r3 = make33462(r3);
      r9 = Reflect.apply(r4, r5, [r3]);
      r3 = r9.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r8 = env.p;
        r10 = r8[7];
        r5 = r10.jsxs;
        r3 = r8[2];
        r3 = r3.default;
        r4 = r3.Fragment;
        r3 = {children: null};
        r13 = r10.jsx;
        r6 = r8[3];
        r11 = r6.View;
        r6 = {style: null};
        r12 = r8[16];
        r14 = r12.separator;
        r15 = [];
        r15[0] = r14;
        r16 = {backgroundColor: null};
        r14 = r7[1];
        r17 = r14.border;
        r16.backgroundColor = r17;
        r15[1] = r16;
        r6.style = r15;
        r1 = void 0;
        r11 = Reflect.apply(r13, r1, [r11, r6]);
        r6 = [];
        r6[0] = r11;
        r11 = r10.jsx;
        r8 = r8[5];
        r10 = r8.default;
        r8 = {style: null, children: null};
        r13 = r12.groupTitle;
        r12 = [];
        r12[0] = r13;
        r13 = {color: null};
        r14 = r14.textMuted;
        r13.color = r14;
        r12[1] = r13;
        r8.style = r12;
        r13 = r7[0];
        r12 = r2.labelKey;
        r12 = Reflect.apply(r13, r1, [r12]);
        r8.children = r12;
        r8 = Reflect.apply(r11, r1, [r10, r8]);
        r6[1] = r8;
        r8 = r9.map;
        r7 = make33463(r7);
        r7 = Reflect.apply(r8, r9, [r7]);
        r6[2] = r7;
        r3.children = r6;
        r2 = r2.id;
        r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F33457
  function make33457(env) {
    return H.capture(function fn33457(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F33458
  function make33458(env) {
    return H.capture(function fn33458(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F33459
  function make33459(env) {
    return H.capture(function fn33459(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F33460 · onPress
  function make33460(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_setEdgeRailEdge = value4.setEdgeRailEdge;
      const value5 = env[0];
      return get_setEdgeRailEdge(value5);
    }, env);
  }

  // F33461 · onPress
  function make33461(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  // F33462
  function make33462(env) {
    return H.capture(function fn33462(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.group;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "pages";
      }
      r1 = env;
      r1 = r1[0];
      r1 = r1.id;
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F33463
  function make33463(env) {
    return H.capture(function fn33463(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = H.scope(env);
            r1 = arg1;
            r12[0] = r1;
            r5 = env.p;
            r4 = r1.id;
            r3 = r1.iconUri;
            r2 = H.scope(r5);
            r2[0] = r3;
            if (r3) { block = 125; continue; }
            r6 = r4.startsWith;
            r3 = "extension:";
            r3 = Reflect.apply(r6, r4, [r3]);
            if (r3) { block = 98; continue; }
            r3 = r5[8];
            r13 = r3[r4];
            r0 = null;
            if (!(r13 == r0)) { block = 96; continue; }
            r4 = r5[0];
            r3 = r5[1];
            r3 = r3[8];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r13 = r3.IconSlidersOutline16;
          case 96:
            block = 130; continue;
          case 98:
            r4 = r5[0];
            r3 = r5[1];
            r3 = r3[8];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r13 = r3.IconExtensionOutline18;
            block = 130; continue;
          case 125:
            r13 = make25930(r2);
          case 130:
            r11 = env;
            r10 = r5[7];
            r4 = r10.jsx;
            r2 = r5[2];
            r2 = r2.default;
            r3 = r2.Fragment;
            r2 = {children: null};
            r7 = r10.jsx;
            r9 = r5[0];
            r8 = r5[1];
            r5 = r8[16];
            r0 = void 0;
            r5 = Reflect.apply(r9, r0, [r5]);
            r6 = r5.SettingRow;
            r5 = {icon: null, title: null, onPress: null, colors: null, children: null};
            r5.icon = r13;
            r14 = r11[0];
            r13 = r1.labelKey;
            r13 = Reflect.apply(r14, r0, [r13]);
            r5.title = r13;
            r12 = make37258(r12);
            r5.onPress = r12;
            r11 = r11[1];
            r5.colors = r11;
            r10 = r10.jsx;
            r8 = r8[8];
            r8 = Reflect.apply(r9, r0, [r8]);
            r9 = r8.IconPlusOutline16;
            r8 = {size: 18, color: null};
            r11 = r11.accent;
            r8.color = r11;
            r8 = Reflect.apply(r10, r0, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            r2.children = r5;
            r1 = r1.id;
            r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F37258 · onPress
  function make37258(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  return make2181(void 0);
};
