// Metro 2282 · BrowserHome
module.exports = function(H) {
  // F2283
  function make2283(env) {
    return H.capture(function module2282(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[21] = make16053(void 0);
      scope[22] = make16054(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_HOME_RECENTS = void 0;
      exports.default = make16052(scope);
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
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[4];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      exports.MAX_HOME_RECENTS = 6;
      scope[9] = 6;
      scope[10] = 15;
      scope[11] = 84;
      scope[12] = 3;
      scope[13] = 6;
      scope[14] = 72;
      scope[15] = 12;
      scope[16] = 52;
      scope[17] = 8;
      scope[18] = 46;
      scope[19] = 12;
      scope[20] = false;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {grid: null, tile: null, badge: null, badgeLetter: null, siteName: null, shortcuts: null, shortcut: null, shortcutLabel: null};
      const value20 = {position: "absolute", flexDirection: "row", flexWrap: "wrap", gap: 12, alignContent: "flex-start"};
      value19.grid = value20;
      const value21 = {alignItems: "center", justifyContent: "center", gap: 6, paddingHorizontal: 2};
      value19.tile = value21;
      const value22 = {width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center"};
      value19.badge = value22;
      const value23 = {fontSize: 16, fontWeight: "600"};
      value19.badgeLetter = value23;
      const value24 = {fontSize: 11, textAlign: "center"};
      value19.siteName = value24;
      const value25 = {position: "absolute", left: 15, right: 15, height: 52, flexDirection: "row", alignItems: "center", gap: 4};
      value19.shortcuts = value25;
      const value26 = {flex: 1, height: 52, alignItems: "center", justifyContent: "center", gap: 3};
      value19.shortcut = value26;
      const value27 = {fontSize: 11};
      value19.shortcutLabel = value27;
      const value28 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[23] = value28;
      return void 0;
    }, env);
  }

  // F16052 · BrowserHome
  function make16052(env) {
    return H.capture(function BrowserHome(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r33 = H.scope(env);
            r13 = arg1;
            r37 = r14[0];
            r36 = r14[1];
            r15 = r36[9];
            r8 = void 0;
            r15 = Reflect.apply(r37, r8, [r15]);
            r15 = r15.c;
            r1 = 118;
            r15 = Reflect.apply(r15, r8, [r1]);
            r21 = r13.onSubmit;
            r33[0] = r21;
            r17 = r13.recents;
            r22 = r13.searchOpen;
            r23 = r13.onSearchOpen;
            r26 = r13.onSearchClose;
            r28 = r13.onSearchSubmit;
            r33[1] = r28;
            r18 = r13.onShowDailyPage;
            r33[2] = r18;
            r19 = r13.onNewIncognito;
            r13 = r36[10];
            r13 = Reflect.apply(r37, r8, [r13]);
            r13 = r13.useTheme;
            r13 = Reflect.apply(r13, r8, []);
            r29 = r13.colors;
            r33[3] = r29;
            r13 = r36[11];
            r13 = Reflect.apply(r37, r8, [r13]);
            r13 = r13.useT;
            r30 = Reflect.apply(r13, r8, []);
            r33[4] = r30;
            r13 = r36[12];
            r13 = Reflect.apply(r37, r8, [r13]);
            r13 = r13.useSafeAreaInsets;
            r27 = Reflect.apply(r13, r8, []);
            r13 = r36[13];
            r13 = Reflect.apply(r37, r8, [r13]);
            r13 = r13.useWindowSize;
            r13 = Reflect.apply(r13, r8, []);
            r25 = r13.height;
            r31 = r13.width;
            r13 = globalThis;
            r20 = H.globalValue("Math");
            r16 = r20.max;
            r24 = r27.top;
            r25 = r25 - r24;
            r24 = r36[14];
            r24 = Reflect.apply(r37, r8, [r24]);
            r32 = r24.browserBottomPad;
            r24 = r27.bottom;
            r24 = Reflect.apply(r32, r8, [r24]);
            r0 = 44;
            r24 = r0 + r24;
            r2 = r25 - r24;
            r1 = 0;
            r16 = Reflect.apply(r16, r20, [r1, r2]);
            r2 = 0.54;
            r2 = r16 * r2;
            r6 = 40;
            r7 = r2 + r6;
            r11 = r14[17];
            r2 = r16 - r11;
            r10 = r14[16];
            r24 = H.globalValue("Math");
            r20 = r24.max;
            r25 = H.globalValue("Math");
            r16 = r25.floor;
            r9 = r14[19];
            r2 = r2 - r10;
            r2 = r2 - r9;
            r2 = r2 - r7;
            r9 = r14[18];
            r4 = r2 / r9;
            r16 = Reflect.apply(r16, r25, [r4]);
            r20 = Reflect.apply(r20, r24, [r1, r16]);
            r16 = r14[2];
            r34 = r16.useSyncExternalStore;
            r24 = r36[15];
            r24 = Reflect.apply(r37, r8, [r24]);
            r32 = r24.subscribeHistory;
            r24 = r36[15];
            r24 = Reflect.apply(r37, r8, [r24]);
            r25 = r24.listHistory;
            r24 = r36[15];
            r24 = Reflect.apply(r37, r8, [r24]);
            r24 = r24.listHistory;
            r24 = Reflect.apply(r34, r8, [r32, r25, r24]);
            r34 = r15[0];
            r35 = H.globalValue("Symbol");
            r25 = r35.for;
            r32 = "react.memo_cache_sentinel";
            r25 = Reflect.apply(r25, r35, [r32]);
            if (r34 === r25) { block = 450; continue; }
            r34 = r15[0];
            block = 461; continue;
          case 450:
            r25 = [];
            r15[r1] = r25;
            r34 = r25;
          case 461:
            r25 = r16.useEffect;
            r16 = r14[22];
            r16 = Reflect.apply(r25, r8, [r16, r34]);
            r16 = r15[1];
            if (!(r16 === r24)) { block = 490; continue; }
            r25 = r15[2];
            block = 527; continue;
          case 490:
            r16 = r36[16];
            r16 = Reflect.apply(r37, r8, [r16]);
            r16 = r16.topSitesFromHistory;
            r16 = Reflect.apply(r16, r8, [r24]);
            r4 = 1;
            r15[r4] = r24;
            r4 = 2;
            r15[r4] = r16;
            r25 = r16;
          case 527:
            r24 = H.globalValue("Math");
            r16 = r24.max;
            r5 = 30;
            r4 = r31 - r5;
            r16 = Reflect.apply(r16, r24, [r1, r4]);
            r34 = H.globalValue("Math");
            r31 = r34.max;
            r9 = r14[12];
            r38 = H.globalValue("Math");
            r35 = r38.min;
            r10 = r14[13];
            r39 = H.globalValue("Math");
            r24 = r39.floor;
            r12 = r14[11];
            r4 = r16 / r12;
            r24 = Reflect.apply(r24, r39, [r4]);
            r24 = Reflect.apply(r35, r38, [r10, r24]);
            r34 = Reflect.apply(r31, r34, [r9, r24]);
            r9 = r14[15];
            r4 = 1;
            r4 = r34 - r4;
            r4 = r9 * r4;
            r4 = r16 - r4;
            r4 = r4 / r34;
            r33[5] = r4;
            r24 = H.globalValue("Math");
            r16 = r24.max;
            r38 = Reflect.apply(r16, r24, [r1, r2]);
            r31 = H.globalValue("Math");
            r24 = r31.max;
            r35 = H.globalValue("Math");
            r16 = r35.floor;
            r38 = r38 + r9;
            r2 = 84;
            r3 = r38 / r2;
            r16 = Reflect.apply(r16, r35, [r3]);
            r31 = Reflect.apply(r24, r31, [r1, r16]);
            r16 = r15[3];
            if (!(r16 === r34)) { block = 735; continue; }
            r16 = r15[4];
            if (!(r16 === r31)) { block = 735; continue; }
            r16 = r15[5];
            if (!(r16 === r25)) { block = 735; continue; }
            r24 = r15[6];
            block = 813; continue;
          case 735:
            r35 = r25.slice;
            r40 = H.globalValue("Math");
            r39 = r40.min;
            r16 = r36[16];
            r16 = Reflect.apply(r37, r8, [r16]);
            r38 = r16.MAX_TOP_SITES;
            r16 = r34 * r31;
            r16 = Reflect.apply(r39, r40, [r38, r16]);
            r16 = Reflect.apply(r35, r25, [r1, r16]);
            r3 = 3;
            r15[r3] = r34;
            r3 = 4;
            r15[r3] = r31;
            r3 = 5;
            r15[r3] = r25;
            r3 = 6;
            r15[r3] = r16;
            r24 = r16;
          case 813:
            r16 = r15[7];
            if (!(r16 === r28)) { block = 835; continue; }
            r16 = r15[8];
            if (!(r16 === r21)) { block = 835; continue; }
            r25 = r15[9];
            block = 864; continue;
          case 835:
            r16 = make26494(r33);
            r3 = 7;
            r15[r3] = r28;
            r3 = 8;
            r15[r3] = r21;
            r3 = 9;
            r15[r3] = r16;
            r25 = r16;
          case 864:
            r33[6] = r25;
            r16 = r15[10];
            if (!(r16 === r17)) { block = 882; continue; }
            r21 = r15[11];
            block = 912; continue;
          case 882:
            r9 = null;
            r16 = r17;
            if (!(r17 == r9)) { block = 895; continue; }
            r16 = [];
          case 895:
            r3 = 10;
            r15[r3] = r17;
            r3 = 11;
            r15[r3] = r16;
            r21 = r16;
          case 912:
            r16 = r15[12];
            if (!(r16 === r21)) { block = 934; continue; }
            r16 = r15[13];
            if (!(r16 === r20)) { block = 934; continue; }
            r31 = r15[14];
            block = 990; continue;
          case 934:
            r28 = r21.slice;
            r34 = H.globalValue("Math");
            r16 = r34.min;
            r9 = r14[9];
            r16 = Reflect.apply(r16, r34, [r9, r20]);
            r16 = Reflect.apply(r28, r21, [r1, r16]);
            r3 = 12;
            r15[r3] = r21;
            r3 = 13;
            r15[r3] = r20;
            r3 = 14;
            r15[r3] = r16;
            r31 = r16;
          case 990:
            r20 = r15[15];
            r16 = r29.textSecondary;
            if (!(r20 === r16)) { block = 1036; continue; }
            r16 = r15[16];
            if (!(r16 === r19)) { block = 1036; continue; }
            r16 = r15[17];
            if (!(r16 === r18)) { block = 1036; continue; }
            r16 = r15[18];
            if (!(r16 === r30)) { block = 1036; continue; }
            r28 = r15[19];
            block = 2170; continue;
          case 1036:
            r16 = [];
            if (!r18) { block = 1814; continue; }
            r20 = r15[20];
            if (!(r20 === r30)) { block = 1060; continue; }
            r38 = r15[21];
            block = 1086; continue;
          case 1060:
            r20 = "browser.home.shortcut.bookmarks";
            r20 = Reflect.apply(r30, r8, [r20]);
            r3 = 20;
            r15[r3] = r30;
            r3 = 21;
            r15[r3] = r20;
            r38 = r20;
          case 1086:
            r21 = r15[22];
            r20 = r29.textSecondary;
            if (!(r21 === r20)) { block = 1105; continue; }
            r35 = r15[23];
            block = 1176; continue;
          case 1105:
            r20 = r14[8];
            r34 = r20.jsx;
            r20 = r36[17];
            r20 = Reflect.apply(r37, r8, [r20]);
            r21 = r20.IconBookmarkOutline16;
            r20 = {size: 18, color: null};
            r39 = r29.textSecondary;
            r20.color = r39;
            r20 = Reflect.apply(r34, r8, [r21, r20]);
            r21 = r29.textSecondary;
            r3 = 22;
            r15[r3] = r21;
            r3 = 23;
            r15[r3] = r20;
            r35 = r20;
          case 1176:
            r20 = r15[24];
            if (!(r20 === r18)) { block = 1190; continue; }
            r34 = r15[25];
            block = 1212; continue;
          case 1190:
            r20 = make26495(r33);
            r3 = 24;
            r15[r3] = r18;
            r3 = 25;
            r15[r3] = r20;
            r34 = r20;
          case 1212:
            r20 = r15[26];
            if (!(r20 === r38)) { block = 1242; continue; }
            r20 = r15[27];
            if (!(r20 === r35)) { block = 1242; continue; }
            r20 = r15[28];
            if (!(r20 === r34)) { block = 1242; continue; }
            r21 = r15[29];
            block = 1295; continue;
          case 1242:
            r20 = {key: "bookmarks", label: null, icon: null, run: null};
            r20.label = r38;
            r20.icon = r35;
            r20.run = r34;
            r3 = 26;
            r15[r3] = r38;
            r3 = 27;
            r15[r3] = r35;
            r3 = 28;
            r15[r3] = r34;
            r3 = 29;
            r15[r3] = r20;
            r21 = r20;
          case 1295:
            r20 = r16.push;
            r20 = Reflect.apply(r20, r16, [r21]);
            r20 = r15[30];
            if (!(r20 === r30)) { block = 1319; continue; }
            r38 = r15[31];
            block = 1342; continue;
          case 1319:
            r20 = "browser.home.shortcut.history";
            r20 = Reflect.apply(r30, r8, [r20]);
            r15[r5] = r30;
            r5 = 31;
            r15[r5] = r20;
            r38 = r20;
          case 1342:
            r21 = r15[32];
            r20 = r29.textSecondary;
            if (!(r21 === r20)) { block = 1361; continue; }
            r35 = r15[33];
            block = 1432; continue;
          case 1361:
            r20 = r14[8];
            r34 = r20.jsx;
            r20 = r36[17];
            r20 = Reflect.apply(r37, r8, [r20]);
            r21 = r20.IconClockOutline16;
            r20 = {size: 18, color: null};
            r39 = r29.textSecondary;
            r20.color = r39;
            r20 = Reflect.apply(r34, r8, [r21, r20]);
            r21 = r29.textSecondary;
            r5 = 32;
            r15[r5] = r21;
            r5 = 33;
            r15[r5] = r20;
            r35 = r20;
          case 1432:
            r20 = r15[34];
            if (!(r20 === r18)) { block = 1446; continue; }
            r34 = r15[35];
            block = 1468; continue;
          case 1446:
            r20 = make26496(r33);
            r5 = 34;
            r15[r5] = r18;
            r5 = 35;
            r15[r5] = r20;
            r34 = r20;
          case 1468:
            r20 = r15[36];
            if (!(r20 === r38)) { block = 1498; continue; }
            r20 = r15[37];
            if (!(r20 === r35)) { block = 1498; continue; }
            r20 = r15[38];
            if (!(r20 === r34)) { block = 1498; continue; }
            r21 = r15[39];
            block = 1551; continue;
          case 1498:
            r20 = {key: "history", label: null, icon: null, run: null};
            r20.label = r38;
            r20.icon = r35;
            r20.run = r34;
            r5 = 36;
            r15[r5] = r38;
            r5 = 37;
            r15[r5] = r35;
            r5 = 38;
            r15[r5] = r34;
            r5 = 39;
            r15[r5] = r20;
            r21 = r20;
          case 1551:
            r20 = r16.push;
            r20 = Reflect.apply(r20, r16, [r21]);
            r20 = r15[40];
            if (!(r20 === r30)) { block = 1575; continue; }
            r38 = r15[41];
            block = 1598; continue;
          case 1575:
            r20 = "browser.home.shortcut.downloads";
            r20 = Reflect.apply(r30, r8, [r20]);
            r15[r6] = r30;
            r6 = 41;
            r15[r6] = r20;
            r38 = r20;
          case 1598:
            r21 = r15[42];
            r20 = r29.textSecondary;
            if (!(r21 === r20)) { block = 1617; continue; }
            r35 = r15[43];
            block = 1688; continue;
          case 1617:
            r20 = r14[8];
            r34 = r20.jsx;
            r20 = r36[17];
            r20 = Reflect.apply(r37, r8, [r20]);
            r21 = r20.IconDownloadOutline16;
            r20 = {size: 18, color: null};
            r39 = r29.textSecondary;
            r20.color = r39;
            r20 = Reflect.apply(r34, r8, [r21, r20]);
            r21 = r29.textSecondary;
            r6 = 42;
            r15[r6] = r21;
            r6 = 43;
            r15[r6] = r20;
            r35 = r20;
          case 1688:
            r20 = r15[44];
            if (!(r20 === r18)) { block = 1702; continue; }
            r34 = r15[45];
            block = 1721; continue;
          case 1702:
            r20 = make26497(r33);
            r15[r0] = r18;
            r0 = 45;
            r15[r0] = r20;
            r34 = r20;
          case 1721:
            r20 = r15[46];
            if (!(r20 === r38)) { block = 1751; continue; }
            r20 = r15[47];
            if (!(r20 === r35)) { block = 1751; continue; }
            r20 = r15[48];
            if (!(r20 === r34)) { block = 1751; continue; }
            r21 = r15[49];
            block = 1804; continue;
          case 1751:
            r20 = {key: "downloads", label: null, icon: null, run: null};
            r20.label = r38;
            r20.icon = r35;
            r20.run = r34;
            r0 = 46;
            r15[r0] = r38;
            r0 = 47;
            r15[r0] = r35;
            r0 = 48;
            r15[r0] = r34;
            r0 = 49;
            r15[r0] = r20;
            r21 = r20;
          case 1804:
            r20 = r16.push;
            r20 = Reflect.apply(r20, r16, [r21]);
          case 1814:
            if (!r19) { block = 2127; continue; }
            r20 = r36[18];
            r20 = Reflect.apply(r37, r8, [r20]);
            r20 = r20.canBrowsePrivately;
            r20 = Reflect.apply(r20, r8, []);
            if (!r20) { block = 2127; continue; }
            r20 = r15[50];
            if (!(r20 === r30)) { block = 1859; continue; }
            r38 = r15[51];
            block = 1885; continue;
          case 1859:
            r20 = "browser.home.shortcut.incognito";
            r20 = Reflect.apply(r30, r8, [r20]);
            r0 = 50;
            r15[r0] = r30;
            r0 = 51;
            r15[r0] = r20;
            r38 = r20;
          case 1885:
            r20 = r15[52];
            if (!(r20 === r30)) { block = 1899; continue; }
            r35 = r15[53];
            block = 1925; continue;
          case 1899:
            r20 = "browser.menu.newPrivateTab";
            r20 = Reflect.apply(r30, r8, [r20]);
            r0 = 52;
            r15[r0] = r30;
            r0 = 53;
            r15[r0] = r20;
            r35 = r20;
          case 1925:
            r21 = r15[54];
            r20 = r29.textSecondary;
            if (!(r21 === r20)) { block = 1944; continue; }
            r34 = r15[55];
            block = 2015; continue;
          case 1944:
            r20 = r14[8];
            r39 = r20.jsx;
            r20 = r36[17];
            r20 = Reflect.apply(r37, r8, [r20]);
            r21 = r20.IconEyeClosedOutline16;
            r20 = {size: 18, color: null};
            r40 = r29.textSecondary;
            r20.color = r40;
            r20 = Reflect.apply(r39, r8, [r21, r20]);
            r21 = r29.textSecondary;
            r0 = 54;
            r15[r0] = r21;
            r0 = 55;
            r15[r0] = r20;
            r34 = r20;
          case 2015:
            r20 = r15[56];
            if (!(r20 === r19)) { block = 2053; continue; }
            r20 = r15[57];
            if (!(r20 === r38)) { block = 2053; continue; }
            r20 = r15[58];
            if (!(r20 === r35)) { block = 2053; continue; }
            r20 = r15[59];
            if (!(r20 === r34)) { block = 2053; continue; }
            r21 = r15[60];
            block = 2117; continue;
          case 2053:
            r20 = {key: "incognito", label: null, accessibilityLabel: null, icon: null, run: null};
            r20.label = r38;
            r20.accessibilityLabel = r35;
            r20.icon = r34;
            r20.run = r19;
            r0 = 56;
            r15[r0] = r19;
            r0 = 57;
            r15[r0] = r38;
            r0 = 58;
            r15[r0] = r35;
            r0 = 59;
            r15[r0] = r34;
            r0 = 60;
            r15[r0] = r20;
            r21 = r20;
          case 2117:
            r20 = r16.push;
            r20 = Reflect.apply(r20, r16, [r21]);
          case 2127:
            r20 = r29.textSecondary;
            r0 = 15;
            r15[r0] = r20;
            r0 = 16;
            r15[r0] = r19;
            r0 = 17;
            r15[r0] = r18;
            r0 = 18;
            r15[r0] = r30;
            r0 = 19;
            r15[r0] = r16;
            r28 = r16;
          case 2170:
            r18 = r15[61];
            r16 = r29.background;
            if (!(r18 === r16)) { block = 2190; continue; }
            r16 = r15[62];
            block = 2285; continue;
          case 2190:
            r18 = r36[14];
            r18 = Reflect.apply(r37, r8, [r18]);
            r18 = r18.styles;
            r19 = r18.root;
            r18 = [];
            r18[0] = r19;
            r19 = r36[14];
            r19 = Reflect.apply(r37, r8, [r19]);
            r19 = r19.styles;
            r19 = r19.homeGradient;
            r18[1] = r19;
            r19 = {backgroundColor: null};
            r20 = r29.background;
            r19.backgroundColor = r20;
            r18[2] = r19;
            r19 = r29.background;
            r0 = 61;
            r15[r0] = r19;
            r0 = 62;
            r15[r0] = r18;
            r16 = r18;
          case 2285:
            r19 = r15[63];
            r18 = r29.background;
            if (!(r19 === r18)) { block = 2305; continue; }
            r21 = r15[64];
            block = 2373; continue;
          case 2305:
            r18 = r14[8];
            r20 = r18.jsx;
            r18 = r14[4];
            r19 = r18.Stop;
            r18 = {offset: "0", stopColor: null};
            r34 = r29.background;
            r18.stopColor = r34;
            r18 = Reflect.apply(r20, r8, [r19, r18]);
            r19 = r29.background;
            r0 = 63;
            r15[r0] = r19;
            r0 = 64;
            r15[r0] = r18;
            r21 = r18;
          case 2373:
            r19 = r15[65];
            r18 = r29.sunkenBg;
            if (!(r19 === r18)) { block = 2393; continue; }
            r20 = r15[66];
            block = 2461; continue;
          case 2393:
            r18 = r14[8];
            r34 = r18.jsx;
            r18 = r14[4];
            r19 = r18.Stop;
            r18 = {offset: "0.4", stopColor: null};
            r35 = r29.sunkenBg;
            r18.stopColor = r35;
            r18 = Reflect.apply(r34, r8, [r19, r18]);
            r19 = r29.sunkenBg;
            r0 = 65;
            r15[r0] = r19;
            r0 = 66;
            r15[r0] = r18;
            r20 = r18;
          case 2461:
            r19 = r15[67];
            r18 = r29.imageSkeleton;
            if (!(r19 === r18)) { block = 2481; continue; }
            r34 = r15[68];
            block = 2549; continue;
          case 2481:
            r18 = r14[8];
            r35 = r18.jsx;
            r18 = r14[4];
            r19 = r18.Stop;
            r18 = {offset: "1", stopColor: null};
            r38 = r29.imageSkeleton;
            r18.stopColor = r38;
            r18 = Reflect.apply(r35, r8, [r19, r18]);
            r19 = r29.imageSkeleton;
            r0 = 67;
            r15[r0] = r19;
            r0 = 68;
            r15[r0] = r18;
            r34 = r18;
          case 2549:
            r18 = r15[69];
            if (!(r18 === r34)) { block = 2579; continue; }
            r18 = r15[70];
            if (!(r18 === r21)) { block = 2579; continue; }
            r18 = r15[71];
            if (!(r18 === r20)) { block = 2579; continue; }
            r19 = r15[72];
            block = 2692; continue;
          case 2579:
            r40 = r14[8];
            r38 = r40.jsx;
            r39 = r14[4];
            r35 = r39.Defs;
            r18 = {children: null};
            r41 = r40.jsxs;
            r40 = r39.LinearGradient;
            r39 = {id: "browserHomeBackground", x1: "0", y1: "0", x2: "0", y2: "1", children: null};
            r42 = [];
            r42[0] = r21;
            r42[1] = r20;
            r42[2] = r34;
            r39.children = r42;
            r39 = Reflect.apply(r41, r8, [r40, r39]);
            r18.children = r39;
            r18 = Reflect.apply(r38, r8, [r35, r18]);
            r0 = 69;
            r15[r0] = r34;
            r0 = 70;
            r15[r0] = r21;
            r0 = 71;
            r15[r0] = r20;
            r0 = 72;
            r15[r0] = r18;
            r19 = r18;
          case 2692:
            r20 = r15[73];
            r21 = H.globalValue("Symbol");
            r18 = r21.for;
            r18 = Reflect.apply(r18, r21, [r32]);
            if (r20 === r18) { block = 2722; continue; }
            r35 = r15[73];
            block = 2767; continue;
          case 2722:
            r18 = r14[8];
            r21 = r18.jsx;
            r18 = r14[4];
            r20 = r18.Rect;
            r18 = {x: "0", y: "0", width: "1", height: "1", fill: "url(#browserHomeBackground)"};
            r18 = Reflect.apply(r21, r8, [r20, r18]);
            r0 = 73;
            r15[r0] = r18;
            r35 = r18;
          case 2767:
            r18 = r15[74];
            if (!(r18 === r19)) { block = 2781; continue; }
            r21 = r15[75];
            block = 2867; continue;
          case 2781:
            r18 = r14[8];
            r32 = r18.jsxs;
            r18 = r14[4];
            r20 = r18.default;
            r18 = {width: "100%", height: "100%", viewBox: "0 0 1 1", preserveAspectRatio: "none", style: null, pointerEvents: "none", accessible: false, importantForAccessibility: "no-hide-descendants", children: null};
            r34 = r14[3];
            r34 = r34.StyleSheet;
            r34 = r34.absoluteFill;
            r18.style = r34;
            r34 = [];
            r34[0] = r19;
            r34[1] = r35;
            r18.children = r34;
            r18 = Reflect.apply(r32, r8, [r20, r18]);
            r0 = 74;
            r15[r0] = r19;
            r0 = 75;
            r15[r0] = r18;
            r21 = r18;
          case 2867:
            r19 = r15[76];
            r18 = r29.primary;
            if (!(r19 === r18)) { block = 2977; continue; }
            r19 = r15[77];
            r18 = r29.surface;
            if (!(r19 === r18)) { block = 2977; continue; }
            r19 = r15[78];
            r18 = r29.text;
            if (!(r19 === r18)) { block = 2977; continue; }
            r19 = r15[79];
            r18 = r29.white;
            if (!(r19 === r18)) { block = 2977; continue; }
            r18 = r15[80];
            if (!(r18 === r7)) { block = 2977; continue; }
            r18 = r15[81];
            if (!(r18 === r22)) { block = 2977; continue; }
            r18 = r15[82];
            if (!(r18 === r25)) { block = 2977; continue; }
            r18 = r15[83];
            if (!(r18 === r30)) { block = 2977; continue; }
            r18 = r15[84];
            if (!(r18 === r4)) { block = 2977; continue; }
            r18 = r15[85];
            if (!(r18 === r24)) { block = 2977; continue; }
            r20 = r15[86];
            block = 3215; continue;
          case 2977:
            r18 = null;
            if (r22) { block = 3117; continue; }
            r19 = r24.length;
            r9 = r19 > r1;
            r18 = null;
            if (!r9) { block = 3117; continue; }
            r19 = r14[8];
            r34 = r19.jsx;
            r19 = r14[3];
            r32 = r19.View;
            r19 = {style: null, accessibilityRole: "list", accessibilityLabel: null, children: null};
            r35 = r14[23];
            r38 = r35.grid;
            r35 = [];
            r35[0] = r38;
            r38 = {top: null, left: null, right: null};
            r38.top = r7;
            r9 = r14[10];
            r38.left = r9;
            r38.right = r9;
            r35[1] = r38;
            r19.style = r35;
            r35 = "browser.home.topSites";
            r35 = Reflect.apply(r30, r8, [r35]);
            r19.accessibilityLabel = r35;
            r38 = r24.map;
            r35 = make26498(r33);
            r35 = Reflect.apply(r38, r24, [r35]);
            r19.children = r35;
            r18 = Reflect.apply(r34, r8, [r32, r19]);
          case 3117:
            r19 = r29.primary;
            r0 = 76;
            r15[r0] = r19;
            r19 = r29.surface;
            r0 = 77;
            r15[r0] = r19;
            r19 = r29.text;
            r0 = 78;
            r15[r0] = r19;
            r19 = r29.white;
            r0 = 79;
            r15[r0] = r19;
            r0 = 80;
            r15[r0] = r7;
            r0 = 81;
            r15[r0] = r22;
            r0 = 82;
            r15[r0] = r25;
            r0 = 83;
            r15[r0] = r30;
            r15[r2] = r4;
            r2 = 85;
            r15[r2] = r24;
            r2 = 86;
            r15[r2] = r18;
            r20 = r18;
          case 3215:
            r19 = r15[87];
            r18 = r29.surface;
            if (!(r19 === r18)) { block = 3303; continue; }
            r19 = r15[88];
            r18 = r29.text;
            if (!(r19 === r18)) { block = 3303; continue; }
            r19 = r15[89];
            r18 = r29.textMuted;
            if (!(r19 === r18)) { block = 3303; continue; }
            r18 = r15[90];
            if (!(r18 === r22)) { block = 3303; continue; }
            r18 = r15[91];
            if (!(r18 === r31)) { block = 3303; continue; }
            r18 = r15[92];
            if (!(r18 === r25)) { block = 3303; continue; }
            r18 = r15[93];
            if (!(r18 === r30)) { block = 3303; continue; }
            r18 = r15[94];
            if (!(r18 === r24)) { block = 3303; continue; }
            r19 = r15[95];
            block = 3504; continue;
          case 3303:
            r18 = null;
            if (r22) { block = 3423; continue; }
            r32 = r24.length;
            r18 = null;
            if (!(r32 === r1)) { block = 3423; continue; }
            r32 = r31.length;
            r9 = r32 > r1;
            r18 = null;
            if (!r9) { block = 3423; continue; }
            r32 = r14[8];
            r35 = r32.jsx;
            r32 = r14[3];
            r34 = r32.View;
            r32 = {style: null, accessibilityRole: "list", accessibilityLabel: null, children: null};
            r36 = r36[14];
            r36 = Reflect.apply(r37, r8, [r36]);
            r36 = r36.styles;
            r36 = r36.homeRecentList;
            r32.style = r36;
            r36 = "browser.home.recent";
            r36 = Reflect.apply(r30, r8, [r36]);
            r32.accessibilityLabel = r36;
            r37 = r31.map;
            r36 = make26499(r33);
            r36 = Reflect.apply(r37, r31, [r36]);
            r32.children = r36;
            r18 = Reflect.apply(r35, r8, [r34, r32]);
          case 3423:
            r32 = r29.surface;
            r2 = 87;
            r15[r2] = r32;
            r32 = r29.text;
            r2 = 88;
            r15[r2] = r32;
            r32 = r29.textMuted;
            r2 = 89;
            r15[r2] = r32;
            r2 = 90;
            r15[r2] = r22;
            r2 = 91;
            r15[r2] = r31;
            r2 = 92;
            r15[r2] = r25;
            r2 = 93;
            r15[r2] = r30;
            r2 = 94;
            r15[r2] = r24;
            r2 = 95;
            r15[r2] = r18;
            r19 = r18;
          case 3504:
            r24 = r15[96];
            r18 = r29.surface;
            if (!(r24 === r18)) { block = 3555; continue; }
            r24 = r15[97];
            r18 = r29.textSecondary;
            if (!(r24 === r18)) { block = 3555; continue; }
            r18 = r15[98];
            if (!(r18 === r22)) { block = 3555; continue; }
            r18 = r15[99];
            if (!(r18 === r28)) { block = 3555; continue; }
            r18 = r15[100];
            block = 3707; continue;
          case 3555:
            r24 = null;
            if (r22) { block = 3659; continue; }
            r30 = r28.length;
            r9 = r30 > r1;
            r24 = null;
            if (!r9) { block = 3659; continue; }
            r30 = r14[8];
            r32 = r30.jsx;
            r30 = r14[3];
            r31 = r30.View;
            r30 = {style: null, children: null};
            r34 = r14[23];
            r35 = r34.shortcuts;
            r34 = [];
            r34[0] = r35;
            r35 = {bottom: null};
            r35.bottom = r11;
            r34[1] = r35;
            r30.style = r34;
            r34 = r28.map;
            r33 = make26500(r33);
            r33 = Reflect.apply(r34, r28, [r33]);
            r30.children = r33;
            r24 = Reflect.apply(r32, r8, [r31, r30]);
          case 3659:
            r30 = r29.surface;
            r1 = 96;
            r15[r1] = r30;
            r29 = r29.textSecondary;
            r1 = 97;
            r15[r1] = r29;
            r1 = 98;
            r15[r1] = r22;
            r1 = 99;
            r15[r1] = r28;
            r1 = 100;
            r15[r1] = r24;
            r18 = r24;
          case 3707:
            r13 = H.globalValue("Boolean");
            r24 = Reflect.apply(r13, r8, [r22]);
            r11 = null;
            if (!(r23 == r11)) { block = 3728; continue; }
            r23 = r14[21];
          case 3728:
            r13 = r15[101];
            if (!(r13 === r17)) { block = 3742; continue; }
            r22 = r15[102];
            block = 3770; continue;
          case 3742:
            r13 = r17;
            if (!(r13 == r11)) { block = 3753; continue; }
            r13 = [];
          case 3753:
            r1 = 101;
            r15[r1] = r17;
            r1 = 102;
            r15[r1] = r13;
            r22 = r13;
          case 3770:
            r17 = r15[103];
            r13 = r27.bottom;
            if (!(r17 === r13)) { block = 3845; continue; }
            r17 = r15[104];
            r13 = r27.top;
            if (!(r17 === r13)) { block = 3845; continue; }
            r13 = r15[105];
            if (!(r13 === r26)) { block = 3845; continue; }
            r13 = r15[106];
            if (!(r13 === r25)) { block = 3845; continue; }
            r13 = r15[107];
            if (!(r13 === r24)) { block = 3845; continue; }
            r13 = r15[108];
            if (!(r13 === r23)) { block = 3845; continue; }
            r13 = r15[109];
            if (!(r13 === r22)) { block = 3845; continue; }
            r17 = r15[110];
            block = 3986; continue;
          case 3845:
            r13 = r14[8];
            r29 = r13.jsx;
            r13 = r14[7];
            r28 = r13.default;
            r13 = {open: null, onOpen: null, onClose: null, onSubmit: null, recents: null, topInset: null, bottomInset: null};
            r13.open = r24;
            r13.onOpen = r23;
            r13.onClose = r26;
            r13.onSubmit = r25;
            r13.recents = r22;
            r30 = r27.top;
            r13.topInset = r30;
            r30 = r27.bottom;
            r13.bottomInset = r30;
            r13 = Reflect.apply(r29, r8, [r28, r13]);
            r28 = r27.bottom;
            r1 = 103;
            r15[r1] = r28;
            r27 = r27.top;
            r1 = 104;
            r15[r1] = r27;
            r1 = 105;
            r15[r1] = r26;
            r1 = 106;
            r15[r1] = r25;
            r1 = 107;
            r15[r1] = r24;
            r1 = 108;
            r15[r1] = r23;
            r1 = 109;
            r15[r1] = r22;
            r1 = 110;
            r15[r1] = r13;
            r17 = r13;
          case 3986:
            r13 = r15[111];
            if (!(r13 === r21)) { block = 4040; continue; }
            r13 = r15[112];
            if (!(r13 === r20)) { block = 4040; continue; }
            r13 = r15[113];
            if (!(r13 === r19)) { block = 4040; continue; }
            r13 = r15[114];
            if (!(r13 === r18)) { block = 4040; continue; }
            r13 = r15[115];
            if (!(r13 === r17)) { block = 4040; continue; }
            r13 = r15[116];
            if (!(r13 === r16)) { block = 4040; continue; }
            r13 = r15[117];
            block = 4154; continue;
          case 4040:
            r22 = r14[8];
            r23 = r22.jsxs;
            r14 = r14[3];
            r22 = r14.View;
            r14 = {style: null, children: null};
            r14.style = r16;
            r24 = [];
            r24[0] = r21;
            r24[1] = r20;
            r24[2] = r19;
            r24[3] = r18;
            r24[4] = r17;
            r14.children = r24;
            r14 = Reflect.apply(r23, r8, [r22, r14]);
            r1 = 111;
            r15[r1] = r21;
            r1 = 112;
            r15[r1] = r20;
            r1 = 113;
            r15[r1] = r19;
            r1 = 114;
            r15[r1] = r18;
            r1 = 115;
            r15[r1] = r17;
            r1 = 116;
            r15[r1] = r16;
            r1 = 117;
            r15[r1] = r14;
            r13 = r14;
          case 4154:
            return r13;
        }
      }
    }, env);
  }

  // F16053 · _temp2
  function make16053(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F16054 · _temp
  function make16054(env) {
    return H.capture(function _temp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[20];
      if (!(r0)) {
        r0 = true;
        r1[20] = r0;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[15];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.flushHistory;
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26494 · t4
  function make26494(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r2 = arg1;
      r1 = r3[1];
      r0 = void 0;
      if (!(r1)) {
        r3 = r3[0];
        r3 = Reflect.apply(r3, r0, [r2]);
      } else {
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F26495 · _t3
  function make26495(env) {
    return H.capture(function _t3() {
      const value = env[2];
      return value("bookmarks");
    }, env);
  }

  // F26496 · _t7
  function make26496(env) {
    return H.capture(function _t7() {
      const value = env[2];
      return value("history");
    }, env);
  }

  // F26497 · _t1
  function make26497(env) {
    return H.capture(function _t1() {
      const value = env[2];
      return value("downloads");
    }, env);
  }

  // F26498
  function make26498(env) {
    return H.capture(function fn26498(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r13 = env;
      r7 = H.scope(env);
      r3 = arg1;
      r7[0] = r3;
      r8 = env.p;
      r9 = r8[8];
      r6 = r9.jsxs;
      r4 = r8[6];
      r5 = r4.default;
      r4 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r10 = make33761(r13);
      r4.style = r10;
      r11 = r13[4];
      r10 = "browser.home.topSites";
      r1 = void 0;
      r15 = Reflect.apply(r11, r1, [r10]);
      r14 = r3.host;
      r10 = globalThis;
      r10 = H.globalValue("HermesInternal");
      r12 = r10.concat;
      r11 = "，";
      r10 = "";
      r10 = Reflect.apply(r12, r10, [r15, r11, r14]);
      r4.accessibilityLabel = r10;
      r7 = make33762(r7);
      r4.onPress = r7;
      r12 = r9.jsx;
      r7 = r8[3];
      r10 = r7.View;
      r7 = {style: null, children: null};
      r11 = r8[23];
      r15 = r11.badge;
      r14 = [];
      r14[0] = r15;
      r15 = {backgroundColor: null};
      r13 = r13[3];
      r16 = r13.primary;
      r15.backgroundColor = r16;
      r14[1] = r15;
      r7.style = r14;
      r16 = r9.jsx;
      r8 = r8[5];
      r15 = r8.default;
      r14 = {style: null, children: null};
      r18 = r11.badgeLetter;
      r17 = [];
      r17[0] = r18;
      r18 = {color: null};
      r19 = r13.white;
      r18.color = r19;
      r17[1] = r18;
      r14.style = r17;
      r18 = r3.host;
      r17 = r18.trim;
      r18 = Reflect.apply(r17, r18, []);
      r17 = r18.charAt;
      r0 = 0;
      r19 = Reflect.apply(r17, r18, [r0]);
      r17 = r19.length;
      r2 = r17 > r0;
      r17 = "?";
      if (r2) {
        r18 = r19.toUpperCase;
        r17 = Reflect.apply(r18, r19, []);
      }
      r14.children = r17;
      r14 = Reflect.apply(r16, r1, [r15, r14]);
      r7.children = r14;
      r10 = Reflect.apply(r12, r1, [r10, r7]);
      r7 = [];
      r7[0] = r10;
      r10 = r9.jsx;
      r9 = r8.default;
      r8 = {numberOfLines: 1, style: null, children: null};
      r12 = r11.siteName;
      r11 = [];
      r11[0] = r12;
      r12 = {color: null};
      r13 = r13.text;
      r12.color = r13;
      r11[1] = r12;
      r8.style = r11;
      r11 = r3.host;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.host;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F26499
  function make26499(env) {
    return H.capture(function fn26499(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[8];
      const get_jsxs = value.jsxs;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      value3.style = make33763(env);
      const value4 = env[4];
      const value5 = value4("browser.home.recent");
      const get_title = arg1.title;
      const get_url = arg1.url;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "", [value5, "，", get_title, "，", get_url]);
      value3.accessibilityLabel = value6;
      value3.onPress = make33764(scope);
      const get_jsx = value.jsx;
      const value7 = get_p[0];
      const value8 = get_p[1];
      const value9 = value8[17];
      const value10 = value7(value9);
      const get_IconClockOutline16 = value10.IconClockOutline16;
      const value11 = {size: 16, color: null};
      const value12 = env[3];
      const get_textMuted = value12.textMuted;
      value11.color = get_textMuted;
      const value13 = get_jsx(get_IconClockOutline16, value11);
      const value14 = [];
      value14[0] = value13;
      const get_jsxs2 = value.jsxs;
      const value15 = get_p[3];
      const get_View = value15.View;
      const value16 = {style: null, children: null};
      const value17 = value8[14];
      const value18 = value7(value17);
      const get_styles = value18.styles;
      const get_homeRowText = get_styles.homeRowText;
      value16.style = get_homeRowText;
      const get_jsx2 = value.jsx;
      const value19 = get_p[5];
      const get_default2 = value19.default;
      const value20 = {numberOfLines: 1, style: null, children: null};
      const value21 = value8[14];
      const value22 = value7(value21);
      const get_styles2 = value22.styles;
      const get_homeRowTitle = get_styles2.homeRowTitle;
      const value23 = [];
      value23[0] = get_homeRowTitle;
      const value24 = {color: null};
      const get_text = value12.text;
      value24.color = get_text;
      value23[1] = value24;
      value20.style = value23;
      const get_title2 = arg1.title;
      value20.children = get_title2;
      const value25 = get_jsx2(get_default2, value20);
      const value26 = [];
      value26[0] = value25;
      const get_jsx3 = value.jsx;
      const get_default3 = value19.default;
      const value27 = {numberOfLines: 1, style: null, children: null};
      const value28 = value8[14];
      const value29 = value7(value28);
      const get_styles3 = value29.styles;
      const get_homeRowUrl = get_styles3.homeRowUrl;
      const value30 = [];
      value30[0] = get_homeRowUrl;
      const value31 = {color: null};
      const get_textMuted2 = value12.textMuted;
      value31.color = get_textMuted2;
      value30[1] = value31;
      value27.style = value30;
      const get_url2 = arg1.url;
      value27.children = get_url2;
      const value32 = get_jsx3(get_default3, value27);
      value26[1] = value32;
      value16.children = value26;
      const value33 = get_jsxs2(get_View, value16);
      value14[1] = value33;
      value3.children = value14;
      const get_url3 = arg1.url;
      return get_jsxs(get_default, value3, get_url3);
    }, env);
  }

  // F26500
  function make26500(env) {
    return H.capture(function fn26500(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r11 = env;
      r1 = arg1;
      r9 = env.p;
      r6 = r9[8];
      r4 = r6.jsxs;
      r2 = r9[6];
      r3 = r2.default;
      r2 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r5 = make33765(r11);
      r2.style = r5;
      r5 = r1.accessibilityLabel;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = r1.label;
      }
      r2.accessibilityLabel = r5;
      r5 = r1.run;
      r2.onPress = r5;
      r7 = r1.icon;
      r5 = [];
      r5[0] = r7;
      r8 = r6.jsx;
      r6 = r9[5];
      r7 = r6.default;
      r6 = {numberOfLines: 1, style: null, children: null};
      r9 = r9[23];
      r10 = r9.shortcutLabel;
      r9 = [];
      r9[0] = r10;
      r10 = {color: null};
      r11 = r11[3];
      r11 = r11.textSecondary;
      r10.color = r11;
      r9[1] = r10;
      r6.style = r9;
      r9 = r1.label;
      r6.children = r9;
      r0 = void 0;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F33761 · style
  function make33761(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r4 = env;
      r1 = arg1;
      r5 = r1.pressed;
      r3 = env.p;
      r1 = r3[23];
      r2 = r1.tile;
      r1 = [];
      r1[0] = r2;
      r2 = {width: null, height: null, borderRadius: 12, backgroundColor: null};
      r0 = r4[5];
      r2.width = r0;
      r0 = r3[14];
      r2.height = r0;
      r3 = void 0;
      if (r5) {
        r4 = r4[3];
        r3 = r4.surface;
      }
      r2.backgroundColor = r3;
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F33762 · onPress
  function make33762(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const get_url = value2.url;
      return value(get_url);
    }, env);
  }

  // F33763 · style
  function make33763(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r3 = r1.pressed;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[14];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.styles;
      r2 = r1.homeRecentRow;
      r1 = [];
      r1[0] = r2;
      r2 = null;
      if (r3) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[3];
        r4 = r4.surface;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F33764 · onPress
  function make33764(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const get_url = value2.url;
      return value(get_url);
    }, env);
  }

  // F33765 · style
  function make33765(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[23];
      r2 = r0.shortcut;
      r0 = [];
      r0[0] = r2;
      r2 = void 0;
      if (r1) {
        r1 = env;
        r1 = r1[3];
        r2 = r1.surface;
      }
      r1 = {borderRadius: 12, backgroundColor: null};
      r1.backgroundColor = r2;
      r0[1] = r1;
      return r0;
    }, env);
  }

  return make2283(void 0);
};
