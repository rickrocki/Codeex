// Metro 613 · NoticeStack
module.exports = function(H) {
  // F614
  function make614(env) {
    return H.capture(function module613(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make5857(void 0);
      scope[10] = make5858(scope);
      scope[11] = make5859(void 0);
      scope[12] = make5860(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NOTICE_COLLAPSED_MAX = void 0;
      exports.NoticeStack = make5856(scope);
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
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      exports.NOTICE_COLLAPSED_MAX = 3;
      scope[8] = 3;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {wrap: null, header: null, headerPressed: null, dot: null, headerText: null, headerHint: null, chevron: null, list: null, listExpanded: null, card: null, cardContent: null, cardContentWithSide: null, cardHead: null, cardTitle: null, cardDetail: null, cardCode: null, sideAction: null, actionDivider: null, sideButtons: null, iconAction: null, actionPressed: null, compactCard: null, compactContent: null, inlineDetail: null, compactButtons: null, compactIconAction: null};
      const value17 = {gap: 6, marginBottom: 6, paddingHorizontal: 2};
      value16.wrap = value17;
      const value18 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 32, paddingHorizontal: 10, paddingVertical: 2};
      value16.header = value18;
      const value19 = {borderRadius: 6, opacity: 0.7};
      value16.headerPressed = value19;
      const value20 = {width: 8, height: 8, borderRadius: 4};
      value16.dot = value20;
      const value21 = {fontSize: 14, lineHeight: 24};
      value16.headerText = value21;
      const value22 = {flexShrink: 1, fontSize: 12, lineHeight: 24};
      value16.headerHint = value22;
      const value23 = {width: 14, height: 14, marginLeft: "auto"};
      value16.chevron = value23;
      const value24 = {flexGrow: 0};
      value16.list = value24;
      const value25 = {maxHeight: 320};
      value16.listExpanded = value25;
      const value26 = {flexDirection: "row", alignItems: "stretch", minHeight: 44, borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingLeft: 10, paddingVertical: 8};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value26.borderWidth = get_hairlineWidth;
      value16.card = value26;
      const value27 = {flex: 1, minWidth: 0, paddingRight: 10, gap: 4, justifyContent: "center"};
      value16.cardContent = value27;
      const value28 = {paddingRight: 8};
      value16.cardContentWithSide = value28;
      const value29 = {flexDirection: "row", alignItems: "center", gap: 8};
      value16.cardHead = value29;
      const value30 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 20, fontWeight: "600"};
      value16.cardTitle = value30;
      const value31 = {fontSize: 13, lineHeight: 20};
      value16.cardDetail = value31;
      const value32 = {fontSize: 11, lineHeight: 18, fontFamily: null};
      const value33 = dependencies[14];
      const imported11 = metroRequire(value33);
      const get_monoFamilyFor = imported11.monoFamilyFor;
      const value34 = get_monoFamilyFor("android", "monospace");
      value32.fontFamily = value34;
      value16.cardCode = value32;
      const value35 = {flexDirection: "row", alignItems: "stretch"};
      value16.sideAction = value35;
      const value36 = {width: null};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value36.width = get_hairlineWidth2;
      value16.actionDivider = value36;
      const value37 = {width: 48, alignItems: "stretch"};
      value16.sideButtons = value37;
      const value38 = {flex: 1, minHeight: 20, alignItems: "center", justifyContent: "center"};
      value16.iconAction = value38;
      const value39 = {opacity: 0.65};
      value16.actionPressed = value39;
      const value40 = {paddingVertical: 0};
      value16.compactCard = value40;
      const value41 = {paddingVertical: 8};
      value16.compactContent = value41;
      const value42 = {fontWeight: "400"};
      value16.inlineDetail = value42;
      const value43 = {width: "auto", flexDirection: "row", alignItems: "stretch"};
      value16.compactButtons = value43;
      const value44 = {flex: 0, width: 44, minHeight: 44};
      value16.compactIconAction = value44;
      const value45 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[13] = value45;
      return void 0;
    }, env);
  }

  // F5856 · NoticeStack
  function make5856(env) {
    return H.capture(function NoticeStack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r7 = arg1;
            r28 = r13[0];
            r27 = r13[1];
            r6 = r27[8];
            r3 = void 0;
            r6 = Reflect.apply(r28, r3, [r6]);
            r6 = r6.c;
            r0 = 35;
            r8 = Reflect.apply(r6, r3, [r0]);
            r16 = r7.notices;
            r11 = r7.collapsedMax;
            r6 = r7.compact;
            r12 = r7.maxHeight;
            if (!(r11 === r3)) { block = 72; continue; }
            r11 = r13[8];
          case 72:
            r4 = false;
            r14 = false;
            if (r6 === r3) { block = 83; continue; }
            r14 = r6;
          case 83:
            r6 = H.scope(env);
            r6[0] = r14;
            r7 = r13[3];
            r7 = r7.useState;
            r7 = Reflect.apply(r7, r3, [r4]);
            r15 = r7;
            r9 = H.begin(r15);
            r7 = r15;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r7 = r9;
            r4 = r7 === r3;
            r7 = void 0;
            if (r4) { block = 132; continue; }
            r7 = r10;
          case 132:
            r10 = void 0;
            if (r4) { block = 162; continue; }
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r17 = r9;
            r5 = r17 === r3;
            r10 = void 0;
            r4 = r5;
            if (r5) { block = 162; continue; }
            r10 = r15;
            r4 = r5;
          case 162:
            r6[1] = r10;
            if (r4) { block = 172; continue; }
            H.close(r9, false);
          case 172:
            r9 = r27[9];
            r9 = Reflect.apply(r28, r3, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r3, []);
            r19 = r9.colors;
            r9 = r27[10];
            r9 = Reflect.apply(r28, r3, [r9]);
            r9 = r9.useT;
            r15 = Reflect.apply(r9, r3, []);
            r9 = r16.length;
            r1 = 0;
            if (r9 === r1) { block = 1624; continue; }
            r9 = r8[0];
            if (!(r9 === r11)) { block = 257; continue; }
            r9 = r8[1];
            if (!(r9 === r7)) { block = 257; continue; }
            r9 = r8[2];
            if (!(r9 === r16)) { block = 257; continue; }
            r10 = r8[3];
            block = 302; continue;
          case 257:
            r9 = r16;
            if (r7) { block = 274; continue; }
            r17 = r16.slice;
            r9 = Reflect.apply(r17, r16, [r1, r11]);
          case 274:
            r8[r1] = r11;
            r0 = 1;
            r8[r0] = r7;
            r0 = 2;
            r8[r0] = r16;
            r0 = 3;
            r8[r0] = r9;
            r10 = r9;
          case 302:
            r11 = r16.length;
            r9 = r10.length;
            r17 = r11 - r9;
            r11 = r8[4];
            r9 = r19.error;
            if (!(r11 === r9)) { block = 357; continue; }
            r11 = r8[5];
            r9 = r19.warn;
            if (!(r11 === r9)) { block = 357; continue; }
            r9 = r8[6];
            if (!(r9 === r16)) { block = 357; continue; }
            r18 = r8[7];
            block = 429; continue;
          case 357:
            r11 = r16.some;
            r9 = r13[11];
            r9 = Reflect.apply(r11, r16, [r9]);
            if (r9) { block = 382; continue; }
            r9 = r19.warn;
            block = 387; continue;
          case 382:
            r9 = r19.error;
          case 387:
            r11 = r19.error;
            r0 = 4;
            r8[r0] = r11;
            r11 = r19.warn;
            r0 = 5;
            r8[r0] = r11;
            r0 = 6;
            r8[r0] = r16;
            r0 = 7;
            r8[r0] = r9;
            r18 = r9;
          case 429:
            r9 = r16.length;
            r0 = 1;
            r4 = r9 > r0;
            r11 = r8[8];
            r9 = r19.textMuted;
            if (!(r11 === r9)) { block = 529; continue; }
            r11 = r8[9];
            r9 = r19.textSecondary;
            if (!(r11 === r9)) { block = 529; continue; }
            r9 = r8[10];
            if (!(r9 === r18)) { block = 529; continue; }
            r9 = r8[11];
            if (!(r9 === r7)) { block = 529; continue; }
            r9 = r8[12];
            if (!(r9 === r17)) { block = 529; continue; }
            r11 = r8[13];
            r9 = r16.length;
            if (!(r11 === r9)) { block = 529; continue; }
            r9 = r8[14];
            if (!(r9 === r4)) { block = 529; continue; }
            r9 = r8[15];
            if (!(r9 === r15)) { block = 529; continue; }
            r9 = r8[16];
            block = 1117; continue;
          case 529:
            r11 = null;
            if (!r4) { block = 1036; continue; }
            r29 = r13[7];
            r22 = r29.jsxs;
            r23 = r13[4];
            r21 = r23.Pressable;
            r20 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r25 = r13[10];
            r20.style = r25;
            r25 = make20267(r6);
            r20.onPress = r25;
            r25 = {expanded: null};
            r25.expanded = r7;
            r20.accessibilityState = r25;
            r26 = {count: null, action: null};
            r25 = r16.length;
            r26.count = r25;
            if (r7) { block = 625; continue; }
            r25 = "chat.notice.expand";
            r25 = Reflect.apply(r15, r3, [r25]);
            block = 634; continue;
          case 625:
            r30 = "chat.notice.collapse";
            r25 = Reflect.apply(r15, r3, [r30]);
          case 634:
            r26.action = r25;
            r25 = "chat.notice.countA11y";
            r25 = Reflect.apply(r15, r3, [r25, r26]);
            r20.accessibilityLabel = r25;
            r26 = r29.jsx;
            r25 = r23.View;
            r23 = {style: null};
            r30 = r13[13];
            r32 = r30.dot;
            r31 = [];
            r31[0] = r32;
            r32 = {backgroundColor: null};
            r32.backgroundColor = r18;
            r31[1] = r32;
            r23.style = r31;
            r25 = Reflect.apply(r26, r3, [r25, r23]);
            r23 = [];
            r23[0] = r25;
            r32 = r29.jsx;
            r25 = r13[6];
            r31 = r25.default;
            r26 = {style: null, numberOfLines: 1, children: null};
            r34 = r30.headerText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r19.textSecondary;
            r34.color = r35;
            r33[1] = r34;
            r26.style = r33;
            r34 = {count: null};
            r33 = r16.length;
            r34.count = r33;
            r33 = "chat.notice.count";
            r33 = Reflect.apply(r15, r3, [r33, r34]);
            r26.children = r33;
            r26 = Reflect.apply(r32, r3, [r31, r26]);
            r23[1] = r26;
            r24 = null;
            if (!(r17 > r1)) { block = 911; continue; }
            r31 = r29.jsx;
            r26 = r25.default;
            r25 = {style: null, numberOfLines: 1, children: null};
            r33 = r30.headerHint;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r19.textMuted;
            r33.color = r34;
            r32[1] = r33;
            r25.style = r32;
            r33 = {count: null};
            r33.count = r17;
            r32 = "chat.notice.more";
            r32 = Reflect.apply(r15, r3, [r32, r33]);
            r25.children = r32;
            r24 = Reflect.apply(r31, r3, [r26, r25]);
          case 911:
            r23[2] = r24;
            r26 = r29.jsx;
            r24 = r27[11];
            r24 = Reflect.apply(r28, r3, [r24]);
            r25 = r24.SpringRotate;
            r0 = 180;
            if (!r7) { block = 943; continue; }
            r0 = 0;
          case 943:
            r24 = {degrees: null, style: null, children: null};
            r24.degrees = r0;
            r30 = r30.chevron;
            r24.style = r30;
            r29 = r29.jsx;
            r27 = r27[12];
            r27 = Reflect.apply(r28, r3, [r27]);
            r28 = r27.IconChevronDownOutline14;
            r27 = {size: 14, color: null};
            r30 = r19.textSecondary;
            r27.color = r30;
            r27 = Reflect.apply(r29, r3, [r28, r27]);
            r24.children = r27;
            r24 = Reflect.apply(r26, r3, [r25, r24]);
            r23[3] = r24;
            r20.children = r23;
            r11 = Reflect.apply(r22, r3, [r21, r20]);
          case 1036:
            r20 = r19.textMuted;
            r0 = 8;
            r8[r0] = r20;
            r19 = r19.textSecondary;
            r0 = 9;
            r8[r0] = r19;
            r0 = 10;
            r8[r0] = r18;
            r0 = 11;
            r8[r0] = r7;
            r0 = 12;
            r8[r0] = r17;
            r16 = r16.length;
            r0 = 13;
            r8[r0] = r16;
            r0 = 14;
            r8[r0] = r4;
            r0 = 15;
            r8[r0] = r15;
            r0 = 16;
            r8[r0] = r11;
            r9 = r11;
          case 1117:
            r17 = r7;
            if (!r7) { block = 1133; continue; }
            r11 = r13[13];
            r17 = r11.listExpanded;
          case 1133:
            r11 = r8[17];
            if (!(r11 === r12)) { block = 1155; continue; }
            r11 = r8[18];
            if (!(r11 === r4)) { block = 1155; continue; }
            r16 = r8[19];
            block = 1237; continue;
          case 1155:
            r11 = r12 !== r3;
            if (!r11) { block = 1213; continue; }
            r15 = globalThis;
            r19 = H.globalValue("Math");
            r18 = r19.max;
            r0 = 0;
            if (!r4) { block = 1183; continue; }
            r0 = 36;
          case 1183:
            r15 = {maxHeight: null};
            r2 = r12 - r0;
            r0 = 6;
            r0 = r2 - r0;
            r18 = Reflect.apply(r18, r19, [r1, r0]);
            r15.maxHeight = r18;
            r11 = r15;
          case 1213:
            r0 = 17;
            r8[r0] = r12;
            r0 = 18;
            r8[r0] = r4;
            r0 = 19;
            r8[r0] = r11;
            r16 = r11;
          case 1237:
            r11 = r8[20];
            if (!(r11 === r17)) { block = 1259; continue; }
            r11 = r8[21];
            if (!(r11 === r16)) { block = 1259; continue; }
            r11 = r8[22];
            block = 1309; continue;
          case 1259:
            r15 = r13[13];
            r18 = r15.list;
            r15 = [];
            r15[0] = r18;
            r15[1] = r17;
            r15[2] = r16;
            r0 = 20;
            r8[r0] = r17;
            r0 = 21;
            r8[r0] = r16;
            r0 = 22;
            r8[r0] = r15;
            r11 = r15;
          case 1309:
            if (r7) { block = 1316; continue; }
            r7 = r12 !== r3;
          case 1316:
            r12 = r8[23];
            if (!(r12 === r14)) { block = 1338; continue; }
            r12 = r8[24];
            if (!(r12 === r10)) { block = 1338; continue; }
            r12 = r8[25];
            block = 1408; continue;
          case 1338:
            r15 = r8[26];
            if (!(r15 === r14)) { block = 1352; continue; }
            r15 = r8[27];
            block = 1374; continue;
          case 1352:
            r6 = make20268(r6);
            r0 = 26;
            r8[r0] = r14;
            r0 = 27;
            r8[r0] = r6;
            r15 = r6;
          case 1374:
            r6 = r10.map;
            r6 = Reflect.apply(r6, r10, [r15]);
            r0 = 23;
            r8[r0] = r14;
            r0 = 24;
            r8[r0] = r10;
            r0 = 25;
            r8[r0] = r6;
            r12 = r6;
          case 1408:
            r6 = r8[28];
            if (!(r6 === r12)) { block = 1438; continue; }
            r6 = r8[29];
            if (!(r6 === r11)) { block = 1438; continue; }
            r6 = r8[30];
            if (!(r6 === r7)) { block = 1438; continue; }
            r10 = r8[31];
            block = 1516; continue;
          case 1438:
            r6 = r13[7];
            r15 = r6.jsx;
            r6 = r13[4];
            r14 = r6.ScrollView;
            r6 = {style: null, scrollEnabled: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
            r6.style = r11;
            r6.scrollEnabled = r7;
            r6.children = r12;
            r6 = Reflect.apply(r15, r3, [r14, r6]);
            r0 = 28;
            r8[r0] = r12;
            r0 = 29;
            r8[r0] = r11;
            r0 = 30;
            r8[r0] = r7;
            r0 = 31;
            r8[r0] = r6;
            r10 = r6;
          case 1516:
            r6 = r8[32];
            if (!(r6 === r10)) { block = 1538; continue; }
            r6 = r8[33];
            if (!(r6 === r9)) { block = 1538; continue; }
            r6 = r8[34];
            block = 1622; continue;
          case 1538:
            r7 = r13[7];
            r12 = r7.jsxs;
            r7 = r13[4];
            r11 = r7.View;
            r7 = {style: null, children: null};
            r13 = r13[13];
            r13 = r13.wrap;
            r7.style = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r10;
            r7.children = r13;
            r7 = Reflect.apply(r12, r3, [r11, r7]);
            r0 = 32;
            r8[r0] = r10;
            r0 = 33;
            r8[r0] = r9;
            r0 = 34;
            r8[r0] = r7;
            r6 = r7;
          case 1622:
            return r6;
          case 1624:
            r3 = null;
            return r3;
        }
      }
    }, env);
  }

  // F5857 · _temp3
  function make5857(env) {
    return H.capture(function _temp3(arg1) {
      return !arg1;
    }, env);
  }

  // F5858 · _temp2
  function make5858(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[13];
      r3 = r2.header;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.headerPressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F5859 · _temp
  function make5859(env) {
    return H.capture(function _temp(arg1) {
      const get_level = arg1.level;
      return get_level === "error";
    }, env);
  }

  // F5860 · NoticeCard
  function make5860(env) {
    return H.capture(function NoticeCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r29 = H.scope(env);
            r3 = arg1;
            r31 = r4[0];
            r30 = r4[1];
            r5 = r30[8];
            r1 = void 0;
            r5 = Reflect.apply(r31, r1, [r5]);
            r5 = r5.c;
            r0 = 51;
            r5 = Reflect.apply(r5, r1, [r0]);
            r11 = r3.item;
            r29[0] = r11;
            r3 = r3.compact;
            r14 = false;
            if (r3 === r1) { block = 65; continue; }
            r14 = r3;
          case 65:
            r29[1] = r14;
            r3 = r30[9];
            r3 = Reflect.apply(r31, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r15 = r3.colors;
            r3 = r30[10];
            r3 = Reflect.apply(r31, r1, [r3]);
            r3 = r3.useT;
            r9 = Reflect.apply(r3, r1, []);
            r3 = r11.level;
            r17 = "error";
            if (r3 === r17) { block = 153; continue; }
            r6 = r11.level;
            r3 = "warn";
            if (r6 === r3) { block = 145; continue; }
            r16 = r15.textSecondary;
            block = 151; continue;
          case 145:
            r16 = r15.warn;
          case 151:
            block = 158; continue;
          case 153:
            r16 = r15.error;
          case 158:
            r3 = r11.level;
            if (r3 === r17) { block = 193; continue; }
            r7 = r11.level;
            r3 = "command";
            r6 = "warn";
            if (!(r7 === r6)) { block = 190; continue; }
            r3 = "max-tokens";
          case 190:
            r17 = r3;
          case 193:
            r35 = globalThis;
            r6 = H.globalValue("Boolean");
            r3 = r11.actionLabel;
            if (!r3) { block = 216; continue; }
            r3 = r11.onAction;
          case 216:
            r13 = Reflect.apply(r6, r1, [r3]);
            r6 = H.globalValue("Boolean");
            r3 = r11.onDismiss;
            r12 = Reflect.apply(r6, r1, [r3]);
            r10 = r13;
            if (r10) { block = 247; continue; }
            r10 = r12;
          case 247:
            r8 = r14;
            if (!r14) { block = 263; continue; }
            r3 = r4[13];
            r8 = r3.compactCard;
          case 263:
            r6 = r5[0];
            r3 = r15.border;
            if (!(r6 === r3)) { block = 295; continue; }
            r6 = r5[1];
            r3 = r15.surface;
            if (!(r6 === r3)) { block = 295; continue; }
            r7 = r5[2];
            block = 352; continue;
          case 295:
            r3 = {borderColor: null, backgroundColor: null};
            r6 = r15.border;
            r3.borderColor = r6;
            r6 = r15.surface;
            r3.backgroundColor = r6;
            r6 = r15.border;
            r0 = 0;
            r5[r0] = r6;
            r6 = r15.surface;
            r0 = 1;
            r5[r0] = r6;
            r0 = 2;
            r5[r0] = r3;
            r7 = r3;
          case 352:
            r3 = r5[3];
            if (!(r3 === r8)) { block = 374; continue; }
            r3 = r5[4];
            if (!(r3 === r7)) { block = 374; continue; }
            r6 = r5[5];
            block = 423; continue;
          case 374:
            r3 = r4[13];
            r18 = r3.card;
            r3 = [];
            r3[0] = r18;
            r3[1] = r8;
            r3[2] = r7;
            r0 = 3;
            r5[r0] = r8;
            r0 = 4;
            r5[r0] = r7;
            r0 = 5;
            r5[r0] = r3;
            r6 = r3;
          case 423:
            r18 = r10;
            if (!r18) { block = 439; continue; }
            r3 = r4[13];
            r18 = r3.cardContentWithSide;
          case 439:
            r8 = r14;
            if (!r14) { block = 455; continue; }
            r3 = r4[13];
            r8 = r3.compactContent;
          case 455:
            r3 = r5[6];
            if (!(r3 === r18)) { block = 477; continue; }
            r3 = r5[7];
            if (!(r3 === r8)) { block = 477; continue; }
            r7 = r5[8];
            block = 527; continue;
          case 477:
            r3 = r4[13];
            r19 = r3.cardContent;
            r3 = [];
            r3[0] = r19;
            r3[1] = r18;
            r3[2] = r8;
            r0 = 6;
            r5[r0] = r18;
            r0 = 7;
            r5[r0] = r8;
            r0 = 8;
            r5[r0] = r3;
            r7 = r3;
          case 527:
            r3 = r5[9];
            if (!(r3 === r16)) { block = 549; continue; }
            r3 = r5[10];
            if (!(r3 === r17)) { block = 549; continue; }
            r8 = r5[11];
            block = 611; continue;
          case 549:
            r3 = r4[7];
            r19 = r3.jsx;
            r3 = r4[5];
            r18 = r3.default;
            r3 = {kind: null, color: null};
            r3.kind = r17;
            r3.color = r16;
            r3 = Reflect.apply(r19, r1, [r18, r3]);
            r0 = 9;
            r5[r0] = r16;
            r0 = 10;
            r5[r0] = r17;
            r0 = 11;
            r5[r0] = r3;
            r8 = r3;
          case 611:
            r3 = r5[12];
            if (!(r3 === r16)) { block = 625; continue; }
            r18 = r5[13];
            block = 674; continue;
          case 625:
            r3 = r4[13];
            r17 = r3.cardTitle;
            r3 = [];
            r3[0] = r17;
            r17 = {color: null};
            r17.color = r16;
            r3[1] = r17;
            r0 = 12;
            r5[r0] = r16;
            r0 = 13;
            r5[r0] = r3;
            r18 = r3;
          case 674:
            r17 = r5[14];
            r3 = r15.textSecondary;
            if (!(r17 === r3)) { block = 717; continue; }
            r3 = r5[15];
            if (!(r3 === r14)) { block = 717; continue; }
            r17 = r5[16];
            r3 = r11.detail;
            if (!(r17 === r3)) { block = 717; continue; }
            r19 = r5[17];
            block = 873; continue;
          case 717:
            r3 = null;
            if (!r14) { block = 832; continue; }
            r17 = r11.detail;
            r3 = null;
            if (!r17) { block = 832; continue; }
            r17 = r4[7];
            r21 = r17.jsx;
            r17 = r4[6];
            r20 = r17.default;
            r17 = {style: null, children: null};
            r22 = r4[13];
            r23 = r22.inlineDetail;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r15.textSecondary;
            r23.color = r24;
            r22[1] = r23;
            r17.style = r22;
            r24 = r11.detail;
            r22 = H.globalValue("HermesInternal");
            r23 = r22.concat;
            r22 = " · ";
            r22 = Reflect.apply(r23, r22, [r24]);
            r17.children = r22;
            r3 = Reflect.apply(r21, r1, [r20, r17]);
          case 832:
            r17 = r15.textSecondary;
            r0 = 14;
            r5[r0] = r17;
            r0 = 15;
            r5[r0] = r14;
            r17 = r11.detail;
            r0 = 16;
            r5[r0] = r17;
            r0 = 17;
            r5[r0] = r3;
            r19 = r3;
          case 873:
            r17 = r5[18];
            r3 = r11.title;
            if (!(r17 === r3)) { block = 908; continue; }
            r3 = r5[19];
            if (!(r3 === r19)) { block = 908; continue; }
            r3 = r5[20];
            if (!(r3 === r18)) { block = 908; continue; }
            r17 = r5[21];
            block = 1003; continue;
          case 908:
            r3 = r4[7];
            r21 = r3.jsxs;
            r3 = r4[6];
            r20 = r3.default;
            r3 = {style: null, numberOfLines: 2, children: null};
            r3.style = r18;
            r23 = r11.title;
            r22 = [];
            r22[0] = r23;
            r22[1] = r19;
            r3.children = r22;
            r3 = Reflect.apply(r21, r1, [r20, r3]);
            r20 = r11.title;
            r0 = 18;
            r5[r0] = r20;
            r0 = 19;
            r5[r0] = r19;
            r0 = 20;
            r5[r0] = r18;
            r0 = 21;
            r5[r0] = r3;
            r17 = r3;
          case 1003:
            r3 = r5[22];
            if (!(r3 === r17)) { block = 1025; continue; }
            r3 = r5[23];
            if (!(r3 === r8)) { block = 1025; continue; }
            r19 = r5[24];
            block = 1109; continue;
          case 1025:
            r3 = r4[7];
            r20 = r3.jsxs;
            r3 = r4[4];
            r18 = r3.View;
            r3 = {style: null, children: null};
            r21 = r4[13];
            r21 = r21.cardHead;
            r3.style = r21;
            r21 = [];
            r21[0] = r8;
            r21[1] = r17;
            r3.children = r21;
            r3 = Reflect.apply(r20, r1, [r18, r3]);
            r0 = 22;
            r5[r0] = r17;
            r0 = 23;
            r5[r0] = r8;
            r0 = 24;
            r5[r0] = r3;
            r19 = r3;
          case 1109:
            r8 = r5[25];
            r3 = r15.textSecondary;
            if (!(r8 === r3)) { block = 1152; continue; }
            r3 = r5[26];
            if (!(r3 === r14)) { block = 1152; continue; }
            r8 = r5[27];
            r3 = r11.detail;
            if (!(r8 === r3)) { block = 1152; continue; }
            r18 = r5[28];
            block = 1292; continue;
          case 1152:
            r8 = r11.detail;
            r3 = null;
            if (!r8) { block = 1251; continue; }
            r3 = null;
            if (r14) { block = 1251; continue; }
            r8 = r4[7];
            r20 = r8.jsx;
            r8 = r4[6];
            r17 = r8.default;
            r8 = {style: null, numberOfLines: 4, selectable: true, children: null};
            r21 = r4[13];
            r22 = r21.cardDetail;
            r21 = [];
            r21[0] = r22;
            r22 = {color: null};
            r23 = r15.textSecondary;
            r22.color = r23;
            r21[1] = r22;
            r8.style = r21;
            r21 = r11.detail;
            r8.children = r21;
            r3 = Reflect.apply(r20, r1, [r17, r8]);
          case 1251:
            r8 = r15.textSecondary;
            r0 = 25;
            r5[r0] = r8;
            r0 = 26;
            r5[r0] = r14;
            r8 = r11.detail;
            r0 = 27;
            r5[r0] = r8;
            r0 = 28;
            r5[r0] = r3;
            r18 = r3;
          case 1292:
            r8 = r5[29];
            r3 = r15.textMuted;
            if (!(r8 === r3)) { block = 1327; continue; }
            r8 = r5[30];
            r3 = r11.code;
            if (!(r8 === r3)) { block = 1327; continue; }
            r17 = r5[31];
            block = 1455; continue;
          case 1327:
            r8 = r11.code;
            r3 = null;
            if (!r8) { block = 1421; continue; }
            r8 = r4[7];
            r21 = r8.jsx;
            r8 = r4[6];
            r20 = r8.default;
            r8 = {style: null, numberOfLines: 2, selectable: true, children: null};
            r22 = r4[13];
            r23 = r22.cardCode;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r15.textMuted;
            r23.color = r24;
            r22[1] = r23;
            r8.style = r22;
            r22 = r11.code;
            r8.children = r22;
            r3 = Reflect.apply(r21, r1, [r20, r8]);
          case 1421:
            r8 = r15.textMuted;
            r0 = 29;
            r5[r0] = r8;
            r8 = r11.code;
            r0 = 30;
            r5[r0] = r8;
            r0 = 31;
            r5[r0] = r3;
            r17 = r3;
          case 1455:
            r3 = r5[32];
            if (!(r3 === r19)) { block = 1493; continue; }
            r3 = r5[33];
            if (!(r3 === r18)) { block = 1493; continue; }
            r3 = r5[34];
            if (!(r3 === r17)) { block = 1493; continue; }
            r3 = r5[35];
            if (!(r3 === r7)) { block = 1493; continue; }
            r8 = r5[36];
            block = 1585; continue;
          case 1493:
            r3 = r4[7];
            r21 = r3.jsxs;
            r3 = r4[4];
            r20 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r7;
            r22 = [];
            r22[0] = r19;
            r22[1] = r18;
            r22[2] = r17;
            r3.children = r22;
            r3 = Reflect.apply(r21, r1, [r20, r3]);
            r0 = 32;
            r5[r0] = r19;
            r0 = 33;
            r5[r0] = r18;
            r0 = 34;
            r5[r0] = r17;
            r0 = 35;
            r5[r0] = r7;
            r0 = 36;
            r5[r0] = r3;
            r8 = r3;
          case 1585:
            r3 = r5[37];
            if (!(r3 === r16)) { block = 1676; continue; }
            r7 = r5[38];
            r3 = r15.border;
            if (!(r7 === r3)) { block = 1676; continue; }
            r7 = r5[39];
            r3 = r15.textMuted;
            if (!(r7 === r3)) { block = 1676; continue; }
            r3 = r5[40];
            if (!(r3 === r14)) { block = 1676; continue; }
            r3 = r5[41];
            if (!(r3 === r13)) { block = 1676; continue; }
            r3 = r5[42];
            if (!(r3 === r12)) { block = 1676; continue; }
            r3 = r5[43];
            if (!(r3 === r11)) { block = 1676; continue; }
            r3 = r5[44];
            if (!(r3 === r10)) { block = 1676; continue; }
            r3 = r5[45];
            if (!(r3 === r9)) { block = 1676; continue; }
            r7 = r5[46];
            block = 2441; continue;
          case 1676:
            r3 = null;
            if (!r10) { block = 2358; continue; }
            r32 = r4[7];
            r19 = r32.jsxs;
            r26 = r4[4];
            r18 = r26.View;
            r17 = {style: null, children: null};
            r21 = r4[13];
            r20 = r21.sideAction;
            r17.style = r20;
            r23 = r32.jsx;
            r22 = r26.View;
            r20 = {style: null};
            r27 = r21.actionDivider;
            r24 = [];
            r24[0] = r27;
            r27 = {backgroundColor: null};
            r28 = r15.border;
            r27.backgroundColor = r28;
            r24[1] = r27;
            r20.style = r24;
            r22 = Reflect.apply(r23, r1, [r22, r20]);
            r20 = [];
            r20[0] = r22;
            r23 = r32.jsxs;
            r22 = r26.View;
            r27 = r21.sideButtons;
            r24 = [];
            r24[0] = r27;
            r27 = r14;
            if (!r27) { block = 1825; continue; }
            r27 = r21.compactButtons;
          case 1825:
            r21 = {style: null, children: null};
            r24[1] = r27;
            r21.style = r24;
            r27 = null;
            if (!r12) { block = 1970; continue; }
            r33 = r32.jsx;
            r28 = r26.Pressable;
            r24 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r34 = r11.onDismiss;
            r24.onPress = r34;
            r36 = {title: null};
            r34 = r11.title;
            r36.title = r34;
            r34 = "chat.notice.closeA11y";
            r34 = Reflect.apply(r9, r1, [r34, r36]);
            r24.accessibilityLabel = r34;
            r34 = make20269(r29);
            r24.style = r34;
            r37 = r32.jsx;
            r34 = r30[12];
            r34 = Reflect.apply(r31, r1, [r34]);
            r36 = r34.IconCloseOutline16;
            r34 = {size: 14, color: null};
            r38 = r15.textMuted;
            r34.color = r38;
            r34 = Reflect.apply(r37, r1, [r36, r34]);
            r24.children = r34;
            r27 = Reflect.apply(r33, r1, [r28, r24]);
          case 1970:
            r24 = [];
            r24[0] = r27;
            r25 = null;
            if (!r13) { block = 2330; continue; }
            r28 = r32.jsx;
            r27 = r26.Pressable;
            r26 = {onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, style: null, children: null};
            r33 = make20270(r29);
            r26.onPress = r33;
            r33 = r11.actionBusy;
            r26.disabled = r33;
            r33 = r11.actionBusy;
            if (r33) { block = 2042; continue; }
            r33 = r11.actionLabel;
            block = 2051; continue;
          case 2042:
            r34 = "chat.notice.retrying";
            r33 = Reflect.apply(r9, r1, [r34]);
          case 2051:
            r26.accessibilityLabel = r33;
            r33 = {disabled: null, busy: null};
            r34 = r11.actionBusy;
            r33.disabled = r34;
            r34 = r11.actionBusy;
            r33.busy = r34;
            r26.accessibilityState = r33;
            r29 = make20271(r29);
            r26.style = r29;
            r33 = r11.actionIcon;
            r29 = "diagnose";
            if (r33 === r29) { block = 2280; continue; }
            r33 = r11.actionIcon;
            r29 = "copy";
            if (r33 === r29) { block = 2238; continue; }
            r33 = r11.actionIcon;
            r29 = "settings";
            if (r33 === r29) { block = 2196; continue; }
            r34 = r32.jsx;
            r29 = r4[2];
            r33 = r29.default;
            r29 = {busy: null, size: 20, color: null};
            r36 = H.globalValue("Boolean");
            r35 = r11.actionBusy;
            r35 = Reflect.apply(r36, r1, [r35]);
            r29.busy = r35;
            r29.color = r16;
            r29 = Reflect.apply(r34, r1, [r33, r29]);
            block = 2236; continue;
          case 2196:
            r35 = r32.jsx;
            r33 = r30[12];
            r33 = Reflect.apply(r31, r1, [r33]);
            r34 = r33.IconSettingsOutline16;
            r33 = {size: 20, color: null};
            r33.color = r16;
            r29 = Reflect.apply(r35, r1, [r34, r33]);
          case 2236:
            block = 2278; continue;
          case 2238:
            r35 = r32.jsx;
            r33 = r30[12];
            r33 = Reflect.apply(r31, r1, [r33]);
            r34 = r33.IconCopyOutline16;
            r33 = {size: 20, color: null};
            r33.color = r16;
            r29 = Reflect.apply(r35, r1, [r34, r33]);
          case 2278:
            block = 2320; continue;
          case 2280:
            r32 = r32.jsx;
            r30 = r30[12];
            r30 = Reflect.apply(r31, r1, [r30]);
            r31 = r30.IconWarningOutline16;
            r30 = {size: 20, color: null};
            r30.color = r16;
            r29 = Reflect.apply(r32, r1, [r31, r30]);
          case 2320:
            r26.children = r29;
            r25 = Reflect.apply(r28, r1, [r27, r26]);
          case 2330:
            r24[1] = r25;
            r21.children = r24;
            r21 = Reflect.apply(r23, r1, [r22, r21]);
            r20[1] = r21;
            r17.children = r20;
            r3 = Reflect.apply(r19, r1, [r18, r17]);
          case 2358:
            r0 = 37;
            r5[r0] = r16;
            r16 = r15.border;
            r0 = 38;
            r5[r0] = r16;
            r15 = r15.textMuted;
            r0 = 39;
            r5[r0] = r15;
            r0 = 40;
            r5[r0] = r14;
            r0 = 41;
            r5[r0] = r13;
            r0 = 42;
            r5[r0] = r12;
            r0 = 43;
            r5[r0] = r11;
            r0 = 44;
            r5[r0] = r10;
            r0 = 45;
            r5[r0] = r9;
            r0 = 46;
            r5[r0] = r3;
            r7 = r3;
          case 2441:
            r3 = r5[47];
            if (!(r3 === r8)) { block = 2471; continue; }
            r3 = r5[48];
            if (!(r3 === r7)) { block = 2471; continue; }
            r3 = r5[49];
            if (!(r3 === r6)) { block = 2471; continue; }
            r3 = r5[50];
            block = 2552; continue;
          case 2471:
            r9 = r4[7];
            r10 = r9.jsxs;
            r4 = r4[4];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r6;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 47;
            r5[r0] = r8;
            r0 = 48;
            r5[r0] = r7;
            r0 = 49;
            r5[r0] = r6;
            r0 = 50;
            r5[r0] = r4;
            r3 = r4;
          case 2552:
            return r3;
        }
      }
    }, env);
  }

  // F20267 · onPress
  function make20267(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[9];
      return value(value2);
    }, env);
  }

  // F20268 · _t
  function make20268(env) {
    return H.capture(function _t(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_SpringMount = value5.SpringMount;
      const value6 = {fromY: 6, fromScale: 0.99, exiting: null, children: null};
      const value7 = value3[13];
      const value8 = value2(value7);
      const get_FadeOut = value8.FadeOut;
      const get_duration = get_FadeOut.duration;
      const value9 = Reflect.apply(get_duration, get_FadeOut, [120]);
      value6.exiting = value9;
      const get_jsx2 = value.jsx;
      const value10 = get_p[12];
      const value11 = {item: null, compact: null};
      value11.item = arg1;
      const value12 = env[0];
      value11.compact = value12;
      const value13 = get_jsx2(value10, value11);
      value6.children = value13;
      const get_id = arg1.id;
      return get_jsx(get_SpringMount, value6, get_id);
    }, env);
  }

  // F20269 · style
  function make20269(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[13];
      r3 = r2.iconAction;
      r0 = [];
      r0[0] = r3;
      r3 = env;
      r3 = r3[1];
      if (r3) {
        r3 = r2.compactIconAction;
      }
      r0[1] = r3;
      if (r1) {
        r1 = r2.actionPressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F20270 · onPress
  function make20270(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r1 = r2.onAction;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20271 · style
  function make20271(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[13];
      r5 = r3.iconAction;
      r1 = [];
      r1[0] = r5;
      r5 = r4[1];
      if (r5) {
        r5 = r3.compactIconAction;
      }
      r1[1] = r5;
      if (r2) {
        r4 = r4[0];
        r4 = r4.actionBusy;
        r2 = !r4;
      }
      if (r2) {
        r2 = r3.actionPressed;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  return make614(void 0);
};
