// Metro 2712 · RightRail
module.exports = function(H) {
  // F2713
  function make2713(env) {
    return H.capture(function module2712(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make18035(scope);
      scope[12] = make18036(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RightRail = void 0;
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
      const value15 = dependencies[3];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[10] = 8;
      const get_default6 = value4.default;
      const get_memo = get_default6.memo;
      const fn_RightRail = make18037(scope);
      const value19 = Reflect.apply(get_memo, get_default6, [fn_RightRail]);
      exports.RightRail = value19;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {scroll: null, scrollBody: null, group: null, groupTitle: null, rail: null, marketBar: null, marketRow: null, marketLabel: null, entry: null, caption: null, entryIcon: null, unreadDot: null};
      const value21 = {flex: 1};
      value20.scroll = value21;
      const value22 = {paddingTop: 12, paddingHorizontal: 4, paddingBottom: 20, gap: 16};
      value20.scrollBody = value22;
      const value23 = {gap: 8};
      value20.group = value23;
      const value24 = {fontSize: 11, fontWeight: "700", paddingHorizontal: 4};
      value20.groupTitle = value24;
      const value25 = {flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-start", alignItems: "flex-start", gap: 10};
      value20.rail = value25;
      const value26 = {marginLeft: -12, marginRight: -12, borderTopWidth: null, paddingTop: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value26.borderTopWidth = get_hairlineWidth;
      value20.marketBar = value26;
      const value27 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 32, paddingHorizontal: 14, borderRadius: 12, borderCurve: "continuous"};
      value20.marketRow = value27;
      const value28 = {flex: 1, fontSize: 13};
      value20.marketLabel = value28;
      const value29 = {width: 60, paddingVertical: 10, borderRadius: 12, borderCurve: "continuous", alignItems: "center", gap: 4};
      value20.entry = value29;
      const value30 = {fontSize: 10};
      value20.caption = value30;
      const value31 = {width: 20, height: 20, borderRadius: 5, borderCurve: "continuous"};
      value20.entryIcon = value31;
      const value32 = {position: "absolute", top: -2, right: -4, width: 8, height: 8, borderRadius: 4};
      value20.unreadDot = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[11] = value33;
      return void 0;
    }, env);
  }

  // F18035 · RailGroup
  function make18035(env) {
    return H.capture(function RailGroup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = arg1;
            r6 = r9[0];
            r2 = r9[1];
            r4 = r2[9];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r3.title;
            r3 = r3.children;
            r2 = r2[10];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r6 = r2.colors;
            r7 = r4[0];
            r2 = r6.textMuted;
            if (!(r7 === r2)) { block = 90; continue; }
            r7 = r4[1];
            block = 148; continue;
          case 90:
            r2 = r9[11];
            r8 = r2.groupTitle;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r10 = r6.textMuted;
            r8.color = r10;
            r2[1] = r8;
            r6 = r6.textMuted;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 148:
            r2 = r4[2];
            if (!(r2 === r7)) { block = 170; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 170; continue; }
            r6 = r4[4];
            block = 232; continue;
          case 170:
            r2 = r9[8];
            r10 = r2.jsx;
            r2 = r9[7];
            r8 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r7;
            r2.children = r5;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 232:
            r2 = r4[5];
            if (!(r2 === r3)) { block = 246; continue; }
            r5 = r4[6];
            block = 311; continue;
          case 246:
            r2 = r9[8];
            r8 = r2.jsx;
            r2 = r9[3];
            r7 = r2.View;
            r2 = {style: null, children: null};
            r10 = r9[11];
            r10 = r10.rail;
            r2.style = r10;
            r2.children = r3;
            r2 = Reflect.apply(r8, r1, [r7, r2]);
            r0 = 5;
            r4[r0] = r3;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 311:
            r2 = r4[7];
            if (!(r2 === r6)) { block = 333; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 333; continue; }
            r2 = r4[9];
            block = 417; continue;
          case 333:
            r3 = r9[8];
            r8 = r3.jsxs;
            r3 = r9[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[11];
            r9 = r9.group;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 417:
            return r2;
        }
      }
    }, env);
  }

  // F18036 · _temp
  function make18036(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[31];
      const value4 = value(value3);
      const get_openRightPanelEntry = value4.openRightPanelEntry;
      return get_openRightPanelEntry("files");
    }, env);
  }

  // F18037 · RightRail
  function make18037(env) {
    return H.capture(function RightRail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r11 = H.scope(env);
            r19 = r8[0];
            r7 = r8[1];
            r9 = r7[9];
            r2 = void 0;
            r9 = Reflect.apply(r19, r2, [r9]);
            r9 = r9.c;
            r1 = 304;
            r9 = Reflect.apply(r9, r2, [r1]);
            r10 = arg1;
            r17 = r10.onNavigate;
            r11[0] = r17;
            r10 = r7[10];
            r10 = Reflect.apply(r19, r2, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r2, []);
            r13 = r10.colors;
            r11[1] = r13;
            r10 = r7[11];
            r10 = Reflect.apply(r19, r2, [r10]);
            r10 = r10.useT;
            r18 = Reflect.apply(r10, r2, []);
            r11[2] = r18;
            r10 = r7[12];
            r10 = Reflect.apply(r19, r2, [r10]);
            r10 = r10.useSafeAreaInsets;
            r10 = Reflect.apply(r10, r2, []);
            r3 = r8[10];
            r10 = r10.bottom;
            r15 = r3 + r10;
            r20 = r8[2];
            r12 = r20.useState;
            r10 = r7[13];
            r10 = Reflect.apply(r19, r2, [r10]);
            r10 = r10.getPreviewSnapshot;
            r12 = Reflect.apply(r12, r2, [r10]);
            r14 = r12;
            r10 = H.begin(r14);
            r12 = r14;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r16 = r10;
            r3 = r16 === r2;
            r38 = void 0;
            if (r3) { block = 192; continue; }
            r38 = r12;
          case 192:
            r12 = void 0;
            if (r3) { block = 222; continue; }
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r16 = r10;
            r4 = r16 === r2;
            r12 = void 0;
            r3 = r4;
            if (r4) { block = 222; continue; }
            r12 = r14;
            r3 = r4;
          case 222:
            r11[3] = r12;
            if (r3) { block = 232; continue; }
            H.close(r10, false);
          case 232:
            r16 = r20.useSyncExternalStore;
            r10 = r7[14];
            r10 = Reflect.apply(r19, r2, [r10]);
            r14 = r10.subscribeBrowser;
            r10 = r7[14];
            r10 = Reflect.apply(r19, r2, [r10]);
            r12 = r10.getBrowserSnapshot;
            r10 = r7[14];
            r10 = Reflect.apply(r19, r2, [r10]);
            r10 = r10.getBrowserSnapshot;
            r10 = Reflect.apply(r16, r2, [r14, r12, r10]);
            r12 = r7[15];
            r12 = Reflect.apply(r19, r2, [r12]);
            r12 = r12.useFeedbackUnread;
            r16 = Reflect.apply(r12, r2, []);
            r12 = r7[16];
            r12 = Reflect.apply(r19, r2, [r12]);
            r12 = r12.useAnnouncementUnread;
            r33 = Reflect.apply(r12, r2, []);
            r12 = r7[17];
            r12 = Reflect.apply(r19, r2, [r12]);
            r12 = r12.useExtensionEntries;
            r14 = Reflect.apply(r12, r2, []);
            r12 = r7[18];
            r12 = Reflect.apply(r19, r2, [r12]);
            r12 = r12.useDevMode;
            r22 = Reflect.apply(r12, r2, []);
            r12 = r7[19];
            r12 = Reflect.apply(r19, r2, [r12]);
            r12 = r12.useRemoteExtensionsShared;
            r26 = Reflect.apply(r12, r2, []);
            r11[4] = r26;
            r12 = r9[0];
            if (!(r12 === r18)) { block = 403; continue; }
            r28 = r9[1];
            block = 428; continue;
          case 403:
            r12 = "misc.rail.browser";
            r12 = Reflect.apply(r18, r2, [r12]);
            r1 = 0;
            r9[r1] = r18;
            r1 = 1;
            r9[r1] = r12;
            r28 = r12;
          case 428:
            r12 = r9[2];
            if (!(r12 === r18)) { block = 442; continue; }
            r27 = r9[3];
            block = 468; continue;
          case 442:
            r12 = "misc.rail.directory";
            r12 = Reflect.apply(r18, r2, [r12]);
            r1 = 2;
            r9[r1] = r18;
            r1 = 3;
            r9[r1] = r12;
            r27 = r12;
          case 468:
            r12 = r9[4];
            if (!(r12 === r18)) { block = 482; continue; }
            r25 = r9[5];
            block = 508; continue;
          case 482:
            r12 = "drawer.logo.bookmarks";
            r12 = Reflect.apply(r18, r2, [r12]);
            r1 = 4;
            r9[r1] = r18;
            r1 = 5;
            r9[r1] = r12;
            r25 = r12;
          case 508:
            r12 = r9[6];
            if (!(r12 === r18)) { block = 522; continue; }
            r24 = r9[7];
            block = 548; continue;
          case 522:
            r12 = "feedback.title";
            r12 = Reflect.apply(r18, r2, [r12]);
            r1 = 6;
            r9[r1] = r18;
            r1 = 7;
            r9[r1] = r12;
            r24 = r12;
          case 548:
            r12 = r9[8];
            if (!(r12 === r18)) { block = 562; continue; }
            r23 = r9[9];
            block = 588; continue;
          case 562:
            r12 = "misc.rail.market";
            r12 = Reflect.apply(r18, r2, [r12]);
            r1 = 8;
            r9[r1] = r18;
            r1 = 9;
            r9[r1] = r12;
            r23 = r12;
          case 588:
            r12 = r9[10];
            if (!(r12 === r28)) { block = 634; continue; }
            r12 = r9[11];
            if (!(r12 === r27)) { block = 634; continue; }
            r12 = r9[12];
            if (!(r12 === r25)) { block = 634; continue; }
            r12 = r9[13];
            if (!(r12 === r24)) { block = 634; continue; }
            r12 = r9[14];
            if (!(r12 === r23)) { block = 634; continue; }
            r21 = r9[15];
            block = 703; continue;
          case 634:
            r12 = [];
            r12[0] = r28;
            r12[1] = r27;
            r12[2] = r25;
            r12[3] = r24;
            r12[4] = r23;
            r1 = 10;
            r9[r1] = r28;
            r1 = 11;
            r9[r1] = r27;
            r1 = 12;
            r9[r1] = r25;
            r1 = 13;
            r9[r1] = r24;
            r1 = 14;
            r9[r1] = r23;
            r1 = 15;
            r9[r1] = r12;
            r21 = r12;
          case 703:
            r11[5] = r21;
            r12 = r9[16];
            if (!(r12 === r14)) { block = 729; continue; }
            r12 = r9[17];
            if (!(r12 === r21)) { block = 729; continue; }
            r27 = r9[18];
            block = 799; continue;
          case 729:
            r12 = r9[19];
            if (!(r12 === r21)) { block = 743; continue; }
            r23 = r9[20];
            block = 765; continue;
          case 743:
            r12 = make28578(r11);
            r1 = 19;
            r9[r1] = r21;
            r1 = 20;
            r9[r1] = r12;
            r23 = r12;
          case 765:
            r12 = r14.filter;
            r12 = Reflect.apply(r12, r14, [r23]);
            r1 = 16;
            r9[r1] = r14;
            r1 = 17;
            r9[r1] = r21;
            r1 = 18;
            r9[r1] = r12;
            r27 = r12;
          case 799:
            r12 = r9[21];
            if (!(r12 === r22)) { block = 835; continue; }
            r14 = r9[22];
            r12 = r26.rows;
            if (!(r14 === r12)) { block = 835; continue; }
            r12 = r9[23];
            if (!(r12 === r21)) { block = 835; continue; }
            r12 = r9[24];
            block = 902; continue;
          case 835:
            if (r22) { block = 844; continue; }
            r14 = [];
            block = 865; continue;
          case 844:
            r25 = r26.rows;
            r24 = r25.filter;
            r23 = make28579(r11);
            r14 = Reflect.apply(r24, r25, [r23]);
          case 865:
            r1 = 21;
            r9[r1] = r22;
            r22 = r26.rows;
            r1 = 22;
            r9[r1] = r22;
            r1 = 23;
            r9[r1] = r21;
            r1 = 24;
            r9[r1] = r14;
            r12 = r14;
          case 902:
            r22 = r9[25];
            r14 = globalThis;
            r24 = H.globalValue("Symbol");
            r23 = r24.for;
            r21 = "react.memo_cache_sentinel";
            r21 = Reflect.apply(r23, r24, [r21]);
            if (r22 === r21) { block = 942; continue; }
            r22 = r9[25];
            r21 = r9[26];
            block = 971; continue;
          case 942:
            r24 = make28580(r11);
            r23 = [];
            r1 = 25;
            r9[r1] = r23;
            r1 = 26;
            r9[r1] = r24;
            r21 = r24;
            r22 = r23;
          case 971:
            r20 = r20.useEffect;
            r20 = Reflect.apply(r20, r2, [r21, r22]);
            r20 = r10.tabs;
            r20 = r20.length;
            r1 = 0;
            r3 = r20 > r1;
            if (r3) { block = 1065; continue; }
            r21 = r38.kind;
            r20 = "preview";
            r4 = r21 === r20;
            if (!r4) { block = 1027; continue; }
            r20 = r38.port;
            r4 = r20 > r1;
          case 1027:
            if (!r4) { block = 1062; continue; }
            r21 = r38.phase;
            r20 = "starting";
            r5 = r21 === r20;
            if (r5) { block = 1059; continue; }
            r21 = r38.phase;
            r20 = "ready";
            r5 = r21 === r20;
          case 1059:
            r4 = r5;
          case 1062:
            r3 = r4;
          case 1065:
            r11[6] = r3;
            r20 = r10.active;
            r10 = null;
            r4 = r20 == r10;
            r43 = void 0;
            if (r4) { block = 1091; continue; }
            r43 = r20.url;
          case 1091:
            r20 = r9[27];
            if (!(r20 === r43)) { block = 1197; continue; }
            r21 = r9[28];
            r20 = r13.surface;
            if (!(r21 === r20)) { block = 1197; continue; }
            r20 = r9[29];
            if (!(r20 === r17)) { block = 1197; continue; }
            r20 = r9[30];
            if (!(r20 === r3)) { block = 1197; continue; }
            r20 = r9[31];
            if (!(r20 === r38)) { block = 1197; continue; }
            r20 = r9[32];
            if (!(r20 === r18)) { block = 1197; continue; }
            r37 = r9[33];
            r32 = r9[34];
            r25 = r9[35];
            r20 = r9[36];
            r11[7] = r20;
            r36 = r9[37];
            r35 = r9[38];
            r34 = r9[39];
            r31 = r9[40];
            r24 = r9[41];
            r23 = r9[42];
            r22 = r9[43];
            block = 1634; continue;
          case 1197:
            if (r43) { block = 1229; continue; }
            r28 = r38.port;
            r14 = H.globalValue("HermesInternal");
            r21 = r14.concat;
            r14 = "localhost:";
            r44 = Reflect.apply(r21, r14, [r28]);
            block = 1258; continue;
          case 1229:
            r28 = r43.replace;
            r21 = "";
            r14 = new RegExp("^https?:\\/\\/", "i");
            r44 = Reflect.apply(r28, r43, [r14, r21]);
          case 1258:
            r14 = r9[44];
            if (!(r14 === r17)) { block = 1272; continue; }
            r29 = r9[45];
            block = 1294; continue;
          case 1272:
            r14 = make28581(r11);
            r0 = 44;
            r9[r0] = r17;
            r0 = 45;
            r9[r0] = r14;
            r29 = r14;
          case 1294:
            r11[7] = r29;
            r14 = r8[3];
            r28 = r14.ScrollView;
            r14 = r8[11];
            r41 = r14.scroll;
            r42 = r14.scrollBody;
            r21 = r8[9];
            r14 = r9[46];
            if (!(r14 === r18)) { block = 1342; continue; }
            r40 = r9[47];
            block = 1368; continue;
          case 1342:
            r14 = "misc.rail.group.common";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 46;
            r9[r0] = r18;
            r0 = 47;
            r9[r0] = r14;
            r40 = r14;
          case 1368:
            r14 = r8[4];
            r14 = r14.default;
            r39 = r9[48];
            r30 = r13.surface;
            if (!(r39 === r30)) { block = 1404; continue; }
            r30 = r9[49];
            if (!(r30 === r3)) { block = 1404; continue; }
            r30 = r9[50];
            block = 1438; continue;
          case 1404:
            r39 = make28582(r11);
            r45 = r13.surface;
            r0 = 48;
            r9[r0] = r45;
            r0 = 49;
            r9[r0] = r3;
            r0 = 50;
            r9[r0] = r39;
            r30 = r39;
          case 1438:
            if (r3) { block = 1452; continue; }
            r39 = "misc.rail.browser";
            r39 = Reflect.apply(r18, r2, [r39]);
            block = 1472; continue;
          case 1452:
            r45 = {hint: null};
            r45.hint = r44;
            r44 = "misc.rail.previewing";
            r39 = Reflect.apply(r18, r2, [r44, r45]);
          case 1472:
            r0 = 27;
            r9[r0] = r43;
            r43 = r13.surface;
            r0 = 28;
            r9[r0] = r43;
            r0 = 29;
            r9[r0] = r17;
            r0 = 30;
            r9[r0] = r3;
            r0 = 31;
            r9[r0] = r38;
            r0 = 32;
            r9[r0] = r18;
            r0 = 33;
            r9[r0] = r14;
            r0 = 34;
            r9[r0] = r21;
            r0 = 35;
            r9[r0] = r28;
            r0 = 36;
            r9[r0] = r29;
            r0 = 37;
            r9[r0] = r30;
            r0 = 38;
            r38 = "button";
            r9[r0] = r38;
            r0 = 39;
            r9[r0] = r39;
            r0 = 40;
            r9[r0] = r40;
            r0 = 41;
            r9[r0] = r41;
            r0 = 42;
            r9[r0] = r42;
            r0 = 43;
            r4 = false;
            r9[r0] = r4;
            r34 = r39;
            r22 = false;
            r23 = r42;
            r24 = r41;
            r31 = r40;
            r35 = r38;
            r36 = r30;
            r20 = r29;
            r25 = r28;
            r32 = r21;
            r37 = r14;
          case 1634:
            r14 = r9[51];
            if (!(r14 === r17)) { block = 1648; continue; }
            r29 = r9[52];
            block = 1670; continue;
          case 1648:
            r14 = make28583(r11);
            r0 = 51;
            r9[r0] = r17;
            r0 = 52;
            r9[r0] = r14;
            r29 = r14;
          case 1670:
            if (r3) { block = 1680; continue; }
            r21 = r13.textSecondary;
            block = 1685; continue;
          case 1680:
            r21 = r13.primary;
          case 1685:
            r14 = r9[53];
            if (!(r14 === r21)) { block = 1699; continue; }
            r28 = r9[54];
            block = 1760; continue;
          case 1699:
            r14 = r8[8];
            r38 = r14.jsx;
            r14 = r7[23];
            r14 = Reflect.apply(r19, r2, [r14]);
            r30 = r14.IconGlobeOutline18;
            r14 = {size: 20, color: null};
            r14.color = r21;
            r14 = Reflect.apply(r38, r2, [r30, r14]);
            r0 = 53;
            r9[r0] = r21;
            r0 = 54;
            r9[r0] = r14;
            r28 = r14;
          case 1760:
            if (r3) { block = 1770; continue; }
            r21 = r13.textMuted;
            block = 1775; continue;
          case 1770:
            r21 = r13.primary;
          case 1775:
            r14 = r9[55];
            if (!(r14 === r21)) { block = 1789; continue; }
            r38 = r9[56];
            block = 1838; continue;
          case 1789:
            r14 = r8[11];
            r30 = r14.caption;
            r14 = [];
            r14[0] = r30;
            r30 = {color: null};
            r30.color = r21;
            r14[1] = r30;
            r0 = 55;
            r9[r0] = r21;
            r0 = 56;
            r9[r0] = r14;
            r38 = r14;
          case 1838:
            r14 = r9[57];
            if (!(r14 === r18)) { block = 1852; continue; }
            r30 = r9[58];
            block = 1878; continue;
          case 1852:
            r14 = "misc.rail.browser";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 57;
            r9[r0] = r18;
            r0 = 58;
            r9[r0] = r14;
            r30 = r14;
          case 1878:
            r14 = r9[59];
            if (!(r14 === r38)) { block = 1900; continue; }
            r14 = r9[60];
            if (!(r14 === r30)) { block = 1900; continue; }
            r21 = r9[61];
            block = 1966; continue;
          case 1900:
            r14 = r8[8];
            r40 = r14.jsx;
            r14 = r8[7];
            r39 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r38;
            r14.children = r30;
            r14 = Reflect.apply(r40, r2, [r39, r14]);
            r0 = 59;
            r9[r0] = r38;
            r0 = 60;
            r9[r0] = r30;
            r0 = 61;
            r9[r0] = r14;
            r21 = r14;
          case 1966:
            r14 = r9[62];
            if (!(r14 === r37)) { block = 2028; continue; }
            r14 = r9[63];
            if (!(r14 === r36)) { block = 2028; continue; }
            r14 = r9[64];
            if (!(r14 === r35)) { block = 2028; continue; }
            r14 = r9[65];
            if (!(r14 === r34)) { block = 2028; continue; }
            r14 = r9[66];
            if (!(r14 === r29)) { block = 2028; continue; }
            r14 = r9[67];
            if (!(r14 === r28)) { block = 2028; continue; }
            r14 = r9[68];
            if (!(r14 === r21)) { block = 2028; continue; }
            r30 = r9[69];
            block = 2144; continue;
          case 2028:
            r14 = r8[8];
            r38 = r14.jsxs;
            r14 = {style: null, accessibilityRole: null, accessibilityLabel: null, onPress: null, children: null};
            r14.style = r36;
            r14.accessibilityRole = r35;
            r14.accessibilityLabel = r34;
            r14.onPress = r29;
            r39 = [];
            r39[0] = r28;
            r39[1] = r21;
            r14.children = r39;
            r14 = Reflect.apply(r38, r2, [r37, r14]);
            r0 = 62;
            r9[r0] = r37;
            r0 = 63;
            r9[r0] = r36;
            r0 = 64;
            r9[r0] = r35;
            r0 = 65;
            r9[r0] = r34;
            r0 = 66;
            r9[r0] = r29;
            r0 = 67;
            r9[r0] = r28;
            r0 = 68;
            r9[r0] = r21;
            r0 = 69;
            r9[r0] = r14;
            r30 = r14;
          case 2144:
            r21 = r9[70];
            r14 = r13.surface;
            if (!(r21 === r14)) { block = 2163; continue; }
            r35 = r9[71];
            block = 2190; continue;
          case 2163:
            r14 = make28584(r11);
            r21 = r13.surface;
            r0 = 70;
            r9[r0] = r21;
            r0 = 71;
            r9[r0] = r14;
            r35 = r14;
          case 2190:
            r14 = r9[72];
            if (!(r14 === r18)) { block = 2204; continue; }
            r34 = r9[73];
            block = 2230; continue;
          case 2204:
            r14 = "misc.rail.directory";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 72;
            r9[r0] = r18;
            r0 = 73;
            r9[r0] = r14;
            r34 = r14;
          case 2230:
            r21 = r9[74];
            r14 = r13.textSecondary;
            if (!(r21 === r14)) { block = 2249; continue; }
            r28 = r9[75];
            block = 2320; continue;
          case 2249:
            r14 = r8[8];
            r29 = r14.jsx;
            r14 = r7[23];
            r14 = Reflect.apply(r19, r2, [r14]);
            r21 = r14.IconFolderOutline18;
            r14 = {size: 20, color: null};
            r36 = r13.textSecondary;
            r14.color = r36;
            r14 = Reflect.apply(r29, r2, [r21, r14]);
            r21 = r13.textSecondary;
            r0 = 74;
            r9[r0] = r21;
            r0 = 75;
            r9[r0] = r14;
            r28 = r14;
          case 2320:
            r21 = r9[76];
            r14 = r13.textMuted;
            if (!(r21 === r14)) { block = 2339; continue; }
            r36 = r9[77];
            block = 2398; continue;
          case 2339:
            r14 = r8[11];
            r21 = r14.caption;
            r14 = [];
            r14[0] = r21;
            r21 = {color: null};
            r29 = r13.textMuted;
            r21.color = r29;
            r14[1] = r21;
            r21 = r13.textMuted;
            r0 = 76;
            r9[r0] = r21;
            r0 = 77;
            r9[r0] = r14;
            r36 = r14;
          case 2398:
            r14 = r9[78];
            if (!(r14 === r18)) { block = 2412; continue; }
            r29 = r9[79];
            block = 2438; continue;
          case 2412:
            r14 = "misc.rail.directory";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 78;
            r9[r0] = r18;
            r0 = 79;
            r9[r0] = r14;
            r29 = r14;
          case 2438:
            r14 = r9[80];
            if (!(r14 === r36)) { block = 2460; continue; }
            r14 = r9[81];
            if (!(r14 === r29)) { block = 2460; continue; }
            r21 = r9[82];
            block = 2526; continue;
          case 2460:
            r14 = r8[8];
            r38 = r14.jsx;
            r14 = r8[7];
            r37 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r36;
            r14.children = r29;
            r14 = Reflect.apply(r38, r2, [r37, r14]);
            r0 = 80;
            r9[r0] = r36;
            r0 = 81;
            r9[r0] = r29;
            r0 = 82;
            r9[r0] = r14;
            r21 = r14;
          case 2526:
            r14 = r9[83];
            if (!(r14 === r35)) { block = 2564; continue; }
            r14 = r9[84];
            if (!(r14 === r34)) { block = 2564; continue; }
            r14 = r9[85];
            if (!(r14 === r28)) { block = 2564; continue; }
            r14 = r9[86];
            if (!(r14 === r21)) { block = 2564; continue; }
            r29 = r9[87];
            block = 2668; continue;
          case 2564:
            r14 = r8[8];
            r37 = r14.jsxs;
            r14 = r8[4];
            r36 = r14.default;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r14.style = r35;
            r14.accessibilityLabel = r34;
            r38 = r8[12];
            r14.onPress = r38;
            r38 = [];
            r38[0] = r28;
            r38[1] = r21;
            r14.children = r38;
            r14 = Reflect.apply(r37, r2, [r36, r14]);
            r0 = 83;
            r9[r0] = r35;
            r0 = 84;
            r9[r0] = r34;
            r0 = 85;
            r9[r0] = r28;
            r0 = 86;
            r9[r0] = r21;
            r0 = 87;
            r9[r0] = r14;
            r29 = r14;
          case 2668:
            r21 = r9[88];
            r14 = r13.surface;
            if (!(r21 === r14)) { block = 2687; continue; }
            r37 = r9[89];
            block = 2714; continue;
          case 2687:
            r14 = make28585(r11);
            r21 = r13.surface;
            r0 = 88;
            r9[r0] = r21;
            r0 = 89;
            r9[r0] = r14;
            r37 = r14;
          case 2714:
            r14 = r9[90];
            if (!(r14 === r18)) { block = 2728; continue; }
            r36 = r9[91];
            block = 2754; continue;
          case 2728:
            r14 = "drawer.logo.bookmarks";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 90;
            r9[r0] = r18;
            r0 = 91;
            r9[r0] = r14;
            r36 = r14;
          case 2754:
            r14 = r9[92];
            if (!(r14 === r17)) { block = 2768; continue; }
            r35 = r9[93];
            block = 2790; continue;
          case 2768:
            r14 = make28586(r11);
            r0 = 92;
            r9[r0] = r17;
            r0 = 93;
            r9[r0] = r14;
            r35 = r14;
          case 2790:
            r21 = r9[94];
            r14 = r13.textSecondary;
            if (!(r21 === r14)) { block = 2809; continue; }
            r34 = r9[95];
            block = 2880; continue;
          case 2809:
            r14 = r8[8];
            r28 = r14.jsx;
            r14 = r7[23];
            r14 = Reflect.apply(r19, r2, [r14]);
            r21 = r14.IconBookmarkOutline16;
            r14 = {size: 20, color: null};
            r38 = r13.textSecondary;
            r14.color = r38;
            r14 = Reflect.apply(r28, r2, [r21, r14]);
            r21 = r13.textSecondary;
            r0 = 94;
            r9[r0] = r21;
            r0 = 95;
            r9[r0] = r14;
            r34 = r14;
          case 2880:
            r21 = r9[96];
            r14 = r13.textMuted;
            if (!(r21 === r14)) { block = 2899; continue; }
            r38 = r9[97];
            block = 2958; continue;
          case 2899:
            r14 = r8[11];
            r21 = r14.caption;
            r14 = [];
            r14[0] = r21;
            r21 = {color: null};
            r28 = r13.textMuted;
            r21.color = r28;
            r14[1] = r21;
            r21 = r13.textMuted;
            r0 = 96;
            r9[r0] = r21;
            r0 = 97;
            r9[r0] = r14;
            r38 = r14;
          case 2958:
            r14 = r9[98];
            if (!(r14 === r18)) { block = 2972; continue; }
            r28 = r9[99];
            block = 2998; continue;
          case 2972:
            r14 = "drawer.logo.bookmarks";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 98;
            r9[r0] = r18;
            r0 = 99;
            r9[r0] = r14;
            r28 = r14;
          case 2998:
            r14 = r9[100];
            if (!(r14 === r38)) { block = 3020; continue; }
            r14 = r9[101];
            if (!(r14 === r28)) { block = 3020; continue; }
            r21 = r9[102];
            block = 3086; continue;
          case 3020:
            r14 = r8[8];
            r40 = r14.jsx;
            r14 = r8[7];
            r39 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r38;
            r14.children = r28;
            r14 = Reflect.apply(r40, r2, [r39, r14]);
            r0 = 100;
            r9[r0] = r38;
            r0 = 101;
            r9[r0] = r28;
            r0 = 102;
            r9[r0] = r14;
            r21 = r14;
          case 3086:
            r14 = r9[103];
            if (!(r14 === r37)) { block = 3132; continue; }
            r14 = r9[104];
            if (!(r14 === r36)) { block = 3132; continue; }
            r14 = r9[105];
            if (!(r14 === r35)) { block = 3132; continue; }
            r14 = r9[106];
            if (!(r14 === r34)) { block = 3132; continue; }
            r14 = r9[107];
            if (!(r14 === r21)) { block = 3132; continue; }
            r28 = r9[108];
            block = 3239; continue;
          case 3132:
            r14 = r8[8];
            r39 = r14.jsxs;
            r14 = r8[4];
            r38 = r14.default;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r14.style = r37;
            r14.accessibilityLabel = r36;
            r14.onPress = r35;
            r40 = [];
            r40[0] = r34;
            r40[1] = r21;
            r14.children = r40;
            r14 = Reflect.apply(r39, r2, [r38, r14]);
            r0 = 103;
            r9[r0] = r37;
            r0 = 104;
            r9[r0] = r36;
            r0 = 105;
            r9[r0] = r35;
            r0 = 106;
            r9[r0] = r34;
            r0 = 107;
            r9[r0] = r21;
            r0 = 108;
            r9[r0] = r14;
            r28 = r14;
          case 3239:
            r14 = r9[109];
            if (!(r14 === r32)) { block = 3285; continue; }
            r14 = r9[110];
            if (!(r14 === r31)) { block = 3285; continue; }
            r14 = r9[111];
            if (!(r14 === r30)) { block = 3285; continue; }
            r14 = r9[112];
            if (!(r14 === r29)) { block = 3285; continue; }
            r14 = r9[113];
            if (!(r14 === r28)) { block = 3285; continue; }
            r21 = r9[114];
            block = 3375; continue;
          case 3285:
            r14 = r8[8];
            r34 = r14.jsxs;
            r14 = {title: null, children: null};
            r14.title = r31;
            r35 = [];
            r35[0] = r30;
            r35[1] = r29;
            r35[2] = r28;
            r14.children = r35;
            r14 = Reflect.apply(r34, r2, [r32, r14]);
            r0 = 109;
            r9[r0] = r32;
            r0 = 110;
            r9[r0] = r31;
            r0 = 111;
            r9[r0] = r30;
            r0 = 112;
            r9[r0] = r29;
            r0 = 113;
            r9[r0] = r28;
            r0 = 114;
            r9[r0] = r14;
            r21 = r14;
          case 3375:
            r14 = r9[115];
            if (!(r14 === r18)) { block = 3389; continue; }
            r32 = r9[116];
            block = 3415; continue;
          case 3389:
            r14 = "misc.rail.group.more";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 115;
            r9[r0] = r18;
            r0 = 116;
            r9[r0] = r14;
            r32 = r14;
          case 3415:
            r28 = r9[117];
            r14 = r13.surface;
            if (!(r28 === r14)) { block = 3434; continue; }
            r35 = r9[118];
            block = 3461; continue;
          case 3434:
            r14 = make28587(r11);
            r28 = r13.surface;
            r0 = 117;
            r9[r0] = r28;
            r0 = 118;
            r9[r0] = r14;
            r35 = r14;
          case 3461:
            r14 = r9[119];
            if (!(r14 === r18)) { block = 3475; continue; }
            r34 = r9[120];
            block = 3501; continue;
          case 3475:
            r14 = "drawer.logo.timers";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 119;
            r9[r0] = r18;
            r0 = 120;
            r9[r0] = r14;
            r34 = r14;
          case 3501:
            r14 = r9[121];
            if (!(r14 === r17)) { block = 3515; continue; }
            r30 = r9[122];
            block = 3537; continue;
          case 3515:
            r14 = make28588(r11);
            r0 = 121;
            r9[r0] = r17;
            r0 = 122;
            r9[r0] = r14;
            r30 = r14;
          case 3537:
            r28 = r9[123];
            r14 = r13.textSecondary;
            if (!(r28 === r14)) { block = 3556; continue; }
            r29 = r9[124];
            block = 3627; continue;
          case 3556:
            r14 = r8[8];
            r31 = r14.jsx;
            r14 = r7[23];
            r14 = Reflect.apply(r19, r2, [r14]);
            r28 = r14.IconClockOutline16;
            r14 = {size: 20, color: null};
            r36 = r13.textSecondary;
            r14.color = r36;
            r14 = Reflect.apply(r31, r2, [r28, r14]);
            r28 = r13.textSecondary;
            r0 = 123;
            r9[r0] = r28;
            r0 = 124;
            r9[r0] = r14;
            r29 = r14;
          case 3627:
            r28 = r9[125];
            r14 = r13.textMuted;
            if (!(r28 === r14)) { block = 3646; continue; }
            r36 = r9[126];
            block = 3705; continue;
          case 3646:
            r14 = r8[11];
            r28 = r14.caption;
            r14 = [];
            r14[0] = r28;
            r28 = {color: null};
            r31 = r13.textMuted;
            r28.color = r31;
            r14[1] = r28;
            r28 = r13.textMuted;
            r0 = 125;
            r9[r0] = r28;
            r0 = 126;
            r9[r0] = r14;
            r36 = r14;
          case 3705:
            r14 = r9[127];
            if (!(r14 === r18)) { block = 3719; continue; }
            r31 = r9[128];
            block = 3745; continue;
          case 3719:
            r14 = "drawer.logo.timers";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 127;
            r9[r0] = r18;
            r0 = 128;
            r9[r0] = r14;
            r31 = r14;
          case 3745:
            r14 = r9[129];
            if (!(r14 === r36)) { block = 3767; continue; }
            r14 = r9[130];
            if (!(r14 === r31)) { block = 3767; continue; }
            r28 = r9[131];
            block = 3833; continue;
          case 3767:
            r14 = r8[8];
            r38 = r14.jsx;
            r14 = r8[7];
            r37 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r36;
            r14.children = r31;
            r14 = Reflect.apply(r38, r2, [r37, r14]);
            r0 = 129;
            r9[r0] = r36;
            r0 = 130;
            r9[r0] = r31;
            r0 = 131;
            r9[r0] = r14;
            r28 = r14;
          case 3833:
            r14 = r9[132];
            if (!(r14 === r35)) { block = 3879; continue; }
            r14 = r9[133];
            if (!(r14 === r34)) { block = 3879; continue; }
            r14 = r9[134];
            if (!(r14 === r30)) { block = 3879; continue; }
            r14 = r9[135];
            if (!(r14 === r29)) { block = 3879; continue; }
            r14 = r9[136];
            if (!(r14 === r28)) { block = 3879; continue; }
            r31 = r9[137];
            block = 3986; continue;
          case 3879:
            r14 = r8[8];
            r37 = r14.jsxs;
            r14 = r8[4];
            r36 = r14.default;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r14.style = r35;
            r14.accessibilityLabel = r34;
            r14.onPress = r30;
            r38 = [];
            r38[0] = r29;
            r38[1] = r28;
            r14.children = r38;
            r14 = Reflect.apply(r37, r2, [r36, r14]);
            r0 = 132;
            r9[r0] = r35;
            r0 = 133;
            r9[r0] = r34;
            r0 = 134;
            r9[r0] = r30;
            r0 = 135;
            r9[r0] = r29;
            r0 = 136;
            r9[r0] = r28;
            r0 = 137;
            r9[r0] = r14;
            r31 = r14;
          case 3986:
            r28 = r9[138];
            r14 = r13.surface;
            if (!(r28 === r14)) { block = 4005; continue; }
            r36 = r9[139];
            block = 4032; continue;
          case 4005:
            r14 = make28589(r11);
            r28 = r13.surface;
            r0 = 138;
            r9[r0] = r28;
            r0 = 139;
            r9[r0] = r14;
            r36 = r14;
          case 4032:
            r14 = r9[140];
            if (!(r14 === r18)) { block = 4046; continue; }
            r35 = r9[141];
            block = 4072; continue;
          case 4046:
            r14 = "drawer.logo.stats";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 140;
            r9[r0] = r18;
            r0 = 141;
            r9[r0] = r14;
            r35 = r14;
          case 4072:
            r14 = r9[142];
            if (!(r14 === r17)) { block = 4086; continue; }
            r34 = r9[143];
            block = 4108; continue;
          case 4086:
            r14 = make28590(r11);
            r0 = 142;
            r9[r0] = r17;
            r0 = 143;
            r9[r0] = r14;
            r34 = r14;
          case 4108:
            r28 = r9[144];
            r14 = r13.textSecondary;
            if (!(r28 === r14)) { block = 4127; continue; }
            r29 = r9[145];
            block = 4198; continue;
          case 4127:
            r14 = r8[8];
            r30 = r14.jsx;
            r14 = r7[23];
            r14 = Reflect.apply(r19, r2, [r14]);
            r28 = r14.IconStatsOutline16;
            r14 = {size: 20, color: null};
            r37 = r13.textSecondary;
            r14.color = r37;
            r14 = Reflect.apply(r30, r2, [r28, r14]);
            r28 = r13.textSecondary;
            r0 = 144;
            r9[r0] = r28;
            r0 = 145;
            r9[r0] = r14;
            r29 = r14;
          case 4198:
            r28 = r9[146];
            r14 = r13.textMuted;
            if (!(r28 === r14)) { block = 4217; continue; }
            r37 = r9[147];
            block = 4276; continue;
          case 4217:
            r14 = r8[11];
            r28 = r14.caption;
            r14 = [];
            r14[0] = r28;
            r28 = {color: null};
            r30 = r13.textMuted;
            r28.color = r30;
            r14[1] = r28;
            r28 = r13.textMuted;
            r0 = 146;
            r9[r0] = r28;
            r0 = 147;
            r9[r0] = r14;
            r37 = r14;
          case 4276:
            r14 = r9[148];
            if (!(r14 === r18)) { block = 4290; continue; }
            r30 = r9[149];
            block = 4316; continue;
          case 4290:
            r14 = "drawer.logo.stats";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 148;
            r9[r0] = r18;
            r0 = 149;
            r9[r0] = r14;
            r30 = r14;
          case 4316:
            r14 = r9[150];
            if (!(r14 === r37)) { block = 4338; continue; }
            r14 = r9[151];
            if (!(r14 === r30)) { block = 4338; continue; }
            r28 = r9[152];
            block = 4404; continue;
          case 4338:
            r14 = r8[8];
            r39 = r14.jsx;
            r14 = r8[7];
            r38 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r37;
            r14.children = r30;
            r14 = Reflect.apply(r39, r2, [r38, r14]);
            r0 = 150;
            r9[r0] = r37;
            r0 = 151;
            r9[r0] = r30;
            r0 = 152;
            r9[r0] = r14;
            r28 = r14;
          case 4404:
            r14 = r9[153];
            if (!(r14 === r36)) { block = 4450; continue; }
            r14 = r9[154];
            if (!(r14 === r35)) { block = 4450; continue; }
            r14 = r9[155];
            if (!(r14 === r34)) { block = 4450; continue; }
            r14 = r9[156];
            if (!(r14 === r29)) { block = 4450; continue; }
            r14 = r9[157];
            if (!(r14 === r28)) { block = 4450; continue; }
            r30 = r9[158];
            block = 4557; continue;
          case 4450:
            r14 = r8[8];
            r38 = r14.jsxs;
            r14 = r8[4];
            r37 = r14.default;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r14.style = r36;
            r14.accessibilityLabel = r35;
            r14.onPress = r34;
            r39 = [];
            r39[0] = r29;
            r39[1] = r28;
            r14.children = r39;
            r14 = Reflect.apply(r38, r2, [r37, r14]);
            r0 = 153;
            r9[r0] = r36;
            r0 = 154;
            r9[r0] = r35;
            r0 = 155;
            r9[r0] = r34;
            r0 = 156;
            r9[r0] = r29;
            r0 = 157;
            r9[r0] = r28;
            r0 = 158;
            r9[r0] = r14;
            r30 = r14;
          case 4557:
            r28 = r9[159];
            r14 = r13.surface;
            if (!(r28 === r14)) { block = 4576; continue; }
            r36 = r9[160];
            block = 4603; continue;
          case 4576:
            r14 = make28591(r11);
            r28 = r13.surface;
            r0 = 159;
            r9[r0] = r28;
            r0 = 160;
            r9[r0] = r14;
            r36 = r14;
          case 4603:
            r14 = r9[161];
            if (!(r14 === r18)) { block = 4617; continue; }
            r35 = r9[162];
            block = 4643; continue;
          case 4617:
            r14 = "drawer.logo.announcements";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 161;
            r9[r0] = r18;
            r0 = 162;
            r9[r0] = r14;
            r35 = r14;
          case 4643:
            r14 = r9[163];
            if (!(r14 === r17)) { block = 4657; continue; }
            r34 = r9[164];
            block = 4679; continue;
          case 4657:
            r14 = make28592(r11);
            r0 = 163;
            r9[r0] = r17;
            r0 = 164;
            r9[r0] = r14;
            r34 = r14;
          case 4679:
            r3 = r33 > r1;
            r28 = r9[165];
            r14 = r13.textSecondary;
            if (!(r28 === r14)) { block = 4710; continue; }
            r14 = r9[166];
            if (!(r14 === r3)) { block = 4710; continue; }
            r29 = r9[167];
            block = 4792; continue;
          case 4710:
            r14 = r8[8];
            r37 = r14.jsx;
            r14 = r7[23];
            r14 = Reflect.apply(r19, r2, [r14]);
            r28 = r14.IconAnnouncementBoardOutline16;
            r14 = {size: 20, color: null, hasAnnouncement: null};
            r38 = r13.textSecondary;
            r14.color = r38;
            r14.hasAnnouncement = r3;
            r14 = Reflect.apply(r37, r2, [r28, r14]);
            r28 = r13.textSecondary;
            r0 = 165;
            r9[r0] = r28;
            r0 = 166;
            r9[r0] = r3;
            r0 = 167;
            r9[r0] = r14;
            r29 = r14;
          case 4792:
            r14 = r9[168];
            if (!(r14 === r33)) { block = 4820; continue; }
            r28 = r9[169];
            r14 = r13.danger;
            if (!(r28 === r14)) { block = 4820; continue; }
            r28 = r9[170];
            block = 4931; continue;
          case 4820:
            r3 = r33 > r1;
            r14 = null;
            if (!r3) { block = 4901; continue; }
            r37 = r8[8];
            r39 = r37.jsx;
            r37 = r8[3];
            r38 = r37.View;
            r37 = {style: null};
            r40 = r8[11];
            r41 = r40.unreadDot;
            r40 = [];
            r40[0] = r41;
            r41 = {backgroundColor: null};
            r42 = r13.danger;
            r41.backgroundColor = r42;
            r40[1] = r41;
            r37.style = r40;
            r14 = Reflect.apply(r39, r2, [r38, r37]);
          case 4901:
            r0 = 168;
            r9[r0] = r33;
            r33 = r13.danger;
            r0 = 169;
            r9[r0] = r33;
            r0 = 170;
            r9[r0] = r14;
            r28 = r14;
          case 4931:
            r14 = r9[171];
            if (!(r14 === r29)) { block = 4953; continue; }
            r14 = r9[172];
            if (!(r14 === r28)) { block = 4953; continue; }
            r33 = r9[173];
            block = 5023; continue;
          case 4953:
            r14 = r8[8];
            r38 = r14.jsxs;
            r14 = r8[3];
            r37 = r14.View;
            r14 = {children: null};
            r39 = [];
            r39[0] = r29;
            r39[1] = r28;
            r14.children = r39;
            r14 = Reflect.apply(r38, r2, [r37, r14]);
            r0 = 171;
            r9[r0] = r29;
            r0 = 172;
            r9[r0] = r28;
            r0 = 173;
            r9[r0] = r14;
            r33 = r14;
          case 5023:
            r28 = r9[174];
            r14 = r13.textMuted;
            if (!(r28 === r14)) { block = 5042; continue; }
            r37 = r9[175];
            block = 5101; continue;
          case 5042:
            r14 = r8[11];
            r28 = r14.caption;
            r14 = [];
            r14[0] = r28;
            r28 = {color: null};
            r29 = r13.textMuted;
            r28.color = r29;
            r14[1] = r28;
            r28 = r13.textMuted;
            r0 = 174;
            r9[r0] = r28;
            r0 = 175;
            r9[r0] = r14;
            r37 = r14;
          case 5101:
            r14 = r9[176];
            if (!(r14 === r18)) { block = 5115; continue; }
            r29 = r9[177];
            block = 5141; continue;
          case 5115:
            r14 = "drawer.logo.announcements";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 176;
            r9[r0] = r18;
            r0 = 177;
            r9[r0] = r14;
            r29 = r14;
          case 5141:
            r14 = r9[178];
            if (!(r14 === r37)) { block = 5163; continue; }
            r14 = r9[179];
            if (!(r14 === r29)) { block = 5163; continue; }
            r28 = r9[180];
            block = 5229; continue;
          case 5163:
            r14 = r8[8];
            r39 = r14.jsx;
            r14 = r8[7];
            r38 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r37;
            r14.children = r29;
            r14 = Reflect.apply(r39, r2, [r38, r14]);
            r0 = 178;
            r9[r0] = r37;
            r0 = 179;
            r9[r0] = r29;
            r0 = 180;
            r9[r0] = r14;
            r28 = r14;
          case 5229:
            r14 = r9[181];
            if (!(r14 === r36)) { block = 5275; continue; }
            r14 = r9[182];
            if (!(r14 === r35)) { block = 5275; continue; }
            r14 = r9[183];
            if (!(r14 === r34)) { block = 5275; continue; }
            r14 = r9[184];
            if (!(r14 === r33)) { block = 5275; continue; }
            r14 = r9[185];
            if (!(r14 === r28)) { block = 5275; continue; }
            r29 = r9[186];
            block = 5382; continue;
          case 5275:
            r14 = r8[8];
            r38 = r14.jsxs;
            r14 = r8[4];
            r37 = r14.default;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r14.style = r36;
            r14.accessibilityLabel = r35;
            r14.onPress = r34;
            r39 = [];
            r39[0] = r33;
            r39[1] = r28;
            r14.children = r39;
            r14 = Reflect.apply(r38, r2, [r37, r14]);
            r0 = 181;
            r9[r0] = r36;
            r0 = 182;
            r9[r0] = r35;
            r0 = 183;
            r9[r0] = r34;
            r0 = 184;
            r9[r0] = r33;
            r0 = 185;
            r9[r0] = r28;
            r0 = 186;
            r9[r0] = r14;
            r29 = r14;
          case 5382:
            r28 = r9[187];
            r14 = r13.surface;
            if (!(r28 === r14)) { block = 5401; continue; }
            r36 = r9[188];
            block = 5428; continue;
          case 5401:
            r14 = make28593(r11);
            r28 = r13.surface;
            r0 = 187;
            r9[r0] = r28;
            r0 = 188;
            r9[r0] = r14;
            r36 = r14;
          case 5428:
            r14 = r9[189];
            if (!(r14 === r18)) { block = 5442; continue; }
            r35 = r9[190];
            block = 5468; continue;
          case 5442:
            r14 = "hostWeb.title";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 189;
            r9[r0] = r18;
            r0 = 190;
            r9[r0] = r14;
            r35 = r14;
          case 5468:
            r14 = r9[191];
            if (!(r14 === r20)) { block = 5482; continue; }
            r34 = r9[192];
            block = 5504; continue;
          case 5482:
            r14 = make28594(r11);
            r0 = 191;
            r9[r0] = r20;
            r0 = 192;
            r9[r0] = r14;
            r34 = r14;
          case 5504:
            r20 = r9[193];
            r14 = r13.textSecondary;
            if (!(r20 === r14)) { block = 5523; continue; }
            r33 = r9[194];
            block = 5588; continue;
          case 5523:
            r14 = r8[8];
            r28 = r14.jsx;
            r14 = r8[6];
            r20 = r14.default;
            r14 = {size: 20, color: null};
            r37 = r13.textSecondary;
            r14.color = r37;
            r14 = Reflect.apply(r28, r2, [r20, r14]);
            r20 = r13.textSecondary;
            r0 = 193;
            r9[r0] = r20;
            r0 = 194;
            r9[r0] = r14;
            r33 = r14;
          case 5588:
            r20 = r9[195];
            r14 = r13.textMuted;
            if (!(r20 === r14)) { block = 5607; continue; }
            r37 = r9[196];
            block = 5666; continue;
          case 5607:
            r14 = r8[11];
            r20 = r14.caption;
            r14 = [];
            r14[0] = r20;
            r20 = {color: null};
            r28 = r13.textMuted;
            r20.color = r28;
            r14[1] = r20;
            r20 = r13.textMuted;
            r0 = 195;
            r9[r0] = r20;
            r0 = 196;
            r9[r0] = r14;
            r37 = r14;
          case 5666:
            r14 = r9[197];
            if (!(r14 === r18)) { block = 5680; continue; }
            r28 = r9[198];
            block = 5706; continue;
          case 5680:
            r14 = "hostWeb.title";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 197;
            r9[r0] = r18;
            r0 = 198;
            r9[r0] = r14;
            r28 = r14;
          case 5706:
            r14 = r9[199];
            if (!(r14 === r37)) { block = 5728; continue; }
            r14 = r9[200];
            if (!(r14 === r28)) { block = 5728; continue; }
            r20 = r9[201];
            block = 5794; continue;
          case 5728:
            r14 = r8[8];
            r39 = r14.jsx;
            r14 = r8[7];
            r38 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r37;
            r14.children = r28;
            r14 = Reflect.apply(r39, r2, [r38, r14]);
            r0 = 199;
            r9[r0] = r37;
            r0 = 200;
            r9[r0] = r28;
            r0 = 201;
            r9[r0] = r14;
            r20 = r14;
          case 5794:
            r14 = r9[202];
            if (!(r14 === r36)) { block = 5840; continue; }
            r14 = r9[203];
            if (!(r14 === r35)) { block = 5840; continue; }
            r14 = r9[204];
            if (!(r14 === r34)) { block = 5840; continue; }
            r14 = r9[205];
            if (!(r14 === r33)) { block = 5840; continue; }
            r14 = r9[206];
            if (!(r14 === r20)) { block = 5840; continue; }
            r28 = r9[207];
            block = 5947; continue;
          case 5840:
            r14 = r8[8];
            r38 = r14.jsxs;
            r14 = r8[4];
            r37 = r14.default;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r14.style = r36;
            r14.accessibilityLabel = r35;
            r14.onPress = r34;
            r39 = [];
            r39[0] = r33;
            r39[1] = r20;
            r14.children = r39;
            r14 = Reflect.apply(r38, r2, [r37, r14]);
            r0 = 202;
            r9[r0] = r36;
            r0 = 203;
            r9[r0] = r35;
            r0 = 204;
            r9[r0] = r34;
            r0 = 205;
            r9[r0] = r33;
            r0 = 206;
            r9[r0] = r20;
            r0 = 207;
            r9[r0] = r14;
            r28 = r14;
          case 5947:
            r20 = r9[208];
            r14 = r13.surface;
            if (!(r20 === r14)) { block = 5966; continue; }
            r37 = r9[209];
            block = 5993; continue;
          case 5966:
            r14 = make28595(r11);
            r20 = r13.surface;
            r0 = 208;
            r9[r0] = r20;
            r0 = 209;
            r9[r0] = r14;
            r37 = r14;
          case 5993:
            r14 = r9[210];
            if (!(r14 === r18)) { block = 6015; continue; }
            r14 = r9[211];
            if (!(r14 === r16)) { block = 6015; continue; }
            r36 = r9[212];
            block = 6074; continue;
          case 6015:
            if (r16 > r1) { block = 6030; continue; }
            r14 = "feedback.title";
            r14 = Reflect.apply(r18, r2, [r14]);
            block = 6050; continue;
          case 6030:
            r33 = {count: null};
            r33.count = r16;
            r20 = "feedback.railUnread";
            r14 = Reflect.apply(r18, r2, [r20, r33]);
          case 6050:
            r0 = 210;
            r9[r0] = r18;
            r0 = 211;
            r9[r0] = r16;
            r0 = 212;
            r9[r0] = r14;
            r36 = r14;
          case 6074:
            r14 = r9[213];
            if (!(r14 === r17)) { block = 6088; continue; }
            r35 = r9[214];
            block = 6110; continue;
          case 6088:
            r14 = make28596(r11);
            r0 = 213;
            r9[r0] = r17;
            r0 = 214;
            r9[r0] = r14;
            r35 = r14;
          case 6110:
            if (r16 > r1) { block = 6121; continue; }
            r20 = r13.textSecondary;
            block = 6126; continue;
          case 6121:
            r20 = r13.primary;
          case 6126:
            r14 = r9[215];
            if (!(r14 === r20)) { block = 6140; continue; }
            r33 = r9[216];
            block = 6201; continue;
          case 6140:
            r14 = r8[8];
            r38 = r14.jsx;
            r14 = r7[23];
            r14 = Reflect.apply(r19, r2, [r14]);
            r34 = r14.IconFeedbackOutline18;
            r14 = {size: 20, color: null};
            r14.color = r20;
            r14 = Reflect.apply(r38, r2, [r34, r14]);
            r0 = 215;
            r9[r0] = r20;
            r0 = 216;
            r9[r0] = r14;
            r33 = r14;
          case 6201:
            r20 = r9[217];
            r14 = r13.danger;
            if (!(r20 === r14)) { block = 6229; continue; }
            r14 = r9[218];
            if (!(r14 === r16)) { block = 6229; continue; }
            r20 = r9[219];
            block = 6340; continue;
          case 6229:
            r3 = r16 > r1;
            r14 = null;
            if (!r3) { block = 6310; continue; }
            r34 = r8[8];
            r39 = r34.jsx;
            r34 = r8[3];
            r38 = r34.View;
            r34 = {style: null};
            r40 = r8[11];
            r41 = r40.unreadDot;
            r40 = [];
            r40[0] = r41;
            r41 = {backgroundColor: null};
            r42 = r13.danger;
            r41.backgroundColor = r42;
            r40[1] = r41;
            r34.style = r40;
            r14 = Reflect.apply(r39, r2, [r38, r34]);
          case 6310:
            r34 = r13.danger;
            r0 = 217;
            r9[r0] = r34;
            r0 = 218;
            r9[r0] = r16;
            r0 = 219;
            r9[r0] = r14;
            r20 = r14;
          case 6340:
            r14 = r9[220];
            if (!(r14 === r33)) { block = 6362; continue; }
            r14 = r9[221];
            if (!(r14 === r20)) { block = 6362; continue; }
            r34 = r9[222];
            block = 6432; continue;
          case 6362:
            r14 = r8[8];
            r39 = r14.jsxs;
            r14 = r8[3];
            r38 = r14.View;
            r14 = {children: null};
            r40 = [];
            r40[0] = r33;
            r40[1] = r20;
            r14.children = r40;
            r14 = Reflect.apply(r39, r2, [r38, r14]);
            r0 = 220;
            r9[r0] = r33;
            r0 = 221;
            r9[r0] = r20;
            r0 = 222;
            r9[r0] = r14;
            r34 = r14;
          case 6432:
            r20 = r9[223];
            r14 = r13.textMuted;
            if (!(r20 === r14)) { block = 6451; continue; }
            r38 = r9[224];
            block = 6510; continue;
          case 6451:
            r14 = r8[11];
            r20 = r14.caption;
            r14 = [];
            r14[0] = r20;
            r20 = {color: null};
            r33 = r13.textMuted;
            r20.color = r33;
            r14[1] = r20;
            r20 = r13.textMuted;
            r0 = 223;
            r9[r0] = r20;
            r0 = 224;
            r9[r0] = r14;
            r38 = r14;
          case 6510:
            r14 = r9[225];
            if (!(r14 === r18)) { block = 6524; continue; }
            r20 = r9[226];
            block = 6550; continue;
          case 6524:
            r14 = "feedback.title";
            r14 = Reflect.apply(r18, r2, [r14]);
            r0 = 225;
            r9[r0] = r18;
            r0 = 226;
            r9[r0] = r14;
            r20 = r14;
          case 6550:
            r14 = r9[227];
            if (!(r14 === r38)) { block = 6572; continue; }
            r14 = r9[228];
            if (!(r14 === r20)) { block = 6572; continue; }
            r33 = r9[229];
            block = 6638; continue;
          case 6572:
            r14 = r8[8];
            r40 = r14.jsx;
            r14 = r8[7];
            r39 = r14.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r14.style = r38;
            r14.children = r20;
            r14 = Reflect.apply(r40, r2, [r39, r14]);
            r0 = 227;
            r9[r0] = r38;
            r0 = 228;
            r9[r0] = r20;
            r0 = 229;
            r9[r0] = r14;
            r33 = r14;
          case 6638:
            r20 = r9[230];
            r14 = r13.primary;
            if (!(r20 === r14)) { block = 6676; continue; }
            r14 = r9[231];
            if (!(r14 === r18)) { block = 6676; continue; }
            r14 = r9[232];
            if (!(r14 === r16)) { block = 6676; continue; }
            r20 = r9[233];
            block = 6820; continue;
          case 6676:
            r3 = r16 > r1;
            r14 = null;
            if (!r3) { block = 6784; continue; }
            r38 = r8[8];
            r40 = r38.jsx;
            r38 = r8[7];
            r39 = r38.default;
            r38 = {style: null, numberOfLines: 1, children: null};
            r41 = r8[11];
            r42 = r41.caption;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r43 = r13.primary;
            r42.color = r43;
            r41[1] = r42;
            r38.style = r41;
            r42 = {count: null};
            r42.count = r16;
            r41 = "feedback.railUnread";
            r41 = Reflect.apply(r18, r2, [r41, r42]);
            r38.children = r41;
            r14 = Reflect.apply(r40, r2, [r39, r38]);
          case 6784:
            r38 = r13.primary;
            r0 = 230;
            r9[r0] = r38;
            r0 = 231;
            r9[r0] = r18;
            r0 = 232;
            r9[r0] = r16;
            r0 = 233;
            r9[r0] = r14;
            r20 = r14;
          case 6820:
            r14 = r9[234];
            if (!(r14 === r37)) { block = 6874; continue; }
            r14 = r9[235];
            if (!(r14 === r36)) { block = 6874; continue; }
            r14 = r9[236];
            if (!(r14 === r35)) { block = 6874; continue; }
            r14 = r9[237];
            if (!(r14 === r34)) { block = 6874; continue; }
            r14 = r9[238];
            if (!(r14 === r33)) { block = 6874; continue; }
            r14 = r9[239];
            if (!(r14 === r20)) { block = 6874; continue; }
            r16 = r9[240];
            block = 6992; continue;
          case 6874:
            r14 = r8[8];
            r39 = r14.jsxs;
            r14 = r8[4];
            r38 = r14.default;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r14.style = r37;
            r14.accessibilityLabel = r36;
            r14.onPress = r35;
            r40 = [];
            r40[0] = r34;
            r40[1] = r33;
            r40[2] = r20;
            r14.children = r40;
            r14 = Reflect.apply(r39, r2, [r38, r14]);
            r0 = 234;
            r9[r0] = r37;
            r0 = 235;
            r9[r0] = r36;
            r0 = 236;
            r9[r0] = r35;
            r0 = 237;
            r9[r0] = r34;
            r0 = 238;
            r9[r0] = r33;
            r0 = 239;
            r9[r0] = r20;
            r0 = 240;
            r9[r0] = r14;
            r16 = r14;
          case 6992:
            r14 = r9[241];
            if (!(r14 === r32)) { block = 7046; continue; }
            r14 = r9[242];
            if (!(r14 === r31)) { block = 7046; continue; }
            r14 = r9[243];
            if (!(r14 === r30)) { block = 7046; continue; }
            r14 = r9[244];
            if (!(r14 === r29)) { block = 7046; continue; }
            r14 = r9[245];
            if (!(r14 === r28)) { block = 7046; continue; }
            r14 = r9[246];
            if (!(r14 === r16)) { block = 7046; continue; }
            r20 = r9[247];
            block = 7155; continue;
          case 7046:
            r14 = r8[8];
            r34 = r14.jsxs;
            r33 = r8[9];
            r14 = {title: null, children: null};
            r14.title = r32;
            r35 = [];
            r35[0] = r31;
            r35[1] = r30;
            r35[2] = r29;
            r35[3] = r28;
            r35[4] = r16;
            r14.children = r35;
            r14 = Reflect.apply(r34, r2, [r33, r14]);
            r0 = 241;
            r9[r0] = r32;
            r0 = 242;
            r9[r0] = r31;
            r0 = 243;
            r9[r0] = r30;
            r0 = 244;
            r9[r0] = r29;
            r0 = 245;
            r9[r0] = r28;
            r0 = 246;
            r9[r0] = r16;
            r0 = 247;
            r9[r0] = r14;
            r20 = r14;
          case 7155:
            r16 = r9[248];
            r14 = r13.surface;
            if (!(r16 === r14)) { block = 7227; continue; }
            r16 = r9[249];
            r14 = r13.textMuted;
            if (!(r16 === r14)) { block = 7227; continue; }
            r16 = r9[250];
            r14 = r13.textSecondary;
            if (!(r16 === r14)) { block = 7227; continue; }
            r14 = r9[251];
            if (!(r14 === r27)) { block = 7227; continue; }
            r14 = r9[252];
            if (!(r14 === r17)) { block = 7227; continue; }
            r14 = r9[253];
            if (!(r14 === r18)) { block = 7227; continue; }
            r16 = r9[254];
            block = 7365; continue;
          case 7227:
            r14 = r27.length;
            r3 = r14 > r1;
            r14 = null;
            if (!r3) { block = 7298; continue; }
            r28 = r8[8];
            r30 = r28.jsx;
            r29 = r8[9];
            r28 = {title: null, children: null};
            r31 = "misc.rail.group.extensions";
            r31 = Reflect.apply(r18, r2, [r31]);
            r28.title = r31;
            r32 = r27.map;
            r31 = make28597(r11);
            r31 = Reflect.apply(r32, r27, [r31]);
            r28.children = r31;
            r14 = Reflect.apply(r30, r2, [r29, r28]);
          case 7298:
            r28 = r13.surface;
            r0 = 248;
            r9[r0] = r28;
            r28 = r13.textMuted;
            r0 = 249;
            r9[r0] = r28;
            r28 = r13.textSecondary;
            r0 = 250;
            r9[r0] = r28;
            r0 = 251;
            r9[r0] = r27;
            r0 = 252;
            r9[r0] = r17;
            r0 = 253;
            r9[r0] = r18;
            r0 = 254;
            r9[r0] = r14;
            r16 = r14;
          case 7365:
            r27 = r9[255];
            r14 = r13.surface;
            if (!(r27 === r14)) { block = 7473; continue; }
            r0 = 256;
            r27 = r9[r0];
            r14 = r13.textMuted;
            if (!(r27 === r14)) { block = 7473; continue; }
            r0 = 257;
            r27 = r9[r0];
            r14 = r13.textSecondary;
            if (!(r27 === r14)) { block = 7473; continue; }
            r0 = 258;
            r14 = r9[r0];
            if (!(r14 === r26)) { block = 7473; continue; }
            r0 = 259;
            r14 = r9[r0];
            if (!(r14 === r12)) { block = 7473; continue; }
            r0 = 260;
            r14 = r9[r0];
            if (!(r14 === r18)) { block = 7473; continue; }
            r0 = 261;
            r14 = r9[r0];
            block = 7629; continue;
          case 7473:
            r27 = r12.length;
            r3 = r27 > r1;
            r10 = null;
            if (!r3) { block = 7544; continue; }
            r27 = r8[8];
            r29 = r27.jsx;
            r28 = r8[9];
            r27 = {title: null, children: null};
            r30 = "extensions.rail.remoteGroup";
            r30 = Reflect.apply(r18, r2, [r30]);
            r27.title = r30;
            r31 = r12.map;
            r30 = make28598(r11);
            r30 = Reflect.apply(r31, r12, [r30]);
            r27.children = r30;
            r10 = Reflect.apply(r29, r2, [r28, r27]);
          case 7544:
            r27 = r13.surface;
            r1 = 255;
            r9[r1] = r27;
            r27 = r13.textMuted;
            r1 = 256;
            r9[r1] = r27;
            r27 = r13.textSecondary;
            r1 = 257;
            r9[r1] = r27;
            r1 = 258;
            r9[r1] = r26;
            r1 = 259;
            r9[r1] = r12;
            r1 = 260;
            r9[r1] = r18;
            r1 = 261;
            r9[r1] = r10;
            r14 = r10;
          case 7629:
            r1 = 262;
            r10 = r9[r1];
            if (!(r10 === r25)) { block = 7756; continue; }
            r0 = 263;
            r10 = r9[r0];
            if (!(r10 === r24)) { block = 7756; continue; }
            r0 = 264;
            r10 = r9[r0];
            if (!(r10 === r23)) { block = 7756; continue; }
            r0 = 265;
            r10 = r9[r0];
            if (!(r10 === r22)) { block = 7756; continue; }
            r0 = 266;
            r10 = r9[r0];
            if (!(r10 === r21)) { block = 7756; continue; }
            r0 = 267;
            r10 = r9[r0];
            if (!(r10 === r20)) { block = 7756; continue; }
            r0 = 268;
            r10 = r9[r0];
            if (!(r10 === r16)) { block = 7756; continue; }
            r0 = 269;
            r10 = r9[r0];
            if (!(r10 === r14)) { block = 7756; continue; }
            r0 = 270;
            r10 = r9[r0];
            block = 7904; continue;
          case 7756:
            r12 = r8[8];
            r26 = r12.jsxs;
            r12 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: null, children: null};
            r12.style = r24;
            r12.contentContainerStyle = r23;
            r12.showsVerticalScrollIndicator = r22;
            r27 = [];
            r27[0] = r21;
            r27[1] = r20;
            r27[2] = r16;
            r27[3] = r14;
            r12.children = r27;
            r12 = Reflect.apply(r26, r2, [r25, r12]);
            r9[r1] = r25;
            r1 = 263;
            r9[r1] = r24;
            r1 = 264;
            r9[r1] = r23;
            r1 = 265;
            r9[r1] = r22;
            r1 = 266;
            r9[r1] = r21;
            r1 = 267;
            r9[r1] = r20;
            r1 = 268;
            r9[r1] = r16;
            r1 = 269;
            r9[r1] = r14;
            r1 = 270;
            r9[r1] = r12;
            r10 = r12;
          case 7904:
            r1 = 271;
            r14 = r9[r1];
            r12 = r13.border;
            if (!(r14 === r12)) { block = 7949; continue; }
            r0 = 272;
            r12 = r9[r0];
            if (!(r12 === r15)) { block = 7949; continue; }
            r0 = 273;
            r12 = r9[r0];
            block = 8022; continue;
          case 7949:
            r14 = r8[11];
            r16 = r14.marketBar;
            r14 = [];
            r14[0] = r16;
            r16 = {borderTopColor: null, paddingBottom: null};
            r20 = r13.border;
            r16.borderTopColor = r20;
            r16.paddingBottom = r15;
            r14[1] = r16;
            r16 = r13.border;
            r9[r1] = r16;
            r1 = 272;
            r9[r1] = r15;
            r1 = 273;
            r9[r1] = r14;
            r12 = r14;
          case 8022:
            r1 = 274;
            r15 = r9[r1];
            r14 = r13.surface;
            if (!(r15 === r14)) { block = 8053; continue; }
            r0 = 275;
            r16 = r9[r0];
            block = 8080; continue;
          case 8053:
            r14 = make28599(r11);
            r15 = r13.surface;
            r9[r1] = r15;
            r1 = 275;
            r9[r1] = r14;
            r16 = r14;
          case 8080:
            r1 = 276;
            r14 = r9[r1];
            if (!(r14 === r18)) { block = 8106; continue; }
            r0 = 277;
            r15 = r9[r0];
            block = 8132; continue;
          case 8106:
            r14 = "misc.rail.market";
            r14 = Reflect.apply(r18, r2, [r14]);
            r9[r1] = r18;
            r1 = 277;
            r9[r1] = r14;
            r15 = r14;
          case 8132:
            r1 = 278;
            r14 = r9[r1];
            if (!(r14 === r17)) { block = 8158; continue; }
            r0 = 279;
            r14 = r9[r0];
            block = 8180; continue;
          case 8158:
            r11 = make28600(r11);
            r9[r1] = r17;
            r1 = 279;
            r9[r1] = r11;
            r14 = r11;
          case 8180:
            r1 = 280;
            r17 = r9[r1];
            r11 = r13.textSecondary;
            if (!(r17 === r11)) { block = 8211; continue; }
            r0 = 281;
            r11 = r9[r0];
            block = 8282; continue;
          case 8211:
            r17 = r8[8];
            r21 = r17.jsx;
            r17 = r7[23];
            r17 = Reflect.apply(r19, r2, [r17]);
            r20 = r17.IconExtensionOutline18;
            r17 = {size: 20, color: null};
            r22 = r13.textSecondary;
            r17.color = r22;
            r17 = Reflect.apply(r21, r2, [r20, r17]);
            r20 = r13.textSecondary;
            r9[r1] = r20;
            r1 = 281;
            r9[r1] = r17;
            r11 = r17;
          case 8282:
            r1 = 282;
            r20 = r9[r1];
            r17 = r13.textSecondary;
            if (!(r20 === r17)) { block = 8313; continue; }
            r0 = 283;
            r20 = r9[r0];
            block = 8372; continue;
          case 8313:
            r17 = r8[11];
            r21 = r17.marketLabel;
            r17 = [];
            r17[0] = r21;
            r21 = {color: null};
            r22 = r13.textSecondary;
            r21.color = r22;
            r17[1] = r21;
            r21 = r13.textSecondary;
            r9[r1] = r21;
            r1 = 283;
            r9[r1] = r17;
            r20 = r17;
          case 8372:
            r1 = 284;
            r17 = r9[r1];
            if (!(r17 === r18)) { block = 8398; continue; }
            r0 = 285;
            r21 = r9[r0];
            block = 8424; continue;
          case 8398:
            r17 = "misc.rail.market";
            r17 = Reflect.apply(r18, r2, [r17]);
            r9[r1] = r18;
            r1 = 285;
            r9[r1] = r17;
            r21 = r17;
          case 8424:
            r1 = 286;
            r17 = r9[r1];
            if (!(r17 === r21)) { block = 8464; continue; }
            r0 = 287;
            r17 = r9[r0];
            if (!(r17 === r20)) { block = 8464; continue; }
            r0 = 288;
            r18 = r9[r0];
            block = 8533; continue;
          case 8464:
            r17 = r8[8];
            r23 = r17.jsx;
            r17 = r8[7];
            r22 = r17.default;
            r17 = {style: null, numberOfLines: 1, children: null};
            r17.style = r20;
            r17.children = r21;
            r17 = Reflect.apply(r23, r2, [r22, r17]);
            r9[r1] = r21;
            r1 = 287;
            r9[r1] = r20;
            r1 = 288;
            r9[r1] = r17;
            r18 = r17;
          case 8533:
            r1 = 289;
            r20 = r9[r1];
            r17 = r13.textMuted;
            if (!(r20 === r17)) { block = 8564; continue; }
            r0 = 290;
            r17 = r9[r0];
            block = 8635; continue;
          case 8564:
            r20 = r8[8];
            r20 = r20.jsx;
            r7 = r7[23];
            r7 = Reflect.apply(r19, r2, [r7]);
            r19 = r7.IconChevronRightOutline14;
            r7 = {size: 14, color: null};
            r21 = r13.textMuted;
            r7.color = r21;
            r7 = Reflect.apply(r20, r2, [r19, r7]);
            r13 = r13.textMuted;
            r9[r1] = r13;
            r1 = 290;
            r9[r1] = r7;
            r17 = r7;
          case 8635:
            r1 = 291;
            r7 = r9[r1];
            if (!(r7 === r18)) { block = 8734; continue; }
            r0 = 292;
            r7 = r9[r0];
            if (!(r7 === r17)) { block = 8734; continue; }
            r0 = 293;
            r7 = r9[r0];
            if (!(r7 === r16)) { block = 8734; continue; }
            r0 = 294;
            r7 = r9[r0];
            if (!(r7 === r15)) { block = 8734; continue; }
            r0 = 295;
            r7 = r9[r0];
            if (!(r7 === r14)) { block = 8734; continue; }
            r0 = 296;
            r7 = r9[r0];
            if (!(r7 === r11)) { block = 8734; continue; }
            r0 = 297;
            r13 = r9[r0];
            block = 8867; continue;
          case 8734:
            r7 = r8[8];
            r20 = r7.jsxs;
            r7 = r8[4];
            r19 = r7.default;
            r7 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r7.style = r16;
            r7.accessibilityLabel = r15;
            r7.onPress = r14;
            r21 = [];
            r21[0] = r11;
            r21[1] = r18;
            r21[2] = r17;
            r7.children = r21;
            r7 = Reflect.apply(r20, r2, [r19, r7]);
            r9[r1] = r18;
            r1 = 292;
            r9[r1] = r17;
            r1 = 293;
            r9[r1] = r16;
            r1 = 294;
            r9[r1] = r15;
            r1 = 295;
            r9[r1] = r14;
            r1 = 296;
            r9[r1] = r11;
            r1 = 297;
            r9[r1] = r7;
            r13 = r7;
          case 8867:
            r1 = 298;
            r7 = r9[r1];
            if (!(r7 === r13)) { block = 8907; continue; }
            r0 = 299;
            r7 = r9[r0];
            if (!(r7 === r12)) { block = 8907; continue; }
            r0 = 300;
            r11 = r9[r0];
            block = 8972; continue;
          case 8907:
            r7 = r8[8];
            r15 = r7.jsx;
            r7 = r8[3];
            r14 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r12;
            r7.children = r13;
            r7 = Reflect.apply(r15, r2, [r14, r7]);
            r9[r1] = r13;
            r1 = 299;
            r9[r1] = r12;
            r1 = 300;
            r9[r1] = r7;
            r11 = r7;
          case 8972:
            r1 = 301;
            r7 = r9[r1];
            if (!(r7 === r11)) { block = 9012; continue; }
            r0 = 302;
            r7 = r9[r0];
            if (!(r7 === r10)) { block = 9012; continue; }
            r0 = 303;
            r7 = r9[r0];
            block = 9081; continue;
          case 9012:
            r8 = r8[8];
            r13 = r8.jsxs;
            r12 = r8.Fragment;
            r8 = {children: null};
            r14 = [];
            r14[0] = r10;
            r14[1] = r11;
            r8.children = r14;
            r8 = Reflect.apply(r13, r2, [r12, r8]);
            r9[r1] = r11;
            r1 = 302;
            r9[r1] = r10;
            r1 = 303;
            r9[r1] = r8;
            r7 = r8;
          case 9081:
            return r7;
        }
      }
    }, env);
  }

  // F28578 · _t
  function make28578(env) {
    return H.capture(function _t(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_isReservedEntryName = value4.isReservedEntryName;
      const get_entry = arg1.entry;
      const get_name = get_entry.name;
      const value5 = env[5];
      const value6 = get_isReservedEntryName(get_name, value5);
      return !value6;
    }, env);
  }

  // F28579
  function make28579(env) {
    return H.capture(function fn28579(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.installed;
      r0 = !r2;
      if (!(r2)) {
        r2 = env;
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[20];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.isReservedEntryName;
        r3 = r3.name;
        r2 = r2[5];
        r2 = Reflect.apply(r4, r1, [r3, r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F28580 · t9
  function make28580(env) {
    return H.capture(function t9() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_subscribePreview = value4.subscribePreview;
      const value5 = env[3];
      return get_subscribePreview(value5);
    }, env);
  }

  // F28581 · _t2
  function make28581(env) {
    return H.capture(function _t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_requestHostWebEntry = value4.requestHostWebEntry;
      const value5 = {onNavigate: null};
      const value6 = env[0];
      value5.onNavigate = value6;
      get_requestHostWebEntry(value5);
      return void 0;
    }, env);
  }

  // F28582 · t11
  function make28582(env) {
    return H.capture(function t11(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r4 = r3[1];
        r4 = r4.surface;
        r2.backgroundColor = r4;
        r1 = r2;
      }
      r0[1] = r1;
      r1 = r3[6];
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F28583 · t18
  function make28583(env) {
    return H.capture(function t18() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[22];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.openBrowserAddress;
      r2 = "rail";
      r1 = null;
      r2 = Reflect.apply(r3, r0, [r1, r2]);
      r2 = env;
      r2 = r2[0];
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F28584 · t26
  function make28584(env) {
    return H.capture(function t26(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28585 · t33
  function make28585(env) {
    return H.capture(function t33(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28586 · t35
  function make28586(env) {
    return H.capture(function t35() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[24];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.openBookmarks;
      r2 = Reflect.apply(r2, r0, []);
      r2 = env;
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F28587 · t43
  function make28587(env) {
    return H.capture(function t43(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28588 · t45
  function make28588(env) {
    return H.capture(function t45() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[25];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.openTimers;
      r2 = Reflect.apply(r2, r0, []);
      r2 = env;
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F28589 · t51
  function make28589(env) {
    return H.capture(function t51(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28590 · t53
  function make28590(env) {
    return H.capture(function t53() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[26];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.openStatsPage;
      r2 = Reflect.apply(r2, r0, []);
      r2 = env;
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F28591 · t59
  function make28591(env) {
    return H.capture(function t59(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28592 · t61
  function make28592(env) {
    return H.capture(function t61() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[27];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.openAnnouncements;
      r2 = Reflect.apply(r2, r0, []);
      r2 = env;
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F28593 · t70
  function make28593(env) {
    return H.capture(function t70(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28594 · t72
  function make28594(env) {
    return H.capture(function t72() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F28595 · t78
  function make28595(env) {
    return H.capture(function t78(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28596 · t80
  function make28596(env) {
    return H.capture(function t80() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[28];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.openFeedbackPage;
      r2 = Reflect.apply(r2, r0, []);
      r2 = env;
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F28597
  function make28597(env) {
    return H.capture(function fn28597(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r11 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r9 = env.p;
      r6 = r9[8];
      r4 = r6.jsxs;
      r2 = r9[4];
      r3 = r2.default;
      r2 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r7 = make34874(r11);
      r2.style = r7;
      r7 = r1.entry;
      r7 = r7.name;
      r2.accessibilityLabel = r7;
      r5 = make34875(r5);
      r2.onPress = r5;
      r5 = r1.iconUri;
      r0 = null;
      if (!(!(r5 === r0))) {
        r8 = r6.jsx;
        r7 = r9[0];
        r5 = r9[1];
        r5 = r5[23];
        r0 = void 0;
        r5 = Reflect.apply(r7, r0, [r5]);
        r7 = r5.IconExtensionOutline18;
        r5 = {size: 20, color: null};
        r10 = r11[1];
        r10 = r10.textSecondary;
        r5.color = r10;
        r7 = Reflect.apply(r8, r0, [r7, r5]);
      } else {
        r10 = r6.jsx;
        r5 = r9[5];
        r8 = r5.default;
        r5 = {source: null, style: null, resizeMode: "contain"};
        r12 = {uri: null};
        r13 = r1.iconUri;
        r12.uri = r13;
        r5.source = r12;
        r12 = r9[11];
        r12 = r12.entryIcon;
        r5.style = r12;
        r0 = void 0;
        r7 = Reflect.apply(r10, r0, [r8, r5]);
      }
      r5 = [];
      r5[0] = r7;
      r8 = r6.jsx;
      r6 = r9[7];
      r7 = r6.default;
      r6 = {style: null, numberOfLines: 1, children: null};
      r9 = r9[11];
      r10 = r9.caption;
      r9 = [];
      r9[0] = r10;
      r10 = {color: null};
      r11 = r11[1];
      r11 = r11.textMuted;
      r10.color = r11;
      r9[1] = r10;
      r6.style = r9;
      r9 = r1.entry;
      r9 = r9.name;
      r6.children = r9;
      r0 = void 0;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r6 = r1.slug;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "ext:";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F28598
  function make28598(env) {
    return H.capture(function fn28598(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r11 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r10 = env.p;
      r6 = r10[8];
      r4 = r6.jsxs;
      r2 = r10[4];
      r3 = r2.default;
      r2 = {style: null, accessibilityRole: "button", accessibilityLabel: null, disabled: null, onPress: null, children: null};
      r7 = make34876(r11);
      r2.style = r7;
      r12 = r11[2];
      r8 = {name: null};
      r7 = r1.name;
      r8.name = r7;
      r7 = "extensions.rail.remoteInstall";
      r0 = void 0;
      r7 = Reflect.apply(r12, r0, [r7, r8]);
      r2.accessibilityLabel = r7;
      r9 = r11[4];
      r13 = r9.busy;
      r8 = r13.has;
      r7 = r1.slug;
      r7 = Reflect.apply(r8, r13, [r7]);
      r2.disabled = r7;
      r5 = make34877(r5);
      r2.onPress = r5;
      r8 = r6.jsx;
      r7 = r10[0];
      r5 = r10[1];
      r5 = r5[23];
      r5 = Reflect.apply(r7, r0, [r5]);
      r7 = r5.IconExtensionOutline18;
      r5 = {size: 20, color: null};
      r13 = r11[1];
      r11 = r13.textSecondary;
      r5.color = r11;
      r7 = Reflect.apply(r8, r0, [r7, r5]);
      r5 = [];
      r5[0] = r7;
      r8 = r6.jsx;
      r6 = r10[7];
      r7 = r6.default;
      r6 = {style: null, numberOfLines: 1, children: null};
      r10 = r10[11];
      r11 = r10.caption;
      r10 = [];
      r10[0] = r11;
      r11 = {color: null};
      r13 = r13.textMuted;
      r11.color = r13;
      r10[1] = r11;
      r6.style = r10;
      r11 = r9.busy;
      r10 = r11.has;
      r9 = r1.slug;
      r9 = Reflect.apply(r10, r11, [r9]);
      r10 = r1.name;
      if (!(r9)) {
        r9 = r10;
      } else {
        r11 = {name: null};
        r11.name = r10;
        r10 = "extensions.rail.remoteInstalling";
        r9 = Reflect.apply(r12, r0, [r10, r11]);
      }
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r6 = r1.slug;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "remote:";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F28599 · t95
  function make28599(env) {
    return H.capture(function t95(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.marketRow;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28600 · t97
  function make28600(env) {
    return H.capture(function t97() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[30];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.openSettingsExtensions;
      r2 = Reflect.apply(r2, r0, []);
      r2 = env;
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F34874 · style
  function make34874(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F34875 · onPress
  function make34875(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[29];
      const value5 = value2(value4);
      const get_requestExtensionDeviceEntry = value5.requestExtensionDeviceEntry;
      const value6 = {slug: null, versionName: null, title: null, placement: null, device: null, onNavigate: null};
      const value7 = env[0];
      const get_slug = value7.slug;
      value6.slug = get_slug;
      const get_versionName = value7.versionName;
      value6.versionName = get_versionName;
      const get_entry = value7.entry;
      const get_name = get_entry.name;
      value6.title = get_name;
      const get_placement = value7.placement;
      value6.placement = get_placement;
      const get_entry2 = value7.entry;
      const get_device = get_entry2.device;
      value6.device = get_device;
      const get_p = env.p;
      const value8 = get_p[0];
      value6.onNavigate = value8;
      get_requestExtensionDeviceEntry(value6);
      return void 0;
    }, env);
  }

  // F34876 · style
  function make34876(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.entry;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F34877 · onPress
  function make34877(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[4];
      const get_install = value.install;
      const value2 = env[0];
      Reflect.apply(get_install, value, [value2]);
      return void 0;
    }, env);
  }

  return make2713(void 0);
};
