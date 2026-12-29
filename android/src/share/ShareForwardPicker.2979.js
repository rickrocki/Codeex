// Metro 2979 · ShareForwardPicker
module.exports = function(H) {
  // F2980
  function make2980(env) {
    return H.capture(function module2979(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make19050(void 0);
      scope[9] = make19051(void 0);
      scope[10] = make19052(void 0);
      scope[11] = make19053(void 0);
      scope[12] = make19054(void 0);
      scope[13] = make19055(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ShareForwardPicker = make19049(scope);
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
      scope[6] = 3;
      const value10 = [];
      const value11 = {key: "new", labelKey: "misc.share.tab.new"};
      value10[0] = value11;
      const value12 = {key: "existing", labelKey: "misc.share.tab.existing"};
      value10[1] = value12;
      scope[7] = value10;
      return void 0;
    }, env);
  }

  // F19049 · ShareForwardPicker
  function make19049(env) {
    return H.capture(function ShareForwardPicker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r34 = H.scope(env);
            r6 = arg1;
            r14 = r15[0];
            r7 = r15[1];
            r8 = r7[6];
            r2 = void 0;
            r8 = Reflect.apply(r14, r2, [r8]);
            r8 = r8.c;
            r0 = 134;
            r8 = Reflect.apply(r8, r2, [r0]);
            r9 = r6.visible;
            r17 = void 0;
            r34[0] = r17;
            r12 = r6.onCancel;
            r34[1] = r12;
            r16 = r6.onClose;
            r34[2] = r16;
            r30 = r6.deviceGroups;
            r35 = r6.files;
            r34[3] = r35;
            r13 = r6.onForward;
            r34[4] = r13;
            r6 = r7[7];
            r6 = Reflect.apply(r14, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r31 = r6.colors;
            r34[5] = r31;
            r6 = r7[8];
            r6 = Reflect.apply(r14, r2, [r6]);
            r6 = r6.useT;
            r22 = Reflect.apply(r6, r2, []);
            r34[6] = r22;
            r18 = r15[2];
            r10 = r18.useState;
            r6 = "new";
            r10 = Reflect.apply(r10, r2, [r6]);
            r20 = r10;
            r11 = H.begin(r20);
            r10 = r20;
            step = H.next(r11); if (step) { r19 = step.value; } else { r11 = r19 = void 0; };
            r10 = r11;
            r4 = r10 === r2;
            r10 = void 0;
            if (r4) { block = 193; continue; }
            r10 = r19;
          case 193:
            r34[7] = r10;
            r19 = void 0;
            if (r4) { block = 227; continue; }
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r21 = r11;
            r3 = r21 === r2;
            r19 = void 0;
            r4 = r3;
            if (r3) { block = 227; continue; }
            r19 = r20;
            r4 = r3;
          case 227:
            r34[8] = r19;
            if (r4) { block = 237; continue; }
            H.close(r11, false);
          case 237:
            r11 = r18.useState;
            r4 = null;
            r19 = Reflect.apply(r11, r2, [r4]);
            r20 = r19;
            r11 = H.begin(r20);
            r19 = r20;
            step = H.next(r11); if (step) { r19 = step.value; } else { r11 = r19 = void 0; };
            r21 = r11;
            r3 = r21 === r2;
            r21 = void 0;
            if (r3) { block = 277; continue; }
            r21 = r19;
          case 277:
            r34[9] = r21;
            r19 = void 0;
            if (r3) { block = 311; continue; }
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r23 = r11;
            r5 = r23 === r2;
            r19 = void 0;
            r3 = r5;
            if (r5) { block = 311; continue; }
            r19 = r20;
            r3 = r5;
          case 311:
            r34[10] = r19;
            if (r3) { block = 321; continue; }
            H.close(r11, false);
          case 321:
            r11 = r18.useState;
            r3 = false;
            r19 = Reflect.apply(r11, r2, [r3]);
            r23 = r19;
            r11 = H.begin(r23);
            r19 = r23;
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r19 = r11;
            r3 = r19 === r2;
            r19 = void 0;
            if (r3) { block = 361; continue; }
            r19 = r20;
          case 361:
            r20 = void 0;
            if (r3) { block = 391; continue; }
            step = H.next(r11); if (step) { r23 = step.value; } else { r11 = r23 = void 0; };
            r24 = r11;
            r5 = r24 === r2;
            r20 = void 0;
            r3 = r5;
            if (r5) { block = 391; continue; }
            r20 = r23;
            r3 = r5;
          case 391:
            r34[11] = r20;
            if (r3) { block = 401; continue; }
            H.close(r11, false);
          case 401:
            r23 = r8[0];
            r11 = globalThis;
            r25 = H.globalValue("Symbol");
            r20 = r25.for;
            r24 = "react.memo_cache_sentinel";
            r20 = Reflect.apply(r20, r25, [r24]);
            if (r23 === r20) { block = 437; continue; }
            r23 = r8[0];
            block = 448; continue;
          case 437:
            r20 = {};
            r0 = 0;
            r8[r0] = r20;
            r23 = r20;
          case 448:
            r20 = r18.useState;
            r23 = Reflect.apply(r20, r2, [r23]);
            r25 = r23;
            r20 = H.begin(r25);
            r23 = r25;
            step = H.next(r20); if (step) { r23 = step.value; } else { r20 = r23 = void 0; };
            r26 = r20;
            r3 = r26 === r2;
            r29 = void 0;
            if (r3) { block = 486; continue; }
            r29 = r23;
          case 486:
            r34[12] = r29;
            r23 = void 0;
            if (r3) { block = 520; continue; }
            step = H.next(r20); if (step) { r25 = step.value; } else { r20 = r25 = void 0; };
            r26 = r20;
            r5 = r26 === r2;
            r23 = void 0;
            r3 = r5;
            if (r5) { block = 520; continue; }
            r23 = r25;
            r3 = r5;
          case 520:
            r34[13] = r23;
            if (r3) { block = 530; continue; }
            H.close(r20, false);
          case 530:
            r23 = r8[1];
            r25 = H.globalValue("Symbol");
            r20 = r25.for;
            r20 = Reflect.apply(r20, r25, [r24]);
            if (r23 === r20) { block = 560; continue; }
            r20 = r8[1];
            block = 572; continue;
          case 560:
            r23 = {};
            r0 = 1;
            r8[r0] = r23;
            r20 = r23;
          case 572:
            r18 = r18.useState;
            r20 = Reflect.apply(r18, r2, [r20]);
            r25 = r20;
            r18 = H.begin(r25);
            r20 = r25;
            step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
            r23 = r18;
            r3 = r23 === r2;
            r23 = void 0;
            if (r3) { block = 610; continue; }
            r23 = r20;
          case 610:
            r34[14] = r23;
            r20 = void 0;
            if (r3) { block = 644; continue; }
            step = H.next(r18); if (step) { r25 = step.value; } else { r18 = r25 = void 0; };
            r26 = r18;
            r5 = r26 === r2;
            r20 = void 0;
            r3 = r5;
            if (r5) { block = 644; continue; }
            r20 = r25;
            r3 = r5;
          case 644:
            r34[15] = r20;
            if (r3) { block = 654; continue; }
            H.close(r18, false);
          case 654:
            r18 = r8[2];
            if (!(r18 === r31)) { block = 671; continue; }
            r18 = r8[3];
            block = 1543; continue;
          case 671:
            r28 = r15[3];
            r26 = r28.StyleSheet;
            r25 = r26.create;
            r20 = {shell: null, body: null, bodyContent: null, card: null, cardHeader: null, cardTitle: null, cardMeta: null, fileRow: null, fileName: null, fileDetail: null, fileToggle: null, fileToggleText: null, tabs: null, tab: null, tabActive: null, tabText: null, tabTextActive: null, hint: null, deviceRow: null, deviceRowName: null, deviceChevron: null, projectRow: null, projectRowName: null, sessionRow: null, sessionTitle: null, sessionTime: null, moreRow: null, moreRowText: null, listRow: null, deviceName: null, deviceNameActive: null, deviceState: null, deviceStateOffline: null, projectName: null, emptyState: null, headerTextButton: null, headerTextButtonPrimary: null, headerTextButtonText: null};
            r27 = {flex: 1, paddingHorizontal: 20};
            r20.shell = r27;
            r27 = {flex: 1, marginTop: 10};
            r20.body = r27;
            r27 = {paddingBottom: 8};
            r20.bodyContent = r27;
            r27 = {backgroundColor: null, borderRadius: 16, borderCurve: "continuous", borderWidth: null, borderColor: null, paddingHorizontal: 14, paddingTop: 12};
            r32 = r31.cardBg;
            r27.backgroundColor = r32;
            r32 = r28.StyleSheet;
            r32 = r32.hairlineWidth;
            r27.borderWidth = r32;
            r32 = r31.border;
            r27.borderColor = r32;
            r20.card = r27;
            r27 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 2};
            r20.cardHeader = r27;
            r27 = {color: null, fontSize: 14, fontWeight: "700"};
            r32 = r31.text;
            r27.color = r32;
            r20.cardTitle = r27;
            r27 = {color: null, fontSize: 12};
            r32 = r31.textMuted;
            r27.color = r32;
            r20.cardMeta = r27;
            r27 = {flexDirection: "row", alignItems: "center", paddingVertical: 11, borderTopWidth: null, borderTopColor: null};
            r32 = r28.StyleSheet;
            r32 = r32.hairlineWidth;
            r27.borderTopWidth = r32;
            r32 = r31.border;
            r27.borderTopColor = r32;
            r20.fileRow = r27;
            r27 = {flex: 1, minWidth: 0, color: null, fontSize: 14, fontWeight: "600"};
            r32 = r31.text;
            r27.color = r32;
            r20.fileName = r27;
            r27 = {flexShrink: 0, marginLeft: 12, color: null, fontSize: 12};
            r32 = r31.textMuted;
            r27.color = r32;
            r20.fileDetail = r27;
            r27 = {alignItems: "center", paddingVertical: 11, borderTopWidth: null, borderTopColor: null};
            r32 = r28.StyleSheet;
            r32 = r32.hairlineWidth;
            r27.borderTopWidth = r32;
            r32 = r31.border;
            r27.borderTopColor = r32;
            r20.fileToggle = r27;
            r27 = {color: null, fontSize: 13, fontWeight: "600"};
            r32 = r31.primary;
            r27.color = r32;
            r20.fileToggleText = r27;
            r27 = {flexDirection: "row", backgroundColor: null, borderWidth: null, borderColor: null, borderRadius: 12, borderCurve: "continuous", padding: 3, marginTop: 18, marginBottom: 4};
            r32 = r31.cardBg;
            r27.backgroundColor = r32;
            r28 = r28.StyleSheet;
            r28 = r28.hairlineWidth;
            r27.borderWidth = r28;
            r28 = r31.border;
            r27.borderColor = r28;
            r20.tabs = r27;
            r27 = {flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 10};
            r20.tab = r27;
            r27 = {backgroundColor: null};
            r28 = r31.primary;
            r27.backgroundColor = r28;
            r20.tabActive = r27;
            r27 = {color: null, fontSize: 14, fontWeight: "600"};
            r28 = r31.textSecondary;
            r27.color = r28;
            r20.tabText = r27;
            r27 = {color: null};
            r28 = r31.white;
            r27.color = r28;
            r20.tabTextActive = r27;
            r27 = {color: null, fontSize: 12, marginTop: 14, marginBottom: 4};
            r28 = r31.textMuted;
            r27.color = r28;
            r20.hint = r27;
            r27 = {flexDirection: "row", alignItems: "center", gap: 6, height: 40, paddingLeft: 8, paddingRight: 8};
            r20.deviceRow = r27;
            r27 = {flex: 1, minWidth: 0, color: null, fontSize: 14, lineHeight: 20, fontWeight: "600"};
            r28 = r31.text;
            r27.color = r28;
            r20.deviceRowName = r27;
            r27 = {alignItems: "center", justifyContent: "center", width: 16};
            r20.deviceChevron = r27;
            r27 = {flexDirection: "row", alignItems: "center", gap: 6, height: 30, marginTop: 2, paddingLeft: 22, paddingRight: 8};
            r20.projectRow = r27;
            r27 = {flex: 1, minWidth: 0, color: null, fontSize: 13, lineHeight: 18, fontWeight: "500"};
            r28 = r31.textSecondary;
            r27.color = r28;
            r20.projectRowName = r27;
            r27 = {flexDirection: "row", alignItems: "center", gap: 6, minHeight: 38, paddingLeft: 36, paddingRight: 8, borderRadius: 8, borderCurve: "continuous"};
            r20.sessionRow = r27;
            r27 = {flex: 1, minWidth: 0, color: null, fontSize: 14, lineHeight: 20};
            r28 = r31.text;
            r27.color = r28;
            r20.sessionTitle = r27;
            r27 = {marginLeft: 8, color: null, fontSize: 11, lineHeight: 15};
            r28 = r31.textMuted;
            r27.color = r28;
            r20.sessionTime = r27;
            r27 = {height: 30, justifyContent: "center", paddingLeft: 36, paddingRight: 8};
            r20.moreRow = r27;
            r27 = {color: null, fontSize: 12, lineHeight: 16, fontWeight: "600"};
            r28 = r31.primary;
            r27.color = r28;
            r20.moreRowText = r27;
            r27 = {flexDirection: "row", alignItems: "center", gap: 6, height: 34, borderRadius: 8, borderCurve: "continuous", paddingHorizontal: 8};
            r20.listRow = r27;
            r27 = {flex: 1, minWidth: 0, color: null, fontSize: 13, lineHeight: 19, fontWeight: "700"};
            r28 = r31.text;
            r27.color = r28;
            r20.deviceName = r27;
            r27 = {color: null};
            r28 = r31.primary;
            r27.color = r28;
            r20.deviceNameActive = r27;
            r27 = {marginLeft: 8, color: null, fontSize: 11, lineHeight: 15};
            r28 = r31.success;
            r27.color = r28;
            r20.deviceState = r27;
            r27 = {color: null};
            r28 = r31.textMuted;
            r27.color = r28;
            r20.deviceStateOffline = r27;
            r27 = {flex: 1, minWidth: 0, color: null, fontSize: 14, lineHeight: 20};
            r28 = r31.text;
            r27.color = r28;
            r20.projectName = r27;
            r27 = {color: null, fontSize: 13, paddingVertical: 16};
            r28 = r31.textMuted;
            r27.color = r28;
            r20.emptyState = r27;
            r27 = {height: 34, paddingHorizontal: 8, alignItems: "center", justifyContent: "center"};
            r20.headerTextButton = r27;
            r27 = {color: null, fontSize: 14, fontWeight: "600"};
            r28 = r31.primary;
            r27.color = r28;
            r20.headerTextButtonPrimary = r27;
            r27 = {color: null, fontSize: 14, fontWeight: "600"};
            r28 = r31.textSecondary;
            r27.color = r28;
            r20.headerTextButtonText = r27;
            r20 = Reflect.apply(r25, r26, [r20]);
            r0 = 2;
            r8[r0] = r31;
            r0 = 3;
            r8[r0] = r20;
            r18 = r20;
          case 1543:
            r34[16] = r18;
            r20 = r8[4];
            if (!(r20 === r30)) { block = 1569; continue; }
            r20 = r8[5];
            if (!(r20 === r21)) { block = 1569; continue; }
            r33 = r8[6];
            block = 1618; continue;
          case 1569:
            if (r21 === r4) { block = 1590; continue; }
            r25 = r30.find;
            r20 = make29977(r34);
            r20 = Reflect.apply(r25, r30, [r20]);
            block = 1594; continue;
          case 1590:
            r20 = r30[0];
          case 1594:
            r0 = 4;
            r8[r0] = r30;
            r0 = 5;
            r8[r0] = r21;
            r0 = 6;
            r8[r0] = r20;
            r33 = r20;
          case 1618:
            r3 = r33 == r4;
            r32 = void 0;
            if (r3) { block = 1632; continue; }
            r32 = r33.deviceId;
          case 1632:
            r34[17] = r32;
            r20 = r8[7];
            if (!(r20 === r33)) { block = 1661; continue; }
            r20 = r8[8];
            if (!(r20 === r22)) { block = 1661; continue; }
            r26 = r8[9];
            block = 2061; continue;
          case 1661:
            r34[18] = r33;
            if (r33) { block = 1717; continue; }
            r21 = r8[10];
            r25 = H.globalValue("Symbol");
            r20 = r25.for;
            r20 = Reflect.apply(r20, r25, [r24]);
            if (r21 === r20) { block = 1698; continue; }
            r20 = r8[10];
            block = 1712; continue;
          case 1698:
            r21 = [];
            r0 = 10;
            r8[r0] = r21;
            r20 = r21;
          case 1712:
            block = 2037; continue;
          case 1717:
            r25 = r8[11];
            r21 = r33.deviceId;
            if (!(r25 === r21)) { block = 1744; continue; }
            r21 = r8[12];
            if (!(r21 === r22)) { block = 1744; continue; }
            r27 = r8[13];
            block = 1778; continue;
          case 1744:
            r21 = make29978(r34);
            r25 = r33.deviceId;
            r0 = 11;
            r8[r0] = r25;
            r0 = 12;
            r8[r0] = r22;
            r0 = 13;
            r8[r0] = r21;
            r27 = r21;
          case 1778:
            r28 = r33.groups;
            r25 = r28.filter;
            r21 = r15[13];
            r25 = Reflect.apply(r25, r28, [r21]);
            r21 = r25.map;
            r21 = Reflect.apply(r21, r25, [r27]);
            r25 = r21.length;
            r0 = 0;
            if (r25 > r0) { block = 2007; continue; }
            r36 = r33.deviceId;
            r25 = H.globalValue("HermesInternal");
            r28 = r25.concat;
            r27 = ":default";
            r25 = "new:";
            r36 = Reflect.apply(r28, r25, [r36, r27]);
            r27 = r33.deviceId;
            r25 = r8[14];
            if (!(r25 === r22)) { block = 1875; continue; }
            r28 = r8[15];
            block = 1901; continue;
          case 1875:
            r25 = "misc.share.unspecifiedProject";
            r25 = Reflect.apply(r22, r2, [r25]);
            r1 = 14;
            r8[r1] = r22;
            r1 = 15;
            r8[r1] = r25;
            r28 = r25;
          case 1901:
            r37 = r8[16];
            r25 = r33.deviceId;
            if (!(r37 === r25)) { block = 1936; continue; }
            r25 = r8[17];
            if (!(r25 === r36)) { block = 1936; continue; }
            r25 = r8[18];
            if (!(r25 === r28)) { block = 1936; continue; }
            r25 = r8[19];
            block = 2002; continue;
          case 1936:
            r37 = {key: null, deviceId: null, projectName: null, landing: true};
            r37.key = r36;
            r37.deviceId = r27;
            r37.projectName = r28;
            r27 = [];
            r27[0] = r37;
            r37 = r33.deviceId;
            r1 = 16;
            r8[r1] = r37;
            r1 = 17;
            r8[r1] = r36;
            r1 = 18;
            r8[r1] = r28;
            r1 = 19;
            r8[r1] = r27;
            r25 = r27;
          case 2002:
            r20 = r25;
            block = 2037; continue;
          case 2007:
            r27 = [];
            r53 = r27;
            r52 = r21;
            r51 = 0;
            r0 = H.append(r53, r52, r51);
            r25 = r27.sort;
            r21 = r15[12];
            r20 = Reflect.apply(r25, r27, [r21]);
          case 2037:
            r0 = 7;
            r8[r0] = r33;
            r0 = 8;
            r8[r0] = r22;
            r0 = 9;
            r8[r0] = r20;
            r26 = r20;
          case 2061:
            r20 = r8[20];
            if (!(r20 === r30)) { block = 2083; continue; }
            r20 = r8[21];
            if (!(r20 === r22)) { block = 2083; continue; }
            r28 = r8[22];
            block = 2167; continue;
          case 2083:
            r20 = r8[23];
            if (!(r20 === r22)) { block = 2097; continue; }
            r21 = r8[24];
            block = 2119; continue;
          case 2097:
            r20 = make29979(r34);
            r0 = 23;
            r8[r0] = r22;
            r0 = 24;
            r8[r0] = r20;
            r21 = r20;
          case 2119:
            r20 = r30.map;
            r25 = Reflect.apply(r20, r30, [r21]);
            r21 = r25.filter;
            r20 = r15[10];
            r20 = Reflect.apply(r21, r25, [r20]);
            r0 = 20;
            r8[r0] = r30;
            r0 = 21;
            r8[r0] = r22;
            r0 = 22;
            r8[r0] = r20;
            r28 = r20;
          case 2167:
            r21 = r8[25];
            r25 = H.globalValue("Symbol");
            r20 = r25.for;
            r20 = Reflect.apply(r20, r25, [r24]);
            if (r21 === r20) { block = 2197; continue; }
            r20 = r8[25];
            block = 2212; continue;
          case 2197:
            r21 = make29980(r34);
            r0 = 25;
            r8[r0] = r21;
            r20 = r21;
          case 2212:
            r34[19] = r20;
            r20 = r8[26];
            r21 = H.globalValue("Symbol");
            r11 = r21.for;
            r11 = Reflect.apply(r11, r21, [r24]);
            if (r20 === r11) { block = 2246; continue; }
            r11 = r8[26];
            block = 2261; continue;
          case 2246:
            r20 = make29981(r34);
            r0 = 26;
            r8[r0] = r20;
            r11 = r20;
          case 2261:
            r34[20] = r11;
            r11 = r8[27];
            if (!(r11 === r17)) { block = 2279; continue; }
            r21 = r8[28];
            block = 2301; continue;
          case 2279:
            r11 = make29982(r34);
            r0 = 27;
            r8[r0] = r17;
            r0 = 28;
            r8[r0] = r11;
            r21 = r11;
          case 2301:
            r11 = r8[29];
            if (!(r11 === r12)) { block = 2315; continue; }
            r24 = r8[30];
            block = 2337; continue;
          case 2315:
            r11 = make29983(r34);
            r0 = 29;
            r8[r0] = r12;
            r0 = 30;
            r8[r0] = r11;
            r24 = r11;
          case 2337:
            r11 = r8[31];
            if (!(r11 === r16)) { block = 2351; continue; }
            r11 = r8[32];
            block = 2373; continue;
          case 2351:
            r12 = make29984(r34);
            r0 = 31;
            r8[r0] = r16;
            r0 = 32;
            r8[r0] = r12;
            r11 = r12;
          case 2373:
            r34[21] = r11;
            r12 = r8[33];
            if (!(r12 === r11)) { block = 2407; continue; }
            r12 = r8[34];
            if (!(r12 === r35)) { block = 2407; continue; }
            r12 = r8[35];
            if (!(r12 === r13)) { block = 2407; continue; }
            r27 = r8[36];
            block = 2443; continue;
          case 2407:
            r12 = make29985(r34);
            r0 = 33;
            r8[r0] = r11;
            r0 = 34;
            r8[r0] = r35;
            r0 = 35;
            r8[r0] = r13;
            r0 = 36;
            r8[r0] = r12;
            r27 = r12;
          case 2443:
            r34[22] = r27;
            r12 = r7[10];
            r12 = Reflect.apply(r14, r2, [r12]);
            r13 = r12.useHardwareBack;
            r12 = void 0;
            if (!r9) { block = 2470; continue; }
            r12 = r11;
          case 2470:
            r12 = Reflect.apply(r13, r2, [r12]);
            r12 = r7[11];
            r12 = Reflect.apply(r14, r2, [r12]);
            r13 = r12.useEdgeBackGesture;
            r12 = void 0;
            if (!r9) { block = 2498; continue; }
            r12 = r11;
          case 2498:
            r11 = r7[11];
            r11 = Reflect.apply(r14, r2, [r11]);
            r11 = r11.EDGE_BACK_SLIDE;
            r17 = Reflect.apply(r13, r2, [r12, r11]);
            r11 = r8[37];
            if (!(r11 === r22)) { block = 2533; continue; }
            r13 = r8[38];
            block = 2559; continue;
          case 2533:
            r11 = "misc.share.title";
            r11 = Reflect.apply(r22, r2, [r11]);
            r0 = 37;
            r8[r0] = r22;
            r0 = 38;
            r8[r0] = r11;
            r13 = r11;
          case 2559:
            r12 = null;
            r37 = r18.headerTextButton;
            r11 = r8[51];
            if (!(r11 === r22)) { block = 2581; continue; }
            r21 = r8[52];
            block = 2607; continue;
          case 2581:
            r11 = "common.cancel";
            r11 = Reflect.apply(r22, r2, [r11]);
            r0 = 51;
            r8[r0] = r22;
            r0 = 52;
            r8[r0] = r11;
            r21 = r11;
          case 2607:
            r38 = r18.headerTextButtonText;
            r11 = r8[53];
            if (!(r11 === r22)) { block = 2627; continue; }
            r16 = r8[54];
            block = 2653; continue;
          case 2627:
            r11 = "common.cancel";
            r11 = Reflect.apply(r22, r2, [r11]);
            r0 = 53;
            r8[r0] = r22;
            r0 = 54;
            r8[r0] = r11;
            r16 = r11;
          case 2653:
            r20 = r8[55];
            r11 = r18.headerTextButtonText;
            if (!(r20 === r11)) { block = 2681; continue; }
            r11 = r8[56];
            if (!(r11 === r16)) { block = 2681; continue; }
            r20 = r8[57];
            block = 2749; continue;
          case 2681:
            r11 = r15[5];
            r36 = r11.jsx;
            r11 = r15[4];
            r25 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r38;
            r11.children = r16;
            r11 = Reflect.apply(r36, r2, [r25, r11]);
            r25 = r18.headerTextButtonText;
            r0 = 55;
            r8[r0] = r25;
            r0 = 56;
            r8[r0] = r16;
            r0 = 57;
            r8[r0] = r11;
            r20 = r11;
          case 2749:
            r11 = r8[58];
            if (!(r11 === r24)) { block = 2793; continue; }
            r16 = r8[59];
            r11 = r18.headerTextButton;
            if (!(r16 === r11)) { block = 2793; continue; }
            r11 = r8[60];
            if (!(r11 === r21)) { block = 2793; continue; }
            r11 = r8[61];
            if (!(r11 === r20)) { block = 2793; continue; }
            r11 = r8[62];
            block = 2887; continue;
          case 2793:
            r16 = r15[5];
            r36 = r16.jsx;
            r16 = r15[3];
            r25 = r16.Pressable;
            r16 = {onPress: null, hitSlop: 6, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r16.onPress = r24;
            r16.style = r37;
            r16.accessibilityLabel = r21;
            r16.children = r20;
            r16 = Reflect.apply(r36, r2, [r25, r16]);
            r0 = 58;
            r8[r0] = r24;
            r24 = r18.headerTextButton;
            r0 = 59;
            r8[r0] = r24;
            r0 = 60;
            r8[r0] = r21;
            r0 = 61;
            r8[r0] = r20;
            r0 = 62;
            r8[r0] = r16;
            r11 = r16;
          case 2887:
            r21 = r18.shell;
            r25 = r18.body;
            r24 = r18.bodyContent;
            r16 = r8[63];
            if (!(r16 === r35)) { block = 3071; continue; }
            r16 = r8[64];
            if (!(r16 === r19)) { block = 3071; continue; }
            r20 = r8[65];
            r16 = r18.card;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[66];
            r16 = r18.cardHeader;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[67];
            r16 = r18.cardMeta;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[68];
            r16 = r18.cardTitle;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[69];
            r16 = r18.fileDetail;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[70];
            r16 = r18.fileName;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[71];
            r16 = r18.fileRow;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[72];
            r16 = r18.fileToggle;
            if (!(r20 === r16)) { block = 3071; continue; }
            r20 = r8[73];
            r16 = r18.fileToggleText;
            if (!(r20 === r16)) { block = 3071; continue; }
            r16 = r8[74];
            if (!(r16 === r22)) { block = 3071; continue; }
            r20 = r8[75];
            block = 3678; continue;
          case 3071:
            r16 = r35.length;
            r0 = 0;
            r3 = r16 > r0;
            r16 = null;
            if (!r3) { block = 3531; continue; }
            r45 = r15[5];
            r38 = r45.jsxs;
            r41 = r15[3];
            r37 = r41.View;
            r36 = {style: null, children: null};
            r39 = r18.card;
            r36.style = r39;
            r42 = r45.jsxs;
            r40 = r41.View;
            r39 = {style: null, children: null};
            r43 = r18.cardHeader;
            r39.style = r43;
            r47 = r45.jsx;
            r44 = r15[4];
            r46 = r44.default;
            r43 = {style: null, children: null};
            r48 = r18.cardTitle;
            r43.style = r48;
            r48 = "misc.share.received";
            r48 = Reflect.apply(r22, r2, [r48]);
            r43.children = r48;
            r46 = Reflect.apply(r47, r2, [r46, r43]);
            r43 = [];
            r43[0] = r46;
            r48 = r45.jsx;
            r47 = r44.default;
            r46 = {style: null, children: null};
            r49 = r18.cardMeta;
            r46.style = r49;
            r50 = {count: null};
            r49 = r35.length;
            r50.count = r49;
            r49 = "misc.share.fileCount";
            r49 = Reflect.apply(r22, r2, [r49, r50]);
            r46.children = r49;
            r46 = Reflect.apply(r48, r2, [r47, r46]);
            r43[1] = r46;
            r39.children = r43;
            r40 = Reflect.apply(r42, r2, [r40, r39]);
            r39 = [];
            r39[0] = r40;
            r43 = r35;
            if (r19) { block = 3310; continue; }
            r40 = r35.slice;
            r3 = r15[6];
            r43 = Reflect.apply(r40, r35, [r0, r3]);
          case 3310:
            r42 = r43.map;
            r40 = make29986(r34);
            r40 = Reflect.apply(r42, r43, [r40]);
            r39[1] = r40;
            r40 = r35.length;
            r3 = r15[6];
            r3 = r40 > r3;
            r40 = null;
            if (!r3) { block = 3517; continue; }
            r43 = r45.jsx;
            r42 = r41.Pressable;
            r41 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r46 = r18.fileToggle;
            r41.style = r46;
            r46 = make29987(r34);
            r41.onPress = r46;
            if (r19) { block = 3419; continue; }
            r47 = {count: null};
            r46 = r35.length;
            r47.count = r46;
            r46 = "misc.share.expandFiles";
            r46 = Reflect.apply(r22, r2, [r46, r47]);
            block = 3428; continue;
          case 3419:
            r47 = "misc.share.collapseFiles";
            r46 = Reflect.apply(r22, r2, [r47]);
          case 3428:
            r41.accessibilityLabel = r46;
            r46 = r45.jsx;
            r45 = r44.default;
            r44 = {style: null, children: null};
            r47 = r18.fileToggleText;
            r44.style = r47;
            if (r19) { block = 3488; continue; }
            r48 = {count: null};
            r47 = r35.length;
            r48.count = r47;
            r47 = "misc.share.expandFiles";
            r47 = Reflect.apply(r22, r2, [r47, r48]);
            block = 3497; continue;
          case 3488:
            r48 = "misc.share.collapseFiles";
            r47 = Reflect.apply(r22, r2, [r48]);
          case 3497:
            r44.children = r47;
            r44 = Reflect.apply(r46, r2, [r45, r44]);
            r41.children = r44;
            r40 = Reflect.apply(r43, r2, [r42, r41]);
          case 3517:
            r39[2] = r40;
            r36.children = r39;
            r16 = Reflect.apply(r38, r2, [r37, r36]);
          case 3531:
            r0 = 63;
            r8[r0] = r35;
            r0 = 64;
            r8[r0] = r19;
            r19 = r18.card;
            r0 = 65;
            r8[r0] = r19;
            r19 = r18.cardHeader;
            r0 = 66;
            r8[r0] = r19;
            r19 = r18.cardMeta;
            r0 = 67;
            r8[r0] = r19;
            r19 = r18.cardTitle;
            r0 = 68;
            r8[r0] = r19;
            r19 = r18.fileDetail;
            r0 = 69;
            r8[r0] = r19;
            r19 = r18.fileName;
            r0 = 70;
            r8[r0] = r19;
            r19 = r18.fileRow;
            r0 = 71;
            r8[r0] = r19;
            r19 = r18.fileToggle;
            r0 = 72;
            r8[r0] = r19;
            r19 = r18.fileToggleText;
            r0 = 73;
            r8[r0] = r19;
            r0 = 74;
            r8[r0] = r22;
            r0 = 75;
            r8[r0] = r16;
            r20 = r16;
          case 3678:
            r38 = r18.tabs;
            r19 = r8[76];
            r16 = r18.tab;
            if (!(r19 === r16)) { block = 3762; continue; }
            r19 = r8[77];
            r16 = r18.tabActive;
            if (!(r19 === r16)) { block = 3762; continue; }
            r19 = r8[78];
            r16 = r18.tabText;
            if (!(r19 === r16)) { block = 3762; continue; }
            r19 = r8[79];
            r16 = r18.tabTextActive;
            if (!(r19 === r16)) { block = 3762; continue; }
            r16 = r8[80];
            if (!(r16 === r22)) { block = 3762; continue; }
            r16 = r8[81];
            if (!(r16 === r10)) { block = 3762; continue; }
            r35 = r8[82];
            block = 3857; continue;
          case 3762:
            r36 = r15[7];
            r19 = r36.map;
            r16 = make29988(r34);
            r16 = Reflect.apply(r19, r36, [r16]);
            r19 = r18.tab;
            r0 = 76;
            r8[r0] = r19;
            r19 = r18.tabActive;
            r0 = 77;
            r8[r0] = r19;
            r19 = r18.tabText;
            r0 = 78;
            r8[r0] = r19;
            r19 = r18.tabTextActive;
            r0 = 79;
            r8[r0] = r19;
            r0 = 80;
            r8[r0] = r22;
            r0 = 81;
            r8[r0] = r10;
            r0 = 82;
            r8[r0] = r16;
            r35 = r16;
          case 3857:
            r19 = r8[83];
            r16 = r18.tabs;
            if (!(r19 === r16)) { block = 3885; continue; }
            r16 = r8[84];
            if (!(r16 === r35)) { block = 3885; continue; }
            r19 = r8[85];
            block = 3953; continue;
          case 3885:
            r16 = r15[5];
            r37 = r16.jsx;
            r16 = r15[3];
            r36 = r16.View;
            r16 = {style: null, children: null};
            r16.style = r38;
            r16.children = r35;
            r16 = Reflect.apply(r37, r2, [r36, r16]);
            r36 = r18.tabs;
            r0 = 83;
            r8[r0] = r36;
            r0 = 84;
            r8[r0] = r35;
            r0 = 85;
            r8[r0] = r16;
            r19 = r16;
          case 3953:
            r16 = r8[86];
            if (!(r16 === r33)) { block = 4361; continue; }
            r16 = r8[87];
            if (!(r16 === r32)) { block = 4361; continue; }
            r16 = r8[88];
            if (!(r16 === r31)) { block = 4361; continue; }
            r16 = r8[89];
            if (!(r16 === r30)) { block = 4361; continue; }
            r16 = r8[90];
            if (!(r16 === r29)) { block = 4361; continue; }
            r16 = r8[91];
            if (!(r16 === r28)) { block = 4361; continue; }
            r16 = r8[92];
            if (!(r16 === r27)) { block = 4361; continue; }
            r16 = r8[93];
            if (!(r16 === r26)) { block = 4361; continue; }
            r16 = r8[94];
            if (!(r16 === r23)) { block = 4361; continue; }
            r35 = r8[95];
            r16 = r18.deviceChevron;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[96];
            r16 = r18.deviceName;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[97];
            r16 = r18.deviceNameActive;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[98];
            r16 = r18.deviceRow;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[99];
            r16 = r18.deviceRowName;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[100];
            r16 = r18.deviceState;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[101];
            r16 = r18.deviceStateOffline;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[102];
            r16 = r18.emptyState;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[103];
            r16 = r18.hint;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[104];
            r16 = r18.listRow;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[105];
            r16 = r18.moreRow;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[106];
            r16 = r18.moreRowText;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[107];
            r16 = r18.projectName;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[108];
            r16 = r18.projectRow;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[109];
            r16 = r18.projectRowName;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[110];
            r16 = r18.sessionRow;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[111];
            r16 = r18.sessionTime;
            if (!(r35 === r16)) { block = 4361; continue; }
            r35 = r8[112];
            r16 = r18.sessionTitle;
            if (!(r35 === r16)) { block = 4361; continue; }
            r16 = r8[113];
            if (!(r16 === r22)) { block = 4361; continue; }
            r16 = r8[114];
            if (!(r16 === r10)) { block = 4361; continue; }
            r16 = r8[115];
            block = 5157; continue;
          case 4361:
            if (r10 === r6) { block = 4536; continue; }
            r38 = r15[5];
            r36 = r38.jsxs;
            r35 = r38.Fragment;
            r40 = r38.jsx;
            r6 = r15[4];
            r39 = r6.default;
            r37 = {style: null, children: null};
            r41 = r18.hint;
            r37.style = r41;
            r41 = "misc.share.section.recent";
            r41 = Reflect.apply(r22, r2, [r41]);
            r37.children = r41;
            r39 = Reflect.apply(r40, r2, [r39, r37]);
            r37 = [];
            r37[0] = r39;
            r39 = r28.length;
            r0 = 0;
            if (r39 > r0) { block = 4496; continue; }
            r39 = r38.jsx;
            r38 = r6.default;
            r6 = {style: null, children: null};
            r40 = r18.emptyState;
            r6.style = r40;
            r40 = "misc.share.empty.noSession";
            r40 = Reflect.apply(r22, r2, [r40]);
            r6.children = r40;
            r38 = Reflect.apply(r39, r2, [r38, r6]);
            block = 4511; continue;
          case 4496:
            r39 = r28.map;
            r6 = make29991(r34);
            r38 = Reflect.apply(r39, r28, [r6]);
          case 4511:
            r6 = {children: null};
            r37[1] = r38;
            r6.children = r37;
            r6 = Reflect.apply(r36, r2, [r35, r6]);
            block = 4837; continue;
          case 4536:
            r39 = r15[5];
            r36 = r39.jsxs;
            r35 = r39.Fragment;
            r37 = r30.length;
            r0 = 1;
            if (r37 > r0) { block = 4583; continue; }
            r37 = r30.length;
            r0 = 0;
            r3 = r37 > r0;
            r38 = null;
            if (!r3) { block = 4684; continue; }
            r38 = null;
            if (r33) { block = 4684; continue; }
          case 4583:
            r41 = r39.jsxs;
            r40 = r39.Fragment;
            r37 = {children: null};
            r44 = r39.jsx;
            r42 = r15[4];
            r43 = r42.default;
            r42 = {style: null, children: null};
            r45 = r18.hint;
            r42.style = r45;
            r45 = "misc.share.section.device";
            r45 = Reflect.apply(r22, r2, [r45]);
            r42.children = r45;
            r43 = Reflect.apply(r44, r2, [r43, r42]);
            r42 = [];
            r42[0] = r43;
            r44 = r30.map;
            r43 = make29989(r34);
            r43 = Reflect.apply(r44, r30, [r43]);
            r42[1] = r43;
            r37.children = r42;
            r38 = Reflect.apply(r41, r2, [r40, r37]);
          case 4684:
            r37 = [];
            r37[0] = r38;
            r42 = r39.jsx;
            r38 = r15[4];
            r41 = r38.default;
            r40 = {style: null, children: null};
            r43 = r18.hint;
            r40.style = r43;
            r43 = "misc.share.section.project";
            r43 = Reflect.apply(r22, r2, [r43]);
            r40.children = r43;
            r40 = Reflect.apply(r42, r2, [r41, r40]);
            r37[1] = r40;
            r40 = r26.length;
            r0 = 0;
            if (r40 > r0) { block = 4802; continue; }
            r40 = r39.jsx;
            r39 = r38.default;
            r38 = {style: null, children: null};
            r41 = r18.emptyState;
            r38.style = r41;
            r41 = "misc.share.empty.noProject";
            r41 = Reflect.apply(r22, r2, [r41]);
            r38.children = r41;
            r38 = Reflect.apply(r40, r2, [r39, r38]);
            block = 4817; continue;
          case 4802:
            r39 = r26.map;
            r34 = make29990(r34);
            r38 = Reflect.apply(r39, r26, [r34]);
          case 4817:
            r34 = {children: null};
            r37[2] = r38;
            r34.children = r37;
            r6 = Reflect.apply(r36, r2, [r35, r34]);
          case 4837:
            r0 = 86;
            r8[r0] = r33;
            r0 = 87;
            r8[r0] = r32;
            r0 = 88;
            r8[r0] = r31;
            r0 = 89;
            r8[r0] = r30;
            r0 = 90;
            r8[r0] = r29;
            r0 = 91;
            r8[r0] = r28;
            r0 = 92;
            r8[r0] = r27;
            r0 = 93;
            r8[r0] = r26;
            r0 = 94;
            r8[r0] = r23;
            r23 = r18.deviceChevron;
            r0 = 95;
            r8[r0] = r23;
            r23 = r18.deviceName;
            r0 = 96;
            r8[r0] = r23;
            r23 = r18.deviceNameActive;
            r0 = 97;
            r8[r0] = r23;
            r23 = r18.deviceRow;
            r0 = 98;
            r8[r0] = r23;
            r23 = r18.deviceRowName;
            r0 = 99;
            r8[r0] = r23;
            r23 = r18.deviceState;
            r0 = 100;
            r8[r0] = r23;
            r23 = r18.deviceStateOffline;
            r0 = 101;
            r8[r0] = r23;
            r23 = r18.emptyState;
            r0 = 102;
            r8[r0] = r23;
            r23 = r18.hint;
            r0 = 103;
            r8[r0] = r23;
            r23 = r18.listRow;
            r0 = 104;
            r8[r0] = r23;
            r23 = r18.moreRow;
            r0 = 105;
            r8[r0] = r23;
            r23 = r18.moreRowText;
            r0 = 106;
            r8[r0] = r23;
            r23 = r18.projectName;
            r0 = 107;
            r8[r0] = r23;
            r23 = r18.projectRow;
            r0 = 108;
            r8[r0] = r23;
            r23 = r18.projectRowName;
            r0 = 109;
            r8[r0] = r23;
            r23 = r18.sessionRow;
            r0 = 110;
            r8[r0] = r23;
            r23 = r18.sessionTime;
            r0 = 111;
            r8[r0] = r23;
            r23 = r18.sessionTitle;
            r0 = 112;
            r8[r0] = r23;
            r0 = 113;
            r8[r0] = r22;
            r0 = 114;
            r8[r0] = r10;
            r0 = 115;
            r8[r0] = r6;
            r16 = r6;
          case 5157:
            r10 = r8[116];
            r6 = r18.body;
            if (!(r10 === r6)) { block = 5214; continue; }
            r10 = r8[117];
            r6 = r18.bodyContent;
            if (!(r10 === r6)) { block = 5214; continue; }
            r6 = r8[118];
            if (!(r6 === r20)) { block = 5214; continue; }
            r6 = r8[119];
            if (!(r6 === r19)) { block = 5214; continue; }
            r6 = r8[120];
            if (!(r6 === r16)) { block = 5214; continue; }
            r10 = r8[121];
            block = 5333; continue;
          case 5214:
            r6 = r15[5];
            r23 = r6.jsxs;
            r6 = r15[3];
            r22 = r6.ScrollView;
            r6 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r6.style = r25;
            r6.contentContainerStyle = r24;
            r24 = [];
            r24[0] = r20;
            r24[1] = r19;
            r24[2] = r16;
            r6.children = r24;
            r6 = Reflect.apply(r23, r2, [r22, r6]);
            r22 = r18.body;
            r0 = 116;
            r8[r0] = r22;
            r22 = r18.bodyContent;
            r0 = 117;
            r8[r0] = r22;
            r0 = 118;
            r8[r0] = r20;
            r0 = 119;
            r8[r0] = r19;
            r0 = 120;
            r8[r0] = r16;
            r0 = 121;
            r8[r0] = r6;
            r10 = r6;
          case 5333:
            r16 = r8[122];
            r6 = r18.shell;
            if (!(r16 === r6)) { block = 5361; continue; }
            r6 = r8[123];
            if (!(r6 === r10)) { block = 5361; continue; }
            r16 = r8[124];
            block = 5429; continue;
          case 5361:
            r6 = r15[5];
            r20 = r6.jsx;
            r6 = r15[3];
            r19 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r21;
            r6.children = r10;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r18 = r18.shell;
            r0 = 122;
            r8[r0] = r18;
            r0 = 123;
            r8[r0] = r10;
            r0 = 124;
            r8[r0] = r6;
            r16 = r6;
          case 5429:
            r6 = r8[125];
            if (!(r6 === r17)) { block = 5451; continue; }
            r6 = r8[126];
            if (!(r6 === r16)) { block = 5451; continue; }
            r10 = r8[127];
            block = 5519; continue;
          case 5451:
            r6 = r15[5];
            r19 = r6.jsx;
            r6 = r7[17];
            r6 = Reflect.apply(r14, r2, [r6]);
            r18 = r6.GestureDetector;
            r6 = {gesture: null, children: null};
            r6.gesture = r17;
            r6.children = r16;
            r6 = Reflect.apply(r19, r2, [r18, r6]);
            r0 = 125;
            r8[r0] = r17;
            r0 = 126;
            r8[r0] = r16;
            r0 = 127;
            r8[r0] = r6;
            r10 = r6;
          case 5519:
            r6 = r8[128];
            if (!(r6 === r13)) { block = 5565; continue; }
            r6 = r8[129];
            if (!(r6 === r12)) { block = 5565; continue; }
            r6 = r8[130];
            if (!(r6 === r11)) { block = 5565; continue; }
            r6 = r8[131];
            if (!(r6 === r10)) { block = 5565; continue; }
            r6 = r8[132];
            if (!(r6 === r9)) { block = 5565; continue; }
            r6 = r8[133];
            block = 5670; continue;
          case 5565:
            r15 = r15[5];
            r15 = r15.jsx;
            r7 = r7[18];
            r7 = Reflect.apply(r14, r2, [r7]);
            r14 = r7.ShellOverlay;
            r7 = {visible: null, title: null, left: null, right: null, children: null};
            r7.visible = r9;
            r7.title = r13;
            r7.left = r12;
            r7.right = r11;
            r7.children = r10;
            r7 = Reflect.apply(r15, r2, [r14, r7]);
            r0 = 128;
            r8[r0] = r13;
            r0 = 129;
            r8[r0] = r12;
            r0 = 130;
            r8[r0] = r11;
            r0 = 131;
            r8[r0] = r10;
            r0 = 132;
            r8[r0] = r9;
            r0 = 133;
            r8[r0] = r7;
            r6 = r7;
          case 5670:
            return r6;
        }
      }
    }, env);
  }

  // F19050 · _temp6
  function make19050(env) {
    return H.capture(function _temp6(arg1) {
      return !arg1;
    }, env);
  }

  // F19051 · _temp5
  function make19051(env) {
    return H.capture(function _temp5(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F19052 · _temp4
  function make19052(env) {
    return H.capture(function _temp4(arg1) {
      const get_projects = arg1.projects;
      const get_length = get_projects.length;
      return get_length > 0;
    }, env);
  }

  // F19053 · _temp3
  function make19053(env) {
    return H.capture(function _temp3(arg1) {
      const get_sessions = arg1.sessions;
      const get_length = get_sessions.length;
      return get_length > 0;
    }, env);
  }

  // F19054 · _temp2
  function make19054(env) {
    return H.capture(function _temp2(arg1, arg2) {
      const global_Number = H.globalValue("Number");
      const global_Boolean = H.globalValue("Boolean");
      const get_landing = arg2.landing;
      const value = global_Boolean(get_landing);
      const value2 = global_Number(value);
      const global_Number2 = H.globalValue("Number");
      const global_Boolean2 = H.globalValue("Boolean");
      const get_landing2 = arg1.landing;
      const value3 = global_Boolean2(get_landing2);
      const value4 = global_Number2(value3);
      return value2 - value4;
    }, env);
  }

  // F19055 · _temp
  function make19055(env) {
    return H.capture(function _temp(arg1) {
      return arg1.registered;
    }, env);
  }

  // F29977
  function make29977(env) {
    return H.capture(function fn29977(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[9];
      return get_deviceId === value;
    }, env);
  }

  // F29978 · _t2
  function make29978(env) {
    return H.capture(function _t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = arg1;
      r1 = {key: null, deviceId: null, cwd: null, workspaceId: null, projectName: null, landing: null};
      r2 = r3[18];
      r9 = r2.deviceId;
      r8 = r4.key;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = ":";
      r5 = "new:";
      r5 = Reflect.apply(r7, r5, [r9, r6, r8]);
      r1.key = r5;
      r2 = r2.deviceId;
      r1.deviceId = r2;
      r2 = r4.cwd;
      r1.cwd = r2;
      r2 = r4.workspaceId;
      r1.workspaceId = r2;
      r2 = r4.nameKey;
      if (!(r2)) {
        r2 = r4.name;
      } else {
        r5 = r3[6];
        r3 = r4.nameKey;
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r3]);
      }
      r1.projectName = r2;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.isDefaultWorkspace;
      r2 = {path: null, title: null};
      r5 = r4.cwd;
      r2.path = r5;
      r4 = r4.name;
      r2.title = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.landing = r2;
      return r1;
    }, env);
  }

  // F29979 · _t7
  function make29979(env) {
    return H.capture(function _t7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r0 = {deviceId: null, label: null, hostPlatform: null, projects: null};
      r3 = r2.deviceId;
      r0.deviceId = r3;
      r3 = r2.remark;
      if (!(r3)) {
        r3 = r2.name;
      }
      if (!(r3)) {
        r3 = r2.deviceId;
      }
      r0.label = r3;
      r3 = r2.hostPlatform;
      r0.hostPlatform = r3;
      r4 = r2.groups;
      r3 = r4.filter;
      r2 = env.p;
      r2 = r2[11];
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.map;
      r1 = make35652(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0.projects = r1;
      return r0;
    }, env);
  }

  // F29980 · t7
  function make29980(env) {
    return H.capture(function t7(arg1) {
      const value = env[8];
      value(arg1);
      return void 0;
    }, env);
  }

  // F29981 · t8
  function make29981(env) {
    return H.capture(function t8() {
      const value = env[8];
      value("new");
      const value2 = env[10];
      value2(null);
      const value3 = env[11];
      value3(false);
      const value4 = env[13];
      const value5 = {};
      value4(value5);
      const value6 = env[15];
      const value7 = {};
      value6(value7);
      return void 0;
    }, env);
  }

  // F29982 · t9
  function make29982(env) {
    return H.capture(function t9() {
      const value = env[20];
      value();
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F29983 · t10
  function make29983(env) {
    return H.capture(function t10() {
      const value = env[20];
      value();
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  // F29984 · t11
  function make29984(env) {
    return H.capture(function t11() {
      const value = env[20];
      value();
      const value2 = env[2];
      value2();
      return void 0;
    }, env);
  }

  // F29985 · t12
  function make29985(env) {
    return H.capture(function t12(arg1) {
      const value = env[4];
      const value2 = env[3];
      const get_map = value2.map;
      const get_p = env.p;
      const value3 = get_p[9];
      const value4 = Reflect.apply(get_map, value2, [value3]);
      value(arg1, value4);
      const value5 = env[21];
      value5();
      return void 0;
    }, env);
  }

  // F29986
  function make29986(env) {
    return H.capture(function fn29986(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = arg1;
      r5 = env.p;
      r8 = r5[5];
      r4 = r8.jsxs;
      r2 = r5[3];
      r3 = r2.View;
      r2 = {style: null, children: null};
      r6 = env;
      r10 = r6[16];
      r6 = r10.fileRow;
      r2.style = r6;
      r9 = r8.jsx;
      r7 = r5[4];
      r6 = r7.default;
      r5 = {numberOfLines: 1, style: null, children: null};
      r11 = r10.fileName;
      r5.style = r11;
      r11 = r1.name;
      r5.children = r11;
      r0 = void 0;
      r6 = Reflect.apply(r9, r0, [r6, r5]);
      r5 = [];
      r5[0] = r6;
      r9 = r1.kind;
      r6 = null;
      if (r9) {
        r9 = r8.jsx;
        r8 = r7.default;
        r7 = {numberOfLines: 1, style: null, children: null};
        r10 = r10.fileDetail;
        r7.style = r10;
        r10 = r1.kind;
        r7.children = r10;
        r6 = Reflect.apply(r9, r0, [r8, r7]);
      }
      r8 = arg2;
      r5[1] = r6;
      r2.children = r5;
      r7 = r1.name;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = "-";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F29987 · onPress
  function make29987(env) {
    return H.capture(function onPress() {
      const value = env[11];
      const get_p = env.p;
      const value2 = get_p[8];
      return value(value2);
    }, env);
  }

  // F29988
  function make29988(env) {
    return H.capture(function fn29988(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r9 = H.scope(env);
      r1 = arg1;
      r9[0] = r1;
      r4 = r2[7];
      r3 = r1.key;
      r10 = r4 === r3;
      r4 = r2[6];
      r3 = r1.labelKey;
      r0 = void 0;
      r8 = Reflect.apply(r4, r0, [r3]);
      r6 = env.p;
      r7 = r6[5];
      r4 = r7.jsx;
      r3 = r6[3];
      r3 = r3.Pressable;
      r5 = r2[16];
      r2 = r5.tab;
      r11 = [];
      r11[0] = r2;
      r12 = r10;
      if (r10) {
        r12 = r5.tabActive;
      }
      r2 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
      r11[1] = r12;
      r2.style = r11;
      r9 = make35653(r9);
      r2.onPress = r9;
      r9 = {selected: null};
      r9.selected = r10;
      r2.accessibilityState = r9;
      r2.accessibilityLabel = r8;
      r7 = r7.jsx;
      r6 = r6[4];
      r6 = r6.default;
      r11 = r5.tabText;
      r9 = [];
      r9[0] = r11;
      if (r10) {
        r10 = r5.tabTextActive;
      }
      r5 = {style: null, children: null};
      r9[1] = r10;
      r5.style = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F29989
  function make29989(env) {
    return H.capture(function fn29989(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r11 = env;
      r6 = H.scope(env);
      r2 = arg1;
      r6[0] = r2;
      r4 = r2.deviceId;
      r3 = r11[17];
      r14 = r2.remark;
      if (!(r14)) {
        r14 = r2.name;
      }
      if (!(r14)) {
        r14 = r2.deviceId;
      }
      r16 = r4 === r3;
      r8 = env.p;
      r9 = r8[5];
      r5 = r9.jsxs;
      r3 = r8[3];
      r4 = r3.Pressable;
      r3 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
      r7 = r11[16];
      r10 = r7.listRow;
      r3.style = r10;
      r6 = make35654(r6);
      r3.onPress = r6;
      r6 = {selected: null};
      r6.selected = r16;
      r3.accessibilityState = r6;
      r3.accessibilityLabel = r14;
      r12 = r9.jsx;
      r15 = r8[0];
      r13 = r8[1];
      r6 = r13[12];
      r0 = void 0;
      r6 = Reflect.apply(r15, r0, [r6]);
      r10 = r6.DevicePlatformIcon;
      r6 = {kind: null, size: 13, color: null};
      r13 = r13[9];
      r13 = Reflect.apply(r15, r0, [r13]);
      r15 = r13.deviceIconKind;
      r13 = r2.hostPlatform;
      r13 = Reflect.apply(r15, r0, [r13]);
      r6.kind = r13;
      r13 = r11[5];
      r13 = r13.textSecondary;
      r6.color = r13;
      r10 = Reflect.apply(r12, r0, [r10, r6]);
      r6 = [];
      r6[0] = r10;
      r13 = r9.jsx;
      r8 = r8[4];
      r12 = r8.default;
      r10 = r7.deviceName;
      r15 = [];
      r15[0] = r10;
      if (r16) {
        r16 = r7.deviceNameActive;
      }
      r10 = {style: null, numberOfLines: 1, children: null};
      r15[1] = r16;
      r10.style = r15;
      r10.children = r14;
      r10 = Reflect.apply(r13, r0, [r12, r10]);
      r6[1] = r10;
      r9 = r9.jsx;
      r8 = r8.default;
      r12 = r7.deviceState;
      r10 = [];
      r10[0] = r12;
      r12 = r2.online;
      r1 = false;
      r12 = r12 === r1;
      if (r12) {
        r12 = r7.deviceStateOffline;
      }
      r7 = {style: null, children: null};
      r10[1] = r12;
      r7.style = r10;
      r10 = r2.online;
      if (!(r10 === r1)) {
        r12 = r11[6];
        r10 = "devices.state.online";
        r10 = Reflect.apply(r12, r0, [r10]);
      } else {
        r12 = r11[6];
        r11 = "devices.state.offline";
        r10 = Reflect.apply(r12, r0, [r11]);
      }
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[2] = r7;
      r3.children = r6;
      r2 = r2.deviceId;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F29990
  function make29990(env) {
    return H.capture(function fn29990(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_Pressable = value2.Pressable;
      const value3 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      const value4 = env[16];
      const get_listRow = value4.listRow;
      value3.style = get_listRow;
      value3.onPress = make35655(scope);
      const get_projectName = arg1.projectName;
      value3.accessibilityLabel = get_projectName;
      const get_jsx = value.jsx;
      const value5 = get_p[0];
      const value6 = get_p[1];
      const value7 = value6[13];
      const value8 = value5(value7);
      const get_DrawerFolderClosedIcon = value8.DrawerFolderClosedIcon;
      const value9 = {size: 14, color: null};
      const value10 = env[5];
      const get_textSecondary = value10.textSecondary;
      value9.color = get_textSecondary;
      const value11 = get_jsx(get_DrawerFolderClosedIcon, value9);
      const value12 = [];
      value12[0] = value11;
      const get_jsx2 = value.jsx;
      const value13 = get_p[4];
      const get_default = value13.default;
      const value14 = {style: null, numberOfLines: 1, children: null};
      const get_projectName2 = value4.projectName;
      value14.style = get_projectName2;
      const get_projectName3 = arg1.projectName;
      value14.children = get_projectName3;
      const value15 = get_jsx2(get_default, value14);
      value12[1] = value15;
      value3.children = value12;
      const get_key = arg1.key;
      return get_jsxs(get_Pressable, value3, get_key);
    }, env);
  }

  // F29991
  function make29991(env) {
    return H.capture(function fn29991(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r19 = env;
      r4 = H.scope(env);
      r3 = arg1;
      r4[0] = r3;
      r6 = r19[12];
      r5 = r3.deviceId;
      r9 = r6[r5];
      r8 = null;
      if (!(!(r9 == r8))) {
        r5 = arg2;
        r0 = 0;
        r9 = r5 === r0;
      }
      r4[1] = r9;
      r13 = env.p;
      r18 = r13[5];
      r6 = r18.jsxs;
      r7 = r13[3];
      r5 = r7.View;
      r11 = r18.jsxs;
      r10 = r7.Pressable;
      r7 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
      r20 = r19[16];
      r12 = r20.deviceRow;
      r7.style = r12;
      r12 = make35656(r4);
      r7.onPress = r12;
      r12 = {expanded: null};
      r12.expanded = r9;
      r7.accessibilityState = r12;
      r12 = r3.label;
      r7.accessibilityLabel = r12;
      r15 = r18.jsx;
      r17 = r13[0];
      r16 = r13[1];
      r12 = r16[12];
      r2 = void 0;
      r12 = Reflect.apply(r17, r2, [r12]);
      r14 = r12.DevicePlatformIcon;
      r12 = {kind: null, size: 14, color: null};
      r21 = r16[9];
      r21 = Reflect.apply(r17, r2, [r21]);
      r22 = r21.deviceIconKind;
      r21 = r3.hostPlatform;
      r21 = Reflect.apply(r22, r2, [r21]);
      r12.kind = r21;
      r19 = r19[5];
      r21 = r19.textSecondary;
      r12.color = r21;
      r14 = Reflect.apply(r15, r2, [r14, r12]);
      r12 = [];
      r12[0] = r14;
      r15 = r18.jsx;
      r13 = r13[4];
      r14 = r13.default;
      r13 = {style: null, numberOfLines: 1, children: null};
      r21 = r20.deviceRowName;
      r13.style = r21;
      r21 = r3.label;
      r13.children = r21;
      r13 = Reflect.apply(r15, r2, [r14, r13]);
      r12[1] = r13;
      r15 = r18.jsx;
      r13 = r16[14];
      r13 = Reflect.apply(r17, r2, [r13]);
      r14 = r13.SpringRotate;
      r0 = 0;
      if (r9) {
        r0 = 90;
      }
      r13 = {degrees: null, style: null, children: null};
      r13.degrees = r0;
      r20 = r20.deviceChevron;
      r13.style = r20;
      r18 = r18.jsx;
      r16 = r16[15];
      r16 = Reflect.apply(r17, r2, [r16]);
      r17 = r16.IconChevronRightOutline14;
      r16 = {size: 12, color: null};
      r19 = r19.textMuted;
      r16.color = r19;
      r16 = Reflect.apply(r18, r2, [r17, r16]);
      r13.children = r16;
      r13 = Reflect.apply(r15, r2, [r14, r13]);
      r12[2] = r13;
      r7.children = r12;
      r10 = Reflect.apply(r11, r2, [r10, r7]);
      r7 = [];
      r7[0] = r10;
      r8 = null;
      if (r9) {
        r10 = r3.projects;
        r9 = r10.map;
        r4 = make35657(r4);
        r8 = Reflect.apply(r9, r10, [r4]);
      }
      r4 = {children: null};
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.deviceId;
      r3 = Reflect.apply(r6, r2, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F35652
  function make35652(env) {
    return H.capture(function fn35652(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      r1 = r2.nameKey;
      if (!(r1)) {
        r3 = r2.name;
      } else {
        r1 = env.p;
        r4 = r1[6];
        r1 = r2.nameKey;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r1]);
      }
      r4 = env;
      r1 = {key: null, name: null, sessions: null};
      r4 = r4[0];
      r8 = r4.deviceId;
      r7 = r2.key;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = ":";
      r4 = "";
      r4 = Reflect.apply(r6, r4, [r8, r5, r7]);
      r1.key = r4;
      r1.name = r3;
      r2 = r2.sessions;
      r1.sessions = r2;
      return r1;
    }, env);
  }

  // F35653 · onPress
  function make35653(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  // F35654 · onPress
  function make35654(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F35655 · onPress
  function make35655(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[22];
      const value2 = {kind: "new", deviceId: null, cwd: null, workspaceId: null};
      const value3 = env[0];
      const get_deviceId = value3.deviceId;
      value2.deviceId = get_deviceId;
      const get_cwd = value3.cwd;
      value2.cwd = get_cwd;
      const get_workspaceId = value3.workspaceId;
      value2.workspaceId = get_workspaceId;
      return value(value2);
    }, env);
  }

  // F35656 · onPress
  function make35656(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[13];
      const value2 = make37973(env);
      return value(value2);
    }, env);
  }

  // F35657
  function make35657(env) {
    return H.capture(function fn35657(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r16 = H.scope(env);
      r3 = arg1;
      r16[0] = r3;
      r13 = env.p;
      r5 = r13[14];
      r4 = r3.key;
      r4 = r5[r4];
      r1 = true;
      r2 = r4 === r1;
      r16[1] = r2;
      r4 = r3.sessions;
      if (!(r2)) {
        r6 = r4.slice;
        r5 = env.p.p;
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[13];
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r5]);
        r5 = r5.COLLAPSED_SESSION_LIMIT;
        r0 = 0;
        r10 = Reflect.apply(r6, r4, [r0, r5]);
      } else {
        r10 = r4;
      }
      r4 = r3.sessions;
      r5 = r4.length;
      r11 = env.p.p;
      r6 = r11[0];
      r4 = r11[1];
      r4 = r4[13];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.COLLAPSED_SESSION_LIMIT;
      r14 = r5 - r4;
      r12 = r11[5];
      r6 = r12.jsxs;
      r4 = r11[3];
      r5 = r4.View;
      r9 = r12.jsxs;
      r8 = r4.View;
      r7 = {style: null, children: null};
      r15 = r13[16];
      r17 = r15.projectRow;
      r7.style = r17;
      r19 = r12.jsx;
      r18 = r11[0];
      r17 = r11[1];
      r17 = r17[13];
      r17 = Reflect.apply(r18, r1, [r17]);
      r18 = r17.DrawerFolderClosedIcon;
      r17 = {size: 13, color: null};
      r20 = r13[5];
      r20 = r20.textMuted;
      r17.color = r20;
      r18 = Reflect.apply(r19, r1, [r18, r17]);
      r17 = [];
      r17[0] = r18;
      r20 = r12.jsx;
      r11 = r11[4];
      r19 = r11.default;
      r18 = {style: null, numberOfLines: 1, children: null};
      r21 = r15.projectRowName;
      r18.style = r21;
      r21 = r3.name;
      r18.children = r21;
      r18 = Reflect.apply(r20, r1, [r19, r18]);
      r17[1] = r18;
      r7.children = r17;
      r8 = Reflect.apply(r9, r1, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r9 = r10.map;
      r8 = make37974(r16);
      r8 = Reflect.apply(r9, r10, [r8]);
      r7[1] = r8;
      r0 = 0;
      r8 = null;
      if (!(!(r14 > r0))) {
        r10 = r12.jsx;
        r9 = r4.Pressable;
        r4 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
        r17 = r15.moreRow;
        r4.style = r17;
        r16 = make37975(r16);
        r4.onPress = r16;
        r16 = {expanded: null};
        r16.expanded = r2;
        r4.accessibilityState = r16;
        r18 = r13[6];
        if (!(r2)) {
          r16 = {count: null};
          r16.count = r14;
          r13 = "misc.share.sessionMore";
          r13 = Reflect.apply(r18, r1, [r13, r16]);
          r16 = r18;
        } else {
          r17 = "misc.share.sessionCollapse";
          r13 = Reflect.apply(r18, r1, [r17]);
          r16 = r18;
        }
        r4.accessibilityLabel = r13;
        r13 = r12.jsx;
        r12 = r11.default;
        r11 = {style: null, children: null};
        r15 = r15.moreRowText;
        r11.style = r15;
        if (!(r2)) {
          r15 = {count: null};
          r15.count = r14;
          r14 = "misc.share.sessionMore";
          r14 = Reflect.apply(r16, r1, [r14, r15]);
        } else {
          r15 = "misc.share.sessionCollapse";
          r14 = Reflect.apply(r16, r1, [r15]);
        }
        r11.children = r14;
        r11 = Reflect.apply(r13, r1, [r12, r11]);
        r4.children = r11;
        r8 = Reflect.apply(r10, r1, [r9, r4]);
      }
      r4 = {children: null};
      r7[2] = r8;
      r4.children = r7;
      r3 = r3.key;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F37973
  function make37973(env) {
    return H.capture(function fn37973(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = env[1];
      const value4 = !value3;
      H.own(value, get_deviceId, value4, true);
      return value;
    }, env);
  }

  // F37974
  function make37974(env) {
    return H.capture(function fn37974(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_sessionDisplayName = value5.sessionDisplayName;
      const value6 = {newSession: null, untitled: null};
      const value7 = env.p.p;
      const value8 = value7[6];
      const value9 = value8("sessions.newSession");
      value6.newSession = value9;
      const value10 = value8("sessions.untitled");
      value6.untitled = value10;
      const value11 = get_sessionDisplayName(arg1, value6);
      scope[1] = value11;
      const value12 = value[5];
      const get_jsxs = value12.jsxs;
      const value13 = value[3];
      const get_Pressable = value13.Pressable;
      const value14 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      const value15 = value7[16];
      const get_sessionRow = value15.sessionRow;
      value14.style = get_sessionRow;
      value14.onPress = make38787(scope);
      const value16 = {device: null, project: null, target: null};
      const value17 = get_p[0];
      const get_label = value17.label;
      value16.device = get_label;
      const value18 = env[0];
      const get_name = value18.name;
      value16.project = get_name;
      value16.target = value11;
      const value19 = value8("misc.share.a11y.target", value16);
      value14.accessibilityLabel = value19;
      const get_jsx = value12.jsx;
      const value20 = value3[13];
      const value21 = value2(value20);
      const get_StatusSlot = value21.StatusSlot;
      const value22 = {running: null, pendingInteraction: null, completed: null, lastTurnError: null, scheduled: null, ongoingColor: null};
      const get_running = arg1.running;
      value22.running = get_running;
      const get_pendingInteraction = arg1.pendingInteraction;
      value22.pendingInteraction = get_pendingInteraction;
      const get_completed = arg1.completed;
      value22.completed = get_completed;
      const get_lastTurnError = arg1.lastTurnError;
      value22.lastTurnError = get_lastTurnError;
      const get_scheduled = arg1.scheduled;
      value22.scheduled = get_scheduled;
      const value23 = value7[5];
      const get_textSecondary = value23.textSecondary;
      value22.ongoingColor = get_textSecondary;
      const value24 = get_jsx(get_StatusSlot, value22);
      const value25 = [];
      value25[0] = value24;
      const get_jsx2 = value12.jsx;
      const value26 = value[4];
      const get_default = value26.default;
      const value27 = {style: null, numberOfLines: 1, children: null};
      const get_sessionTitle = value15.sessionTitle;
      value27.style = get_sessionTitle;
      value27.children = value11;
      const value28 = get_jsx2(get_default, value27);
      value25[1] = value28;
      const get_jsx3 = value12.jsx;
      const get_default2 = value26.default;
      const value29 = {style: null, children: null};
      const get_sessionTime = value15.sessionTime;
      value29.style = get_sessionTime;
      const value30 = value3[13];
      const value31 = value2(value30);
      const get_relativeTimeLabel = value31.relativeTimeLabel;
      const get_updatedAt = arg1.updatedAt;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value32 = Reflect.apply(get_now, global_Date, []);
      const value33 = get_relativeTimeLabel(get_updatedAt, value32, value8);
      value29.children = value33;
      const value34 = get_jsx3(get_default2, value29);
      value25[2] = value34;
      value14.children = value25;
      const get_sessionId = arg1.sessionId;
      return get_jsxs(get_Pressable, value14, get_sessionId);
    }, env);
  }

  // F37975 · onPress
  function make37975(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[15];
      const value3 = make38788(env);
      return value2(value3);
    }, env);
  }

  // F38787 · onPress
  function make38787(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[22];
      const value3 = {kind: "existing", sessionId: null, title: null, deviceId: null};
      const value4 = env[0];
      const get_sessionId = value4.sessionId;
      value3.sessionId = get_sessionId;
      const value5 = env[1];
      value3.title = value5;
      const get_p = env.p;
      const value6 = get_p[0];
      const get_deviceId = value6.deviceId;
      value3.deviceId = get_deviceId;
      return value2(value3);
    }, env);
  }

  // F38788
  function make38788(env) {
    return H.capture(function fn38788(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_key = value2.key;
      const value3 = env[1];
      const value4 = !value3;
      H.own(value, get_key, value4, true);
      return value;
    }, env);
  }

  return make2980(void 0);
};
