// Metro 2379 · GitDiffPane
module.exports = function(H) {
  // F2380
  function make2380(env) {
    return H.capture(function module2379(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make16507(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitDiffPane = make16506(scope);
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
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {renameRow: null, renameLabel: null, renameValue: null, root: null, nav: null, navArrow: null, navCount: null};
      const value10 = {flexDirection: "row", alignItems: "flex-start", gap: 8, paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value10.borderBottomWidth = get_hairlineWidth;
      value9.renameRow = value10;
      const value11 = {fontSize: 11, lineHeight: 16, fontWeight: "600"};
      value9.renameLabel = value11;
      const value12 = {flex: 1, minWidth: 0, fontSize: 11.5, lineHeight: 16};
      value9.renameValue = value12;
      const value13 = {flex: 1};
      value9.root = value13;
      const value14 = {flexDirection: "row", alignItems: "center", gap: 6};
      value9.nav = value14;
      const value15 = {fontSize: 20, lineHeight: 22, paddingHorizontal: 4};
      value9.navArrow = value15;
      const value16 = {fontSize: 11, lineHeight: 15, minWidth: 30, textAlign: "center"};
      value9.navCount = value16;
      const value17 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[6] = value17;
      return void 0;
    }, env);
  }

  // F16506 · GitDiffPane
  function make16506(env) {
    return H.capture(function GitDiffPane(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r18 = H.scope(null);
            r5 = arg1;
            r16 = r14[0];
            r15 = r14[1];
            r4 = r15[5];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 83;
            r6 = Reflect.apply(r4, r1, [r0]);
            r13 = r5.file;
            r4 = r5.position;
            r21 = r5.onPrevious;
            r22 = r5.onNext;
            r9 = r5.onBack;
            r5 = r15[6];
            r5 = Reflect.apply(r16, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r7 = r5.colors;
            r5 = r15[7];
            r5 = Reflect.apply(r16, r1, [r5]);
            r5 = r5.useT;
            r5 = Reflect.apply(r5, r1, []);
            r18[0] = r5;
            r10 = r6[0];
            r8 = r13.status;
            if (!(r10 === r8)) { block = 145; continue; }
            r8 = r6[1];
            if (!(r8 === r5)) { block = 145; continue; }
            r19 = r6[2];
            block = 199; continue;
          case 145:
            r8 = r15[8];
            r8 = Reflect.apply(r16, r1, [r8]);
            r10 = r8.gitStatusLabel;
            r8 = r13.status;
            r8 = Reflect.apply(r10, r1, [r8, r5]);
            r10 = r13.status;
            r0 = 0;
            r6[r0] = r10;
            r0 = 1;
            r6[r0] = r5;
            r0 = 2;
            r6[r0] = r8;
            r19 = r8;
          case 199:
            r17 = r13.additions;
            r12 = r13.deletions;
            r23 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r11 = r8.concat;
            r10 = " −";
            r8 = "+";
            r17 = Reflect.apply(r11, r8, [r17, r10, r12]);
            r10 = r6[3];
            r8 = r13.oldPath;
            if (!(r10 === r8)) { block = 284; continue; }
            r10 = r6[4];
            r8 = r13.path;
            if (!(r10 === r8)) { block = 284; continue; }
            r8 = r6[5];
            if (!(r8 === r5)) { block = 284; continue; }
            r12 = r6[6];
            block = 374; continue;
          case 284:
            r10 = r13.oldPath;
            r8 = "";
            if (!r10) { block = 332; continue; }
            r11 = {from: null, to: null};
            r10 = r13.oldPath;
            r11.from = r10;
            r10 = r13.path;
            r11.to = r10;
            r10 = "git.diff.renamedFromTo";
            r8 = Reflect.apply(r5, r1, [r10, r11]);
          case 332:
            r10 = r13.oldPath;
            r0 = 3;
            r6[r0] = r10;
            r10 = r13.path;
            r0 = 4;
            r6[r0] = r10;
            r0 = 5;
            r6[r0] = r5;
            r0 = 6;
            r6[r0] = r8;
            r12 = r8;
          case 374:
            r10 = r6[7];
            r8 = r13.binary;
            if (!(r10 === r8)) { block = 402; continue; }
            r8 = r6[8];
            if (!(r8 === r5)) { block = 402; continue; }
            r10 = r6[9];
            block = 454; continue;
          case 402:
            r11 = r13.binary;
            r8 = "";
            if (!r11) { block = 424; continue; }
            r11 = "git.diff.binary";
            r8 = Reflect.apply(r5, r1, [r11]);
          case 424:
            r11 = r13.binary;
            r0 = 7;
            r6[r0] = r11;
            r0 = 8;
            r6[r0] = r5;
            r0 = 9;
            r6[r0] = r8;
            r10 = r8;
          case 454:
            r8 = r6[10];
            if (!(r8 === r19)) { block = 492; continue; }
            r8 = r6[11];
            if (!(r8 === r17)) { block = 492; continue; }
            r8 = r6[12];
            if (!(r8 === r12)) { block = 492; continue; }
            r8 = r6[13];
            if (!(r8 === r10)) { block = 492; continue; }
            r11 = r6[14];
            block = 566; continue;
          case 492:
            r24 = [];
            r24[0] = r19;
            r24[1] = r17;
            r24[2] = r12;
            r24[3] = r10;
            r20 = r24.filter;
            r8 = H.globalValue("Boolean");
            r8 = Reflect.apply(r20, r24, [r8]);
            r0 = 10;
            r6[r0] = r19;
            r0 = 11;
            r6[r0] = r17;
            r0 = 12;
            r6[r0] = r12;
            r0 = 13;
            r6[r0] = r10;
            r0 = 14;
            r6[r0] = r8;
            r11 = r8;
          case 566:
            r10 = r11.join;
            r8 = " · ";
            r8 = Reflect.apply(r10, r11, [r8]);
            r11 = r6[15];
            r10 = r13.hunks;
            if (!(r11 === r10)) { block = 600; continue; }
            r12 = r6[16];
            block = 643; continue;
          case 600:
            r17 = r13.hunks;
            r11 = r17.some;
            r10 = r14[5];
            r10 = Reflect.apply(r11, r17, [r10]);
            r11 = r13.hunks;
            r0 = 15;
            r6[r0] = r11;
            r0 = 16;
            r6[r0] = r10;
            r12 = r10;
          case 643:
            r2 = !r21;
            r10 = r6[17];
            if (!(r10 === r5)) { block = 660; continue; }
            r11 = r6[18];
            block = 686; continue;
          case 660:
            r10 = "git.a11y.prevFile";
            r10 = Reflect.apply(r5, r1, [r10]);
            r0 = 17;
            r6[r0] = r5;
            r0 = 18;
            r6[r0] = r10;
            r11 = r10;
          case 686:
            r3 = !r21;
            r10 = r6[19];
            if (!(r10 === r3)) { block = 703; continue; }
            r20 = r6[20];
            block = 730; continue;
          case 703:
            r10 = {disabled: null};
            r10.disabled = r3;
            r0 = 19;
            r6[r0] = r3;
            r0 = 20;
            r6[r0] = r10;
            r20 = r10;
          case 730:
            if (r21) { block = 740; continue; }
            r19 = r7.textMuted;
            block = 745; continue;
          case 740:
            r19 = r7.accent;
          case 745:
            r10 = r6[21];
            if (!(r10 === r19)) { block = 759; continue; }
            r17 = r6[22];
            block = 846; continue;
          case 759:
            r10 = r14[4];
            r25 = r10.jsx;
            r10 = r14[3];
            r24 = r10.default;
            r10 = {style: null, children: "‹"};
            r26 = r14[6];
            r27 = r26.navArrow;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r27.color = r19;
            r26[1] = r27;
            r10.style = r26;
            r10 = Reflect.apply(r25, r1, [r24, r10]);
            r0 = 21;
            r6[r0] = r19;
            r0 = 22;
            r6[r0] = r10;
            r17 = r10;
          case 846:
            r10 = r6[23];
            if (!(r10 === r21)) { block = 892; continue; }
            r10 = r6[24];
            if (!(r10 === r20)) { block = 892; continue; }
            r10 = r6[25];
            if (!(r10 === r17)) { block = 892; continue; }
            r10 = r6[26];
            if (!(r10 === r2)) { block = 892; continue; }
            r10 = r6[27];
            if (!(r10 === r11)) { block = 892; continue; }
            r19 = r6[28];
            block = 991; continue;
          case 892:
            r10 = r14[4];
            r25 = r10.jsx;
            r10 = r14[2];
            r24 = r10.Pressable;
            r10 = {disabled: null, onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
            r10.disabled = r2;
            r10.onPress = r21;
            r10.accessibilityLabel = r11;
            r10.accessibilityState = r20;
            r10.children = r17;
            r10 = Reflect.apply(r25, r1, [r24, r10]);
            r0 = 23;
            r6[r0] = r21;
            r0 = 24;
            r6[r0] = r20;
            r0 = 25;
            r6[r0] = r17;
            r0 = 26;
            r6[r0] = r2;
            r0 = 27;
            r6[r0] = r11;
            r0 = 28;
            r6[r0] = r10;
            r19 = r10;
          case 991:
            r11 = r6[29];
            r10 = r7.textMuted;
            if (!(r11 === r10)) { block = 1010; continue; }
            r11 = r6[30];
            block = 1069; continue;
          case 1010:
            r10 = r14[6];
            r17 = r10.navCount;
            r10 = [];
            r10[0] = r17;
            r17 = {color: null};
            r20 = r7.textMuted;
            r17.color = r20;
            r10[1] = r17;
            r17 = r7.textMuted;
            r0 = 29;
            r6[r0] = r17;
            r0 = 30;
            r6[r0] = r10;
            r11 = r10;
          case 1069:
            r10 = r4.index;
            r0 = 1;
            r20 = r10 + r0;
            r17 = r4.total;
            r4 = H.globalValue("HermesInternal");
            r10 = r4.concat;
            r4 = "/";
            r27 = "";
            r10 = Reflect.apply(r10, r27, [r20, r4, r17]);
            r4 = r6[31];
            if (!(r4 === r11)) { block = 1134; continue; }
            r4 = r6[32];
            if (!(r4 === r10)) { block = 1134; continue; }
            r17 = r6[33];
            block = 1196; continue;
          case 1134:
            r4 = r14[4];
            r21 = r4.jsx;
            r4 = r14[3];
            r20 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r11;
            r4.children = r10;
            r4 = Reflect.apply(r21, r1, [r20, r4]);
            r0 = 31;
            r6[r0] = r11;
            r0 = 32;
            r6[r0] = r10;
            r0 = 33;
            r6[r0] = r4;
            r17 = r4;
          case 1196:
            r2 = !r22;
            r4 = r6[34];
            if (!(r4 === r5)) { block = 1213; continue; }
            r21 = r6[35];
            block = 1239; continue;
          case 1213:
            r4 = "git.a11y.nextFile";
            r4 = Reflect.apply(r5, r1, [r4]);
            r0 = 34;
            r6[r0] = r5;
            r0 = 35;
            r6[r0] = r4;
            r21 = r4;
          case 1239:
            r3 = !r22;
            r4 = r6[36];
            if (!(r4 === r3)) { block = 1256; continue; }
            r20 = r6[37];
            block = 1283; continue;
          case 1256:
            r4 = {disabled: null};
            r4.disabled = r3;
            r0 = 36;
            r6[r0] = r3;
            r0 = 37;
            r6[r0] = r4;
            r20 = r4;
          case 1283:
            if (r22) { block = 1293; continue; }
            r11 = r7.textMuted;
            block = 1298; continue;
          case 1293:
            r11 = r7.accent;
          case 1298:
            r4 = r6[38];
            if (!(r4 === r11)) { block = 1312; continue; }
            r10 = r6[39];
            block = 1399; continue;
          case 1312:
            r4 = r14[4];
            r25 = r4.jsx;
            r4 = r14[3];
            r24 = r4.default;
            r4 = {style: null, children: "›"};
            r26 = r14[6];
            r28 = r26.navArrow;
            r26 = [];
            r26[0] = r28;
            r28 = {color: null};
            r28.color = r11;
            r26[1] = r28;
            r4.style = r26;
            r4 = Reflect.apply(r25, r1, [r24, r4]);
            r0 = 38;
            r6[r0] = r11;
            r0 = 39;
            r6[r0] = r4;
            r10 = r4;
          case 1399:
            r4 = r6[40];
            if (!(r4 === r22)) { block = 1445; continue; }
            r4 = r6[41];
            if (!(r4 === r2)) { block = 1445; continue; }
            r4 = r6[42];
            if (!(r4 === r21)) { block = 1445; continue; }
            r4 = r6[43];
            if (!(r4 === r20)) { block = 1445; continue; }
            r4 = r6[44];
            if (!(r4 === r10)) { block = 1445; continue; }
            r11 = r6[45];
            block = 1544; continue;
          case 1445:
            r4 = r14[4];
            r25 = r4.jsx;
            r4 = r14[2];
            r24 = r4.Pressable;
            r4 = {disabled: null, onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
            r4.disabled = r2;
            r4.onPress = r22;
            r4.accessibilityLabel = r21;
            r4.accessibilityState = r20;
            r4.children = r10;
            r4 = Reflect.apply(r25, r1, [r24, r4]);
            r0 = 40;
            r6[r0] = r22;
            r0 = 41;
            r6[r0] = r2;
            r0 = 42;
            r6[r0] = r21;
            r0 = 43;
            r6[r0] = r20;
            r0 = 44;
            r6[r0] = r10;
            r0 = 45;
            r6[r0] = r4;
            r11 = r4;
          case 1544:
            r4 = r6[46];
            if (!(r4 === r19)) { block = 1574; continue; }
            r4 = r6[47];
            if (!(r4 === r17)) { block = 1574; continue; }
            r4 = r6[48];
            if (!(r4 === r11)) { block = 1574; continue; }
            r10 = r6[49];
            block = 1669; continue;
          case 1574:
            r4 = r14[4];
            r21 = r4.jsxs;
            r4 = r14[2];
            r20 = r4.View;
            r4 = {style: null, children: null};
            r22 = r14[6];
            r22 = r22.nav;
            r4.style = r22;
            r22 = [];
            r22[0] = r19;
            r22[1] = r17;
            r22[2] = r11;
            r4.children = r22;
            r4 = Reflect.apply(r21, r1, [r20, r4]);
            r0 = 46;
            r6[r0] = r19;
            r0 = 47;
            r6[r0] = r17;
            r0 = 48;
            r6[r0] = r11;
            r0 = 49;
            r6[r0] = r4;
            r10 = r4;
          case 1669:
            r11 = r6[50];
            r4 = r13.path;
            if (!(r11 === r4)) { block = 1712; continue; }
            r4 = r6[51];
            if (!(r4 === r10)) { block = 1712; continue; }
            r4 = r6[52];
            if (!(r4 === r9)) { block = 1712; continue; }
            r4 = r6[53];
            if (!(r4 === r8)) { block = 1712; continue; }
            r11 = r6[54];
            block = 1816; continue;
          case 1712:
            r4 = r14[4];
            r19 = r4.jsx;
            r4 = r15[8];
            r4 = Reflect.apply(r16, r1, [r4]);
            r17 = r4.GitSubHeader;
            r4 = {title: null, subtitle: null, onBack: null, action: null};
            r20 = r13.path;
            r4.title = r20;
            r4.subtitle = r8;
            r4.onBack = r9;
            r4.action = r10;
            r4 = Reflect.apply(r19, r1, [r17, r4]);
            r17 = r13.path;
            r0 = 50;
            r6[r0] = r17;
            r0 = 51;
            r6[r0] = r10;
            r0 = 52;
            r6[r0] = r9;
            r0 = 53;
            r6[r0] = r8;
            r0 = 54;
            r6[r0] = r4;
            r11 = r4;
          case 1816:
            r8 = r6[55];
            r4 = r7.border;
            if (!(r8 === r4)) { block = 1913; continue; }
            r8 = r6[56];
            r4 = r7.innerBlockBg;
            if (!(r8 === r4)) { block = 1913; continue; }
            r8 = r6[57];
            r4 = r7.textMuted;
            if (!(r8 === r4)) { block = 1913; continue; }
            r8 = r6[58];
            r4 = r7.textSecondary;
            if (!(r8 === r4)) { block = 1913; continue; }
            r8 = r6[59];
            r4 = r13.oldPath;
            if (!(r8 === r4)) { block = 1913; continue; }
            r8 = r6[60];
            r4 = r13.path;
            if (!(r8 === r4)) { block = 1913; continue; }
            r4 = r6[61];
            if (!(r4 === r5)) { block = 1913; continue; }
            r10 = r6[62];
            block = 2293; continue;
          case 1913:
            r8 = r13.oldPath;
            r4 = null;
            if (!r8) { block = 2202; continue; }
            r21 = r14[4];
            r17 = r21.jsxs;
            r8 = r14[2];
            r9 = r8.View;
            r8 = {style: null, children: null};
            r24 = r14[6];
            r20 = r24.renameRow;
            r19 = [];
            r19[0] = r20;
            r20 = {backgroundColor: null, borderBottomColor: null};
            r22 = r7.innerBlockBg;
            r20.backgroundColor = r22;
            r22 = r7.border;
            r20.borderBottomColor = r22;
            r19[1] = r20;
            r8.style = r19;
            r25 = r21.jsx;
            r20 = r14[3];
            r22 = r20.default;
            r19 = {style: null, children: null};
            r28 = r24.renameLabel;
            r26 = [];
            r26[0] = r28;
            r28 = {color: null};
            r29 = r7.textMuted;
            r28.color = r29;
            r26[1] = r28;
            r19.style = r26;
            r26 = "git.diff.rename";
            r26 = Reflect.apply(r5, r1, [r26]);
            r19.children = r26;
            r22 = Reflect.apply(r25, r1, [r22, r19]);
            r19 = [];
            r19[0] = r22;
            r22 = r21.jsx;
            r21 = r20.default;
            r20 = {style: null, numberOfLines: 2, ellipsizeMode: "middle", children: null};
            r25 = r24.renameValue;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r7.textSecondary;
            r25.color = r26;
            r24[1] = r25;
            r20.style = r24;
            r26 = r13.oldPath;
            r25 = r13.path;
            r23 = H.globalValue("HermesInternal");
            r24 = r23.concat;
            r23 = " → ";
            r23 = Reflect.apply(r24, r27, [r26, r23, r25]);
            r20.children = r23;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r19[1] = r20;
            r8.children = r19;
            r4 = Reflect.apply(r17, r1, [r9, r8]);
          case 2202:
            r8 = r7.border;
            r0 = 55;
            r6[r0] = r8;
            r8 = r7.innerBlockBg;
            r0 = 56;
            r6[r0] = r8;
            r8 = r7.textMuted;
            r0 = 57;
            r6[r0] = r8;
            r7 = r7.textSecondary;
            r0 = 58;
            r6[r0] = r7;
            r7 = r13.oldPath;
            r0 = 59;
            r6[r0] = r7;
            r7 = r13.path;
            r0 = 60;
            r6[r0] = r7;
            r0 = 61;
            r6[r0] = r5;
            r0 = 62;
            r6[r0] = r4;
            r10 = r4;
          case 2293:
            r7 = r6[63];
            r4 = r13.binary;
            if (!(r7 === r4)) { block = 2321; continue; }
            r4 = r6[64];
            if (!(r4 === r5)) { block = 2321; continue; }
            r9 = r6[65];
            block = 2424; continue;
          case 2321:
            r7 = r13.binary;
            r4 = null;
            if (!r7) { block = 2394; continue; }
            r7 = r14[4];
            r17 = r7.jsx;
            r7 = r15[8];
            r7 = Reflect.apply(r16, r1, [r7]);
            r8 = r7.GitEmptyState;
            r7 = {title: null, hint: null};
            r19 = "git.diff.binaryTitle";
            r19 = Reflect.apply(r5, r1, [r19]);
            r7.title = r19;
            r19 = "git.diff.binaryHint";
            r19 = Reflect.apply(r5, r1, [r19]);
            r7.hint = r19;
            r4 = Reflect.apply(r17, r1, [r8, r7]);
          case 2394:
            r7 = r13.binary;
            r0 = 63;
            r6[r0] = r7;
            r0 = 64;
            r6[r0] = r5;
            r0 = 65;
            r6[r0] = r4;
            r9 = r4;
          case 2424:
            r7 = r6[66];
            r4 = r13.binary;
            if (!(r7 === r4)) { block = 2477; continue; }
            r7 = r6[67];
            r4 = r13.oldPath;
            if (!(r7 === r4)) { block = 2477; continue; }
            r4 = r6[68];
            if (!(r4 === r12)) { block = 2477; continue; }
            r4 = r6[69];
            if (!(r4 === r5)) { block = 2477; continue; }
            r8 = r6[70];
            block = 2645; continue;
          case 2477:
            r7 = r13.binary;
            r4 = null;
            if (r7) { block = 2595; continue; }
            r4 = null;
            if (r12) { block = 2595; continue; }
            r7 = r14[4];
            r19 = r7.jsx;
            r7 = r15[8];
            r7 = Reflect.apply(r16, r1, [r7]);
            r17 = r7.GitEmptyState;
            r7 = r13.oldPath;
            if (r7) { block = 2537; continue; }
            r7 = "git.diff.noChangeTitle";
            r20 = Reflect.apply(r5, r1, [r7]);
            block = 2546; continue;
          case 2537:
            r7 = "git.diff.renamedOnlyTitle";
            r20 = Reflect.apply(r5, r1, [r7]);
          case 2546:
            r7 = {title: null, hint: null};
            r7.title = r20;
            r20 = r13.oldPath;
            if (r20) { block = 2576; continue; }
            r20 = "git.diff.noChangeHint";
            r20 = Reflect.apply(r5, r1, [r20]);
            block = 2585; continue;
          case 2576:
            r21 = "git.diff.renamedOnlyHint";
            r20 = Reflect.apply(r5, r1, [r21]);
          case 2585:
            r7.hint = r20;
            r4 = Reflect.apply(r19, r1, [r17, r7]);
          case 2595:
            r7 = r13.binary;
            r0 = 66;
            r6[r0] = r7;
            r7 = r13.oldPath;
            r0 = 67;
            r6[r0] = r7;
            r0 = 68;
            r6[r0] = r12;
            r0 = 69;
            r6[r0] = r5;
            r0 = 70;
            r6[r0] = r4;
            r8 = r4;
          case 2645:
            r7 = r6[71];
            r4 = r13.binary;
            if (!(r7 === r4)) { block = 2711; continue; }
            r7 = r6[72];
            r4 = r13.hunks;
            if (!(r7 === r4)) { block = 2711; continue; }
            r7 = r6[73];
            r4 = r13.path;
            if (!(r7 === r4)) { block = 2711; continue; }
            r4 = r6[74];
            if (!(r4 === r12)) { block = 2711; continue; }
            r4 = r6[75];
            if (!(r4 === r5)) { block = 2711; continue; }
            r7 = r6[76];
            block = 2857; continue;
          case 2711:
            r17 = r13.binary;
            r4 = null;
            if (r17) { block = 2795; continue; }
            r4 = null;
            if (!r12) { block = 2795; continue; }
            r17 = r14[4];
            r17 = r17.jsx;
            r15 = r15[9];
            r15 = Reflect.apply(r16, r1, [r15]);
            r16 = r15.DiffScroller;
            r15 = {hunks: null, resetKey: null, truncatedLabel: null};
            r19 = r13.hunks;
            r15.hunks = r19;
            r19 = r13.path;
            r15.resetKey = r19;
            r18 = make27047(r18);
            r15.truncatedLabel = r18;
            r4 = Reflect.apply(r17, r1, [r16, r15]);
          case 2795:
            r15 = r13.binary;
            r0 = 71;
            r6[r0] = r15;
            r15 = r13.hunks;
            r0 = 72;
            r6[r0] = r15;
            r13 = r13.path;
            r0 = 73;
            r6[r0] = r13;
            r0 = 74;
            r6[r0] = r12;
            r0 = 75;
            r6[r0] = r5;
            r0 = 76;
            r6[r0] = r4;
            r7 = r4;
          case 2857:
            r4 = r6[77];
            if (!(r4 === r11)) { block = 2903; continue; }
            r4 = r6[78];
            if (!(r4 === r10)) { block = 2903; continue; }
            r4 = r6[79];
            if (!(r4 === r9)) { block = 2903; continue; }
            r4 = r6[80];
            if (!(r4 === r8)) { block = 2903; continue; }
            r4 = r6[81];
            if (!(r4 === r7)) { block = 2903; continue; }
            r4 = r6[82];
            block = 3020; continue;
          case 2903:
            r5 = r14[4];
            r13 = r5.jsxs;
            r5 = r14[2];
            r12 = r5.View;
            r5 = {style: null, children: null};
            r14 = r14[6];
            r14 = r14.root;
            r5.style = r14;
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r14[2] = r9;
            r14[3] = r8;
            r14[4] = r7;
            r5.children = r14;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 77;
            r6[r0] = r11;
            r0 = 78;
            r6[r0] = r10;
            r0 = 79;
            r6[r0] = r9;
            r0 = 80;
            r6[r0] = r8;
            r0 = 81;
            r6[r0] = r7;
            r0 = 82;
            r6[r0] = r5;
            r4 = r5;
          case 3020:
            return r4;
        }
      }
    }, env);
  }

  // F16507 · _temp
  function make16507(env) {
    return H.capture(function _temp(arg1) {
      const get_lines = arg1.lines;
      const get_length = get_lines.length;
      return get_length > 0;
    }, env);
  }

  // F27047 · truncatedLabel
  function make27047(env) {
    return H.capture(function truncatedLabel(arg1, arg2) {
      const value = env[0];
      const value2 = {shown: null, total: null};
      value2.shown = arg1;
      value2.total = arg2;
      return value("git.diff.truncated", value2);
    }, env);
  }

  return make2380(void 0);
};
