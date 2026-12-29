// Metro 2382 · GitOverviewCard
module.exports = function(H) {
  // F2383
  function make2383(env) {
    return H.capture(function module2382(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16513(void 0);
      scope[7] = make16514(scope);
      scope[8] = make16515(void 0);
      scope[9] = make16516(scope);
      scope[10] = make16517(scope);
      scope[11] = make16518(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitOverviewCard = make16512(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {card: null, header: null, headerText: null, title: null, subtitle: null, body: null, caption: null, languageEmpty: null, divider: null, sectionRow: null, sectionLabel: null, sectionMeta: null, languageBar: null, legend: null, legendItem: null, legendDot: null, legendName: null, legendPercent: null, statsRow: null, githubStats: null, codeStats: null, statCell: null, statValue: null, deltaRow: null, delta: null, churnBar: null, activityRow: null, activityBars: null, footnote: null};
      const value11 = {marginHorizontal: 14, marginTop: 8, marginBottom: 4, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10};
      value10.card = value11;
      const value12 = {flexDirection: "row", alignItems: "center", gap: 8};
      value10.header = value12;
      const value13 = {flex: 1, minWidth: 0, gap: 1};
      value10.headerText = value13;
      const value14 = {fontSize: 13, fontWeight: "700", lineHeight: 18};
      value10.title = value14;
      const value15 = {fontSize: 11, lineHeight: 15};
      value10.subtitle = value15;
      const value16 = {marginTop: 8};
      value10.body = value16;
      const value17 = {fontSize: 11, lineHeight: 15};
      value10.caption = value17;
      const value18 = {fontSize: 11, lineHeight: 16, marginTop: 6, paddingBottom: 2};
      value10.languageEmpty = value18;
      const value19 = {height: null, marginVertical: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value19.height = get_hairlineWidth;
      value10.divider = value19;
      const value20 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8};
      value10.sectionRow = value20;
      const value21 = {fontSize: 12, fontWeight: "600", lineHeight: 17};
      value10.sectionLabel = value21;
      const value22 = {fontSize: 10.5, lineHeight: 15};
      value10.sectionMeta = value22;
      const value23 = {flexDirection: "row", height: 8, borderRadius: 5, overflow: "hidden", marginTop: 6, marginBottom: 8};
      value10.languageBar = value23;
      const value24 = {flexDirection: "row", flexWrap: "wrap"};
      value10.legend = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 5, width: "50%", paddingVertical: 2};
      value10.legendItem = value25;
      const value26 = {width: 8, height: 8, borderRadius: 4};
      value10.legendDot = value26;
      const value27 = {flexShrink: 1, minWidth: 0, fontSize: 11, lineHeight: 15};
      value10.legendName = value27;
      const value28 = {fontSize: 11, lineHeight: 15};
      value10.legendPercent = value28;
      const value29 = {flexDirection: "row", alignItems: "flex-start", gap: 4};
      value10.statsRow = value29;
      const value30 = {marginTop: 2, marginBottom: 2};
      value10.githubStats = value30;
      const value31 = {marginTop: 8, marginBottom: 2};
      value10.codeStats = value31;
      const value32 = {flex: 1, alignItems: "center", gap: 3};
      value10.statCell = value32;
      const value33 = {fontSize: 17, fontWeight: "700", lineHeight: 21, fontVariant: null};
      const value34 = ["tabular-nums"];
      value33.fontVariant = value34;
      value10.statValue = value33;
      const value35 = {flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10};
      value10.deltaRow = value35;
      const value36 = {fontSize: 11, fontWeight: "600", lineHeight: 15};
      value10.delta = value36;
      const value37 = {flex: 1, minWidth: 0, flexDirection: "row", height: 6, borderRadius: 3, overflow: "hidden", gap: 2};
      value10.churnBar = value37;
      const value38 = {flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8};
      value10.activityRow = value38;
      const value39 = {flex: 1, flexDirection: "row", alignItems: "flex-end", gap: 3, height: 24};
      value10.activityBars = value39;
      const value40 = {fontSize: 10, lineHeight: 14, marginTop: 8};
      value10.footnote = value40;
      const value41 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[12] = value41;
      return void 0;
    }, env);
  }

  // F16512 · GitOverviewCard
  function make16512(env) {
    return H.capture(function GitOverviewCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r24 = H.scope(env);
            r30 = r3[0];
            r29 = r3[1];
            r2 = r29[5];
            r1 = void 0;
            r2 = Reflect.apply(r30, r1, [r2]);
            r2 = r2.c;
            r0 = 167;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = arg1;
            r20 = r2.overview;
            r2 = r29[6];
            r2 = Reflect.apply(r30, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r7 = r2.colors;
            r24[0] = r7;
            r2 = r29[7];
            r2 = Reflect.apply(r30, r1, [r2]);
            r2 = r2.useT;
            r10 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r7)) { block = 106; continue; }
            r11 = r4[1];
            block = 192; continue;
          case 106:
            r5 = r7.accent;
            r2 = [];
            r2[0] = r5;
            r5 = r7.warn;
            r2[1] = r5;
            r5 = r7.success;
            r2[2] = r5;
            r5 = r7.chartTools;
            r2[3] = r5;
            r5 = r7.error;
            r2[4] = r5;
            r5 = r7.textMuted;
            r2[5] = r5;
            r5 = r7.primary;
            r2[6] = r5;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r11 = r2;
          case 192:
            r24[1] = r11;
            r12 = r20.github;
            r5 = r4[2];
            r2 = r7.accent;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[3];
            r2 = r7.cardBg;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[4];
            r2 = r7.text;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[5];
            r2 = r7.textMuted;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[6];
            r2 = r20.code;
            r2 = r2.additions30d;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[7];
            r2 = r20.code;
            r2 = r2.deletions30d;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[8];
            r2 = r20.code;
            r2 = r2.firstCommit;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[9];
            r2 = r20.code;
            r2 = r2.lastCommit;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[10];
            r2 = r20.githubRepo;
            if (!(r5 === r2)) { block = 426; continue; }
            r5 = r4[11];
            r2 = r20.remote;
            if (!(r5 === r2)) { block = 426; continue; }
            r2 = r4[12];
            if (!(r2 === r10)) { block = 426; continue; }
            r18 = r4[13];
            r15 = r4[14];
            r8 = r4[15];
            r21 = r4[16];
            r17 = r4[17];
            r16 = r4[18];
            r5 = r4[19];
            r14 = r4[20];
            r6 = r4[21];
            r13 = r4[22];
            block = 1321; continue;
          case 426:
            r2 = r29[8];
            r2 = Reflect.apply(r30, r1, [r2]);
            r19 = r2.repoAddress;
            r9 = r20.remote;
            r2 = r20.githubRepo;
            r38 = Reflect.apply(r19, r1, [r9, r2]);
            r26 = r38.url;
            r24[2] = r26;
            r2 = globalThis;
            r9 = H.globalValue("Boolean");
            r2 = r20.code;
            r2 = r2.firstCommit;
            if (r2) { block = 501; continue; }
            r19 = r20.code;
            r2 = r19.lastCommit;
          case 501:
            r22 = Reflect.apply(r9, r1, [r2]);
            r2 = r20.code;
            r9 = r2.additions30d;
            r2 = r20.code;
            r2 = r2.deletions30d;
            r31 = r9 + r2;
            r32 = r3[3];
            r19 = r32.View;
            r9 = r4[23];
            r2 = r7.cardBg;
            if (!(r9 === r2)) { block = 560; continue; }
            r28 = r4[24];
            block = 618; continue;
          case 560:
            r2 = r3[12];
            r9 = r2.card;
            r2 = [];
            r2[0] = r9;
            r9 = {backgroundColor: null};
            r23 = r7.cardBg;
            r9.backgroundColor = r23;
            r2[1] = r9;
            r9 = r7.cardBg;
            r0 = 23;
            r4[r0] = r9;
            r0 = 24;
            r4[r0] = r2;
            r28 = r2;
          case 618:
            r9 = r32.View;
            r39 = r3[12];
            r27 = r39.header;
            r2 = r32.View;
            r23 = r39.headerText;
            r33 = r4[25];
            r25 = r7.text;
            if (!(r33 === r25)) { block = 663; continue; }
            r35 = r4[26];
            block = 717; continue;
          case 663:
            r33 = r39.title;
            r25 = [];
            r25[0] = r33;
            r33 = {color: null};
            r34 = r7.text;
            r33.color = r34;
            r25[1] = r33;
            r33 = r7.text;
            r0 = 25;
            r4[r0] = r33;
            r0 = 26;
            r4[r0] = r25;
            r35 = r25;
          case 717:
            r25 = r4[27];
            if (!(r25 === r10)) { block = 731; continue; }
            r34 = r4[28];
            block = 757; continue;
          case 731:
            r25 = "git.overview.title";
            r25 = Reflect.apply(r10, r1, [r25]);
            r0 = 27;
            r4[r0] = r10;
            r0 = 28;
            r4[r0] = r25;
            r34 = r25;
          case 757:
            r25 = r4[29];
            if (!(r25 === r35)) { block = 779; continue; }
            r25 = r4[30];
            if (!(r25 === r34)) { block = 779; continue; }
            r25 = r4[31];
            block = 841; continue;
          case 779:
            r33 = r3[5];
            r37 = r33.jsx;
            r33 = r3[4];
            r36 = r33.default;
            r33 = {style: null, children: null};
            r33.style = r35;
            r33.children = r34;
            r33 = Reflect.apply(r37, r1, [r36, r33]);
            r0 = 29;
            r4[r0] = r35;
            r0 = 30;
            r4[r0] = r34;
            r0 = 31;
            r4[r0] = r33;
            r25 = r33;
          case 841:
            r35 = r3[5];
            r34 = r35.jsx;
            if (r26) { block = 929; continue; }
            r26 = r3[4];
            r33 = r26.default;
            r26 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r37 = r39.subtitle;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r40 = r7.textMuted;
            r37.color = r40;
            r36[1] = r37;
            r26.style = r36;
            r36 = r38.text;
            r26.children = r36;
            r26 = Reflect.apply(r34, r1, [r33, r26]);
            block = 1068; continue;
          case 929:
            r33 = r32.Pressable;
            r32 = {accessibilityRole: "link", accessibilityLabel: null, hitSlop: 8, onPress: null, children: null};
            r37 = {address: null};
            r36 = r38.text;
            r37.address = r36;
            r36 = "git.overview.openA11y";
            r36 = Reflect.apply(r10, r1, [r36, r37]);
            r32.accessibilityLabel = r36;
            r36 = make27053(r24);
            r32.onPress = r36;
            r37 = r35.jsx;
            r35 = r3[4];
            r36 = r35.default;
            r35 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r40 = r39.subtitle;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r41 = r7.accent;
            r40.color = r41;
            r39[1] = r40;
            r35.style = r39;
            r38 = r38.text;
            r35.children = r38;
            r35 = Reflect.apply(r37, r1, [r36, r35]);
            r32.children = r35;
            r26 = Reflect.apply(r34, r1, [r33, r32]);
          case 1068:
            r32 = r7.accent;
            r0 = 2;
            r4[r0] = r32;
            r32 = r7.cardBg;
            r0 = 3;
            r4[r0] = r32;
            r32 = r7.text;
            r0 = 4;
            r4[r0] = r32;
            r32 = r7.textMuted;
            r0 = 5;
            r4[r0] = r32;
            r32 = r20.code;
            r32 = r32.additions30d;
            r0 = 6;
            r4[r0] = r32;
            r32 = r20.code;
            r32 = r32.deletions30d;
            r0 = 7;
            r4[r0] = r32;
            r32 = r20.code;
            r32 = r32.firstCommit;
            r0 = 8;
            r4[r0] = r32;
            r32 = r20.code;
            r32 = r32.lastCommit;
            r0 = 9;
            r4[r0] = r32;
            r32 = r20.githubRepo;
            r0 = 10;
            r4[r0] = r32;
            r32 = r20.remote;
            r0 = 11;
            r4[r0] = r32;
            r0 = 12;
            r4[r0] = r10;
            r0 = 13;
            r4[r0] = r2;
            r0 = 14;
            r4[r0] = r9;
            r0 = 15;
            r4[r0] = r19;
            r0 = 16;
            r4[r0] = r22;
            r0 = 17;
            r4[r0] = r23;
            r0 = 18;
            r4[r0] = r25;
            r0 = 19;
            r4[r0] = r26;
            r0 = 20;
            r4[r0] = r27;
            r0 = 21;
            r4[r0] = r28;
            r0 = 22;
            r4[r0] = r31;
            r5 = r26;
            r13 = r31;
            r6 = r28;
            r14 = r27;
            r16 = r25;
            r17 = r23;
            r21 = r22;
            r8 = r19;
            r15 = r9;
            r18 = r2;
          case 1321:
            r2 = r4[32];
            if (!(r2 === r18)) { block = 1359; continue; }
            r2 = r4[33];
            if (!(r2 === r17)) { block = 1359; continue; }
            r2 = r4[34];
            if (!(r2 === r16)) { block = 1359; continue; }
            r2 = r4[35];
            if (!(r2 === r5)) { block = 1359; continue; }
            r9 = r4[36];
            block = 1438; continue;
          case 1359:
            r2 = r3[5];
            r19 = r2.jsxs;
            r2 = {style: null, children: null};
            r2.style = r17;
            r22 = [];
            r22[0] = r16;
            r22[1] = r5;
            r2.children = r22;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r0 = 32;
            r4[r0] = r18;
            r0 = 33;
            r4[r0] = r17;
            r0 = 34;
            r4[r0] = r16;
            r0 = 35;
            r4[r0] = r5;
            r0 = 36;
            r4[r0] = r2;
            r9 = r2;
          case 1438:
            r2 = r4[37];
            if (!(r2 === r15)) { block = 1468; continue; }
            r2 = r4[38];
            if (!(r2 === r14)) { block = 1468; continue; }
            r2 = r4[39];
            if (!(r2 === r9)) { block = 1468; continue; }
            r5 = r4[40];
            block = 1528; continue;
          case 1468:
            r2 = r3[5];
            r16 = r2.jsx;
            r2 = {style: null, children: null};
            r2.style = r14;
            r2.children = r9;
            r2 = Reflect.apply(r16, r1, [r15, r2]);
            r0 = 37;
            r4[r0] = r15;
            r0 = 38;
            r4[r0] = r14;
            r0 = 39;
            r4[r0] = r9;
            r0 = 40;
            r4[r0] = r2;
            r5 = r2;
          case 1528:
            r9 = r4[41];
            r2 = r7.border;
            if (!(r9 === r2)) { block = 1566; continue; }
            r2 = r4[42];
            if (!(r2 === r12)) { block = 1566; continue; }
            r2 = r4[43];
            if (!(r2 === r10)) { block = 1566; continue; }
            r9 = r4[44];
            block = 1913; continue;
          case 1566:
            r2 = null;
            if (!r12) { block = 1877; continue; }
            r19 = r3[5];
            r16 = r19.jsxs;
            r15 = r19.Fragment;
            r14 = {children: null};
            r25 = r19.jsxs;
            r18 = r3[3];
            r22 = r18.View;
            r17 = {style: null, children: null};
            r23 = r3[12];
            r27 = r23.statsRow;
            r26 = [];
            r26[0] = r27;
            r27 = r23.githubStats;
            r26[1] = r27;
            r17.style = r26;
            r27 = r19.jsx;
            r31 = r3[10];
            r26 = {label: null, value: null};
            r28 = "git.overview.stars";
            r28 = Reflect.apply(r10, r1, [r28]);
            r26.label = r28;
            r28 = r12.stars;
            r26.value = r28;
            r27 = Reflect.apply(r27, r1, [r31, r26]);
            r26 = [];
            r26[0] = r27;
            r28 = r19.jsx;
            r27 = {label: null, value: null};
            r32 = "git.overview.forks";
            r32 = Reflect.apply(r10, r1, [r32]);
            r27.label = r32;
            r32 = r12.forks;
            r27.value = r32;
            r27 = Reflect.apply(r28, r1, [r31, r27]);
            r26[1] = r27;
            r28 = r19.jsx;
            r27 = {label: null, value: null};
            r32 = "git.overview.watchers";
            r32 = Reflect.apply(r10, r1, [r32]);
            r27.label = r32;
            r32 = r12.watchers;
            r27.value = r32;
            r27 = Reflect.apply(r28, r1, [r31, r27]);
            r26[2] = r27;
            r17.children = r26;
            r22 = Reflect.apply(r25, r1, [r22, r17]);
            r17 = [];
            r17[0] = r22;
            r22 = r19.jsx;
            r19 = r18.View;
            r18 = {style: null};
            r25 = r23.divider;
            r23 = [];
            r23[0] = r25;
            r25 = {backgroundColor: null};
            r26 = r7.border;
            r25.backgroundColor = r26;
            r23[1] = r25;
            r18.style = r23;
            r18 = Reflect.apply(r22, r1, [r19, r18]);
            r17[1] = r18;
            r14.children = r17;
            r2 = Reflect.apply(r16, r1, [r15, r14]);
          case 1877:
            r14 = r7.border;
            r0 = 41;
            r4[r0] = r14;
            r0 = 42;
            r4[r0] = r12;
            r0 = 43;
            r4[r0] = r10;
            r0 = 44;
            r4[r0] = r2;
            r9 = r2;
          case 1913:
            r12 = r4[45];
            r2 = r7.textSecondary;
            if (!(r12 === r2)) { block = 1932; continue; }
            r14 = r4[46];
            block = 1991; continue;
          case 1932:
            r2 = r3[12];
            r12 = r2.sectionLabel;
            r2 = [];
            r2[0] = r12;
            r12 = {color: null};
            r15 = r7.textSecondary;
            r12.color = r15;
            r2[1] = r12;
            r12 = r7.textSecondary;
            r0 = 45;
            r4[r0] = r12;
            r0 = 46;
            r4[r0] = r2;
            r14 = r2;
          case 1991:
            r2 = r4[47];
            if (!(r2 === r10)) { block = 2005; continue; }
            r12 = r4[48];
            block = 2031; continue;
          case 2005:
            r2 = "git.overview.languages";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 47;
            r4[r0] = r10;
            r0 = 48;
            r4[r0] = r2;
            r12 = r2;
          case 2031:
            r2 = r4[49];
            if (!(r2 === r14)) { block = 2053; continue; }
            r2 = r4[50];
            if (!(r2 === r12)) { block = 2053; continue; }
            r18 = r4[51];
            block = 2115; continue;
          case 2053:
            r2 = r3[5];
            r16 = r2.jsx;
            r2 = r3[4];
            r15 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r14;
            r2.children = r12;
            r2 = Reflect.apply(r16, r1, [r15, r2]);
            r0 = 49;
            r4[r0] = r14;
            r0 = 50;
            r4[r0] = r12;
            r0 = 51;
            r4[r0] = r2;
            r18 = r2;
          case 2115:
            r12 = r4[52];
            r2 = r7.border;
            if (!(r12 === r2)) { block = 2193; continue; }
            r12 = r4[53];
            r2 = r7.text;
            if (!(r12 === r2)) { block = 2193; continue; }
            r12 = r4[54];
            r2 = r7.textMuted;
            if (!(r12 === r2)) { block = 2193; continue; }
            r12 = r4[55];
            r2 = r20.languages;
            if (!(r12 === r2)) { block = 2193; continue; }
            r2 = r4[56];
            if (!(r2 === r11)) { block = 2193; continue; }
            r2 = r4[57];
            if (!(r2 === r10)) { block = 2193; continue; }
            r17 = r4[58];
            block = 2520; continue;
          case 2193:
            r2 = r20.languages;
            r2 = r2.length;
            r19 = r3[5];
            if (r2) { block = 2296; continue; }
            r14 = r19.jsx;
            r2 = r3[4];
            r12 = r2.default;
            r2 = {style: null, children: null};
            r15 = r3[12];
            r16 = r15.languageEmpty;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r22 = r7.textMuted;
            r16.color = r22;
            r15[1] = r16;
            r2.style = r15;
            r15 = "git.overview.noCode";
            r15 = Reflect.apply(r10, r1, [r15]);
            r2.children = r15;
            r2 = Reflect.apply(r14, r1, [r12, r2]);
            block = 2447; continue;
          case 2296:
            r15 = r19.jsxs;
            r14 = r19.Fragment;
            r12 = {children: null};
            r23 = r19.jsx;
            r22 = r3[7];
            r16 = {languages: null, palette: null, fallbackColor: null};
            r25 = r20.languages;
            r16.languages = r25;
            r16.palette = r11;
            r25 = r7.border;
            r16.fallbackColor = r25;
            r22 = Reflect.apply(r23, r1, [r22, r16]);
            r16 = [];
            r16[0] = r22;
            r23 = r19.jsx;
            r19 = r3[3];
            r22 = r19.View;
            r19 = {style: null, children: null};
            r25 = r3[12];
            r25 = r25.legend;
            r19.style = r25;
            r26 = r20.languages;
            r25 = r26.map;
            r24 = make27054(r24);
            r24 = Reflect.apply(r25, r26, [r24]);
            r19.children = r24;
            r19 = Reflect.apply(r23, r1, [r22, r19]);
            r16[1] = r19;
            r12.children = r16;
            r2 = Reflect.apply(r15, r1, [r14, r12]);
          case 2447:
            r12 = r7.border;
            r0 = 52;
            r4[r0] = r12;
            r12 = r7.text;
            r0 = 53;
            r4[r0] = r12;
            r12 = r7.textMuted;
            r0 = 54;
            r4[r0] = r12;
            r12 = r20.languages;
            r0 = 55;
            r4[r0] = r12;
            r0 = 56;
            r4[r0] = r11;
            r0 = 57;
            r4[r0] = r10;
            r0 = 58;
            r4[r0] = r2;
            r17 = r2;
          case 2520:
            r11 = r4[59];
            r2 = r7.border;
            if (!(r11 === r2)) { block = 2539; continue; }
            r16 = r4[60];
            block = 2632; continue;
          case 2539:
            r2 = r3[5];
            r12 = r2.jsx;
            r2 = r3[3];
            r11 = r2.View;
            r2 = {style: null};
            r14 = r3[12];
            r15 = r14.divider;
            r14 = [];
            r14[0] = r15;
            r15 = {backgroundColor: null};
            r19 = r7.border;
            r15.backgroundColor = r19;
            r14[1] = r15;
            r2.style = r14;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r11 = r7.border;
            r0 = 59;
            r4[r0] = r11;
            r0 = 60;
            r4[r0] = r2;
            r16 = r2;
          case 2632:
            r11 = r4[61];
            r2 = r7.textSecondary;
            if (!(r11 === r2)) { block = 2651; continue; }
            r14 = r4[62];
            block = 2710; continue;
          case 2651:
            r2 = r3[12];
            r11 = r2.sectionLabel;
            r2 = [];
            r2[0] = r11;
            r11 = {color: null};
            r12 = r7.textSecondary;
            r11.color = r12;
            r2[1] = r11;
            r11 = r7.textSecondary;
            r0 = 61;
            r4[r0] = r11;
            r0 = 62;
            r4[r0] = r2;
            r14 = r2;
          case 2710:
            r2 = r4[63];
            if (!(r2 === r10)) { block = 2724; continue; }
            r11 = r4[64];
            block = 2750; continue;
          case 2724:
            r2 = "git.overview.codeAndActivity";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 63;
            r4[r0] = r10;
            r0 = 64;
            r4[r0] = r2;
            r11 = r2;
          case 2750:
            r2 = r4[65];
            if (!(r2 === r14)) { block = 2772; continue; }
            r2 = r4[66];
            if (!(r2 === r11)) { block = 2772; continue; }
            r12 = r4[67];
            block = 2834; continue;
          case 2772:
            r2 = r3[5];
            r19 = r2.jsx;
            r2 = r3[4];
            r15 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r14;
            r2.children = r11;
            r2 = Reflect.apply(r19, r1, [r15, r2]);
            r0 = 65;
            r4[r0] = r14;
            r0 = 66;
            r4[r0] = r11;
            r0 = 67;
            r4[r0] = r2;
            r12 = r2;
          case 2834:
            r11 = r4[68];
            r2 = r7.textMuted;
            if (!(r11 === r2)) { block = 2853; continue; }
            r15 = r4[69];
            block = 2912; continue;
          case 2853:
            r2 = r3[12];
            r11 = r2.sectionMeta;
            r2 = [];
            r2[0] = r11;
            r11 = {color: null};
            r14 = r7.textMuted;
            r11.color = r14;
            r2[1] = r11;
            r11 = r7.textMuted;
            r0 = 68;
            r4[r0] = r11;
            r0 = 69;
            r4[r0] = r2;
            r15 = r2;
          case 2912:
            r11 = r4[70];
            r2 = r20.code;
            r2 = r2.tags;
            if (!(r11 === r2)) { block = 2945; continue; }
            r2 = r4[71];
            if (!(r2 === r10)) { block = 2945; continue; }
            r14 = r4[72];
            block = 3031; continue;
          case 2945:
            r11 = {count: null};
            r2 = r29[9];
            r2 = Reflect.apply(r30, r1, [r2]);
            r19 = r2.formatCount;
            r2 = r20.code;
            r2 = r2.tags;
            r2 = Reflect.apply(r19, r1, [r2]);
            r11.count = r2;
            r2 = "git.overview.tags";
            r2 = Reflect.apply(r10, r1, [r2, r11]);
            r11 = r20.code;
            r11 = r11.tags;
            r0 = 70;
            r4[r0] = r11;
            r0 = 71;
            r4[r0] = r10;
            r0 = 72;
            r4[r0] = r2;
            r14 = r2;
          case 3031:
            r2 = r4[73];
            if (!(r2 === r15)) { block = 3053; continue; }
            r2 = r4[74];
            if (!(r2 === r14)) { block = 3053; continue; }
            r11 = r4[75];
            block = 3115; continue;
          case 3053:
            r2 = r3[5];
            r22 = r2.jsx;
            r2 = r3[4];
            r19 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r15;
            r2.children = r14;
            r2 = Reflect.apply(r22, r1, [r19, r2]);
            r0 = 73;
            r4[r0] = r15;
            r0 = 74;
            r4[r0] = r14;
            r0 = 75;
            r4[r0] = r2;
            r11 = r2;
          case 3115:
            r2 = r4[76];
            if (!(r2 === r12)) { block = 3137; continue; }
            r2 = r4[77];
            if (!(r2 === r11)) { block = 3137; continue; }
            r15 = r4[78];
            block = 3221; continue;
          case 3137:
            r2 = r3[5];
            r19 = r2.jsxs;
            r2 = r3[3];
            r14 = r2.View;
            r2 = {style: null, children: null};
            r22 = r3[12];
            r22 = r22.sectionRow;
            r2.style = r22;
            r22 = [];
            r22[0] = r12;
            r22[1] = r11;
            r2.children = r22;
            r2 = Reflect.apply(r19, r1, [r14, r2]);
            r0 = 76;
            r4[r0] = r12;
            r0 = 77;
            r4[r0] = r11;
            r0 = 78;
            r4[r0] = r2;
            r15 = r2;
          case 3221:
            r11 = r4[79];
            r28 = globalThis;
            r14 = H.globalValue("Symbol");
            r12 = r14.for;
            r2 = "react.memo_cache_sentinel";
            r2 = Reflect.apply(r12, r14, [r2]);
            if (r11 === r2) { block = 3257; continue; }
            r25 = r4[79];
            block = 3295; continue;
          case 3257:
            r11 = r3[12];
            r12 = r11.statsRow;
            r2 = [];
            r2[0] = r12;
            r11 = r11.codeStats;
            r2[1] = r11;
            r0 = 79;
            r4[r0] = r2;
            r25 = r2;
          case 3295:
            r2 = r4[80];
            if (!(r2 === r10)) { block = 3309; continue; }
            r11 = r4[81];
            block = 3335; continue;
          case 3309:
            r2 = "git.overview.files";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 80;
            r4[r0] = r10;
            r0 = 81;
            r4[r0] = r2;
            r11 = r2;
          case 3335:
            r12 = r4[82];
            r2 = r20.code;
            r2 = r2.files;
            if (!(r12 === r2)) { block = 3368; continue; }
            r2 = r4[83];
            if (!(r2 === r11)) { block = 3368; continue; }
            r22 = r4[84];
            block = 3447; continue;
          case 3368:
            r2 = r3[5];
            r14 = r2.jsx;
            r12 = r3[10];
            r2 = {label: null, value: null};
            r2.label = r11;
            r19 = r20.code;
            r19 = r19.files;
            r2.value = r19;
            r2 = Reflect.apply(r14, r1, [r12, r2]);
            r12 = r20.code;
            r12 = r12.files;
            r0 = 82;
            r4[r0] = r12;
            r0 = 83;
            r4[r0] = r11;
            r0 = 84;
            r4[r0] = r2;
            r22 = r2;
          case 3447:
            r2 = r4[85];
            if (!(r2 === r10)) { block = 3461; continue; }
            r11 = r4[86];
            block = 3487; continue;
          case 3461:
            r2 = "git.overview.lines";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 85;
            r4[r0] = r10;
            r0 = 86;
            r4[r0] = r2;
            r11 = r2;
          case 3487:
            r12 = r4[87];
            r2 = r20.code;
            r2 = r2.lines;
            if (!(r12 === r2)) { block = 3520; continue; }
            r2 = r4[88];
            if (!(r2 === r11)) { block = 3520; continue; }
            r19 = r4[89];
            block = 3599; continue;
          case 3520:
            r2 = r3[5];
            r14 = r2.jsx;
            r12 = r3[10];
            r2 = {label: null, value: null};
            r2.label = r11;
            r23 = r20.code;
            r23 = r23.lines;
            r2.value = r23;
            r2 = Reflect.apply(r14, r1, [r12, r2]);
            r12 = r20.code;
            r12 = r12.lines;
            r0 = 87;
            r4[r0] = r12;
            r0 = 88;
            r4[r0] = r11;
            r0 = 89;
            r4[r0] = r2;
            r19 = r2;
          case 3599:
            r2 = r4[90];
            if (!(r2 === r10)) { block = 3613; continue; }
            r11 = r4[91];
            block = 3639; continue;
          case 3613:
            r2 = "git.overview.commits";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 90;
            r4[r0] = r10;
            r0 = 91;
            r4[r0] = r2;
            r11 = r2;
          case 3639:
            r12 = r4[92];
            r2 = r20.code;
            r2 = r2.commits;
            if (!(r12 === r2)) { block = 3672; continue; }
            r2 = r4[93];
            if (!(r2 === r11)) { block = 3672; continue; }
            r12 = r4[94];
            block = 3751; continue;
          case 3672:
            r2 = r3[5];
            r23 = r2.jsx;
            r14 = r3[10];
            r2 = {label: null, value: null};
            r2.label = r11;
            r24 = r20.code;
            r24 = r24.commits;
            r2.value = r24;
            r2 = Reflect.apply(r23, r1, [r14, r2]);
            r14 = r20.code;
            r14 = r14.commits;
            r0 = 92;
            r4[r0] = r14;
            r0 = 93;
            r4[r0] = r11;
            r0 = 94;
            r4[r0] = r2;
            r12 = r2;
          case 3751:
            r2 = r4[95];
            if (!(r2 === r10)) { block = 3765; continue; }
            r14 = r4[96];
            block = 3791; continue;
          case 3765:
            r2 = "git.overview.contributors";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 95;
            r4[r0] = r10;
            r0 = 96;
            r4[r0] = r2;
            r14 = r2;
          case 3791:
            r11 = r4[97];
            r2 = r20.code;
            r2 = r2.contributors;
            if (!(r11 === r2)) { block = 3824; continue; }
            r2 = r4[98];
            if (!(r2 === r14)) { block = 3824; continue; }
            r11 = r4[99];
            block = 3903; continue;
          case 3824:
            r2 = r3[5];
            r24 = r2.jsx;
            r23 = r3[10];
            r2 = {label: null, value: null};
            r2.label = r14;
            r26 = r20.code;
            r26 = r26.contributors;
            r2.value = r26;
            r2 = Reflect.apply(r24, r1, [r23, r2]);
            r23 = r20.code;
            r23 = r23.contributors;
            r0 = 97;
            r4[r0] = r23;
            r0 = 98;
            r4[r0] = r14;
            r0 = 99;
            r4[r0] = r2;
            r11 = r2;
          case 3903:
            r2 = r4[100];
            if (!(r2 === r22)) { block = 3941; continue; }
            r2 = r4[101];
            if (!(r2 === r19)) { block = 3941; continue; }
            r2 = r4[102];
            if (!(r2 === r12)) { block = 3941; continue; }
            r2 = r4[103];
            if (!(r2 === r11)) { block = 3941; continue; }
            r14 = r4[104];
            block = 4037; continue;
          case 3941:
            r2 = r3[5];
            r24 = r2.jsxs;
            r2 = r3[3];
            r23 = r2.View;
            r2 = {style: null, children: null};
            r2.style = r25;
            r25 = [];
            r25[0] = r22;
            r25[1] = r19;
            r25[2] = r12;
            r25[3] = r11;
            r2.children = r25;
            r2 = Reflect.apply(r24, r1, [r23, r2]);
            r0 = 100;
            r4[r0] = r22;
            r0 = 101;
            r4[r0] = r19;
            r0 = 102;
            r4[r0] = r12;
            r0 = 103;
            r4[r0] = r11;
            r0 = 104;
            r4[r0] = r2;
            r14 = r2;
          case 4037:
            r11 = r4[105];
            r2 = r7.textMuted;
            if (!(r11 === r2)) { block = 4056; continue; }
            r19 = r4[106];
            block = 4115; continue;
          case 4056:
            r2 = r3[12];
            r11 = r2.caption;
            r2 = [];
            r2[0] = r11;
            r11 = {color: null};
            r12 = r7.textMuted;
            r11.color = r12;
            r2[1] = r11;
            r11 = r7.textMuted;
            r0 = 105;
            r4[r0] = r11;
            r0 = 106;
            r4[r0] = r2;
            r19 = r2;
          case 4115:
            r2 = r4[107];
            if (!(r2 === r10)) { block = 4129; continue; }
            r11 = r4[108];
            block = 4155; continue;
          case 4129:
            r2 = "git.overview.last30d";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 107;
            r4[r0] = r10;
            r0 = 108;
            r4[r0] = r2;
            r11 = r2;
          case 4155:
            r2 = r4[109];
            if (!(r2 === r19)) { block = 4177; continue; }
            r2 = r4[110];
            if (!(r2 === r11)) { block = 4177; continue; }
            r12 = r4[111];
            block = 4239; continue;
          case 4177:
            r2 = r3[5];
            r23 = r2.jsx;
            r2 = r3[4];
            r22 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r19;
            r2.children = r11;
            r2 = Reflect.apply(r23, r1, [r22, r2]);
            r0 = 109;
            r4[r0] = r19;
            r0 = 110;
            r4[r0] = r11;
            r0 = 111;
            r4[r0] = r2;
            r12 = r2;
          case 4239:
            r11 = r4[112];
            r2 = r7.error;
            if (!(r11 === r2)) { block = 4342; continue; }
            r11 = r4[113];
            r2 = r7.success;
            if (!(r11 === r2)) { block = 4342; continue; }
            r11 = r4[114];
            r2 = r7.textMuted;
            if (!(r11 === r2)) { block = 4342; continue; }
            r11 = r4[115];
            r2 = r20.code;
            r2 = r2.additions30d;
            if (!(r11 === r2)) { block = 4342; continue; }
            r11 = r4[116];
            r2 = r20.code;
            r2 = r2.deletions30d;
            if (!(r11 === r2)) { block = 4342; continue; }
            r2 = r4[117];
            if (!(r2 === r10)) { block = 4342; continue; }
            r2 = r4[118];
            if (!(r2 === r13)) { block = 4342; continue; }
            r11 = r4[119];
            block = 5020; continue;
          case 4342:
            r0 = 0;
            if (r13 > r0) { block = 4437; continue; }
            r2 = r3[5];
            r22 = r2.jsx;
            r2 = r3[4];
            r19 = r2.default;
            r2 = {style: null, children: null};
            r23 = r3[12];
            r24 = r23.caption;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r7.textMuted;
            r24.color = r25;
            r23[1] = r24;
            r2.style = r23;
            r23 = "git.overview.noChurn";
            r23 = Reflect.apply(r10, r1, [r23]);
            r2.children = r23;
            r2 = Reflect.apply(r22, r1, [r19, r2]);
            block = 4923; continue;
          case 4437:
            r26 = r3[5];
            r23 = r26.jsxs;
            r22 = r26.Fragment;
            r19 = {children: null};
            r32 = r26.jsx;
            r25 = r3[4];
            r27 = r25.default;
            r24 = {style: null, children: null};
            r31 = r3[12];
            r34 = r31.delta;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r7.success;
            r34.color = r35;
            r33[1] = r34;
            r24.style = r33;
            r33 = r29[9];
            r33 = Reflect.apply(r30, r1, [r33]);
            r34 = r33.formatCount;
            r33 = r20.code;
            r33 = r33.additions30d;
            r35 = Reflect.apply(r34, r1, [r33]);
            r33 = H.globalValue("HermesInternal");
            r34 = r33.concat;
            r33 = "+";
            r33 = Reflect.apply(r34, r33, [r35]);
            r24.children = r33;
            r27 = Reflect.apply(r32, r1, [r27, r24]);
            r24 = [];
            r24[0] = r27;
            r33 = r26.jsxs;
            r35 = r3[3];
            r32 = r35.View;
            r27 = {style: null, children: null};
            r34 = r31.churnBar;
            r27.style = r34;
            r37 = r26.jsx;
            r36 = r35.View;
            r34 = {style: null};
            r38 = {flex: null, backgroundColor: null};
            r41 = H.globalValue("Math");
            r40 = r41.max;
            r39 = r20.code;
            r39 = r39.additions30d;
            r39 = Reflect.apply(r40, r41, [r39, r0]);
            r38.flex = r39;
            r39 = r7.success;
            r38.backgroundColor = r39;
            r34.style = r38;
            r36 = Reflect.apply(r37, r1, [r36, r34]);
            r34 = [];
            r34[0] = r36;
            r37 = r26.jsx;
            r36 = r35.View;
            r35 = {style: null};
            r38 = {flex: null, backgroundColor: null};
            r41 = H.globalValue("Math");
            r40 = r41.max;
            r39 = r20.code;
            r39 = r39.deletions30d;
            r39 = Reflect.apply(r40, r41, [r39, r0]);
            r38.flex = r39;
            r39 = r7.error;
            r38.backgroundColor = r39;
            r35.style = r38;
            r35 = Reflect.apply(r37, r1, [r36, r35]);
            r34[1] = r35;
            r27.children = r34;
            r27 = Reflect.apply(r33, r1, [r32, r27]);
            r24[1] = r27;
            r27 = r26.jsx;
            r26 = r25.default;
            r25 = {style: null, children: null};
            r32 = r31.delta;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r7.error;
            r32.color = r33;
            r31[1] = r32;
            r25.style = r31;
            r29 = r29[9];
            r29 = Reflect.apply(r30, r1, [r29]);
            r30 = r29.formatCount;
            r29 = r20.code;
            r29 = r29.deletions30d;
            r30 = Reflect.apply(r30, r1, [r29]);
            r28 = H.globalValue("HermesInternal");
            r29 = r28.concat;
            r28 = "−";
            r28 = Reflect.apply(r29, r28, [r30]);
            r25.children = r28;
            r25 = Reflect.apply(r27, r1, [r26, r25]);
            r24[2] = r25;
            r19.children = r24;
            r2 = Reflect.apply(r23, r1, [r22, r19]);
          case 4923:
            r19 = r7.error;
            r0 = 112;
            r4[r0] = r19;
            r19 = r7.success;
            r0 = 113;
            r4[r0] = r19;
            r19 = r7.textMuted;
            r0 = 114;
            r4[r0] = r19;
            r19 = r20.code;
            r19 = r19.additions30d;
            r0 = 115;
            r4[r0] = r19;
            r19 = r20.code;
            r19 = r19.deletions30d;
            r0 = 116;
            r4[r0] = r19;
            r0 = 117;
            r4[r0] = r10;
            r0 = 118;
            r4[r0] = r13;
            r0 = 119;
            r4[r0] = r2;
            r11 = r2;
          case 5020:
            r2 = r4[120];
            if (!(r2 === r12)) { block = 5042; continue; }
            r2 = r4[121];
            if (!(r2 === r11)) { block = 5042; continue; }
            r13 = r4[122];
            block = 5126; continue;
          case 5042:
            r2 = r3[5];
            r22 = r2.jsxs;
            r2 = r3[3];
            r19 = r2.View;
            r2 = {style: null, children: null};
            r23 = r3[12];
            r23 = r23.deltaRow;
            r2.style = r23;
            r23 = [];
            r23[0] = r12;
            r23[1] = r11;
            r2.children = r23;
            r2 = Reflect.apply(r22, r1, [r19, r2]);
            r0 = 120;
            r4[r0] = r12;
            r0 = 121;
            r4[r0] = r11;
            r0 = 122;
            r4[r0] = r2;
            r13 = r2;
          case 5126:
            r11 = r4[123];
            r2 = r7.textMuted;
            if (!(r11 === r2)) { block = 5145; continue; }
            r12 = r4[124];
            block = 5204; continue;
          case 5145:
            r2 = r3[12];
            r11 = r2.caption;
            r2 = [];
            r2[0] = r11;
            r11 = {color: null};
            r19 = r7.textMuted;
            r11.color = r19;
            r2[1] = r11;
            r11 = r7.textMuted;
            r0 = 123;
            r4[r0] = r11;
            r0 = 124;
            r4[r0] = r2;
            r12 = r2;
          case 5204:
            r2 = r4[125];
            if (!(r2 === r10)) { block = 5218; continue; }
            r11 = r4[126];
            block = 5244; continue;
          case 5218:
            r2 = "git.overview.last12w";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 125;
            r4[r0] = r10;
            r0 = 126;
            r4[r0] = r2;
            r11 = r2;
          case 5244:
            r2 = r4[127];
            if (!(r2 === r12)) { block = 5266; continue; }
            r2 = r4[128];
            if (!(r2 === r11)) { block = 5266; continue; }
            r19 = r4[129];
            block = 5328; continue;
          case 5266:
            r2 = r3[5];
            r23 = r2.jsx;
            r2 = r3[4];
            r22 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r12;
            r2.children = r11;
            r2 = Reflect.apply(r23, r1, [r22, r2]);
            r0 = 127;
            r4[r0] = r12;
            r0 = 128;
            r4[r0] = r11;
            r0 = 129;
            r4[r0] = r2;
            r19 = r2;
          case 5328:
            r11 = r4[130];
            r2 = r7.accent;
            if (!(r11 === r2)) { block = 5379; continue; }
            r11 = r4[131];
            r2 = r7.border;
            if (!(r11 === r2)) { block = 5379; continue; }
            r11 = r4[132];
            r2 = r20.code;
            r2 = r2.weeklyCommits;
            if (!(r11 === r2)) { block = 5379; continue; }
            r11 = r4[133];
            block = 5493; continue;
          case 5379:
            r2 = r3[5];
            r22 = r2.jsx;
            r12 = r3[9];
            r2 = {counts: null, color: null, mutedColor: null};
            r23 = r20.code;
            r23 = r23.weeklyCommits;
            r2.counts = r23;
            r23 = r7.accent;
            r2.color = r23;
            r23 = r7.border;
            r2.mutedColor = r23;
            r2 = Reflect.apply(r22, r1, [r12, r2]);
            r12 = r7.accent;
            r0 = 130;
            r4[r0] = r12;
            r12 = r7.border;
            r0 = 131;
            r4[r0] = r12;
            r12 = r20.code;
            r12 = r12.weeklyCommits;
            r0 = 132;
            r4[r0] = r12;
            r0 = 133;
            r4[r0] = r2;
            r11 = r2;
          case 5493:
            r2 = r4[134];
            if (!(r2 === r19)) { block = 5515; continue; }
            r2 = r4[135];
            if (!(r2 === r11)) { block = 5515; continue; }
            r12 = r4[136];
            block = 5599; continue;
          case 5515:
            r2 = r3[5];
            r23 = r2.jsxs;
            r2 = r3[3];
            r22 = r2.View;
            r2 = {style: null, children: null};
            r24 = r3[12];
            r24 = r24.activityRow;
            r2.style = r24;
            r24 = [];
            r24[0] = r19;
            r24[1] = r11;
            r2.children = r24;
            r2 = Reflect.apply(r23, r1, [r22, r2]);
            r0 = 134;
            r4[r0] = r19;
            r0 = 135;
            r4[r0] = r11;
            r0 = 136;
            r4[r0] = r2;
            r12 = r2;
          case 5599:
            r11 = r4[137];
            r2 = r7.textMuted;
            if (!(r11 === r2)) { block = 5648; continue; }
            r11 = r4[138];
            r2 = r20.code;
            r2 = r2.truncated;
            if (!(r11 === r2)) { block = 5648; continue; }
            r2 = r4[139];
            if (!(r2 === r10)) { block = 5648; continue; }
            r11 = r4[140];
            block = 5795; continue;
          case 5648:
            r2 = r20.code;
            r19 = r2.truncated;
            r2 = null;
            if (!r19) { block = 5748; continue; }
            r19 = r3[5];
            r23 = r19.jsx;
            r19 = r3[4];
            r22 = r19.default;
            r19 = {style: null, children: null};
            r24 = r3[12];
            r25 = r24.footnote;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r7.textMuted;
            r25.color = r26;
            r24[1] = r25;
            r19.style = r24;
            r24 = "git.overview.truncated";
            r24 = Reflect.apply(r10, r1, [r24]);
            r19.children = r24;
            r2 = Reflect.apply(r23, r1, [r22, r19]);
          case 5748:
            r19 = r7.textMuted;
            r0 = 137;
            r4[r0] = r19;
            r19 = r20.code;
            r19 = r19.truncated;
            r0 = 138;
            r4[r0] = r19;
            r0 = 139;
            r4[r0] = r10;
            r0 = 140;
            r4[r0] = r2;
            r11 = r2;
          case 5795:
            r19 = r4[141];
            r2 = r7.textMuted;
            if (!(r19 === r2)) { block = 5814; continue; }
            r19 = r4[142];
            block = 5873; continue;
          case 5814:
            r2 = r3[12];
            r22 = r2.footnote;
            r2 = [];
            r2[0] = r22;
            r22 = {color: null};
            r23 = r7.textMuted;
            r22.color = r23;
            r2[1] = r22;
            r7 = r7.textMuted;
            r0 = 141;
            r4[r0] = r7;
            r0 = 142;
            r4[r0] = r2;
            r19 = r2;
          case 5873:
            r2 = r4[143];
            if (!(r2 === r21)) { block = 5936; continue; }
            r7 = r4[144];
            r2 = r20.code;
            r2 = r2.firstCommit;
            if (!(r7 === r2)) { block = 5936; continue; }
            r7 = r4[145];
            r2 = r20.code;
            r2 = r2.lastCommit;
            if (!(r7 === r2)) { block = 5936; continue; }
            r2 = r4[146];
            if (!(r2 === r10)) { block = 5936; continue; }
            r7 = r4[147];
            block = 6070; continue;
          case 5936:
            if (r21) { block = 5950; continue; }
            r2 = "git.overview.noHistory";
            r2 = Reflect.apply(r10, r1, [r2]);
            block = 6010; continue;
          case 5950:
            r22 = r20.code;
            r22 = r22.firstCommit;
            if (r22) { block = 5968; continue; }
            r22 = "—";
          case 5968:
            r23 = {first: null, last: null};
            r23.first = r22;
            r22 = r20.code;
            r22 = r22.lastCommit;
            if (r22) { block = 5996; continue; }
            r22 = "—";
          case 5996:
            r23.last = r22;
            r22 = "git.overview.history";
            r2 = Reflect.apply(r10, r1, [r22, r23]);
          case 6010:
            r0 = 143;
            r4[r0] = r21;
            r21 = r20.code;
            r21 = r21.firstCommit;
            r0 = 144;
            r4[r0] = r21;
            r20 = r20.code;
            r20 = r20.lastCommit;
            r0 = 145;
            r4[r0] = r20;
            r0 = 146;
            r4[r0] = r10;
            r0 = 147;
            r4[r0] = r2;
            r7 = r2;
          case 6070:
            r2 = r4[148];
            if (!(r2 === r19)) { block = 6092; continue; }
            r2 = r4[149];
            if (!(r2 === r7)) { block = 6092; continue; }
            r10 = r4[150];
            block = 6154; continue;
          case 6092:
            r2 = r3[5];
            r21 = r2.jsx;
            r2 = r3[4];
            r20 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r19;
            r2.children = r7;
            r2 = Reflect.apply(r21, r1, [r20, r2]);
            r0 = 148;
            r4[r0] = r19;
            r0 = 149;
            r4[r0] = r7;
            r0 = 150;
            r4[r0] = r2;
            r10 = r2;
          case 6154:
            r2 = r4[151];
            if (!(r2 === r18)) { block = 6243; continue; }
            r2 = r4[152];
            if (!(r2 === r17)) { block = 6243; continue; }
            r2 = r4[153];
            if (!(r2 === r16)) { block = 6243; continue; }
            r2 = r4[154];
            if (!(r2 === r15)) { block = 6243; continue; }
            r2 = r4[155];
            if (!(r2 === r14)) { block = 6243; continue; }
            r2 = r4[156];
            if (!(r2 === r13)) { block = 6243; continue; }
            r2 = r4[157];
            if (!(r2 === r12)) { block = 6243; continue; }
            r2 = r4[158];
            if (!(r2 === r11)) { block = 6243; continue; }
            r2 = r4[159];
            if (!(r2 === r10)) { block = 6243; continue; }
            r2 = r4[160];
            if (!(r2 === r9)) { block = 6243; continue; }
            r7 = r4[161];
            block = 6414; continue;
          case 6243:
            r2 = r3[5];
            r20 = r2.jsxs;
            r2 = r3[3];
            r19 = r2.View;
            r2 = {style: null, children: null};
            r21 = r3[12];
            r21 = r21.body;
            r2.style = r21;
            r21 = [];
            r21[0] = r9;
            r21[1] = r18;
            r21[2] = r17;
            r21[3] = r16;
            r21[4] = r15;
            r21[5] = r14;
            r21[6] = r13;
            r21[7] = r12;
            r21[8] = r11;
            r21[9] = r10;
            r2.children = r21;
            r2 = Reflect.apply(r20, r1, [r19, r2]);
            r0 = 151;
            r4[r0] = r18;
            r0 = 152;
            r4[r0] = r17;
            r0 = 153;
            r4[r0] = r16;
            r0 = 154;
            r4[r0] = r15;
            r0 = 155;
            r4[r0] = r14;
            r0 = 156;
            r4[r0] = r13;
            r0 = 157;
            r4[r0] = r12;
            r0 = 158;
            r4[r0] = r11;
            r0 = 159;
            r4[r0] = r10;
            r0 = 160;
            r4[r0] = r9;
            r0 = 161;
            r4[r0] = r2;
            r7 = r2;
          case 6414:
            r2 = r4[162];
            if (!(r2 === r8)) { block = 6452; continue; }
            r2 = r4[163];
            if (!(r2 === r7)) { block = 6452; continue; }
            r2 = r4[164];
            if (!(r2 === r6)) { block = 6452; continue; }
            r2 = r4[165];
            if (!(r2 === r5)) { block = 6452; continue; }
            r2 = r4[166];
            block = 6531; continue;
          case 6452:
            r3 = r3[5];
            r9 = r3.jsxs;
            r3 = {style: null, children: null};
            r3.style = r6;
            r10 = [];
            r10[0] = r5;
            r10[1] = r7;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 162;
            r4[r0] = r8;
            r0 = 163;
            r4[r0] = r7;
            r0 = 164;
            r4[r0] = r6;
            r0 = 165;
            r4[r0] = r5;
            r0 = 166;
            r4[r0] = r3;
            r2 = r3;
          case 6531:
            return r2;
        }
      }
    }, env);
  }

  // F16513 · _temp
  function make16513(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F16514 · LanguageBar
  function make16514(env) {
    return H.capture(function LanguageBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = H.scope(env);
            r4 = arg1;
            r6 = r9[0];
            r5 = r9[1];
            r5 = r5[5];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r1 = 11;
            r5 = Reflect.apply(r5, r2, [r1]);
            r10 = r4.languages;
            r8 = r4.palette;
            r3[0] = r8;
            r6 = r4.fallbackColor;
            r7 = r10.reduce;
            r4 = r9[8];
            r1 = 0;
            r4 = Reflect.apply(r7, r10, [r4, r1]);
            r3[1] = r4;
            r7 = r10.length;
            if (!r7) { block = 306; continue; }
            if (r4 <= r1) { block = 306; continue; }
            r7 = r5[2];
            if (!(r7 === r10)) { block = 133; continue; }
            r7 = r5[3];
            if (!(r7 === r8)) { block = 133; continue; }
            r7 = r5[4];
            if (!(r7 === r4)) { block = 133; continue; }
            r7 = r5[5];
            block = 225; continue;
          case 133:
            r11 = r5[6];
            if (!(r11 === r8)) { block = 155; continue; }
            r11 = r5[7];
            if (!(r11 === r4)) { block = 155; continue; }
            r11 = r5[8];
            block = 184; continue;
          case 155:
            r3 = make27055(r3);
            r0 = 6;
            r5[r0] = r8;
            r0 = 7;
            r5[r0] = r4;
            r0 = 8;
            r5[r0] = r3;
            r11 = r3;
          case 184:
            r3 = r10.map;
            r3 = Reflect.apply(r3, r10, [r11]);
            r0 = 2;
            r5[r0] = r10;
            r0 = 3;
            r5[r0] = r8;
            r0 = 4;
            r5[r0] = r4;
            r0 = 5;
            r5[r0] = r3;
            r7 = r3;
          case 225:
            r3 = r5[9];
            if (!(r3 === r7)) { block = 239; continue; }
            r3 = r5[10];
            block = 304; continue;
          case 239:
            r4 = r9[5];
            r10 = r4.jsx;
            r4 = r9[3];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r11 = r9[12];
            r11 = r11.languageBar;
            r4.style = r11;
            r4.children = r7;
            r4 = Reflect.apply(r10, r2, [r8, r4]);
            r0 = 9;
            r5[r0] = r7;
            r0 = 10;
            r5[r0] = r4;
            r3 = r4;
          case 304:
            return r3;
          case 306:
            r3 = r5[0];
            if (!(r3 === r6)) { block = 320; continue; }
            r3 = r5[1];
            block = 400; continue;
          case 320:
            r4 = r9[5];
            r8 = r4.jsx;
            r4 = r9[3];
            r7 = r4.View;
            r4 = {style: null};
            r9 = r9[12];
            r10 = r9.languageBar;
            r9 = [];
            r9[0] = r10;
            r10 = {backgroundColor: null};
            r10.backgroundColor = r6;
            r9[1] = r10;
            r4.style = r9;
            r4 = Reflect.apply(r8, r2, [r7, r4]);
            r5[r1] = r6;
            r1 = 1;
            r5[r1] = r4;
            r3 = r4;
          case 400:
            return r3;
        }
      }
    }, env);
  }

  // F16515 · _temp2
  function make16515(env) {
    return H.capture(function _temp2(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_percent = arg2.percent;
      const value = Reflect.apply(get_max, global_Math, [get_percent, 0]);
      return arg1 + value;
    }, env);
  }

  // F16516 · ActivityBars
  function make16516(env) {
    return H.capture(function ActivityBars(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = H.scope(env);
            r4 = arg1;
            r6 = r9[0];
            r5 = r9[1];
            r5 = r5[5];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r0 = 11;
            r5 = Reflect.apply(r5, r2, [r0]);
            r8 = r4.counts;
            r10 = r4.color;
            r3[0] = r10;
            r4 = r4.mutedColor;
            r3[1] = r4;
            r6 = globalThis;
            r11 = H.globalValue("Math");
            r7 = r11.max;
            r6 = [1];
            r0 = 1;
            r14 = r6;
            r13 = r8;
            r12 = r0;
            r1 = H.append(r14, r13, r12);
            r14 = r7;
            r13 = r6;
            r12 = r11;
            r7 = Reflect.apply(r14, r12, r13);
            r3[2] = r7;
            r6 = r5[0];
            if (!(r6 === r10)) { block = 160; continue; }
            r6 = r5[1];
            if (!(r6 === r8)) { block = 160; continue; }
            r6 = r5[2];
            if (!(r6 === r7)) { block = 160; continue; }
            r6 = r5[3];
            if (!(r6 === r4)) { block = 160; continue; }
            r6 = r5[4];
            block = 270; continue;
          case 160:
            r11 = r5[5];
            if (!(r11 === r10)) { block = 190; continue; }
            r11 = r5[6];
            if (!(r11 === r7)) { block = 190; continue; }
            r11 = r5[7];
            if (!(r11 === r4)) { block = 190; continue; }
            r11 = r5[8];
            block = 226; continue;
          case 190:
            r3 = make27056(r3);
            r1 = 5;
            r5[r1] = r10;
            r1 = 6;
            r5[r1] = r7;
            r1 = 7;
            r5[r1] = r4;
            r1 = 8;
            r5[r1] = r3;
            r11 = r3;
          case 226:
            r3 = r8.map;
            r3 = Reflect.apply(r3, r8, [r11]);
            r1 = 0;
            r5[r1] = r10;
            r5[r0] = r8;
            r0 = 2;
            r5[r0] = r7;
            r0 = 3;
            r5[r0] = r4;
            r0 = 4;
            r5[r0] = r3;
            r6 = r3;
          case 270:
            r3 = r5[9];
            if (!(r3 === r6)) { block = 284; continue; }
            r3 = r5[10];
            block = 349; continue;
          case 284:
            r4 = r9[5];
            r8 = r4.jsx;
            r4 = r9[3];
            r7 = r4.View;
            r4 = {style: null, children: null};
            r9 = r9[12];
            r9 = r9.activityBars;
            r4.style = r9;
            r4.children = r6;
            r4 = Reflect.apply(r8, r2, [r7, r4]);
            r0 = 9;
            r5[r0] = r6;
            r0 = 10;
            r5[r0] = r4;
            r3 = r4;
          case 349:
            return r3;
        }
      }
    }, env);
  }

  // F16517 · StatCell
  function make16517(env) {
    return H.capture(function StatCell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = arg1;
            r5 = r9[0];
            r2 = r9[1];
            r4 = r2[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r3.label;
            r3 = r3.value;
            r2 = r2[6];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r2 = r4[0];
            if (!(r2 === r3)) { block = 85; continue; }
            r6 = r4[1];
            block = 130; continue;
          case 85:
            r2 = r9[5];
            r10 = r2.jsx;
            r8 = r9[11];
            r2 = {value: null};
            r2.value = r3;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 0;
            r4[r0] = r3;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 130:
            r3 = r4[2];
            r2 = r5.textMuted;
            if (!(r3 === r2)) { block = 149; continue; }
            r3 = r4[3];
            block = 208; continue;
          case 149:
            r2 = r9[12];
            r8 = r2.caption;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r10 = r5.textMuted;
            r8.color = r10;
            r2[1] = r8;
            r5 = r5.textMuted;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r3 = r2;
          case 208:
            r2 = r4[4];
            if (!(r2 === r7)) { block = 230; continue; }
            r2 = r4[5];
            if (!(r2 === r3)) { block = 230; continue; }
            r5 = r4[6];
            block = 296; continue;
          case 230:
            r2 = r9[5];
            r10 = r2.jsx;
            r2 = r9[4];
            r8 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r3;
            r2.children = r7;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r3;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 296:
            r2 = r4[7];
            if (!(r2 === r6)) { block = 318; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 318; continue; }
            r2 = r4[9];
            block = 402; continue;
          case 318:
            r3 = r9[5];
            r8 = r3.jsxs;
            r3 = r9[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[12];
            r9 = r9.statCell;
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
          case 402:
            return r2;
        }
      }
    }, env);
  }

  // F16518 · StatValue
  function make16518(env) {
    return H.capture(function StatValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r5 = env;
      r6 = H.scope(env);
      r4 = arg1;
      r13 = r4.value;
      r6[0] = r13;
      r1 = void 0;
      r6[1] = r1;
      r6[2] = r1;
      r6[3] = r1;
      r12 = r5[0];
      r11 = r5[1];
      r4 = r11[6];
      r4 = Reflect.apply(r12, r1, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r1, []);
      r20 = r4.colors;
      r9 = r5[4];
      r7 = r9.useAppTypography;
      r8 = r5[12];
      r4 = r8.statValue;
      r14 = Reflect.apply(r7, r1, [r4]);
      r7 = r5[2];
      r15 = r7.useRef;
      r4 = r5[3];
      r10 = r4.Animated;
      r10 = r10.Value;
      r16 = void 0;
      r23 = 0;
      r24 = r16;
      r10 = Reflect.construct(r10, [r23]);
      r10 = H.isObject(r10) ? r10 : r16;
      r10 = Reflect.apply(r15, r1, [r10]);
      r18 = r10.current;
      r6[1] = r18;
      r10 = r7.useRef;
      r10 = Reflect.apply(r10, r1, [r13]);
      r6[2] = r10;
      r10 = r7.useState;
      r2 = false;
      r10 = Reflect.apply(r10, r1, [r2]);
      r17 = r10;
      r15 = H.begin(r17);
      r10 = r17;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r10 = r15;
      r2 = r10 === r1;
      r10 = void 0;
      if (!(r2)) {
        r10 = r16;
      }
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r19 = r15;
        r3 = r19 === r1;
        r16 = void 0;
        r2 = r3;
        if (!(r3)) {
          r16 = r17;
          r2 = r3;
        }
      }
      r6[3] = r16;
      if (!(r2)) {
        H.close(r15, false);
      }
      r15 = r7.useEffect;
      r7 = [];
      r7[0] = r13;
      r7[1] = r18;
      r6 = make27057(r6);
      r6 = Reflect.apply(r15, r1, [r6, r7]);
      r7 = r5[5];
      r6 = r7.jsx;
      r4 = r4.Animated;
      r5 = r4.Text;
      r4 = {style: null, numberOfLines: 1, children: null};
      r9 = r9.withAppTypography;
      r15 = r8.statValue;
      r8 = [];
      r8[0] = r15;
      r15 = {color: null};
      r17 = r18.interpolate;
      r16 = {inputRange: null, outputRange: null};
      r19 = [0, 1];
      r16.inputRange = r19;
      r21 = r20.text;
      r19 = [];
      r19[0] = r21;
      r20 = r20.accent;
      r19[1] = r20;
      r16.outputRange = r19;
      r16 = Reflect.apply(r17, r18, [r16]);
      r15.color = r16;
      r8[1] = r15;
      r8 = Reflect.apply(r9, r1, [r8, r14]);
      r4.style = r8;
      r9 = r7.jsx;
      r7 = r11[10];
      r7 = Reflect.apply(r12, r1, [r7]);
      r8 = r7.CountUpText;
      r7 = {value: null, format: null, animateOnMount: null};
      r7.value = r13;
      r11 = r11[9];
      r11 = Reflect.apply(r12, r1, [r11]);
      r11 = r11.formatCount;
      r7.format = r11;
      r7.animateOnMount = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F27053 · onPress
  function make27053(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[3];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      const value2 = env[2];
      const value3 = Reflect.apply(get_openURL, get_Linking, [value2]);
      const get_catch = value3.catch;
      const value4 = get_p[6];
      Reflect.apply(get_catch, value3, [value4]);
      return void 0;
    }, env);
  }

  // F27054
  function make27054(env) {
    return H.capture(function fn27054(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[12];
      const get_legendItem = value4.legendItem;
      value3.style = get_legendItem;
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value5 = {style: null};
      const get_legendDot = value4.legendDot;
      const value6 = [];
      value6[0] = get_legendDot;
      const value7 = {backgroundColor: null};
      const value8 = env[1];
      const get_length = value8.length;
      const value9 = arg2 % get_length;
      const value10 = value8[value9];
      value7.backgroundColor = value10;
      value6[1] = value7;
      value5.style = value6;
      const value11 = get_jsx(get_View2, value5);
      const value12 = [];
      value12[0] = value11;
      const get_jsx2 = value.jsx;
      const value13 = get_p[4];
      const get_default = value13.default;
      const value14 = {style: null, numberOfLines: 1, children: null};
      const get_legendName = value4.legendName;
      const value15 = [];
      value15[0] = get_legendName;
      const value16 = {color: null};
      const value17 = env[0];
      const get_text = value17.text;
      value16.color = get_text;
      value15[1] = value16;
      value14.style = value15;
      const get_name = arg1.name;
      value14.children = get_name;
      const value18 = get_jsx2(get_default, value14);
      value12[1] = value18;
      const get_jsx3 = value.jsx;
      const get_default2 = value13.default;
      const value19 = {style: null, children: null};
      const get_legendPercent = value4.legendPercent;
      const value20 = [];
      value20[0] = get_legendPercent;
      const value21 = {color: null};
      const get_textMuted = value17.textMuted;
      value21.color = get_textMuted;
      value20[1] = value21;
      value19.style = value20;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_percent = arg1.percent;
      const value22 = Reflect.apply(get_round, global_Math, [get_percent]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value23 = Reflect.apply(get_concat, "", [value22, "%"]);
      value19.children = value23;
      const value24 = get_jsx3(get_default2, value19);
      value12[2] = value24;
      value3.children = value12;
      const get_name2 = arg1.name;
      return get_jsxs(get_View, value3, get_name2);
    }, env);
  }

  // F27055 · _t4
  function make27055(env) {
    return H.capture(function _t4(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = {flex: null, backgroundColor: null};
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_percent = arg1.percent;
      const value5 = Reflect.apply(get_max, global_Math, [get_percent, 1]);
      const value6 = env[1];
      const value7 = value5 / value6;
      value4.flex = value7;
      const value8 = env[0];
      const get_length = value8.length;
      const value9 = arg2 % get_length;
      const value10 = value8[value9];
      value4.backgroundColor = value10;
      value3.style = value4;
      const get_name = arg1.name;
      return get_jsx(get_View, value3, get_name);
    }, env);
  }

  // F27056 · _t5
  function make27056(env) {
    return H.capture(function _t5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = arg1;
      r7 = {flex: 1, height: null, borderRadius: 2, backgroundColor: null, opacity: null};
      r4 = r5[2];
      r4 = r3 / r4;
      r0 = 20;
      r1 = r4 * r0;
      r0 = 4;
      r0 = r0 + r1;
      r7.height = r0;
      r0 = 0;
      if (!(r3 > r0)) {
        r4 = r5[1];
      } else {
        r4 = r5[0];
      }
      r7.backgroundColor = r4;
      r2 = r3 > r0;
      r0 = 1;
      if (r2) {
        r0 = 0.75;
      }
      r6 = arg2;
      r7.opacity = r0;
      r3 = env.p;
      r4 = r3[5];
      r5 = r4.jsx;
      r3 = r3[3];
      r4 = r3.View;
      r3 = {style: null};
      r3.style = r7;
      r2 = void 0;
      r3 = Reflect.apply(r5, r2, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F27057
  function make27057(env) {
    return H.capture(function fn27057() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r5 = r3[2];
      r6 = r5.current;
      r4 = r3[0];
      if (!(r6 === r4)) {
        r5.current = r4;
        r4 = r3[3];
        r2 = true;
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r2]);
        r6 = r3[1];
        r3 = r6.setValue;
        r0 = 1;
        r3 = Reflect.apply(r3, r6, [r0]);
        r3 = env.p;
        r3 = r3[3];
        r5 = r3.Animated;
        r4 = r5.timing;
        r3 = {toValue: 0, duration: 900, useNativeDriver: false};
        r4 = Reflect.apply(r4, r5, [r6, r3]);
        r3 = r4.start;
        r3 = Reflect.apply(r3, r4, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2383(void 0);
};
