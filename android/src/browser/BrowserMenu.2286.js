// Metro 2286 · BrowserMenu
module.exports = function(H) {
  // F2287
  function make2287(env) {
    return H.capture(function module2286(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16061(scope);
      scope[7] = make16062(scope);
      scope[8] = make16063(scope);
      scope[9] = make16064(scope);
      scope[10] = make16065(scope);
      scope[11] = make16066(scope);
      scope[12] = make16067(scope);
      scope[13] = make16068(scope);
      scope[14] = make16069(scope);
      scope[15] = make16070(scope);
      scope[16] = make16071(scope);
      scope[17] = make16072(scope);
      scope[18] = make16073(scope);
      scope[19] = make16074(scope);
      scope[20] = make16075(scope);
      scope[21] = make16076(scope);
      scope[22] = make16077(scope);
      scope[23] = make16078(scope);
      scope[24] = make16079(scope);
      scope[25] = make16080(scope);
      scope[26] = make16081(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16060(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {accountCard: null, accountAvatar: null, accountText: null, accountTitle: null, accountDesc: null, smallCell: null};
      const value13 = {flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 12, paddingVertical: 10};
      value12.accountCard = value13;
      const value14 = {width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center"};
      value12.accountAvatar = value14;
      const value15 = {flex: 1, gap: 2};
      value12.accountText = value15;
      const value16 = {fontSize: 16, fontWeight: "600"};
      value12.accountTitle = value16;
      const value17 = {fontSize: 12, lineHeight: 17};
      value12.accountDesc = value17;
      const value18 = {flex: 1, minWidth: "25%", alignItems: "center", justifyContent: "center", gap: 5, paddingVertical: 10};
      value12.smallCell = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[27] = value19;
      return void 0;
    }, env);
  }

  // F16060 · BrowserMenu
  function make16060(env) {
    return H.capture(function BrowserMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r22 = H.scope(env);
            r10 = arg1;
            r39 = r5[0];
            r21 = r5[1];
            r4 = r21[6];
            r3 = void 0;
            r4 = Reflect.apply(r39, r3, [r4]);
            r4 = r4.c;
            r0 = 76;
            r6 = Reflect.apply(r4, r3, [r0]);
            r23 = r10.visible;
            r29 = r10.hasPage;
            r30 = r10.hasActiveTab;
            r31 = r10.desktopSite;
            r22[0] = r31;
            r37 = r10.bookmarked;
            r22[1] = r37;
            r36 = r10.canAnnotate;
            r9 = r10.annotating;
            r8 = r10.canPrivate;
            r7 = r10.canMinimize;
            r4 = r10.currentUrl;
            r28 = r10.onAction;
            r22[2] = r28;
            r24 = r10.onDismiss;
            r22[3] = r24;
            r27 = r10.onCancelAnnotation;
            r22[4] = r27;
            r38 = false;
            if (r9 === r3) { block = 147; continue; }
            r38 = r9;
          case 147:
            r22[5] = r38;
            r34 = true;
            if (r8 === r3) { block = 160; continue; }
            r34 = r8;
          case 160:
            r35 = false;
            if (r7 === r3) { block = 169; continue; }
            r35 = r7;
          case 169:
            r32 = "";
            if (r4 === r3) { block = 180; continue; }
            r32 = r4;
          case 180:
            r22[6] = r32;
            r4 = r21[7];
            r4 = Reflect.apply(r39, r3, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r3, []);
            r33 = r4.colors;
            r22[7] = r33;
            r4 = r21[8];
            r4 = Reflect.apply(r39, r3, [r4]);
            r4 = r4.useT;
            r26 = Reflect.apply(r4, r3, []);
            r22[8] = r26;
            r4 = r6[0];
            if (!(r4 === r38)) { block = 500; continue; }
            r4 = r6[1];
            if (!(r4 === r37)) { block = 500; continue; }
            r4 = r6[2];
            if (!(r4 === r36)) { block = 500; continue; }
            r4 = r6[3];
            if (!(r4 === r35)) { block = 500; continue; }
            r4 = r6[4];
            if (!(r4 === r34)) { block = 500; continue; }
            r7 = r6[5];
            r4 = r33.menuHairline;
            if (!(r7 === r4)) { block = 500; continue; }
            r7 = r6[6];
            r4 = r33.primary;
            if (!(r7 === r4)) { block = 500; continue; }
            r7 = r6[7];
            r4 = r33.releaseTagBg;
            if (!(r7 === r4)) { block = 500; continue; }
            r7 = r6[8];
            r4 = r33.text;
            if (!(r7 === r4)) { block = 500; continue; }
            r7 = r6[9];
            r4 = r33.textMuted;
            if (!(r7 === r4)) { block = 500; continue; }
            r7 = r6[10];
            r4 = r33.textSecondary;
            if (!(r7 === r4)) { block = 500; continue; }
            r4 = r6[11];
            if (!(r4 === r32)) { block = 500; continue; }
            r4 = r6[12];
            if (!(r4 === r31)) { block = 500; continue; }
            r4 = r6[13];
            if (!(r4 === r30)) { block = 500; continue; }
            r4 = r6[14];
            if (!(r4 === r29)) { block = 500; continue; }
            r4 = r6[15];
            if (!(r4 === r28)) { block = 500; continue; }
            r4 = r6[16];
            if (!(r4 === r27)) { block = 500; continue; }
            r4 = r6[17];
            if (!(r4 === r24)) { block = 500; continue; }
            r4 = r6[18];
            if (!(r4 === r26)) { block = 500; continue; }
            r4 = r6[19];
            if (!(r4 === r23)) { block = 500; continue; }
            r17 = r6[20];
            r14 = r6[21];
            r13 = r6[22];
            r12 = r6[23];
            r11 = r6[24];
            r16 = r6[25];
            r15 = r6[26];
            r9 = r6[27];
            r8 = r6[28];
            r7 = r6[29];
            block = 3216; continue;
          case 500:
            if (r29) { block = 617; continue; }
            r4 = {action: "bookmarks", label: null, icon: null};
            r10 = "browser.menu.bookmarks";
            r10 = Reflect.apply(r26, r3, [r10]);
            r4.label = r10;
            r10 = r5[22];
            r4.icon = r10;
            r20 = [];
            r20[0] = r4;
            r4 = {action: "history", label: null, icon: null};
            r10 = "browser.menu.history";
            r10 = Reflect.apply(r26, r3, [r10]);
            r4.label = r10;
            r10 = r5[21];
            r4.icon = r10;
            r20[1] = r4;
            r4 = {action: "downloads", label: null, icon: null};
            r10 = "browser.menu.downloads";
            r10 = Reflect.apply(r26, r3, [r10]);
            r4.label = r10;
            r10 = r5[20];
            r4.icon = r10;
            r20[2] = r4;
            block = 887; continue;
          case 617:
            if (r30) { block = 626; continue; }
            r10 = [];
            block = 668; continue;
          case 626:
            r18 = {action: "reload", label: null, icon: null};
            r4 = "browser.page.reload";
            r4 = Reflect.apply(r26, r3, [r4]);
            r18.label = r4;
            r4 = r5[26];
            r18.icon = r4;
            r4 = [];
            r4[0] = r18;
            r10 = r4;
          case 668:
            r4 = [];
            r2 = 0;
            r48 = r4;
            r47 = r10;
            r46 = 0;
            r0 = H.append(r48, r47, r46);
            if (r30) { block = 695; continue; }
            r10 = [];
            block = 737; continue;
          case 695:
            r19 = {action: "share", label: null, icon: null};
            r18 = "browser.menu.share";
            r18 = Reflect.apply(r26, r3, [r18]);
            r19.label = r18;
            r18 = r5[25];
            r19.icon = r18;
            r18 = [];
            r18[0] = r19;
            r10 = r18;
          case 737:
            r48 = r4;
            r47 = r10;
            r46 = r0;
            r0 = H.append(r48, r47, r46);
            r10 = r32.length;
            if (r10 > r2) { block = 765; continue; }
            r10 = [];
            block = 807; continue;
          case 765:
            r19 = {action: "copyLink", label: null, icon: null};
            r18 = "browser.link.copy";
            r18 = Reflect.apply(r26, r3, [r18]);
            r19.label = r18;
            r18 = r5[24];
            r19.icon = r18;
            r18 = [];
            r18[0] = r19;
            r10 = r18;
          case 807:
            r48 = r4;
            r47 = r10;
            r46 = r0;
            r0 = H.append(r48, r47, r46);
            if (r30) { block = 829; continue; }
            r10 = [];
            block = 871; continue;
          case 829:
            r19 = {action: "openSystem", label: null, icon: null};
            r18 = "browser.openInSystem";
            r18 = Reflect.apply(r26, r3, [r18]);
            r19.label = r18;
            r18 = r5[23];
            r19.icon = r18;
            r18 = [];
            r18[0] = r19;
            r10 = r18;
          case 871:
            r48 = r4;
            r47 = r10;
            r46 = r0;
            r0 = H.append(r48, r47, r46);
            r20 = r4;
          case 887:
            if (r29) { block = 899; continue; }
            r10 = [];
            block = 1314; continue;
          case 899:
            r18 = {action: "find", label: null, icon: null};
            r4 = "browser.menu.find";
            r4 = Reflect.apply(r26, r3, [r4]);
            r18.label = r4;
            r4 = r5[19];
            r18.icon = r4;
            r4 = [];
            r4[0] = r18;
            r18 = {action: "desktopSite", label: null, icon: null};
            r19 = "browser.menu.desktopSite";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[18];
            r18.icon = r19;
            r4[1] = r18;
            r18 = {action: "reader", label: null, icon: null};
            r19 = "browser.menu.reader";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[17];
            r18.icon = r19;
            r4[2] = r18;
            r18 = {action: "zoomIn", label: null, icon: null};
            r19 = "browser.zoom.in";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[16];
            r18.icon = r19;
            r4[3] = r18;
            r18 = {action: "zoomOut", label: null, icon: null};
            r19 = "browser.zoom.out";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[15];
            r18.icon = r19;
            r4[4] = r18;
            r18 = {action: "zoomFit", label: null, icon: null};
            r19 = "browser.zoom.fit";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[14];
            r18.icon = r19;
            r4[5] = r18;
            if (r30) { block = 1122; continue; }
            r18 = [];
            block = 1179; continue;
          case 1122:
            if (r37) { block = 1136; continue; }
            r19 = "browser.menu.addBookmark";
            r19 = Reflect.apply(r26, r3, [r19]);
            block = 1145; continue;
          case 1136:
            r25 = "browser.menu.bookmarked";
            r19 = Reflect.apply(r26, r3, [r25]);
          case 1145:
            r25 = {action: "toggleBookmark", label: null, icon: null};
            r25.label = r19;
            r19 = make26525(r22);
            r25.icon = r19;
            r19 = [];
            r19[0] = r25;
            r18 = r19;
          case 1179:
            r46 = 6;
            r48 = r4;
            r47 = r18;
            r0 = H.append(r48, r47, r46);
            r18 = {action: "bookmarks", label: null, icon: null};
            r19 = "browser.menu.bookmarks";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[13];
            r18.icon = r19;
            H.own(r4, r0, r18, true);
            r2 = 1;
            r0 = r0 + r2;
            r18 = {action: "history", label: null, icon: null};
            r19 = "browser.menu.history";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[12];
            r18.icon = r19;
            H.own(r4, r0, r18, true);
            r18 = {action: "downloads", label: null, icon: null};
            r19 = "browser.menu.downloads";
            r19 = Reflect.apply(r26, r3, [r19]);
            r18.label = r19;
            r19 = r5[11];
            r18.icon = r19;
            r0 = r0 + r2;
            H.own(r4, r0, r18, true);
            r10 = r4;
          case 1314:
            if (r36) { block = 1323; continue; }
            r4 = [];
            block = 1379; continue;
          case 1323:
            if (r38) { block = 1337; continue; }
            r18 = "browser.annotate.menu";
            r18 = Reflect.apply(r26, r3, [r18]);
            block = 1346; continue;
          case 1337:
            r19 = "browser.menu.exitAnnotate";
            r18 = Reflect.apply(r26, r3, [r19]);
          case 1346:
            r19 = {action: "annotate", label: null, icon: null};
            r19.label = r18;
            r18 = r5[10];
            r19.icon = r18;
            r18 = [];
            r18[0] = r19;
            r4 = r18;
          case 1379:
            r40 = [];
            r2 = 0;
            r48 = r40;
            r47 = r10;
            r46 = 0;
            r46 = H.append(r48, r47, r46);
            r48 = r40;
            r47 = r4;
            r0 = H.append(r48, r47, r46);
            if (r34) { block = 1416; continue; }
            r4 = [];
            block = 1458; continue;
          case 1416:
            r18 = {action: "newPrivate", label: null, icon: null};
            r10 = "browser.menu.newPrivateTab";
            r10 = Reflect.apply(r26, r3, [r10]);
            r18.label = r10;
            r10 = r5[9];
            r18.icon = r10;
            r10 = [];
            r10[0] = r18;
            r4 = r10;
          case 1458:
            r48 = r40;
            r47 = r4;
            r46 = r0;
            r0 = H.append(r48, r47, r46);
            if (r29) { block = 1480; continue; }
            r4 = [];
            block = 1522; continue;
          case 1480:
            r18 = {action: "devtools", label: null, icon: null};
            r10 = "previewBrowser.devtools";
            r10 = Reflect.apply(r26, r3, [r10]);
            r18.label = r10;
            r10 = r5[8];
            r18.icon = r10;
            r10 = [];
            r10[0] = r18;
            r4 = r10;
          case 1522:
            r48 = r40;
            r47 = r4;
            r46 = r0;
            r1 = H.append(r48, r47, r46);
            r4 = {action: "closeBrowser", label: null, icon: null};
            r10 = "browser.menu.closeBrowser";
            r10 = Reflect.apply(r26, r3, [r10]);
            r4.label = r10;
            r10 = r5[7];
            r4.icon = r10;
            H.own(r40, r1, r4, true);
            if (r35) { block = 1580; continue; }
            r4 = [];
            block = 1622; continue;
          case 1580:
            r18 = {action: "backToApp", label: null, icon: null};
            r10 = "browser.menu.backToApp";
            r10 = Reflect.apply(r26, r3, [r10]);
            r18.label = r10;
            r10 = r5[6];
            r18.icon = r10;
            r10 = [];
            r10[0] = r18;
            r4 = r10;
          case 1622:
            r0 = 1;
            r46 = r1 + r0;
            r48 = r40;
            r47 = r4;
            r1 = H.append(r48, r47, r46);
            r4 = make26526(r22);
            r22[9] = r4;
            r4 = make26527(r22);
            r22[10] = r4;
            r4 = r21[14];
            r4 = Reflect.apply(r39, r3, [r4]);
            r10 = r4.BottomActionSheet;
            r18 = r6[30];
            r4 = r33.textMuted;
            if (!(r18 === r4)) { block = 1691; continue; }
            r25 = r6[31];
            block = 1798; continue;
          case 1691:
            r4 = r5[5];
            r19 = r4.jsx;
            r4 = r5[2];
            r18 = r4.View;
            r4 = {style: null};
            r41 = r21[10];
            r41 = Reflect.apply(r39, r3, [r41]);
            r41 = r41.styles;
            r42 = r41.menuHandle;
            r41 = [];
            r41[0] = r42;
            r42 = {backgroundColor: null, opacity: 0.4};
            r43 = r33.textMuted;
            r42.backgroundColor = r43;
            r41[1] = r42;
            r4.style = r41;
            r4 = Reflect.apply(r19, r3, [r18, r4]);
            r18 = r33.textMuted;
            r1 = 30;
            r6[r1] = r18;
            r1 = 31;
            r6[r1] = r4;
            r25 = r4;
          case 1798:
            r18 = r6[32];
            r4 = r33.releaseTagBg;
            if (!(r18 === r4)) { block = 1818; continue; }
            r19 = r6[33];
            block = 1879; continue;
          case 1818:
            r4 = r5[27];
            r18 = r4.accountAvatar;
            r4 = [];
            r4[0] = r18;
            r18 = {backgroundColor: null};
            r41 = r33.releaseTagBg;
            r18.backgroundColor = r41;
            r4[1] = r18;
            r18 = r33.releaseTagBg;
            r1 = 32;
            r6[r1] = r18;
            r1 = 33;
            r6[r1] = r4;
            r19 = r4;
          case 1879:
            r18 = r6[34];
            r4 = r33.textSecondary;
            if (!(r18 === r4)) { block = 1898; continue; }
            r18 = r6[35];
            block = 1969; continue;
          case 1898:
            r4 = r5[5];
            r42 = r4.jsx;
            r4 = r21[9];
            r4 = Reflect.apply(r39, r3, [r4]);
            r41 = r4.IconAvatarOutline16;
            r4 = {size: 29, color: null};
            r43 = r33.textSecondary;
            r4.color = r43;
            r4 = Reflect.apply(r42, r3, [r41, r4]);
            r41 = r33.textSecondary;
            r1 = 34;
            r6[r1] = r41;
            r1 = 35;
            r6[r1] = r4;
            r18 = r4;
          case 1969:
            r4 = r6[36];
            if (!(r4 === r19)) { block = 1991; continue; }
            r4 = r6[37];
            if (!(r4 === r18)) { block = 1991; continue; }
            r41 = r6[38];
            block = 2053; continue;
          case 1991:
            r4 = r5[5];
            r43 = r4.jsx;
            r4 = r5[2];
            r42 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r19;
            r4.children = r18;
            r4 = Reflect.apply(r43, r3, [r42, r4]);
            r1 = 36;
            r6[r1] = r19;
            r1 = 37;
            r6[r1] = r18;
            r1 = 38;
            r6[r1] = r4;
            r41 = r4;
          case 2053:
            r18 = r6[39];
            r4 = r33.text;
            if (!(r18 === r4)) { block = 2072; continue; }
            r19 = r6[40];
            block = 2131; continue;
          case 2072:
            r4 = r5[27];
            r18 = r4.accountTitle;
            r4 = [];
            r4[0] = r18;
            r18 = {color: null};
            r42 = r33.text;
            r18.color = r42;
            r4[1] = r18;
            r18 = r33.text;
            r1 = 39;
            r6[r1] = r18;
            r1 = 40;
            r6[r1] = r4;
            r19 = r4;
          case 2131:
            r4 = r6[41];
            if (!(r4 === r26)) { block = 2145; continue; }
            r18 = r6[42];
            block = 2171; continue;
          case 2145:
            r4 = "browser.menu.localBrowser";
            r4 = Reflect.apply(r26, r3, [r4]);
            r1 = 41;
            r6[r1] = r26;
            r1 = 42;
            r6[r1] = r4;
            r18 = r4;
          case 2171:
            r4 = r6[43];
            if (!(r4 === r19)) { block = 2193; continue; }
            r4 = r6[44];
            if (!(r4 === r18)) { block = 2193; continue; }
            r42 = r6[45];
            block = 2259; continue;
          case 2193:
            r4 = r5[5];
            r44 = r4.jsx;
            r4 = r5[3];
            r43 = r4.default;
            r4 = {numberOfLines: 1, style: null, children: null};
            r4.style = r19;
            r4.children = r18;
            r4 = Reflect.apply(r44, r3, [r43, r4]);
            r1 = 43;
            r6[r1] = r19;
            r1 = 44;
            r6[r1] = r18;
            r1 = 45;
            r6[r1] = r4;
            r42 = r4;
          case 2259:
            r18 = r6[46];
            r4 = r33.textSecondary;
            if (!(r18 === r4)) { block = 2278; continue; }
            r43 = r6[47];
            block = 2337; continue;
          case 2278:
            r4 = r5[27];
            r18 = r4.accountDesc;
            r4 = [];
            r4[0] = r18;
            r18 = {color: null};
            r19 = r33.textSecondary;
            r18.color = r19;
            r4[1] = r18;
            r18 = r33.textSecondary;
            r1 = 46;
            r6[r1] = r18;
            r1 = 47;
            r6[r1] = r4;
            r43 = r4;
          case 2337:
            r4 = r6[48];
            if (!(r4 === r26)) { block = 2351; continue; }
            r19 = r6[49];
            block = 2377; continue;
          case 2351:
            r4 = "browser.menu.localBrowserDesc";
            r4 = Reflect.apply(r26, r3, [r4]);
            r1 = 48;
            r6[r1] = r26;
            r1 = 49;
            r6[r1] = r4;
            r19 = r4;
          case 2377:
            r4 = r6[50];
            if (!(r4 === r43)) { block = 2399; continue; }
            r4 = r6[51];
            if (!(r4 === r19)) { block = 2399; continue; }
            r18 = r6[52];
            block = 2465; continue;
          case 2399:
            r4 = r5[5];
            r45 = r4.jsx;
            r4 = r5[3];
            r44 = r4.default;
            r4 = {numberOfLines: 1, style: null, children: null};
            r4.style = r43;
            r4.children = r19;
            r4 = Reflect.apply(r45, r3, [r44, r4]);
            r1 = 50;
            r6[r1] = r43;
            r1 = 51;
            r6[r1] = r19;
            r1 = 52;
            r6[r1] = r4;
            r18 = r4;
          case 2465:
            r4 = r6[53];
            if (!(r4 === r42)) { block = 2487; continue; }
            r4 = r6[54];
            if (!(r4 === r18)) { block = 2487; continue; }
            r19 = r6[55];
            block = 2571; continue;
          case 2487:
            r4 = r5[5];
            r44 = r4.jsxs;
            r4 = r5[2];
            r43 = r4.View;
            r4 = {style: null, children: null};
            r45 = r5[27];
            r45 = r45.accountText;
            r4.style = r45;
            r45 = [];
            r45[0] = r42;
            r45[1] = r18;
            r4.children = r45;
            r4 = Reflect.apply(r44, r3, [r43, r4]);
            r1 = 53;
            r6[r1] = r42;
            r1 = 54;
            r6[r1] = r18;
            r1 = 55;
            r6[r1] = r4;
            r19 = r4;
          case 2571:
            r4 = r6[56];
            if (!(r4 === r41)) { block = 2593; continue; }
            r4 = r6[57];
            if (!(r4 === r19)) { block = 2593; continue; }
            r18 = r6[58];
            block = 2677; continue;
          case 2593:
            r4 = r5[5];
            r43 = r4.jsxs;
            r4 = r5[2];
            r42 = r4.View;
            r4 = {style: null, children: null};
            r44 = r5[27];
            r44 = r44.accountCard;
            r4.style = r44;
            r44 = [];
            r44[0] = r41;
            r44[1] = r19;
            r4.children = r44;
            r4 = Reflect.apply(r43, r3, [r42, r4]);
            r1 = 56;
            r6[r1] = r41;
            r1 = 57;
            r6[r1] = r19;
            r1 = 58;
            r6[r1] = r4;
            r18 = r4;
          case 2677:
            r19 = r20.map;
            r4 = make26528(r22);
            r20 = Reflect.apply(r19, r20, [r4]);
            r4 = r6[59];
            if (!(r4 === r20)) { block = 2706; continue; }
            r19 = r6[60];
            block = 2781; continue;
          case 2706:
            r4 = r5[5];
            r42 = r4.jsx;
            r4 = r5[2];
            r41 = r4.View;
            r4 = {style: null, children: null};
            r43 = r21[10];
            r43 = Reflect.apply(r39, r3, [r43]);
            r43 = r43.styles;
            r43 = r43.menuPrimeRow;
            r4.style = r43;
            r4.children = r20;
            r4 = Reflect.apply(r42, r3, [r41, r4]);
            r1 = 59;
            r6[r1] = r20;
            r1 = 60;
            r6[r1] = r4;
            r19 = r4;
          case 2781:
            r20 = r6[61];
            r4 = r33.menuHairline;
            if (!(r20 === r4)) { block = 2801; continue; }
            r20 = r6[62];
            block = 2906; continue;
          case 2801:
            r4 = r5[5];
            r42 = r4.jsx;
            r4 = r5[2];
            r41 = r4.View;
            r4 = {style: null};
            r43 = r21[10];
            r43 = Reflect.apply(r39, r3, [r43]);
            r43 = r43.styles;
            r44 = r43.menuSep;
            r43 = [];
            r43[0] = r44;
            r44 = {backgroundColor: null};
            r45 = r33.menuHairline;
            r44.backgroundColor = r45;
            r43[1] = r44;
            r4.style = r43;
            r4 = Reflect.apply(r42, r3, [r41, r4]);
            r41 = r33.menuHairline;
            r1 = 61;
            r6[r1] = r41;
            r1 = 62;
            r6[r1] = r4;
            r20 = r4;
          case 2906:
            r4 = r5[2];
            r4 = r4.View;
            r21 = r21[10];
            r21 = Reflect.apply(r39, r3, [r21]);
            r21 = r21.styles;
            r21 = r21.menuSmallGrid;
            r39 = r40.map;
            r22 = make26529(r22);
            r22 = Reflect.apply(r39, r40, [r22]);
            r6[r2] = r38;
            r6[r0] = r37;
            r0 = 2;
            r6[r0] = r36;
            r0 = 3;
            r6[r0] = r35;
            r0 = 4;
            r6[r0] = r34;
            r34 = r33.menuHairline;
            r0 = 5;
            r6[r0] = r34;
            r34 = r33.primary;
            r0 = 6;
            r6[r0] = r34;
            r34 = r33.releaseTagBg;
            r0 = 7;
            r6[r0] = r34;
            r34 = r33.text;
            r0 = 8;
            r6[r0] = r34;
            r34 = r33.textMuted;
            r0 = 9;
            r6[r0] = r34;
            r33 = r33.textSecondary;
            r0 = 10;
            r6[r0] = r33;
            r0 = 11;
            r6[r0] = r32;
            r0 = 12;
            r6[r0] = r31;
            r0 = 13;
            r6[r0] = r30;
            r0 = 14;
            r6[r0] = r29;
            r0 = 15;
            r6[r0] = r28;
            r0 = 16;
            r6[r0] = r27;
            r0 = 17;
            r6[r0] = r24;
            r0 = 18;
            r6[r0] = r26;
            r0 = 19;
            r6[r0] = r23;
            r0 = 20;
            r6[r0] = r4;
            r0 = 21;
            r6[r0] = r10;
            r0 = 22;
            r6[r0] = r18;
            r0 = 23;
            r6[r0] = r19;
            r0 = 24;
            r6[r0] = r20;
            r0 = 25;
            r6[r0] = r21;
            r0 = 26;
            r6[r0] = r22;
            r0 = 27;
            r6[r0] = r23;
            r0 = 28;
            r6[r0] = r24;
            r0 = 29;
            r6[r0] = r25;
            r11 = r20;
            r7 = r25;
            r8 = r24;
            r9 = r23;
            r15 = r22;
            r16 = r21;
            r12 = r19;
            r13 = r18;
            r14 = r10;
            r17 = r4;
          case 3216:
            r4 = r6[63];
            if (!(r4 === r17)) { block = 3246; continue; }
            r4 = r6[64];
            if (!(r4 === r16)) { block = 3246; continue; }
            r4 = r6[65];
            if (!(r4 === r15)) { block = 3246; continue; }
            r10 = r6[66];
            block = 3306; continue;
          case 3246:
            r4 = r5[5];
            r18 = r4.jsx;
            r4 = {style: null, children: null};
            r4.style = r16;
            r4.children = r15;
            r4 = Reflect.apply(r18, r3, [r17, r4]);
            r0 = 63;
            r6[r0] = r17;
            r0 = 64;
            r6[r0] = r16;
            r0 = 65;
            r6[r0] = r15;
            r0 = 66;
            r6[r0] = r4;
            r10 = r4;
          case 3306:
            r4 = r6[67];
            if (!(r4 === r14)) { block = 3379; continue; }
            r4 = r6[68];
            if (!(r4 === r13)) { block = 3379; continue; }
            r4 = r6[69];
            if (!(r4 === r12)) { block = 3379; continue; }
            r4 = r6[70];
            if (!(r4 === r11)) { block = 3379; continue; }
            r4 = r6[71];
            if (!(r4 === r10)) { block = 3379; continue; }
            r4 = r6[72];
            if (!(r4 === r9)) { block = 3379; continue; }
            r4 = r6[73];
            if (!(r4 === r8)) { block = 3379; continue; }
            r4 = r6[74];
            if (!(r4 === r7)) { block = 3379; continue; }
            r4 = r6[75];
            block = 3506; continue;
          case 3379:
            r5 = r5[5];
            r15 = r5.jsxs;
            r5 = {visible: null, onClose: null, children: null};
            r5.visible = r9;
            r5.onClose = r8;
            r16 = [];
            r16[0] = r7;
            r16[1] = r13;
            r16[2] = r12;
            r16[3] = r11;
            r16[4] = r10;
            r5.children = r16;
            r5 = Reflect.apply(r15, r3, [r14, r5]);
            r0 = 67;
            r6[r0] = r14;
            r0 = 68;
            r6[r0] = r13;
            r0 = 69;
            r6[r0] = r12;
            r0 = 70;
            r6[r0] = r11;
            r0 = 71;
            r6[r0] = r10;
            r0 = 72;
            r6[r0] = r9;
            r0 = 73;
            r6[r0] = r8;
            r0 = 74;
            r6[r0] = r7;
            r0 = 75;
            r6[r0] = r5;
            r4 = r5;
          case 3506:
            return r4;
        }
      }
    }, env);
  }

  // F16061 · _temp19
  function make16061(env) {
    return H.capture(function _temp19(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconArrowLeftOutline18 = value5.IconArrowLeftOutline18;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconArrowLeftOutline18, value6);
    }, env);
  }

  // F16062 · _temp18
  function make16062(env) {
    return H.capture(function _temp18(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconCloseOutline16 = value5.IconCloseOutline16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconCloseOutline16, value6);
    }, env);
  }

  // F16063 · _temp17
  function make16063(env) {
    return H.capture(function _temp17(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconMenuOutline18 = value5.IconMenuOutline18;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconMenuOutline18, value6);
    }, env);
  }

  // F16064 · _temp16
  function make16064(env) {
    return H.capture(function _temp16(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconEyeClosedOutline16 = value5.IconEyeClosedOutline16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconEyeClosedOutline16, value6);
    }, env);
  }

  // F16065 · _temp15
  function make16065(env) {
    return H.capture(function _temp15(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconEditOutline16 = value5.IconEditOutline16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconEditOutline16, value6);
    }, env);
  }

  // F16066 · _temp14
  function make16066(env) {
    return H.capture(function _temp14(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconDownloadFill16 = value5.IconDownloadFill16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconDownloadFill16, value6);
    }, env);
  }

  // F16067 · _temp13
  function make16067(env) {
    return H.capture(function _temp13(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconClockFill16 = value5.IconClockFill16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconClockFill16, value6);
    }, env);
  }

  // F16068 · _temp12
  function make16068(env) {
    return H.capture(function _temp12(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconBookmarkFill16 = value5.IconBookmarkFill16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconBookmarkFill16, value6);
    }, env);
  }

  // F16069 · _temp11
  function make16069(env) {
    return H.capture(function _temp11(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconUndoOutline16 = value5.IconUndoOutline16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconUndoOutline16, value6);
    }, env);
  }

  // F16070 · _temp10
  function make16070(env) {
    return H.capture(function _temp10(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconUnstageOutline16 = value5.IconUnstageOutline16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconUnstageOutline16, value6);
    }, env);
  }

  // F16071 · _temp1
  function make16071(env) {
    return H.capture(function _temp1(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconPlusOutline16 = value5.IconPlusOutline16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconPlusOutline16, value6);
    }, env);
  }

  // F16072 · _temp0
  function make16072(env) {
    return H.capture(function _temp0(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconEyeOutline16 = value5.IconEyeOutline16;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconEyeOutline16, value6);
    }, env);
  }

  // F16073 · _temp9
  function make16073(env) {
    return H.capture(function _temp9(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconGlobeOutline18 = value5.IconGlobeOutline18;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconGlobeOutline18, value6);
    }, env);
  }

  // F16074 · _temp8
  function make16074(env) {
    return H.capture(function _temp8(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconSearchOutline14 = value5.IconSearchOutline14;
      const value6 = {size: 20, color: null};
      value6.color = arg1;
      return get_jsx(get_IconSearchOutline14, value6);
    }, env);
  }

  // F16075 · _temp7
  function make16075(env) {
    return H.capture(function _temp7(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconDownloadFill16 = value5.IconDownloadFill16;
      const value6 = {size: 26, color: null};
      value6.color = arg1;
      return get_jsx(get_IconDownloadFill16, value6);
    }, env);
  }

  // F16076 · _temp6
  function make16076(env) {
    return H.capture(function _temp6(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconClockFill16 = value5.IconClockFill16;
      const value6 = {size: 26, color: null};
      value6.color = arg1;
      return get_jsx(get_IconClockFill16, value6);
    }, env);
  }

  // F16077 · _temp5
  function make16077(env) {
    return H.capture(function _temp5(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconBookmarkFill16 = value5.IconBookmarkFill16;
      const value6 = {size: 26, color: null};
      value6.color = arg1;
      return get_jsx(get_IconBookmarkFill16, value6);
    }, env);
  }

  // F16078 · _temp4
  function make16078(env) {
    return H.capture(function _temp4(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconBrowseOutline14 = value5.IconBrowseOutline14;
      const value6 = {size: 26, color: null};
      value6.color = arg1;
      return get_jsx(get_IconBrowseOutline14, value6);
    }, env);
  }

  // F16079 · _temp3
  function make16079(env) {
    return H.capture(function _temp3(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconCopyOutline16 = value5.IconCopyOutline16;
      const value6 = {size: 26, color: null};
      value6.color = arg1;
      return get_jsx(get_IconCopyOutline16, value6);
    }, env);
  }

  // F16080 · _temp2
  function make16080(env) {
    return H.capture(function _temp2(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconShareFill16 = value5.IconShareFill16;
      const value6 = {size: 26, color: null};
      value6.color = arg1;
      return get_jsx(get_IconShareFill16, value6);
    }, env);
  }

  // F16081 · _temp
  function make16081(env) {
    return H.capture(function _temp(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_IconReloadOutline16 = value5.IconReloadOutline16;
      const value6 = {size: 26, color: null};
      value6.color = arg1;
      return get_jsx(get_IconReloadOutline16, value6);
    }, env);
  }

  // F26525 · icon
  function make26525(env) {
    return H.capture(function icon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = env;
      r1 = r1[1];
      r2 = env.p;
      r3 = r2[5];
      r4 = r3.jsx;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      if (!(r1)) {
        r3 = r2.IconBookmarkOutline16;
        r1 = {size: 20, color: null};
        r1.color = r5;
        r1 = Reflect.apply(r4, r0, [r3, r1]);
      } else {
        r3 = r2.IconBookmarkFill16;
        r2 = {size: 20, color: null};
        r2.color = r5;
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F26526 · selectedOf
  function make26526(env) {
    return H.capture(function selectedOf(arg1) {
    }, env);
  }

  // F26527 · cell
  function make26527(env) {
    return H.capture(function cell(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(env);
            r1 = arg1;
            r5[0] = r1;
            r3 = r2[9];
            r4 = r1.action;
            if (typeof r3 === "function") { block = 40; continue; }
            r22 = "Trying to call a non-function";
            r3 = H.invalid(r22);
          case 40:
            r3 = "desktopSite";
            if (r4 === r3) { block = 82; continue; }
            r3 = "toggleBookmark";
            if (r4 === r3) { block = 76; continue; }
            r3 = "annotate";
            r16 = void 0;
            if (!(r4 === r3)) { block = 86; continue; }
            r16 = r2[5];
            block = 86; continue;
          case 76:
            r16 = r2[1];
            block = 86; continue;
          case 82:
            r16 = r2[0];
          case 86:
            r9 = arg2;
            r3 = r2[7];
            if (r9) { block = 106; continue; }
            r15 = r3.textSecondary;
            r11 = r3;
            block = 114; continue;
          case 106:
            r15 = r3.primary;
            r11 = r3;
          case 114:
            r7 = env.p;
            r8 = r7[5];
            r4 = r8.jsxs;
            r2 = r7[4];
            r3 = r2.default;
            if (r9) { block = 150; continue; }
            r2 = r7[27];
            r6 = r2.smallCell;
            block = 180; continue;
          case 150:
            r10 = r7[0];
            r2 = r7[1];
            r2 = r2[10];
            r0 = void 0;
            r2 = Reflect.apply(r10, r0, [r2]);
            r2 = r2.styles;
            r6 = r2.menuPrimeCell;
          case 180:
            r2 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
            r2.style = r6;
            r6 = r1.label;
            r2.accessibilityLabel = r6;
            r6 = {selected: null};
            r6.selected = r16;
            r2.accessibilityState = r6;
            r5 = make33778(r5);
            r2.onPress = r5;
            r13 = r8.jsxs;
            r5 = r7[2];
            r12 = r5.View;
            r5 = {style: null, children: null};
            r10 = r7[0];
            r6 = r7[1];
            r14 = r6[10];
            r0 = void 0;
            r14 = Reflect.apply(r10, r0, [r14]);
            r14 = r14.styles;
            r14 = r14.menuCellIcon;
            r5.style = r14;
            r14 = r1.icon;
            r15 = Reflect.apply(r14, r1, [r15]);
            r14 = [];
            r14[0] = r15;
            r15 = null;
            if (!r16) { block = 348; continue; }
            r18 = r8.jsx;
            r16 = r6[9];
            r16 = Reflect.apply(r10, r0, [r16]);
            r17 = r16.IconCheckOutline16;
            r16 = {size: 11, color: null};
            r19 = r11.primary;
            r16.color = r19;
            r15 = Reflect.apply(r18, r0, [r17, r16]);
          case 348:
            r14[1] = r15;
            r5.children = r14;
            r12 = Reflect.apply(r13, r0, [r12, r5]);
            r5 = [];
            r5[0] = r12;
            r8 = r8.jsx;
            r7 = r7[3];
            r7 = r7.default;
            r6 = r6[10];
            r6 = Reflect.apply(r10, r0, [r6]);
            r6 = r6.styles;
            if (r9) { block = 409; continue; }
            r10 = r6.menuSmallLabel;
            block = 415; continue;
          case 409:
            r10 = r6.menuPrimeLabel;
          case 415:
            r6 = {numberOfLines: 2, style: null, children: null};
            r9 = [];
            r9[0] = r10;
            r10 = {color: null};
            r11 = r11.text;
            r10.color = r11;
            r9[1] = r10;
            r6.style = r9;
            r9 = r1.label;
            r6.children = r9;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r5[1] = r6;
            r2.children = r5;
            r1 = r1.action;
            r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F26528
  function make26528(env) {
    return H.capture(function fn26528(arg1) {
      const value = env[10];
      return value(arg1, true);
    }, env);
  }

  // F26529
  function make26529(env) {
    return H.capture(function fn26529(arg1) {
      const value = env[10];
      return value(arg1, false);
    }, env);
  }

  // F33778 · onPress
  function make33778(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r4 = r3.action;
            r2 = "annotate";
            if (!(r4 === r2)) { block = 35; continue; }
            r2 = env.p;
            r4 = r2[5];
            if (r4) { block = 183; continue; }
          case 35:
            r5 = r3.action;
            r4 = "copyLink";
            if (r5 === r4) { block = 71; continue; }
            r4 = env.p;
            r4 = r4[2];
            r3 = r3.action;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            return r0;
          case 71:
            r3 = env.p.p;
            r5 = r3[0];
            r4 = r3[1];
            r3 = r4[11];
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r3]);
            r7 = r3.copyText;
            r3 = r4[12];
            r3 = Reflect.apply(r5, r0, [r3]);
            r8 = r3.originalPreviewUrl;
            r3 = env.p;
            r6 = r3[6];
            r6 = Reflect.apply(r8, r0, [r6]);
            r6 = Reflect.apply(r7, r0, [r6]);
            r4 = r4[13];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.showToast;
            r4 = {text: null};
            r7 = r3[8];
            r6 = "common.copied";
            r6 = Reflect.apply(r7, r0, [r6]);
            r4.text = r6;
            r4 = Reflect.apply(r5, r0, [r4]);
            r3 = r3[3];
            r3 = Reflect.apply(r3, r0, []);
            return r0;
          case 183:
            r3 = r2[3];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
            r2 = r2[4];
            r1 = null;
            if (r2 == r1) { block = 207; continue; }
            r2 = Reflect.apply(r2, r0, []);
          case 207:
            return r0;
        }
      }
    }, env);
  }

  return make2287(void 0);
};
