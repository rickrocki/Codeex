// Metro 2386 · GitHistoryPane
module.exports = function(H) {
  // F2387
  function make2387(env) {
    return H.capture(function module2386(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make16527(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitHistoryPane = make16526(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {content: null, contentEmpty: null, commitBlock: null, commitRow: null, commitBody: null, subject: null, metaRow: null, hashChip: null, hashText: null, meta: null, detail: null, detailMeta: null, fullHash: null, detailList: null, fileRow: null, filePath: null, fileStat: null, fileLabel: null, emptyHint: null, mono: null};
      const value14 = {paddingBottom: 24};
      value13.content = value14;
      const value15 = {flexGrow: 1};
      value13.contentEmpty = value15;
      const value16 = {borderTopWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.borderTopWidth = get_hairlineWidth;
      value13.commitBlock = value16;
      const value17 = {flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingVertical: 10};
      value13.commitRow = value17;
      const value18 = {flex: 1, minWidth: 0, gap: 5};
      value13.commitBody = value18;
      const value19 = {fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value13.subject = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 8};
      value13.metaRow = value20;
      const value21 = {paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4};
      value13.hashChip = value21;
      const value22 = {fontSize: 10.5, lineHeight: 15};
      value13.hashText = value22;
      const value23 = {fontSize: 11, lineHeight: 15};
      value13.meta = value23;
      const value24 = {marginHorizontal: 14, marginBottom: 10, borderWidth: null, borderRadius: 10, paddingHorizontal: 10, paddingTop: 8, paddingBottom: 6, gap: 6};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value24.borderWidth = get_hairlineWidth2;
      value13.detail = value24;
      const value25 = {gap: 2};
      value13.detailMeta = value25;
      const value26 = {fontSize: 10.5, lineHeight: 14};
      value13.fullHash = value26;
      const value27 = {maxHeight: 216};
      value13.detailList = value27;
      const value28 = {flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 7, borderTopWidth: null};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value28.borderTopWidth = get_hairlineWidth3;
      value13.fileRow = value28;
      const value29 = {flex: 1, minWidth: 0, fontSize: 12.5, lineHeight: 17};
      value13.filePath = value29;
      const value30 = {fontSize: 11, lineHeight: 15};
      value13.fileStat = value30;
      const value31 = {fontSize: 11, lineHeight: 15};
      value13.fileLabel = value31;
      const value32 = {fontSize: 11, lineHeight: 15, paddingVertical: 8};
      value13.emptyHint = value32;
      const value33 = {fontFamily: null};
      const value34 = dependencies[11];
      const imported9 = metroRequire(value34);
      const get_monoFamilyFor = imported9.monoFamilyFor;
      const value35 = get_monoFamilyFor("android", "monospace");
      value33.fontFamily = value35;
      value13.mono = value33;
      const value36 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value36;
      return void 0;
    }, env);
  }

  // F16526 · GitHistoryPane
  function make16526(env) {
    return H.capture(function GitHistoryPane(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r13 = env;
      r7 = H.scope(env);
      r4 = arg1;
      r14 = r4.commits;
      r17 = r4.refreshing;
      r16 = r4.onRefresh;
      r5 = r4.onOpenFile;
      r7[0] = r5;
      r4 = r4.onLoadFiles;
      r7[1] = r4;
      r2 = void 0;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r7[5] = r2;
      r7[6] = r2;
      r7[7] = r2;
      r7[8] = r2;
      r9 = r13[0];
      r8 = r13[1];
      r5 = r8[7];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r2, []);
      r15 = r5.colors;
      r5 = r8[8];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.useT;
      r12 = Reflect.apply(r5, r2, []);
      r5 = r13[3];
      r10 = r5.useState;
      r6 = [];
      r10 = Reflect.apply(r10, r2, [r6]);
      r18 = r10;
      r6 = H.begin(r18);
      r10 = r18;
      step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
      r11 = r6;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r10;
      }
      r7[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r18 = step.value; } else { r6 = r18 = void 0; };
        r19 = r6;
        r3 = r19 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r18;
          r1 = r3;
        }
      }
      r7[3] = r10;
      if (!(r1)) {
        H.close(r6, false);
      }
      r10 = r5.useState;
      r6 = [];
      r10 = Reflect.apply(r10, r2, [r6]);
      r18 = r10;
      r6 = H.begin(r18);
      r10 = r18;
      step = H.next(r6); if (step) { r19 = step.value; } else { r6 = r19 = void 0; };
      r10 = r6;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r19;
      }
      r7[4] = r10;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r18 = step.value; } else { r6 = r18 = void 0; };
        r19 = r6;
        r3 = r19 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r18;
          r1 = r3;
        }
      }
      r7[5] = r10;
      if (!(r1)) {
        H.close(r6, false);
      }
      r10 = r5.useState;
      r6 = {};
      r10 = Reflect.apply(r10, r2, [r6]);
      r19 = r10;
      r6 = H.begin(r19);
      r10 = r19;
      step = H.next(r6); if (step) { r18 = step.value; } else { r6 = r18 = void 0; };
      r10 = r6;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r18;
      }
      r7[6] = r10;
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r19 = step.value; } else { r6 = r19 = void 0; };
        r20 = r6;
        r3 = r20 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r19;
          r1 = r3;
        }
      }
      r7[7] = r18;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r5.useCallback;
      r5 = [];
      r5[0] = r11;
      r5[1] = r10;
      r5[2] = r4;
      r4 = make27091(r7);
      r4 = Reflect.apply(r6, r2, [r4, r5]);
      r7[8] = r4;
      r10 = r13[6];
      r6 = r10.jsx;
      r11 = r13[4];
      r5 = r11.FlatList;
      r4 = {data: null, keyExtractor: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, refreshControl: null, ListEmptyComponent: null, renderItem: null};
      r4.data = r14;
      r18 = make27092(r2);
      r4.keyExtractor = r18;
      r18 = r13[8];
      r19 = r18.content;
      r13 = [];
      r13[0] = r19;
      r14 = r14.length;
      r0 = 0;
      r14 = r14 === r0;
      if (r14) {
        r14 = r18.contentEmpty;
      }
      r13[1] = r14;
      r4.contentContainerStyle = r13;
      r14 = r10.jsx;
      r13 = r11.RefreshControl;
      r11 = {refreshing: null, onRefresh: null, tintColor: null, colors: null};
      r11.refreshing = r17;
      r11.onRefresh = r16;
      r16 = r15.textSecondary;
      r11.tintColor = r16;
      r16 = r15.textSecondary;
      r15 = [];
      r15[0] = r16;
      r11.colors = r15;
      r11 = Reflect.apply(r14, r2, [r13, r11]);
      r4.refreshControl = r11;
      r10 = r10.jsx;
      r8 = r8[9];
      r8 = Reflect.apply(r9, r2, [r8]);
      r9 = r8.GitEmptyState;
      r8 = {title: null, hint: null};
      r11 = "git.history.emptyTitle";
      r11 = Reflect.apply(r12, r2, [r11]);
      r8.title = r11;
      r11 = "git.history.emptyHint";
      r11 = Reflect.apply(r12, r2, [r11]);
      r8.hint = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      r4.ListEmptyComponent = r8;
      r7 = make27093(r7);
      r4.renderItem = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r4;
    }, env);
  }

  // F16527 · CommitRow
  function make16527(env) {
    return H.capture(function CommitRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r20 = H.scope(env);
            r7 = arg1;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[10];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 73;
            r4 = Reflect.apply(r4, r1, [r0]);
            r11 = r7.commit;
            r10 = r7.expanded;
            r6 = r7.loading;
            r17 = r7.onToggle;
            r9 = r7.onOpenFile;
            r20[0] = r9;
            r7 = r2[7];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r12 = r7.colors;
            r20[1] = r12;
            r2 = r2[8];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useT;
            r8 = Reflect.apply(r2, r1, []);
            r20[2] = r8;
            r5 = r4[0];
            r2 = r12.border;
            if (!(r5 === r2)) { block = 143; continue; }
            r7 = r4[1];
            block = 201; continue;
          case 143:
            r2 = r3[8];
            r5 = r2.commitBlock;
            r2 = [];
            r2[0] = r5;
            r5 = {borderTopColor: null};
            r13 = r12.border;
            r5.borderTopColor = r13;
            r2[1] = r5;
            r5 = r12.border;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 201:
            r5 = r4[2];
            r2 = r11.shortHash;
            if (!(r5 === r2)) { block = 243; continue; }
            r5 = r4[3];
            r2 = r11.subject;
            if (!(r5 === r2)) { block = 243; continue; }
            r2 = r4[4];
            if (!(r2 === r8)) { block = 243; continue; }
            r14 = r4[5];
            block = 322; continue;
          case 243:
            r5 = {hash: null, subject: null};
            r2 = r11.shortHash;
            r5.hash = r2;
            r2 = r11.subject;
            r5.subject = r2;
            r2 = "git.commit.a11y";
            r2 = Reflect.apply(r8, r1, [r2, r5]);
            r5 = r11.shortHash;
            r0 = 2;
            r4[r0] = r5;
            r5 = r11.subject;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r2;
            r14 = r2;
          case 322:
            r2 = r4[6];
            if (!(r2 === r10)) { block = 336; continue; }
            r13 = r4[7];
            block = 363; continue;
          case 336:
            r2 = {expanded: null};
            r2.expanded = r10;
            r0 = 6;
            r4[r0] = r10;
            r0 = 7;
            r4[r0] = r2;
            r13 = r2;
          case 363:
            r5 = r4[8];
            r2 = r12.surface;
            if (!(r5 === r2)) { block = 382; continue; }
            r5 = r4[9];
            block = 409; continue;
          case 382:
            r2 = make27094(r20);
            r15 = r12.surface;
            r0 = 8;
            r4[r0] = r15;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 409:
            r15 = r4[10];
            r2 = r12.text;
            if (!(r15 === r2)) { block = 428; continue; }
            r16 = r4[11];
            block = 487; continue;
          case 428:
            r2 = r3[8];
            r15 = r2.subject;
            r2 = [];
            r2[0] = r15;
            r15 = {color: null};
            r18 = r12.text;
            r15.color = r18;
            r2[1] = r15;
            r15 = r12.text;
            r0 = 10;
            r4[r0] = r15;
            r0 = 11;
            r4[r0] = r2;
            r16 = r2;
          case 487:
            r15 = r4[12];
            r2 = r11.subject;
            if (!(r15 === r2)) { block = 515; continue; }
            r2 = r4[13];
            if (!(r2 === r16)) { block = 515; continue; }
            r15 = r4[14];
            block = 593; continue;
          case 515:
            r2 = r3[6];
            r19 = r2.jsx;
            r2 = r3[5];
            r18 = r2.default;
            r2 = {style: null, numberOfLines: 2, children: null};
            r2.style = r16;
            r21 = r11.subject;
            r2.children = r21;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r18 = r11.subject;
            r0 = 12;
            r4[r0] = r18;
            r0 = 13;
            r4[r0] = r16;
            r0 = 14;
            r4[r0] = r2;
            r15 = r2;
          case 593:
            r16 = r4[15];
            r2 = r12.innerBlockBg;
            if (!(r16 === r2)) { block = 613; continue; }
            r18 = r4[16];
            block = 674; continue;
          case 613:
            r2 = r3[8];
            r16 = r2.hashChip;
            r2 = [];
            r2[0] = r16;
            r16 = {backgroundColor: null};
            r19 = r12.innerBlockBg;
            r16.backgroundColor = r19;
            r2[1] = r16;
            r16 = r12.innerBlockBg;
            r0 = 15;
            r4[r0] = r16;
            r0 = 16;
            r4[r0] = r2;
            r18 = r2;
          case 674:
            r16 = r4[17];
            r2 = r12.textSecondary;
            if (!(r16 === r2)) { block = 693; continue; }
            r19 = r4[18];
            block = 762; continue;
          case 693:
            r16 = r3[8];
            r21 = r16.mono;
            r2 = [];
            r2[0] = r21;
            r16 = r16.hashText;
            r2[1] = r16;
            r16 = {color: null};
            r21 = r12.textSecondary;
            r16.color = r21;
            r2[2] = r16;
            r16 = r12.textSecondary;
            r0 = 17;
            r4[r0] = r16;
            r0 = 18;
            r4[r0] = r2;
            r19 = r2;
          case 762:
            r16 = r4[19];
            r2 = r11.shortHash;
            if (!(r16 === r2)) { block = 790; continue; }
            r2 = r4[20];
            if (!(r2 === r19)) { block = 790; continue; }
            r16 = r4[21];
            block = 864; continue;
          case 790:
            r2 = r3[6];
            r22 = r2.jsx;
            r2 = r3[5];
            r21 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r19;
            r23 = r11.shortHash;
            r2.children = r23;
            r2 = Reflect.apply(r22, r1, [r21, r2]);
            r21 = r11.shortHash;
            r0 = 19;
            r4[r0] = r21;
            r0 = 20;
            r4[r0] = r19;
            r0 = 21;
            r4[r0] = r2;
            r16 = r2;
          case 864:
            r2 = r4[22];
            if (!(r2 === r18)) { block = 886; continue; }
            r2 = r4[23];
            if (!(r2 === r16)) { block = 886; continue; }
            r21 = r4[24];
            block = 948; continue;
          case 886:
            r2 = r3[6];
            r22 = r2.jsx;
            r2 = r3[4];
            r19 = r2.View;
            r2 = {style: null, children: null};
            r2.style = r18;
            r2.children = r16;
            r2 = Reflect.apply(r22, r1, [r19, r2]);
            r0 = 22;
            r4[r0] = r18;
            r0 = 23;
            r4[r0] = r16;
            r0 = 24;
            r4[r0] = r2;
            r21 = r2;
          case 948:
            r16 = r4[25];
            r2 = r12.textMuted;
            if (!(r16 === r2)) { block = 967; continue; }
            r18 = r4[26];
            block = 1026; continue;
          case 967:
            r2 = r3[8];
            r16 = r2.meta;
            r2 = [];
            r2[0] = r16;
            r16 = {color: null};
            r19 = r12.textMuted;
            r16.color = r19;
            r2[1] = r16;
            r16 = r12.textMuted;
            r0 = 25;
            r4[r0] = r16;
            r0 = 26;
            r4[r0] = r2;
            r18 = r2;
          case 1026:
            r23 = r11.author;
            r22 = r11.time;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r19 = r2.concat;
            r16 = " · ";
            r2 = "";
            r16 = Reflect.apply(r19, r2, [r23, r16, r22]);
            r2 = r4[27];
            if (!(r2 === r18)) { block = 1088; continue; }
            r2 = r4[28];
            if (!(r2 === r16)) { block = 1088; continue; }
            r19 = r4[29];
            block = 1154; continue;
          case 1088:
            r2 = r3[6];
            r23 = r2.jsx;
            r2 = r3[5];
            r22 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r18;
            r2.children = r16;
            r2 = Reflect.apply(r23, r1, [r22, r2]);
            r0 = 27;
            r4[r0] = r18;
            r0 = 28;
            r4[r0] = r16;
            r0 = 29;
            r4[r0] = r2;
            r19 = r2;
          case 1154:
            r16 = r4[30];
            r2 = r12.textMuted;
            if (!(r16 === r2)) { block = 1173; continue; }
            r22 = r4[31];
            block = 1232; continue;
          case 1173:
            r2 = r3[8];
            r16 = r2.meta;
            r2 = [];
            r2[0] = r16;
            r16 = {color: null};
            r18 = r12.textMuted;
            r16.color = r18;
            r2[1] = r16;
            r16 = r12.textMuted;
            r0 = 30;
            r4[r0] = r16;
            r0 = 31;
            r4[r0] = r2;
            r22 = r2;
          case 1232:
            r16 = r4[32];
            r2 = r11.filesChanged;
            if (!(r16 === r2)) { block = 1260; continue; }
            r2 = r4[33];
            if (!(r2 === r8)) { block = 1260; continue; }
            r18 = r4[34];
            block = 1316; continue;
          case 1260:
            r16 = {count: null};
            r2 = r11.filesChanged;
            r16.count = r2;
            r2 = "git.commit.files";
            r2 = Reflect.apply(r8, r1, [r2, r16]);
            r16 = r11.filesChanged;
            r0 = 32;
            r4[r0] = r16;
            r0 = 33;
            r4[r0] = r8;
            r0 = 34;
            r4[r0] = r2;
            r18 = r2;
          case 1316:
            r2 = r4[35];
            if (!(r2 === r22)) { block = 1338; continue; }
            r2 = r4[36];
            if (!(r2 === r18)) { block = 1338; continue; }
            r16 = r4[37];
            block = 1400; continue;
          case 1338:
            r2 = r3[6];
            r24 = r2.jsx;
            r2 = r3[5];
            r23 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r22;
            r2.children = r18;
            r2 = Reflect.apply(r24, r1, [r23, r2]);
            r0 = 35;
            r4[r0] = r22;
            r0 = 36;
            r4[r0] = r18;
            r0 = 37;
            r4[r0] = r2;
            r16 = r2;
          case 1400:
            r2 = r4[38];
            if (!(r2 === r21)) { block = 1430; continue; }
            r2 = r4[39];
            if (!(r2 === r19)) { block = 1430; continue; }
            r2 = r4[40];
            if (!(r2 === r16)) { block = 1430; continue; }
            r18 = r4[41];
            block = 1525; continue;
          case 1430:
            r2 = r3[6];
            r23 = r2.jsxs;
            r2 = r3[4];
            r22 = r2.View;
            r2 = {style: null, children: null};
            r24 = r3[8];
            r24 = r24.metaRow;
            r2.style = r24;
            r24 = [];
            r24[0] = r21;
            r24[1] = r19;
            r24[2] = r16;
            r2.children = r24;
            r2 = Reflect.apply(r23, r1, [r22, r2]);
            r0 = 38;
            r4[r0] = r21;
            r0 = 39;
            r4[r0] = r19;
            r0 = 40;
            r4[r0] = r16;
            r0 = 41;
            r4[r0] = r2;
            r18 = r2;
          case 1525:
            r2 = r4[42];
            if (!(r2 === r18)) { block = 1547; continue; }
            r2 = r4[43];
            if (!(r2 === r15)) { block = 1547; continue; }
            r16 = r4[44];
            block = 1631; continue;
          case 1547:
            r2 = r3[6];
            r21 = r2.jsxs;
            r2 = r3[4];
            r19 = r2.View;
            r2 = {style: null, children: null};
            r22 = r3[8];
            r22 = r22.commitBody;
            r2.style = r22;
            r22 = [];
            r22[0] = r15;
            r22[1] = r18;
            r2.children = r22;
            r2 = Reflect.apply(r21, r1, [r19, r2]);
            r0 = 42;
            r4[r0] = r18;
            r0 = 43;
            r4[r0] = r15;
            r0 = 44;
            r4[r0] = r2;
            r16 = r2;
          case 1631:
            r15 = r4[45];
            r2 = r12.textMuted;
            if (!(r15 === r2)) { block = 1658; continue; }
            r2 = r4[46];
            if (!(r2 === r6)) { block = 1658; continue; }
            r15 = r4[47];
            block = 1736; continue;
          case 1658:
            r2 = null;
            if (!r6) { block = 1707; continue; }
            r18 = r3[6];
            r21 = r18.jsx;
            r18 = r3[4];
            r19 = r18.ActivityIndicator;
            r18 = {size: "small", color: null};
            r22 = r12.textMuted;
            r18.color = r22;
            r2 = Reflect.apply(r21, r1, [r19, r18]);
          case 1707:
            r18 = r12.textMuted;
            r0 = 45;
            r4[r0] = r18;
            r0 = 46;
            r4[r0] = r6;
            r0 = 47;
            r4[r0] = r2;
            r15 = r2;
          case 1736:
            r2 = r4[48];
            if (!(r2 === r17)) { block = 1790; continue; }
            r2 = r4[49];
            if (!(r2 === r16)) { block = 1790; continue; }
            r2 = r4[50];
            if (!(r2 === r15)) { block = 1790; continue; }
            r2 = r4[51];
            if (!(r2 === r14)) { block = 1790; continue; }
            r2 = r4[52];
            if (!(r2 === r13)) { block = 1790; continue; }
            r2 = r4[53];
            if (!(r2 === r5)) { block = 1790; continue; }
            r6 = r4[54];
            block = 1908; continue;
          case 1790:
            r2 = r3[6];
            r19 = r2.jsxs;
            r2 = r3[4];
            r18 = r2.Pressable;
            r2 = {accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, style: null, children: null};
            r2.accessibilityLabel = r14;
            r2.accessibilityState = r13;
            r2.onPress = r17;
            r2.style = r5;
            r21 = [];
            r21[0] = r16;
            r21[1] = r15;
            r2.children = r21;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r0 = 48;
            r4[r0] = r17;
            r0 = 49;
            r4[r0] = r16;
            r0 = 50;
            r4[r0] = r15;
            r0 = 51;
            r4[r0] = r14;
            r0 = 52;
            r4[r0] = r13;
            r0 = 53;
            r4[r0] = r5;
            r0 = 54;
            r4[r0] = r2;
            r6 = r2;
          case 1908:
            r5 = r4[55];
            r2 = r12.border;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[56];
            r2 = r12.sunkenBg;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[57];
            r2 = r12.surface;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[58];
            r2 = r12.text;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[59];
            r2 = r12.textMuted;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[60];
            r2 = r11.additions;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[61];
            r2 = r11.deletions;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[62];
            r2 = r11.files;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[63];
            r2 = r11.filesChanged;
            if (!(r5 === r2)) { block = 2086; continue; }
            r5 = r4[64];
            r2 = r11.hash;
            if (!(r5 === r2)) { block = 2086; continue; }
            r2 = r4[65];
            if (!(r2 === r10)) { block = 2086; continue; }
            r2 = r4[66];
            if (!(r2 === r9)) { block = 2086; continue; }
            r2 = r4[67];
            if (!(r2 === r8)) { block = 2086; continue; }
            r5 = r4[68];
            block = 2760; continue;
          case 2086:
            r2 = null;
            if (!r10) { block = 2603; continue; }
            r23 = r3[6];
            r15 = r23.jsxs;
            r17 = r3[4];
            r14 = r17.View;
            r13 = {style: null, children: null};
            r25 = r3[8];
            r18 = r25.detail;
            r16 = [];
            r16[0] = r18;
            r18 = {backgroundColor: null, borderColor: null};
            r19 = r12.sunkenBg;
            r18.backgroundColor = r19;
            r19 = r12.border;
            r18.borderColor = r19;
            r16[1] = r18;
            r13.style = r16;
            r19 = r23.jsxs;
            r18 = r17.View;
            r16 = {style: null, children: null};
            r22 = r25.detailMeta;
            r16.style = r22;
            r27 = r23.jsx;
            r22 = r3[5];
            r26 = r22.default;
            r24 = {style: null, children: null};
            r29 = r25.meta;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r12.textMuted;
            r29.color = r30;
            r28[1] = r29;
            r24.style = r28;
            r29 = {count: null, additions: null, deletions: null};
            r28 = r11.filesChanged;
            r29.count = r28;
            r28 = r11.additions;
            r29.additions = r28;
            r28 = r11.deletions;
            r29.deletions = r28;
            r28 = "git.commit.filesStat";
            r28 = Reflect.apply(r8, r1, [r28, r29]);
            r24.children = r28;
            r26 = Reflect.apply(r27, r1, [r26, r24]);
            r24 = [];
            r24[0] = r26;
            r28 = r23.jsx;
            r27 = r22.default;
            r26 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r30 = r25.mono;
            r29 = [];
            r29[0] = r30;
            r30 = r25.fullHash;
            r29[1] = r30;
            r30 = {color: null};
            r31 = r12.textMuted;
            r30.color = r31;
            r29[2] = r30;
            r26.style = r29;
            r29 = r11.hash;
            r26.children = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r24[1] = r26;
            r16.children = r24;
            r18 = Reflect.apply(r19, r1, [r18, r16]);
            r16 = [];
            r16[0] = r18;
            r19 = r23.jsxs;
            r18 = r17.ScrollView;
            r17 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
            r24 = r25.detailList;
            r17.style = r24;
            r26 = r11.files;
            r24 = r26.map;
            r20 = make27095(r20);
            r24 = Reflect.apply(r24, r26, [r20]);
            r20 = [];
            r20[0] = r24;
            r24 = r11.files;
            r24 = r24.length;
            r0 = 0;
            r21 = null;
            if (!(r24 === r0)) { block = 2575; continue; }
            r24 = r23.jsx;
            r23 = r22.default;
            r22 = {style: null, children: null};
            r26 = r25.emptyHint;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r12.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "git.history.noFiles";
            r25 = Reflect.apply(r8, r1, [r25]);
            r22.children = r25;
            r21 = Reflect.apply(r24, r1, [r23, r22]);
          case 2575:
            r20[1] = r21;
            r17.children = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r16[1] = r17;
            r13.children = r16;
            r2 = Reflect.apply(r15, r1, [r14, r13]);
          case 2603:
            r13 = r12.border;
            r0 = 55;
            r4[r0] = r13;
            r13 = r12.sunkenBg;
            r0 = 56;
            r4[r0] = r13;
            r13 = r12.surface;
            r0 = 57;
            r4[r0] = r13;
            r13 = r12.text;
            r0 = 58;
            r4[r0] = r13;
            r12 = r12.textMuted;
            r0 = 59;
            r4[r0] = r12;
            r12 = r11.additions;
            r0 = 60;
            r4[r0] = r12;
            r12 = r11.deletions;
            r0 = 61;
            r4[r0] = r12;
            r12 = r11.files;
            r0 = 62;
            r4[r0] = r12;
            r12 = r11.filesChanged;
            r0 = 63;
            r4[r0] = r12;
            r11 = r11.hash;
            r0 = 64;
            r4[r0] = r11;
            r0 = 65;
            r4[r0] = r10;
            r0 = 66;
            r4[r0] = r9;
            r0 = 67;
            r4[r0] = r8;
            r0 = 68;
            r4[r0] = r2;
            r5 = r2;
          case 2760:
            r2 = r4[69];
            if (!(r2 === r7)) { block = 2790; continue; }
            r2 = r4[70];
            if (!(r2 === r6)) { block = 2790; continue; }
            r2 = r4[71];
            if (!(r2 === r5)) { block = 2790; continue; }
            r2 = r4[72];
            block = 2871; continue;
          case 2790:
            r8 = r3[6];
            r9 = r8.jsxs;
            r3 = r3[4];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r7;
            r10 = [];
            r10[0] = r6;
            r10[1] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 69;
            r4[r0] = r7;
            r0 = 70;
            r4[r0] = r6;
            r0 = 71;
            r4[r0] = r5;
            r0 = 72;
            r4[r0] = r3;
            r2 = r3;
          case 2871:
            return r2;
        }
      }
    }, env);
  }

  // F27091
  function make27091(env) {
    return H.capture(function fn27091(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r4 = r3.hash;
      r1[1] = r4;
      r5 = r2[2];
      r3 = r5.includes;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r3 = r2[6];
        r3 = r3[r4];
        if (!(r3)) {
          r4 = r2[5];
          r0 = void 0;
          r3 = make34066(r1);
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = env.p;
          r3 = r3[2];
          r4 = r3.default;
          r3 = make34067(r1);
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = Reflect.apply(r3, r0, []);
          return r0;
        }
        r4 = r2[3];
        r0 = void 0;
        r3 = make34065(r1);
        r3 = Reflect.apply(r4, r0, [r3]);
        return r0;
      }
      r2 = r2[3];
      r0 = void 0;
      r1 = make34064(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F27092 · keyExtractor
  function make27092(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.hash;
    }, env);
  }

  // F27093 · renderItem
  function make27093(env) {
    return H.capture(function renderItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r4 = H.scope(env);
      r1 = arg1;
      r5 = r1.item;
      r4[0] = r5;
      r1 = env.p;
      r2 = r1[6];
      r3 = r2.jsx;
      r2 = r1[7];
      r7 = {};
      r11 = r7;
      r10 = r5;
      r1 = H.spread(r11, r10);
      r8 = r6[6];
      r1 = r5.hash;
      r8 = r8[r1];
      r0 = null;
      if (!(!(r8 == r0))) {
        r8 = r5.files;
      }
      r1 = {commit: null, expanded: null, loading: null, onToggle: null, onOpenFile: null};
      H.own(r7, "files", r8);
      r1.commit = r7;
      r9 = r6[2];
      r8 = r9.includes;
      r7 = r5.hash;
      r7 = Reflect.apply(r8, r9, [r7]);
      r1.expanded = r7;
      r7 = r6[4];
      r6 = r7.includes;
      r5 = r5.hash;
      r5 = Reflect.apply(r6, r7, [r5]);
      r1.loading = r5;
      r5 = make34068(r4);
      r1.onToggle = r5;
      r4 = make34069(r4);
      r1.onOpenFile = r4;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F27094 · t4
  function make27094(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[8];
      r2 = r0.commitRow;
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

  // F27095
  function make27095(env) {
    return H.capture(function fn27095(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r14 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r12 = env.p;
      r7 = r12[6];
      r4 = r7.jsxs;
      r2 = r12[4];
      r3 = r2.Pressable;
      r2 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
      r11 = r14[2];
      r8 = {path: null};
      r6 = r1.path;
      r8.path = r6;
      r6 = "git.a11y.change";
      r0 = void 0;
      r6 = Reflect.apply(r11, r0, [r6, r8]);
      r2.accessibilityLabel = r6;
      r5 = make34070(r5);
      r2.onPress = r5;
      r5 = make34071(r14);
      r2.style = r5;
      r8 = r7.jsx;
      r10 = r12[0];
      r9 = r12[1];
      r5 = r9[9];
      r5 = Reflect.apply(r10, r0, [r5]);
      r6 = r5.GitStatusBadge;
      r5 = {status: null};
      r13 = r1.status;
      r5.status = r13;
      r6 = Reflect.apply(r8, r0, [r6, r5]);
      r5 = [];
      r5[0] = r6;
      r15 = r7.jsx;
      r6 = r12[5];
      r13 = r6.default;
      r8 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      r12 = r12[8];
      r17 = r12.filePath;
      r16 = [];
      r16[0] = r17;
      r17 = {color: null};
      r14 = r14[1];
      r18 = r14.text;
      r17.color = r18;
      r16[1] = r17;
      r8.style = r16;
      r16 = r1.path;
      r8.children = r16;
      r8 = Reflect.apply(r15, r0, [r13, r8]);
      r5[1] = r8;
      r15 = r7.jsx;
      r13 = r6.default;
      r8 = {style: null, numberOfLines: 1, children: null};
      r17 = r12.fileStat;
      r16 = [];
      r16[0] = r17;
      r17 = {color: null};
      r18 = r14.textMuted;
      r17.color = r18;
      r16[1] = r17;
      r8.style = r16;
      r16 = r1.binary;
      if (!(r16)) {
        r20 = r1.additions;
        r19 = r1.deletions;
        r16 = globalThis;
        r16 = H.globalValue("HermesInternal");
        r18 = r16.concat;
        r17 = " −";
        r16 = "+";
        r16 = Reflect.apply(r18, r16, [r20, r17, r19]);
      } else {
        r17 = "git.diff.binary";
        r16 = Reflect.apply(r11, r0, [r17]);
      }
      r8.children = r16;
      r8 = Reflect.apply(r15, r0, [r13, r8]);
      r5[2] = r8;
      r8 = r7.jsx;
      r7 = r6.default;
      r6 = {style: null, children: null};
      r13 = r12.fileLabel;
      r12 = [];
      r12[0] = r13;
      r13 = {color: null};
      r14 = r14.textMuted;
      r13.color = r14;
      r12[1] = r13;
      r6.style = r12;
      r9 = r9[9];
      r9 = Reflect.apply(r10, r0, [r9]);
      r10 = r9.gitStatusLabel;
      r9 = r1.status;
      r9 = Reflect.apply(r10, r0, [r9, r11]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[3] = r6;
      r2.children = r5;
      r1 = r1.path;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F34064
  function make34064(env) {
    return H.capture(function fn34064(arg1) {
      const get_filter = arg1.filter;
      const value = make37405(env);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F34065
  function make34065(env) {
    return H.capture(function fn34065(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = r4.includes;
      r2 = env;
      r3 = r2[1];
      r2 = Reflect.apply(r1, r4, [r3]);
      r1 = r4;
      if (!(r2)) {
        r2 = [];
        r5 = 0;
        r7 = r2;
        r6 = r4;
        r0 = H.append(r7, r6, r5);
        H.own(r2, r0, r3, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F34066
  function make34066(env) {
    return H.capture(function fn34066(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = r4.includes;
      r2 = env;
      r3 = r2[1];
      r2 = Reflect.apply(r1, r4, [r3]);
      r1 = r4;
      if (!(r2)) {
        r2 = [];
        r5 = 0;
        r7 = r2;
        r6 = r4;
        r0 = H.append(r7, r6, r5);
        H.own(r2, r0, r3, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F34067
  function make34067(env) {
    return H.capture(function fn34067() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37406(scope));
    }, env);
  }

  // F34068 · onToggle
  function make34068(env) {
    return H.capture(function onToggle() {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34069 · onOpenFile
  function make34069(env) {
    return H.capture(function onOpenFile(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F34070 · onPress
  function make34070(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34071 · style
  function make34071(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[8];
      r2 = r0.fileRow;
      r0 = [];
      r0[0] = r2;
      r2 = {borderTopColor: null};
      r3 = env;
      r3 = r3[1];
      r4 = r3.border;
      r2.borderTopColor = r4;
      r0[1] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F37405
  function make37405(env) {
    return H.capture(function fn37405(arg1) {
      const value = env[1];
      return arg1 !== value;
    }, env);
  }

  // F37406 · ?anon_0_
  function make37406(env) {
    return H.capture(function fn37406() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 643; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = r9.p;
              if (r13 === r7) { block = 609; continue; }
            case 55:
              handler = 574;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 276; continue; }
              if (r5 === r13) { block = 233; continue; }
              if (r4 === r13) { block = 157; continue; }
              if (r3 === r5) { block = 148; continue; }
              if (!(r3 === r4)) { block = 409; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[5];
              r13 = r13.p;
              r13 = make38558(r13);
              r13 = Reflect.apply(r14, r11, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 148:
              handler = 574;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 157:
              handler = 574;
              if (r3 === r5) { block = 224; continue; }
              r15 = r0;
              if (!(r3 === r4)) { block = 333; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[5];
              r13 = r13.p;
              r13 = make38558(r13);
              r13 = Reflect.apply(r14, r11, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 224:
              handler = 574;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 233:
              handler = 574;
              r14 = r1[0];
              r16 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r16 = r16.p;
              r16 = r16[5];
              r14 = r14.p;
              r14 = make38558(r14);
              r14 = Reflect.apply(r16, r11, [r14]);
              throw r13;
            case 276:
              handler = 574;
              if (r3 === r5) { block = 565; continue; }
              if (r3 === r4) { block = 546; continue; }
              r1[1] = r9;
              r13 = H.scope(r9);
              r1[0] = r13;
              r13[0] = r11;
              r1[3] = r5;
              r13 = r8[1];
              if (r13) { block = 506; continue; }
              r13 = r9[0];
              r15 = r13.files;
            case 333:
              handler = 574;
              r14 = r1[0];
              r13 = r1[1];
              r14[0] = r15;
              r13 = r13.p;
              r13 = r13[1];
              if (r13) { block = 409; continue; }
              r15 = H.globalValue("Promise");
              r14 = void 0;
              r17 = make38559(r11);
              r18 = r14;
              r13 = Reflect.construct(r15, [r17]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = H.isObject(r13) ? r13 : r14;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 409:
              handler = 574;
              r13 = r1[0];
              r14 = r1[1];
              r14 = r14.p;
              r16 = r14[7];
              r15 = make38560(r13);
              r15 = Reflect.apply(r16, r11, [r15]);
              r14 = r14[3];
              r13 = r13.p;
              r13 = make38561(r13);
              r13 = Reflect.apply(r14, r11, [r13]);
              r1[3] = r12;
              r13 = r1[0];
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[5];
              r13 = r13.p;
              r13 = make38558(r13);
              r13 = Reflect.apply(r14, r11, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 506:
              handler = 574;
              r14 = r8[1];
              r13 = r9[0];
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 546:
              handler = 574;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 565:
              handler = 574;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 574:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 600; continue; }
              r1[4] = r5;
              block = 55; continue;
            case 600:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 609:
              handler = -1;
              if (r3 === r5) { block = 641; continue; }
              if (r3 === r4) { block = 629; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 629:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 641:
              handler = -1;
              throw r0;
            case 643:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38558
  function make38558(env) {
    return H.capture(function fn38558(arg1) {
      const get_filter = arg1.filter;
      const value = make39046(env);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F38559
  function make38559(env) {
    return H.capture(function fn38559(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      global_setTimeout(arg1, 420);
      return void 0;
    }, env);
  }

  // F38560
  function make38560(env) {
    return H.capture(function fn38560(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_p = env.p;
      const value2 = get_p[1];
      const value3 = env[0];
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F38561
  function make38561(env) {
    return H.capture(function fn38561(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = r4.includes;
      r2 = env;
      r3 = r2[1];
      r2 = Reflect.apply(r1, r4, [r3]);
      r1 = r4;
      if (!(r2)) {
        r2 = [];
        r5 = 0;
        r7 = r2;
        r6 = r4;
        r0 = H.append(r7, r6, r5);
        H.own(r2, r0, r3, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F39046
  function make39046(env) {
    return H.capture(function fn39046(arg1) {
      const value = env[1];
      return arg1 !== value;
    }, env);
  }

  return make2387(void 0);
};
