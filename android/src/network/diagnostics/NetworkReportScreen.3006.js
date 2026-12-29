// Metro 3006 · NetworkReportScreen
module.exports = function(H) {
  // F3007
  function make3007(env) {
    return H.capture(function module3006(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make19164(scope);
      scope[12] = make19165(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NetworkReportScreen = make19166(scope);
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
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      const value22 = {};
      const value23 = dependencies[10];
      const imported15 = metroRequire(value23);
      const get_ROUTE_LABELS = imported15.ROUTE_LABELS;
      H.spread(value22, get_ROUTE_LABELS);
      H.own(value22, "mqtt", "netdiag.report.route.mqtt");
      H.own(value22, "public", "netdiag.report.route.public");
      scope[10] = value22;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value24 = {content: null, fieldRow: null, fieldValueWrap: null, fieldValue: null, pickerGroup: null, pickerRow: null, pickerTexts: null, pickerHint: null, pickerActive: null, dialogActions: null, headRow: null, deviceName: null, aiMini: null, aiMiniText: null, card: null, hero: null, heroTop: null, statusDot: null, statusText: null, spacer: null, rangeGroup: null, rangeItem: null, rangeText: null, heroVerdict: null, coverage: null, cardTitle: null, subsection: null, row: null, note: null, rateRow: null, bigRate: null, rateLabel: null, track: null, fill: null, dayScroll: null, dayList: null, dayRow: null, day: null, dayTrack: null, dayFill: null, dayRate: null, chipRow: null, chip: null, chipText: null, adviceMore: null};
      const value25 = {padding: 16, paddingBottom: 32, gap: 12};
      value24.content = value25;
      const value26 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12};
      value24.fieldRow = value26;
      const value27 = {flexDirection: "row", alignItems: "center", gap: 4, flexShrink: 1, minWidth: 0};
      value24.fieldValueWrap = value27;
      const value28 = {fontSize: 15, flexShrink: 1};
      value24.fieldValue = value28;
      const value29 = {fontSize: 11, marginTop: 6, marginLeft: 12};
      value24.pickerGroup = value29;
      const value30 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8};
      value24.pickerRow = value30;
      const value31 = {flex: 1, minWidth: 0};
      value24.pickerTexts = value31;
      const value32 = {fontSize: 11, marginTop: 2};
      value24.pickerHint = value32;
      const value33 = {fontWeight: "600"};
      value24.pickerActive = value33;
      const value34 = {flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 8};
      value24.dialogActions = value34;
      const value35 = {flexDirection: "row", alignItems: "center", gap: 10};
      value24.headRow = value35;
      const value36 = {fontSize: 13, fontWeight: "600", flexShrink: 1, minWidth: 0};
      value24.deviceName = value36;
      const value37 = {flexShrink: 0, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2};
      value24.aiMini = value37;
      const value38 = {fontSize: 12, fontWeight: "600"};
      value24.aiMiniText = value38;
      const value39 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, padding: 14, gap: 10};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value39.borderWidth = get_hairlineWidth;
      value24.card = value39;
      const value40 = {gap: 8};
      value24.hero = value40;
      const value41 = {flexDirection: "row", alignItems: "center", gap: 6};
      value24.heroTop = value41;
      const value42 = {width: 8, height: 8, borderRadius: 4};
      value24.statusDot = value42;
      const value43 = {fontSize: 13, fontWeight: "700"};
      value24.statusText = value43;
      const value44 = {flex: 1};
      value24.spacer = value44;
      const value45 = {flexDirection: "row", gap: 2, padding: 2, borderRadius: 999};
      value24.rangeGroup = value45;
      const value46 = {paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999};
      value24.rangeItem = value46;
      const value47 = {fontSize: 11, fontWeight: "600"};
      value24.rangeText = value47;
      const value48 = {fontSize: 15, fontWeight: "700", lineHeight: 22};
      value24.heroVerdict = value48;
      const value49 = {fontSize: 11, lineHeight: 16};
      value24.coverage = value49;
      const value50 = {fontSize: 13, fontWeight: "700"};
      value24.cardTitle = value50;
      const value51 = {fontSize: 12, fontWeight: "600", marginTop: 2};
      value24.subsection = value51;
      const value52 = {fontSize: 12, lineHeight: 18};
      value24.row = value52;
      const value53 = {fontSize: 11, lineHeight: 16};
      value24.note = value53;
      const value54 = {flexDirection: "row", alignItems: "baseline", gap: 6};
      value24.rateRow = value54;
      const value55 = {fontSize: 30, fontWeight: "800", lineHeight: 34};
      value24.bigRate = value55;
      const value56 = {fontSize: 12, fontWeight: "600"};
      value24.rateLabel = value56;
      const value57 = {height: 6, borderRadius: 3, overflow: "hidden"};
      value24.track = value57;
      const value58 = {height: 6, borderRadius: 3};
      value24.fill = value58;
      const value59 = {maxHeight: 234};
      value24.dayScroll = value59;
      const value60 = {gap: 4};
      value24.dayList = value60;
      const value61 = {flexDirection: "row", alignItems: "center", gap: 10, height: 30};
      value24.dayRow = value61;
      const value62 = {minWidth: 34, fontSize: 12};
      value24.day = value62;
      const value63 = {flex: 1, minWidth: 0, height: 6, borderRadius: 3, overflow: "hidden"};
      value24.dayTrack = value63;
      const value64 = {height: 6, borderRadius: 3};
      value24.dayFill = value64;
      const value65 = {minWidth: 34, fontSize: 12, fontWeight: "600", textAlign: "right"};
      value24.dayRate = value65;
      const value66 = {flexDirection: "row", flexWrap: "wrap", gap: 6};
      value24.chipRow = value66;
      const value67 = {borderWidth: null, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value67.borderWidth = get_hairlineWidth2;
      value24.chip = value67;
      const value68 = {fontSize: 11, fontWeight: "600"};
      value24.chipText = value68;
      const value69 = {fontSize: 12, fontWeight: "600", marginTop: 2};
      value24.adviceMore = value69;
      const value70 = Reflect.apply(get_create, get_StyleSheet, [value24]);
      scope[13] = value70;
      return void 0;
    }, env);
  }

  // F19164 · PickerRow
  function make19164(env) {
    return H.capture(function PickerRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r14 = r3[0];
            r13 = r3[1];
            r4 = r13[11];
            r1 = void 0;
            r4 = Reflect.apply(r14, r1, [r4]);
            r4 = r4.c;
            r0 = 32;
            r4 = Reflect.apply(r4, r1, [r0]);
            r17 = r2.label;
            r8 = r2.hint;
            r12 = r2.active;
            r10 = r2.disabled;
            r9 = r2.onPress;
            r2 = r13[12];
            r2 = Reflect.apply(r14, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r11 = r2.colors;
            r2 = r4[0];
            if (!(r2 === r11)) { block = 101; continue; }
            r19 = r4[1];
            block = 137; continue;
          case 101:
            r2 = r13[13];
            r2 = Reflect.apply(r14, r1, [r2]);
            r2 = r2.menuStyles;
            r2 = Reflect.apply(r2, r1, [r11]);
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r2;
            r19 = r2;
          case 137:
            r5 = r4[2];
            r2 = r19.item;
            if (!(r5 === r2)) { block = 156; continue; }
            r7 = r4[3];
            block = 205; continue;
          case 156:
            r5 = r19.item;
            r2 = [];
            r2[0] = r5;
            r5 = r3[13];
            r5 = r5.pickerRow;
            r2[1] = r5;
            r5 = r19.item;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r7 = r2;
          case 205:
            r2 = r4[4];
            if (!(r2 === r12)) { block = 219; continue; }
            r6 = r4[5];
            block = 246; continue;
          case 219:
            r2 = {selected: null};
            r2.selected = r12;
            r0 = 4;
            r4[r0] = r12;
            r0 = 5;
            r4[r0] = r2;
            r6 = r2;
          case 246:
            r18 = null;
            if (!r12) { block = 261; continue; }
            r5 = r3[13];
            r18 = r5.pickerActive;
          case 261:
            r5 = r4[6];
            if (!(r5 === r12)) { block = 283; continue; }
            r5 = r4[7];
            if (!(r5 === r11)) { block = 283; continue; }
            r16 = r4[8];
            block = 330; continue;
          case 283:
            r5 = null;
            if (!r12) { block = 306; continue; }
            r15 = {color: null};
            r20 = r11.primary;
            r15.color = r20;
            r5 = r15;
          case 306:
            r0 = 6;
            r4[r0] = r12;
            r0 = 7;
            r4[r0] = r11;
            r0 = 8;
            r4[r0] = r5;
            r16 = r5;
          case 330:
            r15 = r4[9];
            r5 = r19.itemText;
            if (!(r15 === r5)) { block = 366; continue; }
            r5 = r4[10];
            if (!(r5 === r18)) { block = 366; continue; }
            r5 = r4[11];
            if (!(r5 === r16)) { block = 366; continue; }
            r15 = r4[12];
            block = 425; continue;
          case 366:
            r20 = r19.itemText;
            r5 = [];
            r5[0] = r20;
            r5[1] = r18;
            r5[2] = r16;
            r19 = r19.itemText;
            r0 = 9;
            r4[r0] = r19;
            r0 = 10;
            r4[r0] = r18;
            r0 = 11;
            r4[r0] = r16;
            r0 = 12;
            r4[r0] = r5;
            r15 = r5;
          case 425:
            r5 = r4[13];
            if (!(r5 === r17)) { block = 447; continue; }
            r5 = r4[14];
            if (!(r5 === r15)) { block = 447; continue; }
            r16 = r4[15];
            block = 513; continue;
          case 447:
            r5 = r3[9];
            r19 = r5.jsx;
            r5 = r3[6];
            r18 = r5.default;
            r5 = {style: null, numberOfLines: 1, children: null};
            r5.style = r15;
            r5.children = r17;
            r5 = Reflect.apply(r19, r1, [r18, r5]);
            r0 = 13;
            r4[r0] = r17;
            r0 = 14;
            r4[r0] = r15;
            r0 = 15;
            r4[r0] = r5;
            r16 = r5;
          case 513:
            r5 = r4[16];
            if (!(r5 === r11)) { block = 535; continue; }
            r5 = r4[17];
            if (!(r5 === r8)) { block = 535; continue; }
            r15 = r4[18];
            block = 643; continue;
          case 535:
            r5 = null;
            if (!r8) { block = 619; continue; }
            r17 = r3[9];
            r19 = r17.jsx;
            r17 = r3[6];
            r18 = r17.default;
            r17 = {style: null, numberOfLines: 1, children: null};
            r20 = r3[13];
            r21 = r20.pickerHint;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r11.textMuted;
            r21.color = r22;
            r20[1] = r21;
            r17.style = r20;
            r17.children = r8;
            r5 = Reflect.apply(r19, r1, [r18, r17]);
          case 619:
            r0 = 16;
            r4[r0] = r11;
            r0 = 17;
            r4[r0] = r8;
            r0 = 18;
            r4[r0] = r5;
            r15 = r5;
          case 643:
            r5 = r4[19];
            if (!(r5 === r16)) { block = 665; continue; }
            r5 = r4[20];
            if (!(r5 === r15)) { block = 665; continue; }
            r5 = r4[21];
            block = 749; continue;
          case 665:
            r8 = r3[9];
            r18 = r8.jsxs;
            r8 = r3[4];
            r17 = r8.View;
            r8 = {style: null, children: null};
            r19 = r3[13];
            r19 = r19.pickerTexts;
            r8.style = r19;
            r19 = [];
            r19[0] = r16;
            r19[1] = r15;
            r8.children = r19;
            r8 = Reflect.apply(r18, r1, [r17, r8]);
            r0 = 19;
            r4[r0] = r16;
            r0 = 20;
            r4[r0] = r15;
            r0 = 21;
            r4[r0] = r8;
            r5 = r8;
          case 749:
            r8 = r4[22];
            if (!(r8 === r12)) { block = 771; continue; }
            r8 = r4[23];
            if (!(r8 === r11)) { block = 771; continue; }
            r8 = r4[24];
            block = 849; continue;
          case 771:
            r2 = null;
            if (!r12) { block = 825; continue; }
            r15 = r3[9];
            r15 = r15.jsx;
            r13 = r13[14];
            r13 = Reflect.apply(r14, r1, [r13]);
            r14 = r13.IconCheckOutline16;
            r13 = {size: 16, color: null};
            r16 = r11.primary;
            r13.color = r16;
            r2 = Reflect.apply(r15, r1, [r14, r13]);
          case 825:
            r0 = 22;
            r4[r0] = r12;
            r0 = 23;
            r4[r0] = r11;
            r0 = 24;
            r4[r0] = r2;
            r8 = r2;
          case 849:
            r2 = r4[25];
            if (!(r2 === r10)) { block = 903; continue; }
            r2 = r4[26];
            if (!(r2 === r9)) { block = 903; continue; }
            r2 = r4[27];
            if (!(r2 === r8)) { block = 903; continue; }
            r2 = r4[28];
            if (!(r2 === r7)) { block = 903; continue; }
            r2 = r4[29];
            if (!(r2 === r6)) { block = 903; continue; }
            r2 = r4[30];
            if (!(r2 === r5)) { block = 903; continue; }
            r2 = r4[31];
            block = 1021; continue;
          case 903:
            r11 = r3[9];
            r12 = r11.jsxs;
            r3 = r3[4];
            r11 = r3.Pressable;
            r3 = {style: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityState: null, children: null};
            r3.style = r7;
            r3.disabled = r10;
            r3.onPress = r9;
            r3.accessibilityState = r6;
            r13 = [];
            r13[0] = r5;
            r13[1] = r8;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 25;
            r4[r0] = r10;
            r0 = 26;
            r4[r0] = r9;
            r0 = 27;
            r4[r0] = r8;
            r0 = 28;
            r4[r0] = r7;
            r0 = 29;
            r4[r0] = r6;
            r0 = 30;
            r4[r0] = r5;
            r0 = 31;
            r4[r0] = r3;
            r2 = r3;
          case 1021:
            return r2;
        }
      }
    }, env);
  }

  // F19165 · PickerField
  function make19165(env) {
    return H.capture(function PickerField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r13 = r3[0];
            r2 = r3[1];
            r4 = r2[11];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 24;
            r4 = Reflect.apply(r4, r1, [r0]);
            r9 = r5.label;
            r14 = r5.value;
            r10 = r5.disabled;
            r8 = r5.onPress;
            r5 = r2[12];
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            r6 = r4[0];
            if (!(r6 === r5)) { block = 95; continue; }
            r12 = r4[1];
            block = 131; continue;
          case 95:
            r6 = r2[13];
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.menuStyles;
            r6 = Reflect.apply(r6, r1, [r5]);
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r6;
            r12 = r6;
          case 131:
            r7 = r4[2];
            r6 = r12.item;
            if (!(r7 === r6)) { block = 150; continue; }
            r7 = r4[3];
            block = 199; continue;
          case 150:
            r11 = r12.item;
            r6 = [];
            r6[0] = r11;
            r11 = r3[13];
            r11 = r11.fieldRow;
            r6[1] = r11;
            r11 = r12.item;
            r0 = 2;
            r4[r0] = r11;
            r0 = 3;
            r4[r0] = r6;
            r7 = r6;
          case 199:
            r6 = r4[4];
            if (!(r6 === r9)) { block = 227; continue; }
            r11 = r4[5];
            r6 = r12.itemText;
            if (!(r11 === r6)) { block = 227; continue; }
            r6 = r4[6];
            block = 301; continue;
          case 227:
            r11 = r3[9];
            r16 = r11.jsx;
            r11 = r3[6];
            r15 = r11.default;
            r11 = {style: null, children: null};
            r17 = r12.itemText;
            r11.style = r17;
            r11.children = r9;
            r11 = Reflect.apply(r16, r1, [r15, r11]);
            r0 = 4;
            r4[r0] = r9;
            r12 = r12.itemText;
            r0 = 5;
            r4[r0] = r12;
            r0 = 6;
            r4[r0] = r11;
            r6 = r11;
          case 301:
            r12 = r4[7];
            r11 = r5.textMuted;
            if (!(r12 === r11)) { block = 320; continue; }
            r15 = r4[8];
            block = 379; continue;
          case 320:
            r11 = r3[13];
            r12 = r11.fieldValue;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r16 = r5.textMuted;
            r12.color = r16;
            r11[1] = r12;
            r12 = r5.textMuted;
            r0 = 7;
            r4[r0] = r12;
            r0 = 8;
            r4[r0] = r11;
            r15 = r11;
          case 379:
            r11 = r4[9];
            if (!(r11 === r15)) { block = 401; continue; }
            r11 = r4[10];
            if (!(r11 === r14)) { block = 401; continue; }
            r12 = r4[11];
            block = 467; continue;
          case 401:
            r11 = r3[9];
            r17 = r11.jsx;
            r11 = r3[6];
            r16 = r11.default;
            r11 = {style: null, numberOfLines: 1, children: null};
            r11.style = r15;
            r11.children = r14;
            r11 = Reflect.apply(r17, r1, [r16, r11]);
            r0 = 9;
            r4[r0] = r15;
            r0 = 10;
            r4[r0] = r14;
            r0 = 11;
            r4[r0] = r11;
            r12 = r11;
          case 467:
            r14 = r4[12];
            r11 = r5.textMuted;
            if (!(r14 === r11)) { block = 486; continue; }
            r11 = r4[13];
            block = 557; continue;
          case 486:
            r14 = r3[9];
            r14 = r14.jsx;
            r2 = r2[14];
            r2 = Reflect.apply(r13, r1, [r2]);
            r13 = r2.IconChevronRightOutline14;
            r2 = {size: 14, color: null};
            r15 = r5.textMuted;
            r2.color = r15;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r5 = r5.textMuted;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r2;
            r11 = r2;
          case 557:
            r2 = r4[14];
            if (!(r2 === r12)) { block = 579; continue; }
            r2 = r4[15];
            if (!(r2 === r11)) { block = 579; continue; }
            r5 = r4[16];
            block = 663; continue;
          case 579:
            r2 = r3[9];
            r14 = r2.jsxs;
            r2 = r3[4];
            r13 = r2.View;
            r2 = {style: null, children: null};
            r15 = r3[13];
            r15 = r15.fieldValueWrap;
            r2.style = r15;
            r15 = [];
            r15[0] = r12;
            r15[1] = r11;
            r2.children = r15;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 14;
            r4[r0] = r12;
            r0 = 15;
            r4[r0] = r11;
            r0 = 16;
            r4[r0] = r2;
            r5 = r2;
          case 663:
            r2 = r4[17];
            if (!(r2 === r10)) { block = 717; continue; }
            r2 = r4[18];
            if (!(r2 === r9)) { block = 717; continue; }
            r2 = r4[19];
            if (!(r2 === r8)) { block = 717; continue; }
            r2 = r4[20];
            if (!(r2 === r7)) { block = 717; continue; }
            r2 = r4[21];
            if (!(r2 === r6)) { block = 717; continue; }
            r2 = r4[22];
            if (!(r2 === r5)) { block = 717; continue; }
            r2 = r4[23];
            block = 835; continue;
          case 717:
            r11 = r3[9];
            r12 = r11.jsxs;
            r3 = r3[4];
            r11 = r3.Pressable;
            r3 = {style: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r3.style = r7;
            r3.disabled = r10;
            r3.onPress = r8;
            r3.accessibilityLabel = r9;
            r13 = [];
            r13[0] = r6;
            r13[1] = r5;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 17;
            r4[r0] = r10;
            r0 = 18;
            r4[r0] = r9;
            r0 = 19;
            r4[r0] = r8;
            r0 = 20;
            r4[r0] = r7;
            r0 = 21;
            r4[r0] = r6;
            r0 = 22;
            r4[r0] = r5;
            r0 = 23;
            r4[r0] = r3;
            r2 = r3;
          case 835:
            return r2;
        }
      }
    }, env);
  }

  // F19166 · NetworkReportScreen
  function make19166(env) {
    return H.capture(function NetworkReportScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r31 = env;
            r32 = H.scope(env);
            r9 = arg1;
            r44 = r9.deviceId;
            r32[0] = r44;
            r49 = r9.deviceName;
            r32[1] = r49;
            r13 = r9.api;
            r32[2] = r13;
            r10 = r9.workspaces;
            r32[3] = r10;
            r15 = r9.onBack;
            r4 = void 0;
            r32[4] = r4;
            r32[5] = r4;
            r32[6] = r4;
            r32[7] = r4;
            r32[8] = r4;
            r32[9] = r4;
            r32[10] = r4;
            r32[11] = r4;
            r32[12] = r4;
            r32[13] = r4;
            r32[14] = r4;
            r32[15] = r4;
            r32[16] = r4;
            r32[17] = r4;
            r32[18] = r4;
            r32[19] = r4;
            r32[20] = r4;
            r32[21] = r4;
            r32[22] = r4;
            r32[23] = r4;
            r32[24] = r4;
            r32[25] = r4;
            r32[26] = r4;
            r32[27] = r4;
            r32[28] = r4;
            r32[29] = r4;
            r32[30] = r4;
            r32[31] = r4;
            r32[32] = r4;
            r32[33] = r4;
            r17 = r31[0];
            r16 = r31[1];
            r9 = r16[15];
            r9 = Reflect.apply(r17, r4, [r9]);
            r10 = r9.useEdgeBackGesture;
            r9 = r16[15];
            r9 = Reflect.apply(r17, r4, [r9]);
            r9 = r9.EDGE_BACK_SLIDE;
            r12 = Reflect.apply(r10, r4, [r15, r9]);
            r9 = r16[16];
            r9 = Reflect.apply(r17, r4, [r9]);
            r9 = r9.useT;
            r25 = Reflect.apply(r9, r4, []);
            r32[4] = r25;
            r9 = r16[16];
            r9 = Reflect.apply(r17, r4, [r9]);
            r9 = r9.useLanguage;
            r18 = Reflect.apply(r9, r4, []);
            r9 = r16[12];
            r9 = Reflect.apply(r17, r4, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r4, []);
            r27 = r9.colors;
            r32[5] = r27;
            r11 = r31[3];
            r9 = r11.useState;
            r2 = 7;
            r10 = Reflect.apply(r9, r4, [r2]);
            r14 = r10;
            r9 = H.begin(r14);
            r10 = r14;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r19 = r9;
            r7 = r19 === r4;
            r43 = void 0;
            if (r7) { block = 332; continue; }
            r43 = r10;
          case 332:
            r32[6] = r43;
            r10 = void 0;
            if (r7) { block = 366; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r19 = r9;
            r6 = r19 === r4;
            r10 = void 0;
            r7 = r6;
            if (r6) { block = 366; continue; }
            r10 = r14;
            r7 = r6;
          case 366:
            r32[7] = r10;
            if (r7) { block = 376; continue; }
            H.close(r9, false);
          case 376:
            r9 = r11.useState;
            r7 = null;
            r10 = Reflect.apply(r9, r4, [r7]);
            r14 = r10;
            r9 = H.begin(r14);
            r10 = r14;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r19 = r9;
            r6 = r19 === r4;
            r52 = void 0;
            if (r6) { block = 416; continue; }
            r52 = r10;
          case 416:
            r32[8] = r52;
            r10 = void 0;
            if (r6) { block = 450; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r19 = r9;
            r5 = r19 === r4;
            r10 = void 0;
            r6 = r5;
            if (r5) { block = 450; continue; }
            r10 = r14;
            r6 = r5;
          case 450:
            r32[9] = r10;
            if (r6) { block = 460; continue; }
            H.close(r9, false);
          case 460:
            r10 = r11.useState;
            r9 = r16[17];
            r9 = Reflect.apply(r17, r4, [r9]);
            r9 = r9.emptyTransferLedger;
            r9 = Reflect.apply(r9, r4, []);
            r9 = Reflect.apply(r10, r4, [r9]);
            r19 = r9;
            r10 = H.begin(r19);
            r9 = r19;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r9 = r10;
            r6 = r9 === r4;
            r9 = void 0;
            if (r6) { block = 517; continue; }
            r9 = r14;
          case 517:
            r32[10] = r9;
            r14 = void 0;
            if (r6) { block = 551; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r20 = r10;
            r5 = r20 === r4;
            r14 = void 0;
            r6 = r5;
            if (r5) { block = 551; continue; }
            r14 = r19;
            r6 = r5;
          case 551:
            r32[11] = r14;
            if (r6) { block = 561; continue; }
            H.close(r10, false);
          case 561:
            r10 = r11.useState;
            r6 = false;
            r14 = Reflect.apply(r10, r4, [r6]);
            r19 = r14;
            r10 = H.begin(r19);
            r14 = r19;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r20 = r10;
            r5 = r20 === r4;
            r63 = void 0;
            if (r5) { block = 601; continue; }
            r63 = r14;
          case 601:
            r14 = void 0;
            if (r5) { block = 631; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r20 = r10;
            r8 = r20 === r4;
            r14 = void 0;
            r5 = r8;
            if (r8) { block = 631; continue; }
            r14 = r19;
            r5 = r8;
          case 631:
            r32[12] = r14;
            if (r5) { block = 641; continue; }
            H.close(r10, false);
          case 641:
            r10 = r11.useState;
            r14 = Reflect.apply(r10, r4, [r6]);
            r19 = r14;
            r10 = H.begin(r19);
            r14 = r19;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r20 = r10;
            r5 = r20 === r4;
            r20 = void 0;
            if (r5) { block = 679; continue; }
            r20 = r14;
          case 679:
            r32[13] = r20;
            r14 = void 0;
            if (r5) { block = 713; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r21 = r10;
            r8 = r21 === r4;
            r14 = void 0;
            r5 = r8;
            if (r8) { block = 713; continue; }
            r14 = r19;
            r5 = r8;
          case 713:
            r32[14] = r14;
            if (r5) { block = 723; continue; }
            H.close(r10, false);
          case 723:
            r10 = r11.useState;
            r33 = "root";
            r14 = Reflect.apply(r10, r4, [r33]);
            r19 = r14;
            r10 = H.begin(r19);
            r14 = r19;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r21 = r10;
            r5 = r21 === r4;
            r29 = void 0;
            if (r5) { block = 765; continue; }
            r29 = r14;
          case 765:
            r32[15] = r29;
            r14 = void 0;
            if (r5) { block = 799; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r21 = r10;
            r8 = r21 === r4;
            r14 = void 0;
            r5 = r8;
            if (r8) { block = 799; continue; }
            r14 = r19;
            r5 = r8;
          case 799:
            r32[16] = r14;
            if (r5) { block = 809; continue; }
            H.close(r10, false);
          case 809:
            r14 = r11.useState;
            r10 = [];
            r14 = Reflect.apply(r14, r4, [r10]);
            r19 = r14;
            r10 = H.begin(r19);
            r14 = r19;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r21 = r10;
            r5 = r21 === r4;
            r30 = void 0;
            if (r5) { block = 851; continue; }
            r30 = r14;
          case 851:
            r14 = void 0;
            if (r5) { block = 881; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r21 = r10;
            r8 = r21 === r4;
            r14 = void 0;
            r5 = r8;
            if (r8) { block = 881; continue; }
            r14 = r19;
            r5 = r8;
          case 881:
            r32[17] = r14;
            if (r5) { block = 891; continue; }
            H.close(r10, false);
          case 891:
            r10 = r11.useState;
            r14 = Reflect.apply(r10, r4, [r7]);
            r19 = r14;
            r10 = H.begin(r19);
            r14 = r19;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r21 = r10;
            r5 = r21 === r4;
            r42 = void 0;
            if (r5) { block = 929; continue; }
            r42 = r14;
          case 929:
            r32[18] = r42;
            r14 = void 0;
            if (r5) { block = 963; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r21 = r10;
            r8 = r21 === r4;
            r14 = void 0;
            r5 = r8;
            if (r8) { block = 963; continue; }
            r14 = r19;
            r5 = r8;
          case 963:
            r32[19] = r14;
            if (r5) { block = 973; continue; }
            H.close(r10, false);
          case 973:
            r10 = r11.useState;
            r10 = Reflect.apply(r10, r4, [r7]);
            r21 = r10;
            r14 = H.begin(r21);
            r10 = r21;
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r10 = r14;
            r5 = r10 === r4;
            r10 = void 0;
            if (r5) { block = 1011; continue; }
            r10 = r19;
          case 1011:
            r32[20] = r10;
            r19 = void 0;
            if (r5) { block = 1045; continue; }
            step = H.next(r14); if (step) { r21 = step.value; } else { r14 = r21 = void 0; };
            r22 = r14;
            r8 = r22 === r4;
            r19 = void 0;
            r5 = r8;
            if (r8) { block = 1045; continue; }
            r19 = r21;
            r5 = r8;
          case 1045:
            r32[21] = r19;
            if (r5) { block = 1055; continue; }
            H.close(r14, false);
          case 1055:
            r19 = r11.useState;
            r14 = [];
            r19 = Reflect.apply(r19, r4, [r14]);
            r21 = r19;
            r14 = H.begin(r21);
            r19 = r21;
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r22 = r14;
            r5 = r22 === r4;
            r23 = void 0;
            if (r5) { block = 1097; continue; }
            r23 = r19;
          case 1097:
            r19 = void 0;
            if (r5) { block = 1127; continue; }
            step = H.next(r14); if (step) { r21 = step.value; } else { r14 = r21 = void 0; };
            r22 = r14;
            r8 = r22 === r4;
            r19 = void 0;
            r5 = r8;
            if (r8) { block = 1127; continue; }
            r19 = r21;
            r5 = r8;
          case 1127:
            r32[22] = r19;
            if (r5) { block = 1137; continue; }
            H.close(r14, false);
          case 1137:
            r14 = r11.useState;
            r19 = Reflect.apply(r14, r4, [r6]);
            r21 = r19;
            r14 = H.begin(r21);
            r19 = r21;
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r22 = r14;
            r5 = r22 === r4;
            r28 = void 0;
            if (r5) { block = 1175; continue; }
            r28 = r19;
          case 1175:
            r19 = void 0;
            if (r5) { block = 1205; continue; }
            step = H.next(r14); if (step) { r21 = step.value; } else { r14 = r21 = void 0; };
            r22 = r14;
            r8 = r22 === r4;
            r19 = void 0;
            r5 = r8;
            if (r8) { block = 1205; continue; }
            r19 = r21;
            r5 = r8;
          case 1205:
            r32[23] = r19;
            if (r5) { block = 1215; continue; }
            H.close(r14, false);
          case 1215:
            r14 = r11.useState;
            r19 = Reflect.apply(r14, r4, [r6]);
            r21 = r19;
            r14 = H.begin(r21);
            r19 = r21;
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r22 = r14;
            r5 = r22 === r4;
            r26 = void 0;
            if (r5) { block = 1253; continue; }
            r26 = r19;
          case 1253:
            r19 = void 0;
            if (r5) { block = 1283; continue; }
            step = H.next(r14); if (step) { r21 = step.value; } else { r14 = r21 = void 0; };
            r22 = r14;
            r8 = r22 === r4;
            r19 = void 0;
            r5 = r8;
            if (r8) { block = 1283; continue; }
            r19 = r21;
            r5 = r8;
          case 1283:
            r32[24] = r19;
            if (r5) { block = 1293; continue; }
            H.close(r14, false);
          case 1293:
            r14 = r11.useState;
            r19 = Reflect.apply(r14, r4, [r6]);
            r21 = r19;
            r14 = H.begin(r21);
            r19 = r21;
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r22 = r14;
            r5 = r22 === r4;
            r38 = void 0;
            if (r5) { block = 1331; continue; }
            r38 = r19;
          case 1331:
            r32[25] = r38;
            r19 = void 0;
            if (r5) { block = 1365; continue; }
            step = H.next(r14); if (step) { r21 = step.value; } else { r14 = r21 = void 0; };
            r22 = r14;
            r8 = r22 === r4;
            r19 = void 0;
            r5 = r8;
            if (r8) { block = 1365; continue; }
            r19 = r21;
            r5 = r8;
          case 1365:
            r32[26] = r19;
            if (r5) { block = 1375; continue; }
            H.close(r14, false);
          case 1375:
            r19 = r11.useEffect;
            r14 = [];
            r14[0] = r20;
            r14[1] = r13;
            r13 = make30271(r32);
            r13 = Reflect.apply(r19, r4, [r13, r14]);
            r19 = r11.useEffect;
            r14 = [];
            r14[0] = r44;
            r13 = make30272(r32);
            r13 = Reflect.apply(r19, r4, [r13, r14]);
            r19 = r11.useMemo;
            r14 = [];
            r14[0] = r52;
            r14[1] = r43;
            r13 = make30273(r32);
            r55 = Reflect.apply(r19, r4, [r13, r14]);
            r32[27] = r55;
            r14 = r11.useMemo;
            r13 = [];
            r13[0] = r9;
            r13[1] = r43;
            r9 = make30274(r32);
            r9 = Reflect.apply(r14, r4, [r9, r13]);
            r32[28] = r9;
            r13 = r11.useMemo;
            r11 = [];
            r11[0] = r55;
            r11[1] = r49;
            r11[2] = r25;
            r11[3] = r9;
            r9 = make30275(r32);
            r9 = Reflect.apply(r13, r4, [r9, r11]);
            r32[29] = r9;
            r11 = r18.startsWith;
            r9 = "zh";
            r14 = Reflect.apply(r11, r18, [r9]);
            r5 = r55 == r7;
            r40 = void 0;
            if (r5) { block = 1562; continue; }
            r40 = r55.configured;
          case 1562:
            r32[30] = r40;
            r9 = false;
            if (!r40) { block = 1602; continue; }
            r11 = r16[21];
            r11 = Reflect.apply(r17, r4, [r11]);
            r19 = r11.ROUTE_KINDS;
            r13 = r19.every;
            r11 = make30276(r32);
            r9 = Reflect.apply(r13, r19, [r11]);
          case 1602:
            r61 = null;
            if (!r55) { block = 1627; continue; }
            r11 = r16[21];
            r11 = Reflect.apply(r17, r4, [r11]);
            r11 = r11.reportVerdict;
            r61 = Reflect.apply(r11, r4, [r55]);
          case 1627:
            r11 = null;
            if (!r55) { block = 1652; continue; }
            r13 = r16[21];
            r13 = Reflect.apply(r17, r4, [r13]);
            r13 = r13.hasRealRoute;
            r11 = Reflect.apply(r13, r4, [r55]);
          case 1652:
            r2 = 0;
            r19 = 0;
            if (!r55) { block = 1690; continue; }
            r13 = globalThis;
            r21 = H.globalValue("Math");
            r13 = r21.round;
            r22 = r55.fallbackShare;
            r0 = 100;
            r0 = r22 * r0;
            r19 = Reflect.apply(r13, r21, [r0]);
          case 1690:
            r6 = r11 === r6;
            if (!r6) { block = 1704; continue; }
            r0 = 60;
            r6 = r19 >= r0;
          case 1704:
            r11 = 0;
            if (!r55) { block = 1738; continue; }
            r13 = r55.total;
            r5 = r13 > r2;
            r11 = 0;
            if (!r5) { block = 1738; continue; }
            r21 = r55.fail;
            r13 = r55.total;
            r11 = r21 / r13;
          case 1738:
            r0 = 0.1;
            r5 = r11 > r0;
            if (r5) { block = 1783; continue; }
            r8 = r55 == r7;
            r11 = void 0;
            if (r8) { block = 1770; continue; }
            r11 = r55.avgJitter;
          case 1770:
            if (!(r11 == r7)) { block = 1776; continue; }
            r11 = 0;
          case 1776:
            r0 = 50;
            r5 = r11 > r0;
          case 1783:
            if (r5) { block = 1810; continue; }
            r8 = r55 == r7;
            r11 = void 0;
            if (r8) { block = 1801; continue; }
            r11 = r55.silentHours;
          case 1801:
            if (r11) { block = 1806; continue; }
            r11 = 0;
          case 1806:
            r5 = r11 > r2;
          case 1810:
            r69 = "";
            r11 = r69;
            if (!r9) { block = 1829; continue; }
            r13 = "netdiag.report.advice.noRoute";
            r11 = Reflect.apply(r25, r4, [r13]);
          case 1829:
            r13 = [];
            r13[0] = r11;
            r11 = r69;
            if (!r6) { block = 1863; continue; }
            r21 = {rate: null};
            r21.rate = r19;
            r19 = "netdiag.insight.adviceFallback";
            r11 = Reflect.apply(r25, r4, [r19, r21]);
          case 1863:
            r13[1] = r11;
            r11 = r69;
            if (r14) { block = 1900; continue; }
            r11 = r69;
            if (!r40) { block = 1900; continue; }
            r14 = r40.cloudflare;
            r11 = r69;
            if (r14) { block = 1900; continue; }
            r14 = "netdiag.report.advice.cloudflare";
            r11 = Reflect.apply(r25, r4, [r14]);
          case 1900:
            r13[2] = r11;
            r14 = "ru";
            r11 = r69;
            if (!(r18 === r14)) { block = 1924; continue; }
            r14 = "netdiag.report.advice.russia";
            r11 = Reflect.apply(r25, r4, [r14]);
          case 1924:
            r13[3] = r11;
            r8 = r55 == r7;
            r11 = void 0;
            if (r8) { block = 1949; continue; }
            r14 = r55.sameLan;
            r11 = r14.no;
          case 1949:
            if (r11) { block = 1954; continue; }
            r11 = 0;
          case 1954:
            r8 = r11 > r2;
            r11 = r69;
            if (!r8) { block = 1973; continue; }
            r14 = "netdiag.report.advice.sameLan";
            r11 = Reflect.apply(r25, r4, [r14]);
          case 1973:
            r13[4] = r11;
            r8 = r55 == r7;
            r11 = void 0;
            if (r8) { block = 2021; continue; }
            r19 = r55.networkTypes;
            r18 = r19.find;
            r14 = make30277(r4);
            r14 = Reflect.apply(r18, r19, [r14]);
            r8 = r14 == r7;
            r11 = void 0;
            if (r8) { block = 2021; continue; }
            r11 = r14.count;
          case 2021:
            if (r11) { block = 2026; continue; }
            r11 = 0;
          case 2026:
            r8 = r11 > r2;
            r11 = r69;
            if (!r8) { block = 2045; continue; }
            r14 = "netdiag.report.advice.cellular";
            r11 = Reflect.apply(r25, r4, [r14]);
          case 2045:
            r13[5] = r11;
            r11 = r69;
            if (!r5) { block = 2064; continue; }
            r14 = "netdiag.insight.adviceUnstable";
            r11 = Reflect.apply(r25, r4, [r14]);
          case 2064:
            r13[6] = r11;
            if (r9) { block = 2077; continue; }
            r9 = r69;
            if (!r6) { block = 2086; continue; }
          case 2077:
            r11 = "netdiag.insight.adviceSelfDeploy";
            r9 = Reflect.apply(r25, r4, [r11]);
          case 2086:
            r13[7] = r9;
            r11 = r13.filter;
            r67 = globalThis;
            r9 = H.globalValue("Boolean");
            r65 = Reflect.apply(r11, r13, [r9]);
            r11 = H.globalValue("Boolean");
            r9 = r55;
            if (!r9) { block = 2129; continue; }
            r13 = r55.total;
            r9 = r13 > r2;
          case 2129:
            r41 = Reflect.apply(r11, r4, [r9]);
            r54 = 0;
            if (!r55) { block = 2168; continue; }
            r11 = H.globalValue("Math");
            r9 = r11.round;
            r13 = r55.successRate;
            r0 = 100;
            r0 = r13 * r0;
            r54 = Reflect.apply(r9, r11, [r0]);
          case 2168:
            r11 = null;
            if (!r55) { block = 2193; continue; }
            r9 = r55.total;
            r6 = r9 > r2;
            r11 = null;
            if (!r6) { block = 2193; continue; }
            r11 = r55.successRate;
          case 2193:
            r14 = r27.success;
            r9 = r27.warn;
            r13 = r27.danger;
            r66 = r27.textMuted;
            if (r11 === r7) { block = 2257; continue; }
            r0 = 0.95;
            r66 = r14;
            if (r11 >= r0) { block = 2257; continue; }
            r0 = 0.8;
            r66 = r13;
            if (!(r11 >= r0)) { block = 2257; continue; }
            r66 = r9;
          case 2257:
            r9 = "unknown";
            r74 = r9;
            if (!r55) { block = 2323; continue; }
            r74 = r9;
            if (!r41) { block = 2323; continue; }
            r9 = "good";
            r11 = "stable";
            if (r61 === r11) { block = 2320; continue; }
            r11 = "sameLanBlocked";
            if (r61 === r11) { block = 2313; continue; }
            r11 = "fair";
            r13 = "deviceUnreachable";
            if (!(r61 === r13)) { block = 2317; continue; }
          case 2313:
            r11 = "bad";
          case 2317:
            r9 = r11;
          case 2320:
            r74 = r9;
          case 2323:
            r9 = "good";
            if (r74 === r9) { block = 2372; continue; }
            r9 = "fair";
            if (r74 === r9) { block = 2364; continue; }
            r9 = "bad";
            if (r74 === r9) { block = 2356; continue; }
            r75 = r27.textMuted;
            block = 2362; continue;
          case 2356:
            r75 = r27.danger;
          case 2362:
            block = 2370; continue;
          case 2364:
            r75 = r27.warn;
          case 2370:
            block = 2378; continue;
          case 2372:
            r75 = r27.success;
          case 2378:
            if (r40) { block = 2387; continue; }
            r60 = [];
            block = 2417; continue;
          case 2387:
            r9 = r16[21];
            r9 = Reflect.apply(r17, r4, [r9]);
            r13 = r9.ROUTE_KINDS;
            r11 = r13.filter;
            r9 = make30278(r32);
            r60 = Reflect.apply(r11, r13, [r9]);
          case 2417:
            r13 = H.globalValue("Map");
            r6 = r55 == r7;
            r14 = void 0;
            if (r6) { block = 2438; continue; }
            r14 = r55.daily;
          case 2438:
            if (r14) { block = 2445; continue; }
            r14 = [];
          case 2445:
            r11 = r14.map;
            r9 = make30279(r4);
            r78 = Reflect.apply(r11, r14, [r9]);
            r11 = void 0;
            r79 = r11;
            r9 = Reflect.construct(r13, [r78]);
            r9 = H.isObject(r9) ? r9 : r11;
            r32[31] = r9;
            if (!r55) { block = 2485; continue; }
            if (r41) { block = 2494; continue; }
          case 2485:
            r13 = [];
            block = 2631; continue;
          case 2494:
            r78 = r55.toAt;
            r14 = r55.days;
            r9 = H.globalValue("Date");
            r11 = void 0;
            r79 = r11;
            r9 = Reflect.construct(r9, [r78]);
            r11 = H.isObject(r9) ? r9 : r11;
            r9 = [];
            r3 = 1;
            r0 = r14 - r3;
            r13 = r9;
            if (!(r2 <= r0)) { block = 2631; continue; }
          case 2545:
            r18 = r9.push;
            r22 = H.globalValue("Date");
            r14 = r11.getFullYear;
            r78 = Reflect.apply(r14, r11, []);
            r14 = r11.getMonth;
            r77 = Reflect.apply(r14, r11, []);
            r19 = r11.getDate;
            r19 = Reflect.apply(r19, r11, []);
            r76 = r19 - r0;
            r19 = void 0;
            r79 = r19;
            r14 = Reflect.construct(r22, [r78, r77, r76]);
            r19 = H.isObject(r14) ? r14 : r19;
            r14 = r19.getTime;
            r14 = Reflect.apply(r14, r19, []);
            r14 = Reflect.apply(r18, r9, [r14]);
            r0 = r0 - r3;
            r13 = r9;
            if (r2 <= r0) { block = 2545; continue; }
          case 2631:
            if (!r55) { block = 2637; continue; }
            if (r41) { block = 2643; continue; }
          case 2637:
            r58 = [];
            block = 2658; continue;
          case 2643:
            r11 = r13.filter;
            r9 = make30280(r32);
            r58 = Reflect.apply(r11, r13, [r9]);
          case 2658:
            r53 = r69;
            if (!r55) { block = 2877; continue; }
            r53 = r69;
            if (!r41) { block = 2877; continue; }
            r9 = r55.firstSampleAt;
            r53 = r69;
            if (r9 === r4) { block = 2877; continue; }
            r9 = r55.lastSampleAt;
            r53 = r69;
            if (r9 === r4) { block = 2877; continue; }
            r11 = {from: null, to: null};
            r78 = r55.firstSampleAt;
            r9 = H.globalValue("Date");
            r13 = void 0;
            r79 = r13;
            r9 = Reflect.construct(r9, [r78]);
            r13 = H.isObject(r9) ? r9 : r13;
            r9 = r13.getMonth;
            r9 = Reflect.apply(r9, r13, []);
            r0 = 1;
            r14 = r9 + r0;
            r9 = r13.getDate;
            r13 = Reflect.apply(r9, r13, []);
            r9 = H.globalValue("HermesInternal");
            r9 = r9.concat;
            r18 = "/";
            r9 = Reflect.apply(r9, r69, [r14, r18, r13]);
            r11.from = r9;
            r78 = r55.lastSampleAt;
            r9 = H.globalValue("Date");
            r13 = void 0;
            r79 = r13;
            r9 = Reflect.construct(r9, [r78]);
            r13 = H.isObject(r9) ? r9 : r13;
            r9 = r13.getMonth;
            r9 = Reflect.apply(r9, r13, []);
            r14 = r9 + r0;
            r9 = r13.getDate;
            r13 = Reflect.apply(r9, r13, []);
            r9 = H.globalValue("HermesInternal");
            r9 = r9.concat;
            r9 = Reflect.apply(r9, r69, [r14, r18, r13]);
            r11.to = r9;
            r9 = "netdiag.report.coverage";
            r53 = Reflect.apply(r25, r4, [r9, r11]);
          case 2877:
            r56 = r65;
            if (r63) { block = 2897; continue; }
            r9 = r65.slice;
            r0 = 2;
            r56 = Reflect.apply(r9, r65, [r2, r0]);
          case 2897:
            r9 = make30281(r32);
            r32[32] = r9;
            r36 = r69;
            if (!r42) { block = 2970; continue; }
            r11 = r31[0];
            r9 = r31[1];
            r9 = r9[18];
            r9 = Reflect.apply(r11, r4, [r9]);
            r9 = r9.isDefaultWorkspace;
            r9 = Reflect.apply(r9, r4, [r42]);
            if (r9) { block = 2958; continue; }
            r9 = r42.title;
            if (r9) { block = 2956; continue; }
            r9 = r42.path;
          case 2956:
            block = 2967; continue;
          case 2958:
            r11 = "netdiag.insight.aiDefaultWorkspace";
            r9 = Reflect.apply(r25, r4, [r11]);
          case 2967:
            r36 = r9;
          case 2970:
            if (r10) { block = 2998; continue; }
            if (r28) { block = 2987; continue; }
            r9 = "netdiag.insight.aiNoModel";
            r39 = Reflect.apply(r25, r4, [r9]);
            block = 2996; continue;
          case 2987:
            r9 = "netdiag.insight.aiSending";
            r39 = Reflect.apply(r25, r4, [r9]);
          case 2996:
            block = 3069; continue;
          case 2998:
            r11 = r23.find;
            r9 = make30282(r32);
            r11 = Reflect.apply(r11, r23, [r9]);
            r6 = r11 == r7;
            r9 = void 0;
            if (r6) { block = 3057; continue; }
            r14 = r11.models;
            r13 = r14.find;
            r11 = make30283(r32);
            r11 = Reflect.apply(r13, r14, [r11]);
            r6 = r11 == r7;
            r9 = void 0;
            if (r6) { block = 3057; continue; }
            r9 = r11.name;
          case 3057:
            if (!(r9 == r7)) { block = 3066; continue; }
            r9 = r10.model;
          case 3066:
            r39 = r9;
          case 3069:
            r9 = H.scope(r32);
            r10 = r31[2];
            r11 = r10.default;
            r10 = make35802(r9);
            r10 = Reflect.apply(r11, r4, [r10]);
            r9[0] = r10;
            r9 = make35803(r9);
            r32[33] = r9;
            r24 = r31[13];
            r9 = r24.card;
            r50 = [];
            r50[0] = r9;
            r9 = {backgroundColor: null, borderColor: null};
            r10 = r27.cardBg;
            r9.backgroundColor = r10;
            r10 = r27.border;
            r9.borderColor = r10;
            r50[1] = r9;
            r22 = r31[9];
            r11 = r22.jsx;
            r9 = r16[25];
            r9 = Reflect.apply(r17, r4, [r9]);
            r10 = r9.GestureDetector;
            r9 = {gesture: null, children: null};
            r9.gesture = r12;
            r14 = r22.jsxs;
            r12 = r31[5];
            r13 = r12.default;
            r12 = {title: null, onBack: null, children: null};
            r18 = "netdiag.report.title";
            r18 = Reflect.apply(r25, r4, [r18]);
            r12.title = r18;
            r12.onBack = r15;
            r34 = r22.jsxs;
            r19 = r31[4];
            r18 = r19.ScrollView;
            r15 = {contentContainerStyle: null, alwaysBounceVertical: false, children: null};
            r21 = r24.content;
            r15.contentContainerStyle = r21;
            r45 = r22.jsxs;
            r37 = r19.View;
            r35 = {style: null, children: null};
            r21 = r24.headRow;
            r35.style = r21;
            r48 = r22.jsx;
            r21 = r31[6];
            r47 = r21.default;
            r46 = {style: null, numberOfLines: 1, children: null};
            r57 = r24.deviceName;
            r51 = [];
            r51[0] = r57;
            r57 = {color: null};
            r59 = r27.text;
            r57.color = r59;
            r51[1] = r57;
            r46.style = r51;
            if (r49) { block = 3356; continue; }
            r49 = "-";
          case 3356:
            r46.children = r49;
            r47 = Reflect.apply(r48, r4, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r49 = r22.jsx;
            r48 = r19.View;
            r47 = {style: null};
            r51 = r24.spacer;
            r47.style = r51;
            r47 = Reflect.apply(r49, r4, [r48, r47]);
            r46[1] = r47;
            r47 = null;
            if (!r41) { block = 3580; continue; }
            r57 = make30284(r32);
            r51 = r22.jsx;
            r49 = r19.Pressable;
            r48 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
            r64 = "netdiag.insight.aiTitle";
            r59 = Reflect.apply(r25, r4, [r64]);
            r48.accessibilityLabel = r59;
            r48.onPress = r57;
            r59 = r24.aiMini;
            r57 = [];
            r57[0] = r59;
            r59 = {backgroundColor: null};
            r62 = r27.primary;
            r59.backgroundColor = r62;
            r57[1] = r59;
            r48.style = r57;
            r62 = r22.jsx;
            r59 = r21.default;
            r57 = {style: null, numberOfLines: 1, children: null};
            r70 = r24.aiMiniText;
            r68 = [];
            r68[0] = r70;
            r70 = {color: null};
            r71 = r27.background;
            r70.color = r71;
            r68[1] = r70;
            r57.style = r68;
            r64 = Reflect.apply(r25, r4, [r64]);
            r57.children = r64;
            r57 = Reflect.apply(r62, r4, [r59, r57]);
            r48.children = r57;
            r47 = Reflect.apply(r51, r4, [r49, r48]);
          case 3580:
            r46[2] = r47;
            r35.children = r46;
            r37 = Reflect.apply(r45, r4, [r37, r35]);
            r35 = [];
            r35[0] = r37;
            r46 = r22.jsxs;
            r45 = r19.View;
            r37 = {style: null, children: null};
            r47 = [];
            r47[0] = r50;
            r48 = r24.hero;
            r47[1] = r48;
            r37.style = r47;
            r49 = r22.jsxs;
            r48 = r19.View;
            r47 = {style: null, children: null};
            r51 = r24.heroTop;
            r47.style = r51;
            r57 = null;
            if (!r52) { block = 3851; continue; }
            r62 = r22.jsxs;
            r59 = r22.Fragment;
            r51 = {children: null};
            r70 = r22.jsx;
            r68 = r19.View;
            r64 = {style: null};
            r72 = r24.statusDot;
            r71 = [];
            r71[0] = r72;
            r72 = {backgroundColor: null};
            r72.backgroundColor = r75;
            r71[1] = r72;
            r64.style = r71;
            r68 = Reflect.apply(r70, r4, [r68, r64]);
            r64 = [];
            r64[0] = r68;
            r71 = r22.jsx;
            r70 = r21.default;
            r68 = {style: null, children: null};
            r73 = r24.statusText;
            r72 = [];
            r72[0] = r73;
            r73 = {color: null};
            r73.color = r75;
            r72[1] = r73;
            r68.style = r72;
            r72 = H.globalValue("HermesInternal");
            r73 = r72.concat;
            r72 = "netdiag.report.status.";
            r72 = Reflect.apply(r73, r72, [r74]);
            r72 = Reflect.apply(r25, r4, [r72]);
            r68.children = r72;
            r68 = Reflect.apply(r71, r4, [r70, r68]);
            r64[1] = r68;
            r51.children = r64;
            r57 = Reflect.apply(r62, r4, [r59, r51]);
          case 3851:
            r51 = [];
            r51[0] = r57;
            r62 = r22.jsx;
            r59 = r19.View;
            r57 = {style: null};
            r64 = r24.spacer;
            r57.style = r64;
            r57 = Reflect.apply(r62, r4, [r59, r57]);
            r51[1] = r57;
            r62 = r22.jsx;
            r59 = r19.View;
            r57 = {style: null, children: null};
            r68 = r24.rangeGroup;
            r64 = [];
            r64[0] = r68;
            r68 = {backgroundColor: null};
            r70 = r27.innerBlockBg;
            r68.backgroundColor = r70;
            r64[1] = r68;
            r57.style = r64;
            r64 = r16[21];
            r64 = Reflect.apply(r17, r4, [r64]);
            r70 = r64.REPORT_RANGES;
            r68 = r70.map;
            r64 = make30285(r32);
            r64 = Reflect.apply(r68, r70, [r64]);
            r57.children = r64;
            r57 = Reflect.apply(r62, r4, [r59, r57]);
            r51[2] = r57;
            r47.children = r51;
            r48 = Reflect.apply(r49, r4, [r48, r47]);
            r47 = [];
            r47[0] = r48;
            if (!r41) { block = 4017; continue; }
            if (r61) { block = 4104; continue; }
          case 4017:
            r51 = r22.jsx;
            r49 = r21.default;
            r48 = {style: null, children: null};
            r59 = r24.row;
            r57 = [];
            r57[0] = r59;
            r59 = {color: null};
            r62 = r27.textMuted;
            r59.color = r62;
            r57[1] = r59;
            r48.style = r57;
            if (r52) { block = 4083; continue; }
            r52 = "netdiag.report.loading";
            r52 = Reflect.apply(r25, r4, [r52]);
            block = 4092; continue;
          case 4083:
            r57 = "netdiag.report.empty";
            r52 = Reflect.apply(r25, r4, [r57]);
          case 4092:
            r48.children = r52;
            r48 = Reflect.apply(r51, r4, [r49, r48]);
            block = 4194; continue;
          case 4104:
            r52 = r22.jsx;
            r51 = r21.default;
            r49 = {style: null, children: null};
            r59 = r24.heroVerdict;
            r57 = [];
            r57[0] = r59;
            r59 = {color: null};
            r62 = r27.text;
            r59.color = r62;
            r57[1] = r59;
            r49.style = r57;
            r57 = H.globalValue("HermesInternal");
            r59 = r57.concat;
            r57 = "netdiag.insight.verdict.";
            r57 = Reflect.apply(r59, r57, [r61]);
            r57 = Reflect.apply(r25, r4, [r57]);
            r49.children = r57;
            r48 = Reflect.apply(r52, r4, [r51, r49]);
          case 4194:
            r47[1] = r48;
            r48 = null;
            if (!r53) { block = 4266; continue; }
            r52 = r22.jsx;
            r51 = r21.default;
            r49 = {style: null, children: null};
            r59 = r24.coverage;
            r57 = [];
            r57[0] = r59;
            r59 = {color: null};
            r61 = r27.textMuted;
            r59.color = r61;
            r57[1] = r59;
            r49.style = r57;
            r49.children = r53;
            r48 = Reflect.apply(r52, r4, [r51, r49]);
          case 4266:
            r47[2] = r48;
            r37.children = r47;
            r37 = Reflect.apply(r46, r4, [r45, r37]);
            r35[1] = r37;
            r37 = null;
            if (!r41) { block = 6296; continue; }
            r45 = r22.jsxs;
            r41 = r22.Fragment;
            r48 = r22.jsxs;
            r47 = r19.View;
            r46 = {style: null, children: null};
            r46.style = r50;
            r52 = r22.jsx;
            r51 = r21.default;
            r49 = {style: null, children: null};
            r57 = r24.cardTitle;
            r53 = [];
            r53[0] = r57;
            r57 = {color: null};
            r59 = r27.text;
            r57.color = r59;
            r53[1] = r57;
            r49.style = r53;
            r53 = "netdiag.report.overview";
            r53 = Reflect.apply(r25, r4, [r53]);
            r49.children = r53;
            r51 = Reflect.apply(r52, r4, [r51, r49]);
            r49 = [];
            r49[0] = r51;
            r53 = r22.jsxs;
            r52 = r19.View;
            r51 = {style: null, children: null};
            r57 = r24.rateRow;
            r51.style = r57;
            r61 = r22.jsxs;
            r59 = r21.default;
            r57 = {style: null, children: null};
            r64 = r24.bigRate;
            r62 = [];
            r62[0] = r64;
            r64 = {color: null};
            r64.color = r66;
            r62[1] = r64;
            r57.style = r62;
            r62 = [];
            r62[0] = r54;
            r68 = "%";
            r62[1] = r68;
            r57.children = r62;
            r59 = Reflect.apply(r61, r4, [r59, r57]);
            r57 = [];
            r57[0] = r59;
            r62 = r22.jsx;
            r61 = r21.default;
            r59 = {style: null, children: null};
            r70 = r24.rateLabel;
            r64 = [];
            r64[0] = r70;
            r70 = {color: null};
            r71 = r27.textSecondary;
            r70.color = r71;
            r64[1] = r70;
            r59.style = r64;
            r64 = "netdiag.report.rateLabel";
            r64 = Reflect.apply(r25, r4, [r64]);
            r59.children = r64;
            r59 = Reflect.apply(r62, r4, [r61, r59]);
            r57[1] = r59;
            r51.children = r57;
            r51 = Reflect.apply(r53, r4, [r52, r51]);
            r49[1] = r51;
            r53 = r22.jsx;
            r52 = r19.View;
            r51 = {style: null, children: null};
            r59 = r24.track;
            r57 = [];
            r57[0] = r59;
            r59 = {backgroundColor: null};
            r61 = r27.border;
            r59.backgroundColor = r61;
            r57[1] = r59;
            r51.style = r57;
            r61 = r22.jsx;
            r59 = r19.View;
            r57 = {style: null};
            r64 = r24.fill;
            r62 = [];
            r62[0] = r64;
            r64 = {width: null, backgroundColor: null};
            r67 = H.globalValue("HermesInternal");
            r67 = r67.concat;
            r67 = Reflect.apply(r67, r69, [r54, r68]);
            r64.width = r67;
            r64.backgroundColor = r66;
            r62[1] = r64;
            r57.style = r62;
            r57 = Reflect.apply(r61, r4, [r59, r57]);
            r51.children = r57;
            r51 = Reflect.apply(r53, r4, [r52, r51]);
            r49[2] = r51;
            r53 = r22.jsx;
            r52 = r21.default;
            r51 = {style: null, children: null};
            r59 = r24.row;
            r57 = [];
            r57[0] = r59;
            r59 = {color: null};
            r61 = r27.textSecondary;
            r59.color = r61;
            r57[1] = r59;
            r51.style = r57;
            r57 = {ok: null, total: null, rate: null};
            r59 = r55.ok;
            r57.ok = r59;
            r59 = r55.total;
            r57.total = r59;
            r57.rate = r54;
            r54 = "netdiag.report.success";
            r54 = Reflect.apply(r25, r4, [r54, r57]);
            r51.children = r54;
            r51 = Reflect.apply(r53, r4, [r52, r51]);
            r49[3] = r51;
            r53 = r22.jsx;
            r52 = r21.default;
            r51 = {style: null, children: null};
            r57 = r24.row;
            r54 = [];
            r54[0] = r57;
            r57 = {color: null};
            r59 = r27.textSecondary;
            r57.color = r59;
            r54[1] = r57;
            r51.style = r54;
            r54 = r16[26];
            r54 = Reflect.apply(r17, r4, [r54]);
            r57 = r54.formatLatencyMs;
            r54 = r55.avgMs;
            r54 = Reflect.apply(r57, r4, [r54]);
            if (!(r54 == r7)) { block = 4937; continue; }
            r54 = "-";
          case 4937:
            r57 = {avg: null, fast: null, slow: null};
            r57.avg = r54;
            r54 = r16[26];
            r54 = Reflect.apply(r17, r4, [r54]);
            r59 = r54.formatLatencyMs;
            r54 = r55.fastest;
            r54 = Reflect.apply(r59, r4, [r54]);
            if (!(r54 == r7)) { block = 4985; continue; }
            r54 = "-";
          case 4985:
            r57.fast = r54;
            r54 = r16[26];
            r54 = Reflect.apply(r17, r4, [r54]);
            r59 = r54.formatLatencyMs;
            r54 = r55.slowest;
            r54 = Reflect.apply(r59, r4, [r54]);
            if (!(r54 == r7)) { block = 5023; continue; }
            r54 = "-";
          case 5023:
            r57.slow = r54;
            r54 = "netdiag.report.latency";
            r54 = Reflect.apply(r25, r4, [r54, r57]);
            r51.children = r54;
            r51 = Reflect.apply(r53, r4, [r52, r51]);
            r49[4] = r51;
            r53 = r22.jsx;
            r52 = r21.default;
            r51 = {style: null, children: null};
            r57 = r24.row;
            r54 = [];
            r54[0] = r57;
            r57 = {color: null};
            r59 = r27.textSecondary;
            r57.color = r59;
            r54[1] = r57;
            r51.style = r54;
            r54 = r16[26];
            r54 = Reflect.apply(r17, r4, [r54]);
            r57 = r54.formatLatencyMs;
            r54 = r55.avgJitter;
            r54 = Reflect.apply(r57, r4, [r54]);
            if (!(r54 == r7)) { block = 5137; continue; }
            r54 = "-";
          case 5137:
            r57 = {jitter: null, silent: null};
            r57.jitter = r54;
            r54 = r55.silentHours;
            r57.silent = r54;
            r54 = "netdiag.report.jitter";
            r54 = Reflect.apply(r25, r4, [r54, r57]);
            r51.children = r54;
            r51 = Reflect.apply(r53, r4, [r52, r51]);
            r49[5] = r51;
            r46.children = r49;
            r47 = Reflect.apply(r48, r4, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r47 = r65.length;
            r6 = r47 > r2;
            r47 = null;
            if (!r6) { block = 5507; continue; }
            r51 = r22.jsxs;
            r49 = r19.View;
            r48 = {style: null, children: null};
            r48.style = r50;
            r54 = r22.jsx;
            r53 = r21.default;
            r52 = {style: null, children: null};
            r59 = r24.cardTitle;
            r57 = [];
            r57[0] = r59;
            r59 = {color: null};
            r61 = r27.text;
            r59.color = r61;
            r57[1] = r59;
            r52.style = r57;
            r57 = "netdiag.report.advice.title";
            r57 = Reflect.apply(r25, r4, [r57]);
            r52.children = r57;
            r53 = Reflect.apply(r54, r4, [r53, r52]);
            r52 = [];
            r52[0] = r53;
            r54 = r56.map;
            r53 = make30286(r32);
            r53 = Reflect.apply(r54, r56, [r53]);
            r52[1] = r53;
            r53 = r65.length;
            r0 = 2;
            r6 = r53 > r0;
            r53 = null;
            if (!r6) { block = 5493; continue; }
            r57 = r22.jsx;
            r56 = r19.Pressable;
            r54 = {accessibilityRole: "button", onPress: null, children: null};
            r59 = make30287(r32);
            r54.onPress = r59;
            r62 = r22.jsx;
            r61 = r21.default;
            r59 = {style: null, children: null};
            r66 = r24.adviceMore;
            r64 = [];
            r64[0] = r66;
            r66 = {color: null};
            r67 = r27.accent;
            r66.color = r67;
            r64[1] = r66;
            r59.style = r64;
            r64 = "netdiag.report.adviceMore";
            if (!r63) { block = 5448; continue; }
            r64 = "netdiag.report.adviceLess";
          case 5448:
            r63 = {count: null};
            r65 = r65.length;
            r0 = r65 - r0;
            r63.count = r0;
            r63 = Reflect.apply(r25, r4, [r64, r63]);
            r59.children = r63;
            r59 = Reflect.apply(r62, r4, [r61, r59]);
            r54.children = r59;
            r53 = Reflect.apply(r57, r4, [r56, r54]);
          case 5493:
            r52[2] = r53;
            r48.children = r52;
            r47 = Reflect.apply(r51, r4, [r49, r48]);
          case 5507:
            r46[1] = r47;
            r49 = r22.jsxs;
            r48 = r19.View;
            r47 = {style: null, children: null};
            r47.style = r50;
            r53 = r22.jsx;
            r52 = r21.default;
            r51 = {style: null, children: null};
            r56 = r24.cardTitle;
            r54 = [];
            r54[0] = r56;
            r56 = {color: null};
            r57 = r27.text;
            r56.color = r57;
            r54[1] = r56;
            r51.style = r54;
            r54 = "netdiag.report.daily";
            r54 = Reflect.apply(r25, r4, [r54]);
            r51.children = r54;
            r52 = Reflect.apply(r53, r4, [r52, r51]);
            r51 = [];
            r51[0] = r52;
            r54 = r22.jsx;
            r53 = r19.ScrollView;
            r52 = {style: null, contentContainerStyle: null, nestedScrollEnabled: true, alwaysBounceVertical: false, showsVerticalScrollIndicator: true, children: null};
            r56 = r24.dayScroll;
            r52.style = r56;
            r56 = r24.dayList;
            r52.contentContainerStyle = r56;
            r57 = r58.map;
            r56 = make30288(r32);
            r56 = Reflect.apply(r57, r58, [r56]);
            r52.children = r56;
            r52 = Reflect.apply(r54, r4, [r53, r52]);
            r51[1] = r52;
            r47.children = r51;
            r47 = Reflect.apply(r49, r4, [r48, r47]);
            r46[2] = r47;
            r49 = r22.jsxs;
            r48 = r19.View;
            r47 = {style: null, children: null};
            r47.style = r50;
            r52 = r22.jsx;
            r51 = r21.default;
            r50 = {style: null, children: null};
            r54 = r24.cardTitle;
            r53 = [];
            r53[0] = r54;
            r54 = {color: null};
            r56 = r27.text;
            r54.color = r56;
            r53[1] = r54;
            r50.style = r53;
            r53 = "netdiag.insight.routesTitle";
            r53 = Reflect.apply(r25, r4, [r53]);
            r50.children = r53;
            r51 = Reflect.apply(r52, r4, [r51, r50]);
            r50 = [];
            r50[0] = r51;
            r53 = r22.jsx;
            if (r40) { block = 5874; continue; }
            r51 = r21.default;
            r40 = {style: null, children: null};
            r54 = r24.row;
            r52 = [];
            r52[0] = r54;
            r54 = {color: null};
            r56 = r27.textMuted;
            r54.color = r56;
            r52[1] = r54;
            r40.style = r52;
            r52 = "netdiag.insight.routesUnknown";
            r52 = Reflect.apply(r25, r4, [r52]);
            r40.children = r52;
            r40 = Reflect.apply(r53, r4, [r51, r40]);
            block = 6028; continue;
          case 5874:
            r52 = r22.Fragment;
            r51 = r60.length;
            if (r51 > r2) { block = 5961; continue; }
            r56 = r22.jsx;
            r54 = r21.default;
            r51 = {style: null, children: null};
            r58 = r24.row;
            r57 = [];
            r57[0] = r58;
            r58 = {color: null};
            r59 = r27.text;
            r58.color = r59;
            r57[1] = r58;
            r51.style = r57;
            r57 = "netdiag.report.routesNone";
            r57 = Reflect.apply(r25, r4, [r57]);
            r51.children = r57;
            r54 = Reflect.apply(r56, r4, [r54, r51]);
            block = 6012; continue;
          case 5961:
            r57 = r22.jsx;
            r56 = r19.View;
            r51 = {style: null, children: null};
            r58 = r24.chipRow;
            r51.style = r58;
            r59 = r60.map;
            r58 = make30289(r32);
            r58 = Reflect.apply(r59, r60, [r58]);
            r51.children = r58;
            r54 = Reflect.apply(r57, r4, [r56, r51]);
          case 6012:
            r51 = {children: null};
            r51.children = r54;
            r40 = Reflect.apply(r53, r4, [r52, r51]);
          case 6028:
            r50[1] = r40;
            r40 = r55.channelQuality;
            r40 = r40.length;
            r6 = r40 > r2;
            r51 = null;
            if (!r6) { block = 6186; continue; }
            r53 = r22.jsxs;
            r52 = r22.Fragment;
            r40 = {children: null};
            r57 = r22.jsx;
            r56 = r21.default;
            r54 = {style: null, children: null};
            r59 = r24.subsection;
            r58 = [];
            r58[0] = r59;
            r59 = {color: null};
            r60 = r27.textSecondary;
            r59.color = r60;
            r58[1] = r59;
            r54.style = r58;
            r58 = "netdiag.insight.qualityTitle";
            r58 = Reflect.apply(r25, r4, [r58]);
            r54.children = r58;
            r56 = Reflect.apply(r57, r4, [r56, r54]);
            r54 = [];
            r54[0] = r56;
            r57 = r55.channelQuality;
            r56 = r57.map;
            r55 = make30290(r32);
            r55 = Reflect.apply(r56, r57, [r55]);
            r54[1] = r55;
            r40.children = r54;
            r51 = Reflect.apply(r53, r4, [r52, r40]);
          case 6186:
            r40 = {children: null};
            r50[2] = r51;
            r53 = r22.jsx;
            r52 = r21.default;
            r51 = {style: null, children: null};
            r55 = r24.note;
            r54 = [];
            r54[0] = r55;
            r55 = {color: null};
            r56 = r27.textMuted;
            r55.color = r56;
            r54[1] = r55;
            r51.style = r54;
            r54 = "netdiag.insight.routesFallbackNote";
            r54 = Reflect.apply(r25, r4, [r54]);
            r51.children = r54;
            r51 = Reflect.apply(r53, r4, [r52, r51]);
            r50[3] = r51;
            r47.children = r50;
            r47 = Reflect.apply(r49, r4, [r48, r47]);
            r46[3] = r47;
            r40.children = r46;
            r37 = Reflect.apply(r45, r4, [r41, r40]);
          case 6296:
            r35[2] = r37;
            r41 = r22.jsx;
            r37 = r31[8];
            r40 = r37.default;
            r37 = {deviceId: null, days: null};
            r37.deviceId = r44;
            r37.days = r43;
            r37 = Reflect.apply(r41, r4, [r40, r37]);
            r35[3] = r37;
            r41 = r22.jsx;
            r40 = r21.default;
            r37 = {style: null, children: null};
            r44 = r24.note;
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r45 = r27.textMuted;
            r44.color = r45;
            r43[1] = r44;
            r37.style = r43;
            r43 = "netdiag.report.privacy";
            r43 = Reflect.apply(r25, r4, [r43]);
            r37.children = r43;
            r37 = Reflect.apply(r41, r4, [r40, r37]);
            r35[4] = r37;
            r15.children = r35;
            r18 = Reflect.apply(r34, r4, [r18, r15]);
            r15 = [];
            r15[0] = r18;
            r18 = r22.jsxs;
            r16 = r16[13];
            r16 = Reflect.apply(r17, r4, [r16]);
            r17 = r16.BottomMenuModal;
            r16 = {visible: null, title: null, onCancel: null, scrollable: true, footer: null, children: null};
            r16.visible = r20;
            if (r38) { block = 6507; continue; }
            if (r29 === r33) { block = 6496; continue; }
            r20 = "netdiag.insight.aiModel";
            r34 = "workspace";
            if (!(r29 === r34)) { block = 6489; continue; }
            r20 = "netdiag.insight.aiWorkspace";
          case 6489:
            r20 = Reflect.apply(r25, r4, [r20]);
            block = 6505; continue;
          case 6496:
            r34 = "netdiag.insight.aiTitle";
            r20 = Reflect.apply(r25, r4, [r34]);
          case 6505:
            block = 6516; continue;
          case 6507:
            r34 = "netdiag.insight.aiSending";
            r20 = Reflect.apply(r25, r4, [r34]);
          case 6516:
            r16.title = r20;
            r20 = make30291(r32);
            r16.onCancel = r20;
            r34 = r22.jsx;
            r20 = r19.View;
            r19 = {style: null, children: null};
            r35 = r24.dialogActions;
            r19.style = r35;
            r40 = r22.jsx;
            r35 = r31[7];
            r37 = r35.default;
            r35 = {compact: true, title: null, loading: null, disabled: null, onPress: null};
            r41 = "netdiag.insight.aiStart";
            r41 = Reflect.apply(r25, r4, [r41]);
            r35.title = r41;
            r35.loading = r38;
            r41 = r38;
            if (r38) { block = 6605; continue; }
            r41 = r26;
          case 6605:
            if (r41) { block = 6611; continue; }
            r41 = !r42;
          case 6611:
            r35.disabled = r41;
            r41 = make30292(r32);
            r35.onPress = r41;
            r35 = Reflect.apply(r40, r4, [r37, r35]);
            r19.children = r35;
            r19 = Reflect.apply(r34, r4, [r20, r19]);
            r16.footer = r19;
            r20 = null;
            if (!r26) { block = 6722; continue; }
            r35 = r22.jsx;
            r34 = r21.default;
            r19 = {style: null, children: null};
            r40 = r24.pickerHint;
            r37 = [];
            r37[0] = r40;
            r40 = {color: null};
            r41 = r27.warn;
            r40.color = r41;
            r37[1] = r40;
            r19.style = r37;
            r37 = "netdiag.insight.aiOffline";
            r37 = Reflect.apply(r25, r4, [r37]);
            r19.children = r37;
            r20 = Reflect.apply(r35, r4, [r34, r19]);
          case 6722:
            r19 = [];
            r19[0] = r20;
            r20 = null;
            if (!(r29 === r33)) { block = 6984; continue; }
            r34 = r22.jsxs;
            r33 = r22.Fragment;
            r35 = r22.jsx;
            r37 = r31[12];
            r31 = {label: null, value: null, disabled: null, onPress: null};
            r40 = "netdiag.insight.aiWorkspace";
            r40 = Reflect.apply(r25, r4, [r40]);
            r31.label = r40;
            r31.value = r36;
            r36 = r38;
            if (r38) { block = 6794; continue; }
            r36 = r26;
          case 6794:
            r31.disabled = r36;
            r36 = make30293(r32);
            r31.onPress = r36;
            r31 = Reflect.apply(r35, r4, [r37, r31]);
            r35 = [];
            r35[0] = r31;
            r36 = r22.jsx;
            r31 = {label: null, value: null, disabled: null, onPress: null};
            r40 = "netdiag.insight.aiModel";
            r40 = Reflect.apply(r25, r4, [r40]);
            r31.label = r40;
            r31.value = r39;
            if (r38) { block = 6859; continue; }
            r38 = r26;
          case 6859:
            r31.disabled = r38;
            r38 = make30294(r32);
            r31.onPress = r38;
            r31 = Reflect.apply(r36, r4, [r37, r31]);
            r35[1] = r31;
            r36 = null;
            if (r26) { block = 6964; continue; }
            r36 = null;
            if (!r28) { block = 6964; continue; }
            r38 = r22.jsx;
            r37 = r21.default;
            r31 = {style: null, children: null};
            r40 = r24.pickerHint;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r41 = r27.textMuted;
            r40.color = r41;
            r39[1] = r40;
            r31.style = r39;
            r39 = "netdiag.insight.aiSending";
            r39 = Reflect.apply(r25, r4, [r39]);
            r31.children = r39;
            r36 = Reflect.apply(r38, r4, [r37, r31]);
          case 6964:
            r31 = {children: null};
            r35[2] = r36;
            r31.children = r35;
            r20 = Reflect.apply(r34, r4, [r33, r31]);
          case 6984:
            r19[1] = r20;
            r20 = "workspace";
            r6 = r29 === r20;
            r20 = null;
            if (!r6) { block = 7016; continue; }
            r33 = r30.map;
            r31 = make30295(r32);
            r20 = Reflect.apply(r33, r30, [r31]);
          case 7016:
            r19[2] = r20;
            r20 = null;
            if (!r6) { block = 7118; continue; }
            r20 = null;
            if (r28) { block = 7118; continue; }
            r20 = null;
            if (r26) { block = 7118; continue; }
            r30 = r30.length;
            r20 = null;
            if (!(r30 === r2)) { block = 7118; continue; }
            r33 = r22.jsx;
            r31 = r21.default;
            r30 = {style: null, children: null};
            r35 = r24.pickerHint;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r27.textMuted;
            r35.color = r36;
            r34[1] = r35;
            r30.style = r34;
            r34 = "netdiag.insight.aiNoWorkspace";
            r34 = Reflect.apply(r25, r4, [r34]);
            r30.children = r34;
            r20 = Reflect.apply(r33, r4, [r31, r30]);
          case 7118:
            r19[3] = r20;
            r20 = "model";
            r6 = r29 === r20;
            r20 = null;
            if (!r6) { block = 7176; continue; }
            r31 = r22.jsx;
            r30 = r22.Fragment;
            r29 = {children: null};
            r33 = r23.map;
            r32 = make30296(r32);
            r32 = Reflect.apply(r33, r23, [r32]);
            r29.children = r32;
            r20 = Reflect.apply(r31, r4, [r30, r29]);
          case 7176:
            r19[4] = r20;
            r20 = null;
            if (!r6) { block = 7262; continue; }
            r20 = null;
            if (!r28) { block = 7262; continue; }
            r31 = r22.jsx;
            r30 = r21.default;
            r29 = {style: null, children: null};
            r33 = r24.pickerHint;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r27.textMuted;
            r33.color = r34;
            r32[1] = r33;
            r29.style = r32;
            r32 = "netdiag.insight.aiSending";
            r32 = Reflect.apply(r25, r4, [r32]);
            r29.children = r32;
            r20 = Reflect.apply(r31, r4, [r30, r29]);
          case 7262:
            r19[5] = r20;
            r20 = null;
            if (!r6) { block = 7364; continue; }
            r20 = null;
            if (r28) { block = 7364; continue; }
            r20 = null;
            if (r26) { block = 7364; continue; }
            r23 = r23.length;
            r20 = null;
            if (!(r23 === r2)) { block = 7364; continue; }
            r23 = r22.jsx;
            r22 = r21.default;
            r21 = {style: null, children: null};
            r26 = r24.pickerHint;
            r24 = [];
            r24[0] = r26;
            r26 = {color: null};
            r27 = r27.textMuted;
            r26.color = r27;
            r24[1] = r26;
            r21.style = r24;
            r24 = "netdiag.insight.aiNoModel";
            r24 = Reflect.apply(r25, r4, [r24]);
            r21.children = r24;
            r20 = Reflect.apply(r23, r4, [r22, r21]);
          case 7364:
            r19[6] = r20;
            r16.children = r19;
            r16 = Reflect.apply(r18, r4, [r17, r16]);
            r15[1] = r16;
            r12.children = r15;
            r12 = Reflect.apply(r14, r4, [r13, r12]);
            r9.children = r12;
            r9 = Reflect.apply(r11, r4, [r10, r9]);
            return r9;
        }
      }
    }, env);
  }

  // F30271
  function make30271(env) {
    return H.capture(function fn30271() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = r5[13];
            if (!r4) { block = 17; continue; }
            r10 = r5[2];
            if (r10) { block = 21; continue; }
          case 17:
            r1 = void 0;
            return r1;
          case 21:
            r4 = H.scope(env);
            r2 = true;
            r4[0] = r2;
            r6 = r5[23];
            r1 = void 0;
            r6 = Reflect.apply(r6, r1, [r2]);
            r6 = r5[24];
            r3 = false;
            r6 = Reflect.apply(r6, r1, [r3]);
            r7 = r5[3];
            r5 = r7.length;
            r0 = 0;
            if (r5 > r0) { block = 80; continue; }
            r5 = r10.workspaces;
            r8 = Reflect.apply(r5, r10, [r2]);
            block = 98; continue;
          case 80:
            r5 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r8 = Reflect.apply(r5, r6, [r7]);
          case 98:
            r5 = globalThis;
            r7 = H.globalValue("Promise");
            r6 = r7.all;
            r5 = [];
            r5[0] = r8;
            r8 = r10.llmModels;
            r11 = Reflect.apply(r8, r10, []);
            r9 = r11.then;
            r8 = make35791(r1);
            r11 = Reflect.apply(r9, r11, [r8]);
            r9 = r11.catch;
            r8 = make35792(r1);
            r8 = Reflect.apply(r9, r11, [r8]);
            r5[1] = r8;
            r9 = r10.models;
            r8 = "";
            r10 = Reflect.apply(r9, r10, [r8]);
            r9 = r10.then;
            r8 = make35793(r1);
            r10 = Reflect.apply(r9, r10, [r8]);
            r9 = r10.catch;
            r8 = make35794(r1);
            r8 = Reflect.apply(r9, r10, [r8]);
            r5[2] = r8;
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.then;
            r5 = make35795(r4);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.catch;
            r5 = make35796(r4);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.finally;
            r5 = make35797(r4);
            r5 = Reflect.apply(r6, r7, [r5]);
            r4 = make35798(r4);
            return r4;
        }
      }
    }, env);
  }

  // F30272
  function make30272(env) {
    return H.capture(function fn30272() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_readDeviceNetworkHistory = value4.readDeviceNetworkHistory;
      const value5 = env[0];
      const value6 = get_readDeviceNetworkHistory(value5);
      const get_then = value6.then;
      const value7 = make35799(scope);
      Reflect.apply(get_then, value6, [value7]);
      const value8 = value2[20];
      const value9 = value(value8);
      const get_readDeviceTransferLedger = value9.readDeviceTransferLedger;
      const value10 = get_readDeviceTransferLedger(value5);
      const get_then2 = value10.then;
      const value11 = make35800(scope);
      Reflect.apply(get_then2, value10, [value11]);
      return make35801(scope);
    }, env);
  }

  // F30273
  function make30273(env) {
    return H.capture(function fn30273() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = r2[8];
      r1 = null;
      if (r5) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[21];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.buildNetworkReport;
        r3 = r2[6];
        r2 = globalThis;
        r6 = H.globalValue("Date");
        r2 = r6.now;
        r2 = Reflect.apply(r2, r6, []);
        r1 = Reflect.apply(r4, r0, [r5, r3, r2]);
      }
      return r1;
    }, env);
  }

  // F30274
  function make30274(env) {
    return H.capture(function fn30274() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[22];
      const value4 = value(value3);
      const get_buildTransferSummaryText = value4.buildTransferSummaryText;
      const value5 = env[10];
      const value6 = env[6];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value7 = Reflect.apply(get_now, global_Date, []);
      return get_buildTransferSummaryText(value5, value6, value7);
    }, env);
  }

  // F30275
  function make30275(env) {
    return H.capture(function fn30275() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r6 = r2[27];
      r1 = "";
      if (r6) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[22];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r5 = r3.buildNetworkReportText;
        r9 = r2[1];
        r8 = r2[4];
        r7 = r2[28];
        r11 = void 0;
        r10 = r6;
        r1 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
      }
      return r1;
    }, env);
  }

  // F30276
  function make30276(env) {
    return H.capture(function fn30276(arg1) {
      const value = env[30];
      const value2 = value[arg1];
      return !value2;
    }, env);
  }

  // F30277
  function make30277(env) {
    return H.capture(function fn30277(arg1) {
      const get_channel = arg1.channel;
      return get_channel === "cellular";
    }, env);
  }

  // F30278
  function make30278(env) {
    return H.capture(function fn30278(arg1) {
      const value = env[30];
      return value[arg1];
    }, env);
  }

  // F30279
  function make30279(env) {
    return H.capture(function fn30279(arg1) {
      const get_day = arg1.day;
      const value = [];
      value[0] = get_day;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F30280
  function make30280(env) {
    return H.capture(function fn30280(arg1) {
      const value = env[31];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F30281 · aiWorkspaceName
  function make30281(env) {
    return H.capture(function aiWorkspaceName(arg1) {
    }, env);
  }

  // F30282
  function make30282(env) {
    return H.capture(function fn30282(arg1) {
      const get_provider = arg1.provider;
      const value = env[20];
      const get_provider2 = value.provider;
      return get_provider === get_provider2;
    }, env);
  }

  // F30283
  function make30283(env) {
    return H.capture(function fn30283(arg1) {
      const get_id = arg1.id;
      const value = env[20];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F30284 · openAiDiagnosis
  function make30284(env) {
    return H.capture(function openAiDiagnosis() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[2];
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[23];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.showToast;
        r3 = {text: null, tone: "warn"};
        r6 = r2[4];
        r5 = "netdiag.insight.aiOffline";
        r5 = Reflect.apply(r6, r0, [r5]);
        r3.text = r5;
        r3 = Reflect.apply(r4, r0, [r3]);
        return r0;
      }
      r4 = r2[17];
      r3 = r2[3];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[19];
      r1 = null;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[21];
      r3 = Reflect.apply(r3, r0, [r1]);
      r4 = r2[22];
      r3 = [];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r2[16];
      r3 = "root";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[14];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F30285
  function make30285(env) {
    return H.capture(function fn30285(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r8 = env;
      r11 = H.scope(env);
      r7 = arg1;
      r11[0] = r7;
      r9 = env.p;
      r10 = r9[9];
      r6 = r10.jsx;
      r17 = r9[4];
      r5 = r17.Pressable;
      r4 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
      r11 = make35804(r11);
      r4.onPress = r11;
      r12 = r8[4];
      r0 = 7;
      r3 = r7 === r0;
      r11 = "netdiag.report.range30";
      r13 = r11;
      if (r3) {
        r13 = "netdiag.report.range7";
      }
      r1 = void 0;
      r13 = Reflect.apply(r12, r1, [r13]);
      r4.accessibilityLabel = r13;
      r13 = r9[13];
      r15 = r13.rangeItem;
      r14 = [];
      r14[0] = r15;
      r15 = r8[6];
      r2 = r7 === r15;
      r15 = null;
      if (r2) {
        r16 = {backgroundColor: null, borderColor: null, borderWidth: null};
        r18 = r8[5];
        r19 = r18.cardBg;
        r16.backgroundColor = r19;
        r18 = r18.border;
        r16.borderColor = r18;
        r17 = r17.StyleSheet;
        r17 = r17.hairlineWidth;
        r16.borderWidth = r17;
        r15 = r16;
      }
      r14[1] = r15;
      r4.style = r14;
      r10 = r10.jsx;
      r9 = r9[6];
      r9 = r9.default;
      r14 = r13.rangeText;
      r13 = [];
      r13[0] = r14;
      r8 = r8[5];
      if (!(r2)) {
        r15 = r8.textMuted;
      } else {
        r15 = r8.text;
      }
      r8 = {style: null, children: null};
      r14 = {color: null};
      r14.color = r15;
      r13[1] = r14;
      r8.style = r13;
      if (r3) {
        r11 = "netdiag.report.range7";
      }
      r11 = Reflect.apply(r12, r1, [r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r4.children = r8;
      r4 = Reflect.apply(r6, r1, [r5, r4, r7]);
      return r4;
    }, env);
  }

  // F30286
  function make30286(env) {
    return H.capture(function fn30286(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[9];
      const get_jsxs = value.jsxs;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, children: null};
      const value4 = get_p[13];
      const get_row = value4.row;
      const value5 = [];
      value5[0] = get_row;
      const value6 = {color: null};
      const value7 = env[5];
      const get_text = value7.text;
      value6.color = get_text;
      value5[1] = value6;
      value3.style = value5;
      const value8 = ["• "];
      value8[1] = arg1;
      value3.children = value8;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "", [arg2, "-", arg1]);
      return get_jsxs(get_default, value3, value9);
    }, env);
  }

  // F30287 · onPress
  function make30287(env) {
    return H.capture(function onPress() {
      const value = env[12];
      const value2 = make35805(void 0);
      return value(value2);
    }, env);
  }

  // F30288
  function make30288(env) {
    return H.capture(function fn30288(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r2 = env;
      r5 = arg1;
      r4 = r2[31];
      r3 = r4.get;
      r4 = Reflect.apply(r3, r4, [r5]);
      r0 = 0;
      r3 = 0;
      if (r4) {
        r6 = r4.total;
        r1 = r6 > r0;
        r3 = 0;
        if (r1) {
          r6 = r4.ok;
          r4 = r4.total;
          r3 = r6 / r4;
        }
      }
      r10 = globalThis;
      r6 = H.globalValue("Math");
      r4 = r6.round;
      r0 = 100;
      r0 = r3 * r0;
      r13 = Reflect.apply(r4, r6, [r0]);
      r20 = r2[5];
      r16 = r20.success;
      r2 = r20.warn;
      r4 = r20.danger;
      r6 = r20.textMuted;
      r0 = 0.95;
      if (!(r3 >= r0)) {
        r0 = 0.8;
        r16 = r4;
        if (!(!(r3 >= r0))) {
          r16 = r2;
        }
      }
      r6 = env.p;
      r8 = r6[9];
      r4 = r8.jsxs;
      r11 = r6[4];
      r3 = r11.View;
      r2 = {style: null, children: null};
      r14 = r6[13];
      r7 = r14.dayRow;
      r2.style = r7;
      r15 = r8.jsx;
      r7 = r6[6];
      r9 = r7.default;
      r6 = {style: null, children: null};
      r17 = r14.day;
      r12 = [];
      r12[0] = r17;
      r17 = {color: null};
      r18 = r20.textSecondary;
      r17.color = r18;
      r12[1] = r17;
      r6.style = r12;
      r12 = H.globalValue("Date");
      r17 = void 0;
      r27 = r17;
      r26 = r5;
      r12 = Reflect.construct(r12, [r26]);
      r17 = H.isObject(r12) ? r12 : r17;
      r12 = r17.getMonth;
      r12 = Reflect.apply(r12, r17, []);
      r0 = 1;
      r21 = r12 + r0;
      r12 = r17.getDate;
      r19 = Reflect.apply(r12, r17, []);
      r12 = H.globalValue("HermesInternal");
      r18 = r12.concat;
      r17 = "/";
      r12 = "";
      r17 = Reflect.apply(r18, r12, [r21, r17, r19]);
      r6.children = r17;
      r1 = void 0;
      r9 = Reflect.apply(r15, r1, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r17 = r8.jsx;
      r15 = r11.View;
      r9 = {style: null, children: null};
      r19 = r14.dayTrack;
      r18 = [];
      r18[0] = r19;
      r19 = {backgroundColor: null};
      r20 = r20.border;
      r19.backgroundColor = r20;
      r18[1] = r19;
      r9.style = r18;
      r20 = r8.jsx;
      r19 = r11.View;
      r18 = {style: null};
      r11 = r14.dayFill;
      r21 = [];
      r21[0] = r11;
      r22 = {width: null, backgroundColor: null};
      r11 = H.globalValue("HermesInternal");
      r23 = r11.concat;
      r11 = "%";
      r23 = Reflect.apply(r23, r12, [r13, r11]);
      r22.width = r23;
      r22.backgroundColor = r16;
      r21[1] = r22;
      r18.style = r21;
      r18 = Reflect.apply(r20, r1, [r19, r18]);
      r9.children = r18;
      r9 = Reflect.apply(r17, r1, [r15, r9]);
      r6[1] = r9;
      r9 = r8.jsx;
      r8 = r7.default;
      r7 = {style: null, children: null};
      r15 = r14.dayRate;
      r14 = [];
      r14[0] = r15;
      r15 = {color: null};
      r15.color = r16;
      r14[1] = r15;
      r7.style = r14;
      r10 = H.globalValue("HermesInternal");
      r10 = r10.concat;
      r10 = Reflect.apply(r10, r12, [r13, r11]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[2] = r7;
      r2.children = r6;
      r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F30289
  function make30289(env) {
    return H.capture(function fn30289(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r4 = arg1;
      r9 = env.p;
      r5 = r9[9];
      r3 = r5.jsx;
      r1 = r9[4];
      r2 = r1.View;
      r1 = {style: null, children: null};
      r10 = r9[13];
      r7 = r10.chip;
      r6 = [];
      r6[0] = r7;
      r7 = {borderColor: null};
      r12 = r8[5];
      r11 = r12.border;
      r7.borderColor = r11;
      r6[1] = r7;
      r1.style = r6;
      r7 = r5.jsxs;
      r5 = r9[6];
      r6 = r5.default;
      r5 = {style: null, children: null};
      r11 = r10.chipText;
      r10 = [];
      r10[0] = r11;
      r11 = {color: null};
      r12 = r12.textSecondary;
      r11.color = r12;
      r10[1] = r11;
      r5.style = r10;
      r11 = r8[4];
      r8 = r9[10];
      r8 = r8[r4];
      if (!(r8)) {
        r8 = r4;
      }
      r0 = void 0;
      r10 = Reflect.apply(r11, r0, [r8]);
      r8 = [];
      r8[0] = r10;
      r10 = r9[0];
      r9 = r9[1];
      r9 = r9[21];
      r9 = Reflect.apply(r10, r0, [r9]);
      r10 = r9.FALLBACK_KINDS;
      r9 = r10.includes;
      r10 = Reflect.apply(r9, r10, [r4]);
      r9 = "";
      if (r10) {
        r10 = "netdiag.insight.qualityFallback";
        r13 = Reflect.apply(r11, r0, [r10]);
        r10 = globalThis;
        r10 = H.globalValue("HermesInternal");
        r12 = r10.concat;
        r11 = "）";
        r10 = "（";
        r9 = Reflect.apply(r12, r10, [r13, r11]);
      }
      r8[1] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r1.children = r5;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  // F30290
  function make30290(env) {
    return H.capture(function fn30290(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r9 = env;
      r8 = arg1;
      r4 = env.p;
      r5 = r4[9];
      r7 = r5.jsx;
      r5 = r4[6];
      r6 = r5.default;
      r5 = {style: null, children: null};
      r10 = r4[13];
      r11 = r10.row;
      r10 = [];
      r10[0] = r11;
      r11 = {color: null};
      r12 = r9[5];
      r12 = r12.textSecondary;
      r11.color = r12;
      r10[1] = r11;
      r5.style = r10;
      r11 = r9[4];
      r10 = r4[10];
      r9 = r8.channel;
      r9 = r10[r9];
      if (!(r9)) {
        r9 = r8.channel;
      }
      r2 = void 0;
      r16 = Reflect.apply(r11, r2, [r9]);
      r12 = r4[0];
      r9 = r4[1];
      r4 = r9[21];
      r4 = Reflect.apply(r12, r2, [r4]);
      r13 = r4.FALLBACK_KINDS;
      r10 = r13.includes;
      r4 = r8.channel;
      r4 = Reflect.apply(r10, r13, [r4]);
      r15 = "";
      r14 = r15;
      if (r4) {
        r4 = "netdiag.insight.qualityFallback";
        r17 = Reflect.apply(r11, r2, [r4]);
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r13 = r4.concat;
        r10 = "）";
        r4 = "（";
        r14 = Reflect.apply(r13, r4, [r17, r10]);
      }
      r10 = {name: null, count: null, rate: null, avg: null};
      r4 = globalThis;
      r13 = H.globalValue("HermesInternal");
      r13 = r13.concat;
      r13 = Reflect.apply(r13, r15, [r16, r14]);
      r10.name = r13;
      r13 = r8.count;
      r10.count = r13;
      r14 = H.globalValue("Math");
      r13 = r14.round;
      r16 = r8.fail;
      r15 = r8.count;
      r15 = r16 / r15;
      r0 = 1;
      r1 = r0 - r15;
      r0 = 100;
      r0 = r1 * r0;
      r13 = Reflect.apply(r13, r14, [r0]);
      r10.rate = r13;
      r9 = r9[26];
      r9 = Reflect.apply(r12, r2, [r9]);
      r12 = r9.formatLatencyMs;
      r9 = r8.avgMs;
      r9 = Reflect.apply(r12, r2, [r9]);
      r3 = null;
      if (!(!(r9 == r3))) {
        r9 = "-";
      }
      r10.avg = r9;
      r9 = "netdiag.insight.qualityRow";
      r9 = Reflect.apply(r11, r2, [r9, r10]);
      r5.children = r9;
      r9 = r8.channel;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r4 = "quality-";
      r4 = Reflect.apply(r8, r4, [r9]);
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F30291 · onCancel
  function make30291(env) {
    return H.capture(function onCancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[25];
      if (!(r3)) {
        r4 = r2[15];
        r3 = "root";
        if (!(!(r4 === r3))) {
          r4 = r2[14];
          r1 = false;
          r0 = void 0;
          r4 = Reflect.apply(r4, r0, [r1]);
          return r0;
        }
        r2 = r2[16];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30292 · onPress
  function make30292(env) {
    return H.capture(function onPress() {
      const value = env[33];
      value();
      return void 0;
    }, env);
  }

  // F30293 · onPress
  function make30293(env) {
    return H.capture(function onPress() {
      const value = env[16];
      return value("workspace");
    }, env);
  }

  // F30294 · onPress
  function make30294(env) {
    return H.capture(function onPress() {
      const value = env[16];
      return value("model");
    }, env);
  }

  // F30295
  function make30295(env) {
    return H.capture(function fn30295(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = env;
      r7 = H.scope(env);
      r3 = arg1;
      r7[0] = r3;
      r4 = env.p;
      r5 = r4[9];
      r6 = r5.jsx;
      r5 = r4[11];
      r9 = r8[32];
      if (!(typeof r9 === "function")) {
        r14 = "Trying to call a non-function";
        r9 = H.invalid(r14);
      }
      r9 = r4[0];
      r4 = r4[1];
      r4 = r4[18];
      r1 = void 0;
      r4 = Reflect.apply(r9, r1, [r4]);
      r4 = r4.isDefaultWorkspace;
      r4 = Reflect.apply(r4, r1, [r3]);
      if (!(r4)) {
        r9 = r3.title;
        if (!(r9)) {
          r9 = r3.path;
        }
      } else {
        r10 = r8[4];
        r4 = "netdiag.insight.aiDefaultWorkspace";
        r9 = Reflect.apply(r10, r1, [r4]);
      }
      r4 = {label: null, active: null, disabled: null, onPress: null};
      r4.label = r9;
      r9 = r8[18];
      r2 = null;
      r0 = r9 == r2;
      r11 = void 0;
      if (!(r0)) {
        r11 = r9.workspaceId;
      }
      r10 = r3.workspaceId;
      r0 = r11 === r10;
      if (r0) {
        r2 = r9 == r2;
        r10 = void 0;
        if (!(r2)) {
          r10 = r9.path;
        }
        r9 = r3.path;
        r0 = r10 === r9;
      }
      r4.active = r0;
      r8 = r8[25];
      r4.disabled = r8;
      r7 = make35806(r7);
      r4.onPress = r7;
      r10 = r3.workspaceId;
      r9 = r3.path;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = ":";
      r3 = "";
      r3 = Reflect.apply(r8, r3, [r10, r7, r9]);
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F30296
  function make30296(env) {
    return H.capture(function fn30296(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[9];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {children: null};
      const get_jsx = value.jsx;
      const value4 = get_p[6];
      const get_default = value4.default;
      const value5 = {style: null, children: null};
      const value6 = get_p[13];
      const get_pickerGroup = value6.pickerGroup;
      const value7 = [];
      value7[0] = get_pickerGroup;
      const value8 = {color: null};
      const value9 = env[5];
      const get_textMuted = value9.textMuted;
      value8.color = get_textMuted;
      value7[1] = value8;
      value5.style = value7;
      const get_displayName = arg1.displayName;
      value5.children = get_displayName;
      const value10 = get_jsx(get_default, value5);
      const value11 = [];
      value11[0] = value10;
      const get_models = arg1.models;
      const get_map = get_models.map;
      const value12 = make35807(scope);
      const value13 = Reflect.apply(get_map, get_models, [value12]);
      value11[1] = value13;
      value3.children = value11;
      const get_provider = arg1.provider;
      return get_jsxs(get_View, value3, get_provider);
    }, env);
  }

  // F35791
  function make35791(env) {
    return H.capture(function fn35791(arg1) {
      return arg1.items;
    }, env);
  }

  // F35792
  function make35792(env) {
    return H.capture(function fn35792() {
      return [];
    }, env);
  }

  // F35793
  function make35793(env) {
    return H.capture(function fn35793(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.defaultModel;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2.current;
      }
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F35794
  function make35794(env) {
    return H.capture(function fn35794() {
      return null;
    }, env);
  }

  // F35795
  function make35795(env) {
    return H.capture(function fn35795(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r8 = arg1;
      r4 = H.begin(r8);
      r3 = r8;
      step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r3;
      }
      r3 = env.p.p;
      r3 = H.scope(r3);
      r3[0] = r7;
      r6 = void 0;
      if (!(r0)) {
        r5 = r8;
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r9 = r4;
        r2 = r9 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r5;
          r0 = r2;
        }
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r9 = r4;
        r2 = r9 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r8;
          r0 = r2;
        }
      }
      r3[1] = r5;
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = env;
      r0 = r4[0];
      if (!(r0)) {
        return r1;
      }
      r4 = env.p;
      r5 = r4[17];
      r5 = Reflect.apply(r5, r1, [r7]);
      r5 = r4[22];
      r5 = Reflect.apply(r5, r1, [r6]);
      r6 = r4[21];
      r5 = make38028(r3);
      r5 = Reflect.apply(r6, r1, [r5]);
      r4 = r4[19];
      r3 = make38029(r3);
      r3 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F35796
  function make35796(env) {
    return H.capture(function fn35796() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (r0) {
        r2 = env.p;
        r2 = r2[24];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35797
  function make35797(env) {
    return H.capture(function fn35797() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (r0) {
        r2 = env.p;
        r2 = r2[23];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35798
  function make35798(env) {
    return H.capture(function fn35798() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35799
  function make35799(env) {
    return H.capture(function fn35799(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35800
  function make35800(env) {
    return H.capture(function fn35800(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[11];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35801
  function make35801(env) {
    return H.capture(function fn35801() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35802
  function make35802(env) {
    return H.capture(function fn35802() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38030(scope));
    }, env);
  }

  // F35803 · sendAiDiagnosis
  function make35803(env) {
    return H.capture(function sendAiDiagnosis() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35804 · onPress
  function make35804(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35805
  function make35805(env) {
    return H.capture(function fn35805(arg1) {
      return !arg1;
    }, env);
  }

  // F35806 · onPress
  function make35806(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      value(value2);
      const value3 = get_p[16];
      value3("root");
      return void 0;
    }, env);
  }

  // F35807
  function make35807(env) {
    return H.capture(function fn35807(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = H.scope(env);
      r3 = arg1;
      r8[0] = r3;
      r4 = env.p.p;
      r5 = r4[9];
      r6 = r5.jsx;
      r5 = r4[11];
      r4 = {label: null, active: null, disabled: null, onPress: null};
      r7 = r3.name;
      r4.label = r7;
      r9 = env.p;
      r10 = r9[20];
      r1 = null;
      r0 = r10 == r1;
      r2 = void 0;
      r12 = void 0;
      if (!(r0)) {
        r12 = r10.provider;
      }
      r7 = env;
      r7 = r7[0];
      r11 = r7.provider;
      r0 = r12 === r11;
      if (r0) {
        r1 = r10 == r1;
        r11 = void 0;
        if (!(r1)) {
          r11 = r10.model;
        }
        r10 = r3.id;
        r0 = r11 === r10;
      }
      r4.active = r0;
      r9 = r9[25];
      r4.disabled = r9;
      r8 = make38031(r8);
      r4.onPress = r8;
      r10 = r7.provider;
      r9 = r3.id;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = ":";
      r3 = "";
      r3 = Reflect.apply(r8, r3, [r10, r7, r9]);
      r3 = Reflect.apply(r6, r2, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F38028
  function make38028(env) {
    return H.capture(function fn38028(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r1 = r2[1];
      }
      return r1;
    }, env);
  }

  // F38029
  function make38029(env) {
    return H.capture(function fn38029(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r6 = r3[0];
        r5 = r6.find;
        r4 = env.p;
        r7 = r4[0];
        r4 = r4[1];
        r4 = r4[18];
        r0 = void 0;
        r4 = Reflect.apply(r7, r0, [r4]);
        r4 = r4.isDefaultWorkspace;
        r2 = Reflect.apply(r5, r6, [r4]);
      }
      if (!(!(r2 == r1))) {
        r3 = r3[0];
        r2 = r3[0];
      }
      if (!(!(r2 == r1))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  // F38030 · ?anon_0_
  function make38030(env) {
    return H.capture(function fn38030() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 815; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = void 0;
              r13 = globalThis;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = "netdiag.insight.aiFailed";
              r8 = "netdiag.insight.aiPrompt";
              if (r17 === r7) { block = 781; continue; }
            case 67:
              handler = 733;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 545; continue; }
              if (r5 === r17) { block = 515; continue; }
              if (r4 === r17) { block = 409; continue; }
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 360; continue; }
              r18 = r1[0];
              r17 = r1[1];
              r18[0] = r0;
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[24];
              r18 = Reflect.apply(r19, r14, [r18]);
              r19 = r18.requestNewChatDraftForDevice;
              r18 = {draft: null, deviceId: null, workspaceId: null, cwd: null};
              r20 = {text: null, attachments: null};
              r17 = r17.p;
              r21 = r17[4];
              r21 = Reflect.apply(r21, r14, [r8]);
              r20.text = r21;
              r21 = [];
              r20.attachments = r21;
              r18.draft = r20;
              r20 = r17[0];
              r18.deviceId = r20;
              r20 = r17[18];
              r20 = r20.workspaceId;
              r18.workspaceId = r20;
              r20 = r17[18];
              r20 = r20.path;
              r18.cwd = r20;
              r17 = r17[20];
              if (r17) { block = 243; continue; }
              r20 = {};
              block = 268; continue;
            case 243:
              handler = 733;
              r21 = r1[1];
              r17 = {modelSelection: null};
              r21 = r21.p;
              r21 = r21[20];
              r17.modelSelection = r21;
              r20 = r17;
            case 268:
              handler = 733;
              r21 = r1[0];
              r17 = r1[1];
              r24 = r18;
              r23 = r20;
              r20 = H.spread(r24, r23);
              r20 = {name: null, uri: null};
              r22 = r21[0];
              r22 = r22.name;
              r20.name = r22;
              r21 = r21[0];
              r21 = r21.uri;
              r20.uri = r21;
              H.own(r18, "file", r20);
              H.own(r18, "autoSend", r15);
              H.own(r18, "closeScreen", r15);
              r18 = Reflect.apply(r19, r14, [r18]);
              r17 = r17.p;
              r17 = r17[14];
              r17 = Reflect.apply(r17, r14, [r10]);
              r1[3] = r5;
              block = 475; continue;
            case 360:
              handler = 733;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[26];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 400:
              handler = 733;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 409:
              handler = 733;
              r19 = r1[1];
              r1[3] = r5;
              r17 = r19.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[23];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.showToast;
              r17 = {text: null, tone: "warn"};
              r19 = r19.p;
              r19 = r19[4];
              r19 = Reflect.apply(r19, r14, [r9]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
            case 475:
              handler = 733;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[26];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 515:
              handler = 733;
              r18 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18.p;
              r18 = r18[26];
              r18 = Reflect.apply(r18, r14, [r10]);
              throw r17;
            case 545:
              handler = 733;
              if (r3 === r5) { block = 724; continue; }
              if (r3 === r4) { block = 705; continue; }
              r1[1] = r12;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r14;
              r19 = r11[29];
              if (!r19) { block = 686; continue; }
              r17 = r11[18];
              if (!r17) { block = 686; continue; }
              r17 = r11[25];
              if (r17) { block = 686; continue; }
              r17 = r11[26];
              r17 = Reflect.apply(r17, r14, [r15]);
              r1[3] = r4;
              r17 = r12.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[22];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.networkReportDraft;
              r20 = H.globalValue("Date");
              r17 = r20.now;
              r17 = Reflect.apply(r17, r20, []);
              r18 = Reflect.apply(r18, r14, [r19, r17]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 686:
              handler = 733;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 705:
              handler = 733;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 724:
              handler = 733;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 733:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 772; continue; }
              if (r5 === r17) { block = 763; continue; }
              r1[4] = r4;
              block = 67; continue;
            case 763:
              handler = -1;
              r1[4] = r5;
              block = 67; continue;
            case 772:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 781:
              handler = -1;
              if (r3 === r5) { block = 813; continue; }
              if (r3 === r4) { block = 801; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 801:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 813:
              handler = -1;
              throw r0;
            case 815:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38031 · onPress
  function make38031(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[21];
      const value3 = {provider: null, model: null};
      const get_p = env.p;
      const value4 = get_p[0];
      const get_provider = value4.provider;
      value3.provider = get_provider;
      const value5 = env[0];
      const get_id = value5.id;
      value3.model = get_id;
      value2(value3);
      const value6 = value[16];
      value6("root");
      return void 0;
    }, env);
  }

  return make3007(void 0);
};
